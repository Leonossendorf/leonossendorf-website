/* Lichtwerk by Leon Oßendorf, Vorführung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
(()=>{var Eg=0,Ep=1,Tg=2;var Tp=1,Ap=2,Vs=3,cs=0,Ii=1,Si=2,jr=0,Do=1,As=2,Rp=3,Cp=4,lo=5,Hs=100,Ag=101,Rg=102,Cg=103,Pg=104,Lg=200,Sa=201,Fg=202,Ig=203,Hh=204,Ts=205,Dg=206,zg=207,kg=208,Ug=209,Bg=210,Ng=211,Og=212,Hg=213,Vg=214,xf=0,yf=1,_f=2,zo=3,bf=4,Mf=5,Sf=6,wf=7,Pp=0,Gg=1,Wg=2,Rs=0,Ef=1,Tf=2,Af=3,Rf=4,qg=5,Cf=6,Xl=7;var Lp=300,Wo=301,qo=302,Pf=303,Lf=304,fu=306,xa=1e3,Qa=1001,Vh=1002,vr=1003,Xg=1004;var du=1005;var vi=1006,Ff=1007;var xr=1008;var Gs=1009,Fp=1010,Ip=1011,Zl=1012,If=1013,co=1014,fs=1015,Di=1016,Df=1017,zf=1018,Xo=1020,Dp=35902,zp=1021,kp=1022,zi=1023,Up=1024,Bp=1025,Io=1026,ko=1027,Np=1028,kf=1029,Op=1030,Uf=1031;var Bf=1033,pu=33776,mu=33777,gu=33778,vu=33779,Nf=35840,Of=35841,Hf=35842,Vf=35843,Gf=36196,Wf=37492,qf=37496,Xf=37808,Zf=37809,Kf=37810,Yf=37811,$f=37812,Jf=37813,jf=37814,Qf=37815,ed=37816,td=37817,nd=37818,id=37819,rd=37820,sd=37821,xu=36492,ad=36494,od=36495,Hp=36283,ld=36284,cd=36285,ud=36286;var Vc=2300,Gh=2301,Oh=2302,dp=2400,pp=2401,mp=2402;var Zg=3200,Kg=3201;var Yg=0,$g=1,Cs="",ui="srgb",Uo="srgb-linear",Gc="linear",Qn="srgb";var Fo=7680;var gp=519,Jg=512,jg=513,Qg=514,Vp=515,ev=516,tv=517,nv=518,iv=519,vp=35044,ds=35048;var Gp="300 es",Os=2e3,Wc=2001,ya=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},pr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var H0=Math.PI/180,Wh=180/Math.PI;function Kl(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pr[i&255]+pr[i>>8&255]+pr[i>>16&255]+pr[i>>24&255]+"-"+pr[e&255]+pr[e>>8&255]+"-"+pr[e>>16&15|64]+pr[e>>24&255]+"-"+pr[t&63|128]+pr[t>>8&255]+"-"+pr[t>>16&255]+pr[t>>24&255]+pr[n&255]+pr[n>>8&255]+pr[n>>16&255]+pr[n>>24&255]).toLowerCase()}function Vn(i,e,t){return Math.max(e,Math.min(t,i))}function X2(i,e){return(i%e+e)%e}function V0(i,e,t){return(1-t)*i+t*e}function Dc(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Or(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Vn(this.x,e.x,t.x),this.y=Vn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Vn(this.x,e,t),this.y=Vn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class i{constructor(e,t,n,r,s,a,o,c,p){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,p)}set(e,t,n,r,s,a,o,c,p){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=c,f[6]=n,f[7]=a,f[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],p=n[1],f=n[4],v=n[7],y=n[2],b=n[5],w=n[8],R=r[0],x=r[3],d=r[6],k=r[1],z=r[4],I=r[7],q=r[2],X=r[5],N=r[8];return s[0]=a*R+o*k+c*q,s[3]=a*x+o*z+c*X,s[6]=a*d+o*I+c*N,s[1]=p*R+f*k+v*q,s[4]=p*x+f*z+v*X,s[7]=p*d+f*I+v*N,s[2]=y*R+b*k+w*q,s[5]=y*x+b*z+w*X,s[8]=y*d+b*I+w*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],p=e[7],f=e[8];return t*a*f-t*o*p-n*s*f+n*o*c+r*s*p-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],p=e[7],f=e[8],v=f*a-o*p,y=o*c-f*s,b=p*s-a*c,w=t*v+n*y+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=v*R,e[1]=(r*p-f*n)*R,e[2]=(o*n-r*a)*R,e[3]=y*R,e[4]=(f*t-r*c)*R,e[5]=(r*s-o*t)*R,e[6]=b*R,e[7]=(n*c-p*t)*R,e[8]=(a*t-n*s)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),p=Math.sin(s);return this.set(n*c,n*p,-n*(c*a+p*o)+a+e,-r*p,r*c,-r*(-p*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(G0.makeScale(e,t)),this}rotate(e){return this.premultiply(G0.makeRotation(-e)),this}translate(e,t){return this.premultiply(G0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},G0=new Dn;function Wp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rv(){let i=Bl("canvas");return i.style.display="block",i}var Y1={};function Zo(i){i in Y1||(Y1[i]=!0,console.warn(i))}function sv(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function av(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ov(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var $1=new Dn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),J1=new Dn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z2(){let i={enabled:!0,workingColorSpace:Uo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Qn&&(r.r=va(r.r),r.g=va(r.g),r.b=va(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qn&&(r.r=kl(r.r),r.g=kl(r.g),r.b=kl(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Cs?Gc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Uo]:{primaries:e,whitePoint:n,transfer:Gc,toXYZ:$1,fromXYZ:J1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:e,whitePoint:n,transfer:Qn,toXYZ:$1,fromXYZ:J1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),i}var Wn=Z2();function va(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sl,qh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Sl===void 0&&(Sl=Bl("canvas")),Sl.width=e.width,Sl.height=e.height;let n=Sl.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Sl}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=va(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(va(t[n]/255)*255):t[n]=va(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},K2=0,qc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:K2++}),this.uuid=Kl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(W0(r[a].image)):s.push(W0(r[a]))}else s=W0(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function W0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Y2=0,Oi=class i extends ya{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qa,r=Qa,s=vi,a=xr,o=zi,c=Gs,p=i.DEFAULT_ANISOTROPY,f=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y2++}),this.uuid=Kl(),this.name="",this.source=new qc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=p,this.format=o,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xa:e.x=e.x-Math.floor(e.x);break;case Qa:e.x=e.x<0?0:1;break;case Vh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xa:e.y=e.y-Math.floor(e.y);break;case Qa:e.y=e.y<0?0:1;break;case Vh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Oi.DEFAULT_IMAGE=null;Oi.DEFAULT_MAPPING=Lp;Oi.DEFAULT_ANISOTROPY=1;var qn=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,p=c[0],f=c[4],v=c[8],y=c[1],b=c[5],w=c[9],R=c[2],x=c[6],d=c[10];if(Math.abs(f-y)<.01&&Math.abs(v-R)<.01&&Math.abs(w-x)<.01){if(Math.abs(f+y)<.1&&Math.abs(v+R)<.1&&Math.abs(w+x)<.1&&Math.abs(p+b+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let z=(p+1)/2,I=(b+1)/2,q=(d+1)/2,X=(f+y)/4,N=(v+R)/4,$=(w+x)/4;return z>I&&z>q?z<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(z),r=X/n,s=N/n):I>q?I<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(I),n=X/r,s=$/r):q<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(q),n=N/s,r=$/s),this.set(n,r,s,t),this}let k=Math.sqrt((x-w)*(x-w)+(v-R)*(v-R)+(y-f)*(y-f));return Math.abs(k)<.001&&(k=1),this.x=(x-w)/k,this.y=(v-R)/k,this.z=(y-f)/k,this.w=Math.acos((p+b+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Vn(this.x,e.x,t.x),this.y=Vn(this.y,e.y,t.y),this.z=Vn(this.z,e.z,t.z),this.w=Vn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Vn(this.x,e,t),this.y=Vn(this.y,e,t),this.z=Vn(this.z,e,t),this.w=Vn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xh=class extends ya{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qn(0,0,e,t),this.scissorTest=!1,this.viewport=new qn(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Oi(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new qc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Xh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xc=class extends Oi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vr,this.minFilter=vr,this.wrapR=Qa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zh=class extends Oi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vr,this.minFilter=vr,this.wrapR=Qa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],p=n[r+1],f=n[r+2],v=n[r+3],y=s[a+0],b=s[a+1],w=s[a+2],R=s[a+3];if(o===0){e[t+0]=c,e[t+1]=p,e[t+2]=f,e[t+3]=v;return}if(o===1){e[t+0]=y,e[t+1]=b,e[t+2]=w,e[t+3]=R;return}if(v!==R||c!==y||p!==b||f!==w){let x=1-o,d=c*y+p*b+f*w+v*R,k=d>=0?1:-1,z=1-d*d;if(z>Number.EPSILON){let q=Math.sqrt(z),X=Math.atan2(q,d*k);x=Math.sin(x*X)/q,o=Math.sin(o*X)/q}let I=o*k;if(c=c*x+y*I,p=p*x+b*I,f=f*x+w*I,v=v*x+R*I,x===1-o){let q=1/Math.sqrt(c*c+p*p+f*f+v*v);c*=q,p*=q,f*=q,v*=q}}e[t]=c,e[t+1]=p,e[t+2]=f,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],p=n[r+2],f=n[r+3],v=s[a],y=s[a+1],b=s[a+2],w=s[a+3];return e[t]=o*w+f*v+c*b-p*y,e[t+1]=c*w+f*y+p*v-o*b,e[t+2]=p*w+f*b+o*y-c*v,e[t+3]=f*w-o*v-c*y-p*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,p=o(n/2),f=o(r/2),v=o(s/2),y=c(n/2),b=c(r/2),w=c(s/2);switch(a){case"XYZ":this._x=y*f*v+p*b*w,this._y=p*b*v-y*f*w,this._z=p*f*w+y*b*v,this._w=p*f*v-y*b*w;break;case"YXZ":this._x=y*f*v+p*b*w,this._y=p*b*v-y*f*w,this._z=p*f*w-y*b*v,this._w=p*f*v+y*b*w;break;case"ZXY":this._x=y*f*v-p*b*w,this._y=p*b*v+y*f*w,this._z=p*f*w+y*b*v,this._w=p*f*v-y*b*w;break;case"ZYX":this._x=y*f*v-p*b*w,this._y=p*b*v+y*f*w,this._z=p*f*w-y*b*v,this._w=p*f*v+y*b*w;break;case"YZX":this._x=y*f*v+p*b*w,this._y=p*b*v+y*f*w,this._z=p*f*w-y*b*v,this._w=p*f*v-y*b*w;break;case"XZY":this._x=y*f*v-p*b*w,this._y=p*b*v-y*f*w,this._z=p*f*w+y*b*v,this._w=p*f*v+y*b*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],p=t[2],f=t[6],v=t[10],y=n+o+v;if(y>0){let b=.5/Math.sqrt(y+1);this._w=.25/b,this._x=(f-c)*b,this._y=(s-p)*b,this._z=(a-r)*b}else if(n>o&&n>v){let b=2*Math.sqrt(1+n-o-v);this._w=(f-c)/b,this._x=.25*b,this._y=(r+a)/b,this._z=(s+p)/b}else if(o>v){let b=2*Math.sqrt(1+o-n-v);this._w=(s-p)/b,this._x=(r+a)/b,this._y=.25*b,this._z=(c+f)/b}else{let b=2*Math.sqrt(1+v-n-o);this._w=(a-r)/b,this._x=(s+p)/b,this._y=(c+f)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,p=t._z,f=t._w;return this._x=n*f+a*o+r*p-s*c,this._y=r*f+a*c+s*o-n*p,this._z=s*f+a*p+n*c-r*o,this._w=a*f-n*o-r*c-s*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let b=1-t;return this._w=b*a+t*this._w,this._x=b*n+t*this._x,this._y=b*r+t*this._y,this._z=b*s+t*this._z,this.normalize(),this}let p=Math.sqrt(c),f=Math.atan2(p,o),v=Math.sin((1-t)*f)/p,y=Math.sin(t*f)/p;return this._w=a*v+this._w*y,this._x=n*v+this._x*y,this._y=r*v+this._y*y,this._z=s*v+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oe=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(j1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(j1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,p=2*(a*r-o*n),f=2*(o*t-s*r),v=2*(s*n-a*t);return this.x=t+c*p+a*v-o*f,this.y=n+c*f+o*p-s*v,this.z=r+c*v+s*f-a*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Vn(this.x,e.x,t.x),this.y=Vn(this.y,e.y,t.y),this.z=Vn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Vn(this.x,e,t),this.y=Vn(this.y,e,t),this.z=Vn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return q0.copy(this).projectOnVector(e),this.sub(q0)}reflect(e){return this.sub(q0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},q0=new oe,j1=new yi,eo=class{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ss.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ss.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ss.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ss):Ss.fromBufferAttribute(s,a),Ss.applyMatrix4(e.matrixWorld),this.expandByPoint(Ss);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mh.copy(n.boundingBox)),mh.applyMatrix4(e.matrixWorld),this.union(mh)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ss),Ss.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zc),gh.subVectors(this.max,zc),wl.subVectors(e.a,zc),El.subVectors(e.b,zc),Tl.subVectors(e.c,zc),Xa.subVectors(El,wl),Za.subVectors(Tl,El),Ro.subVectors(wl,Tl);let t=[0,-Xa.z,Xa.y,0,-Za.z,Za.y,0,-Ro.z,Ro.y,Xa.z,0,-Xa.x,Za.z,0,-Za.x,Ro.z,0,-Ro.x,-Xa.y,Xa.x,0,-Za.y,Za.x,0,-Ro.y,Ro.x,0];return!X0(t,wl,El,Tl,gh)||(t=[1,0,0,0,1,0,0,0,1],!X0(t,wl,El,Tl,gh))?!1:(vh.crossVectors(Xa,Za),t=[vh.x,vh.y,vh.z],X0(t,wl,El,Tl,gh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ss).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ss).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fa=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Ss=new oe,mh=new eo,wl=new oe,El=new oe,Tl=new oe,Xa=new oe,Za=new oe,Ro=new oe,zc=new oe,gh=new oe,vh=new oe,Co=new oe;function X0(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Co.fromArray(i,s);let o=r.x*Math.abs(Co.x)+r.y*Math.abs(Co.y)+r.z*Math.abs(Co.z),c=e.dot(Co),p=t.dot(Co),f=n.dot(Co);if(Math.max(-Math.max(c,p,f),Math.min(c,p,f))>o)return!1}return!0}var $2=new eo,kc=new oe,Z0=new oe,to=class{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$2.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kc.subVectors(e,this.center);let t=kc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(kc,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Z0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kc.copy(e.center).add(Z0)),this.expandByPoint(kc.copy(e.center).sub(Z0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},da=new oe,K0=new oe,xh=new oe,Ka=new oe,Y0=new oe,yh=new oe,$0=new oe,Bo=class{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,da)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=da.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(da.copy(this.origin).addScaledVector(this.direction,t),da.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){K0.copy(e).add(t).multiplyScalar(.5),xh.copy(t).sub(e).normalize(),Ka.copy(this.origin).sub(K0);let s=e.distanceTo(t)*.5,a=-this.direction.dot(xh),o=Ka.dot(this.direction),c=-Ka.dot(xh),p=Ka.lengthSq(),f=Math.abs(1-a*a),v,y,b,w;if(f>0)if(v=a*c-o,y=a*o-c,w=s*f,v>=0)if(y>=-w)if(y<=w){let R=1/f;v*=R,y*=R,b=v*(v+a*y+2*o)+y*(a*v+y+2*c)+p}else y=s,v=Math.max(0,-(a*y+o)),b=-v*v+y*(y+2*c)+p;else y=-s,v=Math.max(0,-(a*y+o)),b=-v*v+y*(y+2*c)+p;else y<=-w?(v=Math.max(0,-(-a*s+o)),y=v>0?-s:Math.min(Math.max(-s,-c),s),b=-v*v+y*(y+2*c)+p):y<=w?(v=0,y=Math.min(Math.max(-s,-c),s),b=y*(y+2*c)+p):(v=Math.max(0,-(a*s+o)),y=v>0?s:Math.min(Math.max(-s,-c),s),b=-v*v+y*(y+2*c)+p);else y=a>0?-s:s,v=Math.max(0,-(a*y+o)),b=-v*v+y*(y+2*c)+p;return n&&n.copy(this.origin).addScaledVector(this.direction,v),r&&r.copy(K0).addScaledVector(xh,y),b}intersectSphere(e,t){da.subVectors(e.center,this.origin);let n=da.dot(this.direction),r=da.dot(da)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,p=1/this.direction.x,f=1/this.direction.y,v=1/this.direction.z,y=this.origin;return p>=0?(n=(e.min.x-y.x)*p,r=(e.max.x-y.x)*p):(n=(e.max.x-y.x)*p,r=(e.min.x-y.x)*p),f>=0?(s=(e.min.y-y.y)*f,a=(e.max.y-y.y)*f):(s=(e.max.y-y.y)*f,a=(e.min.y-y.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),v>=0?(o=(e.min.z-y.z)*v,c=(e.max.z-y.z)*v):(o=(e.max.z-y.z)*v,c=(e.min.z-y.z)*v),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,da)!==null}intersectTriangle(e,t,n,r,s){Y0.subVectors(t,e),yh.subVectors(n,e),$0.crossVectors(Y0,yh);let a=this.direction.dot($0),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ka.subVectors(this.origin,e);let c=o*this.direction.dot(yh.crossVectors(Ka,yh));if(c<0)return null;let p=o*this.direction.dot(Y0.cross(Ka));if(p<0||c+p>a)return null;let f=-o*Ka.dot($0);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class i{constructor(e,t,n,r,s,a,o,c,p,f,v,y,b,w,R,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,p,f,v,y,b,w,R,x)}set(e,t,n,r,s,a,o,c,p,f,v,y,b,w,R,x){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=p,d[6]=f,d[10]=v,d[14]=y,d[3]=b,d[7]=w,d[11]=R,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Al.setFromMatrixColumn(e,0).length(),s=1/Al.setFromMatrixColumn(e,1).length(),a=1/Al.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),p=Math.sin(r),f=Math.cos(s),v=Math.sin(s);if(e.order==="XYZ"){let y=a*f,b=a*v,w=o*f,R=o*v;t[0]=c*f,t[4]=-c*v,t[8]=p,t[1]=b+w*p,t[5]=y-R*p,t[9]=-o*c,t[2]=R-y*p,t[6]=w+b*p,t[10]=a*c}else if(e.order==="YXZ"){let y=c*f,b=c*v,w=p*f,R=p*v;t[0]=y+R*o,t[4]=w*o-b,t[8]=a*p,t[1]=a*v,t[5]=a*f,t[9]=-o,t[2]=b*o-w,t[6]=R+y*o,t[10]=a*c}else if(e.order==="ZXY"){let y=c*f,b=c*v,w=p*f,R=p*v;t[0]=y-R*o,t[4]=-a*v,t[8]=w+b*o,t[1]=b+w*o,t[5]=a*f,t[9]=R-y*o,t[2]=-a*p,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let y=a*f,b=a*v,w=o*f,R=o*v;t[0]=c*f,t[4]=w*p-b,t[8]=y*p+R,t[1]=c*v,t[5]=R*p+y,t[9]=b*p-w,t[2]=-p,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let y=a*c,b=a*p,w=o*c,R=o*p;t[0]=c*f,t[4]=R-y*v,t[8]=w*v+b,t[1]=v,t[5]=a*f,t[9]=-o*f,t[2]=-p*f,t[6]=b*v+w,t[10]=y-R*v}else if(e.order==="XZY"){let y=a*c,b=a*p,w=o*c,R=o*p;t[0]=c*f,t[4]=-v,t[8]=p*f,t[1]=y*v+R,t[5]=a*f,t[9]=b*v-w,t[2]=w*v-b,t[6]=o*f,t[10]=R*v+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(J2,e,j2)}lookAt(e,t,n){let r=this.elements;return Kr.subVectors(e,t),Kr.lengthSq()===0&&(Kr.z=1),Kr.normalize(),Ya.crossVectors(n,Kr),Ya.lengthSq()===0&&(Math.abs(n.z)===1?Kr.x+=1e-4:Kr.z+=1e-4,Kr.normalize(),Ya.crossVectors(n,Kr)),Ya.normalize(),_h.crossVectors(Kr,Ya),r[0]=Ya.x,r[4]=_h.x,r[8]=Kr.x,r[1]=Ya.y,r[5]=_h.y,r[9]=Kr.y,r[2]=Ya.z,r[6]=_h.z,r[10]=Kr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],p=n[12],f=n[1],v=n[5],y=n[9],b=n[13],w=n[2],R=n[6],x=n[10],d=n[14],k=n[3],z=n[7],I=n[11],q=n[15],X=r[0],N=r[4],$=r[8],P=r[12],A=r[1],V=r[5],me=r[9],ne=r[13],_e=r[2],O=r[6],he=r[10],We=r[14],xe=r[3],nt=r[7],Ke=r[11],Ye=r[15];return s[0]=a*X+o*A+c*_e+p*xe,s[4]=a*N+o*V+c*O+p*nt,s[8]=a*$+o*me+c*he+p*Ke,s[12]=a*P+o*ne+c*We+p*Ye,s[1]=f*X+v*A+y*_e+b*xe,s[5]=f*N+v*V+y*O+b*nt,s[9]=f*$+v*me+y*he+b*Ke,s[13]=f*P+v*ne+y*We+b*Ye,s[2]=w*X+R*A+x*_e+d*xe,s[6]=w*N+R*V+x*O+d*nt,s[10]=w*$+R*me+x*he+d*Ke,s[14]=w*P+R*ne+x*We+d*Ye,s[3]=k*X+z*A+I*_e+q*xe,s[7]=k*N+z*V+I*O+q*nt,s[11]=k*$+z*me+I*he+q*Ke,s[15]=k*P+z*ne+I*We+q*Ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],p=e[13],f=e[2],v=e[6],y=e[10],b=e[14],w=e[3],R=e[7],x=e[11],d=e[15];return w*(+s*c*v-r*p*v-s*o*y+n*p*y+r*o*b-n*c*b)+R*(+t*c*b-t*p*y+s*a*y-r*a*b+r*p*f-s*c*f)+x*(+t*p*v-t*o*b-s*a*v+n*a*b+s*o*f-n*p*f)+d*(-r*o*f-t*c*v+t*o*y+r*a*v-n*a*y+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],p=e[7],f=e[8],v=e[9],y=e[10],b=e[11],w=e[12],R=e[13],x=e[14],d=e[15],k=v*x*p-R*y*p+R*c*b-o*x*b-v*c*d+o*y*d,z=w*y*p-f*x*p-w*c*b+a*x*b+f*c*d-a*y*d,I=f*R*p-w*v*p+w*o*b-a*R*b-f*o*d+a*v*d,q=w*v*c-f*R*c-w*o*y+a*R*y+f*o*x-a*v*x,X=t*k+n*z+r*I+s*q;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/X;return e[0]=k*N,e[1]=(R*y*s-v*x*s-R*r*b+n*x*b+v*r*d-n*y*d)*N,e[2]=(o*x*s-R*c*s+R*r*p-n*x*p-o*r*d+n*c*d)*N,e[3]=(v*c*s-o*y*s-v*r*p+n*y*p+o*r*b-n*c*b)*N,e[4]=z*N,e[5]=(f*x*s-w*y*s+w*r*b-t*x*b-f*r*d+t*y*d)*N,e[6]=(w*c*s-a*x*s-w*r*p+t*x*p+a*r*d-t*c*d)*N,e[7]=(a*y*s-f*c*s+f*r*p-t*y*p-a*r*b+t*c*b)*N,e[8]=I*N,e[9]=(w*v*s-f*R*s-w*n*b+t*R*b+f*n*d-t*v*d)*N,e[10]=(a*R*s-w*o*s+w*n*p-t*R*p-a*n*d+t*o*d)*N,e[11]=(f*o*s-a*v*s-f*n*p+t*v*p+a*n*b-t*o*b)*N,e[12]=q*N,e[13]=(f*R*r-w*v*r+w*n*y-t*R*y-f*n*x+t*v*x)*N,e[14]=(w*o*r-a*R*r-w*n*c+t*R*c+a*n*x-t*o*x)*N,e[15]=(a*v*r-f*o*r+f*n*c-t*v*c-a*n*y+t*o*y)*N,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,p=s*a,f=s*o;return this.set(p*a+n,p*o-r*c,p*c+r*o,0,p*o+r*c,f*o+n,f*c-r*a,0,p*c-r*o,f*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,p=s+s,f=a+a,v=o+o,y=s*p,b=s*f,w=s*v,R=a*f,x=a*v,d=o*v,k=c*p,z=c*f,I=c*v,q=n.x,X=n.y,N=n.z;return r[0]=(1-(R+d))*q,r[1]=(b+I)*q,r[2]=(w-z)*q,r[3]=0,r[4]=(b-I)*X,r[5]=(1-(y+d))*X,r[6]=(x+k)*X,r[7]=0,r[8]=(w+z)*N,r[9]=(x-k)*N,r[10]=(1-(y+R))*N,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Al.set(r[0],r[1],r[2]).length(),a=Al.set(r[4],r[5],r[6]).length(),o=Al.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ws.copy(this);let p=1/s,f=1/a,v=1/o;return ws.elements[0]*=p,ws.elements[1]*=p,ws.elements[2]*=p,ws.elements[4]*=f,ws.elements[5]*=f,ws.elements[6]*=f,ws.elements[8]*=v,ws.elements[9]*=v,ws.elements[10]*=v,t.setFromRotationMatrix(ws),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Os){let c=this.elements,p=2*s/(t-e),f=2*s/(n-r),v=(t+e)/(t-e),y=(n+r)/(n-r),b,w;if(o===Os)b=-(a+s)/(a-s),w=-2*a*s/(a-s);else if(o===Wc)b=-a/(a-s),w=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=p,c[4]=0,c[8]=v,c[12]=0,c[1]=0,c[5]=f,c[9]=y,c[13]=0,c[2]=0,c[6]=0,c[10]=b,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Os){let c=this.elements,p=1/(t-e),f=1/(n-r),v=1/(a-s),y=(t+e)*p,b=(n+r)*f,w,R;if(o===Os)w=(a+s)*v,R=-2*v;else if(o===Wc)w=s*v,R=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*p,c[4]=0,c[8]=0,c[12]=-y,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-b,c[2]=0,c[6]=0,c[10]=R,c[14]=-w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Al=new oe,ws=new ai,J2=new oe(0,0,0),j2=new oe(1,1,1),Ya=new oe,_h=new oe,Kr=new oe,Q1=new ai,eg=new yi,$r=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],p=r[5],f=r[9],v=r[2],y=r[6],b=r[10];switch(t){case"XYZ":this._y=Math.asin(Vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,b),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Vn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,b),this._z=Math.atan2(c,p)):(this._y=Math.atan2(-v,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-v,b),this._z=Math.atan2(-a,p)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Vn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(y,b),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,p));break;case"YZX":this._z=Math.asin(Vn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,p),this._y=Math.atan2(-v,s)):(this._x=0,this._y=Math.atan2(o,b));break;case"XZY":this._z=Math.asin(-Vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Q1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Q1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eg.setFromEuler(this),this.setFromQuaternion(eg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$r.DEFAULT_ORDER="XYZ";var Nl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Q2=0,tg=new oe,Rl=new yi,pa=new ai,bh=new oe,Uc=new oe,ey=new oe,ty=new yi,ng=new oe(1,0,0),ig=new oe(0,1,0),rg=new oe(0,0,1),sg={type:"added"},ny={type:"removed"},Cl={type:"childadded",child:null},J0={type:"childremoved",child:null},Hr=class i extends ya{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q2++}),this.uuid=Kl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new oe,t=new $r,n=new yi,r=new oe(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ai},normalMatrix:{value:new Dn}}),this.matrix=new ai,this.matrixWorld=new ai,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rl.setFromAxisAngle(e,t),this.quaternion.multiply(Rl),this}rotateOnWorldAxis(e,t){return Rl.setFromAxisAngle(e,t),this.quaternion.premultiply(Rl),this}rotateX(e){return this.rotateOnAxis(ng,e)}rotateY(e){return this.rotateOnAxis(ig,e)}rotateZ(e){return this.rotateOnAxis(rg,e)}translateOnAxis(e,t){return tg.copy(e).applyQuaternion(this.quaternion),this.position.add(tg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ng,e)}translateY(e){return this.translateOnAxis(ig,e)}translateZ(e){return this.translateOnAxis(rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bh.copy(e):bh.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Uc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pa.lookAt(Uc,bh,this.up):pa.lookAt(bh,Uc,this.up),this.quaternion.setFromRotationMatrix(pa),r&&(pa.extractRotation(r.matrixWorld),Rl.setFromRotationMatrix(pa),this.quaternion.premultiply(Rl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sg),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ny),J0.child=e,this.dispatchEvent(J0),J0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pa.multiply(e.parent.matrixWorld)),e.applyMatrix4(pa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sg),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uc,e,ey),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uc,ty,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let p=0,f=c.length;p<f;p++){let v=c[p];s(e.shapes,v)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,p=this.material.length;c<p;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),p=a(e.textures),f=a(e.images),v=a(e.shapes),y=a(e.skeletons),b=a(e.animations),w=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),p.length>0&&(n.textures=p),f.length>0&&(n.images=f),v.length>0&&(n.shapes=v),y.length>0&&(n.skeletons=y),b.length>0&&(n.animations=b),w.length>0&&(n.nodes=w)}return n.object=r,n;function a(o){let c=[];for(let p in o){let f=o[p];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Hr.DEFAULT_UP=new oe(0,1,0);Hr.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Es=new oe,ma=new oe,j0=new oe,ga=new oe,Pl=new oe,Ll=new oe,ag=new oe,Q0=new oe,ep=new oe,tp=new oe,np=new qn,ip=new qn,rp=new qn,ja=class i{constructor(e=new oe,t=new oe,n=new oe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Es.subVectors(e,t),r.cross(Es);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Es.subVectors(r,t),ma.subVectors(n,t),j0.subVectors(e,t);let a=Es.dot(Es),o=Es.dot(ma),c=Es.dot(j0),p=ma.dot(ma),f=ma.dot(j0),v=a*p-o*o;if(v===0)return s.set(0,0,0),null;let y=1/v,b=(p*c-o*f)*y,w=(a*f-o*c)*y;return s.set(1-b-w,w,b)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ga)===null?!1:ga.x>=0&&ga.y>=0&&ga.x+ga.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,ga)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ga.x),c.addScaledVector(a,ga.y),c.addScaledVector(o,ga.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return np.setScalar(0),ip.setScalar(0),rp.setScalar(0),np.fromBufferAttribute(e,t),ip.fromBufferAttribute(e,n),rp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(np,s.x),a.addScaledVector(ip,s.y),a.addScaledVector(rp,s.z),a}static isFrontFacing(e,t,n,r){return Es.subVectors(n,t),ma.subVectors(e,t),Es.cross(ma).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Es.subVectors(this.c,this.b),ma.subVectors(this.a,this.b),Es.cross(ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Pl.subVectors(r,n),Ll.subVectors(s,n),Q0.subVectors(e,n);let c=Pl.dot(Q0),p=Ll.dot(Q0);if(c<=0&&p<=0)return t.copy(n);ep.subVectors(e,r);let f=Pl.dot(ep),v=Ll.dot(ep);if(f>=0&&v<=f)return t.copy(r);let y=c*v-f*p;if(y<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(Pl,a);tp.subVectors(e,s);let b=Pl.dot(tp),w=Ll.dot(tp);if(w>=0&&b<=w)return t.copy(s);let R=b*p-c*w;if(R<=0&&p>=0&&w<=0)return o=p/(p-w),t.copy(n).addScaledVector(Ll,o);let x=f*w-b*v;if(x<=0&&v-f>=0&&b-w>=0)return ag.subVectors(s,r),o=(v-f)/(v-f+(b-w)),t.copy(r).addScaledVector(ag,o);let d=1/(x+R+y);return a=R*d,o=y*d,t.copy(n).addScaledVector(Pl,a).addScaledVector(Ll,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$a={h:0,s:0,l:0},Mh={h:0,s:0,l:0};function sp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var An=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Wn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wn.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Wn.workingColorSpace){if(e=X2(e,1),t=Vn(t,0,1),n=Vn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=sp(a,s,e+1/3),this.g=sp(a,s,e),this.b=sp(a,s,e-1/3)}return Wn.toWorkingColorSpace(this,r),this}setStyle(e,t=ui){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let n=lv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}copyLinearToSRGB(e){return this.r=kl(e.r),this.g=kl(e.g),this.b=kl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return Wn.fromWorkingColorSpace(mr.copy(this),e),Math.round(Vn(mr.r*255,0,255))*65536+Math.round(Vn(mr.g*255,0,255))*256+Math.round(Vn(mr.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wn.workingColorSpace){Wn.fromWorkingColorSpace(mr.copy(this),t);let n=mr.r,r=mr.g,s=mr.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,p,f=(o+a)/2;if(o===a)c=0,p=0;else{let v=a-o;switch(p=f<=.5?v/(a+o):v/(2-a-o),a){case n:c=(r-s)/v+(r<s?6:0);break;case r:c=(s-n)/v+2;break;case s:c=(n-r)/v+4;break}c/=6}return e.h=c,e.s=p,e.l=f,e}getRGB(e,t=Wn.workingColorSpace){return Wn.fromWorkingColorSpace(mr.copy(this),t),e.r=mr.r,e.g=mr.g,e.b=mr.b,e}getStyle(e=ui){Wn.fromWorkingColorSpace(mr.copy(this),e);let t=mr.r,n=mr.g,r=mr.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL($a),this.setHSL($a.h+e,$a.s+t,$a.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($a),e.getHSL(Mh);let n=V0($a.h,Mh.h,t),r=V0($a.s,Mh.s,t),s=V0($a.l,Mh.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mr=new An;An.NAMES=lv;var iy=0,_a=class extends ya{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=Kl(),this.name="",this.type="Material",this.blending=Do,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Ts,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new An(0,0,0),this.blendAlpha=0,this.depthFunc=zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Do&&(n.blending=this.blending),this.side!==cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hh&&(n.blendSrc=this.blendSrc),this.blendDst!==Ts&&(n.blendDst=this.blendDst),this.blendEquation!==Hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},no=class extends _a{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new An(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $r,this.combine=Pp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Fi=new oe,Sh=new tt,fn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vp,this.updateRanges=[],this.gpuType=fs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sh.fromBufferAttribute(this,t),Sh.applyMatrix3(e),this.setXY(t,Sh.x,Sh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Fi.fromBufferAttribute(this,t),Fi.applyMatrix3(e),this.setXYZ(t,Fi.x,Fi.y,Fi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Fi.fromBufferAttribute(this,t),Fi.applyMatrix4(e),this.setXYZ(t,Fi.x,Fi.y,Fi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fi.fromBufferAttribute(this,t),Fi.applyNormalMatrix(e),this.setXYZ(t,Fi.x,Fi.y,Fi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fi.fromBufferAttribute(this,t),Fi.transformDirection(e),this.setXYZ(t,Fi.x,Fi.y,Fi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dc(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Or(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dc(t,this.array)),t}setX(e,t){return this.normalized&&(t=Or(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dc(t,this.array)),t}setY(e,t){return this.normalized&&(t=Or(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Or(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dc(t,this.array)),t}setW(e,t){return this.normalized&&(t=Or(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Or(t,this.array),n=Or(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Or(t,this.array),n=Or(n,this.array),r=Or(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Or(t,this.array),n=Or(n,this.array),r=Or(r,this.array),s=Or(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vp&&(e.usage=this.usage),e}};var Zc=class extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Kc=class extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pi=class extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},ry=0,os=new ai,ap=new Hr,Fl=new oe,Yr=new eo,Bc=new eo,er=new oe,ti=class i extends ya{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=Kl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wp(e)?Kc:Zc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Dn().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return os.makeRotationFromQuaternion(e),this.applyMatrix4(os),this}rotateX(e){return os.makeRotationX(e),this.applyMatrix4(os),this}rotateY(e){return os.makeRotationY(e),this.applyMatrix4(os),this}rotateZ(e){return os.makeRotationZ(e),this.applyMatrix4(os),this}translate(e,t,n){return os.makeTranslation(e,t,n),this.applyMatrix4(os),this}scale(e,t,n){return os.makeScale(e,t,n),this.applyMatrix4(os),this}lookAt(e){return ap.lookAt(e),ap.updateMatrix(),this.applyMatrix4(ap.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fl).negate(),this.translate(Fl.x,Fl.y,Fl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pi(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new eo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Yr.setFromBufferAttribute(s),this.morphTargetsRelative?(er.addVectors(this.boundingBox.min,Yr.min),this.boundingBox.expandByPoint(er),er.addVectors(this.boundingBox.max,Yr.max),this.boundingBox.expandByPoint(er)):(this.boundingBox.expandByPoint(Yr.min),this.boundingBox.expandByPoint(Yr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new to);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){let n=this.boundingSphere.center;if(Yr.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Bc.setFromBufferAttribute(o),this.morphTargetsRelative?(er.addVectors(Yr.min,Bc.min),Yr.expandByPoint(er),er.addVectors(Yr.max,Bc.max),Yr.expandByPoint(er)):(Yr.expandByPoint(Bc.min),Yr.expandByPoint(Bc.max))}Yr.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)er.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(er));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let p=0,f=o.count;p<f;p++)er.fromBufferAttribute(o,p),c&&(Fl.fromBufferAttribute(e,p),er.add(Fl)),r=Math.max(r,n.distanceToSquared(er))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let $=0;$<n.count;$++)o[$]=new oe,c[$]=new oe;let p=new oe,f=new oe,v=new oe,y=new tt,b=new tt,w=new tt,R=new oe,x=new oe;function d($,P,A){p.fromBufferAttribute(n,$),f.fromBufferAttribute(n,P),v.fromBufferAttribute(n,A),y.fromBufferAttribute(s,$),b.fromBufferAttribute(s,P),w.fromBufferAttribute(s,A),f.sub(p),v.sub(p),b.sub(y),w.sub(y);let V=1/(b.x*w.y-w.x*b.y);isFinite(V)&&(R.copy(f).multiplyScalar(w.y).addScaledVector(v,-b.y).multiplyScalar(V),x.copy(v).multiplyScalar(b.x).addScaledVector(f,-w.x).multiplyScalar(V),o[$].add(R),o[P].add(R),o[A].add(R),c[$].add(x),c[P].add(x),c[A].add(x))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let $=0,P=k.length;$<P;++$){let A=k[$],V=A.start,me=A.count;for(let ne=V,_e=V+me;ne<_e;ne+=3)d(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}let z=new oe,I=new oe,q=new oe,X=new oe;function N($){q.fromBufferAttribute(r,$),X.copy(q);let P=o[$];z.copy(P),z.sub(q.multiplyScalar(q.dot(P))).normalize(),I.crossVectors(X,P);let V=I.dot(c[$])<0?-1:1;a.setXYZW($,z.x,z.y,z.z,V)}for(let $=0,P=k.length;$<P;++$){let A=k[$],V=A.start,me=A.count;for(let ne=V,_e=V+me;ne<_e;ne+=3)N(e.getX(ne+0)),N(e.getX(ne+1)),N(e.getX(ne+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let y=0,b=n.count;y<b;y++)n.setXYZ(y,0,0,0);let r=new oe,s=new oe,a=new oe,o=new oe,c=new oe,p=new oe,f=new oe,v=new oe;if(e)for(let y=0,b=e.count;y<b;y+=3){let w=e.getX(y+0),R=e.getX(y+1),x=e.getX(y+2);r.fromBufferAttribute(t,w),s.fromBufferAttribute(t,R),a.fromBufferAttribute(t,x),f.subVectors(a,s),v.subVectors(r,s),f.cross(v),o.fromBufferAttribute(n,w),c.fromBufferAttribute(n,R),p.fromBufferAttribute(n,x),o.add(f),c.add(f),p.add(f),n.setXYZ(w,o.x,o.y,o.z),n.setXYZ(R,c.x,c.y,c.z),n.setXYZ(x,p.x,p.y,p.z)}else for(let y=0,b=t.count;y<b;y+=3)r.fromBufferAttribute(t,y+0),s.fromBufferAttribute(t,y+1),a.fromBufferAttribute(t,y+2),f.subVectors(a,s),v.subVectors(r,s),f.cross(v),n.setXYZ(y+0,f.x,f.y,f.z),n.setXYZ(y+1,f.x,f.y,f.z),n.setXYZ(y+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)er.fromBufferAttribute(e,t),er.normalize(),e.setXYZ(t,er.x,er.y,er.z)}toNonIndexed(){function e(o,c){let p=o.array,f=o.itemSize,v=o.normalized,y=new p.constructor(c.length*f),b=0,w=0;for(let R=0,x=c.length;R<x;R++){o.isInterleavedBufferAttribute?b=c[R]*o.data.stride+o.offset:b=c[R]*f;for(let d=0;d<f;d++)y[w++]=p[b++]}return new fn(y,f,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],p=e(c,n);t.setAttribute(o,p)}let s=this.morphAttributes;for(let o in s){let c=[],p=s[o];for(let f=0,v=p.length;f<v;f++){let y=p[f],b=e(y,n);c.push(b)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let p=a[o];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let p in c)c[p]!==void 0&&(e[p]=c[p]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let p=n[c];e.data.attributes[c]=p.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let p=this.morphAttributes[c],f=[];for(let v=0,y=p.length;v<y;v++){let b=p[v];f.push(b.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let p in r){let f=r[p];this.setAttribute(p,f.clone(t))}let s=e.morphAttributes;for(let p in s){let f=[],v=s[p];for(let y=0,b=v.length;y<b;y++)f.push(v[y].clone(t));this.morphAttributes[p]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let p=0,f=a.length;p<f;p++){let v=a[p];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},og=new ai,Po=new Bo,wh=new to,lg=new oe,Eh=new oe,Th=new oe,Ah=new oe,op=new oe,Rh=new oe,cg=new oe,Ch=new oe,Pn=class extends Hr{constructor(e=new ti,t=new no){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Rh.set(0,0,0);for(let c=0,p=s.length;c<p;c++){let f=o[c],v=s[c];f!==0&&(op.fromBufferAttribute(v,e),a?Rh.addScaledVector(op,f):Rh.addScaledVector(op.sub(t),f))}t.add(Rh)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wh.copy(n.boundingSphere),wh.applyMatrix4(s),Po.copy(e.ray).recast(e.near),!(wh.containsPoint(Po.origin)===!1&&(Po.intersectSphere(wh,lg)===null||Po.origin.distanceToSquared(lg)>(e.far-e.near)**2))&&(og.copy(s).invert(),Po.copy(e.ray).applyMatrix4(og),!(n.boundingBox!==null&&Po.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Po)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,p=s.attributes.uv,f=s.attributes.uv1,v=s.attributes.normal,y=s.groups,b=s.drawRange;if(o!==null)if(Array.isArray(a))for(let w=0,R=y.length;w<R;w++){let x=y[w],d=a[x.materialIndex],k=Math.max(x.start,b.start),z=Math.min(o.count,Math.min(x.start+x.count,b.start+b.count));for(let I=k,q=z;I<q;I+=3){let X=o.getX(I),N=o.getX(I+1),$=o.getX(I+2);r=Ph(this,d,e,n,p,f,v,X,N,$),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let w=Math.max(0,b.start),R=Math.min(o.count,b.start+b.count);for(let x=w,d=R;x<d;x+=3){let k=o.getX(x),z=o.getX(x+1),I=o.getX(x+2);r=Ph(this,a,e,n,p,f,v,k,z,I),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let w=0,R=y.length;w<R;w++){let x=y[w],d=a[x.materialIndex],k=Math.max(x.start,b.start),z=Math.min(c.count,Math.min(x.start+x.count,b.start+b.count));for(let I=k,q=z;I<q;I+=3){let X=I,N=I+1,$=I+2;r=Ph(this,d,e,n,p,f,v,X,N,$),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let w=Math.max(0,b.start),R=Math.min(c.count,b.start+b.count);for(let x=w,d=R;x<d;x+=3){let k=x,z=x+1,I=x+2;r=Ph(this,a,e,n,p,f,v,k,z,I),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function sy(i,e,t,n,r,s,a,o){let c;if(e.side===Ii?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===cs,o),c===null)return null;Ch.copy(o),Ch.applyMatrix4(i.matrixWorld);let p=t.ray.origin.distanceTo(Ch);return p<t.near||p>t.far?null:{distance:p,point:Ch.clone(),object:i}}function Ph(i,e,t,n,r,s,a,o,c,p){i.getVertexPosition(o,Eh),i.getVertexPosition(c,Th),i.getVertexPosition(p,Ah);let f=sy(i,e,t,n,Eh,Th,Ah,cg);if(f){let v=new oe;ja.getBarycoord(cg,Eh,Th,Ah,v),r&&(f.uv=ja.getInterpolatedAttribute(r,o,c,p,v,new tt)),s&&(f.uv1=ja.getInterpolatedAttribute(s,o,c,p,v,new tt)),a&&(f.normal=ja.getInterpolatedAttribute(a,o,c,p,v,new oe),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let y={a:o,b:c,c:p,normal:new oe,materialIndex:0};ja.getNormal(Eh,Th,Ah,y.normal),f.face=y,f.barycoord=v}return f}var io=class i extends ti{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],p=[],f=[],v=[],y=0,b=0;w("z","y","x",-1,-1,n,t,e,a,s,0),w("z","y","x",1,-1,n,t,-e,a,s,1),w("x","z","y",1,1,e,n,t,r,a,2),w("x","z","y",1,-1,e,n,-t,r,a,3),w("x","y","z",1,-1,e,t,n,r,s,4),w("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new pi(p,3)),this.setAttribute("normal",new pi(f,3)),this.setAttribute("uv",new pi(v,2));function w(R,x,d,k,z,I,q,X,N,$,P){let A=I/N,V=q/$,me=I/2,ne=q/2,_e=X/2,O=N+1,he=$+1,We=0,xe=0,nt=new oe;for(let Ke=0;Ke<he;Ke++){let Ye=Ke*V-ne;for(let ln=0;ln<O;ln++){let cn=ln*A-me;nt[R]=cn*k,nt[x]=Ye*z,nt[d]=_e,p.push(nt.x,nt.y,nt.z),nt[R]=0,nt[x]=0,nt[d]=X>0?1:-1,f.push(nt.x,nt.y,nt.z),v.push(ln/N),v.push(1-Ke/$),We+=1}}for(let Ke=0;Ke<$;Ke++)for(let Ye=0;Ye<N;Ye++){let ln=y+Ye+O*Ke,cn=y+Ye+O*(Ke+1),Ue=y+(Ye+1)+O*(Ke+1),je=y+(Ye+1)+O*Ke;c.push(ln,cn,je),c.push(cn,Ue,je),xe+=6}o.addGroup(b,xe,P),b+=xe,y+=We}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ko(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function yr(i){let e={};for(let t=0;t<i.length;t++){let n=Ko(i[t]);for(let r in n)e[r]=n[r]}return e}function ay(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wn.workingColorSpace}var wa={clone:Ko,merge:yr},oy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ly=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends _a{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oy,this.fragmentShader=ly,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ko(e.uniforms),this.uniformsGroups=ay(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Yc=class extends Hr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ai,this.projectionMatrix=new ai,this.projectionMatrixInverse=new ai,this.coordinateSystem=Os}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ja=new oe,ug=new tt,hg=new tt,gr=class extends Yc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(H0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wh*2*Math.atan(Math.tan(H0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ja.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ja.x,Ja.y).multiplyScalar(-e/Ja.z),Ja.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ja.x,Ja.y).multiplyScalar(-e/Ja.z)}getViewSize(e,t){return this.getViewBounds(e,ug,hg),t.subVectors(hg,ug)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(H0*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,p=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/p,r*=a.width/c,n*=a.height/p}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Il=-90,Dl=1,Ol=class extends Hr{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gr(Il,Dl,e,t);r.layers=this.layers,this.add(r);let s=new gr(Il,Dl,e,t);s.layers=this.layers,this.add(s);let a=new gr(Il,Dl,e,t);a.layers=this.layers,this.add(a);let o=new gr(Il,Dl,e,t);o.layers=this.layers,this.add(o);let c=new gr(Il,Dl,e,t);c.layers=this.layers,this.add(c);let p=new gr(Il,Dl,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let p of t)this.remove(p);if(e===Os)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wc)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,p,f]=this.children,v=e.getRenderTarget(),y=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,p),n.texture.generateMipmaps=R,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(v,y,b),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},$c=class extends Oi{constructor(e,t,n,r,s,a,o,c,p,f){e=e!==void 0?e:[],t=t!==void 0?t:Wo,super(e,t,n,r,s,a,o,c,p,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hl=class extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new $c(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new io(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:Ko(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ii,blending:jr});s.uniforms.tEquirect.value=t;let a=new Pn(r,s),o=t.minFilter;return t.minFilter===xr&&(t.minFilter=vi),new Ol(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var ba=class extends Hr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $r,this.environmentIntensity=1,this.environmentRotation=new $r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var us=class extends Oi{constructor(e=null,t=1,n=1,r,s,a,o,c,p=vr,f=vr,v,y){super(null,a,o,c,p,f,r,s,v,y),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lp=new oe,cy=new oe,uy=new Dn,ls=class{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=lp.subVectors(n,t).cross(cy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(lp),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uy.getNormalMatrix(e),r=this.coplanarPoint(lp).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Lo=new to,Lh=new oe,Jc=class{constructor(e=new ls,t=new ls,n=new ls,r=new ls,s=new ls,a=new ls){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Os){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],p=r[4],f=r[5],v=r[6],y=r[7],b=r[8],w=r[9],R=r[10],x=r[11],d=r[12],k=r[13],z=r[14],I=r[15];if(n[0].setComponents(c-s,y-p,x-b,I-d).normalize(),n[1].setComponents(c+s,y+p,x+b,I+d).normalize(),n[2].setComponents(c+a,y+f,x+w,I+k).normalize(),n[3].setComponents(c-a,y-f,x-w,I-k).normalize(),n[4].setComponents(c-o,y-v,x-R,I-z).normalize(),t===Os)n[5].setComponents(c+o,y+v,x+R,I+z).normalize();else if(t===Wc)n[5].setComponents(o,v,R,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lo)}intersectsSprite(e){return Lo.center.set(0,0,0),Lo.radius=.7071067811865476,Lo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Lh.x=r.normal.x>0?e.max.x:e.min.x,Lh.y=r.normal.y>0?e.max.y:e.min.y,Lh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Lh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Kh=class extends _a{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new An(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yh=new oe,$h=new oe,fg=new ai,Nc=new Bo,Fh=new to,cp=new oe,dg=new oe,Jh=class extends Hr{constructor(e=new ti,t=new Kh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Yh.fromBufferAttribute(t,r-1),$h.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Yh.distanceTo($h);e.setAttribute("lineDistance",new pi(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fh.copy(n.boundingSphere),Fh.applyMatrix4(r),Fh.radius+=s,e.ray.intersectsSphere(Fh)===!1)return;fg.copy(r).invert(),Nc.copy(e.ray).applyMatrix4(fg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,p=this.isLineSegments?2:1,f=n.index,y=n.attributes.position;if(f!==null){let b=Math.max(0,a.start),w=Math.min(f.count,a.start+a.count);for(let R=b,x=w-1;R<x;R+=p){let d=f.getX(R),k=f.getX(R+1),z=Ih(this,e,Nc,c,d,k);z&&t.push(z)}if(this.isLineLoop){let R=f.getX(w-1),x=f.getX(b),d=Ih(this,e,Nc,c,R,x);d&&t.push(d)}}else{let b=Math.max(0,a.start),w=Math.min(y.count,a.start+a.count);for(let R=b,x=w-1;R<x;R+=p){let d=Ih(this,e,Nc,c,R,R+1);d&&t.push(d)}if(this.isLineLoop){let R=Ih(this,e,Nc,c,w-1,b);R&&t.push(R)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ih(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(Yh.fromBufferAttribute(a,r),$h.fromBufferAttribute(a,s),t.distanceSqToSegment(Yh,$h,cp,dg)>n)return;cp.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cp);if(!(c<e.near||c>e.far))return{distance:c,point:dg.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var pg=new oe,mg=new oe,Ma=class extends Jh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)pg.fromBufferAttribute(t,r),mg.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+pg.distanceTo(mg);e.setAttribute("lineDistance",new pi(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jh=class extends _a{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new An(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gg=new ai,xp=new Bo,Dh=new to,zh=new oe,ro=class extends Hr{constructor(e=new ti,t=new jh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dh.copy(n.boundingSphere),Dh.applyMatrix4(r),Dh.radius+=s,e.ray.intersectsSphere(Dh)===!1)return;gg.copy(r).invert(),xp.copy(e.ray).applyMatrix4(gg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,p=n.index,v=n.attributes.position;if(p!==null){let y=Math.max(0,a.start),b=Math.min(p.count,a.start+a.count);for(let w=y,R=b;w<R;w++){let x=p.getX(w);zh.fromBufferAttribute(v,x),vg(zh,x,c,r,e,t,this)}}else{let y=Math.max(0,a.start),b=Math.min(v.count,a.start+a.count);for(let w=y,R=b;w<R;w++)zh.fromBufferAttribute(v,w),vg(zh,w,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function vg(i,e,t,n,r,s,a){let o=xp.distanceSqToPoint(i);if(o<t){let c=new oe;xp.closestPointToPoint(i,c),c.applyMatrix4(n);let p=r.ray.origin.distanceTo(c);if(p<r.near||p>r.far)return;s.push({distance:p,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pr=class extends Hr{constructor(){super(),this.isGroup=!0,this.type="Group"}},jc=class extends Oi{constructor(e,t,n,r,s,a,o,c,p){super(e,t,n,r,s,a,o,c,p),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:vi,this.magFilter=s!==void 0?s:vi,this.generateMipmaps=!1;let f=this;function v(){f.needsUpdate=!0,e.requestVideoFrameCallback(v)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(v)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var No=class extends Oi{constructor(e,t,n,r,s,a,o,c,p){super(e,t,n,r,s,a,o,c,p),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qc=class extends Oi{constructor(e,t,n,r,s,a,o,c,p,f=Io){if(f!==Io&&f!==ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Io&&(n=co),n===void 0&&f===ko&&(n=Xo),super(null,r,s,a,o,c,f,n,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:vr,this.minFilter=c!==void 0?c:vr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,p;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),p=n[r]-a,p<0)o=r+1;else if(p>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let f=n[r],y=n[r+1]-f,b=(a-f)/y;return(r+b)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new tt:new oe);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new oe,r=[],s=[],a=[],o=new oe,c=new ai;for(let b=0;b<=e;b++){let w=b/e;r[b]=this.getTangentAt(w,new oe)}s[0]=new oe,a[0]=new oe;let p=Number.MAX_VALUE,f=Math.abs(r[0].x),v=Math.abs(r[0].y),y=Math.abs(r[0].z);f<=p&&(p=f,n.set(1,0,0)),v<=p&&(p=v,n.set(0,1,0)),y<=p&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let b=1;b<=e;b++){if(s[b]=s[b-1].clone(),a[b]=a[b-1].clone(),o.crossVectors(r[b-1],r[b]),o.length()>Number.EPSILON){o.normalize();let w=Math.acos(Vn(r[b-1].dot(r[b]),-1,1));s[b].applyMatrix4(c.makeRotationAxis(o,w))}a[b].crossVectors(r[b],s[b])}if(t===!0){let b=Math.acos(Vn(s[0].dot(s[e]),-1,1));b/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(b=-b);for(let w=1;w<=e;w++)s[w].applyMatrix4(c.makeRotationAxis(r[w],b*w)),a[w].crossVectors(r[w],s[w])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vl=class extends Jr{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new tt){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),p=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),v=Math.sin(this.aRotation),y=c-this.aX,b=p-this.aY;c=y*f-b*v+this.aX,p=y*v+b*f+this.aY}return n.set(c,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qh=class extends Vl{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xp(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,p){r(a,o,p*(o-s),p*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,p,f,v){let y=(a-s)/p-(o-s)/(p+f)+(o-a)/f,b=(o-a)/f-(c-a)/(f+v)+(c-o)/v;y*=f,b*=f,r(a,o,y,b)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var kh=new oe,up=new Xp,hp=new Xp,fp=new Xp,ef=class extends Jr{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new oe){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let p,f;this.closed||o>0?p=r[(o-1)%s]:(kh.subVectors(r[0],r[1]).add(r[0]),p=kh);let v=r[o%s],y=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(kh.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=kh),this.curveType==="centripetal"||this.curveType==="chordal"){let b=this.curveType==="chordal"?.5:.25,w=Math.pow(p.distanceToSquared(v),b),R=Math.pow(v.distanceToSquared(y),b),x=Math.pow(y.distanceToSquared(f),b);R<1e-4&&(R=1),w<1e-4&&(w=R),x<1e-4&&(x=R),up.initNonuniformCatmullRom(p.x,v.x,y.x,f.x,w,R,x),hp.initNonuniformCatmullRom(p.y,v.y,y.y,f.y,w,R,x),fp.initNonuniformCatmullRom(p.z,v.z,y.z,f.z,w,R,x)}else this.curveType==="catmullrom"&&(up.initCatmullRom(p.x,v.x,y.x,f.x,this.tension),hp.initCatmullRom(p.y,v.y,y.y,f.y,this.tension),fp.initCatmullRom(p.z,v.z,y.z,f.z,this.tension));return n.set(up.calc(c),hp.calc(c),fp.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new oe().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xg(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function hy(i,e){let t=1-i;return t*t*e}function fy(i,e){return 2*(1-i)*i*e}function dy(i,e){return i*i*e}function Oc(i,e,t,n){return hy(i,e)+fy(i,t)+dy(i,n)}function py(i,e){let t=1-i;return t*t*t*e}function my(i,e){let t=1-i;return 3*t*t*i*e}function gy(i,e){return 3*(1-i)*i*i*e}function vy(i,e){return i*i*i*e}function Hc(i,e,t,n,r){return py(i,e)+my(i,t)+gy(i,n)+vy(i,r)}var eu=class extends Jr{constructor(e=new tt,t=new tt,n=new tt,r=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new tt){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Hc(e,r.x,s.x,a.x,o.x),Hc(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tf=class extends Jr{constructor(e=new oe,t=new oe,n=new oe,r=new oe){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new oe){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Hc(e,r.x,s.x,a.x,o.x),Hc(e,r.y,s.y,a.y,o.y),Hc(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tu=class extends Jr{constructor(e=new tt,t=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new tt){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new tt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nf=class extends Jr{constructor(e=new oe,t=new oe){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=class extends Jr{constructor(e=new tt,t=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new tt){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Oc(e,r.x,s.x,a.x),Oc(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rf=class extends Jr{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Oc(e,r.x,s.x,a.x),Oc(e,r.y,s.y,a.y),Oc(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends Jr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new tt){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],p=r[a],f=r[a>r.length-2?r.length-1:a+1],v=r[a>r.length-3?r.length-1:a+2];return n.set(xg(o,c.x,p.x,f.x,v.x),xg(o,c.y,p.y,f.y,v.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new tt().fromArray(r))}return this}},yp=Object.freeze({__proto__:null,ArcCurve:Qh,CatmullRomCurve3:ef,CubicBezierCurve:eu,CubicBezierCurve3:tf,EllipseCurve:Vl,LineCurve:tu,LineCurve3:nf,QuadraticBezierCurve:nu,QuadraticBezierCurve3:rf,SplineCurve:iu}),sf=class extends Jr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),p=c===0?0:1-a/c;return o.getPointAt(p,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let p=0;p<c.length;p++){let f=c[p];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new yp[r.type]().fromJSON(r))}return this}},ru=class extends sf{constructor(e){super(),this.type="Path",this.currentPoint=new tt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new tu(this.currentPoint.clone(),new tt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new nu(this.currentPoint.clone(),new tt(e,t),new tt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new eu(this.currentPoint.clone(),new tt(e,t),new tt(n,r),new tt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new iu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let p=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+p,t+f,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let p=new Vl(e,t,n,r,s,a,o,c);if(this.curves.length>0){let v=p.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(p);let f=p.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Oo=class extends ru{constructor(e){super(e),this.uuid=Kl(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ru().fromJSON(r))}return this}},xy={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=cv(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,p,f,v,y,b;if(n&&(s=Sy(i,e,s,t)),i.length>80*t){o=p=i[0],c=f=i[1];for(let w=t;w<r;w+=t)v=i[w],y=i[w+1],v<o&&(o=v),y<c&&(c=y),v>p&&(p=v),y>f&&(f=y);b=Math.max(p-o,f-c),b=b!==0?32767/b:0}return su(s,a,t,o,c,b,0),a}};function cv(i,e,t,n,r){let s,a;if(r===Dy(i,e,t,n)>0)for(s=e;s<t;s+=n)a=yg(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=yg(s,i[s],i[s+1],a);return a&&hd(a,a.next)&&(ou(a),a=a.next),a}function Ho(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(hd(t,t.next)||bi(t.prev,t,t.next)===0)){if(ou(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function su(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Ry(i,n,r,s);let o=i,c,p;for(;i.prev!==i.next;){if(c=i.prev,p=i.next,s?_y(i,n,r,s):yy(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(p.i/t|0),ou(i),i=p.next,o=p.next;continue}if(i=p,i===o){a?a===1?(i=by(Ho(i),e,t),su(i,e,t,n,r,s,2)):a===2&&My(i,e,t,n,r,s):su(Ho(i),e,t,n,r,s,1);break}}}function yy(i){let e=i.prev,t=i,n=i.next;if(bi(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,p=n.y,f=r<s?r<a?r:a:s<a?s:a,v=o<c?o<p?o:p:c<p?c:p,y=r>s?r>a?r:a:s>a?s:a,b=o>c?o>p?o:p:c>p?c:p,w=n.next;for(;w!==e;){if(w.x>=f&&w.x<=y&&w.y>=v&&w.y<=b&&zl(r,o,s,c,a,p,w.x,w.y)&&bi(w.prev,w,w.next)>=0)return!1;w=w.next}return!0}function _y(i,e,t,n){let r=i.prev,s=i,a=i.next;if(bi(r,s,a)>=0)return!1;let o=r.x,c=s.x,p=a.x,f=r.y,v=s.y,y=a.y,b=o<c?o<p?o:p:c<p?c:p,w=f<v?f<y?f:y:v<y?v:y,R=o>c?o>p?o:p:c>p?c:p,x=f>v?f>y?f:y:v>y?v:y,d=_p(b,w,e,t,n),k=_p(R,x,e,t,n),z=i.prevZ,I=i.nextZ;for(;z&&z.z>=d&&I&&I.z<=k;){if(z.x>=b&&z.x<=R&&z.y>=w&&z.y<=x&&z!==r&&z!==a&&zl(o,f,c,v,p,y,z.x,z.y)&&bi(z.prev,z,z.next)>=0||(z=z.prevZ,I.x>=b&&I.x<=R&&I.y>=w&&I.y<=x&&I!==r&&I!==a&&zl(o,f,c,v,p,y,I.x,I.y)&&bi(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;z&&z.z>=d;){if(z.x>=b&&z.x<=R&&z.y>=w&&z.y<=x&&z!==r&&z!==a&&zl(o,f,c,v,p,y,z.x,z.y)&&bi(z.prev,z,z.next)>=0)return!1;z=z.prevZ}for(;I&&I.z<=k;){if(I.x>=b&&I.x<=R&&I.y>=w&&I.y<=x&&I!==r&&I!==a&&zl(o,f,c,v,p,y,I.x,I.y)&&bi(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function by(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!hd(r,s)&&uv(r,n,n.next,s)&&au(r,s)&&au(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),ou(n),ou(n.next),n=i=s),n=n.next}while(n!==i);return Ho(n)}function My(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ly(a,o)){let c=hv(a,o);a=Ho(a,a.next),c=Ho(c,c.next),su(a,e,t,n,r,s,0),su(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Sy(i,e,t,n){let r=[],s,a,o,c,p;for(s=0,a=e.length;s<a;s++)o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,p=cv(i,o,c,n,!1),p===p.next&&(p.steiner=!0),r.push(Py(p));for(r.sort(wy),s=0;s<r.length;s++)t=Ey(r[s],t);return t}function wy(i,e){return i.x-e.x}function Ey(i,e){let t=Ty(i,e);if(!t)return e;let n=hv(t,i);return Ho(n,n.next),Ho(t,t.next)}function Ty(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let y=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(y<=s&&y>n&&(n=y,r=t.x<t.next.x?t:t.next,y===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,c=r.x,p=r.y,f=1/0,v;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&zl(a<p?s:n,a,c,p,a<p?n:s,a,t.x,t.y)&&(v=Math.abs(a-t.y)/(s-t.x),au(t,i)&&(v<f||v===f&&(t.x>r.x||t.x===r.x&&Ay(r,t)))&&(r=t,f=v)),t=t.next;while(t!==o);return r}function Ay(i,e){return bi(i.prev,i,e.prev)<0&&bi(e.next,i,i.next)<0}function Ry(i,e,t,n){let r=i;do r.z===0&&(r.z=_p(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Cy(r)}function Cy(i){let e,t,n,r,s,a,o,c,p=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<p&&(o++,n=n.nextZ,!!n);e++);for(c=p;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,p*=2}while(a>1);return i}function _p(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Py(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zl(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Ly(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fy(i,e)&&(au(i,e)&&au(e,i)&&Iy(i,e)&&(bi(i.prev,i,e.prev)||bi(i,e.prev,e))||hd(i,e)&&bi(i.prev,i,i.next)>0&&bi(e.prev,e,e.next)>0)}function bi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hd(i,e){return i.x===e.x&&i.y===e.y}function uv(i,e,t,n){let r=Bh(bi(i,e,t)),s=Bh(bi(i,e,n)),a=Bh(bi(t,n,i)),o=Bh(bi(t,n,e));return!!(r!==s&&a!==o||r===0&&Uh(i,t,e)||s===0&&Uh(i,n,e)||a===0&&Uh(t,i,n)||o===0&&Uh(t,e,n))}function Uh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bh(i){return i>0?1:i<0?-1:0}function Fy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&uv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function au(i,e){return bi(i.prev,i,i.next)<0?bi(i,e,i.next)>=0&&bi(i,i.prev,e)>=0:bi(i,e,i.prev)<0||bi(i,i.next,e)<0}function Iy(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hv(i,e){let t=new bp(i.i,i.x,i.y),n=new bp(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function yg(i,e,t,n){let r=new bp(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ou(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bp(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Dy(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Ul=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];_g(e),bg(n,e);let a=e.length;t.forEach(_g);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,bg(n,t[c]);let o=xy.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function _g(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function bg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Gl=class i extends ti{constructor(e=new Oo([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let p=e[o];a(p)}this.setAttribute("position",new pi(r,3)),this.setAttribute("uv",new pi(s,2)),this.computeVertexNormals();function a(o){let c=[],p=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1,y=t.bevelEnabled!==void 0?t.bevelEnabled:!0,b=t.bevelThickness!==void 0?t.bevelThickness:.2,w=t.bevelSize!==void 0?t.bevelSize:b-.1,R=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,k=t.UVGenerator!==void 0?t.UVGenerator:zy,z,I=!1,q,X,N,$;d&&(z=d.getSpacedPoints(f),I=!0,y=!1,q=d.computeFrenetFrames(f,!1),X=new oe,N=new oe,$=new oe),y||(x=0,b=0,w=0,R=0);let P=o.extractPoints(p),A=P.shape,V=P.holes;if(!Ul.isClockWise(A)){A=A.reverse();for(let le=0,Te=V.length;le<Te;le++){let B=V[le];Ul.isClockWise(B)&&(V[le]=B.reverse())}}let ne=Ul.triangulateShape(A,V),_e=A;for(let le=0,Te=V.length;le<Te;le++){let B=V[le];A=A.concat(B)}function O(le,Te,B){return Te||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(Te,B)}let he=A.length,We=ne.length;function xe(le,Te,B){let wt,Be,Rt,ft=le.x-Te.x,an=le.y-Te.y,Tt=B.x-le.x,G=B.y-le.y,L=ft*ft+an*an,fe=ft*G-an*Tt;if(Math.abs(fe)>Number.EPSILON){let Fe=Math.sqrt(L),qe=Math.sqrt(Tt*Tt+G*G),Ne=Te.x-an/Fe,vt=Te.y+ft/Fe,Mt=B.x-G/qe,xt=B.y+Tt/qe,Ln=((Mt-Ne)*G-(xt-vt)*Tt)/(ft*G-an*Tt);wt=Ne+ft*Ln-le.x,Be=vt+an*Ln-le.y;let ot=wt*wt+Be*Be;if(ot<=2)return new tt(wt,Be);Rt=Math.sqrt(ot/2)}else{let Fe=!1;ft>Number.EPSILON?Tt>Number.EPSILON&&(Fe=!0):ft<-Number.EPSILON?Tt<-Number.EPSILON&&(Fe=!0):Math.sign(an)===Math.sign(G)&&(Fe=!0),Fe?(wt=-an,Be=ft,Rt=Math.sqrt(L)):(wt=ft,Be=an,Rt=Math.sqrt(L/2))}return new tt(wt/Rt,Be/Rt)}let nt=[];for(let le=0,Te=_e.length,B=Te-1,wt=le+1;le<Te;le++,B++,wt++)B===Te&&(B=0),wt===Te&&(wt=0),nt[le]=xe(_e[le],_e[B],_e[wt]);let Ke=[],Ye,ln=nt.concat();for(let le=0,Te=V.length;le<Te;le++){let B=V[le];Ye=[];for(let wt=0,Be=B.length,Rt=Be-1,ft=wt+1;wt<Be;wt++,Rt++,ft++)Rt===Be&&(Rt=0),ft===Be&&(ft=0),Ye[wt]=xe(B[wt],B[Rt],B[ft]);Ke.push(Ye),ln=ln.concat(Ye)}for(let le=0;le<x;le++){let Te=le/x,B=b*Math.cos(Te*Math.PI/2),wt=w*Math.sin(Te*Math.PI/2)+R;for(let Be=0,Rt=_e.length;Be<Rt;Be++){let ft=O(_e[Be],nt[Be],wt);rt(ft.x,ft.y,-B)}for(let Be=0,Rt=V.length;Be<Rt;Be++){let ft=V[Be];Ye=Ke[Be];for(let an=0,Tt=ft.length;an<Tt;an++){let G=O(ft[an],Ye[an],wt);rt(G.x,G.y,-B)}}}let cn=w+R;for(let le=0;le<he;le++){let Te=y?O(A[le],ln[le],cn):A[le];I?(N.copy(q.normals[0]).multiplyScalar(Te.x),X.copy(q.binormals[0]).multiplyScalar(Te.y),$.copy(z[0]).add(N).add(X),rt($.x,$.y,$.z)):rt(Te.x,Te.y,0)}for(let le=1;le<=f;le++)for(let Te=0;Te<he;Te++){let B=y?O(A[Te],ln[Te],cn):A[Te];I?(N.copy(q.normals[le]).multiplyScalar(B.x),X.copy(q.binormals[le]).multiplyScalar(B.y),$.copy(z[le]).add(N).add(X),rt($.x,$.y,$.z)):rt(B.x,B.y,v/f*le)}for(let le=x-1;le>=0;le--){let Te=le/x,B=b*Math.cos(Te*Math.PI/2),wt=w*Math.sin(Te*Math.PI/2)+R;for(let Be=0,Rt=_e.length;Be<Rt;Be++){let ft=O(_e[Be],nt[Be],wt);rt(ft.x,ft.y,v+B)}for(let Be=0,Rt=V.length;Be<Rt;Be++){let ft=V[Be];Ye=Ke[Be];for(let an=0,Tt=ft.length;an<Tt;an++){let G=O(ft[an],Ye[an],wt);I?rt(G.x,G.y+z[f-1].y,z[f-1].x+B):rt(G.x,G.y,v+B)}}}Ue(),je();function Ue(){let le=r.length/3;if(y){let Te=0,B=he*Te;for(let wt=0;wt<We;wt++){let Be=ne[wt];Yt(Be[2]+B,Be[1]+B,Be[0]+B)}Te=f+x*2,B=he*Te;for(let wt=0;wt<We;wt++){let Be=ne[wt];Yt(Be[0]+B,Be[1]+B,Be[2]+B)}}else{for(let Te=0;Te<We;Te++){let B=ne[Te];Yt(B[2],B[1],B[0])}for(let Te=0;Te<We;Te++){let B=ne[Te];Yt(B[0]+he*f,B[1]+he*f,B[2]+he*f)}}n.addGroup(le,r.length/3-le,0)}function je(){let le=r.length/3,Te=0;gt(_e,Te),Te+=_e.length;for(let B=0,wt=V.length;B<wt;B++){let Be=V[B];gt(Be,Te),Te+=Be.length}n.addGroup(le,r.length/3-le,1)}function gt(le,Te){let B=le.length;for(;--B>=0;){let wt=B,Be=B-1;Be<0&&(Be=le.length-1);for(let Rt=0,ft=f+x*2;Rt<ft;Rt++){let an=he*Rt,Tt=he*(Rt+1),G=Te+wt+an,L=Te+Be+an,fe=Te+Be+Tt,Fe=Te+wt+Tt;tn(G,L,fe,Fe)}}}function rt(le,Te,B){c.push(le),c.push(Te),c.push(B)}function Yt(le,Te,B){sn(le),sn(Te),sn(B);let wt=r.length/3,Be=k.generateTopUV(n,r,wt-3,wt-2,wt-1);Xe(Be[0]),Xe(Be[1]),Xe(Be[2])}function tn(le,Te,B,wt){sn(le),sn(Te),sn(wt),sn(Te),sn(B),sn(wt);let Be=r.length/3,Rt=k.generateSideWallUV(n,r,Be-6,Be-3,Be-2,Be-1);Xe(Rt[0]),Xe(Rt[1]),Xe(Rt[3]),Xe(Rt[1]),Xe(Rt[2]),Xe(Rt[3])}function sn(le){r.push(c[le*3+0]),r.push(c[le*3+1]),r.push(c[le*3+2])}function Xe(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ky(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new yp[r.type]().fromJSON(r)),new i(n,e.options)}},zy={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],p=e[r*3],f=e[r*3+1];return[new tt(s,a),new tt(o,c),new tt(p,f)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],p=e[n*3],f=e[n*3+1],v=e[n*3+2],y=e[r*3],b=e[r*3+1],w=e[r*3+2],R=e[s*3],x=e[s*3+1],d=e[s*3+2];return Math.abs(o-f)<Math.abs(a-p)?[new tt(a,1-c),new tt(p,1-v),new tt(y,1-w),new tt(R,1-d)]:[new tt(o,1-c),new tt(f,1-v),new tt(b,1-w),new tt(x,1-d)]}};function ky(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mi=class i extends ti{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),p=o+1,f=c+1,v=e/o,y=t/c,b=[],w=[],R=[],x=[];for(let d=0;d<f;d++){let k=d*y-a;for(let z=0;z<p;z++){let I=z*v-s;w.push(I,-k,0),R.push(0,0,1),x.push(z/o),x.push(1-d/c)}}for(let d=0;d<c;d++)for(let k=0;k<o;k++){let z=k+p*d,I=k+p*(d+1),q=k+1+p*(d+1),X=k+1+p*d;b.push(z,I,X),b.push(I,q,X)}this.setIndex(b),this.setAttribute("position",new pi(w,3)),this.setAttribute("normal",new pi(R,3)),this.setAttribute("uv",new pi(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wl=class i extends ti{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),p=0,f=[],v=new oe,y=new oe,b=[],w=[],R=[],x=[];for(let d=0;d<=n;d++){let k=[],z=d/n,I=0;d===0&&a===0?I=.5/t:d===n&&c===Math.PI&&(I=-.5/t);for(let q=0;q<=t;q++){let X=q/t;v.x=-e*Math.cos(r+X*s)*Math.sin(a+z*o),v.y=e*Math.cos(a+z*o),v.z=e*Math.sin(r+X*s)*Math.sin(a+z*o),w.push(v.x,v.y,v.z),y.copy(v).normalize(),R.push(y.x,y.y,y.z),x.push(X+I,1-z),k.push(p++)}f.push(k)}for(let d=0;d<n;d++)for(let k=0;k<t;k++){let z=f[d][k+1],I=f[d][k],q=f[d+1][k],X=f[d+1][k+1];(d!==0||a>0)&&b.push(z,I,X),(d!==n-1||c<Math.PI)&&b.push(I,q,X)}this.setIndex(b),this.setAttribute("position",new pi(w,3)),this.setAttribute("normal",new pi(R,3)),this.setAttribute("uv",new pi(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var lu=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var af=class extends _a{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},of=class extends _a{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nh(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Uy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lf=class extends Vo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dp,endingEnd:dp}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pp:s=e,o=2*t-n;break;case mp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pp:a=e,c=2*n-t;break;case mp:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let p=(n-t)*.5,f=this.valueSize;this._weightPrev=p/(t-o),this._weightNext=p/(c-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,p=c-o,f=this._offsetPrev,v=this._offsetNext,y=this._weightPrev,b=this._weightNext,w=(n-t)/(r-t),R=w*w,x=R*w,d=-y*x+2*y*R-y*w,k=(1+y)*x+(-1.5-2*y)*R+(-.5+y)*w+1,z=(-1-b)*x+(1.5+b)*R+.5*w,I=b*x-b*R;for(let q=0;q!==o;++q)s[q]=d*a[f+q]+k*a[p+q]+z*a[c+q]+I*a[v+q];return s}},cf=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,p=c-o,f=(n-t)/(r-t),v=1-f;for(let y=0;y!==o;++y)s[y]=a[p+y]*v+a[c+y]*f;return s}},uf=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hs=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nh(t,this.TimeBufferType),this.values=Nh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Nh(e.times,Array),values:Nh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vc:t=this.InterpolantFactoryMethodDiscrete;break;case Gh:t=this.InterpolantFactoryMethodLinear;break;case Oh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vc;case this.InterpolantFactoryMethodLinear:return Gh;case this.InterpolantFactoryMethodSmooth:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Uy(r))for(let o=0,c=r.length;o!==c;++o){let p=r[o];if(isNaN(p)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,p),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Oh,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,p=e[o],f=e[o+1];if(p!==f&&(o!==1||p!==e[0]))if(r)c=!0;else{let v=o*n,y=v-n,b=v+n;for(let w=0;w!==n;++w){let R=t[v+w];if(R!==t[y+w]||R!==t[b+w]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let v=o*n,y=a*n;for(let b=0;b!==n;++b)t[y+b]=t[v+b]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,p=0;p!==n;++p)t[c+p]=t[o+p];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};hs.prototype.TimeBufferType=Float32Array;hs.prototype.ValueBufferType=Float32Array;hs.prototype.DefaultInterpolation=Gh;var so=class extends hs{constructor(e,t,n){super(e,t,n)}};so.prototype.ValueTypeName="bool";so.prototype.ValueBufferType=Array;so.prototype.DefaultInterpolation=Vc;so.prototype.InterpolantFactoryMethodLinear=void 0;so.prototype.InterpolantFactoryMethodSmooth=void 0;var hf=class extends hs{};hf.prototype.ValueTypeName="color";var ff=class extends hs{};ff.prototype.ValueTypeName="number";var df=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),p=e*o;for(let f=p+o;p!==f;p+=4)yi.slerpFlat(s,0,a,p-o,a,p,c);return s}},cu=class extends hs{InterpolantFactoryMethodLinear(e){return new df(this.times,this.values,this.getValueSize(),e)}};cu.prototype.ValueTypeName="quaternion";cu.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends hs{constructor(e,t,n){super(e,t,n)}};ao.prototype.ValueTypeName="string";ao.prototype.ValueBufferType=Array;ao.prototype.DefaultInterpolation=Vc;ao.prototype.InterpolantFactoryMethodLinear=void 0;ao.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends hs{};pf.prototype.ValueTypeName="vector";var Mp={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},mf=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,p=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,v){return p.push(f,v),this},this.removeHandler=function(f){let v=p.indexOf(f);return v!==-1&&p.splice(v,2),this},this.getHandler=function(f){for(let v=0,y=p.length;v<y;v+=2){let b=p[v],w=p[v+1];if(b.global&&(b.lastIndex=0),b.test(f))return w}return null}}},fv=new mf,ql=class{constructor(e){this.manager=e!==void 0?e:fv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var gf=class extends ql{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Mp.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Bl("img");function c(){f(),Mp.add(e,this),t&&t(this),s.manager.itemEnd(e)}function p(v){f(),r&&r(v),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",p,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",p,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var uu=class extends ql{constructor(e){super(e)}load(e,t,n,r){let s=new Oi,a=new gf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}};var oo=class extends Yc{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let p=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=p*this.view.offsetX,a=s+p*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var vf=class extends gr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Go=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Mg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Mg(){return performance.now()}var Zp="\\[\\]\\.:\\/",By=new RegExp("["+Zp+"]","g"),Kp="[^"+Zp+"]",Ny="[^"+Zp.replace("\\.","")+"]",Oy=/((?:WC+[\/:])*)/.source.replace("WC",Kp),Hy=/(WCOD+)?/.source.replace("WCOD",Ny),Vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kp),Gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kp),Wy=new RegExp("^"+Oy+Hy+Vy+Gy+"$"),qy=["material","materials","bones","map"],Sp=class{constructor(e,t,n){let r=n||di.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},di=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(By,"")}static parseTrackName(e){let t=Wy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);qy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let p=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===p){p=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(p!==void 0){if(e[p]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[p]}}let a=e[r];if(a===void 0){let p=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+p+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};di.Composite=Sp;di.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};di.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};di.prototype.GetterByBindingType=[di.prototype._getValue_direct,di.prototype._getValue_array,di.prototype._getValue_arrayElement,di.prototype._getValue_toArray];di.prototype.SetterByBindingTypeAndVersioning=[[di.prototype._setValue_direct,di.prototype._setValue_direct_setNeedsUpdate,di.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[di.prototype._setValue_array,di.prototype._setValue_array_setNeedsUpdate,di.prototype._setValue_array_setMatrixWorldNeedsUpdate],[di.prototype._setValue_arrayElement,di.prototype._setValue_arrayElement_setNeedsUpdate,di.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[di.prototype._setValue_fromArray,di.prototype._setValue_fromArray_setNeedsUpdate,di.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ww=new Float32Array(1);var Sg=new ai,hu=class{constructor(e,t,n=0,r=1/0){this.ray=new Bo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sg),this}intersectObject(e,t=!0,n=[]){return wp(e,this,n,t),n.sort(wg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)wp(e[r],this,n,t);return n.sort(wg),n}};function wg(i,e){return i.distance-e.distance}function wp(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)wp(s[a],e,t,!0)}}function Yp(i,e,t,n){let r=Xy(n);switch(t){case zp:return i*e;case Up:return i*e;case Bp:return i*e*2;case Np:return i*e/r.components*r.byteLength;case kf:return i*e/r.components*r.byteLength;case Op:return i*e*2/r.components*r.byteLength;case Uf:return i*e*2/r.components*r.byteLength;case kp:return i*e*3/r.components*r.byteLength;case zi:return i*e*4/r.components*r.byteLength;case Bf:return i*e*4/r.components*r.byteLength;case pu:case mu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gu:case vu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Of:case Vf:return Math.max(i,16)*Math.max(e,8)/4;case Nf:case Hf:return Math.max(i,8)*Math.max(e,8)/2;case Gf:case Wf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $f:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ed:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case td:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case id:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xu:case ad:case od:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hp:case ld:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cd:case ud:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xy(i){switch(i){case Gs:case Fp:return{byteLength:1,components:1};case Zl:case Ip:case Di:return{byteLength:2,components:1};case Df:case zf:return{byteLength:2,components:4};case co:case If:case fs:return{byteLength:4,components:1};case Dp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function kv(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function t_(i){let e=new WeakMap;function t(o,c){let p=o.array,f=o.usage,v=p.byteLength,y=i.createBuffer();i.bindBuffer(c,y),i.bufferData(c,p,f),o.onUploadCallback();let b;if(p instanceof Float32Array)b=i.FLOAT;else if(p instanceof Uint16Array)o.isFloat16BufferAttribute?b=i.HALF_FLOAT:b=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)b=i.SHORT;else if(p instanceof Uint32Array)b=i.UNSIGNED_INT;else if(p instanceof Int32Array)b=i.INT;else if(p instanceof Int8Array)b=i.BYTE;else if(p instanceof Uint8Array)b=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)b=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:b,bytesPerElement:p.BYTES_PER_ELEMENT,version:o.version,size:v}}function n(o,c,p){let f=c.array,v=c.updateRanges;if(i.bindBuffer(p,o),v.length===0)i.bufferSubData(p,0,f);else{v.sort((b,w)=>b.start-w.start);let y=0;for(let b=1;b<v.length;b++){let w=v[y],R=v[b];R.start<=w.start+w.count+1?w.count=Math.max(w.count,R.start+R.count-w.start):(++y,v[y]=R)}v.length=y+1;for(let b=0,w=v.length;b<w;b++){let R=v[b];i.bufferSubData(p,R.start*f.BYTES_PER_ELEMENT,f,R.start,R.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let p=e.get(o);if(p===void 0)e.set(o,t(o,c));else if(p.version<o.version){if(p.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,o,c),p.version=o.version}}return{get:r,remove:s,update:a}}var n_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i_=`#ifdef USE_ALPHAHASH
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
#endif`,r_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l_=`#ifdef USE_AOMAP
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
#endif`,c_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u_=`#ifdef USE_BATCHING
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
#endif`,h_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m_=`#ifdef USE_IRIDESCENCE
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
#endif`,g_=`#ifdef USE_BUMPMAP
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,E_=`#define PI 3.141592653589793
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
} // validated`,T_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,A_=`vec3 transformedNormal = objectNormal;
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
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F_="gl_FragColor = linearToOutputTexel( gl_FragColor );",I_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D_=`#ifdef USE_ENVMAP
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
	
#endif`,k_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G_=`#ifdef USE_GRADIENTMAP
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
}`,W_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z_=`uniform bool receiveShadow;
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
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q_=`PhysicalMaterial material;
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
#endif`,eb=`struct PhysicalMaterial {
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
}`,tb=`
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
#endif`,nb=`#if defined( RE_IndirectDiffuse )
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
#endif`,ib=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ab=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ob=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ub=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,db=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vb=`#ifdef USE_MORPHTARGETS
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
#endif`,xb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_b=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wb=`#ifdef USE_NORMALMAP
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
#endif`,Eb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ab=`#ifdef USE_CLEARCOATMAP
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
#endif`,Cb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ib=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Db=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ub=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ob=`float getShadowMask() {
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
}`,Hb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vb=`#ifdef USE_SKINNING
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
#endif`,Gb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wb=`#ifdef USE_SKINNING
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
#endif`,qb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yb=`#ifdef USE_TRANSMISSION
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
#endif`,$b=`#ifdef USE_TRANSMISSION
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
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nM=`uniform sampler2D t2D;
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
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oM=`#include <common>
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
}`,lM=`#if DEPTH_PACKING == 3200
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
}`,cM=`#define DISTANCE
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
}`,uM=`#define DISTANCE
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
}`,hM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dM=`uniform float scale;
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#include <common>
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
}`,gM=`uniform vec3 diffuse;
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
}`,vM=`#define LAMBERT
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
}`,xM=`#define LAMBERT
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
}`,yM=`#define MATCAP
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
}`,_M=`#define MATCAP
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
}`,bM=`#define NORMAL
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
}`,MM=`#define NORMAL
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
}`,SM=`#define PHONG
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
}`,wM=`#define PHONG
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
}`,EM=`#define STANDARD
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
}`,TM=`#define STANDARD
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
}`,AM=`#define TOON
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
}`,RM=`#define TOON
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
}`,CM=`uniform float size;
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
}`,PM=`uniform vec3 diffuse;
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
}`,LM=`#include <common>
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
}`,FM=`uniform vec3 color;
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
}`,IM=`uniform float rotation;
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
}`,DM=`uniform vec3 diffuse;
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
}`,Un={alphahash_fragment:n_,alphahash_pars_fragment:i_,alphamap_fragment:r_,alphamap_pars_fragment:s_,alphatest_fragment:a_,alphatest_pars_fragment:o_,aomap_fragment:l_,aomap_pars_fragment:c_,batching_pars_vertex:u_,batching_vertex:h_,begin_vertex:f_,beginnormal_vertex:d_,bsdfs:p_,iridescence_fragment:m_,bumpmap_pars_fragment:g_,clipping_planes_fragment:v_,clipping_planes_pars_fragment:x_,clipping_planes_pars_vertex:y_,clipping_planes_vertex:__,color_fragment:b_,color_pars_fragment:M_,color_pars_vertex:S_,color_vertex:w_,common:E_,cube_uv_reflection_fragment:T_,defaultnormal_vertex:A_,displacementmap_pars_vertex:R_,displacementmap_vertex:C_,emissivemap_fragment:P_,emissivemap_pars_fragment:L_,colorspace_fragment:F_,colorspace_pars_fragment:I_,envmap_fragment:D_,envmap_common_pars_fragment:z_,envmap_pars_fragment:k_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:K_,envmap_vertex:B_,fog_vertex:N_,fog_pars_vertex:O_,fog_fragment:H_,fog_pars_fragment:V_,gradientmap_pars_fragment:G_,lightmap_pars_fragment:W_,lights_lambert_fragment:q_,lights_lambert_pars_fragment:X_,lights_pars_begin:Z_,lights_toon_fragment:Y_,lights_toon_pars_fragment:$_,lights_phong_fragment:J_,lights_phong_pars_fragment:j_,lights_physical_fragment:Q_,lights_physical_pars_fragment:eb,lights_fragment_begin:tb,lights_fragment_maps:nb,lights_fragment_end:ib,logdepthbuf_fragment:rb,logdepthbuf_pars_fragment:sb,logdepthbuf_pars_vertex:ab,logdepthbuf_vertex:ob,map_fragment:lb,map_pars_fragment:cb,map_particle_fragment:ub,map_particle_pars_fragment:hb,metalnessmap_fragment:fb,metalnessmap_pars_fragment:db,morphinstance_vertex:pb,morphcolor_vertex:mb,morphnormal_vertex:gb,morphtarget_pars_vertex:vb,morphtarget_vertex:xb,normal_fragment_begin:yb,normal_fragment_maps:_b,normal_pars_fragment:bb,normal_pars_vertex:Mb,normal_vertex:Sb,normalmap_pars_fragment:wb,clearcoat_normal_fragment_begin:Eb,clearcoat_normal_fragment_maps:Tb,clearcoat_pars_fragment:Ab,iridescence_pars_fragment:Rb,opaque_fragment:Cb,packing:Pb,premultiplied_alpha_fragment:Lb,project_vertex:Fb,dithering_fragment:Ib,dithering_pars_fragment:Db,roughnessmap_fragment:zb,roughnessmap_pars_fragment:kb,shadowmap_pars_fragment:Ub,shadowmap_pars_vertex:Bb,shadowmap_vertex:Nb,shadowmask_pars_fragment:Ob,skinbase_vertex:Hb,skinning_pars_vertex:Vb,skinning_vertex:Gb,skinnormal_vertex:Wb,specularmap_fragment:qb,specularmap_pars_fragment:Xb,tonemapping_fragment:Zb,tonemapping_pars_fragment:Kb,transmission_fragment:Yb,transmission_pars_fragment:$b,uv_pars_fragment:Jb,uv_pars_vertex:jb,uv_vertex:Qb,worldpos_vertex:eM,background_vert:tM,background_frag:nM,backgroundCube_vert:iM,backgroundCube_frag:rM,cube_vert:sM,cube_frag:aM,depth_vert:oM,depth_frag:lM,distanceRGBA_vert:cM,distanceRGBA_frag:uM,equirect_vert:hM,equirect_frag:fM,linedashed_vert:dM,linedashed_frag:pM,meshbasic_vert:mM,meshbasic_frag:gM,meshlambert_vert:vM,meshlambert_frag:xM,meshmatcap_vert:yM,meshmatcap_frag:_M,meshnormal_vert:bM,meshnormal_frag:MM,meshphong_vert:SM,meshphong_frag:wM,meshphysical_vert:EM,meshphysical_frag:TM,meshtoon_vert:AM,meshtoon_frag:RM,points_vert:CM,points_frag:PM,shadow_vert:LM,shadow_frag:FM,sprite_vert:IM,sprite_frag:DM},At={common:{diffuse:{value:new An(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dn},alphaMap:{value:null},alphaMapTransform:{value:new Dn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dn}},envmap:{envMap:{value:null},envMapRotation:{value:new Dn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dn},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new An(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new An(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dn},alphaTest:{value:0},uvTransform:{value:new Dn}},sprite:{diffuse:{value:new An(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dn},alphaMap:{value:null},alphaMapTransform:{value:new Dn},alphaTest:{value:0}}},Ws={basic:{uniforms:yr([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Un.meshbasic_vert,fragmentShader:Un.meshbasic_frag},lambert:{uniforms:yr([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new An(0)}}]),vertexShader:Un.meshlambert_vert,fragmentShader:Un.meshlambert_frag},phong:{uniforms:yr([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new An(0)},specular:{value:new An(1118481)},shininess:{value:30}}]),vertexShader:Un.meshphong_vert,fragmentShader:Un.meshphong_frag},standard:{uniforms:yr([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new An(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Un.meshphysical_vert,fragmentShader:Un.meshphysical_frag},toon:{uniforms:yr([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new An(0)}}]),vertexShader:Un.meshtoon_vert,fragmentShader:Un.meshtoon_frag},matcap:{uniforms:yr([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Un.meshmatcap_vert,fragmentShader:Un.meshmatcap_frag},points:{uniforms:yr([At.points,At.fog]),vertexShader:Un.points_vert,fragmentShader:Un.points_frag},dashed:{uniforms:yr([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Un.linedashed_vert,fragmentShader:Un.linedashed_frag},depth:{uniforms:yr([At.common,At.displacementmap]),vertexShader:Un.depth_vert,fragmentShader:Un.depth_frag},normal:{uniforms:yr([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Un.meshnormal_vert,fragmentShader:Un.meshnormal_frag},sprite:{uniforms:yr([At.sprite,At.fog]),vertexShader:Un.sprite_vert,fragmentShader:Un.sprite_frag},background:{uniforms:{uvTransform:{value:new Dn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Un.background_vert,fragmentShader:Un.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dn}},vertexShader:Un.backgroundCube_vert,fragmentShader:Un.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Un.cube_vert,fragmentShader:Un.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Un.equirect_vert,fragmentShader:Un.equirect_frag},distanceRGBA:{uniforms:yr([At.common,At.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Un.distanceRGBA_vert,fragmentShader:Un.distanceRGBA_frag},shadow:{uniforms:yr([At.lights,At.fog,{color:{value:new An(0)},opacity:{value:1}}]),vertexShader:Un.shadow_vert,fragmentShader:Un.shadow_frag}};Ws.physical={uniforms:yr([Ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dn},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dn},sheen:{value:0},sheenColor:{value:new An(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dn},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dn},attenuationDistance:{value:0},attenuationColor:{value:new An(0)},specularColor:{value:new An(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dn},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dn}}]),vertexShader:Un.meshphysical_vert,fragmentShader:Un.meshphysical_frag};var fd={r:0,b:0,g:0},Yo=new $r,zM=new ai;function kM(i,e,t,n,r,s,a){let o=new An(0),c=s===!0?0:1,p,f,v=null,y=0,b=null;function w(z){let I=z.isScene===!0?z.background:null;return I&&I.isTexture&&(I=(z.backgroundBlurriness>0?t:e).get(I)),I}function R(z){let I=!1,q=w(z);q===null?d(o,c):q&&q.isColor&&(d(q,1),I=!0);let X=i.xr.getEnvironmentBlendMode();X==="additive"?n.buffers.color.setClear(0,0,0,1,a):X==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||I)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(z,I){let q=w(I);q&&(q.isCubeTexture||q.mapping===fu)?(f===void 0&&(f=new Pn(new io(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Ko(Ws.backgroundCube.uniforms),vertexShader:Ws.backgroundCube.vertexShader,fragmentShader:Ws.backgroundCube.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(X,N,$){this.matrixWorld.copyPosition($.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Yo.copy(I.backgroundRotation),Yo.x*=-1,Yo.y*=-1,Yo.z*=-1,q.isCubeTexture&&q.isRenderTargetTexture===!1&&(Yo.y*=-1,Yo.z*=-1),f.material.uniforms.envMap.value=q,f.material.uniforms.flipEnvMap.value=q.isCubeTexture&&q.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(zM.makeRotationFromEuler(Yo)),f.material.toneMapped=Wn.getTransfer(q.colorSpace)!==Qn,(v!==q||y!==q.version||b!==i.toneMapping)&&(f.material.needsUpdate=!0,v=q,y=q.version,b=i.toneMapping),f.layers.enableAll(),z.unshift(f,f.geometry,f.material,0,0,null)):q&&q.isTexture&&(p===void 0&&(p=new Pn(new Mi(2,2),new dn({name:"BackgroundMaterial",uniforms:Ko(Ws.background.uniforms),vertexShader:Ws.background.vertexShader,fragmentShader:Ws.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(p)),p.material.uniforms.t2D.value=q,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.toneMapped=Wn.getTransfer(q.colorSpace)!==Qn,q.matrixAutoUpdate===!0&&q.updateMatrix(),p.material.uniforms.uvTransform.value.copy(q.matrix),(v!==q||y!==q.version||b!==i.toneMapping)&&(p.material.needsUpdate=!0,v=q,y=q.version,b=i.toneMapping),p.layers.enableAll(),z.unshift(p,p.geometry,p.material,0,0,null))}function d(z,I){z.getRGB(fd,qp(i)),n.buffers.color.setClear(fd.r,fd.g,fd.b,I,a)}function k(){f!==void 0&&(f.geometry.dispose(),f.material.dispose()),p!==void 0&&(p.geometry.dispose(),p.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(z,I=1){o.set(z),c=I,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(z){c=z,d(o,c)},render:R,addToRenderList:x,dispose:k}}function UM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=y(null),s=r,a=!1;function o(A,V,me,ne,_e){let O=!1,he=v(ne,me,V);s!==he&&(s=he,p(s.object)),O=b(A,ne,me,_e),O&&w(A,ne,me,_e),_e!==null&&e.update(_e,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,I(A,V,me,ne),_e!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(_e).buffer))}function c(){return i.createVertexArray()}function p(A){return i.bindVertexArray(A)}function f(A){return i.deleteVertexArray(A)}function v(A,V,me){let ne=me.wireframe===!0,_e=n[A.id];_e===void 0&&(_e={},n[A.id]=_e);let O=_e[V.id];O===void 0&&(O={},_e[V.id]=O);let he=O[ne];return he===void 0&&(he=y(c()),O[ne]=he),he}function y(A){let V=[],me=[],ne=[];for(let _e=0;_e<t;_e++)V[_e]=0,me[_e]=0,ne[_e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:me,attributeDivisors:ne,object:A,attributes:{},index:null}}function b(A,V,me,ne){let _e=s.attributes,O=V.attributes,he=0,We=me.getAttributes();for(let xe in We)if(We[xe].location>=0){let Ke=_e[xe],Ye=O[xe];if(Ye===void 0&&(xe==="instanceMatrix"&&A.instanceMatrix&&(Ye=A.instanceMatrix),xe==="instanceColor"&&A.instanceColor&&(Ye=A.instanceColor)),Ke===void 0||Ke.attribute!==Ye||Ye&&Ke.data!==Ye.data)return!0;he++}return s.attributesNum!==he||s.index!==ne}function w(A,V,me,ne){let _e={},O=V.attributes,he=0,We=me.getAttributes();for(let xe in We)if(We[xe].location>=0){let Ke=O[xe];Ke===void 0&&(xe==="instanceMatrix"&&A.instanceMatrix&&(Ke=A.instanceMatrix),xe==="instanceColor"&&A.instanceColor&&(Ke=A.instanceColor));let Ye={};Ye.attribute=Ke,Ke&&Ke.data&&(Ye.data=Ke.data),_e[xe]=Ye,he++}s.attributes=_e,s.attributesNum=he,s.index=ne}function R(){let A=s.newAttributes;for(let V=0,me=A.length;V<me;V++)A[V]=0}function x(A){d(A,0)}function d(A,V){let me=s.newAttributes,ne=s.enabledAttributes,_e=s.attributeDivisors;me[A]=1,ne[A]===0&&(i.enableVertexAttribArray(A),ne[A]=1),_e[A]!==V&&(i.vertexAttribDivisor(A,V),_e[A]=V)}function k(){let A=s.newAttributes,V=s.enabledAttributes;for(let me=0,ne=V.length;me<ne;me++)V[me]!==A[me]&&(i.disableVertexAttribArray(me),V[me]=0)}function z(A,V,me,ne,_e,O,he){he===!0?i.vertexAttribIPointer(A,V,me,_e,O):i.vertexAttribPointer(A,V,me,ne,_e,O)}function I(A,V,me,ne){R();let _e=ne.attributes,O=me.getAttributes(),he=V.defaultAttributeValues;for(let We in O){let xe=O[We];if(xe.location>=0){let nt=_e[We];if(nt===void 0&&(We==="instanceMatrix"&&A.instanceMatrix&&(nt=A.instanceMatrix),We==="instanceColor"&&A.instanceColor&&(nt=A.instanceColor)),nt!==void 0){let Ke=nt.normalized,Ye=nt.itemSize,ln=e.get(nt);if(ln===void 0)continue;let cn=ln.buffer,Ue=ln.type,je=ln.bytesPerElement,gt=Ue===i.INT||Ue===i.UNSIGNED_INT||nt.gpuType===If;if(nt.isInterleavedBufferAttribute){let rt=nt.data,Yt=rt.stride,tn=nt.offset;if(rt.isInstancedInterleavedBuffer){for(let sn=0;sn<xe.locationSize;sn++)d(xe.location+sn,rt.meshPerAttribute);A.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let sn=0;sn<xe.locationSize;sn++)x(xe.location+sn);i.bindBuffer(i.ARRAY_BUFFER,cn);for(let sn=0;sn<xe.locationSize;sn++)z(xe.location+sn,Ye/xe.locationSize,Ue,Ke,Yt*je,(tn+Ye/xe.locationSize*sn)*je,gt)}else{if(nt.isInstancedBufferAttribute){for(let rt=0;rt<xe.locationSize;rt++)d(xe.location+rt,nt.meshPerAttribute);A.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let rt=0;rt<xe.locationSize;rt++)x(xe.location+rt);i.bindBuffer(i.ARRAY_BUFFER,cn);for(let rt=0;rt<xe.locationSize;rt++)z(xe.location+rt,Ye/xe.locationSize,Ue,Ke,Ye*je,Ye/xe.locationSize*rt*je,gt)}}else if(he!==void 0){let Ke=he[We];if(Ke!==void 0)switch(Ke.length){case 2:i.vertexAttrib2fv(xe.location,Ke);break;case 3:i.vertexAttrib3fv(xe.location,Ke);break;case 4:i.vertexAttrib4fv(xe.location,Ke);break;default:i.vertexAttrib1fv(xe.location,Ke)}}}}k()}function q(){$();for(let A in n){let V=n[A];for(let me in V){let ne=V[me];for(let _e in ne)f(ne[_e].object),delete ne[_e];delete V[me]}delete n[A]}}function X(A){if(n[A.id]===void 0)return;let V=n[A.id];for(let me in V){let ne=V[me];for(let _e in ne)f(ne[_e].object),delete ne[_e];delete V[me]}delete n[A.id]}function N(A){for(let V in n){let me=n[V];if(me[A.id]===void 0)continue;let ne=me[A.id];for(let _e in ne)f(ne[_e].object),delete ne[_e];delete me[A.id]}}function $(){P(),a=!0,s!==r&&(s=r,p(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:$,resetDefaultState:P,dispose:q,releaseStatesOfGeometry:X,releaseStatesOfProgram:N,initAttributes:R,enableAttribute:x,disableUnusedAttributes:k}}function BM(i,e,t){let n;function r(p){n=p}function s(p,f){i.drawArrays(n,p,f),t.update(f,n,1)}function a(p,f,v){v!==0&&(i.drawArraysInstanced(n,p,f,v),t.update(f,n,v))}function o(p,f,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,p,0,f,0,v);let b=0;for(let w=0;w<v;w++)b+=f[w];t.update(b,n,1)}function c(p,f,v,y){if(v===0)return;let b=e.get("WEBGL_multi_draw");if(b===null)for(let w=0;w<p.length;w++)a(p[w],f[w],y[w]);else{b.multiDrawArraysInstancedWEBGL(n,p,0,f,0,y,0,v);let w=0;for(let R=0;R<v;R++)w+=f[R]*y[R];t.update(w,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function NM(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(N){return!(N!==zi&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){let $=N===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Gs&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==fs&&!$)}function c(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp",f=c(p);f!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",f,"instead."),p=f);let v=t.logarithmicDepthBuffer===!0,y=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),b=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),k=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),z=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),q=w>0,X=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:p,logarithmicDepthBuffer:v,reverseDepthBuffer:y,maxTextures:b,maxVertexTextures:w,maxTextureSize:R,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:k,maxVaryings:z,maxFragmentUniforms:I,vertexTextures:q,maxSamples:X}}function OM(i){let e=this,t=null,n=0,r=!1,s=!1,a=new ls,o=new Dn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(v,y){let b=v.length!==0||y||n!==0||r;return r=y,n=v.length,b},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(v,y){t=f(v,y,0)},this.setState=function(v,y,b){let w=v.clippingPlanes,R=v.clipIntersection,x=v.clipShadows,d=i.get(v);if(!r||w===null||w.length===0||s&&!x)s?f(null):p();else{let k=s?0:n,z=k*4,I=d.clippingState||null;c.value=I,I=f(w,y,z,b);for(let q=0;q!==z;++q)I[q]=t[q];d.clippingState=I,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=k}};function p(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(v,y,b,w){let R=v!==null?v.length:0,x=null;if(R!==0){if(x=c.value,w!==!0||x===null){let d=b+R*4,k=y.matrixWorldInverse;o.getNormalMatrix(k),(x===null||x.length<d)&&(x=new Float32Array(d));for(let z=0,I=b;z!==R;++z,I+=4)a.copy(v[z]).applyMatrix4(k,o),a.normal.toArray(x,I),x[I+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,x}}function HM(i){let e=new WeakMap;function t(a,o){return o===Pf?a.mapping=Wo:o===Lf&&(a.mapping=qo),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Pf||o===Lf)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let p=new Hl(c.height);return p.fromEquirectangularTexture(i,a),e.set(a,p),a.addEventListener("dispose",r),t(p.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var $l=4,dv=[.125,.215,.35,.446,.526,.582],jo=20,$p=new oo,pv=new An,Jp=null,jp=0,Qp=0,em=!1,Jo=(1+Math.sqrt(5))/2,Yl=1/Jo,mv=[new oe(-Jo,Yl,0),new oe(Jo,Yl,0),new oe(-Yl,0,Jo),new oe(Yl,0,Jo),new oe(0,Jo,-Yl),new oe(0,Jo,Yl),new oe(-1,1,-1),new oe(1,1,-1),new oe(-1,1,1),new oe(1,1,1)],bu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Jp=this._renderer.getRenderTarget(),jp=this._renderer.getActiveCubeFace(),Qp=this._renderer.getActiveMipmapLevel(),em=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jp,jp,Qp),this._renderer.xr.enabled=em,e.scissorTest=!1,dd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wo||e.mapping===qo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jp=this._renderer.getRenderTarget(),jp=this._renderer.getActiveCubeFace(),Qp=this._renderer.getActiveMipmapLevel(),em=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:Di,format:zi,colorSpace:Uo,depthBuffer:!1},r=gv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gv(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=VM(s)),this._blurMaterial=GM(s,e,t)}return r}_compileMaterial(e){let t=new Pn(this._lodPlanes[0],e);this._renderer.compile(t,$p)}_sceneToCubeUV(e,t,n,r){let o=new gr(90,1,t,n),c=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],f=this._renderer,v=f.autoClear,y=f.toneMapping;f.getClearColor(pv),f.toneMapping=Rs,f.autoClear=!1;let b=new no({name:"PMREM.Background",side:Ii,depthWrite:!1,depthTest:!1}),w=new Pn(new io,b),R=!1,x=e.background;x?x.isColor&&(b.color.copy(x),e.background=null,R=!0):(b.color.copy(pv),R=!0);for(let d=0;d<6;d++){let k=d%3;k===0?(o.up.set(0,c[d],0),o.lookAt(p[d],0,0)):k===1?(o.up.set(0,0,c[d]),o.lookAt(0,p[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,p[d]));let z=this._cubeSize;dd(r,k*z,d>2?z:0,z,z),f.setRenderTarget(r),R&&f.render(w,o),f.render(e,o)}w.geometry.dispose(),w.material.dispose(),f.toneMapping=y,f.autoClear=v,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Wo||e.mapping===qo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vv());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Pn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;dd(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,$p)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=mv[(r-s-1)%mv.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,p=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,v=new Pn(this._lodPlanes[r],p),y=p.uniforms,b=this._sizeLods[n]-1,w=isFinite(s)?Math.PI/(2*b):2*Math.PI/(2*jo-1),R=s/w,x=isFinite(s)?1+Math.floor(f*R):jo;x>jo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${jo}`);let d=[],k=0;for(let N=0;N<jo;++N){let $=N/R,P=Math.exp(-$*$/2);d.push(P),N===0?k+=P:N<x&&(k+=2*P)}for(let N=0;N<d.length;N++)d[N]=d[N]/k;y.envMap.value=e.texture,y.samples.value=x,y.weights.value=d,y.latitudinal.value=a==="latitudinal",o&&(y.poleAxis.value=o);let{_lodMax:z}=this;y.dTheta.value=w,y.mipInt.value=z-n;let I=this._sizeLods[r],q=3*I*(r>z-$l?r-z+$l:0),X=4*(this._cubeSize-I);dd(t,q,X,3*I,2*I),c.setRenderTarget(t),c.render(v,$p)}};function VM(i){let e=[],t=[],n=[],r=i,s=i-$l+1+dv.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-$l?c=dv[a-i+$l-1]:a===0&&(c=0),n.push(c);let p=1/(o-2),f=-p,v=1+p,y=[f,f,v,f,v,v,f,f,v,v,f,v],b=6,w=6,R=3,x=2,d=1,k=new Float32Array(R*w*b),z=new Float32Array(x*w*b),I=new Float32Array(d*w*b);for(let X=0;X<b;X++){let N=X%3*2/3-1,$=X>2?0:-1,P=[N,$,0,N+2/3,$,0,N+2/3,$+1,0,N,$,0,N+2/3,$+1,0,N,$+1,0];k.set(P,R*w*X),z.set(y,x*w*X);let A=[X,X,X,X,X,X];I.set(A,d*w*X)}let q=new ti;q.setAttribute("position",new fn(k,R)),q.setAttribute("uv",new fn(z,x)),q.setAttribute("faceIndex",new fn(I,d)),e.push(q),r>$l&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gv(i,e,t){let n=new xi(i,e,t);return n.texture.mapping=fu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dd(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function GM(i,e,t){let n=new Float32Array(jo),r=new oe(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:jo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:um(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function vv(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:um(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function xv(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:um(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jr,depthTest:!1,depthWrite:!1})}function um(){return`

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
	`}function WM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,p=c===Pf||c===Lf,f=c===Wo||c===qo;if(p||f){let v=e.get(o),y=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==y)return t===null&&(t=new bu(i)),v=p?t.fromEquirectangular(o,v):t.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),v.texture;if(v!==void 0)return v.texture;{let b=o.image;return p&&b&&b.height>0||f&&b&&r(b)?(t===null&&(t=new bu(i)),v=p?t.fromEquirectangular(o):t.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),o.addEventListener("dispose",s),v.texture):null}}}return o}function r(o){let c=0,p=6;for(let f=0;f<p;f++)o[f]!==void 0&&c++;return c===p}function s(o){let c=o.target;c.removeEventListener("dispose",s);let p=e.get(c);p!==void 0&&(e.delete(c),p.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function qM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Zo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function XM(i,e,t,n){let r={},s=new WeakMap;function a(v){let y=v.target;y.index!==null&&e.remove(y.index);for(let w in y.attributes)e.remove(y.attributes[w]);y.removeEventListener("dispose",a),delete r[y.id];let b=s.get(y);b&&(e.remove(b),s.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function o(v,y){return r[y.id]===!0||(y.addEventListener("dispose",a),r[y.id]=!0,t.memory.geometries++),y}function c(v){let y=v.attributes;for(let b in y)e.update(y[b],i.ARRAY_BUFFER)}function p(v){let y=[],b=v.index,w=v.attributes.position,R=0;if(b!==null){let k=b.array;R=b.version;for(let z=0,I=k.length;z<I;z+=3){let q=k[z+0],X=k[z+1],N=k[z+2];y.push(q,X,X,N,N,q)}}else if(w!==void 0){let k=w.array;R=w.version;for(let z=0,I=k.length/3-1;z<I;z+=3){let q=z+0,X=z+1,N=z+2;y.push(q,X,X,N,N,q)}}else return;let x=new(Wp(y)?Kc:Zc)(y,1);x.version=R;let d=s.get(v);d&&e.remove(d),s.set(v,x)}function f(v){let y=s.get(v);if(y){let b=v.index;b!==null&&y.version<b.version&&p(v)}else p(v);return s.get(v)}return{get:o,update:c,getWireframeAttribute:f}}function ZM(i,e,t){let n;function r(y){n=y}let s,a;function o(y){s=y.type,a=y.bytesPerElement}function c(y,b){i.drawElements(n,b,s,y*a),t.update(b,n,1)}function p(y,b,w){w!==0&&(i.drawElementsInstanced(n,b,s,y*a,w),t.update(b,n,w))}function f(y,b,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,b,0,s,y,0,w);let x=0;for(let d=0;d<w;d++)x+=b[d];t.update(x,n,1)}function v(y,b,w,R){if(w===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let d=0;d<y.length;d++)p(y[d]/a,b[d],R[d]);else{x.multiDrawElementsInstancedWEBGL(n,b,0,s,y,0,R,0,w);let d=0;for(let k=0;k<w;k++)d+=b[k]*R[k];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=p,this.renderMultiDraw=f,this.renderMultiDrawInstances=v}function KM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function YM(i,e,t){let n=new WeakMap,r=new qn;function s(a,o,c){let p=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=f!==void 0?f.length:0,y=n.get(o);if(y===void 0||y.count!==v){let P=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",P)};y!==void 0&&y.texture.dispose();let b=o.morphAttributes.position!==void 0,w=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],k=o.morphAttributes.color||[],z=0;b===!0&&(z=1),w===!0&&(z=2),R===!0&&(z=3);let I=o.attributes.position.count*z,q=1;I>e.maxTextureSize&&(q=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let X=new Float32Array(I*q*4*v),N=new Xc(X,I,q,v);N.type=fs,N.needsUpdate=!0;let $=z*4;for(let A=0;A<v;A++){let V=x[A],me=d[A],ne=k[A],_e=I*q*4*A;for(let O=0;O<V.count;O++){let he=O*$;b===!0&&(r.fromBufferAttribute(V,O),X[_e+he+0]=r.x,X[_e+he+1]=r.y,X[_e+he+2]=r.z,X[_e+he+3]=0),w===!0&&(r.fromBufferAttribute(me,O),X[_e+he+4]=r.x,X[_e+he+5]=r.y,X[_e+he+6]=r.z,X[_e+he+7]=0),R===!0&&(r.fromBufferAttribute(ne,O),X[_e+he+8]=r.x,X[_e+he+9]=r.y,X[_e+he+10]=r.z,X[_e+he+11]=ne.itemSize===4?r.w:1)}}y={count:v,texture:N,size:new tt(I,q)},n.set(o,y),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let b=0;for(let R=0;R<p.length;R++)b+=p[R];let w=o.morphTargetsRelative?1:1-b;c.getUniforms().setValue(i,"morphTargetBaseInfluence",w),c.getUniforms().setValue(i,"morphTargetInfluences",p)}c.getUniforms().setValue(i,"morphTargetsTexture",y.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}return{update:s}}function $M(i,e,t,n){let r=new WeakMap;function s(c){let p=n.render.frame,f=c.geometry,v=e.get(c,f);if(r.get(v)!==p&&(e.update(v),r.set(v,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==p&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,p))),c.isSkinnedMesh){let y=c.skeleton;r.get(y)!==p&&(y.update(),r.set(y,p))}return v}function a(){r=new WeakMap}function o(c){let p=c.target;p.removeEventListener("dispose",o),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:s,dispose:a}}var Uv=new Oi,yv=new Qc(1,1),Bv=new Xc,Nv=new Zh,Ov=new $c,_v=[],bv=[],Mv=new Float32Array(16),Sv=new Float32Array(9),wv=new Float32Array(4);function jl(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=_v[r];if(s===void 0&&(s=new Float32Array(r),_v[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Hi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gd(i,e){let t=bv[e];t===void 0&&(t=new Int32Array(e),bv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function JM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hi(t,e))return;i.uniform2fv(this.addr,e),Vi(t,e)}}function QM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Hi(t,e))return;i.uniform3fv(this.addr,e),Vi(t,e)}}function e3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hi(t,e))return;i.uniform4fv(this.addr,e),Vi(t,e)}}function t3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Hi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vi(t,e)}else{if(Hi(t,n))return;wv.set(n),i.uniformMatrix2fv(this.addr,!1,wv),Vi(t,n)}}function n3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Hi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vi(t,e)}else{if(Hi(t,n))return;Sv.set(n),i.uniformMatrix3fv(this.addr,!1,Sv),Vi(t,n)}}function i3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Hi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vi(t,e)}else{if(Hi(t,n))return;Mv.set(n),i.uniformMatrix4fv(this.addr,!1,Mv),Vi(t,n)}}function r3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function s3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hi(t,e))return;i.uniform2iv(this.addr,e),Vi(t,e)}}function a3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hi(t,e))return;i.uniform3iv(this.addr,e),Vi(t,e)}}function o3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hi(t,e))return;i.uniform4iv(this.addr,e),Vi(t,e)}}function l3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hi(t,e))return;i.uniform2uiv(this.addr,e),Vi(t,e)}}function u3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hi(t,e))return;i.uniform3uiv(this.addr,e),Vi(t,e)}}function h3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hi(t,e))return;i.uniform4uiv(this.addr,e),Vi(t,e)}}function f3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(yv.compareFunction=Vp,s=yv):s=Uv,t.setTexture2D(e||s,r)}function d3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Nv,r)}function p3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ov,r)}function m3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Bv,r)}function g3(i){switch(i){case 5126:return JM;case 35664:return jM;case 35665:return QM;case 35666:return e3;case 35674:return t3;case 35675:return n3;case 35676:return i3;case 5124:case 35670:return r3;case 35667:case 35671:return s3;case 35668:case 35672:return a3;case 35669:case 35673:return o3;case 5125:return l3;case 36294:return c3;case 36295:return u3;case 36296:return h3;case 35678:case 36198:case 36298:case 36306:case 35682:return f3;case 35679:case 36299:case 36307:return d3;case 35680:case 36300:case 36308:case 36293:return p3;case 36289:case 36303:case 36311:case 36292:return m3}}function v3(i,e){i.uniform1fv(this.addr,e)}function x3(i,e){let t=jl(e,this.size,2);i.uniform2fv(this.addr,t)}function y3(i,e){let t=jl(e,this.size,3);i.uniform3fv(this.addr,t)}function _3(i,e){let t=jl(e,this.size,4);i.uniform4fv(this.addr,t)}function b3(i,e){let t=jl(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M3(i,e){let t=jl(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S3(i,e){let t=jl(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function w3(i,e){i.uniform1iv(this.addr,e)}function E3(i,e){i.uniform2iv(this.addr,e)}function T3(i,e){i.uniform3iv(this.addr,e)}function A3(i,e){i.uniform4iv(this.addr,e)}function R3(i,e){i.uniform1uiv(this.addr,e)}function C3(i,e){i.uniform2uiv(this.addr,e)}function P3(i,e){i.uniform3uiv(this.addr,e)}function L3(i,e){i.uniform4uiv(this.addr,e)}function F3(i,e,t){let n=this.cache,r=e.length,s=gd(t,r);Hi(n,s)||(i.uniform1iv(this.addr,s),Vi(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Uv,s[a])}function I3(i,e,t){let n=this.cache,r=e.length,s=gd(t,r);Hi(n,s)||(i.uniform1iv(this.addr,s),Vi(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Nv,s[a])}function D3(i,e,t){let n=this.cache,r=e.length,s=gd(t,r);Hi(n,s)||(i.uniform1iv(this.addr,s),Vi(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Ov,s[a])}function z3(i,e,t){let n=this.cache,r=e.length,s=gd(t,r);Hi(n,s)||(i.uniform1iv(this.addr,s),Vi(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Bv,s[a])}function k3(i){switch(i){case 5126:return v3;case 35664:return x3;case 35665:return y3;case 35666:return _3;case 35674:return b3;case 35675:return M3;case 35676:return S3;case 5124:case 35670:return w3;case 35667:case 35671:return E3;case 35668:case 35672:return T3;case 35669:case 35673:return A3;case 5125:return R3;case 36294:return C3;case 36295:return P3;case 36296:return L3;case 35678:case 36198:case 36298:case 36306:case 35682:return F3;case 35679:case 36299:case 36307:return I3;case 35680:case 36300:case 36308:case 36293:return D3;case 36289:case 36303:case 36311:case 36292:return z3}}var nm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g3(t.type)}},im=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k3(t.type)}},rm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},tm=/(\w+)(\])?(\[|\.)?/g;function Ev(i,e){i.seq.push(e),i.map[e.id]=e}function U3(i,e,t){let n=i.name,r=n.length;for(tm.lastIndex=0;;){let s=tm.exec(n),a=tm.lastIndex,o=s[1],c=s[2]==="]",p=s[3];if(c&&(o=o|0),p===void 0||p==="["&&a+2===r){Ev(t,p===void 0?new nm(o,i,e):new im(o,i,e));break}else{let v=t.map[o];v===void 0&&(v=new rm(o),Ev(t,v)),t=v}}}var Jl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);U3(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Tv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var B3=37297,N3=0;function O3(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Av=new Dn;function H3(i){Wn._getMatrix(Av,Wn.workingColorSpace,i);let e=`mat3( ${Av.elements.map(t=>t.toFixed(4))} )`;switch(Wn.getTransfer(i)){case Gc:return[e,"LinearTransferOETF"];case Qn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+O3(i.getShaderSource(e),a)}else return r}function V3(i,e){let t=H3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function G3(i,e){let t;switch(e){case Ef:t="Linear";break;case Tf:t="Reinhard";break;case Af:t="Cineon";break;case Rf:t="ACESFilmic";break;case Cf:t="AgX";break;case Xl:t="Neutral";break;case qg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pd=new oe;function W3(){Wn.getLuminanceCoefficients(pd);let i=pd.x.toFixed(4),e=pd.y.toFixed(4),t=pd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yu).join(`
`)}function X3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function yu(i){return i!==""}function Cv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K3=/^[ \t]*#include +<([\w\d./]+)>/gm;function sm(i){return i.replace(K3,$3)}var Y3=new Map;function $3(i,e){let t=Un[e];if(t===void 0){let n=Y3.get(e);if(n!==void 0)t=Un[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sm(t)}var J3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lv(i){return i.replace(J3,j3)}function j3(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Fv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Q3(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ap?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vs&&(e="SHADOWMAP_TYPE_VSM"),e}function eS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wo:case qo:e="ENVMAP_TYPE_CUBE";break;case fu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tS(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===qo&&(e="ENVMAP_MODE_REFRACTION"),e}function nS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pp:e="ENVMAP_BLENDING_MULTIPLY";break;case Gg:e="ENVMAP_BLENDING_MIX";break;case Wg:e="ENVMAP_BLENDING_ADD";break}return e}function iS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function rS(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Q3(t),p=eS(t),f=tS(t),v=nS(t),y=iS(t),b=q3(t),w=X3(s),R=r.createProgram(),x,d,k=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(yu).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(yu).join(`
`),d.length>0&&(d+=`
`)):(x=[Fv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yu).join(`
`),d=[Fv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+f:"",t.envMap?"#define "+v:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rs?"#define TONE_MAPPING":"",t.toneMapping!==Rs?Un.tonemapping_pars_fragment:"",t.toneMapping!==Rs?G3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Un.colorspace_pars_fragment,V3("linearToOutputTexel",t.outputColorSpace),W3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yu).join(`
`)),a=sm(a),a=Cv(a,t),a=Pv(a,t),o=sm(o),o=Cv(o,t),o=Pv(o,t),a=Lv(a),o=Lv(o),t.isRawShaderMaterial!==!0&&(k=`#version 300 es
`,x=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===Gp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let z=k+x+a,I=k+d+o,q=Tv(r,r.VERTEX_SHADER,z),X=Tv(r,r.FRAGMENT_SHADER,I);r.attachShader(R,q),r.attachShader(R,X),t.index0AttributeName!==void 0?r.bindAttribLocation(R,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(R,0,"position"),r.linkProgram(R);function N(V){if(i.debug.checkShaderErrors){let me=r.getProgramInfoLog(R).trim(),ne=r.getShaderInfoLog(q).trim(),_e=r.getShaderInfoLog(X).trim(),O=!0,he=!0;if(r.getProgramParameter(R,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,R,q,X);else{let We=Rv(r,q,"vertex"),xe=Rv(r,X,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(R,r.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+me+`
`+We+`
`+xe)}else me!==""?console.warn("THREE.WebGLProgram: Program Info Log:",me):(ne===""||_e==="")&&(he=!1);he&&(V.diagnostics={runnable:O,programLog:me,vertexShader:{log:ne,prefix:x},fragmentShader:{log:_e,prefix:d}})}r.deleteShader(q),r.deleteShader(X),$=new Jl(r,R),P=Z3(r,R)}let $;this.getUniforms=function(){return $===void 0&&N(this),$};let P;this.getAttributes=function(){return P===void 0&&N(this),P};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(R,B3)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N3++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=q,this.fragmentShader=X,this}var sS=0,am=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new om(e),t.set(e,n)),n}},om=class{constructor(e){this.id=sS++,this.code=e,this.usedTimes=0}};function aS(i,e,t,n,r,s,a){let o=new Nl,c=new am,p=new Set,f=[],v=r.logarithmicDepthBuffer,y=r.vertexTextures,b=r.precision,w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(P){return p.add(P),P===0?"uv":`uv${P}`}function x(P,A,V,me,ne){let _e=me.fog,O=ne.geometry,he=P.isMeshStandardMaterial?me.environment:null,We=(P.isMeshStandardMaterial?t:e).get(P.envMap||he),xe=We&&We.mapping===fu?We.image.height:null,nt=w[P.type];P.precision!==null&&(b=r.getMaxPrecision(P.precision),b!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",b,"instead."));let Ke=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ye=Ke!==void 0?Ke.length:0,ln=0;O.morphAttributes.position!==void 0&&(ln=1),O.morphAttributes.normal!==void 0&&(ln=2),O.morphAttributes.color!==void 0&&(ln=3);let cn,Ue,je,gt;if(nt){let Mn=Ws[nt];cn=Mn.vertexShader,Ue=Mn.fragmentShader}else cn=P.vertexShader,Ue=P.fragmentShader,c.update(P),je=c.getVertexShaderID(P),gt=c.getFragmentShaderID(P);let rt=i.getRenderTarget(),Yt=i.state.buffers.depth.getReversed(),tn=ne.isInstancedMesh===!0,sn=ne.isBatchedMesh===!0,Xe=!!P.map,le=!!P.matcap,Te=!!We,B=!!P.aoMap,wt=!!P.lightMap,Be=!!P.bumpMap,Rt=!!P.normalMap,ft=!!P.displacementMap,an=!!P.emissiveMap,Tt=!!P.metalnessMap,G=!!P.roughnessMap,L=P.anisotropy>0,fe=P.clearcoat>0,Fe=P.dispersion>0,qe=P.iridescence>0,Ne=P.sheen>0,vt=P.transmission>0,Mt=L&&!!P.anisotropyMap,xt=fe&&!!P.clearcoatMap,Ln=fe&&!!P.clearcoatNormalMap,ot=fe&&!!P.clearcoatRoughnessMap,Ct=qe&&!!P.iridescenceMap,Wt=qe&&!!P.iridescenceThicknessMap,bn=Ne&&!!P.sheenColorMap,Ut=Ne&&!!P.sheenRoughnessMap,Cn=!!P.specularMap,Xt=!!P.specularColorMap,Gn=!!P.specularIntensityMap,H=vt&&!!P.transmissionMap,re=vt&&!!P.thicknessMap,Me=!!P.gradientMap,ze=!!P.alphaMap,Ze=P.alphaTest>0,lt=!!P.alphaHash,un=!!P.extensions,Zt=Rs;P.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let Bn={shaderID:nt,shaderType:P.type,shaderName:P.name,vertexShader:cn,fragmentShader:Ue,defines:P.defines,customVertexShaderID:je,customFragmentShaderID:gt,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:b,batching:sn,batchingColor:sn&&ne._colorsTexture!==null,instancing:tn,instancingColor:tn&&ne.instanceColor!==null,instancingMorph:tn&&ne.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Uo,alphaToCoverage:!!P.alphaToCoverage,map:Xe,matcap:le,envMap:Te,envMapMode:Te&&We.mapping,envMapCubeUVHeight:xe,aoMap:B,lightMap:wt,bumpMap:Be,normalMap:Rt,displacementMap:y&&ft,emissiveMap:an,normalMapObjectSpace:Rt&&P.normalMapType===$g,normalMapTangentSpace:Rt&&P.normalMapType===Yg,metalnessMap:Tt,roughnessMap:G,anisotropy:L,anisotropyMap:Mt,clearcoat:fe,clearcoatMap:xt,clearcoatNormalMap:Ln,clearcoatRoughnessMap:ot,dispersion:Fe,iridescence:qe,iridescenceMap:Ct,iridescenceThicknessMap:Wt,sheen:Ne,sheenColorMap:bn,sheenRoughnessMap:Ut,specularMap:Cn,specularColorMap:Xt,specularIntensityMap:Gn,transmission:vt,transmissionMap:H,thicknessMap:re,gradientMap:Me,opaque:P.transparent===!1&&P.blending===Do&&P.alphaToCoverage===!1,alphaMap:ze,alphaTest:Ze,alphaHash:lt,combine:P.combine,mapUv:Xe&&R(P.map.channel),aoMapUv:B&&R(P.aoMap.channel),lightMapUv:wt&&R(P.lightMap.channel),bumpMapUv:Be&&R(P.bumpMap.channel),normalMapUv:Rt&&R(P.normalMap.channel),displacementMapUv:ft&&R(P.displacementMap.channel),emissiveMapUv:an&&R(P.emissiveMap.channel),metalnessMapUv:Tt&&R(P.metalnessMap.channel),roughnessMapUv:G&&R(P.roughnessMap.channel),anisotropyMapUv:Mt&&R(P.anisotropyMap.channel),clearcoatMapUv:xt&&R(P.clearcoatMap.channel),clearcoatNormalMapUv:Ln&&R(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&R(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&R(P.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&R(P.iridescenceThicknessMap.channel),sheenColorMapUv:bn&&R(P.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&R(P.sheenRoughnessMap.channel),specularMapUv:Cn&&R(P.specularMap.channel),specularColorMapUv:Xt&&R(P.specularColorMap.channel),specularIntensityMapUv:Gn&&R(P.specularIntensityMap.channel),transmissionMapUv:H&&R(P.transmissionMap.channel),thicknessMapUv:re&&R(P.thicknessMap.channel),alphaMapUv:ze&&R(P.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Rt||L),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:ne.isPoints===!0&&!!O.attributes.uv&&(Xe||ze),fog:!!_e,useFog:P.fog===!0,fogExp2:!!_e&&_e.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Yt,skinning:ne.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Ye,morphTextureStride:ln,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:P.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Xe&&P.map.isVideoTexture===!0&&Wn.getTransfer(P.map.colorSpace)===Qn,decodeVideoTextureEmissive:an&&P.emissiveMap.isVideoTexture===!0&&Wn.getTransfer(P.emissiveMap.colorSpace)===Qn,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Si,flipSided:P.side===Ii,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:un&&P.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(un&&P.extensions.multiDraw===!0||sn)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Bn.vertexUv1s=p.has(1),Bn.vertexUv2s=p.has(2),Bn.vertexUv3s=p.has(3),p.clear(),Bn}function d(P){let A=[];if(P.shaderID?A.push(P.shaderID):(A.push(P.customVertexShaderID),A.push(P.customFragmentShaderID)),P.defines!==void 0)for(let V in P.defines)A.push(V),A.push(P.defines[V]);return P.isRawShaderMaterial===!1&&(k(A,P),z(A,P),A.push(i.outputColorSpace)),A.push(P.customProgramCacheKey),A.join()}function k(P,A){P.push(A.precision),P.push(A.outputColorSpace),P.push(A.envMapMode),P.push(A.envMapCubeUVHeight),P.push(A.mapUv),P.push(A.alphaMapUv),P.push(A.lightMapUv),P.push(A.aoMapUv),P.push(A.bumpMapUv),P.push(A.normalMapUv),P.push(A.displacementMapUv),P.push(A.emissiveMapUv),P.push(A.metalnessMapUv),P.push(A.roughnessMapUv),P.push(A.anisotropyMapUv),P.push(A.clearcoatMapUv),P.push(A.clearcoatNormalMapUv),P.push(A.clearcoatRoughnessMapUv),P.push(A.iridescenceMapUv),P.push(A.iridescenceThicknessMapUv),P.push(A.sheenColorMapUv),P.push(A.sheenRoughnessMapUv),P.push(A.specularMapUv),P.push(A.specularColorMapUv),P.push(A.specularIntensityMapUv),P.push(A.transmissionMapUv),P.push(A.thicknessMapUv),P.push(A.combine),P.push(A.fogExp2),P.push(A.sizeAttenuation),P.push(A.morphTargetsCount),P.push(A.morphAttributeCount),P.push(A.numDirLights),P.push(A.numPointLights),P.push(A.numSpotLights),P.push(A.numSpotLightMaps),P.push(A.numHemiLights),P.push(A.numRectAreaLights),P.push(A.numDirLightShadows),P.push(A.numPointLightShadows),P.push(A.numSpotLightShadows),P.push(A.numSpotLightShadowsWithMaps),P.push(A.numLightProbes),P.push(A.shadowMapType),P.push(A.toneMapping),P.push(A.numClippingPlanes),P.push(A.numClipIntersection),P.push(A.depthPacking)}function z(P,A){o.disableAll(),A.supportsVertexTextures&&o.enable(0),A.instancing&&o.enable(1),A.instancingColor&&o.enable(2),A.instancingMorph&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),A.dispersion&&o.enable(20),A.batchingColor&&o.enable(21),P.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reverseDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),P.push(o.mask)}function I(P){let A=w[P.type],V;if(A){let me=Ws[A];V=wa.clone(me.uniforms)}else V=P.uniforms;return V}function q(P,A){let V;for(let me=0,ne=f.length;me<ne;me++){let _e=f[me];if(_e.cacheKey===A){V=_e,++V.usedTimes;break}}return V===void 0&&(V=new rS(i,A,P,s),f.push(V)),V}function X(P){if(--P.usedTimes===0){let A=f.indexOf(P);f[A]=f[f.length-1],f.pop(),P.destroy()}}function N(P){c.remove(P)}function $(){c.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:I,acquireProgram:q,releaseProgram:X,releaseShaderCache:N,programs:f,dispose:$}}function oS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function lS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Iv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dv(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(v,y,b,w,R,x){let d=i[e];return d===void 0?(d={id:v.id,object:v,geometry:y,material:b,groupOrder:w,renderOrder:v.renderOrder,z:R,group:x},i[e]=d):(d.id=v.id,d.object=v,d.geometry=y,d.material=b,d.groupOrder=w,d.renderOrder=v.renderOrder,d.z=R,d.group=x),e++,d}function o(v,y,b,w,R,x){let d=a(v,y,b,w,R,x);b.transmission>0?n.push(d):b.transparent===!0?r.push(d):t.push(d)}function c(v,y,b,w,R,x){let d=a(v,y,b,w,R,x);b.transmission>0?n.unshift(d):b.transparent===!0?r.unshift(d):t.unshift(d)}function p(v,y){t.length>1&&t.sort(v||lS),n.length>1&&n.sort(y||Iv),r.length>1&&r.sort(y||Iv)}function f(){for(let v=e,y=i.length;v<y;v++){let b=i[v];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:f,sort:p}}function cS(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Dv,i.set(n,[a])):r>=s.length?(a=new Dv,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function uS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new oe,color:new An};break;case"SpotLight":t={position:new oe,direction:new oe,color:new An,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new An,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new An,groundColor:new An};break;case"RectAreaLight":t={color:new An,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return i[e.id]=t,t}}}function hS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fS=0;function dS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function pS(i){let e=new uS,t=hS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)n.probe.push(new oe);let r=new oe,s=new ai,a=new ai;function o(p){let f=0,v=0,y=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let b=0,w=0,R=0,x=0,d=0,k=0,z=0,I=0,q=0,X=0,N=0;p.sort(dS);for(let P=0,A=p.length;P<A;P++){let V=p[P],me=V.color,ne=V.intensity,_e=V.distance,O=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)f+=me.r*ne,v+=me.g*ne,y+=me.b*ne;else if(V.isLightProbe){for(let he=0;he<9;he++)n.probe[he].addScaledVector(V.sh.coefficients[he],ne);N++}else if(V.isDirectionalLight){let he=e.get(V);if(he.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let We=V.shadow,xe=t.get(V);xe.shadowIntensity=We.intensity,xe.shadowBias=We.bias,xe.shadowNormalBias=We.normalBias,xe.shadowRadius=We.radius,xe.shadowMapSize=We.mapSize,n.directionalShadow[b]=xe,n.directionalShadowMap[b]=O,n.directionalShadowMatrix[b]=V.shadow.matrix,k++}n.directional[b]=he,b++}else if(V.isSpotLight){let he=e.get(V);he.position.setFromMatrixPosition(V.matrixWorld),he.color.copy(me).multiplyScalar(ne),he.distance=_e,he.coneCos=Math.cos(V.angle),he.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),he.decay=V.decay,n.spot[R]=he;let We=V.shadow;if(V.map&&(n.spotLightMap[q]=V.map,q++,We.updateMatrices(V),V.castShadow&&X++),n.spotLightMatrix[R]=We.matrix,V.castShadow){let xe=t.get(V);xe.shadowIntensity=We.intensity,xe.shadowBias=We.bias,xe.shadowNormalBias=We.normalBias,xe.shadowRadius=We.radius,xe.shadowMapSize=We.mapSize,n.spotShadow[R]=xe,n.spotShadowMap[R]=O,I++}R++}else if(V.isRectAreaLight){let he=e.get(V);he.color.copy(me).multiplyScalar(ne),he.halfWidth.set(V.width*.5,0,0),he.halfHeight.set(0,V.height*.5,0),n.rectArea[x]=he,x++}else if(V.isPointLight){let he=e.get(V);if(he.color.copy(V.color).multiplyScalar(V.intensity),he.distance=V.distance,he.decay=V.decay,V.castShadow){let We=V.shadow,xe=t.get(V);xe.shadowIntensity=We.intensity,xe.shadowBias=We.bias,xe.shadowNormalBias=We.normalBias,xe.shadowRadius=We.radius,xe.shadowMapSize=We.mapSize,xe.shadowCameraNear=We.camera.near,xe.shadowCameraFar=We.camera.far,n.pointShadow[w]=xe,n.pointShadowMap[w]=O,n.pointShadowMatrix[w]=V.shadow.matrix,z++}n.point[w]=he,w++}else if(V.isHemisphereLight){let he=e.get(V);he.skyColor.copy(V.color).multiplyScalar(ne),he.groundColor.copy(V.groundColor).multiplyScalar(ne),n.hemi[d]=he,d++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=v,n.ambient[2]=y;let $=n.hash;($.directionalLength!==b||$.pointLength!==w||$.spotLength!==R||$.rectAreaLength!==x||$.hemiLength!==d||$.numDirectionalShadows!==k||$.numPointShadows!==z||$.numSpotShadows!==I||$.numSpotMaps!==q||$.numLightProbes!==N)&&(n.directional.length=b,n.spot.length=R,n.rectArea.length=x,n.point.length=w,n.hemi.length=d,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.pointShadow.length=z,n.pointShadowMap.length=z,n.spotShadow.length=I,n.spotShadowMap.length=I,n.directionalShadowMatrix.length=k,n.pointShadowMatrix.length=z,n.spotLightMatrix.length=I+q-X,n.spotLightMap.length=q,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=N,$.directionalLength=b,$.pointLength=w,$.spotLength=R,$.rectAreaLength=x,$.hemiLength=d,$.numDirectionalShadows=k,$.numPointShadows=z,$.numSpotShadows=I,$.numSpotMaps=q,$.numLightProbes=N,n.version=fS++)}function c(p,f){let v=0,y=0,b=0,w=0,R=0,x=f.matrixWorldInverse;for(let d=0,k=p.length;d<k;d++){let z=p[d];if(z.isDirectionalLight){let I=n.directional[v];I.direction.setFromMatrixPosition(z.matrixWorld),r.setFromMatrixPosition(z.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(x),v++}else if(z.isSpotLight){let I=n.spot[b];I.position.setFromMatrixPosition(z.matrixWorld),I.position.applyMatrix4(x),I.direction.setFromMatrixPosition(z.matrixWorld),r.setFromMatrixPosition(z.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(x),b++}else if(z.isRectAreaLight){let I=n.rectArea[w];I.position.setFromMatrixPosition(z.matrixWorld),I.position.applyMatrix4(x),a.identity(),s.copy(z.matrixWorld),s.premultiply(x),a.extractRotation(s),I.halfWidth.set(z.width*.5,0,0),I.halfHeight.set(0,z.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),w++}else if(z.isPointLight){let I=n.point[y];I.position.setFromMatrixPosition(z.matrixWorld),I.position.applyMatrix4(x),y++}else if(z.isHemisphereLight){let I=n.hemi[R];I.direction.setFromMatrixPosition(z.matrixWorld),I.direction.transformDirection(x),R++}}}return{setup:o,setupView:c,state:n}}function zv(i){let e=new pS(i),t=[],n=[];function r(f){p.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function c(f){e.setupView(t,f)}let p={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:p,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function mS(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new zv(i),e.set(r,[o])):s>=a.length?(o=new zv(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var gS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vS=`uniform sampler2D shadow_pass;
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
}`;function xS(i,e,t){let n=new Jc,r=new tt,s=new tt,a=new qn,o=new af({depthPacking:Kg}),c=new of,p={},f=t.maxTextureSize,v={[cs]:Ii,[Ii]:cs,[Si]:Si},y=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:gS,fragmentShader:vS}),b=y.clone();b.defines.HORIZONTAL_PASS=1;let w=new ti;w.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new Pn(w,y),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tp;let d=this.type;this.render=function(X,N,$){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||X.length===0)return;let P=i.getRenderTarget(),A=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),me=i.state;me.setBlending(jr),me.buffers.color.setClear(1,1,1,1),me.buffers.depth.setTest(!0),me.setScissorTest(!1);let ne=d!==Vs&&this.type===Vs,_e=d===Vs&&this.type!==Vs;for(let O=0,he=X.length;O<he;O++){let We=X[O],xe=We.shadow;if(xe===void 0){console.warn("THREE.WebGLShadowMap:",We,"has no shadow.");continue}if(xe.autoUpdate===!1&&xe.needsUpdate===!1)continue;r.copy(xe.mapSize);let nt=xe.getFrameExtents();if(r.multiply(nt),s.copy(xe.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/nt.x),r.x=s.x*nt.x,xe.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/nt.y),r.y=s.y*nt.y,xe.mapSize.y=s.y)),xe.map===null||ne===!0||_e===!0){let Ye=this.type!==Vs?{minFilter:vr,magFilter:vr}:{};xe.map!==null&&xe.map.dispose(),xe.map=new xi(r.x,r.y,Ye),xe.map.texture.name=We.name+".shadowMap",xe.camera.updateProjectionMatrix()}i.setRenderTarget(xe.map),i.clear();let Ke=xe.getViewportCount();for(let Ye=0;Ye<Ke;Ye++){let ln=xe.getViewport(Ye);a.set(s.x*ln.x,s.y*ln.y,s.x*ln.z,s.y*ln.w),me.viewport(a),xe.updateMatrices(We,Ye),n=xe.getFrustum(),I(N,$,xe.camera,We,this.type)}xe.isPointLightShadow!==!0&&this.type===Vs&&k(xe,$),xe.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(P,A,V)};function k(X,N){let $=e.update(R);y.defines.VSM_SAMPLES!==X.blurSamples&&(y.defines.VSM_SAMPLES=X.blurSamples,b.defines.VSM_SAMPLES=X.blurSamples,y.needsUpdate=!0,b.needsUpdate=!0),X.mapPass===null&&(X.mapPass=new xi(r.x,r.y)),y.uniforms.shadow_pass.value=X.map.texture,y.uniforms.resolution.value=X.mapSize,y.uniforms.radius.value=X.radius,i.setRenderTarget(X.mapPass),i.clear(),i.renderBufferDirect(N,null,$,y,R,null),b.uniforms.shadow_pass.value=X.mapPass.texture,b.uniforms.resolution.value=X.mapSize,b.uniforms.radius.value=X.radius,i.setRenderTarget(X.map),i.clear(),i.renderBufferDirect(N,null,$,b,R,null)}function z(X,N,$,P){let A=null,V=$.isPointLight===!0?X.customDistanceMaterial:X.customDepthMaterial;if(V!==void 0)A=V;else if(A=$.isPointLight===!0?c:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let me=A.uuid,ne=N.uuid,_e=p[me];_e===void 0&&(_e={},p[me]=_e);let O=_e[ne];O===void 0&&(O=A.clone(),_e[ne]=O,N.addEventListener("dispose",q)),A=O}if(A.visible=N.visible,A.wireframe=N.wireframe,P===Vs?A.side=N.shadowSide!==null?N.shadowSide:N.side:A.side=N.shadowSide!==null?N.shadowSide:v[N.side],A.alphaMap=N.alphaMap,A.alphaTest=N.alphaTest,A.map=N.map,A.clipShadows=N.clipShadows,A.clippingPlanes=N.clippingPlanes,A.clipIntersection=N.clipIntersection,A.displacementMap=N.displacementMap,A.displacementScale=N.displacementScale,A.displacementBias=N.displacementBias,A.wireframeLinewidth=N.wireframeLinewidth,A.linewidth=N.linewidth,$.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let me=i.properties.get(A);me.light=$}return A}function I(X,N,$,P,A){if(X.visible===!1)return;if(X.layers.test(N.layers)&&(X.isMesh||X.isLine||X.isPoints)&&(X.castShadow||X.receiveShadow&&A===Vs)&&(!X.frustumCulled||n.intersectsObject(X))){X.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,X.matrixWorld);let ne=e.update(X),_e=X.material;if(Array.isArray(_e)){let O=ne.groups;for(let he=0,We=O.length;he<We;he++){let xe=O[he],nt=_e[xe.materialIndex];if(nt&&nt.visible){let Ke=z(X,nt,P,A);X.onBeforeShadow(i,X,N,$,ne,Ke,xe),i.renderBufferDirect($,null,ne,Ke,X,xe),X.onAfterShadow(i,X,N,$,ne,Ke,xe)}}}else if(_e.visible){let O=z(X,_e,P,A);X.onBeforeShadow(i,X,N,$,ne,O,null),i.renderBufferDirect($,null,ne,O,X,null),X.onAfterShadow(i,X,N,$,ne,O,null)}}let me=X.children;for(let ne=0,_e=me.length;ne<_e;ne++)I(me[ne],N,$,P,A)}function q(X){X.target.removeEventListener("dispose",q);for(let $ in p){let P=p[$],A=X.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}var yS={[xf]:yf,[_f]:Sf,[bf]:wf,[zo]:Mf,[yf]:xf,[Sf]:_f,[wf]:bf,[Mf]:zo};function _S(i,e){function t(){let H=!1,re=new qn,Me=null,ze=new qn(0,0,0,0);return{setMask:function(Ze){Me!==Ze&&!H&&(i.colorMask(Ze,Ze,Ze,Ze),Me=Ze)},setLocked:function(Ze){H=Ze},setClear:function(Ze,lt,un,Zt,Bn){Bn===!0&&(Ze*=Zt,lt*=Zt,un*=Zt),re.set(Ze,lt,un,Zt),ze.equals(re)===!1&&(i.clearColor(Ze,lt,un,Zt),ze.copy(re))},reset:function(){H=!1,Me=null,ze.set(-1,0,0,0)}}}function n(){let H=!1,re=!1,Me=null,ze=null,Ze=null;return{setReversed:function(lt){if(re!==lt){let un=e.get("EXT_clip_control");re?un.clipControlEXT(un.LOWER_LEFT_EXT,un.ZERO_TO_ONE_EXT):un.clipControlEXT(un.LOWER_LEFT_EXT,un.NEGATIVE_ONE_TO_ONE_EXT);let Zt=Ze;Ze=null,this.setClear(Zt)}re=lt},getReversed:function(){return re},setTest:function(lt){lt?rt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(lt){Me!==lt&&!H&&(i.depthMask(lt),Me=lt)},setFunc:function(lt){if(re&&(lt=yS[lt]),ze!==lt){switch(lt){case xf:i.depthFunc(i.NEVER);break;case yf:i.depthFunc(i.ALWAYS);break;case _f:i.depthFunc(i.LESS);break;case zo:i.depthFunc(i.LEQUAL);break;case bf:i.depthFunc(i.EQUAL);break;case Mf:i.depthFunc(i.GEQUAL);break;case Sf:i.depthFunc(i.GREATER);break;case wf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ze=lt}},setLocked:function(lt){H=lt},setClear:function(lt){Ze!==lt&&(re&&(lt=1-lt),i.clearDepth(lt),Ze=lt)},reset:function(){H=!1,Me=null,ze=null,Ze=null,re=!1}}}function r(){let H=!1,re=null,Me=null,ze=null,Ze=null,lt=null,un=null,Zt=null,Bn=null;return{setTest:function(Mn){H||(Mn?rt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(Mn){re!==Mn&&!H&&(i.stencilMask(Mn),re=Mn)},setFunc:function(Mn,pn,oi){(Me!==Mn||ze!==pn||Ze!==oi)&&(i.stencilFunc(Mn,pn,oi),Me=Mn,ze=pn,Ze=oi)},setOp:function(Mn,pn,oi){(lt!==Mn||un!==pn||Zt!==oi)&&(i.stencilOp(Mn,pn,oi),lt=Mn,un=pn,Zt=oi)},setLocked:function(Mn){H=Mn},setClear:function(Mn){Bn!==Mn&&(i.clearStencil(Mn),Bn=Mn)},reset:function(){H=!1,re=null,Me=null,ze=null,Ze=null,lt=null,un=null,Zt=null,Bn=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,p=new WeakMap,f={},v={},y=new WeakMap,b=[],w=null,R=!1,x=null,d=null,k=null,z=null,I=null,q=null,X=null,N=new An(0,0,0),$=0,P=!1,A=null,V=null,me=null,ne=null,_e=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),he=!1,We=0,xe=i.getParameter(i.VERSION);xe.indexOf("WebGL")!==-1?(We=parseFloat(/^WebGL (\d)/.exec(xe)[1]),he=We>=1):xe.indexOf("OpenGL ES")!==-1&&(We=parseFloat(/^OpenGL ES (\d)/.exec(xe)[1]),he=We>=2);let nt=null,Ke={},Ye=i.getParameter(i.SCISSOR_BOX),ln=i.getParameter(i.VIEWPORT),cn=new qn().fromArray(Ye),Ue=new qn().fromArray(ln);function je(H,re,Me,ze){let Ze=new Uint8Array(4),lt=i.createTexture();i.bindTexture(H,lt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let un=0;un<Me;un++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,ze,0,i.RGBA,i.UNSIGNED_BYTE,Ze):i.texImage2D(re+un,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ze);return lt}let gt={};gt[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(zo),Be(!1),Rt(Ep),rt(i.CULL_FACE),B(jr);function rt(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function Yt(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function tn(H,re){return v[H]!==re?(i.bindFramebuffer(H,re),v[H]=re,H===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=re),H===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=re),!0):!1}function sn(H,re){let Me=b,ze=!1;if(H){Me=y.get(re),Me===void 0&&(Me=[],y.set(re,Me));let Ze=H.textures;if(Me.length!==Ze.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,un=Ze.length;lt<un;lt++)Me[lt]=i.COLOR_ATTACHMENT0+lt;Me.length=Ze.length,ze=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,ze=!0);ze&&i.drawBuffers(Me)}function Xe(H){return w!==H?(i.useProgram(H),w=H,!0):!1}let le={[Hs]:i.FUNC_ADD,[Ag]:i.FUNC_SUBTRACT,[Rg]:i.FUNC_REVERSE_SUBTRACT};le[Cg]=i.MIN,le[Pg]=i.MAX;let Te={[Lg]:i.ZERO,[Sa]:i.ONE,[Fg]:i.SRC_COLOR,[Hh]:i.SRC_ALPHA,[Bg]:i.SRC_ALPHA_SATURATE,[kg]:i.DST_COLOR,[Dg]:i.DST_ALPHA,[Ig]:i.ONE_MINUS_SRC_COLOR,[Ts]:i.ONE_MINUS_SRC_ALPHA,[Ug]:i.ONE_MINUS_DST_COLOR,[zg]:i.ONE_MINUS_DST_ALPHA,[Ng]:i.CONSTANT_COLOR,[Og]:i.ONE_MINUS_CONSTANT_COLOR,[Hg]:i.CONSTANT_ALPHA,[Vg]:i.ONE_MINUS_CONSTANT_ALPHA};function B(H,re,Me,ze,Ze,lt,un,Zt,Bn,Mn){if(H===jr){R===!0&&(Yt(i.BLEND),R=!1);return}if(R===!1&&(rt(i.BLEND),R=!0),H!==lo){if(H!==x||Mn!==P){if((d!==Hs||I!==Hs)&&(i.blendEquation(i.FUNC_ADD),d=Hs,I=Hs),Mn)switch(H){case Do:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFunc(i.ONE,i.ONE);break;case Rp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Do:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Rp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}k=null,z=null,q=null,X=null,N.set(0,0,0),$=0,x=H,P=Mn}return}Ze=Ze||re,lt=lt||Me,un=un||ze,(re!==d||Ze!==I)&&(i.blendEquationSeparate(le[re],le[Ze]),d=re,I=Ze),(Me!==k||ze!==z||lt!==q||un!==X)&&(i.blendFuncSeparate(Te[Me],Te[ze],Te[lt],Te[un]),k=Me,z=ze,q=lt,X=un),(Zt.equals(N)===!1||Bn!==$)&&(i.blendColor(Zt.r,Zt.g,Zt.b,Bn),N.copy(Zt),$=Bn),x=H,P=!1}function wt(H,re){H.side===Si?Yt(i.CULL_FACE):rt(i.CULL_FACE);let Me=H.side===Ii;re&&(Me=!Me),Be(Me),H.blending===Do&&H.transparent===!1?B(jr):B(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),s.setMask(H.colorWrite);let ze=H.stencilWrite;o.setTest(ze),ze&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),an(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(H){A!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),A=H)}function Rt(H){H!==Eg?(rt(i.CULL_FACE),H!==V&&(H===Ep?i.cullFace(i.BACK):H===Tg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),V=H}function ft(H){H!==me&&(he&&i.lineWidth(H),me=H)}function an(H,re,Me){H?(rt(i.POLYGON_OFFSET_FILL),(ne!==re||_e!==Me)&&(i.polygonOffset(re,Me),ne=re,_e=Me)):Yt(i.POLYGON_OFFSET_FILL)}function Tt(H){H?rt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function G(H){H===void 0&&(H=i.TEXTURE0+O-1),nt!==H&&(i.activeTexture(H),nt=H)}function L(H,re,Me){Me===void 0&&(nt===null?Me=i.TEXTURE0+O-1:Me=nt);let ze=Ke[Me];ze===void 0&&(ze={type:void 0,texture:void 0},Ke[Me]=ze),(ze.type!==H||ze.texture!==re)&&(nt!==Me&&(i.activeTexture(Me),nt=Me),i.bindTexture(H,re||gt[H]),ze.type=H,ze.texture=re)}function fe(){let H=Ke[nt];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Fe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ne(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ln(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Wt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bn(H){cn.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),cn.copy(H))}function Ut(H){Ue.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Ue.copy(H))}function Cn(H,re){let Me=p.get(re);Me===void 0&&(Me=new WeakMap,p.set(re,Me));let ze=Me.get(H);ze===void 0&&(ze=i.getUniformBlockIndex(re,H.name),Me.set(H,ze))}function Xt(H,re){let ze=p.get(re).get(H);c.get(re)!==ze&&(i.uniformBlockBinding(re,ze,H.__bindingPointIndex),c.set(re,ze))}function Gn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},nt=null,Ke={},v={},y=new WeakMap,b=[],w=null,R=!1,x=null,d=null,k=null,z=null,I=null,q=null,X=null,N=new An(0,0,0),$=0,P=!1,A=null,V=null,me=null,ne=null,_e=null,cn.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:rt,disable:Yt,bindFramebuffer:tn,drawBuffers:sn,useProgram:Xe,setBlending:B,setMaterial:wt,setFlipSided:Be,setCullFace:Rt,setLineWidth:ft,setPolygonOffset:an,setScissorTest:Tt,activeTexture:G,bindTexture:L,unbindTexture:fe,compressedTexImage2D:Fe,compressedTexImage3D:qe,texImage2D:Ct,texImage3D:Wt,updateUBOMapping:Cn,uniformBlockBinding:Xt,texStorage2D:Ln,texStorage3D:ot,texSubImage2D:Ne,texSubImage3D:vt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:xt,scissor:bn,viewport:Ut,reset:Gn}}function bS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new tt,f=new WeakMap,v,y=new WeakMap,b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(G,L){return b?new OffscreenCanvas(G,L):Bl("canvas")}function R(G,L,fe){let Fe=1,qe=Tt(G);if((qe.width>fe||qe.height>fe)&&(Fe=fe/Math.max(qe.width,qe.height)),Fe<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let Ne=Math.floor(Fe*qe.width),vt=Math.floor(Fe*qe.height);v===void 0&&(v=w(Ne,vt));let Mt=L?w(Ne,vt):v;return Mt.width=Ne,Mt.height=vt,Mt.getContext("2d").drawImage(G,0,0,Ne,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+qe.width+"x"+qe.height+") to ("+Ne+"x"+vt+")."),Mt}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+qe.width+"x"+qe.height+")."),G;return G}function x(G){return G.generateMipmaps}function d(G){i.generateMipmap(G)}function k(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function z(G,L,fe,Fe,qe=!1){if(G!==null){if(i[G]!==void 0)return i[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Ne=L;if(L===i.RED&&(fe===i.FLOAT&&(Ne=i.R32F),fe===i.HALF_FLOAT&&(Ne=i.R16F),fe===i.UNSIGNED_BYTE&&(Ne=i.R8)),L===i.RED_INTEGER&&(fe===i.UNSIGNED_BYTE&&(Ne=i.R8UI),fe===i.UNSIGNED_SHORT&&(Ne=i.R16UI),fe===i.UNSIGNED_INT&&(Ne=i.R32UI),fe===i.BYTE&&(Ne=i.R8I),fe===i.SHORT&&(Ne=i.R16I),fe===i.INT&&(Ne=i.R32I)),L===i.RG&&(fe===i.FLOAT&&(Ne=i.RG32F),fe===i.HALF_FLOAT&&(Ne=i.RG16F),fe===i.UNSIGNED_BYTE&&(Ne=i.RG8)),L===i.RG_INTEGER&&(fe===i.UNSIGNED_BYTE&&(Ne=i.RG8UI),fe===i.UNSIGNED_SHORT&&(Ne=i.RG16UI),fe===i.UNSIGNED_INT&&(Ne=i.RG32UI),fe===i.BYTE&&(Ne=i.RG8I),fe===i.SHORT&&(Ne=i.RG16I),fe===i.INT&&(Ne=i.RG32I)),L===i.RGB_INTEGER&&(fe===i.UNSIGNED_BYTE&&(Ne=i.RGB8UI),fe===i.UNSIGNED_SHORT&&(Ne=i.RGB16UI),fe===i.UNSIGNED_INT&&(Ne=i.RGB32UI),fe===i.BYTE&&(Ne=i.RGB8I),fe===i.SHORT&&(Ne=i.RGB16I),fe===i.INT&&(Ne=i.RGB32I)),L===i.RGBA_INTEGER&&(fe===i.UNSIGNED_BYTE&&(Ne=i.RGBA8UI),fe===i.UNSIGNED_SHORT&&(Ne=i.RGBA16UI),fe===i.UNSIGNED_INT&&(Ne=i.RGBA32UI),fe===i.BYTE&&(Ne=i.RGBA8I),fe===i.SHORT&&(Ne=i.RGBA16I),fe===i.INT&&(Ne=i.RGBA32I)),L===i.RGB&&fe===i.UNSIGNED_INT_5_9_9_9_REV&&(Ne=i.RGB9_E5),L===i.RGBA){let vt=qe?Gc:Wn.getTransfer(Fe);fe===i.FLOAT&&(Ne=i.RGBA32F),fe===i.HALF_FLOAT&&(Ne=i.RGBA16F),fe===i.UNSIGNED_BYTE&&(Ne=vt===Qn?i.SRGB8_ALPHA8:i.RGBA8),fe===i.UNSIGNED_SHORT_4_4_4_4&&(Ne=i.RGBA4),fe===i.UNSIGNED_SHORT_5_5_5_1&&(Ne=i.RGB5_A1)}return(Ne===i.R16F||Ne===i.R32F||Ne===i.RG16F||Ne===i.RG32F||Ne===i.RGBA16F||Ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Ne}function I(G,L){let fe;return G?L===null||L===co||L===Xo?fe=i.DEPTH24_STENCIL8:L===fs?fe=i.DEPTH32F_STENCIL8:L===Zl&&(fe=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===co||L===Xo?fe=i.DEPTH_COMPONENT24:L===fs?fe=i.DEPTH_COMPONENT32F:L===Zl&&(fe=i.DEPTH_COMPONENT16),fe}function q(G,L){return x(G)===!0||G.isFramebufferTexture&&G.minFilter!==vr&&G.minFilter!==vi?Math.log2(Math.max(L.width,L.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?L.mipmaps.length:1}function X(G){let L=G.target;L.removeEventListener("dispose",X),$(L),L.isVideoTexture&&f.delete(L)}function N(G){let L=G.target;L.removeEventListener("dispose",N),A(L)}function $(G){let L=n.get(G);if(L.__webglInit===void 0)return;let fe=G.source,Fe=y.get(fe);if(Fe){let qe=Fe[L.__cacheKey];qe.usedTimes--,qe.usedTimes===0&&P(G),Object.keys(Fe).length===0&&y.delete(fe)}n.remove(G)}function P(G){let L=n.get(G);i.deleteTexture(L.__webglTexture);let fe=G.source,Fe=y.get(fe);delete Fe[L.__cacheKey],a.memory.textures--}function A(G){let L=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let Fe=0;Fe<6;Fe++){if(Array.isArray(L.__webglFramebuffer[Fe]))for(let qe=0;qe<L.__webglFramebuffer[Fe].length;qe++)i.deleteFramebuffer(L.__webglFramebuffer[Fe][qe]);else i.deleteFramebuffer(L.__webglFramebuffer[Fe]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[Fe])}else{if(Array.isArray(L.__webglFramebuffer))for(let Fe=0;Fe<L.__webglFramebuffer.length;Fe++)i.deleteFramebuffer(L.__webglFramebuffer[Fe]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let Fe=0;Fe<L.__webglColorRenderbuffer.length;Fe++)L.__webglColorRenderbuffer[Fe]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[Fe]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let fe=G.textures;for(let Fe=0,qe=fe.length;Fe<qe;Fe++){let Ne=n.get(fe[Fe]);Ne.__webglTexture&&(i.deleteTexture(Ne.__webglTexture),a.memory.textures--),n.remove(fe[Fe])}n.remove(G)}let V=0;function me(){V=0}function ne(){let G=V;return G>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+r.maxTextures),V+=1,G}function _e(G){let L=[];return L.push(G.wrapS),L.push(G.wrapT),L.push(G.wrapR||0),L.push(G.magFilter),L.push(G.minFilter),L.push(G.anisotropy),L.push(G.internalFormat),L.push(G.format),L.push(G.type),L.push(G.generateMipmaps),L.push(G.premultiplyAlpha),L.push(G.flipY),L.push(G.unpackAlignment),L.push(G.colorSpace),L.join()}function O(G,L){let fe=n.get(G);if(G.isVideoTexture&&ft(G),G.isRenderTargetTexture===!1&&G.version>0&&fe.__version!==G.version){let Fe=G.image;if(Fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(fe,G,L);return}}t.bindTexture(i.TEXTURE_2D,fe.__webglTexture,i.TEXTURE0+L)}function he(G,L){let fe=n.get(G);if(G.version>0&&fe.__version!==G.version){Ue(fe,G,L);return}t.bindTexture(i.TEXTURE_2D_ARRAY,fe.__webglTexture,i.TEXTURE0+L)}function We(G,L){let fe=n.get(G);if(G.version>0&&fe.__version!==G.version){Ue(fe,G,L);return}t.bindTexture(i.TEXTURE_3D,fe.__webglTexture,i.TEXTURE0+L)}function xe(G,L){let fe=n.get(G);if(G.version>0&&fe.__version!==G.version){je(fe,G,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture,i.TEXTURE0+L)}let nt={[xa]:i.REPEAT,[Qa]:i.CLAMP_TO_EDGE,[Vh]:i.MIRRORED_REPEAT},Ke={[vr]:i.NEAREST,[Xg]:i.NEAREST_MIPMAP_NEAREST,[du]:i.NEAREST_MIPMAP_LINEAR,[vi]:i.LINEAR,[Ff]:i.LINEAR_MIPMAP_NEAREST,[xr]:i.LINEAR_MIPMAP_LINEAR},Ye={[Jg]:i.NEVER,[iv]:i.ALWAYS,[jg]:i.LESS,[Vp]:i.LEQUAL,[Qg]:i.EQUAL,[nv]:i.GEQUAL,[ev]:i.GREATER,[tv]:i.NOTEQUAL};function ln(G,L){if(L.type===fs&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===vi||L.magFilter===Ff||L.magFilter===du||L.magFilter===xr||L.minFilter===vi||L.minFilter===Ff||L.minFilter===du||L.minFilter===xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,nt[L.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,nt[L.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,nt[L.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,Ke[L.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,Ke[L.minFilter]),L.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,Ye[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===vr||L.minFilter!==du&&L.minFilter!==xr||L.type===fs&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(G,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function cn(G,L){let fe=!1;G.__webglInit===void 0&&(G.__webglInit=!0,L.addEventListener("dispose",X));let Fe=L.source,qe=y.get(Fe);qe===void 0&&(qe={},y.set(Fe,qe));let Ne=_e(L);if(Ne!==G.__cacheKey){qe[Ne]===void 0&&(qe[Ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,fe=!0),qe[Ne].usedTimes++;let vt=qe[G.__cacheKey];vt!==void 0&&(qe[G.__cacheKey].usedTimes--,vt.usedTimes===0&&P(L)),G.__cacheKey=Ne,G.__webglTexture=qe[Ne].texture}return fe}function Ue(G,L,fe){let Fe=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Fe=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Fe=i.TEXTURE_3D);let qe=cn(G,L),Ne=L.source;t.bindTexture(Fe,G.__webglTexture,i.TEXTURE0+fe);let vt=n.get(Ne);if(Ne.version!==vt.__version||qe===!0){t.activeTexture(i.TEXTURE0+fe);let Mt=Wn.getPrimaries(Wn.workingColorSpace),xt=L.colorSpace===Cs?null:Wn.getPrimaries(L.colorSpace),Ln=L.colorSpace===Cs||Mt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ln);let ot=R(L.image,!1,r.maxTextureSize);ot=an(L,ot);let Ct=s.convert(L.format,L.colorSpace),Wt=s.convert(L.type),bn=z(L.internalFormat,Ct,Wt,L.colorSpace,L.isVideoTexture);ln(Fe,L);let Ut,Cn=L.mipmaps,Xt=L.isVideoTexture!==!0,Gn=vt.__version===void 0||qe===!0,H=Ne.dataReady,re=q(L,ot);if(L.isDepthTexture)bn=I(L.format===ko,L.type),Gn&&(Xt?t.texStorage2D(i.TEXTURE_2D,1,bn,ot.width,ot.height):t.texImage2D(i.TEXTURE_2D,0,bn,ot.width,ot.height,0,Ct,Wt,null));else if(L.isDataTexture)if(Cn.length>0){Xt&&Gn&&t.texStorage2D(i.TEXTURE_2D,re,bn,Cn[0].width,Cn[0].height);for(let Me=0,ze=Cn.length;Me<ze;Me++)Ut=Cn[Me],Xt?H&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ut.width,Ut.height,Ct,Wt,Ut.data):t.texImage2D(i.TEXTURE_2D,Me,bn,Ut.width,Ut.height,0,Ct,Wt,Ut.data);L.generateMipmaps=!1}else Xt?(Gn&&t.texStorage2D(i.TEXTURE_2D,re,bn,ot.width,ot.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Ct,Wt,ot.data)):t.texImage2D(i.TEXTURE_2D,0,bn,ot.width,ot.height,0,Ct,Wt,ot.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Xt&&Gn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,bn,Cn[0].width,Cn[0].height,ot.depth);for(let Me=0,ze=Cn.length;Me<ze;Me++)if(Ut=Cn[Me],L.format!==zi)if(Ct!==null)if(Xt){if(H)if(L.layerUpdates.size>0){let Ze=Yp(Ut.width,Ut.height,L.format,L.type);for(let lt of L.layerUpdates){let un=Ut.data.subarray(lt*Ze/Ut.data.BYTES_PER_ELEMENT,(lt+1)*Ze/Ut.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,lt,Ut.width,Ut.height,1,Ct,un)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ut.width,Ut.height,ot.depth,Ct,Ut.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,bn,Ut.width,Ut.height,ot.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ut.width,Ut.height,ot.depth,Ct,Wt,Ut.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,bn,Ut.width,Ut.height,ot.depth,0,Ct,Wt,Ut.data)}else{Xt&&Gn&&t.texStorage2D(i.TEXTURE_2D,re,bn,Cn[0].width,Cn[0].height);for(let Me=0,ze=Cn.length;Me<ze;Me++)Ut=Cn[Me],L.format!==zi?Ct!==null?Xt?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,Ut.width,Ut.height,Ct,Ut.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,bn,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?H&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ut.width,Ut.height,Ct,Wt,Ut.data):t.texImage2D(i.TEXTURE_2D,Me,bn,Ut.width,Ut.height,0,Ct,Wt,Ut.data)}else if(L.isDataArrayTexture)if(Xt){if(Gn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,bn,ot.width,ot.height,ot.depth),H)if(L.layerUpdates.size>0){let Me=Yp(ot.width,ot.height,L.format,L.type);for(let ze of L.layerUpdates){let Ze=ot.data.subarray(ze*Me/ot.data.BYTES_PER_ELEMENT,(ze+1)*Me/ot.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,ot.width,ot.height,1,Ct,Wt,Ze)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Ct,Wt,ot.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,bn,ot.width,ot.height,ot.depth,0,Ct,Wt,ot.data);else if(L.isData3DTexture)Xt?(Gn&&t.texStorage3D(i.TEXTURE_3D,re,bn,ot.width,ot.height,ot.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Ct,Wt,ot.data)):t.texImage3D(i.TEXTURE_3D,0,bn,ot.width,ot.height,ot.depth,0,Ct,Wt,ot.data);else if(L.isFramebufferTexture){if(Gn)if(Xt)t.texStorage2D(i.TEXTURE_2D,re,bn,ot.width,ot.height);else{let Me=ot.width,ze=ot.height;for(let Ze=0;Ze<re;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,bn,Me,ze,0,Ct,Wt,null),Me>>=1,ze>>=1}}else if(Cn.length>0){if(Xt&&Gn){let Me=Tt(Cn[0]);t.texStorage2D(i.TEXTURE_2D,re,bn,Me.width,Me.height)}for(let Me=0,ze=Cn.length;Me<ze;Me++)Ut=Cn[Me],Xt?H&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ct,Wt,Ut):t.texImage2D(i.TEXTURE_2D,Me,bn,Ct,Wt,Ut);L.generateMipmaps=!1}else if(Xt){if(Gn){let Me=Tt(ot);t.texStorage2D(i.TEXTURE_2D,re,bn,Me.width,Me.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Wt,ot)}else t.texImage2D(i.TEXTURE_2D,0,bn,Ct,Wt,ot);x(L)&&d(Fe),vt.__version=Ne.version,L.onUpdate&&L.onUpdate(L)}G.__version=L.version}function je(G,L,fe){if(L.image.length!==6)return;let Fe=cn(G,L),qe=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+fe);let Ne=n.get(qe);if(qe.version!==Ne.__version||Fe===!0){t.activeTexture(i.TEXTURE0+fe);let vt=Wn.getPrimaries(Wn.workingColorSpace),Mt=L.colorSpace===Cs?null:Wn.getPrimaries(L.colorSpace),xt=L.colorSpace===Cs||vt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Ln=L.isCompressedTexture||L.image[0].isCompressedTexture,ot=L.image[0]&&L.image[0].isDataTexture,Ct=[];for(let ze=0;ze<6;ze++)!Ln&&!ot?Ct[ze]=R(L.image[ze],!0,r.maxCubemapSize):Ct[ze]=ot?L.image[ze].image:L.image[ze],Ct[ze]=an(L,Ct[ze]);let Wt=Ct[0],bn=s.convert(L.format,L.colorSpace),Ut=s.convert(L.type),Cn=z(L.internalFormat,bn,Ut,L.colorSpace),Xt=L.isVideoTexture!==!0,Gn=Ne.__version===void 0||Fe===!0,H=qe.dataReady,re=q(L,Wt);ln(i.TEXTURE_CUBE_MAP,L);let Me;if(Ln){Xt&&Gn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,re,Cn,Wt.width,Wt.height);for(let ze=0;ze<6;ze++){Me=Ct[ze].mipmaps;for(let Ze=0;Ze<Me.length;Ze++){let lt=Me[Ze];L.format!==zi?bn!==null?Xt?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ze,0,0,lt.width,lt.height,bn,lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ze,Cn,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ze,0,0,lt.width,lt.height,bn,Ut,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ze,Cn,lt.width,lt.height,0,bn,Ut,lt.data)}}}else{if(Me=L.mipmaps,Xt&&Gn){Me.length>0&&re++;let ze=Tt(Ct[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,re,Cn,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(ot){Xt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Ct[ze].width,Ct[ze].height,bn,Ut,Ct[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Cn,Ct[ze].width,Ct[ze].height,0,bn,Ut,Ct[ze].data);for(let Ze=0;Ze<Me.length;Ze++){let un=Me[Ze].image[ze].image;Xt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ze+1,0,0,un.width,un.height,bn,Ut,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ze+1,Cn,un.width,un.height,0,bn,Ut,un.data)}}else{Xt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,bn,Ut,Ct[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Cn,bn,Ut,Ct[ze]);for(let Ze=0;Ze<Me.length;Ze++){let lt=Me[Ze];Xt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ze+1,0,0,bn,Ut,lt.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ze+1,Cn,bn,Ut,lt.image[ze])}}}x(L)&&d(i.TEXTURE_CUBE_MAP),Ne.__version=qe.version,L.onUpdate&&L.onUpdate(L)}G.__version=L.version}function gt(G,L,fe,Fe,qe,Ne){let vt=s.convert(fe.format,fe.colorSpace),Mt=s.convert(fe.type),xt=z(fe.internalFormat,vt,Mt,fe.colorSpace),Ln=n.get(L),ot=n.get(fe);if(ot.__renderTarget=L,!Ln.__hasExternalTextures){let Ct=Math.max(1,L.width>>Ne),Wt=Math.max(1,L.height>>Ne);qe===i.TEXTURE_3D||qe===i.TEXTURE_2D_ARRAY?t.texImage3D(qe,Ne,xt,Ct,Wt,L.depth,0,vt,Mt,null):t.texImage2D(qe,Ne,xt,Ct,Wt,0,vt,Mt,null)}t.bindFramebuffer(i.FRAMEBUFFER,G),Rt(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,qe,ot.__webglTexture,0,Be(L)):(qe===i.TEXTURE_2D||qe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&qe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Fe,qe,ot.__webglTexture,Ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(G,L,fe){if(i.bindRenderbuffer(i.RENDERBUFFER,G),L.depthBuffer){let Fe=L.depthTexture,qe=Fe&&Fe.isDepthTexture?Fe.type:null,Ne=I(L.stencilBuffer,qe),vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=Be(L);Rt(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,Ne,L.width,L.height):fe?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,Ne,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,G)}else{let Fe=L.textures;for(let qe=0;qe<Fe.length;qe++){let Ne=Fe[qe],vt=s.convert(Ne.format,Ne.colorSpace),Mt=s.convert(Ne.type),xt=z(Ne.internalFormat,vt,Mt,Ne.colorSpace),Ln=Be(L);fe&&Rt(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ln,xt,L.width,L.height):Rt(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ln,xt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,xt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(G,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,G),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Fe=n.get(L.depthTexture);Fe.__renderTarget=L,(!Fe.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),O(L.depthTexture,0);let qe=Fe.__webglTexture,Ne=Be(L);if(L.depthTexture.format===Io)Rt(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,qe,0,Ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,qe,0);else if(L.depthTexture.format===ko)Rt(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,qe,0,Ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,qe,0);else throw new Error("Unknown depthTexture format")}function tn(G){let L=n.get(G),fe=G.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==G.depthTexture){let Fe=G.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Fe){let qe=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Fe.removeEventListener("dispose",qe)};Fe.addEventListener("dispose",qe),L.__depthDisposeCallback=qe}L.__boundDepthTexture=Fe}if(G.depthTexture&&!L.__autoAllocateDepthBuffer){if(fe)throw new Error("target.depthTexture not supported in Cube render targets");Yt(L.__webglFramebuffer,G)}else if(fe){L.__webglDepthbuffer=[];for(let Fe=0;Fe<6;Fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[Fe]),L.__webglDepthbuffer[Fe]===void 0)L.__webglDepthbuffer[Fe]=i.createRenderbuffer(),rt(L.__webglDepthbuffer[Fe],G,!1);else{let qe=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=L.__webglDepthbuffer[Fe];i.bindRenderbuffer(i.RENDERBUFFER,Ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,qe,i.RENDERBUFFER,Ne)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),rt(L.__webglDepthbuffer,G,!1);else{let Fe=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qe=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,qe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,qe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function sn(G,L,fe){let Fe=n.get(G);L!==void 0&&gt(Fe.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),fe!==void 0&&tn(G)}function Xe(G){let L=G.texture,fe=n.get(G),Fe=n.get(L);G.addEventListener("dispose",N);let qe=G.textures,Ne=G.isWebGLCubeRenderTarget===!0,vt=qe.length>1;if(vt||(Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture()),Fe.__version=L.version,a.memory.textures++),Ne){fe.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(L.mipmaps&&L.mipmaps.length>0){fe.__webglFramebuffer[Mt]=[];for(let xt=0;xt<L.mipmaps.length;xt++)fe.__webglFramebuffer[Mt][xt]=i.createFramebuffer()}else fe.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){fe.__webglFramebuffer=[];for(let Mt=0;Mt<L.mipmaps.length;Mt++)fe.__webglFramebuffer[Mt]=i.createFramebuffer()}else fe.__webglFramebuffer=i.createFramebuffer();if(vt)for(let Mt=0,xt=qe.length;Mt<xt;Mt++){let Ln=n.get(qe[Mt]);Ln.__webglTexture===void 0&&(Ln.__webglTexture=i.createTexture(),a.memory.textures++)}if(G.samples>0&&Rt(G)===!1){fe.__webglMultisampledFramebuffer=i.createFramebuffer(),fe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer);for(let Mt=0;Mt<qe.length;Mt++){let xt=qe[Mt];fe.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,fe.__webglColorRenderbuffer[Mt]);let Ln=s.convert(xt.format,xt.colorSpace),ot=s.convert(xt.type),Ct=z(xt.internalFormat,Ln,ot,xt.colorSpace,G.isXRRenderTarget===!0),Wt=Be(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Ct,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(fe.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(fe.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(i.TEXTURE_CUBE_MAP,Fe.__webglTexture),ln(i.TEXTURE_CUBE_MAP,L);for(let Mt=0;Mt<6;Mt++)if(L.mipmaps&&L.mipmaps.length>0)for(let xt=0;xt<L.mipmaps.length;xt++)gt(fe.__webglFramebuffer[Mt][xt],G,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,xt);else gt(fe.__webglFramebuffer[Mt],G,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);x(L)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(vt){for(let Mt=0,xt=qe.length;Mt<xt;Mt++){let Ln=qe[Mt],ot=n.get(Ln);t.bindTexture(i.TEXTURE_2D,ot.__webglTexture),ln(i.TEXTURE_2D,Ln),gt(fe.__webglFramebuffer,G,Ln,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),x(Ln)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Mt=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Mt,Fe.__webglTexture),ln(Mt,L),L.mipmaps&&L.mipmaps.length>0)for(let xt=0;xt<L.mipmaps.length;xt++)gt(fe.__webglFramebuffer[xt],G,L,i.COLOR_ATTACHMENT0,Mt,xt);else gt(fe.__webglFramebuffer,G,L,i.COLOR_ATTACHMENT0,Mt,0);x(L)&&d(Mt),t.unbindTexture()}G.depthBuffer&&tn(G)}function le(G){let L=G.textures;for(let fe=0,Fe=L.length;fe<Fe;fe++){let qe=L[fe];if(x(qe)){let Ne=k(G),vt=n.get(qe).__webglTexture;t.bindTexture(Ne,vt),d(Ne),t.unbindTexture()}}}let Te=[],B=[];function wt(G){if(G.samples>0){if(Rt(G)===!1){let L=G.textures,fe=G.width,Fe=G.height,qe=i.COLOR_BUFFER_BIT,Ne=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(G),Mt=L.length>1;if(Mt)for(let xt=0;xt<L.length;xt++)t.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let xt=0;xt<L.length;xt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(qe|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(qe|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let Ln=n.get(L[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ln,0)}i.blitFramebuffer(0,0,fe,Fe,0,0,fe,Fe,qe,i.NEAREST),c===!0&&(Te.length=0,B.length=0,Te.push(i.COLOR_ATTACHMENT0+xt),G.depthBuffer&&G.resolveDepthBuffer===!1&&(Te.push(Ne),B.push(Ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let xt=0;xt<L.length;xt++){t.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let Ln=n.get(L[xt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Ln,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&c){let L=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Be(G){return Math.min(r.maxSamples,G.samples)}function Rt(G){let L=n.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function ft(G){let L=a.render.frame;f.get(G)!==L&&(f.set(G,L),G.update())}function an(G,L){let fe=G.colorSpace,Fe=G.format,qe=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||fe!==Uo&&fe!==Cs&&(Wn.getTransfer(fe)===Qn?(Fe!==zi||qe!==Gs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",fe)),L}function Tt(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(p.width=G.naturalWidth||G.width,p.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(p.width=G.displayWidth,p.height=G.displayHeight):(p.width=G.width,p.height=G.height),p}this.allocateTextureUnit=ne,this.resetTextureUnits=me,this.setTexture2D=O,this.setTexture2DArray=he,this.setTexture3D=We,this.setTextureCube=xe,this.rebindTextures=sn,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=tn,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Rt}function MS(i,e){function t(n,r=Cs){let s,a=Wn.getTransfer(r);if(n===Gs)return i.UNSIGNED_BYTE;if(n===Df)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fp)return i.BYTE;if(n===Ip)return i.SHORT;if(n===Zl)return i.UNSIGNED_SHORT;if(n===If)return i.INT;if(n===co)return i.UNSIGNED_INT;if(n===fs)return i.FLOAT;if(n===Di)return i.HALF_FLOAT;if(n===zp)return i.ALPHA;if(n===kp)return i.RGB;if(n===zi)return i.RGBA;if(n===Up)return i.LUMINANCE;if(n===Bp)return i.LUMINANCE_ALPHA;if(n===Io)return i.DEPTH_COMPONENT;if(n===ko)return i.DEPTH_STENCIL;if(n===Np)return i.RED;if(n===kf)return i.RED_INTEGER;if(n===Op)return i.RG;if(n===Uf)return i.RG_INTEGER;if(n===Bf)return i.RGBA_INTEGER;if(n===pu||n===mu||n===gu||n===vu)if(a===Qn)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nf||n===Of||n===Hf||n===Vf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Nf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Of)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gf||n===Wf||n===qf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Gf||n===Wf)return a===Qn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qf)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xf||n===Zf||n===Kf||n===Yf||n===$f||n===Jf||n===jf||n===Qf||n===ed||n===td||n===nd||n===id||n===rd||n===sd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xf)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zf)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kf)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yf)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$f)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jf)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jf)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qf)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ed)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===td)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nd)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===id)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rd)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sd)return a===Qn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xu||n===ad||n===od)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xu)return a===Qn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ad)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===od)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hp||n===ld||n===cd||n===ud)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===xu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ld)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ud)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var SS={type:"move"},_u=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){a=!0;for(let R of e.hand.values()){let x=t.getJointPose(R,n),d=this._getHandJoint(p,R);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let f=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],y=f.position.distanceTo(v.position),b=.02,w=.005;p.inputState.pinching&&y>b+w?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=b-w&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(SS)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),p!==null&&(p.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ES=`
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

}`,lm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Oi,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:wS,fragmentShader:ES,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pn(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cm=class extends ya{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,p=null,f=null,v=null,y=null,b=null,w=null,R=new lm,x=t.getContextAttributes(),d=null,k=null,z=[],I=[],q=new tt,X=null,N=new gr;N.viewport=new qn;let $=new gr;$.viewport=new qn;let P=[N,$],A=new vf,V=null,me=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ue){let je=z[Ue];return je===void 0&&(je=new _u,z[Ue]=je),je.getTargetRaySpace()},this.getControllerGrip=function(Ue){let je=z[Ue];return je===void 0&&(je=new _u,z[Ue]=je),je.getGripSpace()},this.getHand=function(Ue){let je=z[Ue];return je===void 0&&(je=new _u,z[Ue]=je),je.getHandSpace()};function ne(Ue){let je=I.indexOf(Ue.inputSource);if(je===-1)return;let gt=z[je];gt!==void 0&&(gt.update(Ue.inputSource,Ue.frame,p||a),gt.dispatchEvent({type:Ue.type,data:Ue.inputSource}))}function _e(){r.removeEventListener("select",ne),r.removeEventListener("selectstart",ne),r.removeEventListener("selectend",ne),r.removeEventListener("squeeze",ne),r.removeEventListener("squeezestart",ne),r.removeEventListener("squeezeend",ne),r.removeEventListener("end",_e),r.removeEventListener("inputsourceschange",O);for(let Ue=0;Ue<z.length;Ue++){let je=I[Ue];je!==null&&(I[Ue]=null,z[Ue].disconnect(je))}V=null,me=null,R.reset(),e.setRenderTarget(d),b=null,y=null,v=null,r=null,k=null,cn.stop(),n.isPresenting=!1,e.setPixelRatio(X),e.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ue){s=Ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ue){o=Ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||a},this.setReferenceSpace=function(Ue){p=Ue},this.getBaseLayer=function(){return y!==null?y:b},this.getBinding=function(){return v},this.getFrame=function(){return w},this.getSession=function(){return r},this.setSession=async function(Ue){if(r=Ue,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",ne),r.addEventListener("selectstart",ne),r.addEventListener("selectend",ne),r.addEventListener("squeeze",ne),r.addEventListener("squeezestart",ne),r.addEventListener("squeezeend",ne),r.addEventListener("end",_e),r.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await t.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(q),r.renderState.layers===void 0){let je={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};b=new XRWebGLLayer(r,t,je),r.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),k=new xi(b.framebufferWidth,b.framebufferHeight,{format:zi,type:Gs,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let je=null,gt=null,rt=null;x.depth&&(rt=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,je=x.stencil?ko:Io,gt=x.stencil?Xo:co);let Yt={colorFormat:t.RGBA8,depthFormat:rt,scaleFactor:s};v=new XRWebGLBinding(r,t),y=v.createProjectionLayer(Yt),r.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),k=new xi(y.textureWidth,y.textureHeight,{format:zi,type:Gs,depthTexture:new Qc(y.textureWidth,y.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,je),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(c),p=null,a=await r.requestReferenceSpace(o),cn.setContext(r),cn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function O(Ue){for(let je=0;je<Ue.removed.length;je++){let gt=Ue.removed[je],rt=I.indexOf(gt);rt>=0&&(I[rt]=null,z[rt].disconnect(gt))}for(let je=0;je<Ue.added.length;je++){let gt=Ue.added[je],rt=I.indexOf(gt);if(rt===-1){for(let tn=0;tn<z.length;tn++)if(tn>=I.length){I.push(gt),rt=tn;break}else if(I[tn]===null){I[tn]=gt,rt=tn;break}if(rt===-1)break}let Yt=z[rt];Yt&&Yt.connect(gt)}}let he=new oe,We=new oe;function xe(Ue,je,gt){he.setFromMatrixPosition(je.matrixWorld),We.setFromMatrixPosition(gt.matrixWorld);let rt=he.distanceTo(We),Yt=je.projectionMatrix.elements,tn=gt.projectionMatrix.elements,sn=Yt[14]/(Yt[10]-1),Xe=Yt[14]/(Yt[10]+1),le=(Yt[9]+1)/Yt[5],Te=(Yt[9]-1)/Yt[5],B=(Yt[8]-1)/Yt[0],wt=(tn[8]+1)/tn[0],Be=sn*B,Rt=sn*wt,ft=rt/(-B+wt),an=ft*-B;if(je.matrixWorld.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.translateX(an),Ue.translateZ(ft),Ue.matrixWorld.compose(Ue.position,Ue.quaternion,Ue.scale),Ue.matrixWorldInverse.copy(Ue.matrixWorld).invert(),Yt[10]===-1)Ue.projectionMatrix.copy(je.projectionMatrix),Ue.projectionMatrixInverse.copy(je.projectionMatrixInverse);else{let Tt=sn+ft,G=Xe+ft,L=Be-an,fe=Rt+(rt-an),Fe=le*Xe/G*Tt,qe=Te*Xe/G*Tt;Ue.projectionMatrix.makePerspective(L,fe,Fe,qe,Tt,G),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert()}}function nt(Ue,je){je===null?Ue.matrixWorld.copy(Ue.matrix):Ue.matrixWorld.multiplyMatrices(je.matrixWorld,Ue.matrix),Ue.matrixWorldInverse.copy(Ue.matrixWorld).invert()}this.updateCamera=function(Ue){if(r===null)return;let je=Ue.near,gt=Ue.far;R.texture!==null&&(R.depthNear>0&&(je=R.depthNear),R.depthFar>0&&(gt=R.depthFar)),A.near=$.near=N.near=je,A.far=$.far=N.far=gt,(V!==A.near||me!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),V=A.near,me=A.far),N.layers.mask=Ue.layers.mask|2,$.layers.mask=Ue.layers.mask|4,A.layers.mask=N.layers.mask|$.layers.mask;let rt=Ue.parent,Yt=A.cameras;nt(A,rt);for(let tn=0;tn<Yt.length;tn++)nt(Yt[tn],rt);Yt.length===2?xe(A,N,$):A.projectionMatrix.copy(N.projectionMatrix),Ke(Ue,A,rt)};function Ke(Ue,je,gt){gt===null?Ue.matrix.copy(je.matrixWorld):(Ue.matrix.copy(gt.matrixWorld),Ue.matrix.invert(),Ue.matrix.multiply(je.matrixWorld)),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.updateMatrixWorld(!0),Ue.projectionMatrix.copy(je.projectionMatrix),Ue.projectionMatrixInverse.copy(je.projectionMatrixInverse),Ue.isPerspectiveCamera&&(Ue.fov=Wh*2*Math.atan(1/Ue.projectionMatrix.elements[5]),Ue.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(y===null&&b===null))return c},this.setFoveation=function(Ue){c=Ue,y!==null&&(y.fixedFoveation=Ue),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=Ue)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(A)};let Ye=null;function ln(Ue,je){if(f=je.getViewerPose(p||a),w=je,f!==null){let gt=f.views;b!==null&&(e.setRenderTargetFramebuffer(k,b.framebuffer),e.setRenderTarget(k));let rt=!1;gt.length!==A.cameras.length&&(A.cameras.length=0,rt=!0);for(let tn=0;tn<gt.length;tn++){let sn=gt[tn],Xe=null;if(b!==null)Xe=b.getViewport(sn);else{let Te=v.getViewSubImage(y,sn);Xe=Te.viewport,tn===0&&(e.setRenderTargetTextures(k,Te.colorTexture,y.ignoreDepthValues?void 0:Te.depthStencilTexture),e.setRenderTarget(k))}let le=P[tn];le===void 0&&(le=new gr,le.layers.enable(tn),le.viewport=new qn,P[tn]=le),le.matrix.fromArray(sn.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(sn.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),tn===0&&(A.matrix.copy(le.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),rt===!0&&A.cameras.push(le)}let Yt=r.enabledFeatures;if(Yt&&Yt.includes("depth-sensing")){let tn=v.getDepthInformation(gt[0]);tn&&tn.isValid&&tn.texture&&R.init(e,tn,r.renderState)}}for(let gt=0;gt<z.length;gt++){let rt=I[gt],Yt=z[gt];rt!==null&&Yt!==void 0&&Yt.update(rt,je,p||a)}Ye&&Ye(Ue,je),je.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:je}),w=null}let cn=new kv;cn.setAnimationLoop(ln),this.setAnimationLoop=function(Ue){Ye=Ue},this.dispose=function(){}}},$o=new $r,TS=new ai;function AS(i,e){function t(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,qp(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function r(x,d,k,z,I){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(x,d):d.isMeshToonMaterial?(s(x,d),v(x,d)):d.isMeshPhongMaterial?(s(x,d),f(x,d)):d.isMeshStandardMaterial?(s(x,d),y(x,d),d.isMeshPhysicalMaterial&&b(x,d,I)):d.isMeshMatcapMaterial?(s(x,d),w(x,d)):d.isMeshDepthMaterial?s(x,d):d.isMeshDistanceMaterial?(s(x,d),R(x,d)):d.isMeshNormalMaterial?s(x,d):d.isLineBasicMaterial?(a(x,d),d.isLineDashedMaterial&&o(x,d)):d.isPointsMaterial?c(x,d,k,z):d.isSpriteMaterial?p(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,t(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===Ii&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,t(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===Ii&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,t(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,t(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let k=e.get(d),z=k.envMap,I=k.envMapRotation;z&&(x.envMap.value=z,$o.copy(I),$o.x*=-1,$o.y*=-1,$o.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&($o.y*=-1,$o.z*=-1),x.envMapRotation.value.setFromMatrix4(TS.makeRotationFromEuler($o)),x.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,x.aoMapTransform))}function a(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform))}function o(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function c(x,d,k,z){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*k,x.scale.value=z*.5,d.map&&(x.map.value=d.map,t(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function p(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function f(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function v(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function y(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function b(x,d,k){x.ior.value=d.ior,d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ii&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=k.texture,x.transmissionSamplerSize.value.set(k.width,k.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,x.specularIntensityMapTransform))}function w(x,d){d.matcap&&(x.matcap.value=d.matcap)}function R(x,d){let k=e.get(d).light;x.referencePosition.value.setFromMatrixPosition(k.matrixWorld),x.nearDistance.value=k.shadow.camera.near,x.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function RS(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(k,z){let I=z.program;n.uniformBlockBinding(k,I)}function p(k,z){let I=r[k.id];I===void 0&&(w(k),I=f(k),r[k.id]=I,k.addEventListener("dispose",x));let q=z.program;n.updateUBOMapping(k,q);let X=e.render.frame;s[k.id]!==X&&(y(k),s[k.id]=X)}function f(k){let z=v();k.__bindingPointIndex=z;let I=i.createBuffer(),q=k.__size,X=k.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,q,X),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,z,I),I}function v(){for(let k=0;k<o;k++)if(a.indexOf(k)===-1)return a.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(k){let z=r[k.id],I=k.uniforms,q=k.__cache;i.bindBuffer(i.UNIFORM_BUFFER,z);for(let X=0,N=I.length;X<N;X++){let $=Array.isArray(I[X])?I[X]:[I[X]];for(let P=0,A=$.length;P<A;P++){let V=$[P];if(b(V,X,P,q)===!0){let me=V.__offset,ne=Array.isArray(V.value)?V.value:[V.value],_e=0;for(let O=0;O<ne.length;O++){let he=ne[O],We=R(he);typeof he=="number"||typeof he=="boolean"?(V.__data[0]=he,i.bufferSubData(i.UNIFORM_BUFFER,me+_e,V.__data)):he.isMatrix3?(V.__data[0]=he.elements[0],V.__data[1]=he.elements[1],V.__data[2]=he.elements[2],V.__data[3]=0,V.__data[4]=he.elements[3],V.__data[5]=he.elements[4],V.__data[6]=he.elements[5],V.__data[7]=0,V.__data[8]=he.elements[6],V.__data[9]=he.elements[7],V.__data[10]=he.elements[8],V.__data[11]=0):(he.toArray(V.__data,_e),_e+=We.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,me,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function b(k,z,I,q){let X=k.value,N=z+"_"+I;if(q[N]===void 0)return typeof X=="number"||typeof X=="boolean"?q[N]=X:q[N]=X.clone(),!0;{let $=q[N];if(typeof X=="number"||typeof X=="boolean"){if($!==X)return q[N]=X,!0}else if($.equals(X)===!1)return $.copy(X),!0}return!1}function w(k){let z=k.uniforms,I=0,q=16;for(let N=0,$=z.length;N<$;N++){let P=Array.isArray(z[N])?z[N]:[z[N]];for(let A=0,V=P.length;A<V;A++){let me=P[A],ne=Array.isArray(me.value)?me.value:[me.value];for(let _e=0,O=ne.length;_e<O;_e++){let he=ne[_e],We=R(he),xe=I%q,nt=xe%We.boundary,Ke=xe+nt;I+=nt,Ke!==0&&q-Ke<We.storage&&(I+=q-Ke),me.__data=new Float32Array(We.storage/Float32Array.BYTES_PER_ELEMENT),me.__offset=I,I+=We.storage}}}let X=I%q;return X>0&&(I+=q-X),k.__size=I,k.__cache={},this}function R(k){let z={boundary:0,storage:0};return typeof k=="number"||typeof k=="boolean"?(z.boundary=4,z.storage=4):k.isVector2?(z.boundary=8,z.storage=8):k.isVector3||k.isColor?(z.boundary=16,z.storage=12):k.isVector4?(z.boundary=16,z.storage=16):k.isMatrix3?(z.boundary=48,z.storage=48):k.isMatrix4?(z.boundary=64,z.storage=64):k.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",k),z}function x(k){let z=k.target;z.removeEventListener("dispose",x);let I=a.indexOf(z.__bindingPointIndex);a.splice(I,1),i.deleteBuffer(r[z.id]),delete r[z.id],delete s[z.id]}function d(){for(let k in r)i.deleteBuffer(r[k]);a=[],r={},s={}}return{bind:c,update:p,dispose:d}}var md=class{constructor(e={}){let{canvas:t=rv(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:p=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=a;let w=new Uint32Array(4),R=new Int32Array(4),x=null,d=null,k=[],z=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ui,this.toneMapping=Rs,this.toneMappingExposure=1;let I=this,q=!1,X=0,N=0,$=null,P=-1,A=null,V=new qn,me=new qn,ne=null,_e=new An(0),O=0,he=t.width,We=t.height,xe=1,nt=null,Ke=null,Ye=new qn(0,0,he,We),ln=new qn(0,0,he,We),cn=!1,Ue=new Jc,je=!1,gt=!1,rt=new ai,Yt=new ai,tn=new oe,sn=new qn,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function Te(){return $===null?xe:1}let B=n;function wt(D,ce){return t.getContext(D,ce)}try{let D={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:p,powerPreference:f,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",lt,!1),B===null){let ce="webgl2";if(B=wt(ce,D),B===null)throw wt(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Be,Rt,ft,an,Tt,G,L,fe,Fe,qe,Ne,vt,Mt,xt,Ln,ot,Ct,Wt,bn,Ut,Cn,Xt,Gn,H;function re(){Be=new qM(B),Be.init(),Xt=new MS(B,Be),Rt=new NM(B,Be,e,Xt),ft=new _S(B,Be),Rt.reverseDepthBuffer&&y&&ft.buffers.depth.setReversed(!0),an=new KM(B),Tt=new oS,G=new bS(B,Be,ft,Tt,Rt,Xt,an),L=new HM(I),fe=new WM(I),Fe=new t_(B),Gn=new UM(B,Fe),qe=new XM(B,Fe,an,Gn),Ne=new $M(B,qe,Fe,an),bn=new YM(B,Rt,G),ot=new OM(Tt),vt=new aS(I,L,fe,Be,Rt,Gn,ot),Mt=new AS(I,Tt),xt=new cS,Ln=new mS(Be),Wt=new kM(I,L,fe,ft,Ne,b,c),Ct=new xS(I,Ne,Rt),H=new RS(B,an,Rt,ft),Ut=new BM(B,Be,an),Cn=new ZM(B,Be,an),an.programs=vt.programs,I.capabilities=Rt,I.extensions=Be,I.properties=Tt,I.renderLists=xt,I.shadowMap=Ct,I.state=ft,I.info=an}re();let Me=new cm(I,B);this.xr=Me,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let D=Be.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Be.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(D){D!==void 0&&(xe=D,this.setSize(he,We,!1))},this.getSize=function(D){return D.set(he,We)},this.setSize=function(D,ce,we=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}he=D,We=ce,t.width=Math.floor(D*xe),t.height=Math.floor(ce*xe),we===!0&&(t.style.width=D+"px",t.style.height=ce+"px"),this.setViewport(0,0,D,ce)},this.getDrawingBufferSize=function(D){return D.set(he*xe,We*xe).floor()},this.setDrawingBufferSize=function(D,ce,we){he=D,We=ce,xe=we,t.width=Math.floor(D*we),t.height=Math.floor(ce*we),this.setViewport(0,0,D,ce)},this.getCurrentViewport=function(D){return D.copy(V)},this.getViewport=function(D){return D.copy(Ye)},this.setViewport=function(D,ce,we,Ae){D.isVector4?Ye.set(D.x,D.y,D.z,D.w):Ye.set(D,ce,we,Ae),ft.viewport(V.copy(Ye).multiplyScalar(xe).round())},this.getScissor=function(D){return D.copy(ln)},this.setScissor=function(D,ce,we,Ae){D.isVector4?ln.set(D.x,D.y,D.z,D.w):ln.set(D,ce,we,Ae),ft.scissor(me.copy(ln).multiplyScalar(xe).round())},this.getScissorTest=function(){return cn},this.setScissorTest=function(D){ft.setScissorTest(cn=D)},this.setOpaqueSort=function(D){nt=D},this.setTransparentSort=function(D){Ke=D},this.getClearColor=function(D){return D.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(D=!0,ce=!0,we=!0){let Ae=0;if(D){let de=!1;if($!==null){let ke=$.texture.format;de=ke===Bf||ke===Uf||ke===kf}if(de){let ke=$.texture.type,yt=ke===Gs||ke===co||ke===Zl||ke===Xo||ke===Df||ke===zf,Ft=Wt.getClearColor(),Bt=Wt.getClearAlpha(),Nt=Ft.r,on=Ft.g,$t=Ft.b;yt?(w[0]=Nt,w[1]=on,w[2]=$t,w[3]=Bt,B.clearBufferuiv(B.COLOR,0,w)):(R[0]=Nt,R[1]=on,R[2]=$t,R[3]=Bt,B.clearBufferiv(B.COLOR,0,R))}else Ae|=B.COLOR_BUFFER_BIT}ce&&(Ae|=B.DEPTH_BUFFER_BIT),we&&(Ae|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),Wt.dispose(),xt.dispose(),Ln.dispose(),Tt.dispose(),L.dispose(),fe.dispose(),Ne.dispose(),Gn.dispose(),H.dispose(),vt.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",ii),Me.removeEventListener("sessionend",li),mi.stop()};function ze(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function Ze(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;let D=an.autoReset,ce=Ct.enabled,we=Ct.autoUpdate,Ae=Ct.needsUpdate,de=Ct.type;re(),an.autoReset=D,Ct.enabled=ce,Ct.autoUpdate=we,Ct.needsUpdate=Ae,Ct.type=de}function lt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function un(D){let ce=D.target;ce.removeEventListener("dispose",un),Zt(ce)}function Zt(D){Bn(D),Tt.remove(D)}function Bn(D){let ce=Tt.get(D).programs;ce!==void 0&&(ce.forEach(function(we){vt.releaseProgram(we)}),D.isShaderMaterial&&vt.releaseShaderCache(D))}this.renderBufferDirect=function(D,ce,we,Ae,de,ke){ce===null&&(ce=Xe);let yt=de.isMesh&&de.matrixWorld.determinant()<0,Ft=ms(D,ce,we,Ae,de);ft.setMaterial(Ae,yt);let Bt=we.index,Nt=1;if(Ae.wireframe===!0){if(Bt=qe.getWireframeAttribute(we),Bt===void 0)return;Nt=2}let on=we.drawRange,$t=we.attributes.position,zn=on.start*Nt,Ht=(on.start+on.count)*Nt;ke!==null&&(zn=Math.max(zn,ke.start*Nt),Ht=Math.min(Ht,(ke.start+ke.count)*Nt)),Bt!==null?(zn=Math.max(zn,0),Ht=Math.min(Ht,Bt.count)):$t!=null&&(zn=Math.max(zn,0),Ht=Math.min(Ht,$t.count));let Et=Ht-zn;if(Et<0||Et===1/0)return;Gn.setup(de,Ae,Ft,we,Bt);let Ce,It=Ut;if(Bt!==null&&(Ce=Fe.get(Bt),It=Cn,It.setIndex(Ce)),de.isMesh)Ae.wireframe===!0?(ft.setLineWidth(Ae.wireframeLinewidth*Te()),It.setMode(B.LINES)):It.setMode(B.TRIANGLES);else if(de.isLine){let ct=Ae.linewidth;ct===void 0&&(ct=1),ft.setLineWidth(ct*Te()),de.isLineSegments?It.setMode(B.LINES):de.isLineLoop?It.setMode(B.LINE_LOOP):It.setMode(B.LINE_STRIP)}else de.isPoints?It.setMode(B.POINTS):de.isSprite&&It.setMode(B.TRIANGLES);if(de.isBatchedMesh)if(de._multiDrawInstances!==null)It.renderMultiDrawInstances(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount,de._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))It.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let ct=de._multiDrawStarts,Nn=de._multiDrawCounts,Fn=de._multiDrawCount,Wi=Bt?Fe.get(Bt).bytesPerElement:1,_r=Tt.get(Ae).currentProgram.getUniforms();for(let qi=0;qi<Fn;qi++)_r.setValue(B,"_gl_DrawID",qi),It.render(ct[qi]/Wi,Nn[qi])}else if(de.isInstancedMesh)It.renderInstances(zn,Et,de.count);else if(we.isInstancedBufferGeometry){let ct=we._maxInstanceCount!==void 0?we._maxInstanceCount:1/0,Nn=Math.min(we.instanceCount,ct);It.renderInstances(zn,Et,Nn)}else It.render(zn,Et)};function Mn(D,ce,we){D.transparent===!0&&D.side===Si&&D.forceSinglePass===!1?(D.side=Ii,D.needsUpdate=!0,ts(D,ce,we),D.side=cs,D.needsUpdate=!0,ts(D,ce,we),D.side=Si):ts(D,ce,we)}this.compile=function(D,ce,we=null){we===null&&(we=D),d=Ln.get(we),d.init(ce),z.push(d),we.traverseVisible(function(de){de.isLight&&de.layers.test(ce.layers)&&(d.pushLight(de),de.castShadow&&d.pushShadow(de))}),D!==we&&D.traverseVisible(function(de){de.isLight&&de.layers.test(ce.layers)&&(d.pushLight(de),de.castShadow&&d.pushShadow(de))}),d.setupLights();let Ae=new Set;return D.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let ke=de.material;if(ke)if(Array.isArray(ke))for(let yt=0;yt<ke.length;yt++){let Ft=ke[yt];Mn(Ft,we,de),Ae.add(Ft)}else Mn(ke,we,de),Ae.add(ke)}),z.pop(),d=null,Ae},this.compileAsync=function(D,ce,we=null){let Ae=this.compile(D,ce,we);return new Promise(de=>{function ke(){if(Ae.forEach(function(yt){Tt.get(yt).currentProgram.isReady()&&Ae.delete(yt)}),Ae.size===0){de(D);return}setTimeout(ke,10)}Be.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let pn=null;function oi(D){pn&&pn(D)}function ii(){mi.stop()}function li(){mi.start()}let mi=new kv;mi.setAnimationLoop(oi),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(D){pn=D,Me.setAnimationLoop(D),D===null?mi.stop():mi.start()},Me.addEventListener("sessionstart",ii),Me.addEventListener("sessionend",li),this.render=function(D,ce){if(ce!==void 0&&ce.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(ce),ce=Me.getCamera()),D.isScene===!0&&D.onBeforeRender(I,D,ce,$),d=Ln.get(D,z.length),d.init(ce),z.push(d),Yt.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),Ue.setFromProjectionMatrix(Yt),gt=this.localClippingEnabled,je=ot.init(this.clippingPlanes,gt),x=xt.get(D,k.length),x.init(),k.push(x),Me.enabled===!0&&Me.isPresenting===!0){let ke=I.xr.getDepthSensingMesh();ke!==null&&nr(ke,ce,-1/0,I.sortObjects)}nr(D,ce,0,I.sortObjects),x.finish(),I.sortObjects===!0&&x.sort(nt,Ke),le=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,le&&Wt.addToRenderList(x,D),this.info.render.frame++,je===!0&&ot.beginShadows();let we=d.state.shadowsArray;Ct.render(we,D,ce),je===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ae=x.opaque,de=x.transmissive;if(d.setupLights(),ce.isArrayCamera){let ke=ce.cameras;if(de.length>0)for(let yt=0,Ft=ke.length;yt<Ft;yt++){let Bt=ke[yt];Ca(Ae,de,D,Bt)}le&&Wt.render(D);for(let yt=0,Ft=ke.length;yt<Ft;yt++){let Bt=ke[yt];Ra(x,D,Bt,Bt.viewport)}}else de.length>0&&Ca(Ae,de,D,ce),le&&Wt.render(D),Ra(x,D,ce);$!==null&&(G.updateMultisampleRenderTarget($),G.updateRenderTargetMipmap($)),D.isScene===!0&&D.onAfterRender(I,D,ce),Gn.resetDefaultState(),P=-1,A=null,z.pop(),z.length>0?(d=z[z.length-1],je===!0&&ot.setGlobalState(I.clippingPlanes,d.state.camera)):d=null,k.pop(),k.length>0?x=k[k.length-1]:x=null};function nr(D,ce,we,Ae){if(D.visible===!1)return;if(D.layers.test(ce.layers)){if(D.isGroup)we=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ce);else if(D.isLight)d.pushLight(D),D.castShadow&&d.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Ue.intersectsSprite(D)){Ae&&sn.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Yt);let yt=Ne.update(D),Ft=D.material;Ft.visible&&x.push(D,yt,Ft,we,sn.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Ue.intersectsObject(D))){let yt=Ne.update(D),Ft=D.material;if(Ae&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),sn.copy(D.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),sn.copy(yt.boundingSphere.center)),sn.applyMatrix4(D.matrixWorld).applyMatrix4(Yt)),Array.isArray(Ft)){let Bt=yt.groups;for(let Nt=0,on=Bt.length;Nt<on;Nt++){let $t=Bt[Nt],zn=Ft[$t.materialIndex];zn&&zn.visible&&x.push(D,yt,zn,we,sn.z,$t)}}else Ft.visible&&x.push(D,yt,Ft,we,sn.z,null)}}let ke=D.children;for(let yt=0,Ft=ke.length;yt<Ft;yt++)nr(ke[yt],ce,we,Ae)}function Ra(D,ce,we,Ae){let de=D.opaque,ke=D.transmissive,yt=D.transparent;d.setupLightsView(we),je===!0&&ot.setGlobalState(I.clippingPlanes,we),Ae&&ft.viewport(V.copy(Ae)),de.length>0&&ps(de,ce,we),ke.length>0&&ps(ke,ce,we),yt.length>0&&ps(yt,ce,we),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Ca(D,ce,we,Ae){if((we.isScene===!0?we.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Ae.id]===void 0&&(d.state.transmissionRenderTarget[Ae.id]=new xi(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Di:Gs,minFilter:xr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wn.workingColorSpace}));let ke=d.state.transmissionRenderTarget[Ae.id],yt=Ae.viewport||V;ke.setSize(yt.z,yt.w);let Ft=I.getRenderTarget();I.setRenderTarget(ke),I.getClearColor(_e),O=I.getClearAlpha(),O<1&&I.setClearColor(16777215,.5),I.clear(),le&&Wt.render(we);let Bt=I.toneMapping;I.toneMapping=Rs;let Nt=Ae.viewport;if(Ae.viewport!==void 0&&(Ae.viewport=void 0),d.setupLightsView(Ae),je===!0&&ot.setGlobalState(I.clippingPlanes,Ae),ps(D,we,Ae),G.updateMultisampleRenderTarget(ke),G.updateRenderTargetMipmap(ke),Be.has("WEBGL_multisampled_render_to_texture")===!1){let on=!1;for(let $t=0,zn=ce.length;$t<zn;$t++){let Ht=ce[$t],Et=Ht.object,Ce=Ht.geometry,It=Ht.material,ct=Ht.group;if(It.side===Si&&Et.layers.test(Ae.layers)){let Nn=It.side;It.side=Ii,It.needsUpdate=!0,ir(Et,we,Ae,Ce,It,ct),It.side=Nn,It.needsUpdate=!0,on=!0}}on===!0&&(G.updateMultisampleRenderTarget(ke),G.updateRenderTargetMipmap(ke))}I.setRenderTarget(Ft),I.setClearColor(_e,O),Nt!==void 0&&(Ae.viewport=Nt),I.toneMapping=Bt}function ps(D,ce,we){let Ae=ce.isScene===!0?ce.overrideMaterial:null;for(let de=0,ke=D.length;de<ke;de++){let yt=D[de],Ft=yt.object,Bt=yt.geometry,Nt=Ae===null?yt.material:Ae,on=yt.group;Ft.layers.test(we.layers)&&ir(Ft,ce,we,Bt,Nt,on)}}function ir(D,ce,we,Ae,de,ke){D.onBeforeRender(I,ce,we,Ae,de,ke),D.modelViewMatrix.multiplyMatrices(we.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),de.onBeforeRender(I,ce,we,Ae,D,ke),de.transparent===!0&&de.side===Si&&de.forceSinglePass===!1?(de.side=Ii,de.needsUpdate=!0,I.renderBufferDirect(we,ce,Ae,de,D,ke),de.side=cs,de.needsUpdate=!0,I.renderBufferDirect(we,ce,Ae,de,D,ke),de.side=Si):I.renderBufferDirect(we,ce,Ae,de,D,ke),D.onAfterRender(I,ce,we,Ae,de,ke)}function ts(D,ce,we){ce.isScene!==!0&&(ce=Xe);let Ae=Tt.get(D),de=d.state.lights,ke=d.state.shadowsArray,yt=de.state.version,Ft=vt.getParameters(D,de.state,ke,ce,we),Bt=vt.getProgramCacheKey(Ft),Nt=Ae.programs;Ae.environment=D.isMeshStandardMaterial?ce.environment:null,Ae.fog=ce.fog,Ae.envMap=(D.isMeshStandardMaterial?fe:L).get(D.envMap||Ae.environment),Ae.envMapRotation=Ae.environment!==null&&D.envMap===null?ce.environmentRotation:D.envMapRotation,Nt===void 0&&(D.addEventListener("dispose",un),Nt=new Map,Ae.programs=Nt);let on=Nt.get(Bt);if(on!==void 0){if(Ae.currentProgram===on&&Ae.lightsStateVersion===yt)return ar(D,Ft),on}else Ft.uniforms=vt.getUniforms(D),D.onBeforeCompile(Ft,I),on=vt.acquireProgram(Ft,Bt),Nt.set(Bt,on),Ae.uniforms=Ft.uniforms;let $t=Ae.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&($t.clippingPlanes=ot.uniform),ar(D,Ft),Ae.needsLights=Zs(D),Ae.lightsStateVersion=yt,Ae.needsLights&&($t.ambientLightColor.value=de.state.ambient,$t.lightProbe.value=de.state.probe,$t.directionalLights.value=de.state.directional,$t.directionalLightShadows.value=de.state.directionalShadow,$t.spotLights.value=de.state.spot,$t.spotLightShadows.value=de.state.spotShadow,$t.rectAreaLights.value=de.state.rectArea,$t.ltc_1.value=de.state.rectAreaLTC1,$t.ltc_2.value=de.state.rectAreaLTC2,$t.pointLights.value=de.state.point,$t.pointLightShadows.value=de.state.pointShadow,$t.hemisphereLights.value=de.state.hemi,$t.directionalShadowMap.value=de.state.directionalShadowMap,$t.directionalShadowMatrix.value=de.state.directionalShadowMatrix,$t.spotShadowMap.value=de.state.spotShadowMap,$t.spotLightMatrix.value=de.state.spotLightMatrix,$t.spotLightMap.value=de.state.spotLightMap,$t.pointShadowMap.value=de.state.pointShadowMap,$t.pointShadowMatrix.value=de.state.pointShadowMatrix),Ae.currentProgram=on,Ae.uniformsList=null,on}function ns(D){if(D.uniformsList===null){let ce=D.currentProgram.getUniforms();D.uniformsList=Jl.seqWithValue(ce.seq,D.uniforms)}return D.uniformsList}function ar(D,ce){let we=Tt.get(D);we.outputColorSpace=ce.outputColorSpace,we.batching=ce.batching,we.batchingColor=ce.batchingColor,we.instancing=ce.instancing,we.instancingColor=ce.instancingColor,we.instancingMorph=ce.instancingMorph,we.skinning=ce.skinning,we.morphTargets=ce.morphTargets,we.morphNormals=ce.morphNormals,we.morphColors=ce.morphColors,we.morphTargetsCount=ce.morphTargetsCount,we.numClippingPlanes=ce.numClippingPlanes,we.numIntersection=ce.numClipIntersection,we.vertexAlphas=ce.vertexAlphas,we.vertexTangents=ce.vertexTangents,we.toneMapping=ce.toneMapping}function ms(D,ce,we,Ae,de){ce.isScene!==!0&&(ce=Xe),G.resetTextureUnits();let ke=ce.fog,yt=Ae.isMeshStandardMaterial?ce.environment:null,Ft=$===null?I.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Uo,Bt=(Ae.isMeshStandardMaterial?fe:L).get(Ae.envMap||yt),Nt=Ae.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,on=!!we.attributes.tangent&&(!!Ae.normalMap||Ae.anisotropy>0),$t=!!we.morphAttributes.position,zn=!!we.morphAttributes.normal,Ht=!!we.morphAttributes.color,Et=Rs;Ae.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Et=I.toneMapping);let Ce=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,It=Ce!==void 0?Ce.length:0,ct=Tt.get(Ae),Nn=d.state.lights;if(je===!0&&(gt===!0||D!==A)){let or=D===A&&Ae.id===P;ot.setState(Ae,D,or)}let Fn=!1;Ae.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==Nn.state.version||ct.outputColorSpace!==Ft||de.isBatchedMesh&&ct.batching===!1||!de.isBatchedMesh&&ct.batching===!0||de.isBatchedMesh&&ct.batchingColor===!0&&de.colorTexture===null||de.isBatchedMesh&&ct.batchingColor===!1&&de.colorTexture!==null||de.isInstancedMesh&&ct.instancing===!1||!de.isInstancedMesh&&ct.instancing===!0||de.isSkinnedMesh&&ct.skinning===!1||!de.isSkinnedMesh&&ct.skinning===!0||de.isInstancedMesh&&ct.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&ct.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&ct.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&ct.instancingMorph===!1&&de.morphTexture!==null||ct.envMap!==Bt||Ae.fog===!0&&ct.fog!==ke||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==ot.numPlanes||ct.numIntersection!==ot.numIntersection)||ct.vertexAlphas!==Nt||ct.vertexTangents!==on||ct.morphTargets!==$t||ct.morphNormals!==zn||ct.morphColors!==Ht||ct.toneMapping!==Et||ct.morphTargetsCount!==It)&&(Fn=!0):(Fn=!0,ct.__version=Ae.version);let Wi=ct.currentProgram;Fn===!0&&(Wi=ts(Ae,ce,de));let _r=!1,qi=!1,Lr=!1,Xn=Wi.getUniforms(),Vr=ct.uniforms;if(ft.useProgram(Wi.program)&&(_r=!0,qi=!0,Lr=!0),Ae.id!==P&&(P=Ae.id,qi=!0),_r||A!==D){ft.buffers.depth.getReversed()?(rt.copy(D.projectionMatrix),av(rt),ov(rt),Xn.setValue(B,"projectionMatrix",rt)):Xn.setValue(B,"projectionMatrix",D.projectionMatrix),Xn.setValue(B,"viewMatrix",D.matrixWorldInverse);let Ai=Xn.map.cameraPosition;Ai!==void 0&&Ai.setValue(B,tn.setFromMatrixPosition(D.matrixWorld)),Rt.logarithmicDepthBuffer&&Xn.setValue(B,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Ae.isMeshPhongMaterial||Ae.isMeshToonMaterial||Ae.isMeshLambertMaterial||Ae.isMeshBasicMaterial||Ae.isMeshStandardMaterial||Ae.isShaderMaterial)&&Xn.setValue(B,"isOrthographic",D.isOrthographicCamera===!0),A!==D&&(A=D,qi=!0,Lr=!0)}if(de.isSkinnedMesh){Xn.setOptional(B,de,"bindMatrix"),Xn.setOptional(B,de,"bindMatrixInverse");let or=de.skeleton;or&&(or.boneTexture===null&&or.computeBoneTexture(),Xn.setValue(B,"boneTexture",or.boneTexture,G))}de.isBatchedMesh&&(Xn.setOptional(B,de,"batchingTexture"),Xn.setValue(B,"batchingTexture",de._matricesTexture,G),Xn.setOptional(B,de,"batchingIdTexture"),Xn.setValue(B,"batchingIdTexture",de._indirectTexture,G),Xn.setOptional(B,de,"batchingColorTexture"),de._colorsTexture!==null&&Xn.setValue(B,"batchingColorTexture",de._colorsTexture,G));let Gr=we.morphAttributes;if((Gr.position!==void 0||Gr.normal!==void 0||Gr.color!==void 0)&&bn.update(de,we,Wi),(qi||ct.receiveShadow!==de.receiveShadow)&&(ct.receiveShadow=de.receiveShadow,Xn.setValue(B,"receiveShadow",de.receiveShadow)),Ae.isMeshGouraudMaterial&&Ae.envMap!==null&&(Vr.envMap.value=Bt,Vr.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),Ae.isMeshStandardMaterial&&Ae.envMap===null&&ce.environment!==null&&(Vr.envMapIntensity.value=ce.environmentIntensity),qi&&(Xn.setValue(B,"toneMappingExposure",I.toneMappingExposure),ct.needsLights&&Ps(Vr,Lr),ke&&Ae.fog===!0&&Mt.refreshFogUniforms(Vr,ke),Mt.refreshMaterialUniforms(Vr,Ae,xe,We,d.state.transmissionRenderTarget[D.id]),Jl.upload(B,ns(ct),Vr,G)),Ae.isShaderMaterial&&Ae.uniformsNeedUpdate===!0&&(Jl.upload(B,ns(ct),Vr,G),Ae.uniformsNeedUpdate=!1),Ae.isSpriteMaterial&&Xn.setValue(B,"center",de.center),Xn.setValue(B,"modelViewMatrix",de.modelViewMatrix),Xn.setValue(B,"normalMatrix",de.normalMatrix),Xn.setValue(B,"modelMatrix",de.matrixWorld),Ae.isShaderMaterial||Ae.isRawShaderMaterial){let or=Ae.uniformsGroups;for(let Ai=0,rl=or.length;Ai<rl;Ai++){let ki=or[Ai];H.update(ki,Wi),H.bind(ki,Wi)}}return Wi}function Ps(D,ce){D.ambientLightColor.needsUpdate=ce,D.lightProbe.needsUpdate=ce,D.directionalLights.needsUpdate=ce,D.directionalLightShadows.needsUpdate=ce,D.pointLights.needsUpdate=ce,D.pointLightShadows.needsUpdate=ce,D.spotLights.needsUpdate=ce,D.spotLightShadows.needsUpdate=ce,D.rectAreaLights.needsUpdate=ce,D.hemisphereLights.needsUpdate=ce}function Zs(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(D,ce,we){Tt.get(D.texture).__webglTexture=ce,Tt.get(D.depthTexture).__webglTexture=we;let Ae=Tt.get(D);Ae.__hasExternalTextures=!0,Ae.__autoAllocateDepthBuffer=we===void 0,Ae.__autoAllocateDepthBuffer||Be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,ce){let we=Tt.get(D);we.__webglFramebuffer=ce,we.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(D,ce=0,we=0){$=D,X=ce,N=we;let Ae=!0,de=null,ke=!1,yt=!1;if(D){let Bt=Tt.get(D);if(Bt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(B.FRAMEBUFFER,null),Ae=!1;else if(Bt.__webglFramebuffer===void 0)G.setupRenderTarget(D);else if(Bt.__hasExternalTextures)G.rebindTextures(D,Tt.get(D.texture).__webglTexture,Tt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let $t=D.depthTexture;if(Bt.__boundDepthTexture!==$t){if($t!==null&&Tt.has($t)&&(D.width!==$t.image.width||D.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(D)}}let Nt=D.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(yt=!0);let on=Tt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(on[ce])?de=on[ce][we]:de=on[ce],ke=!0):D.samples>0&&G.useMultisampledRTT(D)===!1?de=Tt.get(D).__webglMultisampledFramebuffer:Array.isArray(on)?de=on[we]:de=on,V.copy(D.viewport),me.copy(D.scissor),ne=D.scissorTest}else V.copy(Ye).multiplyScalar(xe).floor(),me.copy(ln).multiplyScalar(xe).floor(),ne=cn;if(ft.bindFramebuffer(B.FRAMEBUFFER,de)&&Ae&&ft.drawBuffers(D,de),ft.viewport(V),ft.scissor(me),ft.setScissorTest(ne),ke){let Bt=Tt.get(D.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Bt.__webglTexture,we)}else if(yt){let Bt=Tt.get(D.texture),Nt=ce||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.__webglTexture,we||0,Nt)}P=-1},this.readRenderTargetPixels=function(D,ce,we,Ae,de,ke,yt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Tt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&yt!==void 0&&(Ft=Ft[yt]),Ft){ft.bindFramebuffer(B.FRAMEBUFFER,Ft);try{let Bt=D.texture,Nt=Bt.format,on=Bt.type;if(!Rt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(on)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=D.width-Ae&&we>=0&&we<=D.height-de&&B.readPixels(ce,we,Ae,de,Xt.convert(Nt),Xt.convert(on),ke)}finally{let Bt=$!==null?Tt.get($).__webglFramebuffer:null;ft.bindFramebuffer(B.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(D,ce,we,Ae,de,ke,yt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Tt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&yt!==void 0&&(Ft=Ft[yt]),Ft){let Bt=D.texture,Nt=Bt.format,on=Bt.type;if(!Rt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(on))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ce>=0&&ce<=D.width-Ae&&we>=0&&we<=D.height-de){ft.bindFramebuffer(B.FRAMEBUFFER,Ft);let $t=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,$t),B.bufferData(B.PIXEL_PACK_BUFFER,ke.byteLength,B.STREAM_READ),B.readPixels(ce,we,Ae,de,Xt.convert(Nt),Xt.convert(on),0);let zn=$!==null?Tt.get($).__webglFramebuffer:null;ft.bindFramebuffer(B.FRAMEBUFFER,zn);let Ht=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await sv(B,Ht,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,$t),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ke),B.deleteBuffer($t),B.deleteSync(Ht),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,ce=null,we=0){D.isTexture!==!0&&(Zo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ce=arguments[0]||null,D=arguments[1]);let Ae=Math.pow(2,-we),de=Math.floor(D.image.width*Ae),ke=Math.floor(D.image.height*Ae),yt=ce!==null?ce.x:0,Ft=ce!==null?ce.y:0;G.setTexture2D(D,0),B.copyTexSubImage2D(B.TEXTURE_2D,we,0,0,yt,Ft,de,ke),ft.unbindTexture()};let Ks=B.createFramebuffer(),fo=B.createFramebuffer();this.copyTextureToTexture=function(D,ce,we=null,Ae=null,de=0,ke=null){D.isTexture!==!0&&(Zo("WebGLRenderer: copyTextureToTexture function signature has changed."),Ae=arguments[0]||null,D=arguments[1],ce=arguments[2],ke=arguments[3]||0,we=null),ke===null&&(de!==0?(Zo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ke=de,de=0):ke=0);let yt,Ft,Bt,Nt,on,$t,zn,Ht,Et,Ce=D.isCompressedTexture?D.mipmaps[ke]:D.image;if(we!==null)yt=we.max.x-we.min.x,Ft=we.max.y-we.min.y,Bt=we.isBox3?we.max.z-we.min.z:1,Nt=we.min.x,on=we.min.y,$t=we.isBox3?we.min.z:0;else{let Gr=Math.pow(2,-de);yt=Math.floor(Ce.width*Gr),Ft=Math.floor(Ce.height*Gr),D.isDataArrayTexture?Bt=Ce.depth:D.isData3DTexture?Bt=Math.floor(Ce.depth*Gr):Bt=1,Nt=0,on=0,$t=0}Ae!==null?(zn=Ae.x,Ht=Ae.y,Et=Ae.z):(zn=0,Ht=0,Et=0);let It=Xt.convert(ce.format),ct=Xt.convert(ce.type),Nn;ce.isData3DTexture?(G.setTexture3D(ce,0),Nn=B.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(G.setTexture2DArray(ce,0),Nn=B.TEXTURE_2D_ARRAY):(G.setTexture2D(ce,0),Nn=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,ce.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,ce.unpackAlignment);let Fn=B.getParameter(B.UNPACK_ROW_LENGTH),Wi=B.getParameter(B.UNPACK_IMAGE_HEIGHT),_r=B.getParameter(B.UNPACK_SKIP_PIXELS),qi=B.getParameter(B.UNPACK_SKIP_ROWS),Lr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ce.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ce.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Nt),B.pixelStorei(B.UNPACK_SKIP_ROWS,on),B.pixelStorei(B.UNPACK_SKIP_IMAGES,$t);let Xn=D.isDataArrayTexture||D.isData3DTexture,Vr=ce.isDataArrayTexture||ce.isData3DTexture;if(D.isDepthTexture){let Gr=Tt.get(D),or=Tt.get(ce),Ai=Tt.get(Gr.__renderTarget),rl=Tt.get(or.__renderTarget);ft.bindFramebuffer(B.READ_FRAMEBUFFER,Ai.__webglFramebuffer),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,rl.__webglFramebuffer);for(let ki=0;ki<Bt;ki++)Xn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get(D).__webglTexture,de,$t+ki),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get(ce).__webglTexture,ke,Et+ki)),B.blitFramebuffer(Nt,on,yt,Ft,zn,Ht,yt,Ft,B.DEPTH_BUFFER_BIT,B.NEAREST);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(de!==0||D.isRenderTargetTexture||Tt.has(D)){let Gr=Tt.get(D),or=Tt.get(ce);ft.bindFramebuffer(B.READ_FRAMEBUFFER,Ks),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,fo);for(let Ai=0;Ai<Bt;Ai++)Xn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gr.__webglTexture,de,$t+Ai):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Gr.__webglTexture,de),Vr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,or.__webglTexture,ke,Et+Ai):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,or.__webglTexture,ke),de!==0?B.blitFramebuffer(Nt,on,yt,Ft,zn,Ht,yt,Ft,B.COLOR_BUFFER_BIT,B.NEAREST):Vr?B.copyTexSubImage3D(Nn,ke,zn,Ht,Et+Ai,Nt,on,yt,Ft):B.copyTexSubImage2D(Nn,ke,zn,Ht,Nt,on,yt,Ft);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Vr?D.isDataTexture||D.isData3DTexture?B.texSubImage3D(Nn,ke,zn,Ht,Et,yt,Ft,Bt,It,ct,Ce.data):ce.isCompressedArrayTexture?B.compressedTexSubImage3D(Nn,ke,zn,Ht,Et,yt,Ft,Bt,It,Ce.data):B.texSubImage3D(Nn,ke,zn,Ht,Et,yt,Ft,Bt,It,ct,Ce):D.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ke,zn,Ht,yt,Ft,It,ct,Ce.data):D.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ke,zn,Ht,Ce.width,Ce.height,It,Ce.data):B.texSubImage2D(B.TEXTURE_2D,ke,zn,Ht,yt,Ft,It,ct,Ce);B.pixelStorei(B.UNPACK_ROW_LENGTH,Fn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Wi),B.pixelStorei(B.UNPACK_SKIP_PIXELS,_r),B.pixelStorei(B.UNPACK_SKIP_ROWS,qi),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Lr),ke===0&&ce.generateMipmaps&&B.generateMipmap(Nn),ft.unbindTexture()},this.copyTextureToTexture3D=function(D,ce,we=null,Ae=null,de=0){return D.isTexture!==!0&&(Zo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),we=arguments[0]||null,Ae=arguments[1]||null,D=arguments[2],ce=arguments[3],de=arguments[4]||0),Zo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,ce,we,Ae,de)},this.initRenderTarget=function(D){Tt.get(D).__webglFramebuffer===void 0&&G.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?G.setTextureCube(D,0):D.isData3DTexture?G.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?G.setTexture2DArray(D,0):G.setTexture2D(D,0),ft.unbindTexture()},this.resetState=function(){X=0,N=0,$=null,ft.reset(),Gn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Wn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wn._getUnpackColorSpace()}};var vd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Qr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},CS=new oo(-1,1,1,-1,0,1),hm=class extends ti{constructor(){super(),this.setAttribute("position",new pi([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pi([0,2,0,0,2,0],2))}},PS=new hm,qs=class{constructor(e){this._mesh=new Pn(PS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,CS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ql=class extends Qr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof dn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=wa.clone(e.uniforms),this.material=new dn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new qs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Mu=class extends Qr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},xd=class extends Qr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var yd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new tt);this._width=n.width,this._height=n.height,t=new xi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Di}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ql(vd),this.copyPass.material.blending=jr,this.clock=new Go}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Mu!==void 0&&(a instanceof Mu?n=!0:a instanceof xd&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _d=class extends Qr{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new An}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Hv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new An(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ec=class i extends Qr{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new tt(e.x,e.y):new tt(256,256),this.clearColor=new An(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new xi(s,a,{type:Di}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){let y=new xi(s,a,{type:Di});y.texture.name="UnrealBloomPass.h"+v,y.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(y);let b=new xi(s,a,{type:Di});b.texture.name="UnrealBloomPass.v"+v,b.texture.generateMipmaps=!1,this.renderTargetsVertical.push(b),s=Math.round(s/2),a=Math.round(a/2)}let o=Hv;this.highPassUniforms=wa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new tt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new oe(1,1,1),new oe(1,1,1),new oe(1,1,1),new oe(1,1,1),new oe(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=vd;this.copyUniforms=wa.clone(f.uniforms),this.blendMaterial=new dn({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:As,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new An,this.oldClearAlpha=1,this.basic=new no,this.fsQuad=new qs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new tt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new dn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new dn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ec.BlurDirectionX=new tt(1,0);ec.BlurDirectionY=new tt(0,1);var Vv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var bd=class extends Qr{constructor(){super();let e=Vv;this.uniforms=wa.clone(e.uniforms),this.material=new lu({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new qs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Wn.getTransfer(this._outputColorSpace)===Qn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ef?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Tf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Af?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var tr={name:"imi",ort:"Wettringen",pfad:"imi",spektrum:{"0":["#c00d0d",.35]},worte:{funke:"eure neue Website",fest:["Zeigen, was <em>Licht</em> mit uns macht.","<em>imi-wave</em> gro\xDF ins Bild.","Jede <em>Oberfl\xE4che</em> von nah sehen.","Morgens und abends <em>zeigen</em>.","<em>Architekten</em> schnell zum Muster.","Referenzen, die <em>wirken</em>.","Das <em>Datenblatt</em> sofort finden.","Auf der <em>Messe</em> gro\xDF zeigen.","Neue <em>Leute</em> f\xFCr Wettringen finden.","Auch im <em>Ausland</em> verstanden werden.","Man soll die <em>Struktur</em> sp\xFCren.","Auf dem <em>Handy</em> genauso stark."],versteckt:["<em>imi-paper</em> im Streiflicht.","<em>imi-moon</em> ganz nah.","Der <em>Red Dot</em> geh\xF6rt nach vorn.","Stolz auf <em>Wettringen</em>.","<em>Muster</em> einfach bestellen.","Die <em>Ruhe</em> soll bleiben.","Nicht wie jeder <em>Katalog</em>.","Anfragen muss <em>ganz einfach</em> sein.","Am <em>gro\xDFen Bildschirm</em> zeigen.","<em>R\xE4ume</em> statt Tabellen.","<em>Vertrauen</em> auf den ersten Blick.","Den <em>Schatten</em> wandern sehen.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Eure Wand in 3D, im Licht des Tages.","Ganz nah an jeden Grat und jede Pore.","Die Sonne wandern lassen, mit einem Finger.","Oberfl\xE4che w\xE4hlen, Muster anfragen.","R\xE4ume, durch die man wirklich geht.","Technik und Datenblatt mit einem Griff.","Dieselbe Wand gro\xDF am Messestand.","Ein Knopf \xFCberall: bei euch arbeiten."],allgemeineDazu:16},konzept:null,station:{hinweis:"Scrollen: Der Tag vergeht",schild:"F\xFCr imi inszeniert",leitText:"ein Tag an eurer Wand"},leit:["der Referenz Engelshove Bau: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"],werkNamen:["Engelshove Bau","Golfclub Euregio"]};var Y5=Math.PI/180;var Gv=-.06,Gi=(i,e,t)=>Math.min(t,Math.max(e,i)),Pi=(i,e,t)=>i+(e-i)*t,Ta=i=>i*i*(3-2*i),Gt=(i,e,t)=>Ta(Gi((t-i)/(e-i),0,1)),Ea=(i,e,t)=>new oe(i,e,t);function Su(i,e=1){let t=i.length,n=i.map(o=>o[0]),r=i.map(o=>o[e]),s=[],a=new Array(t);for(let o=0;o<t-1;o++)s.push((r[o+1]-r[o])/(n[o+1]-n[o]));a[0]=0,a[t-1]=0;for(let o=1;o<t-1;o++)a[o]=s[o-1]*s[o]<=0?0:2*s[o-1]*s[o]/(s[o-1]+s[o]);return o=>{if(o<=n[0])return r[0];if(o>=n[t-1])return r[t-1];let c=0;for(;o>n[c+1];)c++;let p=n[c+1]-n[c],f=(o-n[c])/p,v=f*f,y=v*f;return(2*y-3*v+1)*r[c]+(y-2*v+f)*p*a[c]+(-2*y+3*v)*r[c+1]+(y-v)*p*a[c+1]}}function Wv(i=6){let e=null;return(t,n)=>(e===null||n>.25?e=t:e+=(t-e)*(1-Math.exp(-n*i)),Math.abs(t-e)<1e-5&&(e=t),e)}function qv(i=-1){let e=[],t=0;for(let r=0;r<7;r++)e.push(r===i?2.4:1),t+=e[r];let n=0;return e.map(r=>{let s=[n/t,(n+r)/t];return n+=r,s})}var FS=`
  uniform vec3 uSp[7]; uniform float uGrenze[8]; uniform float uLeitA, uLeitB, uLeitC, uLeitNr;
  float leitHell(float i) { float lt = (1.0 - step(.5, abs(i))) * uLeitA + (1.0 - step(.5, abs(i - 4.0))) * uLeitB + (1.0 - step(.5, abs(i - uLeitNr))) * uLeitC;      /* das Leitband leuchtet st\xE4rker, die anderen treten zur\xFCck (genau wie im Kern) */
    return max(0.0, 1.0 + 1.6 * (.34 * lt - .3 * (uLeitA + uLeitB + uLeitC - lt))); }
  float h_(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float rausch_(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h_(i), h_(i + vec2(1., 0.)), f.x), mix(h_(i + vec2(0., 1.)), h_(i + vec2(1., 1.)), f.x), f.y); }
  float fbm_(vec2 p) { return .55 * rausch_(p) + .3 * rausch_(p * 2.03 + 7.1) + .15 * rausch_(p * 4.1 + 3.7); }`;function Xv(i,{ort:e,von:t,bis:n,reihen:r=160,quer:s=4,eltern:a,order:o=45,frei:c=1,leit:p=-1,tiefe:f=!0,koerner:v=9,gleich:y=[1e6,1000001,2e6,2000001],deckt:b=0,rund:w=0}){let R=s+1,x=7*r*R,d=new Float32Array(x*3),k=new Float32Array(x*3),z=new Float32Array(x*3),I=[],q=Ea(0,0,0),X=Ea(0,0,0),N=Ea(0,0,0),$=(n-t)/r*.2,P=0;for(let ne=0;ne<7;ne++)for(let _e=0;_e<r;_e++)for(let O=0;O<R;O++,P++){let he=Pi(t,n,_e/(r-1)),We=O/s*2-1;e(ne,he,We,q),d.set([q.x,q.y,q.z],P*3),z.set([he,We,ne],P*3),e(ne,he+$,We,X),e(ne,he,We+(We>.5?-.02:.02),N),X.sub(q),N.sub(q),We>.5&&N.negate(),X.cross(N).normalize(),k.set([X.x,X.y,X.z],P*3),_e<r-1&&O<s&&I.push(P,P+1,P+R,P+1,P+R+1,P+R)}let A=new ti;A.setAttribute("position",new fn(d,3)),A.setAttribute("normal",new fn(k,3)),A.setAttribute("aW",new fn(z,3)),A.setIndex(I);let V={vorn:{value:t-1},hinten:{value:t-9},hell:{value:1},schub:{value:0},frei:{value:c},gleich:{value:new qn(...y)},deckt:{value:b}},me=new Pn(A,new dn({side:Si,transparent:!0,depthWrite:b>0,depthTest:f,...b>0?{blending:lo,blendSrc:Sa,blendDst:Ts}:{blending:As},uniforms:{uSp:i.U.uSp,uLeitA:i.U.uLeitA,uLeitB:i.U.uLeitB,uLeitC:i.U.uLeitC,uLeitNr:{value:p},uGrenze:{value:[0,0,0,0,0,0,0,0]},uZeit:i.U.uZeit,uVorn:V.vorn,uHinten:V.hinten,uHell:V.hell,uSchub:V.schub,uFrei:V.frei,uGleich:V.gleich,uDeckt:V.deckt},vertexShader:`attribute vec3 aW; varying vec3 vW; varying float vWeit; varying float vNdv;
      void main() { vW = aW; vec4 mv = modelViewMatrix * vec4(position, 1.0); vWeit = -mv.z; vNdv = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,fragmentShader:FS+`
      uniform float uZeit, uVorn, uHinten, uHell, uSchub, uFrei, uDeckt; uniform vec4 uGleich; varying vec3 vW; varying float vWeit; varying float vNdv;
      /* Schleier, F\xE4den und Lichtk\xF6rner (feine Striche mit hellem Kopf, die mitflie\xDFen) an der Stelle u quer, sF l\xE4ngs */
      vec3 muster(float u, float sF, float saat, float nr, float dick) { float lauf = sF * .5 - uZeit * .75, puls = .62 + .38 * sin(sF * 1.1 - uZeit * 2.6 + saat);
        float faden = smoothstep(.58, .9, rausch_(vec2(u * 6.0 + saat * 3.0, lauf * .2))) + .7 * smoothstep(.7, .97, rausch_(vec2(u * 15.0 - saat, lauf * .33 + 9.0)));
        float x = (u * .5 + .5) * ${v.toFixed(1)}, spur = floor(x), quer = fract(x) - .5, z1 = h_(vec2(spur + nr * 31.7, 3.1)), z2 = h_(vec2(spur * 1.7 + 5.3, nr * 7.7 + 1.9)), tempo = 1.6 + z1 * 3.4;
        float hinter = mod(uZeit * tempo + z2 * 60.0 - sF, 4.0 + 5.0 * z2), lang = .25 + tempo * .2;
        return vec3(fbm_(vec2(u * 1.5 + saat, lauf)), faden * puls, step(hinter, lang) * (1.0 - hinter / lang) * smoothstep(dick, 0.0, abs(quer + (z1 - .5) * .7)) * (.35 + .65 * z1) * .9); }
      void main() { float s = vW.x, u = clamp(vW.y, -1.0, 1.0), da = smoothstep(uVorn + .05, uVorn - .6, s) * smoothstep(uHinten - .05, uHinten + .3, s); if (da * uHell <= 0.0) discard;
        int i = int(vW.z + .5); vec3 farbe = uSp[i]; float vI = vW.z / 6.0, dick = max(fwidth(u) * ${(v/2).toFixed(2)}, .035), u4 = u * u * u * u, kante = mix(1.0, pow(max(0.0, 1.0 - u4), 1.6), uFrei);
        vec3 bild = muster(u, s - uSchub, vI * 23.7, vW.z, dick); ${w?`float naht = smoothstep(${(w-1.5).toFixed(4)}, ${w.toFixed(4)}, s); if (naht > 0.0) bild = mix(bild, muster(u, s - uSchub - ${w.toFixed(4)}, vI * 23.7, vW.z, dick), naht);`:""}
        float schleier = bild.x, faden = bild.y, kopf = exp(-max(uVorn - s, 0.0) * mix(1.2, 2.0, uFrei)) * step(s, uVorn + .05);
        float streif = mix(2.1, mix(.55, 1.3, uFrei), smoothstep(0.0, .75, vNdv)), stark = kante * (.14 + .2 * uFrei + .6 * schleier * schleier + 1.15 * faden) * streif * (1.0 + 1.3 * kopf * uFrei);
        vec3 c = farbe * stark + vec3(1.0, .98, .95) * kante * (faden * .16 + kopf * mix(.35, .2, uFrei));
        c *= mix(leitHell(vW.z), 1.0, smoothstep(uGleich.x, uGleich.y, s) * (1.0 - smoothstep(uGleich.z, uGleich.w, s)));
        c += mix(farbe, vec3(1.0), .55) * bild.z;
        c *= da * uHell * smoothstep(.3, 2.8, vWeit) * exp(-max(vWeit - 10.0, 0.0) * .045); gl_FragColor = vec4(clamp(c, 0.0, 20.0), ${b>0?"uDeckt * kante * da * uHell":"1.0"}); }`}));return me.name="Lichtbahnen",me.frustumCulled=!1,me.renderOrder=o,(a||i.szene).add(me),{netz:me,wert:V}}function fm(i,e){let t=document.createElement("p");t.className=i,t.setAttribute("aria-hidden","true"),t.innerHTML=e;let n=document.querySelector("main.lw");n&&n.appendChild(t);let r=null;return t.zeig=s=>{let a=Gi(s,0,1).toFixed(3);a!==r&&(r=a,t.style.opacity=a)},t}var IS=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4);function DS(i){let n=Math.min(...i),r=n<.08?n-6.25*n*n:.04;i=i.map(p=>p-r);let s=Math.max(...i);if(s<.76)return i;let a=1-.76,o=1-a*a/(s+a-.76);i=i.map(p=>p*o/s);let c=1-1/(.15*(s-o)+1);return i.map(p=>p*(1-c)+o*c)}function dm(i){let e=[1,3,5].map(n=>IS(parseInt(i.slice(n,n+2),16)/255)),t=e.slice();for(let n=0;n<80;n++){let r=DS(t);t=t.map((s,a)=>Math.max(0,s+(e[a]-r[a])*.8))}return new oe(...t)}var Zv=["imi-wave","imi-paper","imi-groove","imi-moon"],uo=i=>(+i).toFixed(4),pm=`
  uniform vec3 uSo, uSoF, uHiF, uBoF;          /* Richtung zur Sonne \xB7 Sonne (Farbe mal St\xE4rke) \xB7 Licht des Himmels durchs Fenster \xB7 R\xFCckwurf vom Boden */
  uniform vec4 uFe;                             /* Fenster: Teilung (m), verdeckte halbe Breite (m), seitlicher Zug je Meter Tiefe, weicher Rand (m) */
  uniform vec3 uFe2;                            /* Abstand Glas zur Wand, H\xF6he des Glases, Ort eines Pfostens */
  uniform float uZug;                           /* 0 = volles Fenster, 1 = Pfosten z\xE4hlen */
  uniform vec3 uBaF[7]; uniform vec4 uBa[7];    /* sieben Lichtb\xE4nder auf der Wand: Mitte x, halbe Breite, weicher Rand, unteres Ende (H\xF6he) */
  uniform float uBaAn, uHof;
  uniform vec4 uBank;                           /* Bank vor der Wand: Mitte x, Mitte z, halbe L\xE4nge, 1 = da */
  float h11(float n) { return fract(sin(n * 12.9898 + 4.137) * 43758.5453); }
  float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  vec3 h23(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
  float n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h11(i), h11(i + 1.0), f); }
  float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
  /* Wie viel Sonne kommt durchs Fenster an diesen Ort (m)? Pfosten senkrecht, zwei Riegel, oben das Ende des Glases. Am 20. M\xE4rz liegt die Oberkante den ganzen Tag auf derselben H\xF6he */
  float WF = 1.0;      /* wie weich der Schatten der Pfosten ist (am Boden weicher) */
  float fenster(vec3 p) {
    float t = uFe2.x - p.z, x = p.x + uFe.z * t - uFe2.z, y = p.y + .776 * t, w = uFe.w * (.25 + .75 * clamp(t / uFe2.x, 0.0, 1.0)) * WF + .004;
    float d = abs(mod(x + uFe.x * .5, uFe.x) - uFe.x * .5) - uFe.y, off = smoothstep(-w, w, d), mitte = clamp(1.0 - 2.0 * uFe.y / uFe.x, 0.0, 1.0);
    off = mix(off, mitte, smoothstep(.30, .62, w / uFe.x));
    float wy = (.006 + .0045 * max(t, 0.0)) * WF, r = 1.0; for (int i = 0; i < 2; i++) { float yr = i == 0 ? 2.45 : 4.51, hb = i == 0 ? .035 : .060; r *= mix(1.0, smoothstep(-wy, wy, abs(y - yr) - hb), hb / (hb + wy * .4) + .1); }      /* der obere Riegel wirft seinen Schatten den ganzen Tag 1,25 m hoch auf die Wand */
    return mix(1.0, off * r, uZug) * (1.0 - uZug * smoothstep(uFe2.y - .08, uFe2.y + .08, y)) ; }
  /* Schatten der Bank: ein Strahl zur Sonne durch drei Quader (Sitz, zwei Wangen). Je weiter weg, desto weicher */
  float kiste(vec3 p, vec3 c, vec3 b) { vec3 L = uSo + step(abs(uSo), vec3(1e-4)) * 1e-4, n = (c - p) / L, k = b / abs(L), a = n - k, e = n + k; float tN = max(max(a.x, a.y), a.z), tF = min(min(e.x, e.y), e.z); if (tF <= 0.0) return 1.0; tN = max(tN, 0.0); return 1.0 - smoothstep(0.0, .012 + .075 * tN, tF - tN); }
  float bank(vec3 p) { if (uBank.w < .01 || p.y > .425) return 1.0; vec2 o = p.xz - uBank.xy; if (abs(o.x * uSo.z - o.y * uSo.x) > .74 * length(uSo.xz)) return 1.0; vec3 m = vec3(uBank.x, 0.0, uBank.y);      /* l\xE4uft der Strahl seitlich vorbei, ist nichts zu rechnen */
   float x = uBank.z - .14; return 1.0 - uBank.w + uBank.w * min(kiste(p, m + vec3(0.0, .395, 0.0), vec3(uBank.z, .025, .185)), min(kiste(p, m + vec3(-x, .185, 0.0), vec3(.025, .185, .150)), kiste(p, m + vec3(x, .185, 0.0), vec3(.025, .185, .150)))); }
  /* wie viel Himmel die Bank an diesem Ort verdeckt */
  float bankNah(vec3 p) { if (uBank.w < .01 || abs(p.x - uBank.x) > uBank.z + .7) return 1.0; vec3 d = max(abs(p - vec3(uBank.x, .20, uBank.y)) - vec3(uBank.z, .20, .185), 0.0); return 1.0 - .55 * uBank.w * exp(-length(d) / .13); }
  vec3 baender(vec2 p) { vec3 c = vec3(0.0); for (int i = 0; i < 7; i++) { vec4 b = uBa[i]; c += uBaF[i] * smoothstep(-b.z, b.z, b.y - abs(p.x - b.x)) * smoothstep(b.w - .05, b.w + .55, p.y); } return c * uBaAn; }
  vec3 hof(vec2 p, out float seite) { vec3 c = vec3(0.0); float a = 0.0, g = 0.0; for (int i = 0; i < 7; i++) { vec4 b = uBa[i]; float dx = b.x - p.x, dy = max(b.w - p.y, 0.0), d = sqrt(dx * dx * .8 + dy * dy + .03), w = .10 / (d * (1.0 + 2.2 * d)); c += uBaF[i] * w; a += w * dx / d; g += w; } seite = g > 0.0 ? a / g : 0.0; return c * uHof * (1.0 - smoothstep(4.6, 7.8, p.y)); }
`,zS=i=>`
  precision highp float; precision highp sampler2D;
  ${pm}
  uniform sampler2D uKorn, uPaper, uPaper2, uPaper3, uGroove, uMoon, uLogo;
  uniform vec4 uKante;                          /* Wechsel der Platte: Ort der Lichtkante (m), Richtung, St\xE4rke des Lichts daran, \u2013 */
  uniform vec3 uSpek[7];                        /* die sieben Farben der Lichtb\xE4nder (hellste Farbe = 1): An der Lichtkante f\xE4chert sich das Licht fein in sie auf */
  uniform vec2 uVier;                           /* alle vier nebeneinander: linker Rand (m), Breite je Platte (m) */
  uniform vec2 uArt;                            /* vor der Kante, hinter der Kante */
  uniform vec4 uLo;                             /* Logo: Mitte x, Mitte H\xF6he, Breite (m), Relief 0 bis 1 */
  uniform vec4 uLoF;                            /* Logo: Farbe 0 bis 1 (l\xE4uft von links nach rechts), Grund hell 0 bis 1, \u2013 , \u2013 */
  uniform vec3 uRot, uGrau, uWeiss;             /* Farben des Logos und der Wand, durch die Tonwerte des Kerns zur\xFCckgerechnet: Im Bild steht genau der Wert aus der Datei */
  uniform vec2 uLinse;                          /* Sch\xE4rfe: Abstand (m), \xD6ffnung */
  uniform vec4 uSchirm, uSchirmF;               /* Tafel vor der Wand (Referenz): Mitte x, y, halbe Breite, halbe H\xF6he (m) \xB7 Farbe ihres Scheins, w: 0 = keine, sonst die Seite der Lichtkante, auf der sie steht */
  uniform float uDeck, uDeckAb, uHell, uSchein;          /* deckt die Lichtb\xE4nder dahinter zu \xB7 nur \xFCber dieser H\xF6he \xB7 Gesamthelligkeit */
  uniform vec3 uFarbe;
  varying vec3 vP;
  const float RAP = 40.0;

  /* ---- Poren: kleine runde L\xF6cher mit scharfem Rand. Je K\xE4stchen von a mm h\xF6chstens eine ---- */
  float nest_(float y, float k) { return smoothstep(.42, .74, n2(vec2(y / 34.0, k * 7.3))) * .75 + .25 * smoothstep(.30, .80, n2(vec2(y / 9.0, k * 3.1 + 40.0))); }
  vec4 pore(vec2 P, float a, float dichte, float r0, float r1, float saat, float px) {      /* \u2192 Neigung x, y, Dunkel, Rand */
    vec2 g = P / a, i = floor(g); vec3 z = h23(i + saat); if (z.z > dichte) return vec4(0.0);
    float r = mix(r0, r1, z.z / max(dichte, .001) * fract(z.x * 7.7)); vec2 c = (i + .5 + (z.xy - .5) * (1.0 - 2.4 * r / a)) * a, q = (P - c) / r; q.y *= .85 + .3 * fract(z.y * 5.1); float d = length(q), w = max(px / r * .7, .10);
    float in_ = 1.0 - smoothstep(1.0 - w, 1.0 + w, d); return vec4(q * in_ * 1.15, in_ * (1.0 - .45 * min(d, 1.0)), exp(-pow((d - 1.18) / .22, 2.0)) * min(1.0, .8 / (1.0 + px / r))) * min(1.0, 1.4 * r / px); }

  /* ---- Licht auf einer Neigung ---- */
  struct Punkt { vec3 sonne; vec3 rund; };      /* rund: Himmel, Boden, Hof */

  float rille_(float x) { const float R = 23.8095; x += R * .5; return floor(x / R) * 6.8 + clamp(mod(x, R) - R * .5, -3.4, 3.4) + 3.4; }      /* Summe der Rillenbreite bis x: So l\xE4sst sich die Rille genau \xFCber einen Bildpunkt mitteln */
  void main() {
    vec2 P0 = vP.xy * 1000.0, dx = dFdx(P0), dy = dFdy(P0); vec3 blick = vP - cameraLokal_, v = normalize(blick); float ent = length(blick);
    /* Gr\xF6\xDFe eines Bildpunkts auf der Wand, dazu die Unsch\xE4rfe des Objektivs */
    float unsch = uLinse.y * abs(1.0 / max(ent, .02) - 1.0 / uLinse.x) * ent * 1000.0, lx = max(length(vec2(dx.x, dy.x)), 1e-4), ly = max(length(vec2(dx.y, dy.y)), 1e-4), px = max(lx, ly), streck = sqrt(1.0 + unsch * unsch / (px * px)); dx *= streck; dy *= streck; lx = sqrt(lx * lx + unsch * unsch); ly = sqrt(ly * ly + unsch * unsch); px = max(lx, ly); float pk = sqrt(lx * ly);
    /* Welche Platte? */
    float d_ = (vP.x - uKante.x) * uKante.y, artF = d_ > 0.0 ? uArt.x : uArt.y; float nr = floor(P0.x / 1000.0 + .5), rh = floor(P0.y / 2750.0); vec2 Q = vec2(P0.x - (nr - .5) * 1000.0, P0.y - rh * 2750.0); float saat = nr * 3.0 + rh * 17.0 + 60.0;      /* Q: Ort in der Platte, 0 bis 1000, 0 bis 2750 */
    int art = int(artF + .5); bool vier = art == 5; if (vier) { float n = floor((vP.x - uVier.x) / uVier.y); art = int(mod(n + 40.0, 4.0) + .5); saat = n * 3.0 + rh * 17.0 + 60.0; nr = n; Q.x = P0.x - (uVier.x + n * uVier.y) * 1000.0; }
    vec3 L = uSo; float senk = max(-v.z, .02); vec2 zieh = v.xy / senk;      /* so weit wandert der Blick je mm Tiefe */
    vec3 farbe = uFarbe; float kornStark = 1.0, wolke = 1.0, sonneF = 0.0, hofF = 0.0, himF = 0.0, bodF = 0.0, seite = 0.0; vec2 kn; vec4 sand = vec4(0.0); float dunkel = 1.0; vec3 mitteN = vec3(0.0, 0.0, 1.0); float kontakt = 1.0, zurueck = 1.0, glF = 0.0, tiefL = 1.0 - smoothstep(.10, .42, L.z), ripp = vP.x;      /* ripp: Mitte der Rippe, damit die Lichtstreifen auf ganzen Rippen enden */
    vec3 hofFarbe = uHof > .001 ? hof(vP.xy, seite) : vec3(0.0); vec3 LH = normalize(vec3(seite * 2.6, .12, .34));

    /* ==================== Das Logo in der Welle ====================
       In den drei Buchstaben laufen dieselben Rillen waagerecht statt senkrecht, der Rand ist eine feine gefr\xE4ste Kerbe. Gerechnet wird mit getauschten Achsen (Ort, Blick, Licht), darum kostet es nichts extra */
    bool logoW = art == 6, imB = false, quer = false; float kerbe = 0.0, klein = 0.0, umfeld = 0.0, abst = 1e3; vec2 rand_ = vec2(0.0), PW = P0, dxW = dx, dyW = dy; vec3 LW_ = L; vec2 zW = zieh;
    if (logoW) { art = 0; saat = 60.0; vec2 lu = (vP.xy - uLo.xy) / uLo.z, luv = vec2(lu.x + .5, lu.y * 1.41 + .5), l1 = dFdx(luv) * ${uo(.75/1.12)}, l2 = dFdy(luv) * ${uo(.75/1.12)};
      if (abs(lu.x) < .53 && abs(luv.y - .5) < .54) { float tw = float(textureSize(uLogo, 0).x), mm = uLo.z * 1000.0, je = mm * 1.12 / tw, stufe = clamp(log2(max(pk, .01) * .8 / je), 0.0, 4.0); vec2 q = luv * ${uo(1/1.12)} + ${uo(.06/1.12)}, e = vec2(max(1.5, exp2(stufe)) / tw, 0.0), ey = vec2(0.0, e.x * 1.41);
        #define AB(p) ((textureLod(uLogo, p, stufe).b - .5) * 72.0 * je)
        abst = AB(q); if (abs(abst) < 9.0 + pk * 2.0) { rand_ = vec2(AB(q + e.xy) - AB(q - e.xy), AB(q + ey) - AB(q - ey)); rand_ /= max(length(rand_), .001); }
        if (luv.y > .155) { imB = abst > 0.0; float kb = ${i?"7.0":"6.0"}; kerbe = (1.0 - smoothstep(kb * .5, kb * .5 + max(pk, .8), abs(abst))) * min(1.0, kb / pk) * uLo.w; } else { klein = textureGrad(uLogo, q, l1, l2).g * uLo.w; umfeld = max(.62 * smoothstep(-26.0, -2.0, abst), smoothstep(-7.0, 3.0, AB(q - vec2(sign(-L.x) * 13.0 / (mm * 1.12), 0.0)))) * (1.0 - klein) * uLo.w; } } }
    /* Die Buchstaben tauchen mit der sinkenden Sonne auf (uLo.w): Solange das l\xE4uft, wird in ihnen beides gerechnet, senkrecht und waagerecht, und weich \xFCberblendet */
    int gaenge = imB && uLo.w > .001 && uLo.w < .999 ? 2 : 1; vec3 fa_ = vec3(0.0); vec4 li_ = vec4(0.0); float du_ = 1.0;
    for (int gang = 0; gang < gaenge; gang++) { quer = imB && uLo.w > .001 && (gaenge == 1 || gang == 1); farbe = uFarbe; dunkel = 1.0;
    if (quer) { P0 = vec2(P0.y - (uLo.y + (.19137 - .5) / 1.41 * uLo.z) * 1000.0, P0.x); dx = dx.yx; dy = dy.yx; float q = lx; lx = ly; ly = q; L = L.yxz; zieh = zieh.yx; }

    if (art == 0) {      /* ==================== imi-wave V1 ==================== */
      vec4 k1 = lx > 4.2 ? vec4(.5) : textureGrad(uKorn, P0 / 33.0, dx / 33.0, dy / 33.0); kn = (k1.xy - .5) * .60 + (vec2(h11(saat + 7.0), h11(saat + 8.0)) - .5) * .045;
      float ruhY = 1.0 - smoothstep(1.2, 3.6, ly), wackel = ruhY <= 0.0 ? 0.0 : ruhY * (n2(vec2(P0.y / 11.0, floor((P0.x + 20.0) / RAP) * 5.0)) - .5) * .30 + (1.0 - smoothstep(.7, 2.4, ly)) * (n1(P0.y / 2.3 + floor((P0.x + 20.0) / RAP) * 9.0) - .5) * .16;
      /* Gemittelt wird genau \xFCber anderthalb Bildpunkte: So bleibt jeder Grat eine scharfe Kante. F\xE4llt eine Rippe unter rund 4,5 Bildpunkte, z\xE4hlt immer mehr das gerechnete Mittel \xFCber eine ganze Rippe (kein Streifenmuster in der Ferne) */
      float w = lx * 1.5, X = P0.x + wackel, ganz = smoothstep(9.0, 13.0, lx); int n = w < 1.2 ? 2 : ${i?"5":"w < 4.6 || ganz > 0.0 ? 5 : 6"};
      vec3 LG = normalize(vec3(L.x, L.y, L.z + .30)); float sg = L.x > 0.0 ? 1.0 : -1.0, tanL = max(L.z, .0) / max(abs(L.x), .001), hochS = smoothstep(.34, .60, L.z), flanke = clamp(L.x / .07, -1.0, 1.0), sh = seite > 0.0 ? 1.0 : -1.0;
      vec4 sum = vec4(0.0), sum2 = vec4(0.0); vec3 rest = vec3(0.0), rest2 = vec3(0.0);
      for (int j = 0; j < ${i?10:13}; j++) { bool zwei = j >= ${i?5:7}; if (zwei ? ganz <= 0.0 : (j >= n || ganz >= 1.0)) { if (zwei) break; continue; }
        float q_ = (float(j) + .5) / float(n) - .5, ge = zwei ? 1.0 : 1.0 - 1.7 * abs(q_), u0 = zwei ? (float(j - ${i?5:7}) + .5) * ${i?"8.0":"6.6667"} - 20.0 : mod(X + q_ * w, RAP) - 20.0;      /* Grate bei \xB120: Der Sto\xDF zweier Platten liegt auf einem Grat (Platte beginnt bei 500 mm = 12,5 Rapporte) */
        float A = 1.0 + zieh.x * zieh.x, B = zieh.x * u0 + 34.641, C = u0 * u0 - 400.0, t = (-B + sqrt(max(B * B - A * C, 0.0))) / A, u = clamp(u0 + zieh.x * t, -20.0, 20.0);
        float wz = sqrt(1600.0 - u * u), z = 40.64 - wz, gr = smoothstep(19.15, 19.95, abs(u)); vec3 N = normalize(vec3(-u / wz * (1.0 - gr) - kn.x, -kn.y, 1.0));
        /* Schatten des Grats auf der Sonnenseite */
        float tanG = (6.0 + .10 * wackel - z) / max(20.0 - u * sg, .05), weichS = zwei ? .10 : .045 + .30 * w / float(n) / 40.0, s = smoothstep(-weichS, weichS, tanL - tanG);
        /* Um eine tiefe Sonne herum ist auch der Himmel hell (Dunst): Ihr Schein reicht weicher und tiefer in die Mulde als die Sonne selbst. So steht im Schatten ein runder Verlauf statt einer schwarzen Fl\xE4che */
        float dunst = smoothstep(-.46, .16, tanL - tanG) * max(dot(N, LG), 0.0);
        /* Hohe Sonne: kein langer Schatten mehr. Jede Rippe l\xE4uft ruhig von hell nach dunkel, und am Grat steht die messerscharfe Kante (ihr Foto wave-V1 frontal) */
        float dk = .5 + .5 * flanke * u / 20.0; s *= 1.0 - hochS * mix(.46 * (1.0 - u * u / 400.0), .46 * dk * dk + .20 * smoothstep(.80, 1.0, dk), abs(flanke));
        float hf = .60 + .40 * N.z + .09 * N.y + mix(-.075, .34, tiefL) * N.x * sg - 1.25 * (6.0 - z) / 40.0, ho = 0.0;
        if (uHof > .001) { float tH = (6.0 - z) / max(20.0 - u * sh, .05); ho = max(dot(N, LH), 0.0) * smoothstep(-.12, .12, LH.z / max(abs(LH.x), .02) - tH); }
        vec4 a = ge * vec4(max(dot(N, L), 0.0) * s, dunst, hf, 1.0); vec3 b = ge * vec3(.5 + .5 * N.z - .35 * N.y, ho, gr); if (zwei) { sum2 += a; rest2 += b; } else { sum += a; rest += b; } }
      sum /= max(sum.w, .001); rest /= ganz >= 1.0 ? 1.0 : (n == 2 ? 1.15 : n == 5 ? 2.96 : 3.45); if (ganz > 0.0) { sum2 /= sum2.w; rest2 /= ${i?"5.0":"6.0"}; sum = mix(sum, sum2, ganz); rest = mix(rest, rest2, ganz); }
      sonneF = sum.x; glF = sum.y; himF = sum.z; bodF = rest.x; hofF = rest.y; farbe *= 1.0 + (.10 + .14 * hochS) * rest.z * min(1.0, 1.5 / max(w, .4)) * (1.0 - ganz);
      /* Poren: sammeln sich in einem Streifen neben dem Grat, auf einer Flanke, von Rippe zu Rippe verschieden. Aus der Ferne nur ein ruhiger Mittelwert je Rippe, keine Flecken */
      float rp = floor(X / RAP), uM = mod(X, RAP) - 20.0, voll = h11(rp * 1.7 + 3.0), nahP = 1.0 - smoothstep(.45, 1.5, pk), fernP = smoothstep(.55, 1.5, pk);
      if (fernP < 1.0) { float streif = exp(-pow(max(uM + 17.0, 0.0) / 6.5, 2.0)) * (.10 + .55 * voll) + .24 + .10 * voll, dichte = clamp(streif * (.30 + 1.45 * nest_(P0.y, rp)), 0.0, .95);
        vec4 a = pore(vec2(X, P0.y), 2.1, dichte * .80, .20, .55, 3.0, pk) + pore(vec2(X, P0.y) + 77.0, 1.35, dichte * .78, .11, .25, 9.0, pk) + pore(vec2(X, P0.y) + 131.0, 1.9, dichte * .42, .15, .42, 15.0, pk) + .6 * pore(vec2(X, P0.y) + 31.0, 4.3, .05 + .30 * dichte, .4, .95, 21.0, pk) * vec4(.55, .55, .10, 0.0);
        a *= nahP; float lichtP = dot(a.xy, L.xy); dunkel *= 1.0 - .80 * clamp(a.z, 0.0, 1.0); sonneF *= clamp(1.0 - lichtP * 1.0, .10, 1.5); sonneF *= 1.0 + .16 * a.w * clamp(dot(a.xy, vec2(1.0)), -1.0, 1.0); dunkel *= 1.0 - .16 * dichte * (1.0 - nahP) * (1.0 - fernP); }
      dunkel *= 1.0 - .16 * (.24 + .10 * voll) * fernP; kornStark = mix(4.6, .45, smoothstep(.8, 2.6, lx)) * mix(.62, 1.0, smoothstep(.12, .45, lx)); wolke = .55;      /* ganz nah sind die Poren ruhiger: sonst wirken sie wie aufgedruckte Punkte */ ripp = mix(floor((P0.x + 20.0) / RAP) * RAP * .001, vP.x, ganz); }

    else if (art == 4) {      /* ==================== ruhige Platte mit dem Logo als Relief ==================== */
      vec4 k1 = textureGrad(uKorn, P0 / 33.0, dx / 33.0, dy / 33.0); kn = (k1.xy - .5) * .50; vec3 N = vec3(-kn, 1.0); float schatten = 1.0;
      vec2 lu = (vP.xy - uLo.xy) / uLo.z, luv = vec2(lu.x + .5, lu.y * 1.41 + .5); vec2 g1 = dFdx(luv), g2 = dFdy(luv);
      if (uLo.w > .001 && abs(lu.x) < .62 && abs(lu.y) < .5) { float mm = uLo.z * 1000.0, e = max(2.2, pk * .8), tief = 5.0 * uLo.w; vec2 ex = vec2(e / mm, 0.0), ey = vec2(0.0, e / mm * 1.41);
        float stufe = clamp(log2(max(pk, .01) * 1.1 / (mm * 1.12 / float(textureSize(uLogo, 0).x))), 0.0, 4.0);
        #define HL(q) (tief * smoothstep(.37, .63, textureLod(uLogo, (q) * ${uo(1/1.12)} + ${uo(.06/1.12)}, stufe).b))
        float h0 = HL(luv), hx = HL(luv + ex) - HL(luv - ex), hy = HL(luv + ey) - HL(luv - ey); N += vec3(-vec2(hx, hy) / (2.0 * e), 0.0);
        float tl = max(L.z, .02) / max(length(L.xy), .02); vec2 ri = normalize(L.xy + 1e-5) / mm * vec2(1.0, 1.41); float r = 2.0; for (int j = 0; j < ${i?9:14}; j++) { float ho = HL(luv + ri * r) - h0 - r * tl; schatten = min(schatten, 1.0 - clamp(ho / (.25 + .05 * r), 0.0, 1.0)); r *= ${i?"1.42":"1.26"}; if (r * tl > tief) break; } }
      N = normalize(N); sonneF = max(dot(N, L), 0.0) * schatten; himF = 1.0 + .30 * dot(N, vec3(-.25 * sign(L.x), .30, 0.0)); bodF = 1.0 - .35 * N.y; hofF = max(dot(N, LH), 0.0);
      float nahP = 1.0 - smoothstep(.45, 1.5, pk); if (nahP > 0.0) { vec4 a = pore(P0, 2.6, .07, .15, .42, 5.0, pk) * nahP; dunkel *= 1.0 - .6 * a.z; } farbe *= 1.03; }

    else {      /* ==================== H\xF6henfelder: paper, groove, moon ==================== */
      vec2 T = art == 1 ? vec2(1000.0, 2750.0) : art == 2 ? vec2(500.0, 1000.0) : vec2(1000.0, 1375.0), ver = vec2(h11(saat), h11(saat + 5.0)); if (art == 2) ver.x = 0.0; vec2 sp = vec2(1.0, h11(saat + 9.0) > .5 && art != 3 ? -1.0 : 1.0); if (art == 1 && h11(saat + 2.0) > .5) sp.x = -1.0;
      vec2 uv = (Q * sp) / T + ver, gx = dx * sp / T, gy = dy * sp / T; float hoch = art == 1 ? 5.2 : art == 2 ? 5.9 : 6.0;
      float vorl = mod(nr + rh * 2.0 + 60.0, 3.0);      /* drei Vorlagen, nebeneinander und \xFCbereinander nie dieselbe */
      #define HOL(q) (art == 1 ? (vorl < .5 ? textureGrad(uPaper, q, gx, gy) : vorl < 1.5 ? textureGrad(uPaper2, q, gx, gy) : textureGrad(uPaper3, q, gx, gy)) : art == 2 ? textureGrad(uGroove, q, gx, gy) : textureGrad(uMoon, q, gx, gy))
      /* f\xFCr den Schattenstrahl reicht die einfach gefilterte Stufe: spart mehr als die H\xE4lfte der Rechenzeit, sieht gleich aus */
      float lodS = max(log2(max(px, .01) * float(textureSize(uPaper, 0).x) / T.x) - .25, 0.0);
      #define HOS(q) (art == 1 ? (vorl < .5 ? textureLod(uPaper, q, lodS) : vorl < 1.5 ? textureLod(uPaper2, q, lodS) : textureLod(uPaper3, q, lodS)) : art == 2 ? textureLod(uGroove, q, lodS) : textureLod(uMoon, q, lodS)).b
      vec4 r0 = HOL(uv); vec2 zu = zieh * sp / T; zu *= min(1.0, 4.0 / max(length(zieh), .01)); uv += zu * clamp(hoch - r0.b, 0.0, hoch) * .85; r0 = HOL(uv); uv += zu * (HOL(uv).b - r0.b) * -.5;
      float ko = art == 1 ? 46.0 : art == 2 ? 62.0 : 52.0; vec4 k1 = textureGrad(uKorn, P0 / ko, dx / ko, dy / ko); kn = (k1.xy - .5) * (art == 1 ? .42 : art == 2 ? .46 : .52);
      /* imi-groove und imi-moon sind grob gek\xF6rnt (Korn von 1 bis 3 mm): dasselbe Korn noch einmal gr\xF6\xDFer. Im Nutgrund von imi-groove fehlt es, der ist glatt */
      float steg = art == 2 ? .35 + .65 * smoothstep(.9, 3.6, r0.b) : 1.0; if (art != 1) { float gk = art == 2 ? 72.0 : 150.0; vec4 kg = textureGrad(uKorn, P0.yx / gk + .21, dx.yx / gk, dy.yx / gk), kh = textureGrad(uKorn, P0 / 380.0 + .63, dx / 380.0, dy / 380.0); kn = kn * mix(art == 2 ? .60 : .30, art == 2 ? 3.3 : 1.0, steg) + ((kg.yx - .5) * (art == 2 ? 1.7 : .50) + (kh.xy - .5) * (art == 2 ? .0 : .45)) * steg;
        if (art == 2) dunkel *= 1.0 - .85 * steg * max(.5 - mix(k1.b, kg.b, .55), 0.0); }      /* zwischen den K\xF6rnern liegt es dunkel */
      /* imi-paper: \xFCberall feines, sandiges Korn wie auf ihren Fotos. Drei Gr\xF6\xDFen \xFCbereinander, damit aus jeder Entfernung eine davon sichtbar ist; die feineren mitteln sich von selbst weg. Steht die Sonne tief, reicht weniger Neigung */
      if (art == 1) { vec2 pa = vec2(P0.x * .8 - P0.y * .6, P0.x * .6 + P0.y * .8), ax = vec2(dx.x * .8 - dx.y * .6, dx.x * .6 + dx.y * .8), ay = vec2(dy.x * .8 - dy.y * .6, dy.x * .6 + dy.y * .8);
        sand = textureGrad(uKorn, pa / 171.0, ax / 171.0, ay / 171.0); vec4 kg = textureGrad(uKorn, P0.yx / 520.0 + .21, dx.yx / 520.0, dy.yx / 520.0); vec2 sa = sand.xy - .5, sg_ = kg.yx - .5; sand = (sand - .5) * .6 + (kg - .5) * .35; float st = mix(.55, 1.0, smoothstep(.05, .55, L.z)); kn = (kn + vec2(sa.x * .8 + sa.y * .6, sa.y * .8 - sa.x * .6) * .22 + sg_ * .10) * st; }
      float da = art == 1 ? mix(1.0, 2.2, smoothstep(.10, .75, L.z)) : art == 3 ? mix(1.0, 1.5, smoothstep(.25, .75, L.z)) : 1.0;      /* tiefe Sonne: die Falten bleiben Papier und werden kein Fels */
      vec3 N = normalize(vec3(-r0.rg * sp * da - kn, 1.0)); mitteN = N;
      /* Schatten: ein Strahl vom Punkt zur Sonne durch das H\xF6henfeld */
      float tl = max(L.z, .012) / max(length(L.xy), .02), s = 1.0, r = max(1.1, px * .9); vec2 ri = normalize(L.xy + 1e-5) * sp / T; float weit = (hoch - r0.b) / tl; for (int j = 0; j < ${i?9:15}; j++) { if (r > weit) break; float ho = (HOS(uv + ri * r) - r0.b) * da - r * tl; s = min(s, 1.0 - clamp(ho / (.10 + .045 * r), 0.0, 1.0)); r *= ${i?"1.55":"1.30"}; }
      if (art == 2) s = mix(s, 1.0, .70);      /* Sandkalk streut das Licht: Der Schatten in der Rille ist nie schwarz */
      sonneF = max(dot(N, L), 0.0) * s; himF = r0.a * (.55 + .45 * N.z + .30 * dot(N, vec3(-.25 * sign(L.x), .30, 0.0))) / .92; bodF = r0.a * (1.0 - .35 * N.y); hofF = max(dot(N, LH), 0.0) * r0.a;
      if (art == 1) { farbe *= vec3(.840, .848, .858) * (1.0 + sand.b * .12 + sand.a * .16); himF *= 1.0 + sand.b * .20; }      /* k\xFChles, helles Grau wie auf ihren Fotos: Mittags bleibt das Korn stehen, statt im Wei\xDF zu verschwinden */ if (art == 2) {      /* heller Sandkalk. In der Rille wird das Licht w\xE4rmer und weicher, wie auf ihrem Foto. Erst wo eine Rille nur noch wenige Bildpunkte misst, z\xE4hlt ihr gerechneter Anteil */
        float an = smoothstep(1.7, 4.2, lx), w = max(lx, .4), x = Q.x + zieh.x * -1.6, anteil = mix((rille_(x + w) - rille_(x - w)) / (2.0 * w), .2856, smoothstep(9.0, 16.0, lx)), tiefe_ = mix(1.0 - smoothstep(.5, 3.4, r0.b), min(anteil * 1.15, 1.0) * .80, an); farbe *= vec3(1.02, .830, .622) * mix(vec3(1.0), vec3(.972, .935, .862), tiefe_);
        sonneF = mix(sonneF, max(L.z + .02, 0.0) * (1.0 - .45 * anteil * (1.0 - smoothstep(.2, .7, L.z))), an); himF = mix(mix(max(himF, .90), himF, steg), max(himF, .96), an); zurueck = 3.4; }
      if (art == 3) farbe *= vec3(.90, .812, .700) * (.90 + .20 * r0.a);
      kornStark = art == 1 ? 4.3 : art == 2 ? 1.1 : 1.5; wolke = art == 1 ? .7 : art == 2 ? .6 : 1.1; dunkel *= mix(1.0, r0.a, art == 3 ? .30 : art == 2 ? .20 * steg : .35); }

    if (gaenge == 2) { if (gang == 0) { fa_ = farbe; li_ = vec4(sonneF, glF, himF, bodF); du_ = dunkel; } else { float m = uLo.w; farbe = mix(fa_, farbe, m); vec4 q = mix(li_, vec4(sonneF, glF, himF, bodF), m); sonneF = q.x; glF = q.y; himF = q.z; bodF = q.w; dunkel = mix(du_, dunkel, m); } } }
    if (logoW && imB) { sonneF *= 1.0 + .26 * uLo.w * tiefL; glF *= 1.0 + .26 * uLo.w; }      /* Die waagerechten Rillen liegen genau in der Richtung der tiefen Sonne: Sie fangen das letzte Licht ein */
    if (logoW) { P0 = PW; dx = dxW; dy = dyW; L = LW_; zieh = zW; lx = length(vec2(dx.x, dy.x)); ly = length(vec2(dx.y, dy.y)); ripp = quer ? vP.x : ripp;
      if (kerbe > 0.0) { vec3 N = normalize(vec3(rand_ * (abst > 0.0 ? -1.0 : 1.0) * 1.1, 1.0)); sonneF = mix(sonneF, max(dot(N, L), 0.0) * .9, kerbe); glF *= 1.0 - .7 * kerbe; himF *= 1.0 - .42 * kerbe; bodF *= 1.0 - .3 * kerbe; }      /* die Kerbe: eine Flanke f\xE4ngt das Licht, die andere liegt im Schatten */
      { float ru = .42 * uLo.w * smoothstep(-.02, -.50, vP.y - uLo.y + uLo.z * .5 / 1.41); if (ru > 0.0) { sonneF = mix(sonneF, max(uLoF.z - glF * tiefL * .5, 0.0), ru); himF = mix(himF, .92, ru); } }      /* unter dem Logo laufen die Rillen flacher aus: Dort steht der Satz, und er braucht keinen Schein mehr */
      if (klein > 0.0) { float b = 1.0 - smoothstep(1.0, 4.0 + pk * .5, abst); vec3 N = normalize(vec3(-rand_ * b * .8 - kn * .4, 1.0)); sonneF = mix(sonneF, max(dot(N, L), 0.0) * .7 + .40 * tiefL, klein); glF = mix(glF, max(L.z, 0.0), klein); himF = mix(himF, 1.0, klein); bodF = mix(bodF, 1.0, klein); }      /* die kleine Zeile: glatte Buchstaben auf der H\xF6he der Grate */
      if (umfeld > 0.0) { sonneF *= 1.0 - .86 * umfeld; glF *= 1.0 - .8 * umfeld; himF *= 1.0 - .22 * umfeld; } }      /* sie stehen ein St\xFCck vor den Rillen und werfen einen weichen Schatten dahinter: So bleibt die Zeile lesbar */

    /* ---- Ungleichm\xE4\xDFig wie gewachsen: feine Sprenkel, Wolken, jede Platte eine Spur anders ---- */
    vec4 k2 = textureGrad(uKorn, P0.yx / 353.0, dx.yx / 353.0, dy.yx / 353.0), k3 = textureGrad(uKorn, P0 / 2310.0, dx / 2310.0, dy / 2310.0), k0 = textureGrad(uKorn, P0.yx / 83.0 + .37, dx.yx / 83.0, dy.yx / 83.0);
    farbe *= 1.0 + kornStark * (k0.a - .5) * .16 + wolke * ((k2.a - .5) * .15 + (k3.a - .5) * .07) + (n2(vP.xy * 1.7 + 9.0) - .5) * .030; if (art != 4 && !logoW) farbe *= 1.0 + (h11(saat) - .5) * .042;      /* jede Platte ist eine eigene: eine Spur heller oder dunkler, aber nie ein anderer Farbton */
    /* ---- Fuge: haarfein, und unten der Schattenspalt zum Boden ---- */
    float fb = art == 1 ? 2.4 : 1.8, fu = abs(mod(P0.x + 500.0 + 500.0, 1000.0) - 500.0), fh = abs(mod(P0.y + 1375.0, 2750.0) - 1375.0); if (P0.y < 1300.0) fh = 1e3; if (vier) { float b = uVier.y * 1000.0; fu = abs(mod(P0.x - uVier.x * 1000.0 + b * .5, b) - b * .5); fb = 3.0; } float fuge = max((1.0 - smoothstep(fb * .5, fb * .5 + lx * .7, fu)) * min(1.0, fb / max(lx, .01)), (1.0 - smoothstep(fb * .5, fb * .5 + ly * .7, fh)) * min(1.0, fb / max(ly, .01))); if (art == 4 || logoW) fuge = 0.0;
    float spalt = (1.0 - smoothstep(9.0, 14.0 + 1.3 * ly, P0.y)) * (uDeckAb > -5.0 ? 0.0 : 1.0); dunkel *= 1.0 - .82 * fuge; kontakt = 1.0 - .50 * exp(-P0.y / 95.0) - .22 * exp(-P0.y / 420.0);

    /* ---- Licht ---- */
    float fe = fenster(vP); if (vP.y < .95) { fe *= bank(vP); kontakt *= bankNah(vP); } vec3 kan = vec3(0.0); if (uKante.z > .001) { float k = d_ / .10; kan = vec3(1.0, .90, .74) * uKante.z * exp(-k * k);
      /* Der rote Faden: Die Lichtkante ist das Licht der sieben B\xE4nder. An ihrem Rand liegen die sieben Farben fein nebeneinander, wie hinter einer Glaskante */
      vec3 sp = vec3(0.0); for (int i = 0; i < 7; i++) { float q = (d_ * uKante.y - (float(i) - 3.0) * .05) / .032; sp += uSpek[i] * exp(-q * q); } kan += sp * uKante.z * uKante.w; }
    /* Die Tafel der Referenz steht 3,5 cm vor der Wand: Sie wirft einen schmalen Schatten von der Sonne weg, rundum liegt die Wand eine Spur dunkler, und ihr Bild scheint weich auf die Platten daneben */
    vec3 schirmE = vec3(0.0); if (uSchirmF.w != 0.0) { float sS = smoothstep(-.012, .012, d_ * uSchirmF.w); if (sS > 0.0) { vec2 a = vP.xy - uSchirm.xy, q = abs(a + uSo.xy / max(uSo.z, .07) * .035) - uSchirm.zw, q2 = abs(a) - uSchirm.zw; float dS = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0), dA = length(max(q2, 0.0));
        fe *= 1.0 - sS * (1.0 - smoothstep(-.003, .012, dS)); kontakt *= 1.0 - .28 * sS * exp(-dA / .045); schirmE = uSchirmF.rgb * sS * exp(-dA / .30) / (1.0 + dA * 3.0); } }
    float sonneG = sonneF + glF * tiefL * .50; vec3 E = uSoF * fe * sonneG + kan * (.25 + sonneF) + schirmE * (.55 + .45 * himF); if (uBaAn > .001) E += baender(vec2(ripp, vP.y)) * sonneG; if (uHof > .001) E += hofFarbe * hofF * 2.0;
    float fern = clamp(L.z, 0.0, 1.0); vec3 rueck = farbe * uSoF * fe * (.030 + .17 * fern) * zurueck * vec3(1.02, 1.0, .965);      /* Licht, das in der Mulde hin und her geht: macht die Schatten eine Spur warm */
    vec3 R = uHiF * himF * kontakt * (.62 + .38 * smoothstep(5.6, .6, vP.y)) + uBoF * bodF * kontakt * mix(1.35, .75, smoothstep(0.0, 2.6, vP.y)) + rueck * himF;
    vec3 c = farbe * dunkel * (E + R);
    /* matter Lack: nur flach gesehen heller, breit und k\xFChl */
    float flach = pow(1.0 - clamp(senk, 0.0, 1.0), 4.0); vec3 HV = normalize(L - v); float gl = pow(max(dot(mitteN, HV), 0.0), 9.0) * .045 * (1.0 + 7.0 * flach); c += (uHiF * vec3(.92, 1.0, 1.10) * .34 * flach * himF + uSoF * fe * gl * min(sonneF * 3.0, 1.0)) * dunkel;
    if (spalt > 0.0) c = mix(c, (uHiF * .118 + uSoF * .013 + uBoF * .22) * mix(1.0, .66, smoothstep(0.0, 11.0, P0.y)), spalt);      /* im Spalt liegt noch eine Spur Licht vom Boden, er ist nie ein schwarzer Strich */
    c *= uHell;

    /* ---- Logo in seinen echten Farben, genau wie das Original ---- */
    if ((art == 4 || logoW) && (uLoF.x > .001 || uLoF.y > .001)) { vec2 luv = vec2((vP.x - uLo.x) / uLo.z + .5, (vP.y - uLo.y) / uLo.z * 1.41 + .5); vec3 m = vec3(0.0);
      /* Kante: vier Proben je Bildpunkt aus der feinen Vorlage. So ist jeder Bogen glatt, und die Ecken bleiben scharf wie im Original */
      vec2 lp = luv * ${uo(1/1.12)} + ${uo(.06/1.12)}, l1 = dFdx(lp), l2 = dFdy(lp); float da = 0.0; if (luv.x > -.05 && luv.x < 1.05 && luv.y > -.05 && luv.y < 1.05) {
        #define LV(a, b) textureGrad(uLogo, lp + l1 * (a) + l2 * (b), l1 * .5, l2 * .5).rgb
        m = .25 * (LV(-.125, -.375) + LV(.375, -.125) + LV(.125, .375) + LV(-.375, .125)); da = clamp(max(m.r, m.g), 0.0, 1.0); } vec3 frei = m.r > m.g ? uRot : uGrau;
      /* Das Licht l\xE4uft von links \xFCber das Relief, hinter ihm steht die Farbe */
      float front = mix(-1.05, 2.05, uLoF.x), vor = front - luv.x, lauf = smoothstep(-.05, .05, vor), grund = max(smoothstep(-.10, .42, vor), smoothstep(.80, .98, uLoF.x)); float schein = exp(-vor * vor / .020) * smoothstep(0.0, .08, uLoF.x) * (1.0 - smoothstep(.92, 1.0, uLoF.x)); c *= 1.0 + .75 * schein;
      float mi = quer ? uLoF.w : klein > .5 ? max(L.z, .05) : uLoF.z, rel = clamp((sonneF + glF * tiefL * .5) / max(mi, .05), .35, 1.60) * (1.0 - .35 * kerbe);
      /* Die Wand wird hell, die Welle bleibt als weiches Relief stehen. Das Logo hat seine Farbe aus der Datei, die Rillen bleiben darin zu ahnen */
      vec3 gr = uWeiss * (.94 + (k0.a - .5) * .030 + (k2.a - .5) * .024) * mix(1.0, rel, .40); frei *= (1.0 + (k0.a - .5) * .06 + (k2.a - .5) * .04) * mix(1.0, rel, quer ? .30 : .12) * (quer ? .92 : .935);
      c = mix(c, gr * (1.0 + .10 * schein), grund); c = mix(c, frei * (1.0 + .5 * schein), da * lauf); }
    if (vP.y < uDeckAb - .003) discard; if (uDeckAb > -5.0 && vP.y < uDeckAb + .055) {      /* Unterkante der Platte: eine 5 cm hohe Fase, die sich nach unten wegdreht. Sie bekommt kein Fensterlicht mehr, daf\xFCr den Schein der B\xE4nder, die darunter austreten */
      float q = 1.0 - (vP.y - uDeckAb) / .055, f = smoothstep(.0, .10, q); vec3 g = vec3(0.0); for (int i = 0; i < 7; i++) { float d = (vP.x - ((float(i) + .5) / 7.0 - .5) * 2.4) / .343; g += uBaF[i] * (exp(-d * d * 1.5) + .12 / (1.0 + d * d * .5)); }
      c = mix(c, c * (.42 - .22 * q) + g * uSchein * (.05 + .30 * q * q), f); }
    float deck = uDeck;
    c = clamp(c, 0.0, 8.0); gl_FragColor = vec4(c, deck);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,kS=i=>`
  precision highp float; precision highp sampler2D;
  ${pm}
  uniform sampler2D uKorn; uniform float uDeck, uHell, uAbend; uniform vec2 uLinse; uniform vec3 uFarbe; varying vec3 vP;
  void main() {
    vec2 P = vP.xz * 1000.0, dx = dFdx(P), dy = dFdy(P); vec3 blick = vP - cameraLokal_, v = normalize(blick); float ent = length(blick);
    float unsch = uLinse.y * abs(1.0 / max(ent, .02) - 1.0 / uLinse.x) * ent * 1000.0, px = max(length(dx), length(dy)), st = sqrt(1.0 + unsch * unsch / (px * px)); dx *= st; dy *= st;
    vec4 k0 = textureGrad(uKorn, P / 96.0, dx / 96.0, dy / 96.0), k1 = textureGrad(uKorn, P / 610.0, dx / 610.0, dy / 610.0), k2 = textureGrad(uKorn, P.yx / 3900.0, dx.yx / 3900.0, dy.yx / 3900.0);
    float wolke = n2(vP.xz * vec2(1.1, .8) + 3.0) * .5 + n2(vP.xz * 2.9 + 8.0) * .3 + n2(vP.xz * 7.3) * .2; vec3 farbe = vec3(.500, .489, .482) * (.86 + .28 * wolke) * (1.0 + (k0.a - .5) * .22 + (k1.a - .5) * .22 + (k2.a - .5) * .16);
    vec2 gx = dFdx(vP.xz), gy = dFdy(vP.xz); float fx = abs(mod(vP.x + 2.9, 3.0) - 1.5), fz = abs(vP.z - 2.4), wx = length(vec2(gx.x, gy.x)), wz = length(vec2(gx.y, gy.y)); float fuge = max((1.0 - smoothstep(.0016, .0016 + wx, fx)) * min(1.0, .0032 / wx), (1.0 - smoothstep(.0016, .0016 + wz, fz)) * min(1.0, .0032 / wz)); farbe *= 1.0 - .7 * fuge;
    WF = 2.6 - 1.1 * uAbend; float fe = fenster(vP); fe = 1.0 - (1.0 - fe) * mix(mix(.80, .40, smoothstep(.05, 1.1, vP.z)), mix(1.0, .74, smoothstep(.15, 1.5, vP.z)), uAbend); WF = 1.0; fe *= bank(vP); vec3 soB = mix(uSoF, vec3(dot(uSoF, vec3(.3, .6, .1))), .30 * uAbend);      /* abends: Lichtstreifen golden, dazwischen k\xFChl; vorn unter der Schrift ruhiger */ float ao = (1.0 - .45 * exp(-vP.z / .10) - .18 * exp(-vP.z / .6)) * (1.0 - .60 * exp(-vP.z / .022)) * bankNah(vP);
    vec3 E = soB * fe * (max(uSo.y, 0.0) * 1.15 + uAbend * .185) + uHiF * ao * (.55 + .30 * smoothstep(0.0, 4.0, vP.z)) * (1.0 - .12 * uAbend) + farbe * mix(uSoF, uHiF, uAbend) * .10 * ao; vec3 c = farbe * E;
    /* ge\xF6lter Estrich: Die Wand steht weich gespiegelt darin */
    vec3 r = vec3(v.x, -v.y, v.z) + vec3((k0.xy - .5) * .05, 0.0).xzy; float F = .028 + .50 * pow(1.0 - clamp(-v.y, 0.0, 1.0), 4.2); if (r.z < -.01) { float t = -vP.z / r.z; vec3 w = vP + r * t; w.z = 0.0; float hoehe = w.y; WF = 5.0 + 3.0 * t; float s = fenster(w); WF = 1.0; vec3 b = vec3(0.0); if (uBaAn > .001) { for (int i = 0; i < 3; i++) b += baender(w.xy + vec2(.10 * (1.0 + t), .16 * t) * (float(i) - 1.0)); b /= 3.0; }
      vec3 wand = vec3(.52) * (uSoF * s * (.10 + .80 * uSo.z) + uHiF * .8 + uBoF * .5 + b * .3) * smoothstep(0.0, .03 + .05 * t, hoehe); c += wand * F * (.75 + .5 * wolke) * ao; }
    /* nachts: farbiger Schein vom Fu\xDF der B\xE4nder */
    if (uHof > .001) { vec3 b = vec3(0.0); for (int i = 0; i < 7; i++) { float d = length(vec2((vP.x - uBa[i].x) * .9, vP.z + .02)), an = 1.0 - smoothstep(0.0, 1.4, uBa[i].w); b += uBaF[i] * an * .16 / (.10 + d * d * 2.4); } c += b * uHof * farbe * 1.4 * (.6 + .4 * ao); }
    c = clamp(c * uHell * (1.0 - smoothstep(4.6, 7.4, vP.z)), 0.0, 8.0); gl_FragColor = vec4(c, uDeck);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,US=`
  precision highp float; precision highp sampler2D;
  ${pm}
  uniform sampler2D uKorn; uniform float uHell, uWeg; varying vec3 vP, vN;
  void main() {
    if (vP.x < uWeg) discard;
    vec3 N0 = normalize(vN), N = N0, q = vec3(vP.x - uBank.x, vP.y, vP.z - uBank.y); bool steht = q.y < .369;      /* Wangen: Maserung senkrecht */
    /* Kanten 4 mm gerundet: Dort dreht sich die Fl\xE4che weich zur Nachbarfl\xE4che, so entsteht die feine Lichtkante */
    vec3 mi = steht ? vec3(sign(q.x) * .46, .185, 0.0) : vec3(0.0, .395, 0.0), hb = steht ? vec3(.025, .185, .150) : vec3(.60, .025, .185), pq = q - mi, ra = 1.0 - smoothstep(vec3(0.0), vec3(.0055 + .7 * length(fwidth(vP))), hb - abs(pq)); if (steht) ra.y = 0.0; N = normalize(N0 + sign(pq) * ra * (1.0 - abs(N0)) * .95);
    vec2 m = steht ? vec2(q.y, abs(N0.x) > .5 ? q.z : q.x + q.z) : vec2(q.x, abs(N0.y) > .5 ? q.z : q.y); m += sign(q.x) * (steht ? 3.0 : 0.0);
    float jahr = n2(vec2(m.x * 1.3, m.y * 34.0 + 2.2 * n2(m * vec2(1.6, 5.0)))) * .6 + n2(vec2(m.x * 5.0, m.y * 150.0)) * .4, korn = texture2D(uKorn, m * vec2(1.6, 14.0)).a;
    vec3 farbe = mix(vec3(.215, .148, .092), vec3(.365, .268, .178), jahr) * (.90 + .24 * (korn - .5)); if (!steht && abs(N0.x) > .5) {      /* Stirnseite: Hirnholz mit Jahresringen */
      vec2 h = vec2(q.z + .035, (q.y - .395) + .115); float rr = length(h) + (n2(h * 46.0) - .5) * .004, ring = fract(rr * 150.0), nn = n2(vec2(floor(rr * 150.0) * 3.1, 2.0)); farbe = mix(vec3(.285, .200, .128), vec3(.165, .108, .064), smoothstep(.45, .95, ring) * (.55 + .45 * nn)) * (.90 + .22 * (n2(q.zy * 900.0) - .5)); }
    vec3 p = vP + N * .004; float s = max(dot(N, uSo), 0.0), fe = fenster(p) * bank(p), innen = N0.y < -.5 ? .25 : 1.0; if (steht) innen = mix(.55, 1.0, smoothstep(.37, .05, q.y)) * (abs(N0.x) > .5 && N0.x * q.x < 0.0 ? .60 : 1.0);
    vec3 E = uSoF * fe * s * 1.05 + uHiF * innen * (.62 + .30 * N.y + .16 * N.z) + (uBoF * 1.4 + uSoF * .035) * innen * (.6 - .4 * N.y); vec3 c = farbe * E;
    vec3 v = normalize(vP - cameraPosition_), h = normalize(uSo - v); c += uSoF * fe * pow(max(dot(N, h), 0.0), 24.0) * .035 * step(.001, s);
    c *= 1.0 - .25 * (1.0 - smoothstep(0.0, .003, abs(q.y - .37)));
    gl_FragColor = vec4(clamp(c * uHell, 0.0, 8.0), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`.replace("cameraPosition_","uKam").replace("uniform sampler2D uKorn;","uniform vec3 uKam; uniform sampler2D uKorn;");function Kv(i){let n=20260320,r=()=>(n=n*48271%2147483647)/2147483647,s=()=>{let d=new Float32Array(262144);for(let k=0;k<d.length;k++)d[k]=r()+r()-1;return d},a=(d,k)=>{let z=[],I=0,q=Math.ceil(k*2.5);for(let $=-q;$<=q;$++){let P=Math.exp(-$*$/(2*k*k));z.push(P),I+=P}let X=new Float32Array(512*512),N=new Float32Array(512*512);for(let $=0;$<512;$++)for(let P=0;P<512;P++){let A=0;for(let V=-q;V<=q;V++)A+=d[$*512+(P+V&511)]*z[V+q];X[$*512+P]=A/I}for(let $=0;$<512;$++)for(let P=0;P<512;P++){let A=0;for(let V=-q;V<=q;V++)A+=X[($+V&511)*512+P]*z[V+q];N[$*512+P]=A/I}return N},o=d=>{let k=0;for(let z of d)k+=z*z;return k=Math.sqrt(k/d.length),d.map(z=>z/k)},c=o(a(s(),1)),p=o(a(s(),2.3)),f=o(a(s(),6)),v=new Float32Array(512*512);for(let d=0;d<v.length;d++)v[d]=c[d]*.85+p[d]*.8+f[d]*.55;let y=o(a(s(),.75)),b=o(a(s(),1.9)),w=new Uint8Array(512*512*4),R=d=>Math.max(0,Math.min(255,Math.round(d)));for(let d=0;d<512;d++)for(let k=0;k<512;k++){let z=d*512+k;w[z*4]=R(127.5+(v[d*512+(k+1&511)]-v[d*512+(k-1&511)])*52),w[z*4+1]=R(127.5+(v[(d+1&511)*512+k]-v[(d-1&511)*512+k])*52),w[z*4+2]=R(127.5+v[z]*30);let I=y[z]*.8+b[z]*.6;w[z*4+3]=R(127.5+(I<0?I*46:I*28))}let x=new us(w,512,512,zi);return x.wrapS=x.wrapT=xa,x.minFilter=xr,x.magFilter=vi,x.generateMipmaps=!0,x.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),x.needsUpdate=!0,x}function Yv({renderer:i,eltern:e,LEICHT:t,bilder:n,hoehe:r=8.25,breite:s=26,tiefe:a=7.4,order:o=40}){let c=A=>({value:A}),p=(A,V,me)=>new oe(A,V,me),f=(A,V,me,ne)=>new qn(A,V,me,ne),v={uSo:c(p(.9,.2,.3)),uSoF:c(p(1,1,1)),uHiF:c(p(.2,.2,.2)),uBoF:c(p(.05,.05,.05)),uFe:c(f(1.4,.05,0,.05)),uFe2:c(p(4.2,7.2,0)),uZug:c(1),uBaF:c(Array.from({length:7},()=>p(0,0,0))),uBa:c(Array.from({length:7},()=>f(0,.1,.02,-1))),uBaAn:c(0),uHof:c(0),uLinse:c(new tt(5,0)),uHell:c(1),uBank:c(f(-1.9,.3,.6,0)),uKorn:c(n.korn),uKam:c(p(0,0,1))},y={...v,uPaper:c(n.paper),uPaper2:c(n.paper2||n.paper),uPaper3:c(n.paper3||n.paper),uGroove:c(n.groove),uMoon:c(n.moon),uLogo:c(n.logo),uKante:c(f(-99,1,0,0)),uSpek:c(Array.from({length:7},()=>p(1,1,1))),uArt:c(new tt(0,0)),uVier:c(new tt(-2,1)),uLo:c(f(0,2.3,1.5,0)),uLoF:c(f(0,0,0,0)),uRot:c(dm("#c00d0d")),uGrau:c(dm("#4a4a49")),uWeiss:c(dm("#f5f4f2")),uDeck:c(1),uDeckAb:c(-9),uSchein:c(0),uFarbe:c(p(.565,.565,.56)),uSchirm:c(f(0,1.1,.8,.55)),uSchirmF:c(f(0,0,0,0))},b={...v,uAbend:c(0),uHell:c(1),uDeck:c(1),uFarbe:y.uFarbe},w=(A,V,me)=>new dn({name:A,uniforms:V,transparent:!0,depthWrite:!0,depthTest:!0,blending:lo,blendEquation:Hs,blendSrc:Sa,blendDst:Ts,blendSrcAlpha:Sa,blendDstAlpha:Ts,vertexShader:"varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:me.replace(/cameraLokal_/g,"uKam").replace("varying vec3 vP;","uniform vec3 uKam; varying vec3 vP;")}),R=new Mi(s,r);R.translate(0,r/2,0);let x=new Pn(R,w("Wand",y,zS(t)));x.name="Wand",x.renderOrder=o,x.frustumCulled=!1,e.add(x);let d=new Mi(s,a);d.rotateX(-Math.PI/2),d.translate(0,0,a/2);let k=new Pn(d,w("Boden",b,kS(t)));k.name="Boden",k.renderOrder=o+1,k.frustumCulled=!1,e.add(k);let z={...v,uWeg:c(-99)},I=new dn({name:"Bank",transparent:!0,uniforms:z,vertexShader:"varying vec3 vP, vN; void main() { vP = position; vP.x = position.x + uBank.x; vP.z = position.z + uBank.y; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0); }".replace("varying","uniform vec4 uBank; varying"),fragmentShader:US}),q=[[0,.395,0,1.2,.05,.37],[-.46,.185,0,.05,.37,.3],[.46,.185,0,.05,.37,.3]].map(([A,V,me,ne,_e,O])=>{let he=new io(ne,_e,O);return he.translate(A,V,me),he}),X=new Pr;X.name="Bank",X.visible=!1,q.forEach(A=>{let V=new Pn(A,I);V.frustumCulled=!1,V.renderOrder=o+2,X.add(V)}),e.add(X),X.weg=z.uWeg;let N={uBaF:v.uBaF,uBreit:c(2.4),uAn:c(0)},$=new Mi(s,.06);$.rotateX(Math.PI/2),$.translate(0,0,-.03);let P=new Pn($,new dn({name:"Unterkante",side:Si,uniforms:N,vertexShader:"varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uBaF[7]; uniform float uBreit, uAn; varying vec3 vP;
    void main() { vec3 c = vec3(0.0); for (int i = 0; i < 7; i++) { float d = (vP.x - ((float(i) + .5) / 7.0 - .5) * uBreit) / (uBreit / 7.0); c += uBaF[i] * (exp(-d * d * 1.6) + .16 / (1.0 + d * d * .6)); } c = vec3(.012) + c * .30 * uAn * (.35 + .65 * smoothstep(0.0, -.06, vP.z)); gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));return P.name="Unterkante",P.frustumCulled=!1,P.renderOrder=o+3,P.visible=!1,e.add(P),{wand:x,boden:k,u:y,uB:b,licht:v,bank:X,unterkante:P}}var BS=`
  precision highp float; varying vec2 vUv; uniform vec2 uT; uniform float uSaat;
  vec3 z3(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
  /* uSaat verschiebt den Zufall: So entstehen aus derselben Rechnung verschiedene Vorlagen */
  vec2 um(vec2 i, vec2 n) { return mod(mod(i, n) + n, n); }
  float g2(vec2 p, vec2 n, float s) { vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    #define G(o) dot(normalize(z3(um(i + o, n) + s + uSaat).xy - .5 + 1e-4), f - o)
    return mix(mix(G(vec2(0., 0.)), G(vec2(1., 0.)), u.x), mix(G(vec2(0., 1.)), G(vec2(1., 1.)), u.x), u.y) * 1.5; }
  /* weiches Minimum des Abstands zum Quadrat, dazu der Abstand zum n\xE4chsten Knick */
  vec2 zelle(vec2 q, vec2 n, float s, float k) { vec2 i = floor(q), f = fract(q); float su = 0.0, a = 9.0, b = 9.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec3 z = z3(um(i + o, n) + s + uSaat); vec2 r = o + .08 + .84 * z.xy - f; float d = dot(r, r) + (z.z - .5) * .22; su += exp(-k * d); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return vec2(-log(max(su, 1e-20)) / k, b - a); }
`,NS=`
    /* ebene Fl\xE4chen, die an Knicken zusammensto\xDFen; k0, k1 = weichster und h\xE4rtester Knick */
    float falten(vec2 p, vec2 T, float c, float s, float k0, float k1) { vec2 n = floor(T / c + .5), q = p / T * n, m = floor(T / (c * 1.8) + .5); float kn = clamp(.5 + 1.1 * g2(p / T * m, m, s + 30.0), 0.0, 1.0); vec2 a = zelle(q, n, s, mix(k0, k1, kn)), b = zelle(q + .37, n, s + 11.0, mix(k1, k0, kn)); return a.x - b.x; }
    float weichDach(float h, float o) { return o * .5 * (1.0 + tanh((h - o * .5) / (o * .5))); }`,OS={paper:NS+`
    /* Falte mit runder Kuppe: nach der einen Seite steiler, nach der anderen weich auslaufend */
    float kniff(float f, float steil, float sanft) { const float R = 6.0; float d = sqrt(f * f + R * R) - R; return exp(-d / mix(steil, sanft, smoothstep(-R, R, f))); }
    /* Abstand (mm) zum n\xE4chsten Knick eines Zellmusters mit Zellen von c mm */
    float knick(vec2 p, vec2 T, float c, float s) { vec2 n = floor(T / c + .5), m = T / n, q = p / m, i = floor(q), f = fract(q); vec2 mr = vec2(0.0), mg = vec2(0.0); float md = 1e9;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), r = (o + .06 + .88 * z3(um(i + o, n) + s + uSaat).xy - f) * m; float d = dot(r, r); if (d < md) { md = d; mr = r; mg = o; } }
      float e = 1e9; for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { vec2 o = mg + vec2(float(x), float(y)), r = (o + .06 + .88 * z3(um(i + o, n) + s + uSaat).xy - f) * m; if (dot(mr - r, mr - r) > .01) e = min(e, dot(.5 * (mr + r), normalize(r - mr))); }
      return max(e, 0.0); }
    /* Falte: am Knick am h\xF6chsten (oder tiefsten), nach beiden Seiten l\xE4uft sie weich aus. rund = wie scharf der Knick ist (mm) */
    float falte(vec2 p, vec2 T, float c, float s, float lang, float rund) { float d = knick(p, T, c, s); return exp(-(sqrt(d * d + rund * rund) - rund) / lang); }
    /* Geknicktes Blatt: lauter ebene Fl\xE4chen, die an geraden Knicken zusammensto\xDFen; die Knicke treffen sich in Punkten.
       Am Punkt sind sie scharf, auf dem Weg zum n\xE4chsten werden manche weich. e0 = weich, e1 = scharf */
    float blatt(vec2 q, vec2 n, float s, float e0, float e1) { vec2 i = floor(q), f = fract(q); float d[9]; float a = 9.0, b = 9.0, c = 9.0; int j = 0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec3 z = z3(um(i + o, n) + s + uSaat); vec2 r = o + .06 + .88 * z.xy - f; float e = dot(r, r) + (z.z - .5) * .20; d[j] = e; j++; if (e < a) { c = b; b = a; a = e; } else if (e < b) { c = b; b = e; } else if (e < c) c = e; }
      float k = mix(e1, e0, smoothstep(.02, .55, c - a)), su = 0.0; for (int l = 0; l < 9; l++) su += exp(-k * (d[l] - a)); return a - log(max(su, 1e-20)) / k; }
    float knicke(vec2 p, vec2 T, float c, float s, float e0, float e1) { vec2 n = floor(T / c + .5), q = p / T * n; return blatt(q, n, s, e0, e1) - blatt(q + .37, n, s + 11.0, e0, e1); }
    /* Lange Grate: gerade St\xFCcke zwischen zwei Knickpunkten, nie ein geschlossener Ring. Jeder f\xE4llt nach einer Seite steil ab und l\xE4uft nach der anderen weich aus; zu den Enden hin verliert er sich. anteil = wie viele St\xFCcke es gibt */
    float grat(vec2 p, vec2 T, float c, float s, float steil, float sanft, float anteil, float rund) { vec2 n = floor(T / c + .5), m = T / n, q = p / m, i = floor(q), f = fract(q), mr = vec2(0.0), mg = vec2(0.0); float md = 1e9, za = 0.0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec3 z = z3(um(i + o, n) + s + uSaat); vec2 r = (o + .06 + .88 * z.xy - f) * m; float d = dot(r, r); if (d < md) { md = d; mr = r; mg = o; za = z.z; } }
      float la = sqrt(md), e1 = 1e9, e2 = 1e9, h = 0.0; vec2 ia = um(i + mg, n);
      for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { if ((x == 0 && y == 0) || x * x + y * y > 7) continue; vec2 o = mg + vec2(float(x), float(y)); float e = length((o + .06 + .88 * z3(um(i + o, n) + s + uSaat).xy - f) * m) - la; if (e < e1) { e2 = e1; e1 = e; } else if (e < e2) e2 = e; }
      for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { if ((x == 0 && y == 0) || x * x + y * y > 7) continue; vec2 o = mg + vec2(float(x), float(y)), ib = um(i + o, n); vec3 w = z3(ia + ib + s + 40.0 + uSaat); if (w.x > anteil) continue; vec3 z = z3(ib + s + uSaat); vec2 r = (o + .06 + .88 * z.xy - f) * m; float e = length(r) - la, rest = e <= e1 + 1e-4 ? e2 : e1, d = max(dot(.5 * (mr + r), normalize(r - mr)), 0.0);
        h += (.45 + .55 * w.y) * smoothstep(0.0, .24 * c, rest) * exp(-(sqrt(d * d + rund * rund) - rund) / (za > z.z ? steil : sanft)); }
      return h; }
    float hoehe(vec2 p, vec2 T) {
      vec2 n0_ = floor(T / 250.0 + .5), n1_ = floor(T / 115.0 + .5), n2_ = floor(T / 42.0 + .5), g0 = p / T * n0_, g1 = p / T * n1_, g2_ = p / T * n2_;
      /* v = wie krumm die Knicke laufen: fast gerade, nur ein wenig Bogen */
      vec2 v = vec2(g2(g0, n0_, 1.0), g2(g0, n0_, 2.0)) * 5.0 + vec2(g2(g1, n1_, 3.0), g2(g1, n1_, 4.0)) * 2.2 + vec2(g2(g2_, n2_, 5.0), g2(g2_, n2_, 6.0)) * .8, q = p + v;
      float a = clamp(.5 + 1.6 * g2(g1 + .3, n1_, 9.0), 0.0, 1.0), b = clamp(.35 + 1.9 * g2(g0 + .7, n0_, 19.0), 0.0, 1.0), h = 0.0;
      /* Ma\xDF nach ihrem Muster (imi-paper \u201Evintage\u201C): Fl\xE4chen von 5 bis 11 cm, die Schicht ist nur wenige Millimeter stark. Also flach: breite, weiche Fl\xE4chen, die kaum gegeneinander kippen */
      vec2 qs = vec2(q.x + q.y * T.x / T.y, q.y / 1.3), Ts = vec2(T.x, T.y / 1.3);      /* die Fl\xE4chen sind etwas l\xE4nger als breit und laufen leicht schr\xE4g, wie auf ihrem Muster */
      h += PA_A * knicke(qs, Ts, 82.0, 20.0, PA_E0, PA_E1) + PA_B * (.25 + .75 * a) * knicke(qs + v.yx * .4, Ts, 45.0, 41.0, 18.0, 80.0) + PA_C * b * knicke(q - v.yx * .3, T, 24.0, 67.0, 12.0, 50.0);
      /* dazu wenige feine, scharfe Kniffe: eine Seite f\xE4llt steil ab, die andere l\xE4uft lang aus. Sie treffen sich in Punkten, wie gekniffen */
      h += PA_G * (.30 + .70 * a) * grat(q, T, 120.0, 83.0, PA_ST, 24.0, .55, 1.3) + PA_H * grat(p - v * .5, T, 66.0, 97.0, 2.2, 13.0, .60, 1.0);
      h += .30 * g2(g0, n0_, 13.0);
      return weichDach(2.6 + h, 5.2); }`,groove:`
    /* imi-groove nach ihrem Datenblatt (Schnitt): Stege unten 18,2 mm breit, Nutgrund 6,0 mm, Steg 4,5 bis 5 mm hoch. Der Nutgrund ist glatt, die Stege tragen eine grobe K\xF6rnung, ihre Kanten sind br\xF6ckelig.
       Hier 42 Rapporte auf eine Platte von einem Meter (23,8 statt 24,2 mm): So liegt jeder Plattensto\xDF mitten in einer Nut */
    float hoehe(vec2 p, vec2 T) {
      const float RAP = 23.8095;
      vec2 a = floor(T / 2.7 + .5), b = floor(T / 1.7 + .5), f = floor(T / 1.2 + .5), c = floor(T / 30.0 + .5), d = floor(T / 110.0 + .5); float w = g2(p / T * vec2(42.0, d.y), vec2(42.0, d.y), 2.0) * .30, x = abs(mod(p.x + w + RAP * .5, RAP) - RAP * .5);      /* x: Abstand von der Mitte der Nut */
      float rau = g2(p / T * a, a, 5.0) * GR_A + g2(p / T * b, b, 6.0) * GR_B + g2(p / T * f + .5, f, 7.0) * GR_F, bro = g2(p / T * b, b, 8.0) * .8 + g2(p / T * a, a, 9.0) * .9 + g2(p / T * f, f, 10.0) * .4;
      float fl = smoothstep(GR_U + bro * .45, GR_O + bro * 1.5, x), kante = 1.0 - smoothstep(0.0, 2.4, x - 4.5 - bro * .6);      /* fl: 0 = Nutgrund, 1 = oben auf dem Steg \xB7 kante: an der Kante ist Korn ausgebrochen */
      float oben = 4.75 + rau - .55 * kante * (.35 + abs(bro)) + .22 * g2(p / T * c, c, 11.0), grund = GR_K * rau + .10 * g2(p / T * a, a, 15.0) + .06 * g2(p / T * c, c, 16.0) + .10 + GR_K * .5;      /* auch im Nutgrund liegt Korn: auf ihren Fotos ist die Rille weich und k\xF6rnig, keine glatte Bahn */
      return max(mix(grund, oben, fl), 0.0); }`,moon:`
    float weichDach(float h, float o) { return o * .5 * (1.0 + tanh((h - o * .5) / (o * .5))); }
    /* Bruchfl\xE4che wie gespaltener Stein: Schollen, jede eine leicht gekippte ebene Fl\xE4che. Wo zwei aneinandersto\xDFen, steht eine kleine Stufe; mal scharf wie abgeplatzt (k1), mal weich verlaufen (k0) */
    float schollen(vec2 p, vec2 T, vec2 c, float s, float kipp, float k0, float k1) { vec2 n = floor(T / c + .5), q = p / T * n, i = floor(q), f = fract(q), m = max(floor(n / 3.0 + .5), vec2(1.0));
      float k = mix(k0, k1, clamp(.5 + 1.5 * g2(p / T * m, m, s + 5.0), 0.0, 1.0)), dm = 9.0; float d[9]; float e[9]; int j = 0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec3 z = z3(um(i + o, n) + s + uSaat), z2 = z3(um(i + o, n) + s + 23.0 + uSaat); vec2 r = f - o - .08 - .84 * z.xy; float dd = dot(r, r); d[j] = dd; e[j] = z.z - .5 + dot(r, z2.xy - .5) * kipp; dm = min(dm, dd); j++; }
      float su = 0.0, ge = 0.0; for (int l = 0; l < 9; l++) { float w = exp(-k * (d[l] - dm)); su += w * e[l]; ge += w; } return su / max(ge, 1e-6); }
    /* Ausbr\xFCche wie an gespaltenem Stein: lauter flache Mulden, die an scharfen Graten aneinandersto\xDFen */
    float scharten(vec2 p, vec2 T, vec2 c, float s, float kipp, float tief, float k) { vec2 n = floor(T / c + .5), q = p / T * n, i = floor(q), f = fract(q); float su = 0.0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec3 z = z3(um(i + o, n) + s + uSaat), z2 = z3(um(i + o, n) + s + 23.0 + uSaat); vec2 r = f - o - .08 - .84 * z.xy; su += exp(-k * (z.z * .7 + dot(r, z2.xy - .5) * kipp + tief * dot(r, r))); }
      return -log(max(su, 1e-20)) / k - .45; }
    float hoehe(vec2 p, vec2 T) {
      vec2 a = floor(T / 240.0 + .5), b = floor(T / 95.0 + .5), c = floor(T / 44.0 + .5), d = floor(T / 21.0 + .5), e = floor(T / 10.0 + .5), f = floor(T / 4.6 + .5);
      vec2 v = vec2(g2(p / T * b, b, 1.0), g2(p / T * b, b, 2.0)) * 12.0, w = vec2(g2(p / T * c, c, 3.0), g2(p / T * c, c, 4.0)) * 6.0, x = vec2(g2(p / T * e, e, 5.0), g2(p / T * e, e, 6.0)) * 2.4, y = vec2(g2(p / T * f, f, 15.0), g2(p / T * f, f, 16.0)) * .9, pw = p + v * .6 + w * .6;
      /* schr\xE4g geschert: Die Br\xFCche laufen bevorzugt diagonal, in beide Richtungen (wie auf ihrem Muster) */
      vec2 s1 = vec2(p.x + p.y * T.x / T.y, p.y), s2 = vec2(p.x - p.y * T.x / T.y, p.y);
      /* ruhige Buckel im Gro\xDFen. Darauf die Ausbr\xFCche in drei Gr\xF6\xDFen: stellenweise dicht (m), daneben bleibt die Fl\xE4che ruhiger */
      float m = smoothstep(-.30, .30, g2(p / T * b + .4, b, 80.0)), h = 1.0 * g2(p / T * a, a, 7.0) + MO_N * (.95 * g2(pw / T * b, b, 8.0) + .62 * g2((pw + x) / T * c, c, 9.0) + .30 * g2((p + w + x) / T * d, d, 10.0) + .22 * g2((p + x) / T * e, e, 11.0) + .12 * g2(p / T * f, f, 12.0));
      h += MO_A * scharten(s1 + v + w + x, T, vec2(64.0, 44.0), 30.0, .9, 1.1, 26.0) + MO_B * mix(1.0, .45 + .55 * m, MO_M) * scharten(s2 + w + x * 1.4 + y, T, vec2(27.0, 19.0), 44.0, 1.0, 1.2, 30.0)
        + MO_C * mix(1.0, .30 + .70 * m, MO_M) * scharten(s1 + x * 1.5 + y * 1.3, T, vec2(11.5, 8.0), 57.0, 1.0, 1.3, 30.0) + MO_D * mix(1.0, .25 + .75 * m, MO_M) * scharten(s2 + y * 1.5, T, vec2(5.6, 4.2), 64.0, 1.0, 1.3, 26.0);
      /* dazu einzelne Stufen, wo eine Scholle abgeplatzt ist */
      h += MO_S * schollen(s2 + v + w + x, T, vec2(46.0, 30.0), 91.0, .9, 6.0, 160.0);
      /* gro\xDFe Ausbr\xFCche (handbreit): Sie geben der Platte aus drei Metern Abstand ihr Gesicht. Ohne sie liest man aus der Ferne nur gleichm\xE4\xDFiges Korn (wie Putz) */
      h += MO_G * scharten(s2 * .97 + v * 1.6 + w, T, vec2(170.0, 118.0), 23.0, .85, 1.0, 20.0) + MO_H * schollen(s1 + v * 1.5 + w, T, vec2(125.0, 86.0), 37.0, .8, 5.0, 90.0);
      return weichDach(3.0 + h * .9, 6.0); }`},HS={PA_A:6.5,PA_B:3,PA_C:1,PA_E0:26,PA_E1:90,PA_G:1.3,PA_H:1,PA_ST:2.6,GR_A:.1,GR_B:.24,GR_F:.36,GR_U:.8,GR_O:7,GR_K:.6,MO_A:1.5,MO_B:2.6,MO_C:1.7,MO_D:.6,MO_N:.8,MO_S:.8,MO_G:.7,MO_H:1.6,MO_M:.6},VS=()=>Object.entries(HS).map(([i,e])=>`#define ${i} ${(+e).toFixed(4)}`).join(`
`)+`
`,GS={paper:[1e3,2750,1024,2816],groove:[500,1e3,1024,2048],moon:[1e3,1375,1536,2112]};function tc(i,e,t=1,n=0){let[r,s,a,o]=GS[e],c=Math.round(a*t),p=Math.round(o*t),f=new tt(r,s),v=new ba,y=new oo(-1,1,1,-1,0,1),b=new Pn(new Mi(2,2));b.frustumCulled=!1,v.add(b);let w={type:Di,format:zi,depthBuffer:!1,wrapS:xa,wrapT:xa,minFilter:xr,magFilter:vi,generateMipmaps:!0},R=new xi(c,p,w),x=new xi(c,p,{...w,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy())}),d="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",k=(N,$)=>new dn({vertexShader:d,fragmentShader:N,uniforms:$,depthTest:!1,depthWrite:!1,blending:jr,toneMapped:!1}),z=k(BS+VS()+OS[e]+"void main() { float h = hoehe(vUv * uT, uT); gl_FragColor = vec4(h, h, h, 1.0); }",{uT:{value:f},uSaat:{value:n}}),I=k(`precision highp float; varying vec2 vUv; uniform sampler2D uH; uniform vec2 uT, uP; uniform float uAo; float H(vec2 q) { return textureLod(uH, q, 0.0).r; } float HL(vec2 q, float l) { return textureLod(uH, q, l).r; }
    void main() { vec2 e = 1.0 / uP, mm = uT / uP; float h = H(vUv); vec2 s = vec2(H(vUv + vec2(e.x, 0.0)) - H(vUv - vec2(e.x, 0.0)), H(vUv + vec2(0.0, e.y)) - H(vUv - vec2(0.0, e.y))) / (2.0 * mm);
      float a = 1.0; for (int i = 0; i < 4; i++) { float l = 1.5 + float(i) * 1.1, r = exp2(l) * 1.1; vec2 o = e * r; float m = (HL(vUv + vec2(o.x, 0.0), l) + HL(vUv - vec2(o.x, 0.0), l) + HL(vUv + vec2(0.0, o.y), l) + HL(vUv - vec2(0.0, o.y), l)) * .25; a -= clamp((m - h) / (r * mm.x) * .9, -.05, .34); }
      gl_FragColor = vec4(s, h, clamp(a, uAo, 1.12)); }`,{uH:{value:R.texture},uT:{value:f},uP:{value:new tt(c,p)},uAo:{value:{paper:.7,groove:.5,moon:.42}[e]}}),q=i.getRenderTarget(),X=i.autoClear;return b.material=z,i.setRenderTarget(R),i.render(v,y),b.material=I,i.setRenderTarget(x),i.render(v,y),i.setRenderTarget(q),i.autoClear=X,R.dispose(),z.dispose(),I.dispose(),b.geometry.dispose(),x.texture}var wu=[177.62,125.97],$v=[-82.39,-67.62],WS=[["#c00d0d","M103.27,84.31H83.09V67.62h20.18Zm-20.18,7.4h20.18v77.77H83.09Z"],["#c00d0d","M211.92,93.66a22.29,22.29,0,0,1,8.87,6.84,22,22,0,0,1,4.33,9.78,68.29,68.29,0,0,1,.69,11.24l-.14,48H205.29V121a15.89,15.89,0,0,0-1.4-7.12q-2.65-5.31-9.77-5.31-8.25,0-11.38,6.84a21.5,21.5,0,0,0-1.61,8.73v45.31h-20V124.17q0-6.76-1.39-9.84-2.52-5.52-9.85-5.52-8.5,0-11.45,5.52-1.6,3.14-1.6,9.35v45.8H116.62V91.85H136v12.77q3.71-5.93,7-8.45,5.81-4.45,15-4.46,8.73,0,14.11,3.84a22.37,22.37,0,0,1,6.56,9.14,25.22,25.22,0,0,1,9.7-9.84A29.57,29.57,0,0,1,202,91.71,26.54,26.54,0,0,1,211.92,93.66Z"],["#c00d0d","M259,84.31H238.82V67.62H259Zm-20.17,7.4H259v77.77H238.82Z"],["#4a4a49","M85.22,188.82a2.83,2.83,0,0,0,.54,1.45,3.11,3.11,0,0,0,2.51.88,5.55,5.55,0,0,0,1.74-.23,1.65,1.65,0,0,0,1.26-1.64,1.21,1.21,0,0,0-.62-1.09,6.55,6.55,0,0,0-2-.66l-1.53-.34a9.58,9.58,0,0,1-3.11-1.08,3.47,3.47,0,0,1-1.43-3.06,4.08,4.08,0,0,1,1.4-3.16,6,6,0,0,1,4.11-1.26A6.33,6.33,0,0,1,92,179.81a4.24,4.24,0,0,1,1.67,3.45H90.83a2,2,0,0,0-1.14-1.82,4,4,0,0,0-1.76-.35,3.32,3.32,0,0,0-1.87.46,1.43,1.43,0,0,0-.7,1.28,1.22,1.22,0,0,0,.69,1.14,8.66,8.66,0,0,0,1.88.58l2.48.59a6.19,6.19,0,0,1,2.45,1,3.45,3.45,0,0,1,1.27,2.88,4.08,4.08,0,0,1-1.5,3.23,6.37,6.37,0,0,1-4.24,1.28,6.9,6.9,0,0,1-4.4-1.27,4.18,4.18,0,0,1-1.6-3.47Z"],["#4a4a49","M96.49,179h3v8.69a4.94,4.94,0,0,0,.34,2.13,2.88,2.88,0,0,0,4.66,0,4.91,4.91,0,0,0,.35-2.13V179h3v8.7a7.23,7.23,0,0,1-.7,3.51q-1.31,2.31-5,2.31t-5-2.31a7.34,7.34,0,0,1-.7-3.51Z"],["#4a4a49","M120.05,179.41a3.35,3.35,0,0,1,1.33,1,4.09,4.09,0,0,1,.71,1.19,3.83,3.83,0,0,1,.26,1.48,4.24,4.24,0,0,1-.51,2,2.78,2.78,0,0,1-1.68,1.37,2.67,2.67,0,0,1,1.39,1.12,4.71,4.71,0,0,1,.41,2.22v.95A7.27,7.27,0,0,0,122,192a1.21,1.21,0,0,0,.54.81v.35h-3.26c-.09-.31-.15-.56-.19-.76a6.91,6.91,0,0,1-.13-1.22l0-1.31a2.7,2.7,0,0,0-.46-1.81,2.41,2.41,0,0,0-1.69-.45h-2.89v5.55h-2.89V179h6.77A6,6,0,0,1,120.05,179.41Zm-6.11,2.09v3.8h3.19a3.45,3.45,0,0,0,1.42-.23,1.59,1.59,0,0,0,.84-1.59,1.78,1.78,0,0,0-.81-1.73,2.91,2.91,0,0,0-1.37-.25Z"],["#4a4a49","M125.48,179.06h10.09v2.49h-7.15v3.25h6.27v2.46h-6.27v5.93h-2.94Z"],["#4a4a49","M141.83,179h3.35l5,14.15H147l-.94-2.91h-5.21l-1,2.91h-3.09Zm-.19,8.81h3.62l-1.79-5.57Z"],["#4a4a49","M153.63,180.52a6.59,6.59,0,0,1,9.52.6,5,5,0,0,1,1,2.64h-3a4,4,0,0,0-.73-1.54,3.21,3.21,0,0,0-4.83.38,6.33,6.33,0,0,0-.91,3.68,5.59,5.59,0,0,0,1,3.57A3,3,0,0,0,158.1,191a2.78,2.78,0,0,0,2.32-1,4.59,4.59,0,0,0,.73-1.64h2.94a6.44,6.44,0,0,1-2,3.77,5.67,5.67,0,0,1-4,1.45,6,6,0,0,1-4.75-2,7.91,7.91,0,0,1-1.73-5.4A7.83,7.83,0,0,1,153.63,180.52Z"],["#4a4a49","M177.08,181.55h-7.33v3h6.72V187h-6.72v3.64h7.68v2.54H166.86V179h10.22Z"],["#4a4a49","M194.23,179.35a4.71,4.71,0,0,1,2.41,1.79,6.43,6.43,0,0,1,1,2.29,10.92,10.92,0,0,1,.27,2.34,9.34,9.34,0,0,1-1.14,4.78,5.1,5.1,0,0,1-4.74,2.64h-6.1V179H192A7.73,7.73,0,0,1,194.23,179.35Zm-5.42,2.15v9.23h2.73a2.93,2.93,0,0,0,2.92-2.06,7.27,7.27,0,0,0,.45-2.7,6.51,6.51,0,0,0-.68-3.31,2.86,2.86,0,0,0-2.69-1.16Z"],["#4a4a49","M210.74,181.55h-7.33v3h6.72V187h-6.72v3.64h7.68v2.54H200.52V179h10.22Z"],["#4a4a49","M216,188.82a2.83,2.83,0,0,0,.54,1.45,3.12,3.12,0,0,0,2.52.88,5.48,5.48,0,0,0,1.73-.23,1.65,1.65,0,0,0,1.27-1.64,1.23,1.23,0,0,0-.62-1.09,6.74,6.74,0,0,0-2-.66l-1.53-.34a9.41,9.41,0,0,1-3.1-1.08,3.45,3.45,0,0,1-1.43-3.06,4,4,0,0,1,1.4-3.16,6,6,0,0,1,4.11-1.26,6.3,6.3,0,0,1,3.86,1.18,4.22,4.22,0,0,1,1.68,3.45h-2.84a2.06,2.06,0,0,0-1.15-1.82,4,4,0,0,0-1.76-.35,3.34,3.34,0,0,0-1.87.46,1.45,1.45,0,0,0-.7,1.28,1.22,1.22,0,0,0,.69,1.14,8.86,8.86,0,0,0,1.88.58l2.49.59a6.2,6.2,0,0,1,2.44,1,3.42,3.42,0,0,1,1.27,2.88,4.08,4.08,0,0,1-1.5,3.23,6.35,6.35,0,0,1-4.24,1.28,6.85,6.85,0,0,1-4.39-1.27,4.16,4.16,0,0,1-1.6-3.47Z"],["#4a4a49","M229.94,193.19H227V179h2.93Z"],["#4a4a49","M242.52,183.46a2.79,2.79,0,0,0-1.64-2,4.08,4.08,0,0,0-1.63-.31,3.53,3.53,0,0,0-2.8,1.28,5.83,5.83,0,0,0-1.1,3.88,4.78,4.78,0,0,0,1.19,3.69,3.9,3.9,0,0,0,2.7,1.08,3.49,3.49,0,0,0,2.44-.85,3.63,3.63,0,0,0,1.17-2.24h-3.27V185.6h5.89v7.59h-1.95l-.3-1.76a6.52,6.52,0,0,1-1.54,1.41,5.4,5.4,0,0,1-2.88.72,6,6,0,0,1-4.61-1.95,7.46,7.46,0,0,1-1.87-5.35,7.86,7.86,0,0,1,1.89-5.51,7.28,7.28,0,0,1,9.34-.7,5.07,5.07,0,0,1,1.88,3.41Z"],["#4a4a49","M248.54,179h3.1l5.62,9.87V179H260v14.15h-3l-5.76-10v10h-2.76Z"]];function Jv(i,e=2048){let n=e/(wu[0]*1.12),r=Math.round(e*wu[1]/wu[0]/1),s=document.createElement("canvas");s.width=e,s.height=r;let a=s.getContext("2d",{willReadFrequently:!0}),o=X=>(a.setTransform(1,0,0,1,0,0),a.fillStyle="#000",a.fillRect(0,0,e,r),a.setTransform(n,0,0,n,.06*wu[0]*n,.06*wu[1]*n),a.translate($v[0],$v[1]),a.fillStyle="#fff",WS.forEach(N=>{(!X||N[0]===X)&&a.fill(new Path2D(N[1]))}),a.getImageData(0,0,e,r).data),c=o("#c00d0d").slice(),p=o("#4a4a49").slice(),f=e*r,v=new Uint8Array(f*4),y=e>>1,b=r>>1,w=1e9,R=X=>{let N=new Float32Array(y*b);for(let P=0;P<b;P++)for(let A=0;A<y;A++){let V=(P*2*e+A*2)*4,me=Math.max(c[V],p[V])>127;N[P*y+A]=me===X?0:w}let $=(P,A,V)=>{let me=new Int32Array(V),ne=new Float32Array(V+1),_e=new Float32Array(V);for(let he=0;he<V;he++)_e[he]=P(he);let O=0;me[0]=0,ne[0]=-w,ne[1]=w;for(let he=1;he<V;he++){let We;do{let xe=me[O];We=(_e[he]+he*he-(_e[xe]+xe*xe))/(2*he-2*xe)}while(We<=ne[O]&&--O>-1);O++,me[O]=he,ne[O]=We,ne[O+1]=w}O=0;for(let he=0;he<V;he++){for(;ne[O+1]<he;)O++;let We=he-me[O];A(he,We*We+_e[me[O]])}};for(let P=0;P<y;P++)$(A=>N[A*y+P],(A,V)=>{N[A*y+P]=V},b);for(let P=0;P<b;P++)$(A=>N[P*y+A],(A,V)=>{N[P*y+A]=V},y);return N},x=R(!0),d=R(!1),k=18,z=new Float32Array(y*b);for(let X=0;X<z.length;X++)z[X]=Math.max(-k,Math.min(k,Math.sqrt(d[X])-Math.sqrt(x[X])));for(let X=0;X<3;X++)for(let[N,$]of[[1,0],[0,1]]){let P=new Float32Array(y*b);for(let A=0;A<b;A++)for(let V=0;V<y;V++){let me=0;for(let ne=-2;ne<=2;ne++)me+=z[Math.min(b-1,Math.max(0,A+ne*$))*y+Math.min(y-1,Math.max(0,V+ne*N))];P[A*y+V]=me/5}z=P}let I=(X,N)=>z[Math.min(b-1,N)*y+Math.min(y-1,X)];for(let X=0;X<r;X++)for(let N=0;N<e;N++){let $=X*e+N,P=((r-1-X)*e+N)*4,A=N/2-.25,V=X/2-.25,me=Math.max(0,Math.floor(A)),ne=Math.max(0,Math.floor(V)),_e=Math.max(0,A-me),O=Math.max(0,V-ne),he=(I(me,ne)*(1-_e)+I(me+1,ne)*_e)*(1-O)+(I(me,ne+1)*(1-_e)+I(me+1,ne+1)*_e)*O;v[P]=c[$*4],v[P+1]=p[$*4],v[P+2]=Math.max(0,Math.min(255,Math.round(127.5+he/k*127.5))),v[P+3]=255}let q=new us(v,e,r,zi);return q.colorSpace=Cs,q.minFilter=xr,q.magFilter=vi,q.generateMipmaps=!0,q.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),q.needsUpdate=!0,q}var el=[[6.57,1,-.015,-.012,0,0,1,.2,.02],[7,.996,.054,.077,.059,.045,1,.35,0],[8,.937,.211,.278,.486,.08,1,.77,.42],[9,.815,.352,.46,.714,.101,1,.89,.67],[10,.637,.47,.611,.827,.115,1,.94,.8],[11,.416,.555,.72,.885,.124,1,.96,.86],[12,.166,.602,.781,.911,.13,1,.97,.89],[13,-.095,.608,.788,.914,.131,1,.97,.9],[14,-.349,.573,.742,.895,.127,1,.96,.88],[15,-.58,.498,.645,.847,.118,1,.94,.82],[16,-.771,.389,.504,.754,.106,1,.91,.71],[17,-.909,.254,.329,.571,.087,1,.82,.51],[18,-.986,.101,.132,.19,.058,1,.55,.11],[18.72,-1,-.015,-.017,0,0,1,.2,.02]],nc=(i,e,t)=>Math.min(t,Math.max(e,i)),Eu=(i,e)=>{let t=0;for(;t<el.length-2&&i>el[t+1][0];)t++;let n=el[t],r=el[t+1],s=nc((i-n[0])/(r[0]-n[0]),0,1);return n[e]+(r[e]-n[e])*s},qS=el[0][0],XS=el[el.length-1][0],Md=(i,e,t)=>(t=nc((t-i)/(e-i),0,1),t*t*(3-2*t)),Tu=(i,e,t)=>i.map((n,r)=>n+(e[r]-n)*t),ZS=[1,1,1],KS=[1,.8,.72],YS=[1,.665,.34],$S=[.99,.985,1.01],JS=[.9,.935,1.075],jS=[.9,.955,1.1];function mm(i){i=nc(i,qS,XS);let e=[Eu(i,1),Eu(i,2),Math.max(Eu(i,3),0)],t=Math.hypot(...e),n=e.map(R=>R/t),r=Eu(i,4),s=Eu(i,5),a=Md(11,15,i),o=1-Md(.06,.62,n[2]),c=Tu(ZS,Tu(KS,YS,a),Math.pow(o,.85)),p=Tu($S,Tu(JS,jS,a),Math.pow(o,.9)),f=c[0]*.3+c[1]*.6+c[2]*.1,v=n[0]/Math.max(n[2],.02),y=1-nc((n[2]-.08)/.24,0,1),b=2.12*Math.pow(nc(r/.914,0,1),.3)*(1-.47*Math.pow(nc((n[2]-.28)/.5,0,1),.8))*(1+.5*y*y)/Math.pow(f,.6)*(1+o*(.3*a-.1*(1-a))),w=.05+.235*Math.pow(s/.131,1.15)+.275*o*Md(6.62,7,i)*(1-Md(18.3,18.7,i));return{dir:n,sonne:c.map(R=>R*b),himmel:p.map(R=>R*w),boden:Tu(c,p,.75*o*a).map(R=>R*.16*Math.pow(r/.914,.5)),zug:.86*Math.asinh(v),hoehe:Math.asin(n[1])*180/Math.PI,tief:o,abend:a}}function jv(i,{bei:e,unten:t,breite:n,ende:r,order:s=61}){let a=i.LEICHT?.4:.25,o=Math.ceil((r-e)/a)+1,c=t+.8,p=r-.15,f=(y,b)=>{let w=Gi((b-c)/(p-c),0,1);return[((y+.5)/7-.5)*n*(1-w),Math.max(.012,n/14*(1-w)*(1+1.8*w)),Gv*(1-w)]},v=Xv(i,{ort:(y,b,w,R)=>{let x=f(y,b);R.set(x[0]+w*x[1],-b,x[2])},von:e,bis:e+(o-1)*a,reihen:o,quer:1,koerner:0,order:s,frei:0,leit:-1,tiefe:!1,gleich:[e-2,e-1,1e6,1000001]});return v.netz.name="Strom",v.netz.position.x=i.BAHN_X,v.wert.hinten.value=e-1,v.netz.visible=!1,v.netz.material.depthTest=!0,{netz:v.netz,setze(y,b,w=e){let R=b>.001&&y>0;v.netz.visible=R,R&&(v.wert.vorn.value=Math.min(w+y,r),v.wert.hell.value=b)}}}var tl=(i,e,t)=>Math.min(t,Math.max(e,i)),QS=i=>`${Math.floor(i)}:${String(Math.floor(i%1*60)).padStart(2,"0")}`;function Qv({start:i,arten:e,tausche:t,farben:n=[]}){let r=i,s=!1,a="",o=!1,c=document.querySelector("main.lw")||document.body,p=document.documentElement,f=document.createElement("div");f.className="imi-flaeche",f.setAttribute("aria-hidden","true");let v=document.createElement("div");v.className="imi-feld",v.setAttribute("role","group"),v.setAttribute("aria-label","Sonne und Oberfl\xE4che einstellen"),v.innerHTML=`<div class="imi-bogen"><svg viewBox="0 0 320 70" aria-hidden="true"><defs><linearGradient id="imi-sp" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="300" y2="0">${n.map((Xe,le)=>`<stop offset="${(le/Math.max(1,n.length-1)).toFixed(3)}" stop-color="${Xe}"/>`).join("")}</linearGradient></defs><path class="imi-grund" d="M20 58 Q160 -38 300 58"/><path class="imi-farbe" d="M20 58 Q160 -38 300 58"${n.length?' style="stroke:url(#imi-sp)"':""}/><circle cx="20" cy="58" r="3.4"/><circle cx="300" cy="58" r="3.4"/></svg><p class="imi-zeit" aria-hidden="true"></p><span class="imi-ende imi-abend" aria-hidden="true">Abend</span><span class="imi-ende imi-morgen" aria-hidden="true">Morgen</span><div class="imi-sonne" role="slider" tabindex="0" aria-label="Uhrzeit" aria-valuemin="7" aria-valuemax="${18.25}"><i></i></div></div>
    <div class="imi-platten" role="radiogroup" aria-label="Oberfl\xE4che">${e.map((Xe,le)=>`<button type="button" role="radio" aria-checked="${le===0}" data-i="${le}">${Xe}</button>`).join("")}</div>`,c.appendChild(f),c.appendChild(v);let y=v.querySelector(".imi-bogen"),b=v.querySelector(".imi-sonne"),w=v.querySelector(".imi-zeit"),R=[...v.querySelectorAll("button")],x=()=>{let Xe=tl((r-7)/11.25,0,1),le=1-Xe,Te=(1-le)*(1-le)*20+2*le*(1-le)*160+le*le*300,B=(1-le)*(1-le)*58+2*le*(1-le)*-38+le*le*58;b.style.left=(Te/320*100).toFixed(2)+"%",b.style.top=(B/70*100).toFixed(2)+"%";let wt=QS(r);wt!==a&&(a=wt,w.innerHTML=`<b>${wt}</b> Uhr`,b.setAttribute("aria-valuenow",r.toFixed(2)),b.setAttribute("aria-valuetext",wt+" Uhr"))},d=!1,k=!1,z=()=>{d||(d=!0,v.classList.add("benutzt"))},I=Xe=>{r=tl(Xe,7,18.25),z(),x()},q=matchMedia("(prefers-reduced-motion: reduce)"),X=0,N=0,$=-1,P=0,A=null,V=()=>{X=0,N=0};["pointerdown","pointermove","touchstart","touchmove","wheel","keydown","scroll"].forEach(Xe=>addEventListener(Xe,V,{passive:!0,capture:!0}));let me=Xe=>{let le=y.getBoundingClientRect();return 18.25-((Xe-le.left)/le.width*320-20)/280*(18.25-7)},ne=Xe=>tl(me(Xe),7,18.25),_e=80,O=null,he=Xe=>O.art==="flaeche"?O.t0-(Xe-O.x)/innerWidth*(o?9:11):me(Xe)-(O.art==="griff"?O.ab:0),We=()=>{let Xe=tl(1-(performance.now()-O.um0)/_e,0,1);return I(tl(he(O.jx),7,18.25)+O.rest*Xe*Xe),Xe>0},xe=()=>{O&&O.los&&We()&&requestAnimationFrame(xe)},nt=(Xe,le)=>{O.los=!0,O.jx=Xe.clientX;try{le.setPointerCapture(Xe.pointerId)}catch{}v.classList.add("zieht"),f.classList.add("zieht"),p.classList.add("imi-zieht"),z(),O.um0=performance.now(),O.rest=r-tl(he(Xe.clientX),7,18.25),xe()},Ke=()=>{O=null,v.classList.remove("zieht"),f.classList.remove("zieht"),p.classList.remove("imi-zieht")},Ye=(Xe,le)=>{Xe.addEventListener("pointerdown",Te=>{if(Te.button||O||le==="bogen"&&Te.target.closest(".imi-sonne"))return;let B=Te.pointerType==="mouse";O={id:Te.pointerId,art:le,x:Te.clientX,y:Te.clientY,um:Te.timeStamp,los:!1,t0:r,ab:me(Te.clientX)-r},B&&Te.preventDefault(),B&&le!=="flaeche"&&nt(Te,Xe)}),Xe.addEventListener("pointermove",Te=>{if(!(!O||O.id!==Te.pointerId||O.art!==le)){if(!O.los){let B=Math.abs(Te.clientX-O.x),wt=Math.abs(Te.clientY-O.y);if(le==="griff"?Math.max(B,wt)<4:B<4||B<=wt)return;nt(Te,Xe);return}O.jx=Te.clientX,We()}}),Xe.addEventListener("pointerup",Te=>{!O||O.id!==Te.pointerId||O.art!==le||(!O.los&&le==="bogen"&&Math.hypot(Te.clientX-O.x,Te.clientY-O.y)<9&&Te.timeStamp-O.um<600?I(ne(Te.clientX)):O.los&&(O.jx=Te.clientX,O.rest=0,We()),Ke())}),["pointercancel","lostpointercapture"].forEach(Te=>Xe.addEventListener(Te,B=>{O&&O.id===B.pointerId&&O.art===le&&(Te==="pointercancel"||B.target===Xe)&&Ke()}))};Ye(b,"griff"),Ye(y,"bogen"),Ye(f,"flaeche"),b.addEventListener("keydown",Xe=>{let le={ArrowLeft:.25,ArrowUp:.25,ArrowRight:-.25,ArrowDown:-.25,PageUp:1,PageDown:-1}[Xe.key];if(le)I(r+le);else if(Xe.key==="Home")I(7);else if(Xe.key==="End")I(18.25);else return;Xe.preventDefault(),Xe.stopPropagation()}),addEventListener("keydown",Xe=>{if(Xe.key!=="Tab"||Xe.shiftKey||!s)return;let le=document.activeElement;le&&le!==document.body&&le!==document.documentElement||(Xe.preventDefault(),b.focus({preventScroll:!0}))});let ln=!1,cn=()=>{let Xe=document.activeElement;ln&&Xe&&v.contains(Xe)&&Xe.blur()};addEventListener("pointerdown",()=>{ln=!0},!0),addEventListener("keydown",()=>{ln=!1},!0),v.addEventListener("focusin",()=>{ln&&setTimeout(cn,0)}),["pointerup","click"].forEach(Xe=>addEventListener(Xe,()=>setTimeout(cn,0),!0));let Ue=[...document.querySelectorAll(".imi-jeplatte span")],je=Xe=>(Xe<4&&Ue.forEach(le=>le.classList.toggle("da",le.dataset.p.split(" ").includes(String(Xe)))),R.forEach((le,Te)=>{le.setAttribute("aria-checked",Te===Xe),le.tabIndex=Te===(Xe<4?Xe:0)?0:-1})),gt=Xe=>{z(),k=!0,je(Xe),t(Xe)};R.forEach((Xe,le)=>{Xe.tabIndex=le?-1:0,Xe.addEventListener("click",()=>gt(le)),Xe.addEventListener("keydown",Te=>{let B={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[Te.key];if(!B)return;Te.preventDefault(),Te.stopPropagation();let wt=(le+B+R.length)%R.length;gt(wt),R[wt].focus({preventScroll:!0})})});let rt=[...document.querySelectorAll(".lw-zeile.imi-selbst")],Yt=rt.map(()=>0),tn=()=>rt.forEach((Xe,le)=>{let Te=Xe.querySelector("h2");if(!Te||!Te.offsetHeight)return;let B=Xe.getBoundingClientRect(),wt=Te.getBoundingClientRect();Yt[le]=Math.round(B.bottom-wt.top)}),sn=()=>{let Xe=v.getBoundingClientRect();Xe.height>20&&c.style.setProperty("--imi-ueber",Math.round(innerHeight-Xe.top)+"px"),requestAnimationFrame(tn)};if(window.ResizeObserver){let Xe=new ResizeObserver(sn);[v,...rt.map(le=>le.querySelector(".lw-text")||le)].forEach(le=>Xe.observe(le))}return addEventListener("resize",sn),setTimeout(sn,0),x(),{ueberSatz:Yt,zeit:()=>r,groesse(Xe){o=Xe,sn()},licht(){},eigen:()=>d,eigenePlatte:()=>k,platte:je,neu(){d=!1,k=!1,P=0,V(),v.classList.remove("benutzt")},wandern(Xe,le,Te,B){Xe=Math.min(Xe,.1);let wt=le&&!q.matches&&!O;wt?X+=Xe:V();let Be=A===null?0:Math.abs(B-A);if(A=B,wt&&X>=(d?90:20))N+=(.28-N)*Math.min(1,Xe*.8),r+=$*N*Xe,r<7.4&&(r=7.4,$=1),r>17.9&&(r=17.9,$=-1),P=r-Te,x();else if(!d){P=Be>.8?0:P*Math.exp(-Be*4);let Rt=tl(Te+P,7,18.25);Math.abs(Rt-r)>.002&&(r+=(Rt-r)*(le?1-Math.exp(-Xe*5):1),x())}},zeig(Xe,le){let Te=le&&Xe>.5;v.style.opacity=Xe.toFixed(3),!(Te===s&&v.dataset.da)&&(s=Te,v.dataset.da=1,v.classList.toggle("an",Te),f.classList.toggle("an",Te),document.documentElement.classList.toggle("imi-bedient",Te),document.documentElement.classList.toggle("lw-selbst",Te),v.inert=!Te,Te?sn():Ke())}}}function ex({ziel:i,stand:e,platte:t,neu:n}){if(!/[?&]messe=1(&|$)/.test(location.search))return;document.documentElement.classList.add("imi-messe");let r=90,s=performance.now(),a=!1,o=0,c=document.querySelector(".lw-weg"),p=matchMedia("(prefers-reduced-motion: reduce)");["pointerdown","pointermove","touchstart","touchmove","wheel","keydown","input"].forEach(y=>addEventListener(y,()=>{s=performance.now(),a=!1,o++},{passive:!0,capture:!0}));let f=y=>{let b=window.LW.stand(),w=window.LW.roh(b.pS),R=window.LW.roh(b.pS+1e-6);return(w+(R-w)*y)*Math.max(1,(c?c.offsetHeight:document.documentElement.scrollHeight)-innerHeight)},v=y=>{let b=++o,w=scrollY,R=y-w,x=performance.now(),d=p.matches?0:1e3*Math.min(4.5,Math.max(1.4,Math.abs(R)/innerHeight*.4)),k=()=>{if(b!==o)return;let z=d?Math.min(1,(performance.now()-x)/d):1;window.scrollTo({top:w+R*(z<.5?4*z*z*z:1-Math.pow(2-2*z,3)/2),behavior:"instant"}),z<1&&requestAnimationFrame(k)};k()};setInterval(()=>{if(a||document.hidden||performance.now()-s<r*1e3)return;a=!0;let y=document.querySelector("#flw");if(y){y.reset(),y.classList.remove("gesendet");let w=y.querySelector(".form-status");w&&(w.textContent="")}document.activeElement&&document.activeElement!==document.body&&document.activeElement.blur(),e()?(t(),setTimeout(n,1700)):n();let b=f(i);Math.abs(b-scrollY)>innerHeight*.25&&v(b)},1e3)}var sr={b:1.6,h:1,leiste:.078,rand:.014,tief:.035},Sd=sr.b+2*sr.rand,ic=sr.h+sr.leiste+2*sr.rand,Aa=i=>(+i).toFixed(4),ew=`
  precision highp float;
  uniform sampler2D uB0, uB1, uB2, uB3, uLeiste; uniform float uLauf, uSeite, uAn; uniform vec4 uKante; uniform vec3 uSo, uSoF, uHiF;
  varying vec2 vUv; varying vec3 vP;
  /* Neutral r\xFCckw\xE4rts: Im fertigen Bild steht genau die Farbe y */
  vec3 zurueck(vec3 y) { const float s = .76, d = .24; float np = max(y.r, max(y.g, y.b)); vec3 c = y;
    if (np >= s) { np = min(np, .985); float peak = d * d / (1.0 - np) - d + s, g = 1.0 - 1.0 / (.15 * (peak - np) + 1.0); c = (y - np * g) / max(1.0 - g, 1e-3) * peak / np; }
    float m = max(min(c.r, min(c.g, c.b)), 0.0), ab = m < .04 ? sqrt(m / 6.25) - m : .04; return max(c, 0.0) + ab; }
  vec3 seite(int i, vec2 q) { return i <= 0 ? texture2D(uB0, q).rgb : i == 1 ? texture2D(uB1, q).rgb : i == 2 ? texture2D(uB2, q).rgb : texture2D(uB3, q).rgb; }
  void main() {
    vec2 p = (vUv - .5) * vec2(${Aa(Sd)}, ${Aa(ic)}), q = abs(p) - vec2(${Aa(Sd/2)}, ${Aa(ic/2)}) + .016; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - .016, aa = max(fwidth(d), 1e-5), deck = 1.0 - smoothstep(-aa, aa, d);
    /* hinter der Lichtkante ist die Tafel da, davor noch nicht */
    float da = smoothstep(-.012, .012, (vP.x - uKante.x) * uKante.y * uSeite); if (deck * da < .003) discard;
    vec2 cu = vec2(p.x / ${Aa(sr.b)} + .5, (p.y + ${Aa(ic/2-sr.rand)}) / ${Aa(sr.h)}); float ly = (p.y - ${Aa(ic/2-sr.rand-sr.leiste)}) / ${Aa(sr.leiste)};
    vec3 c = vec3(.030, .031, .034);      /* dunkler, matter Rahmen */
    if (abs(cu.x - .5) < .5 && cu.y > 0.0 && cu.y < 1.0) { float l = clamp(uLauf, 0.0, 3.0), n = min(floor(l), 2.0), m = smoothstep(0.0, 1.0, l - n); int i = int(n + .5);
      /* Das Haus steht auf allen vier Seiten an derselben Stelle: Beim \xDCberblenden wird aus der Linie das Haus und aus dem Haus das Zuhause, wie auf der echten Seite */
      c = mix(seite(i, cu), seite(i + 1, cu), m) * uAn; }
    else if (abs(cu.x - .5) < .5 && ly > 0.0 && ly < 1.0) c = texture2D(uLeiste, vec2(cu.x, ly)).rgb * (.90 + .10 * uAn);
    /* das Glas ist matt entspiegelt: nur ein Hauch vom Licht des Raums liegt darauf, und an der oberen Kante f\xE4ngt der Rahmen die Sonne */
    c += (uHiF * .012 + uSoF * max(uSo.z, 0.0) * .006) + uSoF * .05 * smoothstep(-.004, 0.0, d) * max(uSo.y * .6 + .2, 0.0);
    gl_FragColor = vec4(zurueck(clamp(c, 0.0, .97)), deck * da);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function tx({renderer:i,eltern:e,LEICHT:t,licht:n,kante:r,order:s=44}){let a=q=>({value:q}),o=new us(new Uint8Array([10,10,12,255]),1,1);o.colorSpace=ui,o.needsUpdate=!0;let c=document.createElement("canvas");c.width=t?1024:2048,c.height=Math.round(c.width*sr.leiste/sr.b);let p=new No(c);p.colorSpace=ui,p.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy());let f=()=>{let q=c.getContext("2d"),X=c.width,N=c.height,$=N/100;q.fillStyle="#eceef1",q.fillRect(0,0,X,N),q.fillStyle="#d3d7dd",q.fillRect(0,N-Math.max(1,$),X,Math.max(1,$)),["#ff5f57","#febc2e","#28c840"].forEach((xe,nt)=>{q.fillStyle=xe,q.beginPath(),q.arc((46+nt*40)*$,N/2,13*$,0,7),q.fill()});let P=X*.46,A=(X-P)/2,V=60*$,me=(N-V)/2,ne=V/2;q.fillStyle="#ffffff",q.strokeStyle="#d3d7dd",q.lineWidth=Math.max(1,1.5*$),q.beginPath(),q.moveTo(A+ne,me),q.arcTo(A+P,me,A+P,me+V,ne),q.arcTo(A+P,me+V,A,me+V,ne),q.arcTo(A,me+V,A,me,ne),q.arcTo(A,me,A+P,me,ne),q.closePath(),q.fill(),q.stroke(),q.font=`600 ${Math.round(36*$)}px Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,q.textBaseline="middle",q.textAlign="left";let _e="engelshove.de",O=q.measureText(_e).width,he=30*$,We=(X-O-he)/2;q.strokeStyle="#3c4048",q.lineWidth=3.2*$,q.beginPath(),q.arc(We+9*$,N/2-6*$,7*$,Math.PI,0),q.stroke(),q.fillStyle="#3c4048",q.fillRect(We,N/2-6*$,18*$,16*$),q.fillStyle="#17191d",q.fillText(_e,We+he,N/2+2*$),p.needsUpdate=!0};f(),i.initTexture(p),document.fonts&&document.fonts.load&&document.fonts.load("600 36px Inter").then(()=>{f(),i.initTexture(p)}).catch(()=>{});let v={uB0:a(o),uB1:a(o),uB2:a(o),uB3:a(o),uLeiste:a(p),uLauf:a(0),uSeite:a(1),uAn:a(1),uKante:r,uSo:n.uSo,uSoF:n.uSoF,uHiF:n.uHiF},y=new dn({name:"Schirm",uniforms:v,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; varying vec3 vP; uniform vec3 uOrt; void main() { vUv = uv; vP = position * uOrt.z + vec3(uOrt.xy, 0.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:ew});v.uOrt=a(new oe(0,1.1,1));let b=new Pn(new Mi(Sd,ic),y);b.name="Schirm",b.renderOrder=s,b.frustumCulled=!1,b.visible=!1,b.position.z=sr.tief,e.add(b);let w=[[.02,.02,.025],[.02,.02,.025],[.02,.02,.025],[.02,.02,.025]],R=q=>q<=.04045?q/12.92:Math.pow((q+.055)/1.055,2.4),x=t?960:1280,d=Math.round(x*sr.h/sr.b),k=q=>{let X=document.createElement("canvas");X.width=x,X.height=d;let N=X.getContext("2d"),$=x/1600,P=["#0d0e10","#8ea3bd","#5b6c8c","#0b0c10"][q],A=(me,ne,_e,O)=>N.fillRect(me*$,ne*$,_e*$,O*$),V=(me,ne,_e,O)=>N.strokeRect(me*$,ne*$,_e*$,O*$);return N.fillStyle=P,N.fillRect(0,0,x,d),N.lineWidth=2.2*$,q===0?(N.strokeStyle="rgba(255,255,255,.78)",V(540,300,560,300),V(380,600,880,260),V(700,350,240,130),V(980,660,250,200),N.beginPath(),N.moveTo(0,860*$),N.lineTo(x,860*$),N.stroke()):(N.fillStyle=["","#cdbba6","#9a8873","#4a4038"][q],A(540,300,560,300),N.fillStyle=["","#3b3027","#2c241e","#17130f"][q],A(380,600,500,260),N.fillStyle=["","#d9cbb8","#a5937d","#4f453c"][q],A(880,600,380,260),N.fillStyle=["","#2a2c30","#1d1f23","#101114"][q],A(980,660,250,200),N.fillStyle=["","#3a3e45","#f2c14d","#ffd05e"][q],A(700,350,240,130),N.fillStyle=["","#6f747c","#3c3f46","#16171b"][q],A(0,860,1600,140)),N.fillStyle="#fff",N.textBaseline="alphabetic",N.font=`500 ${Math.round(92*$)}px Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,N.fillText(["Der Strich.","Der Stein.","Das Licht.","Zuhause."][q],62*$,(q?800:240)*$),N.font=`600 ${Math.round(26*$)}px Inter, system-ui, sans-serif`,N.fillText("Engelshove",62*$,68*$),X},z=(q,X)=>{try{let N=document.createElement("canvas");N.width=x,N.height=d;let $=N.getContext("2d");$.imageSmoothingQuality="high",q&&$.drawImage(q,0,0,x,d);try{if(!q)throw 0;$.getImageData(0,0,1,1)}catch{N=k(X)}let P=document.createElement("canvas");P.width=8,P.height=5;let A=P.getContext("2d");A.drawImage(N,0,0,8,5);let V=A.getImageData(0,0,8,5).data,me=[0,0,0];for(let _e=0;_e<V.length;_e+=4)for(let O=0;O<3;O++)me[O]+=R(V[_e+O]/255);w[X]=me.map(_e=>_e/40);let ne=new No(N);ne.colorSpace=ui,ne.generateMipmaps=!0,ne.minFilter=xr,ne.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),i.initTexture(ne),v["uB"+X].value=ne}catch{}};["bilder/ref-eh-1.webp","bilder/ref-eh-2.webp","bilder/ref-eh-4.webp","bilder/ref-eh-5.webp"].forEach((q,X)=>{let N=new Image;N.decoding="async",N.onload=()=>z(N,X),N.onerror=()=>z(null,X),N.src=q});let I=[0,0,0];return{netz:b,mittel:w,ort(q,X,N){return v.uOrt.value.set(q,X,N),b.position.set(q,X,sr.tief*N),b.scale.setScalar(N),[Sd/2*N,ic/2*N]},setze(q,X,N){b.visible=q,v.uSeite.value=X,v.uLauf.value=N;let $=Math.min(Math.max(N,0),3),P=Math.min(Math.floor($),2),A=$-P,V=w[P],me=w[P+1];for(let ne=0;ne<3;ne++)I[ne]=V[ne]+(me[ne]-V[ne])*A;return I}}}var sx=[[0,0],[1.75,1.75],[2.05,2.15],[2.4,2.75],[2.85,3.6],[3.1,4],[5.3,6.2],[5.9,6.95],[7.45,8.5],[8.15,9.45],[9.75,11.05],[10.35,11.85],[15.95,17.45],[18.05,20.15],[19.1,21.2]],ax=(i,e,t)=>n=>{if(n<=i[0][e])return i[0][t];for(let r=1;r<i.length;r++)if(n<=i[r][e])return i[r-1][t]+(i[r][t]-i[r-1][t])*(n-i[r-1][e])/(i[r][e]-i[r-1][e]);return i[i.length-1][t]},tw=ax(sx,0,1),nw=ax(sx,1,0),ym=19.1,es=i=>nw(i)/ym,wd=17,nx=[7.5,18.5],Ed=2.4,Td=29.5,iw=2.9,gm=[2,3.4],vm=[20.62,21.16],Au=[11.85,13.9],ix=17.75,rw=Su([[4.2,7.3],[5,7.45],[5.9,7.7],[7.3,7.98],[8.25,8.3],[8.7,9.25],[9.05,11.2],[9.32,12.7],[9.62,14.3],[10,15.75],[10.5,16.7],[11.05,17.42],[11.55,18.05],[12,18.13]]),nl=[11.82,12.3],Xs=[13.95,14.55],sw=Su([[14.5,0],[14.78,0],[14.98,1],[15.2,1],[15.4,2],[15.62,2],[15.82,3],[16.2,3]]),ho=[[16.05,16.65]],xm=[16.75,17.45],Ru=[18.4,19.45],rx=[16.75,17.3],il=20.15,aw=Su([[13.85,16.75],[14.5,16.75],[15.95,17.38],[16.75,17.42],[17.1,17.58],[17.45,17.72],[18.55,17.95],[21.25,17.98]]),Ad={x:0,y:2.75,b:2.0098,bH:1.4617},ow=[[1.75,0,3.3,7,0,2.9,0,0],[3.2,-.25,2.2,5.6,0,1.85,0,.02],[4.25,-.55,1.6,4.7,0,1.35,0,.08],[5.2,-.44,1.25,2.5,-.08,1.25,0,.41],[5.85,-.32,1.15,1.76,-.08,1.15,0,.605],[6.35,-.28,1.17,1.68,-.04,1.18,0,.665],[6.74,-.26,1.34,1.05,.1,1.37,0,.2],[7.03,-.12,1.36,.6,.16,1.43,0,.04],[7.35,.02,1.26,.2,.125,1.355,0,0],[8.08,.14,1.26,.17,.235,1.345,0,0],[8.38,.2,1.36,.55,.4,1.42,0,.04],[8.72,.34,1.34,1.35,.52,1.34,0,.18],[9.05,.48,1.3,2.5,.34,1.3,0,.46],[9.45,.46,1.35,4,.1,1.35,0,.21],[9.9,.36,1.35,5,0,1.35,0,.121],[11.55,.06,1.35,4.95,-.1,1.35,0,.123],[12.3,.06,1.4,3.12,0,1.4,0,.375],[13.85,0,1.4,3.07,0,1.4,0,.385],[14.25,0,1.45,3.42,0,1.45,0,.37],[15.95,0,1.45,3.3,0,1.45,0,.37],[16.45,0,1.5,3.3,0,1.5,0,.35],[17.05,0,2.44,3.62,0,2.44,0,0],[17.55,0,2.45,3.56,0,2.45,0,0],[18.45,0,2.45,3.5,0,2.45,0,0],[il,0,2.45,3.46,0,2.45,0,0],[20.45,0,.9,3.8,0,.9,0,0],[20.75,0,-2.7,4.9,0,-2.7,0,0],[21.16,0,-10.5,7.6,0,-10.8,0,0]],lw=[[1.75,0,3,7,0,2.4,0,0],[3.2,-.1,2.1,5.8,0,1.5,0,.035],[4.25,-.35,1.6,5,.05,1.2,0,.14],[5.2,-.42,1.35,2.9,0,1.35,0,.36],[5.85,-.32,1.3,2,0,1.3,0,.48],[6.35,-.28,1.32,1.75,.04,1.33,0,.42],[6.72,-.2,1.34,1.1,.1,1.38,0,.16],[7.03,-.08,1.33,.54,.13,1.41,0,-.015],[7.35,.02,1.24,.29,.13,1.355,0,0],[8.08,.12,1.25,.25,.225,1.36,0,0],[8.38,.17,1.34,.55,.34,1.41,0,-.02],[8.72,.25,1.33,1.4,.4,1.33,0,.18],[9.05,.22,1.3,2.3,.1,1.3,0,.34],[9.45,-.06,1.35,3.4,-.16,1.35,0,.23],[9.9,-.26,1.35,4.1,-.32,1.35,0,.175],[11.55,-.34,1.35,4.05,-.34,1.35,0,.18],[12.3,.02,1.35,3,0,1.35,0,.38],[13.85,0,1.35,2.97,0,1.35,0,.385],[14.25,0,1.35,3,0,1.35,0,.3],[15.95,0,1.35,2.92,0,1.35,0,.3],[16.45,0,1.4,2.95,0,1.4,0,.29],[17.05,0,2.4,3.56,0,2.4,0,0],[17.55,0,2.4,3.5,0,2.4,0,0],[il,0,2.42,3.42,0,2.42,0,0],[20.45,0,.9,4,0,.9,0,0],[20.75,0,-2.9,5.2,0,-2.9,0,0],[21.16,0,-10.5,7.8,0,-10.8,0,0]];function cw(i){let e=i.korn,t=i.renderer;if(!e||e.uniforms.uRand)return;let n=o=>!o||!o.fragmentShader||!/d2 \* \.85/.test(o.fragmentShader)?!1:(e.uniforms.uRand={value:.85},o.uniforms.uRand=e.uniforms.uRand,o.fragmentShader=`uniform float uRand;
`+o.fragmentShader.replace(/d2 \* \.85/g,"d2 * uRand"),o.needsUpdate=!0,!0);if(n(e.material))return;let r=t.render,s=0,a=()=>{t.render=r};t.render=function(o,c){return o&&o.material&&o.material.uniforms===e.uniforms?(a(),n(o.material)):++s>4e3&&a(),r.call(t,o,c)}}var Rd={weg:ym,laenge:Td,zone:nx,breite:Ed,leit:1,licht:[[0,0],[es(1),2.6],[es(1.6),6.6],[es(1.9),9.8],[es(2.15),12.6],[es(2.4),14.2],[es(2.8),15.3],[es(3.3),15.85],[es(3.7),16.35],[es(4),wd-.05],[es(il),wd-.05],[es(20.5),20],[es(20.8),25],[1,Td]],baue(i){let{szene:e,S_ST:t,BAHN_X:n,LEICHT:r,kamera:s,renderer:a}=i,o=i.KUNDE.station||{},c=t+wd,p=new Pr;p.name="Station imi",p.position.set(n,-c,0),p.visible=!1,e.add(p);let f=r?.75:1,v={korn:Kv(a),paper:tc(a,"paper",f),paper2:tc(a,"paper",f,57),paper3:r?void 0:tc(a,"paper",f,131),groove:tc(a,"groove",f),moon:tc(a,"moon",f),logo:Jv(a,r?1024:2048)},{wand:y,boden:b,u:w,uB:R,licht:x,bank:d,unterkante:k}=Yv({renderer:a,eltern:p,LEICHT:r,bilder:v}),z=jv(i,{bei:c-2.4,unten:t+nx[1],breite:Ed,ende:60+Td}),I=qv(1).map(([H,re])=>[((H+re)/2-.5)*Ed,(re-H)/2*Ed]),q=i.U.uSp.value,X=H=>{let re=q[H];return re.isVector3?[re.x,re.y,re.z]:re.isColor?[re.r,re.g,re.b]:re},N=[0,1,2,3,4,5,6].map(H=>{let re=X(H),Me=Math.max(re[0],re[1],re[2],.001);return re.map(ze=>Gi(ze/Me,0,1))}),$=N.map(H=>`rgb(${H.map(re=>Math.round(255*Math.pow(re,1/2.2))).join(",")})`),P=0,A=null;N.forEach((H,re)=>w.uSpek.value[re].set(H[0],H[1],H[2]));let V=Qv({start:ix,arten:Zv,farben:$,tausche(H){H!==(A?A.nach:P)&&(A&&(P=A.nach),A={von:P,nach:H,t:0,seite:x.uSo.value.x>0?1:-1})}}),me=tx({renderer:a,eltern:p,LEICHT:r,licht:x,kante:w.uKante}),ne=[.8,.55],_e=1,O=!1;ex({ziel:es(13),stand:()=>O,platte:()=>{(P||A)&&(A&&(P=A.nach),A=P?{von:P,nach:0,t:0,seite:x.uSo.value.x>0?1:-1}:null,V.platte(0))},neu:()=>V.neu()}),cw(i);let he=i.param||new URLSearchParams(""),We=H=>he.has(H)?he.get(H).split("_").map(Number):null,xe=he.has("art")||he.has("uhr")||he.has("so")||he.has("zug")?{art:he.has("art")?+he.get("art"):-1,uhr:he.has("uhr")?+he.get("uhr"):0,so:We("so"),zug:he.has("zug")?+he.get("zug"):null}:null,nt=Wv(9),Ke=null,Ye=fm("ak-schild",`<i></i>${o.schild||"F\xFCr imi inszeniert"}`),ln=fm("imi-uhr",""),cn="",Ue=0,je=!1,gt=!1,rt=!1,Yt=1,tn=0,sn=document.querySelector("main.lw")||document.body,Xe=[[1.9,"ruhe"],[3.2,"wirbel"],[4.55,"stopp"],[4.85,"finale"]],le="aus",Te=-1,B=0,wt=(H,re)=>{if(!H.ton||!H.ton.ereignis)return;let Me="aus";Xe.forEach(([Ze,lt])=>{re>=Ze&&(Me=lt)});let ze=Math.round(Gi((re-3.2)/1.35,0,1)*16)/16;ze!==Te&&(Te=ze,H.ton.ereignis("station-wirbel",ze)),Me!==le&&(le=Me,H.ton.ereignis("station",Me)),B<rx[1]&&re>=rx[1]&&re-B<.5&&H.ton.ereignis("station-akzent"),B=re},Be=!1,Rt=0,ft=1.6,an=!1,Tt=!1,G=!1,L=0,fe=null,Fe=92,qe=!1,Ne=Ea(0,0,0),vt=Ea(0,0,0),Mt=Ea(0,1,0),xt=Ea(0,0,0),Ln=new yi,ot=new yi,Ct=new ai,Wt=H=>[1,2,3,4,5,6,7].map(re=>Su(H,re)),bn=i.param&&i.param.get("ak")?i.param.get("ak").split("_").map(Number):null;function Ut(H,re){let Me=Ta(Gi((H-gm[0])/(gm[1]-gm[0]),0,1))*(1-Ta(Gi((H-vm[0])/(vm[1]-vm[0]),0,1)));if(Me>0||bn){let Ze=fe.map(li=>li(H)),lt=2*Math.tan((Be?60:45)*Math.PI/360),un=Ta(L)*Gt(12,12.4,H)*(1-Gt(13.55,14,H));if(un>0){let li=Ze[1]/(Ze[2]*lt)+.5-Ze[6],mi=Pi(Ze[1],1,un),nr=Pi(Ze[2],Be?1.7:1.5,un);Ze[4]+=mi-Ze[1],Ze[1]=mi,Ze[3]=Ze[0]+(Ze[3]-Ze[0])*nr/Ze[2],Ze[2]=nr,Ze[6]=mi/(nr*lt)+.5-li}if((Tt||G)&&(Ze[6]+=(Tt?.032:.028)*Gt(9,9.45,H)*(1-Gt(11.3,11.8,H))),Be){let li=Rt*Gt(11.6,12.4,H)*(1-Gt(13.7,14.25,H));Ze[0]+=li,Ze[3]+=li}if(an){let li=Gt(16.35,16.95,H)*(1-Gt(il,il-.15,H));Ze[6]+=.15*Gt(11.9,12.4,H)*(1-Gt(13.7,14.3,H))+.1*li+.09*Gt(9.1,9.5,H)*(1-Gt(11.2,11.8,H))+.075*Gt(4.4,5.2,H)*(1-Gt(6.35,6.7,H)),Ze[2]*=1+.24*li}let Zt=V.ueberSatz[0]||0;Zt&&H>11.8&&H<14.25&&(Ze[6]+=Math.max(0,Ze[1]/(Ze[2]*lt)+.5-Ze[6]-(1-(Zt+22)/innerHeight-.012))*Gt(11.85,12.3,H)*(1-Gt(13.7,14.2,H)));let Bn=Gt(.5,3,Ze[2]),Mn=.25*Bn*(1-Gt(16.45,17.05,H));Ne.set(n+Ze[0]+re.zx*Mn,-c+Ze[1],Ze[2]),vt.set(n+Ze[3],-c+Ze[4],Ze[5]);let pn=bn||globalThis.__ak;pn&&(Ne.set(n+pn[0],-c+pn[1],pn[2]),vt.set(n+pn[3],-c+pn[4],pn[5])),Ct.lookAt(Ne,vt,Mt),ot.setFromRotationMatrix(Ct),xt.copy(s.position),Ln.copy(s.quaternion);let oi=pn?1:Me;s.position.copy(xt).lerp(Ne,oi),s.quaternion.copy(Ln).slerp(ot,oi),s.fov=Be?Pi(Fe,60,oi):Pi(s.fov,Fe,oi);let ii=s.aspect;s.setViewOffset(ii,1,0,pn?pn[6]||0:Ze[6]*oi,ii,1),qe=!0}else qe&&(qe=!1,s.clearViewOffset());if(globalThis.__imiSpur){s.updateMatrixWorld();let Ze=Ea(n,-re.front,0).project(s);globalThis.__imiSpur.push([H,re.front-t,s.position.y+c,s.position.z,Ze.y])}{let Ze=1.02*ft*(Be?3.521835:2.510052)/4;w.uVier.value.set((Be?Rt:.66)-2*Ze,Ze)}x.uKam.value.set(s.position.x-n,s.position.y+c,s.position.z);let ze=Math.hypot(Ne.x-vt.x,Ne.y-vt.y,Ne.z-vt.z);x.uLinse.value.set(Math.max(ze*.98,.05),.0026*(1-Gt(.5,1.6,ze)))}let Cn=H=>{let re=0,Me=Math.hypot(H[0],H[1],H[2]+.3),ze=H[0]>0?1:-1,Ze=H[2]/Math.max(Math.abs(H[0]),.001),lt=1-Gt(.1,.42,H[2]);for(let un=0;un<16;un++){let Zt=(un+.5)*2.5-20,Bn=Math.sqrt(1600-Zt*Zt),Mn=40.64-Bn,pn=Math.hypot(Zt/Bn,1),oi=-Zt/Bn/pn,ii=1/pn,li=Ze-(6-Mn)/Math.max(20-Zt*ze,.05);re+=Math.max(oi*H[0]+ii*H[2],0)*Gt(-.1,.1,li)+.5*lt*Gt(-.46,.16,li)*Math.max((oi*H[0]+ii*(H[2]+.3))/Me,0)}return re/16},Xt=(H,re,Me=1)=>H.set(re[0]*Me,re[1]*Me,re[2]*Me),Gn=(H,re,Me)=>H.map((ze,Ze)=>Pi(ze,re[Ze],Me));return{groesse(H){Be=H<1,ft=H,Rt=Math.min(.72,.5*1.1547*2.95*H/1.19-.09),w.uLo.value.set(Ad.x,Ad.y,H<.66?Ad.bH:Ad.b,0),an=H>1&&innerHeight<=480,Tt=Be&&innerWidth<=560&&innerHeight<=740,G=!Be&&!an&&innerHeight<=820,Fe=Gi(2*Math.atan(Math.tan(27*Math.PI/180)/H)*180/Math.PI,45,92),fe=Wt(Be?lw:ow),_e=Be?1.15:.95,ne=me.ort(0,_e,Gi((Be?.9:.72)*(Be?3.46:2.83)*H/1.6,.55,Be?1.2:1.1)),V.groesse(Be),x.uBank.value.set(Be?-.75:an?-2.4:-1.92,.3,.6,1)},bild(H){let re=tw(H.t*ym),Me=H.dt;wt(H,re),Ye.zeig(Gt(.25,.5,re)*(1-Gt(3.85,4.1,re)));let ze=re>.9&&H.t<1;if(p.visible=ze,!fe)return;ze&&Ut(re,H),Ke===null||Me>.25||Math.abs(re-Ke)>1.5?Ke=re:(Ke+=(re-Ke)*(1-Math.exp(-Me*5)),Math.abs(re-Ke)<1e-4&&(Ke=re));let Ze=Gt(Au[0]-.05,Au[0]+.45,re)*(1-Gt(Au[1]-.1,Au[1]+.4,re));O=ze&&Ze>.5,V.zeig(Ze,ze),V.wandern(Me,Ze>.9&&re<Au[1],ix,re);let lt=nt(V.zeit(),Me),un=Pi(Pi(rw(re),lt,Gt(nl[0],nl[1],Ke)),aw(re),Gt(13.85,14.45,Ke)),Zt=mm(un),Bn=`${Math.floor(un)}:${String(Math.floor(un%1*60)).padStart(2,"0")} Uhr`;Bn!==cn&&(cn=Bn,ln.textContent=Bn),ln.zeig(Gt(4.75,5.1,re)*(1-Gt(11.6,11.85,re)));let Mn=1-.52*(1-Gt(8.6,9.25,re)),pn=Zt.tief*Zt.abend*Gt(8.6,9.2,re),oi=.5+(s.position.y+c)/(2*Math.tan(s.fov*Math.PI/360)*Math.max(s.position.z,.1)),ii=Ce=>Ce[0]*.2126+Ce[1]*.7152+Ce[2]*.0722,li=.33*Mn*(1-.16*L)*(ii(Zt.sonne)*(Zt.dir[1]*1.15+pn*.185)*.82+ii(Zt.himmel)*.8*(1-.12*pn)+Pi(ii(Zt.sonne),ii(Zt.himmel),pn*.8)*.05),mi=Ke<nl[0]||Ke>(Xs[0]+Xs[1])/2?0:A?A.nach:P,nr=(mi?1:Pi(.44,.93,Gt(.12,.85,Zt.dir[2]/Math.max(Math.abs(Zt.dir[0]),.01))))*[.565,.48,.48,.46][mi]*((mi?Zt.dir[2]*.95:Cn(Zt.dir))*ii(Zt.sonne)*.86+ii(Zt.himmel)*.92+ii(Zt.sonne)*.035),Ra=ze&&re>8.5&&(re<9.25?!0:re>16.95?oi>.09:li>(je?.196:.212));Ra!==je&&(je=Ra,document.documentElement.classList.toggle("imi-hell",je));let Ca=ze&&re>8.5&&(re>16.95?oi>.09:nr>(rt?.176:.186));Ca!==rt&&(rt=Ca,document.documentElement.classList.toggle("imi-kopf-hell",rt)),globalThis.__imiSpur&&(globalThis.__imiHell={h:re,t:un,boden:+li.toFixed(3),wand:+nr.toFixed(3),hell:je,kopfHell:rt});let ps=ze&&re>16.75&&re<19.3;ps!==gt&&(gt=ps,document.documentElement.classList.toggle("imi-gold",ps));let ir=re>16.25&&re<16.95?1:re>19.92&&re<20.82?2:re>=16.95&&re<20.82?1:0;if(ir!==tn){tn=ir;let Ce=document.documentElement.classList;Ce.toggle("imi-kopf-weg",ir===2),Ce.toggle("imi-logo-allein",ir>0)}let ts=Math.round((1-.64*Gt(4.75,5.4,re))*(re>17.25?0:1)*25)/25+(re>17.25?1:0);if(ts!==Yt&&(Yt=ts,sn.style.setProperty("--lw-oben",re>17.25||ts>=1?"":String(+(ts*.85).toFixed(3)))),!ze){z.setze(0,0);return}i.korn&&i.korn.uniforms.uSaum&&(i.korn.uniforms.uSaum.value*=1-Gt(2.1,2.8,re)*(1-Gt(20.85,21.15,re)));let ns=Gi(Zt.zug,-3.2,3.2),ar=Gt(4.02,4.26,re),ms=Ta(Gi((re-4.3)/1.25,0,1)),Ps=Gt(5.55,6,re);x.uFe.value.set(1.4,.024+.018*Math.abs(ns),ns,.03+.035*Math.abs(ns));let Zs=x.uFe2.value.z-ns*x.uFe2.value.x,Ks=Zs+.7-1.4*Math.round((Zs+.7)/1.4),fo=.7-x.uFe.value.y,D=Gt(4.24,5.35,re),ce=D<1?Gn([.35,.3,1],Zt.dir,Ta(D)):Zt.dir,we=Math.hypot(...ce),Ae=ce.map(Ce=>Ce/we);x.uSo.value.set(...Ae);let de=Cn(Zt.dir),ke=Cn(Ae),yt=de/Math.max(ke,.05);for(let Ce=0;Ce<7;Ce++){let It=X(Ce),ct=I[Ce],Nn=4.24+(6-Ce)*.075,Fn=Gt(Nn,Nn+.66,re),Wi=Math.max(It[0],It[1],It[2],.001);x.uBa.value[Ce].set(Pi(ct[0],Ks+(Ce-3)*1.4,ms),Pi(ct[1],fo,ms),Pi(.012,x.uFe.value.w,ms),re<4.3?wd-(H.front-t):-1);let _r=It.map((qi,Lr)=>(qi/Wi*iw*(1-Fn)+Zt.sonne[Lr]*Fn)*yt);x.uBaF.value[Ce].set(_r[0],_r[1],_r[2])}x.uBaAn.value=(ar+.55*ar*(1-ar))*(1-Ps),x.uHof.value=Gt(1.9,2.8,re)*.55*(1-Gt(4.3,5.2,re)),R.uAbend.value=Zt.tief*Zt.abend*Gt(8.6,9.2,re),w.uDeck.value=ar,R.uDeck.value=ar*(re>17.05?0:1),i.U.bandHell.value*=(1-.52*Gt(1.9,3,re)*(1-Gt(20.82,21.06,re)))*(1-ar)+ar*Gt(20.82,21.06,re);let Ft=Gt(20.58,20.86,re);i.leuchten&&(i.leuchten.strength*=(1-.88*Gt(4.72,5,re)*(1-.3*Gt(6.05,6.55,re)*(1-Gt(8.6,9.1,re)))*(1-Ft))*(1-Gt(16.25,16.95,re)*(1-Ft))),i.korn&&i.korn.uniforms.uRand&&(i.korn.uniforms.uRand.value=Pi(Pi(Pi(Pi(.85,.6,Gt(4.7,5.4,re)),.26,Gt(8.7,9.25,re)),Pi(.5,.08,Gt(Ru[0],Ru[1],re)),Gt(16.65,17.45,re)),.85,Ft)),Xt(x.uSoF.value,Zt.sonne,Ps),Xt(x.uHiF.value,Zt.himmel,Gt(4.2,5.35,re)),Xt(x.uBoF.value,Zt.boden,Ps),x.uZug.value=1-Gt(16.25,16.95,re),R.uHell.value=Mn,x.uHell.value=1-.1*Gt(6.55,7.15,re)*(1-Gt(8.25,8.85,re));let Bt=(Ce,It,ct,Nn)=>{w.uArt.value.set(Ce,It);let Fn=Be?1.5:2.7;w.uKante.value.set(s.position.x-n+Nn*Pi(Fn,-Fn,ct),-Nn,1.1*Math.sin(Math.PI*Gi(ct,0,1)),.3)};A&&(A.t+=Me/1.6,(A.t>=1||Ke>Xs[0])&&(P=A.nach,A=null));{let Ce=(A?A.nach:P)===2?1:0;L+=Gi(Ce-L,-Me/1.5,Me/1.5)}let Nt=Ke<nl[0]||Ke>=Xs[1]?0:P,on=([Ce,It])=>Ta(Gi((Ke-Ce)/(It-Ce),0,1));if(Ke>ho[0][0]&&Ke<ho[0][1])Bt(0,6,on(ho[0]),-1);else if(Ke>Xs[0]&&Ke<Xs[1])Bt(P,0,on(Xs),-1);else if(Ke>nl[0]&&Ke<nl[1]&&P)Bt(0,P,on(nl),-1);else if(A&&Ke<Xs[0])Bt(A.von,A.nach,Ta(A.t),A.seite);else{let Ce=Ke>=ho[0][1]?6:Nt;w.uArt.value.set(Ce,Ce),w.uKante.value.set(-99,1,0,0)}{let Ce=Ke>Xs[0]&&Ke<ho[0][1],It=Ke<Xs[1]?-1:1,ct=me.setze(Ce,It,sw(Ke));w.uSchirm.value.set(0,_e,ne[0],ne[1]),w.uSchirmF.value.set(ct[0]*.55,ct[1]*.55,ct[2]*.55,Ce?It:0)}w.uLo.value.w=Gi((re-xm[0]-.08)/(xm[1]-xm[0]-.08),0,1)**1.5,re>16.65&&w.uLoF.value.set(Gi((re-Ru[0])/(Ru[1]-Ru[0]),0,1),0,Cn(Zt.dir),Cn([Zt.dir[1],Zt.dir[0],Zt.dir[2]]));let $t=Math.pow(Gi((re-il)/.75,0,1),1.25)*26,zn=Be?.3:an?.16:.93,Ht=re>17.75;if(w.uDeckAb.value=Ht?zn:-9,k.position.y=zn,k.visible=Ht,z.setze($t,1-Gt(20.82,21.06,re),c-zn),Ht){w.uSchein.value=k.material.uniforms.uAn.value=Gt(0,1.5,$t);for(let Ce=0;Ce<7;Ce++){let It=X(Ce),ct=Math.max(It[0],It[1],It[2],.001);x.uBaF.value[Ce].set(It[0]/ct,It[1]/ct,It[2]/ct)}}let Et=Ke>ho[0][0]?w.uKante.value.x:-99;d.visible=re>7.3&&Ke<ho[0][1]&&s.position.z>.8,d.weg.value=Et;{let Ce=Be?-.75:an?-2.4:-1.92,It=Be&&ft<.64?Gt(11.75,12.6,re):0,ct=s.position.x-n-Math.tan(s.fov*Math.PI/360)*s.aspect*(s.position.z-.1)-.72;Ue=It,x.uBank.value.x=Pi(Ce,Math.min(Ce,ct),It)}if(x.uBank.value.w=re>7.3&&Ke<ho[0][1]?(1-Gt(.25,.85,L))*(1-Gt(-1,1.2,Et-x.uBank.value.x))*(1-Gt(.35,.95,Ue)):0,re>il&&(i.U.uFront.value=Math.max(H.front,re>20.8?60+Td:H.front)),xe){let Ce=xe.art;Ce>=0&&(w.uArt.value.set(Ce,Ce),w.uKante.value.set(-99,1,0,0));let It=xe.uhr?mm(xe.uhr):null;if(It&&(x.uSo.value.set(...It.dir),Xt(x.uSoF.value,It.sonne),Xt(x.uHiF.value,It.himmel),Xt(x.uBoF.value,It.boden)),xe.so){let ct=Math.hypot(xe.so[0],xe.so[1],xe.so[2]);x.uSo.value.set(xe.so[0]/ct,xe.so[1]/ct,xe.so[2]/ct),xe.so[3]&&(Xt(x.uSoF.value,[1,1,1],xe.so[3]),Xt(x.uHiF.value,[1,1,1],xe.so[4]||.2),Xt(x.uBoF.value,[1,1,1],xe.so[5]||.05))}xe.zug!==null&&(x.uZug.value=xe.zug),(Ce>=0||It||xe.so)&&(x.uBank.value.w=0,d.visible=!1,w.uDeck.value=1,x.uBaAn.value=0,x.uHof.value=0,w.uLo.value.w=0,x.uHell.value=1)}y.visible=s.position.y+c>-5.5&&!0,b.visible=R.uDeck.value>.001||x.uHof.value>.001}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),r=e.getAttribute("data-lw-konzept")||"",s=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(s);function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let c=null;try{c=document.createElement("canvas").getContext("webgl2")}catch{}if(!c){o("kein-webgl2");return}i.classList.add("lw-3d");let p="";try{let l=c.getExtension("WEBGL_debug_renderer_info");l&&(p=String(c.getParameter(l.UNMASKED_RENDERER_WEBGL)||""));let M=c.getExtension("WEBGL_lose_context");M&&M.loseContext()}catch{}c=null,n.has("grafik")&&(p=n.get("grafik"));let f=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),v=!n.has("alt"),y=(n.get("aus")||"").split(","),b=oe,w=(l,M,E)=>new b(l,M,E),R=Math.PI*2,x=(l,M,E)=>Math.min(E,Math.max(M,l)),d=(l,M,E)=>{let h=x((E-l)/(M-l),0,1);return h*h*(3-2*h)},k=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),z=()=>{let l=0;for(let M=0;M<4;M++)l+=k();return(l-2)*.87},I=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new An().setRGB(l[0],l[1],l[2],ui));function q(l,M){l=x(l,0,1)*6;let E=Math.min(5,Math.floor(l));return(M||new An).copy(I[E]).lerp(I[E+1],l-E)}Object.keys(tr.spektrum||{}).forEach(function(l){let M=tr.spektrum[l],E=new An().setStyle(M[0],ui),h={};E.getRGB(h,ui);let F=Math.max(h.r,h.g,h.b,.001);E.setRGB(h.r/F,h.g/F,h.b/F,ui),I[+l]&&I[+l].lerp(E,x(+M[1],0,1))});let X=new An(1,.97,.92),N=l=>1.47+.15*l,$=1.05,P={x:0,z:.34};function A(l){let M=[];for(let E=0;E<3;E++){let h=l+E*R/3;M.push([P.x+$*Math.cos(h),P.z+$*Math.sin(h)])}return M}function V(l,M,E,h,F,Y){let J=-(l*E+M*h),Q=F/Y,j=1-Q*Q*(1-J*J);if(j<0)return null;let ve=Q*J-Math.sqrt(j);return[Q*l+ve*E,Q*M+ve*h]}function me(l,M){let E=A(l),h=-50,F=0,Y=1,J=0,Q=!1,j=[];for(let ve=0;ve<6;ve++){let ue=null;for(let ge=0;ge<3;ge++){let Ie=E[ge],Oe=E[(ge+1)%3],Qe=Oe[0]-Ie[0],Je=Oe[1]-Ie[1],pe=Y*Je-J*Qe;if(Math.abs(pe)<1e-9)continue;let it=((Ie[0]-h)*Je-(Ie[1]-F)*Qe)/pe,nn=((Ie[0]-h)*J-(Ie[1]-F)*Y)/pe;if(it>1e-6&&nn>=0&&nn<=1&&(!ue||it<ue.t)){let St=Je,De=-Qe,Ge=Math.hypot(St,De);St/=Ge,De/=Ge;let pt=(Ie[0]+Oe[0])/2-P.x,st=(Ie[1]+Oe[1])/2-P.z;St*pt+De*st<0&&(St=-St,De=-De),ue={t:it,nx:St,nz:De,s:nn,k:ge}}}if(!ue)return null;if(h+=Y*ue.t,F+=J*ue.t,j.push([h,F,ue.s,ue.k]),Q){let ge=V(Y,J,-ue.nx,-ue.nz,M,1);if(ge)return{ein:j[0],aus:[h,F],d:ge};let Ie=Y*ue.nx+J*ue.nz;Y-=2*Ie*ue.nx,J-=2*Ie*ue.nz}else{let ge=V(Y,J,ue.nx,ue.nz,1,M);if(!ge)return null;Y=ge[0],J=ge[1],Q=!0}}return null}let ne=0,_e=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let M=me(l,N(.5));if(!M)continue;let E=Math.atan2(M.d[1],M.d[0]);E>.2&&E<_e&&M.ein[2]>.3&&M.ein[2]<.7&&(_e=E,ne=l)}let O={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:tr.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},he=l=>x((l-O.geburt[0])/(O.geburt[1]-O.geburt[0]),0,1),We=O.bruch,xe=O.ideen[1]+8e-4,nt={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(tr.worte){let l=tr.worte;l.funke&&(nt.funke=l.funke),l.fest&&l.fest.length&&(nt.fest=l.fest),l.linie&&l.linie.length===8&&(nt.linie=l.linie),l.versteckt&&l.versteckt.length&&(nt.versteckt=l.versteckt.concat(nt.versteckt.slice(0,l.allgemeineDazu||0)))}let Ke=tr.konzept&&tr.konzept.length===7?tr.konzept:null,Ye=7,ln=f?.4:.25,cn=Rd&&Rd.baue?Rd:null,Ue=!!cn&&!n.has("ganz"),je=.875,gt=cn?cn.weg*100/1400:0,rt=1+gt,Yt=l=>l>je?l+gt:l,tn=l=>l<=je?l:l<=je+gt?je:l-gt,sn=l=>gt?x((l-je)/gt,0,1):0,Xe=l=>/^s3:/.test(l)?je+parseFloat(l.slice(3))*gt:Yt(+l),le=-22,Te=[28,45],B=60,wt=cn?cn.laenge:0,Be=B+wt,Rt=-18.5,ft=-4.6,an=-8.6,Tt=3.6,G=1.1,L=l=>Tt*(1-.93*d(an,ft,l)),fe=le+.8,Fe=Rt-.75,qe=Fe+.3,Ne=2.6,vt=8,Mt=1.26,xt=f?1.4:1.9,Ln=.55,ot=qe+Ne+2.45,Ct=l=>ot+l*Mt,Wt=8.6,bn=1,Ut=.35,Cn=1.5,Xt=9.4,Gn=1,H=Xt+(Ye-1)*Gn,re=l=>Wt+(l-3)*bn,Me=l=>Cn*(l-3)*(l-3)/9,ze=l=>2*Cn*(l-3)/(9*bn),Ze=l=>Xt+l*Gn,lt=Math.ceil(Be/ln)+1,un=Math.ceil((H+2)/ln)+1,Zt=l=>l/(Ye-1),Bn=[];for(let l=0;l<Ye;l++)Bn.push(me(ne,N(Zt(l))));let Mn=Bn[0].ein[0],pn=[{s:Te[0],b:5.2,h:3.25,u:.05,leit:0,leitText:tr.leit&&tr.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:tr.werkNamen&&tr.werkNamen[0]||"Engelshove Bau",url:"https://www.engelshove.de/"},{s:Te[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:tr.leit&&tr.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];pn.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=q(l.u)});let oi=pn[1].unten_s+5,ii=pn.slice(),li=cn?{s:oi+(cn.zone[0]+cn.zone[1])/2,b:cn.breite,h:cn.zone[1]-cn.zone[0],oben_s:oi+cn.zone[0],unten_s:oi+cn.zone[1],leit:cn.leit,leitText:tr.station&&tr.station.leitText||""}:null;li&&ii.push(li);let mi=new Float32Array(Ye),nr=f?H+1.05:H+(Ke?2.3:.15);function Ra(l,M,E){let h=ii[l];return M!==h.leit?0:l===ii.length-1?1-d(h.unten_s+.6,h.unten_s+3,E):1}let Ca=w(),ps=w(),ir=[0,0,0,0];function ts(l,M,E){let h=M.d[1]/M.d[0],F=M.aus[1],Y=M.aus[0],J=re(l),Q=Ze(l),j=2*(Y+(J-F)/h)-Q,ve=Math.max(Q-j,.5),ue=x((E-j)/ve,0,1);return E<=j?(ir[0]=F+h*(E-Y),ir[1]=h):E>=Q?(ir[0]=J,ir[1]=0):(ir[0]=F+h*(j-Y)+h*(E-j-ve*ue*ue*ue*(1-.5*ue)),ir[1]=h*(1-ue*ue*(3-2*ue))),ir[2]=ue,ir[3]=Me(l)*d(j,Q+1.5,E),ir}function ns(l,M,E,h,F){let Y=E[l],J=d(1.5,6,M),Q=(Y.aus[0]+Y.d[0]*M)*(1-J)+M*J,j=ts(l,Y,Q),ve=j[0],ue=j[1],ge=j[2],Ie=j[3],Oe=l===3?0:Ie/Me(l);h.set(ve,-Q,Ie),F.set(1,ue,ze(l)*Oe+.42*Math.sin(Math.PI*ge)).normalize();let Qe=l<Ye-1?l+1:l-1;j=ts(Qe,E[Qe],Q);let Je=Math.max(.012,Math.hypot(j[0]-ve,j[3]-Ie)/Math.sqrt(1+ue*ue)*.52),pe=Math.min(Je,Ut)*(1+(l===pn[0].leit?.78:.55)*mi[l]*d(Xt-1.2,Xt-.2,M)),it=1-d(.8,1.15,Je/Ut);for(let De=0;De<ii.length;De++){let Ge=ii[De],pt=De===ii.length-1;if(M<Ge.oben_s-7||!pt&&M>Ge.unten_s+6.4)continue;let st=d(Ge.oben_s-7,Ge.oben_s-.8,M)*(pt?1:1-d(Ge.unten_s+.8,Ge.unten_s+6.4,M)),Se=0,Jt=0;for(let Rn=0;Rn<Ye;Rn++){let $e=1+1.4*Ra(De,Rn,M);Se+=$e,Rn<l&&(Jt+=$e)}let bt=1+1.4*Ra(De,l,M);Ca.set(Wt+((Jt+bt/2)/Se-.5)*Ge.b,-M,-.06),h.lerp(Ca,st),ps.set(1,0,0),F.lerp(ps,st).normalize(),pe+=(bt/Se*Ge.b/2*1.02-pe)*st,it=Math.max(it,st)}let nn=ii[ii.length-1].unten_s+.8,St=x((M-nn)/(Be-.15-nn),0,1);return St>0&&(h.x+=(Wt-h.x)*St,h.z*=1-St,pe=Math.max(.012,pe*(1-St)*(1+1.8*St))),[pe,it]}let ar=new Float32Array(lt*Ye*4),ms=new Float32Array(lt*Ye*4),Ps=w(),Zs=w(),Ks=Bn;function fo(l,M){Ks=l;for(let E=0;E<Ye;E++)for(let h=0;h<M;h++){let F=ns(E,h*ln,l,Ps,Zs),Y=(E*lt+h)*4;ar[Y]=Ps.x,ar[Y+1]=Ps.y,ar[Y+2]=Ps.z,ar[Y+3]=F[0],ms[Y]=Zs.x,ms[Y+1]=Zs.y,ms[Y+2]=Zs.z,ms[Y+3]=F[1]}}fo(Bn,lt);function D(l){let M=new us(l,lt,Ye,zi,fs);return M.minFilter=M.magFilter=vr,M.needsUpdate=!0,M}let ce=D(ar),we=D(ms),Ae=!1;function de(l,M){let[E,h]=pn,F=li,Y=1-Math.exp(-M*7),J=[d(nr,nr+.6,l)*(1-d(E.unten_s+2,E.unten_s+4,l)),d(E.unten_s+5.15,E.unten_s+5.75,l)*(1-d(h.unten_s+2,h.unten_s+4,l))];F&&J.push(d(h.unten_s+5.15,h.unten_s+5.75,l)*(1-d(F.unten_s+2,F.unten_s+4,l)));let Q=!1,j=new Float32Array(Ye);ii.forEach((ve,ue)=>{j[ve.leit]=Math.max(j[ve.leit],J[ue])}),ii.map(ve=>ve.leit).filter((ve,ue,ge)=>ge.indexOf(ve)===ue).forEach(ve=>{let ue=mi[ve]+(j[ve]-mi[ve])*Y;Math.abs(j[ve]-ue)<.002&&(ue=j[ve]),ue!==mi[ve]&&(mi[ve]=ue,Q=!0)}),Ce.uLeitA.value=mi[E.leit],Ce.uLeitB.value=mi[h.leit],Ce.uLeitC.value=F&&F.leit!==E.leit&&F.leit!==h.leit?mi[F.leit]:0,(Q||!Ae)&&(Ae=!0,fo(Ks,lt),ce.needsUpdate=!0,we.needsUpdate=!0)}let ke=new md({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),yt=window.devicePixelRatio||1,Ft=Math.min(yt,f?1.5:2),Bt=Math.min(yt,f?1:1.25),Nt=v?(function(){let l=(h,F,Y)=>({pr:Math.min(yt,h),schein:1,menge:F,ms:Y});if(f){let h=[1.5,1.25,1].filter(F=>F<=yt+.01);return h.length||h.push(yt),h.map(F=>l(F,1,0)).concat([l(.85,.55,0),l(.7,.4,0)])}let M=Math.min(yt,2),E=[M];return[1.5,1.25,1].forEach(h=>{h<E[E.length-1]-.01&&E.push(h)}),E.map(h=>l(h,1,4)).concat([l(1,1,0),l(.8,.8,0),l(.65,.55,0),l(.5,.4,0)])})():(function(){let l=[Ft];[1.5,1.25,1].forEach(h=>{h<l[l.length-1]-.01&&h>=Bt-.01&&l.push(h)});let M=l.map(h=>({pr:h,schein:1,menge:1})),E=l[l.length-1];return M.push({pr:E,schein:.62,menge:1},{pr:E,schein:.62,menge:.55}),M})(),on=1,$t=n.has("fest")?Math.max(0,Math.min(Nt.length-1,+n.get("fest")||0)):!v||f?0:/swiftshader|basic render|llvmpipe|softpipe/i.test(p)?Nt.length-1:/intel(?!.*arc)|radeon(\(tm\)|™)? (vega \d+ )?graphics|mali|adreno|videocore/i.test(p)?Nt.findIndex(l=>!l.ms):0,zn=f||v&&!Nt[$t].ms?.5:.75;v&&!f&&i.toggleAttribute("data-lw-spar",!Nt[$t].ms),ke.setPixelRatio(Nt[$t].pr),ke.setClearColor(0,1);let Ht=new ba,Et=new gr(45,1,.05,300),Ce={uFront:{value:le},uZeit:{value:0},uMaus:{value:new tt(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:I},tC:{value:ce},tB:{value:we},uWelle0:{value:new qn(0,0,0,-99)},uWelle1:{value:new qn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new qn(0,22,0,0)},uStrahlL:{value:new qn(0,0,0,0)},uRingL:{value:new qn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},It=(l,M)=>{let E={};return l.forEach(h=>{E[h]=Ce[h]}),Object.assign(E,M||{})},ct={blending:As,depthWrite:!1,depthTest:!1,transparent:!0},Nn=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Fn=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Wi=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,_r=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,qi=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${lt}.0; const float NB = ${Ye}.0; const float DS = ${ln.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${pn[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${pn[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${li?li.leit:99}.0))) * uLeitC) * smoothstep(${(Xt-1.2).toFixed(2)}, ${(Xt-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(Xt-1.2).toFixed(2)}, ${(Xt-.2).toFixed(2)}, s); }`;(function(){let l=Ye*lt*2,M=new Float32Array(l),E=new Float32Array(l),h=new Float32Array(l),F=[];for(let St=0,De=0;St<Ye;St++)for(let Ge=0;Ge<lt;Ge++)for(let pt=0;pt<2;pt++,De++)M[De]=Ge*ln,E[De]=pt?1:-1,h[De]=St;for(let St=0;St<Ye;St++)for(let De=0;De<lt-1;De++){let Ge=(St*lt+De)*2;F.push(Ge,Ge+1,Ge+2,Ge+1,Ge+3,Ge+2)}let Y=new ti;Y.setAttribute("position",new fn(new Float32Array(l*3),3)),Y.setAttribute("aS",new fn(M,1)),Y.setAttribute("aU",new fn(E,1)),Y.setAttribute("aI",new fn(h,1)),Y.setIndex(F);let J=new Pn(Y,new dn(Object.assign({side:Si,uniforms:It(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:Nn+Fn+qi+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Nn+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},ct)));J.frustumCulled=!1,J.renderOrder=3,Ht.add(J),Ce.bandHell=J.material.uniforms.uHell;let Q=f?900:2600,j=Q*2,ve=new Float32Array(j),ue=new Float32Array(j),ge=new Float32Array(j),Ie=new Float32Array(j),Oe=new Float32Array(j),Qe=new Float32Array(j);for(let St=0;St<Q;St++){let De=Math.floor(k()*Ye),Ge=k()*Be,pt=(k()*2-1)*.95,st=1.6+k()*3.4,Se=k()*100;for(let Jt=0;Jt<2;Jt++){let bt=St*2+Jt;ve[bt]=De,ue[bt]=Ge,ge[bt]=pt,Ie[bt]=st,Oe[bt]=Se,Qe[bt]=Jt}}let Je=new ti;Je.setAttribute("position",new fn(new Float32Array(j*3),3)),[["aI",ve],["aS0",ue],["aU",ge],["aV",Ie],["aK",Oe],["aEnde",Qe]].forEach(St=>Je.setAttribute(St[0],new fn(St[1],1)));let pe=St=>new dn(Object.assign({uniforms:It(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Nn+Fn+qi+Wi+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Be.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${St?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:St?_r+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},ct)),it=new Ma(Je,pe(!1)),nn=new ro(Je,pe(!0));it.frustumCulled=nn.frustumCulled=!1,it.renderOrder=nn.renderOrder=4,Ht.add(it,nn),Ce.flussGroesse=nn.material.uniforms.uGroesse})();let Lr=(function(){let l=f?240:420,M=l*2,E=new Float32Array(M),h=new Float32Array(M),F=[],Y=qe-.3,J=Mn+.02;for(let ue=0;ue<l;ue++)for(let ge=0;ge<2;ge++)E[ue*2+ge]=Y+(J-Y)*ue/(l-1),h[ue*2+ge]=ge?1:-1;for(let ue=0;ue<l-1;ue++){let ge=ue*2;F.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let Q=new ti;Q.setAttribute("position",new fn(new Float32Array(M*3),3)),Q.setAttribute("aS",new fn(E,1)),Q.setAttribute("aSeite",new fn(h,1)),Q.setIndex(F);let j=[];for(let ue=0;ue<vt;ue++)j.push(new qn(99,0,99,0));let ve=new Pn(Q,new dn(Object.assign({side:Si,uniforms:It(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:j}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Nn+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${vt}];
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
          I *= smoothstep(${(qe-.06).toFixed(3)}, ${(qe+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},ct)));return ve.frustumCulled=!1,ve.renderOrder=6,ve.visible=!1,Ht.add(ve),ve})(),Xn=.46,Vr=w(1,0,0),Gr=w(0,Math.sin(Xn),-Math.cos(Xn)),or=w(0,Math.cos(Xn),Math.sin(Xn)),Ai=f?.7:1.02,rl=.085,ki=new Pn(new Mi(2*Ai+1.8,2*Ai+1.8),new dn(Object.assign({side:Si,uniforms:{uZeit:Ce.uZeit,uR:{value:Ai},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Ai+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Nn+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},ct)));ki.rotation.x=-Math.PI/2+Xn,ki.renderOrder=5,ki.frustumCulled=!1,ki.visible=!1,Ht.add(ki);let Ys=new Pn(new Mi(1,1),new dn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ct)));Ys.renderOrder=11,Ys.frustumCulled=!1,Ys.visible=!1,Ht.add(Ys);let $s=new Pn(new Mi(16,16),new dn(Object.assign({side:Si,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},ct)));$s.rotation.x=-Math.PI/2+Xn,$s.renderOrder=8,$s.frustumCulled=!1,$s.visible=!1,Ht.add($s);let po=nt.linie.map((l,M)=>({text:l,j:M,seite:M%2?-1:1,p:[w(),w(),w(),w()],z:new qn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),ox=(function(){let l=f?56:90,M=vt*l*2,E=new Float32Array(M),h=new Float32Array(M),F=new Float32Array(M),Y=[];for(let ve=0,ue=0;ve<vt;ve++)for(let ge=0;ge<l;ge++)for(let Ie=0;Ie<2;Ie++,ue++)E[ue]=ve,h[ue]=ge/(l-1),F[ue]=Ie?1:-1;for(let ve=0;ve<vt;ve++)for(let ue=0;ue<l-1;ue++){let ge=(ve*l+ue)*2;Y.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let J=new ti;J.setAttribute("position",new fn(new Float32Array(M*3),3)),J.setAttribute("aJ",new fn(E,1)),J.setAttribute("aT",new fn(h,1)),J.setAttribute("aSeite",new fn(F,1)),J.setIndex(Y);let Q=ve=>po.map(ue=>ue.p[ve]),j=new Pn(J,new dn(Object.assign({side:Si,uniforms:It(["uFront","uZeit"],{uP0:{value:Q(0)},uP1:{value:Q(1)},uP2:{value:Q(2)},uP3:{value:Q(3)},uZ:{value:po.map(ve=>ve.z)},uBreite:{value:f?.034:.03}}),vertexShader:`uniform vec3 uP0[${vt}]; uniform vec3 uP1[${vt}]; uniform vec3 uP2[${vt}]; uniform vec3 uP3[${vt}]; uniform vec4 uZ[${vt}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Nn+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},ct)));return j.frustumCulled=!1,j.renderOrder=6,j.visible=!1,Ht.add(j),j})();function _m(l,M,E){let h=1-M,[F,Y,J,Q]=l.p;return E.set(h*h*h*F.x+3*h*h*M*Y.x+3*h*M*M*J.x+M*M*M*Q.x,h*h*h*F.y+3*h*h*M*Y.y+3*h*M*M*J.y+M*M*M*Q.y,h*h*h*F.z+3*h*h*M*Y.z+3*h*M*M*J.z+M*M*M*Q.z)}function lx(l){po.forEach(function(M,E){let h=Ct(E),F=(l?.98:1.5)+(l?.1:.2)*(E*7%3)/2,Y=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][E]*(l?.45:1),J=(l?1.75:2.05)+.14*(E*5%3),[Q,j,ve,ue]=M.p;if(ue.set(0,-(h-Ln),0),Q.set(M.seite*F,ue.y+J,Y),j.set(Q.x*.42,Q.y-.22,Q.z*.42),ve.copy(ue),ve.y+=.95,a){let ge=new oe,Ie=0,Oe=1;for(let pe=0;pe<22;pe++){let it=(Ie+Oe)/2;_m(M,it,ge),Math.hypot(ge.x,ge.z)>.09?Ie=it:Oe=it}_m(M,Oe,ge),M.pT=(M.pT||new oe).copy(ge);let Qe=0,Je=1;for(let pe=0;pe<22;pe++){let it=(Qe+Je)/2;it*it*(3-2*it)*.55+it*.45<Oe?Qe=it:Je=it}M.vor=(1-Je)*xt}})}let rc=Fd();rc.visible=!1;let Cu=f?8:16,is=14,mo=(function(){let l=Cu*(is+1)*2,M=new Float32Array(l*3),E=new Float32Array(l*3),h=new Float32Array(l),F=new Float32Array(l),Y=new Float32Array(l),J=new Float32Array(l),Q=[];for(let ge=0;ge<Cu;ge++)for(let Ie=0;Ie<=is;Ie++)for(let Oe=0;Oe<2;Oe++){let Qe=(ge*(is+1)+Ie)*2+Oe;h[Qe]=Oe?1:-1,F[Qe]=Ie/is}for(let ge=0;ge<Cu;ge++)for(let Ie=0;Ie<is;Ie++){let Oe=(ge*(is+1)+Ie)*2;Q.push(Oe,Oe+1,Oe+2,Oe+1,Oe+3,Oe+2)}let j=new ti;j.setAttribute("position",new fn(M,3).setUsage(ds)),j.setAttribute("aTan",new fn(E,3).setUsage(ds)),j.setAttribute("aSeite",new fn(h,1)),j.setAttribute("aK",new fn(F,1)),j.setAttribute("aA",new fn(Y,1).setUsage(ds)),j.setAttribute("aB",new fn(J,1).setUsage(ds)),j.setIndex(Q);let ve=new Pn(j,new dn(Object.assign({side:Si,uniforms:It(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},ct)));ve.frustumCulled=!1,ve.renderOrder=7,ve.visible=!1,Ht.add(ve);let ue=[];for(let ge=Cu-1;ge>=0;ge--)ue.push(ge);return{m:ve,g:j,pos:M,tan:E,aa:Y,bb:J,frei:ue}})();function cx(){return mo.frei.length?mo.frei.pop():-1}function bm(l){l.schweif>=0&&(mo.frei.push(l.schweif),l.schweif=-1)}let Pu=[-1,-.9,1.5,1.6],Xi=f?88:156,Pt=[],rs=new ti,Mm=new Float32Array(Xi*6),Cd=new Float32Array(Xi*2),Lu=new Float32Array(Xi*2),Sm=new Float32Array(Xi*2),Pd=new Float32Array(Xi*2);(function(){let l=nt.ideen,M=f?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],E=[.24,.36,.48,.9],h=0,F=0;for(let J=0;J<Xi;J++){let Q=(J+k()*.8)/Xi,j=!1,ve=Q<.55?.26+.58*Q/.55:.84+.145*(Q-.55)/.45,ue,ge,Ie;if(j)ue=M[J][0],ge=M[J][1],Ie=M[J][2];else{let Jt=k()*R,bt=(.55+.45*k())*(.85+.75*ve);ue=Math.cos(Jt)*bt*(f?1:1.3),ge=Math.sin(Jt)*bt*(f?1.5:1),ge<.12&&(ge=.12+(.12-ge)*.7),Ie=z()*1}let Oe=ve-.25*k()*k(),Qe=k()*R,Je=Math.acos(k()*2-1),pe=(f?1.3:1.75)+Math.pow(k(),.8)*(f?1.25:2.15),it=w(Math.sin(Je)*Math.cos(Qe)*pe*(f?.85:1.25),Math.cos(Je)*pe,Math.sin(Je)*Math.sin(Qe)*pe);it.y<0?it.y*=.4:f&&(it.y*=1.4);let nn="",St=ve>.84?.1+.04*k():.14+.04*k(),De=k()*100,Ge=k(),pt=Math.pow(k(),2.6),st=.62+.45*Ge+1*pt,Se=.42+1.9*pt;Pt.push({g:ve,auf:Math.max(0,ve-Oe),reise:St,ab:w(ue,ge,Ie),heim:w(),weit:it,k:De,gr:st,hell:Se,text:nn,versteckt:!j,sicht:0,ort:w(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Sm[J*2+1]=1}Pt.forEach(function(J){let Q=J.k*.6180339%1;J.geb=x(Math.min(.74*Q,.06+1.5*(J.g-J.reise)-.1),0,.74)}),rs.setAttribute("position",new fn(Mm,3).setUsage(ds)),rs.setAttribute("aA",new fn(Cd,1).setUsage(ds)),rs.setAttribute("aG",new fn(Lu,1)),rs.setAttribute("aEnde",new fn(Sm,1)),rs.setAttribute("aS",new fn(Pd,1).setUsage(ds));for(let J=0;J<Xi;J++)Lu[J*2]=Lu[J*2+1]=Pt[J].gr;let Y=new Float32Array(Xi*2);for(let J=0;J<Xi;J++)Y[J*2]=Y[J*2+1]=Pt[J].k;rs.setAttribute("aK",new fn(Y,1))})();let Ld=(function(){let l=h=>new dn(Object.assign({uniforms:It(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Nn+Fn+Wi+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${h?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${h?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:h?_r+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},ct)),M=new ro(rs,l(!0)),E=new Ma(rs,l(!1));return M.frustumCulled=E.frustumCulled=!1,M.renderOrder=E.renderOrder=7,Ht.add(M,E),Ce.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:E}})(),sl=(function(){let l=f?3200:8200,M=new Float32Array(l*3),E=new Float32Array(l),h=new Float32Array(l),F=new Float32Array(l);for(let ue=0;ue<l;ue++){let ge=le-12+k()*(Be-le+26),Ie=ge<3,Oe=(Ie?5.2:5)+Math.pow(k(),.65)*17,Qe=k()*R;Ie&&Math.sin(Qe)*Oe>1.2&&(Qe=-Qe),M.set([Math.cos(Qe)*Oe+Wt*d(1,9,ge),-ge,Math.sin(Qe)*Oe],ue*3),E[ue]=k()*100,h[ue]=(.2+k()*.42)*(1+1.6*d(0,Be,ge)),F[ue]=ge<0?0:d(0,20,ge)*(k()<.55?1:0)}let Y=new ti;Y.setAttribute("position",new fn(M,3)),Y.setAttribute("aK",new fn(E,1)),Y.setAttribute("aH",new fn(h,1)),Y.setAttribute("aF",new fn(F,1));let J={value:1},Q=()=>{let ue=new ro(Y,new dn(Object.assign({uniforms:It(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:J,uDa:{value:1}}),vertexShader:Nn+Fn+Wi+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:_r+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},ct)));return ue.frustumCulled=!1,ue.renderOrder=1,Ht.add(ue),ue},j=Q(),ve=Q();return ve.visible=!1,Ce.leereGroesse=J,{a:j,b:ve}})(),sc=(function(){let l=f?1300:3400,M=f?8:20,E=f?260:620,h=l+M+E,F=new Float32Array(h*3),Y=new Float32Array(h),J=new Float32Array(h),Q=new Float32Array(h);for(let Oe=0;Oe<l;Oe++){let Qe=k()<.2,Je=Qe?le-5+k()*(qe+5-le+5):le-3+k()*(Mn+.5-le+3),pe=Qe?3.8+k()*5.4:.3+3.3*k(),it=k()*R,nn=Math.cos(it)*pe,St=Math.sin(it)*pe;St>.8&&Math.abs(nn)<2.4&&(St=-St),F.set([nn,-Je,St],Oe*3),Y[Oe]=k()*100,J[Oe]=.35+.9*Math.pow(k(),2.2)}{let Oe=(Je,pe)=>{let it=Math.sin(Je*12.9898+pe*78.233)*43758.5453;return it-Math.floor(it)},Qe=(fe+Fe)/2;for(let Je=0;Je<M;Je++){let pe=l+Je,it=Oe(Je,1)*2-1,nn=Oe(Je,2)*R,St=Math.sqrt(1-it*it),De=4.3+1.2*Oe(Je,3),Ge=St*Math.cos(nn),pt=St*Math.sin(nn)*.8,st=it;st>.55&&(st=-st),F.set([Ge*De,-Qe+pt*De,st*De],pe*3),Y[pe]=Oe(Je,4)*100,J[pe]=4+3*Oe(Je,5)}for(let Je=0;Je<E;Je++){let pe=l+M+Je,it=Oe(Je,6)*R,nn=(Oe(Je,7)<.7?.17:.5)*Math.sqrt(Oe(Je,8)),St=qe+.2+Oe(Je,9)*(Mn+.1-qe-.2);F.set([Math.cos(it)*nn,-St,Math.sin(it)*nn],pe*3),Y[pe]=Oe(Je,10)*100,J[pe]=1,Q[pe]=1}}let j=new ti;j.setAttribute("position",new fn(F,3)),j.setAttribute("aK",new fn(Y,1)),j.setAttribute("aH",new fn(J,1)),j.setAttribute("aT",new fn(Q,1));let ve={value:1},ue=()=>{let Oe=new ro(j,new dn(Object.assign({uniforms:It(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:ve,uHell:{value:1}}),vertexShader:Nn+Fn+Wi+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(Xn).toFixed(4)}, ${Math.sin(Xn).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:_r+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},ct)));return Oe.frustumCulled=!1,Oe.renderOrder=2,Ht.add(Oe),Oe},ge=ue(),Ie=ue();return Ie.visible=!1,Ce.staubGroesse=ve,{a:ge,b:Ie}})(),ss=new Pn(new Wl(150,40,20),new dn({side:Ii,depthWrite:!1,depthTest:!1,blending:As,transparent:!0,uniforms:It(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Nn+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));if(ss.renderOrder=0,ss.frustumCulled=!1,Ht.add(ss),v&&y.indexOf("nebelbild")<0)try{let l=new Hl(f?256:512,{type:Di,generateMipmaps:!1,minFilter:vi,magFilter:vi}),M=new ba,E=ss.material;M.add(ss),new Ol(1,400,l).update(ke,M),Ht.add(ss),ss.material=new dn({side:Ii,depthWrite:!1,depthTest:!1,blending:As,transparent:!0,uniforms:{tN:{value:l.texture},uNebel:Ce.uNebel},vertexShader:E.vertexShader,fragmentShader:"uniform samplerCube tN; uniform float uNebel; varying vec3 vR; void main() { gl_FragColor = vec4(textureCube(tN, vR).rgb * uNebel, 1.0); }"}),E.dispose()}catch{ss.parent!==Ht&&Ht.add(ss)}function Fd(){let l=new Pn(new Mi(1,1),new dn(Object.assign({uniforms:{uZeit:Ce.uZeit,uSp:Ce.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new tt(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Nn+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ct)));return l.frustumCulled=!1,l.renderOrder=9,Ht.add(l),l}function Id(l,M,E,h,F){let Y=l.material.uniforms,J=2*(h*3.2+36);Y.uKern.value=E,Y.uHof.value=h,Y.uPx.value=J,l.position.copy(M),l.scale.setScalar(J*F)}let al=Fd(),Fu=Fd(),wm=w(Wt,-Be,0),Pa=1,ol=new Pr;ol.position.set(P.z,-P.x,0);let ll=A(ne).map(l=>new tt(l[1]-P.z,-(l[0]-P.x))),Em=(function(){let l=new Oo(ll),M=new Gl(l,{depth:2*Pa-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-Pa+.07),M.computeVertexNormals(),M})(),Tm=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Dd=new xi(4,4,{type:Di,depthBuffer:!1}),go=new dn({transparent:!0,depthWrite:!1,depthTest:!1,side:cs,uniforms:{tHinter:{value:Dd.texture},uAufl:{value:new tt(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new oe},uZeit:Ce.uZeit,uSp:Ce.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Nn+Tm+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Am=new dn(Object.assign({side:Ii,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Tm+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},ct)),ac=new Pn(Em,go),zd=new Pn(Em,Am);ac.renderOrder=12,zd.renderOrder=8;let oc=(function(){let l=[],M=[],E=[];for(let Q=0;Q<3;Q++){let j=ll[Q],ve=ll[(Q+1)%3];E.push([j.x,j.y,Pa,ve.x,ve.y,Pa])}for(let Q=0;Q<3;Q++){let j=ll[Q];E.push([j.x,j.y,Pa,j.x,j.y,-Pa])}for(let Q=0;Q<3;Q++){let j=ll[Q],ve=ll[(Q+1)%3];E.push([j.x,j.y,-Pa,ve.x,ve.y,-Pa])}let h=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],F=[.18,.36,.54,.7,.7,.7,.82,.91,1];E.forEach((Q,j)=>{let ve=j<3?h[j]:j<6?.54:[.7,.8,.9][j-6],ue=j<3?F[j]:j<6?.7:[.8,.9,1][j-6];l.push(...Q),M.push(ve,ue)});let Y=new ti;Y.setAttribute("position",new pi(l,3)),Y.setAttribute("aL",new pi(M,1));let J=new Ma(Y,new dn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},ct)));return J.renderOrder=13,J})();ol.add(zd,ac,oc),Ht.add(ol);let cl=new ti,kd=new Float32Array((Ye+1)*2*3),Ud=new Float32Array((Ye+1)*2*3),Bd=new Float32Array((Ye+1)*2),Iu=new An;{let l=[];for(let M=0;M<Ye;M++){let E=M*2;l.push(E,E+1,E+2,E+1,E+3,E+2)}cl.setIndex(l);for(let M=0;M<=Ye;M++)q((M-.5)/(Ye-1),Iu).lerp(X,.35),Ud.set([1,.97,.92],M*6),Ud.set([Iu.r,Iu.g,Iu.b],M*6+3),Bd[M*2]=0,Bd[M*2+1]=1}cl.setAttribute("position",new fn(kd,3).setUsage(ds)),cl.setAttribute("color",new fn(Ud,3)),cl.setAttribute("aD",new fn(Bd,1));let lc=new Pn(cl,new dn(Object.assign({side:Si,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:Ce.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},ct)));lc.frustumCulled=!1,lc.renderOrder=10,Ht.add(lc);function Rm(l){for(let E=0;E<=Ye;E++){let h=l[Math.min(E,Ye-1)],F=l[Math.max(E-1,0)],Y=(E/Ye-.5)*2*.07;kd.set([h.ein[1]+Y,-h.ein[0],0],E*6);let J=(h.aus[1]+F.aus[1])/2,Q=-(h.aus[0]+F.aus[0])/2,j=E===0?h.aus[1]-(l[1].aus[1]-h.aus[1])*.5:E===Ye?F.aus[1]+(F.aus[1]-l[Ye-2].aus[1])*.5:J,ve=E===0?-h.aus[0]+(l[1].aus[0]-h.aus[0])*.5:E===Ye?-F.aus[0]-(F.aus[0]-l[Ye-2].aus[0])*.5:Q;kd.set([j,ve,0],E*6+3)}cl.attributes.position.needsUpdate=!0}Rm(Bn),go.uniforms.uEin.value.set(Bn[0].ein[1],-Bn[0].ein[0],0);let La=w((Bn[0].aus[1]+Bn[Ye-1].aus[1])/2,-(Bn[0].aus[0]+Bn[Ye-1].aus[0])/2,0),Js=new Pn(new Mi(15,15),new dn(Object.assign({uniforms:{uZeit:Ce.uZeit,uSp:Ce.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Nn+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},ct)));Js.position.copy(La),Js.frustumCulled=!1,Js.renderOrder=14,Ht.add(Js);let Ls=new Pn(new Mi(56,56),new dn(Object.assign({side:Si,uniforms:{uSp:Ce.uSp,uZeit:Ce.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Nn+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},ct)));Ls.position.copy(La),Ls.frustumCulled=!1,Ls.renderOrder=14,Ht.add(Ls);let Cm=[ac,Js,Ls];function ux(l){let M=[];for(let E=0;E<Ye;E++)M.push(me(l,N(Zt(E)))||Bn[E]);fo(M,un),ce.needsUpdate=!0,we.needsUpdate=!0,Rm(M)}let hx=new uu,Du=null;function fx(){return Du||(Du=new Promise(function(l){try{let M=navigator.userAgent,E=/^((?!chrome|android).)*safari/i.test(M),h=E?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||E&&h<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(F){let Y=document.createElement("canvas");Y.width=1,Y.height=2;let J=Y.getContext("2d");J.drawImage(F,0,0);let Q=J.getImageData(0,0,1,1).data;l(Q[2]>200&&Q[0]<50)},function(){l(!1)})}catch{l(!1)}}),Du)}function zu(l,M){let E=new Oi;E.colorSpace=ui,E.anisotropy=4;let h=function(){let J=function(){try{ke.initTexture(E)}catch{}};window.requestIdleCallback?requestIdleCallback(J,{timeout:1500}):setTimeout(J,60)},F=function(){hx.load(l,function(J){E.image=J.image,E.flipY=!0,E.needsUpdate=!0,h()})},Y=function(){fx().then(function(J){if(!J){F();return}fetch(l).then(function(Q){if(!Q.ok)throw new Error(Q.status);return Q.blob()}).then(function(Q){return createImageBitmap(Q,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(Q){E.image=Q,E.flipY=!1,E.needsUpdate=!0,h()}).catch(F)})};return M>0?setTimeout(Y,M):Y(),E}let ul=new us(new Uint8Array([6,7,10,255]),1,1);ul.needsUpdate=!0,pn.forEach(function(l){let M=new Pr;M.position.set(Wt,-l.s,0),Ht.add(M);let E=new Pn(new Mi(l.b,l.h),new dn({transparent:!0,depthWrite:!1,depthTest:!1,blending:lo,blendSrc:Sa,blendDst:Ts,uniforms:{uBild:{value:ul},uBild2:{value:ul},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:Ce.uZeit,uSp:Ce.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Nn+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));E.renderOrder=15,E.frustumCulled=!1;let h=new Pn(new Mi(l.b+5,l.h+5),new dn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new tt(l.b/(l.b+5),l.h/(l.h+5))},uZeit:Ce.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},ct)));h.position.z=-.08,h.renderOrder=2,h.frustumCulled=!1,M.add(h,E);let F=new Pn(Ls.geometry,Ls.material.clone());F.position.z=-.12,F.renderOrder=14,F.frustumCulled=!1,F.visible=!1,M.add(F),l.ring=F,l.moment=-99,l.gruppe=M,l.flaeche=E.material.uniforms,l.schein=h.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let Nd=["hero",1,2,4,5].map(l=>"bilder/ref-eh-"+l+".webp"),Fa=[],ku=0,Uu=0,dx=Ue?ul:zu(Nd[0]);pn[0].flaeche.uBild.value=dx;let px=Ue?ul:zu("bilder/ref-golf-film.webp");pn[1].flaeche.uBild.value=px;let br=null,cc=null;function mx(){br||(br=document.createElement("video"),br.muted=!0,br.loop=!0,br.playsInline=!0,br.setAttribute("playsinline",""),br.preload="auto",br.src="bilder/ref-golf-film.mp4",br.addEventListener("playing",function(){cc||(cc=new jc(br),cc.colorSpace=ui,pn[1].flaeche.uBild2.value=cc)}))}let Mr,Zi,vo;if(v){ke.toneMapping=Rs;let l=new qs,M="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",E=(pe,it)=>new dn({uniforms:pe,vertexShader:M,fragmentShader:it,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=pe=>new xi(4,4,{type:Di,depthBuffer:pe,minFilter:vi,magFilter:vi,generateMipmaps:!1}),F=h(!0);F.samples=Nt[$t].ms||0;let Y=7,J=[.33,.8,.56,.32,.35,.11,.21],Q=1.04,j=[],ve=[],ue=Nt[$t].ms?0:1;for(let pe=0;pe<Y;pe++)j.push(h(!1)),pe<Y-1&&ve.push(h(!1));let ge=E({tBild:{value:F.texture},uSchwelle:{value:.6},uWeich:{value:.38},uT:{value:new tt}},`uniform sampler2D tBild; uniform float uSchwelle; uniform float uWeich; uniform vec2 uT; varying vec2 vUv;
      vec3 heil(vec3 c) { return vec3(c.r >= 0.0 && c.r < 6.0e4 ? c.r : 0.0, c.g >= 0.0 && c.g < 6.0e4 ? c.g : 0.0, c.b >= 0.0 && c.b < 6.0e4 ? c.b : 0.0); }
      vec3 hell(vec2 o) { vec3 c = heil(texture2D(tBild, vUv + o).rgb); return c * smoothstep(uSchwelle, uSchwelle + uWeich, dot(c, vec3(.2126729, .7151522, .072175))); }
      void main() { gl_FragColor = vec4((hell(-uT) + hell(uT) + hell(vec2(uT.x, -uT.y)) + hell(vec2(-uT.x, uT.y))) * .25, 1.0); }`),Ie=E({tBild:{value:null},uT:{value:new tt}},`uniform sampler2D tBild; uniform vec2 uT; varying vec2 vUv;
      void main() { vec3 s = texture2D(tBild, vUv).rgb * 4.0 + texture2D(tBild, vUv - uT).rgb + texture2D(tBild, vUv + uT).rgb
        + texture2D(tBild, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tBild, vUv + vec2(-uT.x, uT.y)).rgb; gl_FragColor = vec4(s * .125, 1.0); }`),Oe=E({tKlein:{value:null},tEbene:{value:null},uT:{value:new tt},uGew:{value:1},uGewKlein:{value:1}},`uniform sampler2D tKlein; uniform sampler2D tEbene; uniform vec2 uT; uniform float uGew; uniform float uGewKlein; varying vec2 vUv;
      void main() { vec3 s = texture2D(tKlein, vUv + vec2(uT.x * 2.0, 0.0)).rgb + texture2D(tKlein, vUv - vec2(uT.x * 2.0, 0.0)).rgb
        + texture2D(tKlein, vUv + vec2(0.0, uT.y * 2.0)).rgb + texture2D(tKlein, vUv - vec2(0.0, uT.y * 2.0)).rgb
        + 2.0 * (texture2D(tKlein, vUv + uT).rgb + texture2D(tKlein, vUv - uT).rgb + texture2D(tKlein, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tKlein, vUv + vec2(-uT.x, uT.y)).rgb);
        gl_FragColor = vec4(s * (uGewKlein / 12.0) + uGew * texture2D(tEbene, vUv).rgb, 1.0); }`),Qe=E({tBild:{value:F.texture},tSchein:{value:ve[ue].texture},uTS:{value:new tt(1,1)},uStaerke:{value:.5},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},`uniform sampler2D tBild; uniform sampler2D tSchein; uniform vec2 uTS; uniform float uStaerke; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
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
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`);Zi={strength:.5},vo={uniforms:Qe.uniforms};let Je=1;Mr={setPixelRatio(pe){Je=pe},glaettung(pe){F.samples!==pe&&(F.samples=pe,F.dispose()),ue=pe?0:1},setSize(pe,it){let nn=Math.max(2,Math.round(pe*Je)),St=Math.max(2,Math.round(it*Je));F.setSize(nn,St),ge.uniforms.uT.value.set(1/nn,1/St),Mr.w=nn,Mr.h=St;for(let De=0;De<Y;De++){let Ge=Math.max(2,Math.round(nn*on/(2<<De))),pt=Math.max(2,Math.round(St*on/(2<<De)));j[De].setSize(Ge,pt),ve[De]&&ve[De].setSize(Ge,pt)}},render(){if(ke.setRenderTarget(F),ke.render(Ht,Et),y.indexOf("schein")<0){l.material=ge,ge.uniforms.uT.value.set(ue/Mr.w,ue/Mr.h),ke.setRenderTarget(j[ue]),l.render(ke),l.material=Ie;for(let pe=ue+1;pe<Y;pe++)Ie.uniforms.tBild.value=j[pe-1].texture,Ie.uniforms.uT.value.set(1/j[pe-1].width,1/j[pe-1].height),ke.setRenderTarget(j[pe]),l.render(ke);l.material=Oe;for(let pe=Y-2;pe>=ue;pe--){let it=pe===Y-2?j[Y-1]:ve[pe+1],nn=Oe.uniforms;nn.tKlein.value=it.texture,nn.tEbene.value=j[pe].texture,nn.uT.value.set(.5/it.width,.5/it.height),nn.uGew.value=ue&&pe===1?Q:J[pe],nn.uGewKlein.value=pe===Y-2?J[Y-1]:1,ke.setRenderTarget(ve[pe]),l.render(ke)}Qe.uniforms.uStaerke.value=Zi.strength,Qe.uniforms.tSchein.value=ve[ue].texture,Qe.uniforms.uTS.value.set(1/ve[ue].width,1/ve[ue].height)}else Qe.uniforms.uStaerke.value=0;l.material=Qe,ke.setRenderTarget(null),l.render(ke)}}}else{let l=new xi(4,4,{type:Di,samples:f?0:4});Mr=new yd(ke,l),Mr.addPass(new _d(Ht,Et)),Zi=new ec(new tt(256,256),.5,.6,.78),Mr.addPass(Zi),(function(){let M=[1.36,2.45,3.53,4.6,5.7];Zi.separableBlurMaterials.forEach(E=>E.dispose()),Zi.separableBlurMaterials=M.map(function(E){let h=Math.ceil(E*3)+1,F=Zi.getSeperableBlurMaterial(h),Y=[];for(let J=0;J<h;J++)Y.push(Math.exp(-.5*J*J/(E*E)));return F.uniforms.gaussianCoefficients.value=Y,F}),Zi.threshold=.6,Zi.highPassUniforms.smoothWidth.value=.38})(),(function(){let M=Zi.compositeMaterial;Zi.radius=0,M.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],M.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new tt(1,1))};let E=(Y,J)=>`bik(blurTexture${Y}, vUv, uTexel[${J}])`,h=Y=>`texture2D(blurTexture${Y}, vUv)`;M.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${h(1)} + bloomFactors[1] * ${f?h(2):E(2,1)} + bloomFactors[2] * ${E(3,2)}
        + bloomFactors[3] * ${E(4,3)} + bloomFactors[4] * ${E(5,4)}); }`,M.needsUpdate=!0;let F=Zi.setSize.bind(Zi);Zi.setSize=function(Y,J){F(Math.max(8,Math.round(Y*on)),Math.max(8,Math.round(J*on))),Zi.renderTargetsVertical.forEach((Q,j)=>{M.uniforms.uTexel.value[j].set(1/Q.width,1/Q.height)})}})(),ke.toneMapping=Xl,ke.toneMappingExposure=1,Mr.addPass(new bd),vo=new Ql({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * uRand; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`}),Mr.addPass(vo),y.indexOf("schein")>=0&&(Zi.enabled=!1),y.indexOf("korn")>=0&&(vo.enabled=!1)}function gx(l){let M=l==="p",E=M?4:8,h=null,F,Y,J,Q,j,ve,ue,ge,Ie,Oe,Qe,Je=[],pe=!1,it=!1,nn=!1,St=0,De=0;try{pe=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Ge=M?.8:.5,pt=()=>pe||nn?0:Ge*(1-.8*St)*(1-.85*De),st=Re=>440*Math.pow(2,(Re-69)/12),Se=0,Jt=0,bt=0,Rn=0,$e=0,xn=0,mn=0,Zn=0,yn=0;function gn(Re,ye){let be=Math.floor(h.sampleRate*Re),at=h.createBuffer(2,be,h.sampleRate);for(let kt=0;kt<2;kt++){let Dt=at.getChannelData(kt);for(let en=0;en<be;en++)Dt[en]=(Math.random()*2-1)*(ye?Math.pow(1-en/be,ye):1)}return at}let ei={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},hi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Er=["F","C","Dm","Bb"],Tr={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},ni=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],Dr=60/76/4,$i=0,rn=0,zr="Dm",Xr=!0,ra=0,ys=0,_s=0,gi=[],sa=[38,45,50,52,57,62,64,69],Ot=[38,45,50,54,57,62,64,69],_i=[38,45,50,54,57,62,66,69],mt=[33,45,52,57,61,64,69,73],ci=[_i,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],mt],zt=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Pe=0,ut=0,ri=0,$n=2.5,W=-1,He=0,et=0,In=0,vn=0,Ci=0,qt=0,En=M?ei.Dm.pad:sa;function fi(){let Re=window.AudioContext||window.webkitAudioContext;if(!Re)return!1;h=(function(){try{return new Re(f?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new Re}})(),F=h.createGain(),F.gain.value=0;let ye=h.createDynamicsCompressor();ye.threshold.value=-16,ye.ratio.value=4,ye.attack.value=.01,ye.release.value=.3,J=h.createAnalyser(),J.fftSize=1024,F.connect(ye),ye.connect(J),J.connect(h.destination),Y=h.createConvolver(),Y.buffer=gn(4.2,2.4);let be=h.createGain();be.gain.value=.55,Y.connect(be),be.connect(F),j=h.createBiquadFilter(),j.type="lowpass",j.frequency.value=220,j.Q.value=.4,j.connect(F),j.connect(Y),Q=h.createGain(),Q.gain.value=1,Q.connect(j),ve=h.createOscillator(),ve.frequency.value=5,ue=h.createGain(),ue.gain.value=0,ve.connect(ue),ue.connect(Q.gain),ve.start();for(let Dt=0;Dt<E;Dt++){let en=h.createGain();en.gain.value=0,en.connect(Q);let wn=[-6,7].map(function(kn){let Ti=h.createOscillator();return Ti.type="sawtooth",Ti.frequency.value=st(En[Dt]),Ti.detune.value=kn+(Dt-E/2)*1.3,Ti.connect(en),Ti.start(),Ti}),Kt=h.createOscillator(),ae=h.createGain();Kt.frequency.value=.05+Dt*.021,ae.gain.value=.008,Kt.connect(ae),ae.connect(en.gain),Kt.start(),Je.push({g:en,os:wn})}Qe=gn(2,0);let at=h.createBufferSource();at.buffer=Qe,at.loop=!0,Ie=h.createBiquadFilter(),Ie.type="bandpass",Ie.frequency.value=500,Ie.Q.value=.7,ge=h.createGain(),ge.gain.value=0,at.connect(Ie),Ie.connect(ge),ge.connect(F),ge.connect(Y);let kt=h.createBiquadFilter();return kt.type="highpass",kt.frequency.value=4200,Oe=h.createGain(),Oe.gain.value=0,at.connect(kt),kt.connect(Oe),Oe.connect(F),Oe.connect(Y),at.start(),!0}function _n(Re,ye,be){En=Re,Je.forEach((at,kt)=>at.os.forEach(Dt=>Dt.frequency.setTargetAtTime(st(Re[kt]),be,ye)))}function Ee(Re,ye,be){Je.forEach((at,kt)=>at.g.gain.setTargetAtTime(Re[kt]||0,be,ye))}function Le(Re,ye,be,at,kt,Dt,en){if(!it||pe||!(ye>0))return;let wn=Math.max(h.currentTime,be||0),Kt=st(Re),ae=at||1.6,kn=kt||.006,Ti=h.createGain();Ti.gain.setValueAtTime(1e-4,wn),Ti.gain.exponentialRampToValueAtTime(ye,wn+kn),Ti.gain.exponentialRampToValueAtTime(1e-4,wn+kn+ae);let Zr=h.createBiquadFilter();Zr.type="lowpass",Zr.frequency.value=Math.min(9e3,Kt*(Dt||4)),Zr.Q.value=.3,Zr.connect(Ti);let Va=h.createOscillator();Va.type=en||"triangle",Va.frequency.value=Kt,Va.connect(Zr);let Ns=h.createOscillator(),Ar=h.createGain();Ns.type="sine",Ns.frequency.value=Kt*2,Ar.gain.value=.16,Ns.connect(Ar),Ar.connect(Zr);let Yn=Ti;if(h.createStereoPanner){let te=h.createStereoPanner();te.pan.value=Math.random()-.5,Ti.connect(te),Yn=te}let Eo=h.createGain();Eo.gain.value=.55,Yn.connect(Eo),Eo.connect(F),Yn.connect(Y),Va.start(wn),Ns.start(wn),Va.stop(wn+kn+ae+.1),Ns.stop(wn+kn+ae+.1)}function ht(Re,ye,be,at){if(!it||pe||!(ye>0))return;let kt=Math.max(h.currentTime,be||0),Dt=h.createOscillator(),en=h.createGain();Dt.type="sine",Dt.frequency.value=st(Re),en.gain.setValueAtTime(1e-4,kt),en.gain.exponentialRampToValueAtTime(ye,kt+.012),en.gain.exponentialRampToValueAtTime(1e-4,kt+at),Dt.connect(en),en.connect(F),Dt.start(kt),Dt.stop(kt+at+.1)}function Sn(Re,ye,be,at,kt,Dt,en){if(!it||pe||!(Re>0))return;let wn=Math.max(h.currentTime,ye||0),Kt=en||.01,ae=h.createBufferSource(),kn=h.createBiquadFilter(),Ti=h.createGain();ae.buffer=Qe,ae.loop=!0,kn.type=at,kn.frequency.value=kt,kn.Q.value=Dt||.7,Ti.gain.setValueAtTime(1e-4,wn),Ti.gain.exponentialRampToValueAtTime(Re,wn+Kt),Ti.gain.exponentialRampToValueAtTime(1e-4,wn+Kt+be),ae.connect(kn),kn.connect(Ti),Ti.connect(F),Ti.connect(Y),ae.start(wn),ae.stop(wn+Kt+be+.1)}function Jn(){if(pe||!h&&!fi())return!1;if(h.state==="suspended"&&h.resume(),!it){it=!0,F.gain.setTargetAtTime(pt(),h.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Qt(){return Se<=1?"Dm":Se===2?"As":Se===3?hi[bt]:Se===4?"Cs":Er[Math.floor(Math.max(0,_s-1)/2)%4]}function aa(Re){let ye=rn%16;ye===0&&Se===5&&_s++;let be=Qt();(be!==zr||Xr)&&(zr=be,Xr=!1,_n(ei[zr].pad,.012,Re));let at=ei[zr],kt=1-xn;if(gi.length){let Dt=gi.shift();Le(Dt[0],Dt[1],Re,Dt[2]),Dt[3]&&Le(Dt[3],Dt[1]*.5,Re+Dr,Dt[2])}else if(ra>0&&Se<=2){ra--;let Dt=x(Math.floor(Jt*ni.length)+[0,1,0,2][ys++%4]-1,0,ni.length-1);Le(ni[Dt],.05+.04*Jt,Re,1.1)}if(Se===0)ye%8===0&&Math.random()<.5&&Le(at.toene[Math.floor(Math.random()*4)],.04,Re,2.6);else if(Se===1)ye%8===0&&!ra&&Math.random()<.5&&Le(at.toene[Math.floor(Math.random()*3)]-12,.04,Re,2.4);else if(Se===2)ye%4===0&&Le(ye%8?69:57,.03+.05*$e,Re,.9),ye%8===0&&ht(33,.08+.1*$e,Re,.8);else if(Se===3||Se===4){(ye===0||ye===8)&&ht(at.pad[0]<34?at.pad[0]+12:at.pad[0],.12+.012*bt,Re,1.4);let Dt=Se===4&&Rn>.5&&mn>.2;if(mn>.06?Dt||ye%2===0:ye%4===0&&Math.random()<.6){let en=ys++;Le(at.toene[[0,1,2,3,2,1][en%6]]+(Se===4&&en%12>5?12:0),(.028+.03*mn)*(1+.5*Rn),Re,1)}Se===4&&ye%4===0&&ht(36,.05+.12*Rn,Re,.5)}else{(ye===0||ye===8||ye===14)&&ht(at.pad[0]+12,(ye===14?.1:.16)*(.4+.6*kt),Re,1.3),(ye===0||ye===8)&&mn>.05&&ht(31,.16*Math.min(1,mn*2)*kt,Re,.22);let Dt=ys++;if((mn>.06?ye%2===0:ye%4===0)&&Le(at.toene[[0,2,1,3,2,1,3,2][Dt%8]]+(Dt%16>7?12:0),(.022+.03*mn)*(.3+.7*kt),Re,1.1),ye===0||ye===8){let en=Tr[zr];en&&Le(en[Math.max(0,_s-1)%2*2+(ye?1:0)],.05*(.5+.5*kt),Re,2.6,.03,3)}}rn++}function oa(Re,ye){if(Zn+=Re,Zn>.15){Zn=0;let be=Se===0?240:Se===1?240+420*Jt:Se===2?700+500*$e:Se===3?900+150*bt:Se===4?2100+1500*Rn:500+2900*(1-.75*xn),at=Se<=1?.6+.3*Jt:Se===2?.95:Se===3?.8+.04*bt:Se===4?1.1+.2*Rn:1.15-.45*xn;j.frequency.setTargetAtTime(be+2400*yn,ye,.4),Ee([.1,.085,.075,.065].map(kt=>kt*at),.6,ye)}for($i<ye-.5&&($i=ye+.02);$i<ye+.14;)aa($i),$i+=Dr}function bs(Re,ye){let be=Se===4?d(.93,1,Rn):0;if(qt-=Re,Se===5){if(In+=et,In>1e3&&qt<=0){In=0,Pe=(Pe+1)%ci.length;let kt=1-.7*xn;ht(ci[Pe][0]+12,.12*kt,ye,1.8),Le(ci[Pe][7]+12,.04*kt,ye,3,.08,3),yn=Math.max(yn,.25*kt)}}else In=0;Se===5||Se===3?(vn+=et,vn>130&&(vn=0,Le(En[2+[0,2,1,3,2,4,3,5][Ci++%8]]+12,(.018+.03*mn)*(1-.6*xn)*(Se===3?.7:1),ye,1.8,.02,3))):vn=0;let at=Se<=2?sa:Se===3?bt>=5?_i:bt>=2?Ot:sa:Se===4?mt:ci[Pe];if(at!==En&&_n(at,.015,ye),Zn+=Re,Zn>.12){Zn=0;let kt=Se===2||Se===4?1:.72+.6*mn,Dt=[.085,.075,.07,.06,.055,.05,.045,.04],en=Dt.map(function(Kt,ae){let kn=Se===0?ae<2?.5:0:Se===1?ae<2?.5+.3*Jt:x(Jt*7-(ae-2),0,1)*.9:Se===2?1+.15*$e:Se===3?1+.05*bt:Se===4?(1.25+.35*Rn)*(1-.75*be):(1.2-.6*xn)*(ae>5?.8:1);return Kt*kn*kt});Ee(en,Se===4?.25:.4,ye);let wn=Se===0?200:Se===1?200+700*Jt:Se===2?950+400*$e:Se===3?1100+170*bt:Se===4?(2400+2200*Rn)*(1-.6*be):600+2200*(1-.7*xn);j.frequency.setTargetAtTime(wn*.6*(.8+.55*mn)+1300*yn,ye,Se===4?.2:.35),ue.gain.setTargetAtTime(Se===4?.3*Rn*(1-be):0,ye,.2),ve.frequency.setTargetAtTime(5+5*Rn,ye,.3),Oe.gain.setTargetAtTime(Se===4?.02*Rn*(1-be):Se===5?.005*(1-xn):0,ye,.3)}Se===4&&(ri-=Re,ri<=0&&(ri=.62-.36*Rn,ht(33,(.06+.16*Rn)*(1-be),ye,.28))),$n-=Re,$n<=0&&Se!==4&&Se!==2&&($n=Se===5?2+Math.random()*3:3.5+Math.random()*4,Le(En[3+Math.floor(Math.random()*5)]+12,(Se===5?.028:.018)*(1-.5*xn),ye,3.2,.12,3))}return{start:Jn,laeuft:()=>it&&!pe,aus:()=>pe,schalte(){pe=!pe;try{sessionStorage.setItem("lw-ton",pe?"aus":"an")}catch{}return pe?(h&&F.gain.setTargetAtTime(0,h.currentTime,.15),it=!1):Jn(),!pe},takt(Re,ye,be,at,kt){if(!it||pe)return;let Dt=h.currentTime;Math.abs((kt||0)-St)>.02&&(St=kt||0,nn||F.gain.setTargetAtTime(pt(),Dt,2.2)),Se=at?5:ye<O.ideen[0]?0:ye<O.ring[0]?1:ye<O.zuend?2:ye<O.linie?3:4,ye<O.loesungen-.02?bt=0:ye>=O.linie&&(bt=8),ye<O.ideen[0]?Jt=0:ye>=O.ring[0]&&(Jt=1),Rn=d(O.linie,We,ye),$e=d(O.ring[0],O.zuend,ye),xn=d(.84,.97,ye);let en=Math.min(1,Math.abs(be)*9);if(mn+=(en-mn)*(1-Math.exp(-Re*4)),yn*=Math.exp(-Re*.55),ge.gain.setTargetAtTime(en*(M?.06:.1),Dt,.12),Ie.frequency.setTargetAtTime(350+en*1500,Dt,.2),!He){let wn=document.querySelector(".lw-weg");He=Math.max(4e3,(wn?wn.offsetHeight:0)-innerHeight)}et=W<0?0:Math.abs(ye-W)*He,W=ye,M?oa(Re,Dt):bs(Re,Dt)},ereignis(Re,ye){if(!it||pe)return;let be=h.currentTime;if(M)if(Re==="idee")Jt=x(ye,0,1);else if(Re==="wunsch"){let at=x(Math.floor(Jt*ni.length),0,ni.length-1);Sn(.05,be,.035,"bandpass",2600,1,.003),Le(ni[at],.095,be,2.2,.004),Le(ni[at]+7,.045,be+.09,2.2)}else if(Re==="ring")Xr=!0,Le(69,.07,be,3,.05),Le(76,.04,be+.1,2.8,.05);else if(Re==="enger")Sn(.035,be,1,"bandpass",1400,.8,2.2);else if(Re==="zuenden2")Se=3,bt=0,rn=0,$i=be+.03,Xr=!0,ht(34,.42,be,2.4),ht(46,.2,be,2),Sn(.1,be,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((at,kt)=>Le(at,.07,be+.035*kt,3.4)),yn=.4;else if(Re==="muendung"){bt=Math.max(bt,Math.min(8,ye+1)),Xr=!0;let at=ei[hi[bt]];Le(at.toene[3]+12,.055,be,2.6,.02),ht(at.pad[0]<34?at.pad[0]+12:at.pad[0],.14,be,1.6)}else if(Re==="bruch")Se=5,_s=0,rn=0,$i=be+.03,Xr=!0,ys=0,ht(29,.5,be,3.2),ht(41,.3,be,2.8),Sn(.12,be,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((at,kt)=>Le(at,.075,be+.03*kt,4.2)),yn=1;else if(Re==="bahn")gi.length<4&&gi.push([[65,67,69,72,74,77,81][ye%7],.06,2.2]);else if(Re==="werk"){let at=ei[zr];ht(at.pad[0]+12,.25,be,2.2),Sn(.05,be,2,"highpass",2500,.5,.25),at.toene.concat([at.toene[0]+12,at.toene[2]+12]).forEach((kt,Dt)=>Le(kt+12,.055,be+.04*Dt,3.6)),yn=.5}else Re==="welle"?gi.length<3&&gi.push([ei[zr].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Re==="zuenden"?(Le(74,.09,be,2.6),Le(81,.05,be+.12,2.4)):Re==="funke"?(Le(62,.08,be,2.6),Le(69,.06,be+.14,2.6),Le(74,.05,be+.28,2.8)):Re==="feld"?(Le(77,.04,be,2.4),Le(81,.03,be+.12,2.4)):Re==="tipp"&&Le([72,74,77,79,81,84][ye%6],.018,be,.7);else if(Re==="idee")Jt=x(ye,0,1);else if(Re==="wunsch"){let at=zt[x(Math.floor(Jt*zt.length),0,zt.length-1)];Sn(.05,be,.035,"bandpass",2600,1,.003),Le(at,.09,be,2.6,.006,3),Le(at+7,.04,be+.08,2.4,.01,3),Q.gain.setTargetAtTime(1.18,be,.03),Q.gain.setTargetAtTime(1,be+.09,.22)}else Re==="ring"?(Le(69,.05,be,3.6,.45,2.5),Le(76,.03,be+.1,3.4,.5,2.5)):Re==="enger"?Sn(.05,be,1,"bandpass",1400,.8,2.2):Re==="zuenden2"?(ht(26,.5,be,2.6),ht(38,.3,be,2.2),Sn(.14,be,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((at,kt)=>Le(at,.05,be+.02*kt,4,.15,2.5)),yn=.5):Re==="muendung"?(bt=Math.max(bt,Math.min(8,ye+1)),Le([62,64,66,69,71,74,76,78][ye%8],.055,be,3.2,.18,2.5),ht(38,.1,be,1.6)):Re==="bruch"?(Se=5,Pe=0,ut=0,ht(26,.6,be,3.6),ht(38,.35,be,3.2),Sn(.07,be,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((at,kt)=>Le(at,.05,be+.015*kt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(at=>Le(at[0],.075,be+at[1],at[2],.07,3.5)),yn=1):Re==="bahn"?(Pe=[0,2,1,3,0,2,3][ye%7],qt=2.5,In=0,ht(ci[Pe][0]+12,.16,be,2),Sn(.03,be,1.2,"highpass",2200,.5,.15),Le([62,66,69,74,78,81,86][ye%7],.06,be,2.8,.05,3),Le(ci[Pe][5]+12,.035,be+.12,2.6,.05,3),yn=Math.max(yn,.4)):Re==="werk"?(Pe=0,qt=4,In=0,ht(26,.42,be,3),ht(38,.3,be,2.6),Sn(.05,be,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((at,kt)=>Le(at,.045,be+.015*kt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(at=>Le(at[0],.06,be+at[1],at[2],.07,3.5)),yn=.8):Re==="welle"?Le(En[4+Math.floor(Math.random()*4)]+12,.035,be,2.6,.06,2.5):Re==="zuenden"?(Le(74,.06,be,2.8,.02,3),Le(81,.03,be+.1,2.6,.02,3)):Re==="funke"?(Le(62,.05,be,3,.05,3),Le(69,.04,be+.15,3,.05,3),Le(74,.035,be+.3,3,.05,3)):Re==="feld"?(Le(74,.03,be,2.4,.03,3),Le(81,.02,be+.12,2.4,.03,3)):Re==="tipp"&&Le([74,76,78,81,83,86][ye%6],.014,be,.7,.02,2.5)},ducke(Re){nn=Re,h&&it&&F.gain.setTargetAtTime(pt(),h.currentTime,Re?.25:.8)},pegel(){if(!J)return 0;let Re=new Float32Array(J.fftSize);J.getFloatTimeDomainData(Re);let ye=0;for(let be=0;be<Re.length;be++)ye+=Re[be]*Re[be];return Math.sqrt(ye/Re.length)},zustand(){return h?h.state:"keiner"},leiser(){return St},stille(Re){Math.abs(Re-De)<.01||(De=Re,h&&it&&!nn&&F.gain.setTargetAtTime(pt(),h.currentTime,.6))},stilleWert(){return De}}}let hn=s==="p"||s==="q"?gx(s):(function(l){let M=/^s[2-5]$/.test(l)?+l[1]:0,E=M>=2;E&&(l="s");let h=null,F,Y,J,Q,j=[],ve,ue,ge=!1,Ie=!1,Oe=!1,Qe=0,Je=0,pe=0,it=0,nn=1.5;try{ge=sessionStorage.getItem("lw-ton")==="aus"}catch{}let St=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],De=l==="x"||l==="y",Ge=l==="v"||l==="w"||De,pt=l==="z"||l==="zz",st=l==="zz",Se=/^z[1-4]$/.test(l),Jt=Se?+l[1]:0,bt=l==="x"||pt?"t":l==="y"?"w":Se?["t","u","w","v"][Jt-1]:l,Rn=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:bt==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:bt==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:bt==="t"?[St[2],St[3],St[0],St[1]]:bt==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:St,$e=bt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:bt==="u"||bt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],xn=bt==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:bt==="u"||bt==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],mn=bt==="t"?41:bt==="w"?40:38,Zn=bt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:bt==="u"||bt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],yn=1,gn=0,ei=null,hi=-1,Er=null,Tr=null,ni=0,Dr=l==="s"||l==="t"||l==="u"||Ge||pt||Se,$i=l==="r"||Dr,rn=1,zr=.55,Xr=0,ra=0,ys=-1,_s=[],gi=()=>ge||Oe?0:zr*(1-.8*Qe)*(1-.85*Xr)*(1-.75*ni)*(1-.65*ra),sa={};function Ot(u,m){let g=u+"/"+(m||0);if(sa[g])return sa[g];let _=Math.floor(h.sampleRate*u),S=sa[g]=h.createBuffer(2,_,h.sampleRate);for(let T=0;T<2;T++){let C=S.getChannelData(T);for(let U=0;U<_;U++)C[U]=(Math.random()*2-1)*(m?Math.pow(1-U/_,m):1)}return S}function _i(){let u=window.AudioContext||window.webkitAudioContext;if(!u)return!1;h=(function(){try{return new u(f?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new u}})(),F=h.createGain(),F.gain.value=0;let m=h.createDynamicsCompressor();m.threshold.value=-16,m.ratio.value=4,m.attack.value=.01,m.release.value=.3,Q=h.createAnalyser(),Q.fftSize=1024,F.connect(m),m.connect(Q),Q.connect(h.destination),J=h.createConvolver(),J.buffer=Ot(f?2.4:3.8,2.6);let g=h.createGain();g.gain.value=.6,J.connect(g),g.connect(F),Y=h.createBiquadFilter(),Y.type="lowpass",Y.frequency.value=230,Y.Q.value=.5,Y.connect(F),Y.connect(J),Rn[0].forEach(function(S,T){let C=h.createGain();C.gain.value=0,C.connect(Y);let U=[-7,6].map(function(ie){let se=h.createOscillator();return se.type="sawtooth",se.frequency.value=S,se.detune.value=ie+(T-2)*1.5,se.connect(C),se.start(),se}),K=h.createOscillator(),ee=h.createGain();K.frequency.value=.05+T*.023,ee.gain.value=.012,K.connect(ee),ee.connect(C.gain),K.start(),j.push({g:C,os:U})});let _=h.createBufferSource();return _.buffer=Ot(2,0),_.loop=!0,ue=h.createBiquadFilter(),ue.type="bandpass",ue.frequency.value=500,ue.Q.value=.7,ve=h.createGain(),ve.gain.value=0,_.connect(ue),ue.connect(ve),ve.connect(F),ve.connect(J),_.start(),ei=Ot(.05,1.5),$i&&(Er=Ot(.3,2),Tr=Ot(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(S=>Ot(S[0],S[1])),!0}function mt(u,m,g,_,S){if(!Ie||ge)return;let T=h.currentTime+(g||0),C=_||2.4;u*=rn;let U=h.createGain();U.gain.setValueAtTime(0,T),U.gain.linearRampToValueAtTime(m,T+.008),U.gain.exponentialRampToValueAtTime(1e-4,T+C);let K=h.createOscillator();K.type="sine",K.frequency.value=u,K.connect(U);let ee=h.createOscillator(),ie=h.createGain();ee.type="sine",ee.frequency.value=u*2.76,ie.gain.value=.22,ee.connect(ie),ie.connect(U);let se=U;S&&(se=h.createGain(),U.connect(se),S.push({g:se,von:T,bis:T+C}));let Z=se;if(h.createStereoPanner){let dt=h.createStereoPanner();dt.pan.value=Math.random()*1.4-.7,se.connect(dt),Z=dt}let Ve=h.createGain();Ve.gain.value=.45,Z.connect(Ve),Ve.connect(F),Z.connect(J),K.start(T),ee.start(T),K.stop(T+C+.1),ee.stop(T+C+.1)}function ci(u,m){if(!Ie||ge)return;let g=h.currentTime;mt(u,m,0,1.1),u<900&&mt(u*2,m*.5,0,.8);let _=h.createBufferSource(),S=h.createBiquadFilter(),T=h.createGain();_.buffer=ei,S.type="bandpass",S.frequency.value=2600,S.Q.value=1,T.gain.setValueAtTime(m*1.1,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.04),_.connect(S),S.connect(T),T.connect(F),_.start(g)}let zt=u=>440*Math.pow(2,(u-69)/12)*rn,Pe=u=>Math.max(h.currentTime,u||0),ut=Se?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][Jt-1]:bt==="v"?[43,40,36,38]:bt==="w"?[45,49,50,52]:bt==="t"?[41,36,38,34]:bt==="u"?[38,36,43,45]:[38,34,41,36],ri=[38,41,43,45],$n=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],W=60/(Se?[92,100,112,76][Jt-1]:bt==="u"?104:bt==="w"?80:92)/2,He=0,et=0,In=0,vn=0,Ci=0,qt=0,En=0,fi=-1,_n=0,Ee=0,Le=0,ht=0,Sn=0,Jn=-1,Qt=-1,aa=0,oa=0,bs=0,Re=0,ye=0,be=0,at=0,kt=0,Dt=0,en=[],wn=!1;function Kt(u,m){pe=u;let g=Pe(m);j.forEach((_,S)=>_.os.forEach(function(T){T.frequency.cancelScheduledValues(g),T.frequency.setTargetAtTime(Rn[u][S]*rn,g,.04)}))}function ae(u,m,g,_,S,T){if(en.length>40){let dt=h?h.currentTime:0;en=en.filter(jt=>jt.bis>dt)}if(!Ie||ge||!(m>0))return;m*=2.8;let C=Pe(g),U=zt(u),K=S||.07,ee=Math.max(.2,_||1.2),ie=h.createGain();ie.gain.setValueAtTime(1e-4,C),ie.gain.linearRampToValueAtTime(m,C+K),ie.gain.setTargetAtTime(m*.7,C+K,.35),ie.gain.setTargetAtTime(1e-4,C+ee,.18);let se=h.createBiquadFilter();se.type="lowpass",se.Q.value=.4,se.frequency.value=Math.min(T?3200:2400,U*(T||3.2)),se.connect(ie),[[U,"sawtooth",.5],[U,"triangle",.6],[U/2,"triangle",.45]].forEach(function(dt){let jt=h.createOscillator(),Tn=h.createGain();jt.type=dt[1],jt.frequency.value=dt[0],Tn.gain.value=dt[2],jt.connect(Tn),Tn.connect(se),jt.start(C),jt.stop(C+ee+1.3)});let Z=h.createGain();ie.connect(Z),en.push({g:Z,von:C,bis:C+ee+1.4});let Ve=h.createGain();Ve.gain.value=.5,Z.connect(Ve),Ve.connect(F),Z.connect(J)}function kn(u){en.forEach(m=>{m.bis>u&&m.g.gain.setTargetAtTime(0,u,.045)}),en=[]}let Ti=f?.45:.25,Zr=[],Va=0,Ns=-9;function Ar(u,m,g){if(!(m<h.currentTime+.03)&&(Zr.push({g:u,von:m,bis:g}),Zr.length>120)){let _=h.currentTime;Zr=Zr.filter(S=>S.von>_)}}function Yn(u){Zr.forEach(function(m){m.von>u+.012&&(m.g.gain.cancelScheduledValues(u),m.g.gain.setValueAtTime(0,u))}),Zr=[],en=en.filter(function(m){return m.von>u+.012?(m.g.gain.cancelScheduledValues(u),m.g.gain.setValueAtTime(0,u),!1):!0})}function Eo(u){for(Re<u-.5&&(Re=u+.02);Re<u-.06;)ye%8===0&&(ye>>3)%4===0&&be++,ye++,Re+=W;for(;Re<u+Ti;)(Se?L2:pt?S2:De?_2:Ge?v2:l==="t"?f2:l==="u"?p2:E?B2:c2)(Re),Re+=W}function te(u,m,g){if(!Ie||ge||!(m>0))return;m*=1.3;let _=Pe(g),S=zt(u),T=h.createOscillator(),C=h.createOscillator(),U=h.createGain(),K=h.createGain();T.type="sine",T.frequency.value=S,C.type="sine",C.frequency.value=S*2,U.gain.value=.5,C.connect(U),U.connect(K),T.connect(K),K.gain.setValueAtTime(1e-4,_),K.gain.exponentialRampToValueAtTime(m,_+.005),K.gain.exponentialRampToValueAtTime(1e-4,_+1.1);let ee=h.createGain();ee.gain.value=.4,K.connect(F),K.connect(ee),ee.connect(J),T.start(_),C.start(_),T.stop(_+1.2),C.stop(_+1.2);let ie=h.createBufferSource(),se=h.createBiquadFilter(),Z=h.createGain();ie.buffer=Er,se.type="lowpass",se.frequency.value=260,se.Q.value=.7,Z.gain.setValueAtTime(m*1.2,_),Z.gain.exponentialRampToValueAtTime(1e-4,_+.22),ie.connect(se),se.connect(Z),Z.connect(F),ie.start(_),Ar(K,_,_+1.2),Ar(Z,_,_+.3)}function _t(u,m,g){if(!Ie||ge||!(m>0))return;m*=2.6;let _=Pe(g),S=zt(u),T=h.createGain(),C=h.createBiquadFilter();T.gain.setValueAtTime(1e-4,_),T.gain.exponentialRampToValueAtTime(m,_+.01),T.gain.exponentialRampToValueAtTime(1e-4,_+.24),C.type="lowpass",C.frequency.value=1e3,C.Q.value=.5,C.connect(T),[[S,.6],[S*2,.3]].forEach(function(K){let ee=h.createOscillator(),ie=h.createGain();ee.type="sawtooth",ee.frequency.value=K[0],ie.gain.value=K[1],ee.connect(ie),ie.connect(C),ee.start(_),ee.stop(_+.3)});let U=h.createGain();U.gain.value=.6,T.connect(U),U.connect(F),T.connect(J),Ar(T,_,_+.3)}function Kn(u,m){if(!Ie||ge||!(u>0))return;let g=Pe(m),_=h.createBufferSource(),S=h.createBiquadFilter(),T=h.createGain();_.buffer=ei,S.type="bandpass",S.frequency.value=1500,S.Q.value=.6,T.gain.setValueAtTime(u,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.045),_.connect(S),S.connect(T),T.connect(F),T.connect(J),_.start(g),Ar(T,g,g+.1)}function la(u,m,g){if(!Ie||ge)return;let _=Pe(m),S=h.createBufferSource(),T=h.createBiquadFilter(),C=h.createGain();S.buffer=Tr,S.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,C.gain.setValueAtTime(1e-4,_),C.gain.exponentialRampToValueAtTime(u,_+g),C.gain.exponentialRampToValueAtTime(1e-4,_+g+.08),S.connect(T),T.connect(C),C.connect(F),C.connect(J),S.start(_),S.stop(_+g+.2)}function Ji(u,m,g,_,S,T,C){(C||$n)[u].forEach(function(U){ae(U[0],_,m+U[1]*g,U[2]*g*.95),T&&ae(U[0]-12,_*.55,m+U[1]*g,U[2]*g*.95,.06,4.2),S&&mt(zt(U[0]+12)/rn,_*.5,Math.max(0,m+U[1]*g-h.currentTime),2.2,en)})}function i2(u,m,g,_,S,T){if(!_n){let se=document.querySelector(".lw-weg");_n=Math.max(4e3,(se?se.offsetHeight:0)-innerHeight)}let C=fi<0?0:m-fi,U=Math.abs(C)*_n,K=C>0;fi=m,En=m,He=_?5:m<O.ideen[0]?0:m<O.ring[0]?1:m<O.zuend?2:m<O.linie?3:4,m<O.loesungen-.02?et=0:m>=O.linie&&(et=8),m<O.ideen[0]?gn=0:m>=O.ring[0]&&(gn=1),In=He===4?x((m-O.linie)/(We-O.linie),0,1):0,vn=d(.84,.97,m),Ci+=(T-Ci)*(1-Math.exp(-u*4));let ee=Math.min(1,Ci*1.6);qt+=(ee-qt)*(1-Math.exp(-u*(ee>qt?5:.7))),Dr&&S<at&&(qt=Math.max(qt,.7));let ie=He===4&&!Dr?d(.93,.985,In):0;(Math.abs(ie-ni)>.03||ie===0!=(ni===0))&&(ni=ie,Oe||F.gain.setTargetAtTime(gi(),S,.08)),E&&k2(u,S,T),l==="r"?r2(U,K,S):Eo(S)}function r2(u,m,g){if(He===0||He===2)pe!==0&&g>oa&&Kt(0),aa=0;else if(He===1){let S=Math.min(3,Math.floor(gn*4));S!==aa&&(aa=S,Kt(S),m&&(ae(ut[S]+12,.05,0,2.8,.25),te(ut[S],.12)))}let _=-1;if(He===4&&In<.93&&(_=Math.min(31,Math.floor(In/.93*32))),_!==Jn){if(_>=0&&m&&g-Sn>.05){Sn=g;let S=_>>3;S!==Qt&&(Qt=S,Kt([0,2,1,0][S]),ae([69,72,74,76][S],.06+.012*S,0,2.4,.12),te(ri[S],.22+.06*S)),_t(ri[S]+(_%2?12:0),(.05+.05*In)*(_%4===0?1.3:1)),_%4===2&&te(ri[S],.08+.12*In),_===26&&la(.05,0,1.2)}Jn=_}if(He!==4&&(Qt=-1),(He===3||He===5)&&g>oa){Ee+=u;let S=He===3?115:95*(1+1.5*vn);if(Ee>=S&&(Ee=0,g-Sn>.07)){Sn=g;let T=Le%16,C=1-.65*vn;He===5&&T===0&&Le>0&&(ht=(ht+1)%4,Kt(ht),te(ut[ht],.2*C),vn<.3&&g-bs>1.7&&(bs=g,Ji(ht,g+.02,.36,.06,!1))),_t(ut[pe]+[0,12,7,12][T%4],He===3?.03+.03*Ci:(.035+.045*Ci)*C),Le++}}else Ee=0}let ur="aus",ch=0,R0=1;function k1(u){if(!Ie||ge)return;let m=Pe(u),g=h.createBufferSource(),_=h.createBiquadFilter(),S=h.createGain();g.buffer=ei,_.type="bandpass",_.frequency.value=2300,_.Q.value=2.5,S.gain.setValueAtTime(.42,m),S.gain.exponentialRampToValueAtTime(1e-4,m+.06),g.connect(_),_.connect(S),S.connect(F),g.start(m),[[820,.08,.05],[1730,.04,.035]].forEach(function(T){let C=h.createOscillator(),U=h.createGain();C.type="triangle",C.frequency.value=T[0],U.gain.setValueAtTime(T[1],m),U.gain.exponentialRampToValueAtTime(1e-4,m+T[2]),C.connect(U),U.connect(F),C.start(m),C.stop(m+.1)})}function s2(u){let m=0;for(let g=Re-W;g>u+.012;g-=W)m++;for(let g=1;g<=m;g++)(ye-g)%32===0&&be--;ye=Math.max(0,ye-m),Re-=m*W}function U1(u,m,g,_){if(_===void 0&&(_=1),ur==="ruhe")return m===0&&pe!==0&&Kt(0,u),(m===0||m===4)&&te(38,(m?.035:.06)*_,u),m===0&&g%2===0&&(ae(57,.02*_,u,W*11,.5),ae(62,.014*_,u,W*11,.5)),!0;if(ur==="wirbel"){let S=ch;m===0&&pe!==3&&Kt(3,u),m===0||m===4||S>.5&&(m===3||m===6)?te(36,((m===0?.18:.11)+.14*S)*_,u):S>.7&&te(36,(.05+.5*(S-.7))*_,u),S>.84&&te(36,(.04+.42*(S-.7))*_,u+W/2),_t(36+(m%2?12:0),(.04+.05*S)*_,u),S>.25&&(Kn((.012+.035*S)*_,u),Kn((.008+.025*S)*_,u+W/2));let T=Math.min(3,Math.floor(S*4));return Qt=T,T>ys&&(ys=T,Dt=u,ae([67,69,70,72][T],(.055+.04*S)*_,u,W*7.5,.1),T===3&&(ae(60,.045*_,u,W*7.5,.12),ae(55,.045*_,u,W*7.5,.12))),!0}if(ur==="stopp")return m===0&&te(36,.035*_,u),!0;if(ur==="finale"){let S=[2,3,0,1][g],T=ut[S],C=1.2*_,U=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&S!==pe&&Kt(S,u),U&&Math.abs(u-Ns)>.05&&te(T,U*C,u),m===0&&te(T-12,.16*C,u),_t(T+(m%2?12:0),.075*C,u),m===0&&_>.45&&(Ji(S,u,W*2,.1*_,!0,!0),[T+12,T+19,T+24].forEach(function(K){ae(K,.04*_,u,W*7.6,.08,4)})),!0}return!1}function Sw(u,m,g){if(ur==="ruhe")return m===0&&pe!==0&&Kt(0,u),(m===0||m===4)&&te(38,m?.035:.06,u),m===0&&g%2===0&&(ae(57,.02,u,W*11,.5),ae(62,.014,u,W*11,.5)),!0;if(ur==="wirbel"){let _=ch;m===0&&pe!==3&&Kt(3,u),m===0||m===4||_>.5&&(m===3||m===6)?te(36,(m===0?.18:.11)+.14*_,u):_>.7&&te(36,.05+.5*(_-.7),u),_>.84&&te(36,.04+.42*(_-.7),u+W/2),_t(36+(m%2?12:0),.04+.05*_,u),_>.25&&(Kn(.012+.035*_,u),Kn(.008+.025*_,u+W/2));let S=Math.min(3,Math.floor(_*4));if(S!==Qt||m===0&&u-Dt>W*3.5){let T=S!==Qt;Qt=S,Dt=u,ae([67,69,70,72][S],.055+.04*_,u,W*(T&&m?5:7.5),.1),S===3&&(ae(60,.045,u,W*7.5,.12),ae(55,.045,u,W*7.5,.12))}return!0}if(ur==="stopp")return m===0&&te(36,.035,u),!0;if(ur==="finale"){let _=[2,3,0,1][g],S=ut[_],T=1.2,C=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&_!==pe&&Kt(_,u),C&&Math.abs(u-Ns)>.05&&te(S,C*T,u),m===0&&te(S-12,.16*T,u),_t(S+(m%2?12:0),.075*T,u),m===0&&(Ji(_,u,W*2,.1,!0,!0),[S+12,S+19,S+24].forEach(function(U){ae(U,.04,u,W*7.6,.08,4)})),!0}return!1}function a2(u,m){if(ur!=="finale"||!Ie||ge)return;{let S=En*(_n||4e3);if(_s.some(function(T){return Math.abs(T-S)<innerHeight*1.2}))return;_s.push(S)}let g=Re;for(;g-W>m+.03;)g-=W;let _=ut[pe];te(_,.3,g),te(_-12,.16,g),[[_+12,.04],[_+19,.034],[_+24,.036],[_+31,.028]].forEach(function(S){ae(S[0],S[1],g,W*6.5,.05,3.6)}),u==="klick"&&k1(m+.015)}function o2(u,m){ur==="finale"&&(u==="stopp"||u==="wirbel")||((u==="ruhe"||u==="aus")&&(_s=[],ys=-1),l2(u,m))}function l2(u,m){let g=ur;if(u!==g){ur=u,Qt=-1;{let _=u==="aus"?1:.16;_!==R0&&(R0=_,dr())}if(u==="finale"&&(g==="stopp"||g==="wirbel")){let _=W*2,S=m+2*_;Yn(m),kn(m),ye=0,be=0,wn=!1,Re=S,qt=Math.max(qt,.8),at=S+8*_,Kt(2,m),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(T){ae(T[0],T[1],m+.015,_*2.3,.045,T[2])}),te(41,.42,m+.015),te(29,.22,m+.015),k1(m+.015),te(41,.15,m+_),_t(41,.07,m+_),te(36,.2,m+1.5*_),_t(36,.08,m+1.5*_),te(36,.25,m+1.75*_),_t(48,.09,m+1.75*_)}else Yn(m),(u!=="aus"||g!=="finale")&&kn(m),s2(m)}}function c2(u){let m=ye%8,g=(ye>>3)%4;if(m===0&&g===0&&be++,ur!=="aus"&&He===5&&U1(u,m,g)){ye++;return}let _=He===0||He===2||He===4&&In>.55,S=_?0:g,T=ut[S],C=qt,U=1-.7*vn;if(m===0&&S!==pe&&Kt(S,u),He===0)m===0&&te(38,.04,u);else if(He===1)m===0&&(te(T,.07+.1*C,u),ae(T+12,.023+.016*gn,u,W*7,.3)),C>.12&&_t(T+(m%2?12:0),.02+.035*C,u);else if(He===2){let K=d(O.ring[0],O.zuend,En);m%2===0&&te(m%4?45:38,.06+.2*K,u),_t(38+(m%2?12:0),.03+.05*K,u),m===0&&ae(57,.04+.03*K,u,W*7,.2)}else if(He===3)m===0?te(T,.16+.1*C,u):m===4&&te(T,.07+.06*C,u),_t(T+(m%2?12:0),.03+.04*C,u),m===0&&et>=[1,3,5,7][g]&&Ji(g,u,W*2,.05+.03*C+.004*et,et>=7);else if(He===4){let K=In;if(ni<.5){m===0||m===4||K>.5&&(m===3||m===6)?te(T,(m===0?.2:.12)+.14*K,u):K>.72&&te(38,.05+.5*(K-.72),u),K>.84&&te(38,.04+.45*(K-.72),u+W/2),_t(T+(m%2?12:0),.045+.05*K,u),K>.3&&(Kn(.012+.035*K,u),Kn(.008+.025*K,u+W/2));let ee=Math.min(3,Math.floor(K*4));if(ee!==Qt||m===0&&u-Dt>W*3.5){let ie=ee!==Qt;Qt=ee,Dt=u,ae([69,72,74,76][ee],.06+.04*K,u,W*(ie&&m?5:7.5),.1),ee===3&&(ae(64,.05,u,W*7.5,.12),ae(57,.05,u,W*7.5,.12))}}}else{let K=(.25+.75*C)*U,ee=[.4,0,0,.16,.28,0,.2,0][m],ie=be===1&&wn,se=Math.abs(u-Ns)>.05;ee&&se&&(vn<.6||m===0)&&te(T,ee*K,u),ie&&m===0&&te(T-12,.19*K,u),vn<.6&&se&&_t(T+(m%2?12:0),(.03+.05*C)*U,u),m===0&&(be%2===1&&vn<.5?Ji(g,u,W*2,(.05+.05*C)*U,!0,ie):ae(T+24,(.035+.02*C)*U,u,W*7.5,.25)),be%2===0&&(m===2||m===5)&&vn<.6&&mt($e[4+ye*3%6],.03*K,Math.max(0,u-h.currentTime),2)}He!==4&&(Qt=-1),ye++}let ca=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],bl=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],u2=[69,67,74,76],h2=[[66,67,71,74],[69,72,74,76]],uh=[0,7,12,0,7,12,0,7],C0=[1.4,.8,.85,1.25,.8,.85,1.25,.8],hh=0;function P0(u){let m=Math.max(u,Re);for(;m-W>u+.01;)m-=W;if(m-kt>W*.9){kt=m;let g=ut[pe]||ut[0];te(g>46?g-12:g,.14,m),_t(g+12,.07,m)}}function kr(u,m){let g=h.createBufferSource(),_=h.createBiquadFilter(),S=h.createGain();g.buffer=Ot(1.3,1.8),_.type="highpass",_.frequency.value=3200,_.Q.value=.5,S.gain.setValueAtTime(1e-4,u),S.gain.exponentialRampToValueAtTime(m,u+.03),S.gain.exponentialRampToValueAtTime(1e-4,u+1.25),g.connect(_),_.connect(S),S.connect(F),S.connect(J),g.start(u)}function f2(u){let m=ye%8,g=(ye>>3)%4;m===0&&g===0&&be++,rn!==1&&He!==5&&m===0&&(rn=1,pe=-1);let _=He===0||He===2?0:He===4&&In>.55?1:g,S=ut[_],T=qt,C=1-.7*vn;if(m===0&&_!==pe&&Kt(_,u),He===0)m===0&&te(41,.04,u);else if(He===1)m===0&&(te(S,.07+.1*T,u),ae(S+12,.023+.016*gn,u,W*7,.3),ae(S+19,.011+.01*gn,u,W*7,.4)),T>.12&&_t(S+(m%2?12:0),.02+.035*T,u);else if(He===2){let U=d(O.ring[0],O.zuend,En);m%2===0&&te(m%4?36:41,.06+.2*U,u),_t(41+(m%2?12:0),.03+.05*U,u),m===0&&ae(60,.04+.03*U,u,W*7,.2)}else if(He===3)m===0?te(S,.16+.1*T,u):m===4&&te(S,.07+.06*T,u),_t(S+[0,12,7,12][m%4],.03+.04*T,u),m===0&&et>=[1,3,5,7][g]&&Ji(g,u,W*2,.05+.03*T+.004*et,et>=7,!1,ca);else if(He===4){let U=In;m===0||m===4||U>.5&&(m===3||m===6)?te(S,(m===0?.2:.12)+.14*U,u):U>.72&&te(36,.05+.5*(U-.72),u),U>.84&&te(36,.04+.45*(U-.72),u+W/2),_t(S+(m%2?12:0),.045+.05*U,u),U>.3&&(Kn(.012+.035*U,u),Kn(.008+.025*U,u+W/2));let K=Math.min(3,Math.floor(U*4));if(K!==Qt||m===0&&u-Dt>W*3.5){let ee=K!==Qt;Qt=K,Dt=u,ae([67,72,74,76][K],.06+.04*U,u,W*(ee&&m?5:7.5),.1),K===3&&(ae(72,.042,u,W*7.5,.12),ae(67,.042,u,W*7.5,.12),ae(60,.036,u,W*7.5,.12))}}else{let U=(.25+.75*T)*C,K=[.42,0,0,.14,.28,0,.2,.1][m],ee=be===1&&wn,ie=be%2===1;K&&(vn<.6||m===0)&&te(S,K*U,u),ee&&m===0&&te(S-12,.19*U,u),vn<.6&&_t(S+[0,12,7,12][m%4],(.03+.05*T)*C,u),m===0&&(vn<.5?(ae(S+12,(.026+.02*T)*C,u,W*7.5,.2,4.5),Ji(g,u,W*2,(.05+.05*T)*C,ie||ee,!ie||ee,ie?ca:bl)):ae(S+24,(.035+.02*T)*C,u,W*7.5,.25))}He!==4&&(Qt=-1),ye++}function d2(u,m,g){let _=W*2;if(u==="ring")ae(48,.05,0,3.2,.3),ae(55,.04,0,3.2,.3),te(48,.22);else if(u==="muendung")et=Math.max(et,Math.min(8,m+1)),P0(g);else if(u==="zuenden2")rn=1,Yn(g),et=0,He=3,ye=0,Re=g+.03,te(29,.28),Ji(0,g+.04,_,.08,!0,!1,ca);else if(u==="bruch"){let S=g+2*_;rn=1,Yn(g),kn(g),He=5,ye=0,be=0,wn=!0,Re=S,qt=Math.max(qt,.8),at=S+8*_,Qt=-1,ni=0,Oe||F.gain.setTargetAtTime(gi(),g,.015),Kt(0,g),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ae(T[0],T[1],g+.015,_*2.3,.045,T[2])),te(41,.3,g+.015),te(41,.15,g+_),_t(41,.07,g+_),te(48,.2,g+1.5*_),_t(48,.08,g+1.5*_),te(48,.25,g+1.75*_),_t(53,.09,g+1.75*_),la(.035,g+.9*_,1.05*_)}else if(u==="werk"){let S=g+2*_;Yn(g),kn(g),rn=m?Math.pow(2,2/12):1,ye=0,be=0,wn=!0,Re=S,qt=Math.max(qt,.7),at=S+8*_,Kt(0,g),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>ae(T[0],T[1],g+.012,_*2.2,.04,T[2])),te(41,.4,g+.012),te(29,.2,g+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>mt(zt(T[0])/rn,T[1],.015,4.5)),kr(g,.06),te(36,.14,g+_),te(36,.19,g+1.5*_),_t(48,.07,g+1.5*_),te(36,.25,g+1.75*_),_t(48,.09,g+1.75*_),la(.03,g+.9*_,1.05*_)}}function p2(u){let m=ye%8,g=(ye>>3)%4;m===0&&g===0&&be++;let _=He===0||He===2||He===4&&In>.55,S=_?0:g,T=ut[S],C=qt,U=1-.7*vn,K=m===0||m===3||m===6;if(m===0&&S!==pe&&Kt(S,u),He===0)m===0&&te(38,.04,u);else if(He===1)m===0&&(te(T,.07+.1*C,u),ae(T+12,.022+.015*gn,u,W*7,.3),ae(T+19,.013+.012*gn,u,W*7,.4)),C>.12&&Wa(T,.018+.03*C,u,m);else if(He===2){let ee=d(O.ring[0],O.zuend,En);K&&te(38,.06+.2*ee,u),Wa(38,.03+.045*ee,u,m),m===0&&(ae(57,.04+.03*ee,u,W*7,.2),ae(50,.03+.02*ee,u,W*7,.2))}else if(He===3){if(m===0?te(T,.16+.1*C,u):K&&te(T,.06+.06*C,u),Wa(T,.028+.038*C,u,m,et>=5),m===0&&et>=[1,3,5,7][g]){let ee=u2[g];ae(ee,.045+.03*C+.004*et,u,W*7.5,.2,4),ae(ee-12,.03+.015*C,u,W*7.5,.25,4),et>=7&&mt(zt(ee+12)/rn,.03,Math.max(0,u-h.currentTime),2.6,en)}}else if(He===4){let ee=In;K?te(T,(m===0?.2:.11)+.14*ee,u):ee>.72&&te(38,.05+.5*(ee-.72),u),ee>.84&&te(38,.04+.45*(ee-.72),u+W/2),Wa(T,.04+.045*ee,u,m,ee>.4),ee>.3&&(Kn(.012+.035*ee,u),Kn(.008+.025*ee,u+W/2));let ie=Math.min(3,Math.floor(ee*4));if(ie!==Qt||m===0&&u-Dt>W*3.5){let se=ie!==Qt;Qt=ie,Dt=u,ae([69,71,74,76][ie],.06+.04*ee,u,W*(se&&m?5:7.5),.1),ie===3&&(ae(69,.05,u,W*7.5,.12),ae(62,.05,u,W*7.5,.12))}}else{let ee=(.25+.75*C)*U,ie=[.44,0,0,.24,0,0,.3,0][m],se=be===1&&wn,Z=se||hh>0;if(ie&&(vn<.6||m===0)&&te(T,ie*ee,u),m===0&&(se||C>.5)&&te(T-12,.17*ee,u),vn<.6&&(Wa(T,(.03+.045*C)*U,u,m,Z||C>.35),C>.3&&m%2&&Kn(.008+.02*C,u)),m===0){let Ve=h2[(be+1)%2][g],dt=(.05+.045*C)*U;vn<.5?(ae(Ve,dt,u,W*7.6,.16,4),ae(Ve-12,dt*.6,u,W*7.6,.2,4.2),ae(T+12,dt*.5,u,W*7.6,.25,4.5),(Z||be%2===0)&&mt(zt(Ve+12)/rn,dt*.5,Math.max(0,u-h.currentTime),3,en)):ae(T+24,(.035+.02*C)*U,u,W*7.5,.25)}}He!==4&&(Qt=-1),ye++}function m2(u,m,g){let _=W*2;if(u==="ring")ae(45,.05,0,3.2,.3),ae(52,.04,0,3.2,.3),te(45,.22);else if(u==="muendung")et=Math.max(et,Math.min(8,m+1)),P0(g);else if(u==="zuenden2")Yn(g),et=0,He=3,ye=0,Re=g+.03,hh=0,te(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(S=>ae(S[0],S[1],g+.04,_*3.4,.08,4));else if(u==="bruch"){let S=g+2*_;Yn(g),kn(g),He=5,ye=0,be=0,wn=!0,hh=0,Re=S,qt=Math.max(qt,.8),at=S+8*_,Qt=-1,ni=0,Oe||F.gain.setTargetAtTime(gi(),g,.015),Kt(0,g),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>ae(T[0],T[1],g+.015,_*2.3,.045,T[2])),te(38,.3,g+.015),_t(50,.06,g+_),_t(57,.075,g+1.5*_),_t(62,.09,g+1.75*_),Kn(.03,g+1.5*_),Kn(.04,g+1.75*_),la(.035,g+.9*_,1.05*_)}else if(u==="werk"){let S=g+2*_;Yn(g),kn(g),ye=0,be=0,wn=!0,hh=m?1:0,Re=S,qt=Math.max(qt,.7),at=S+8*_,Kt(0,g),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>ae(T[0],T[1],g+.012,_*2.6,.03,T[2])),te(38,.42,g+.012),te(26,.24,g+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>mt(zt(T[0])/rn,T[1],.015,5)),kr(g,.055),Kn(.025,g+1.5*_),Kn(.035,g+1.75*_),la(.03,g+.8*_,1.15*_)}}let si=Ge?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;si&&!si.episch&&(si.episch=si.sanft);let L0=O.werk1[0]+.68*(O.werk1[1]-O.werk1[0]),F0=O.werk2[0]+.68*(O.werk2[1]-O.werk2[0]),Hn=0,Bi=u=>u>46?u-12:u,g2=u=>u.map(m=>[m[0]-12,m[1],m[2]]);function I0(){let u=En;if(u<O.werk1[0]-.01?Hn=0:u>O.werk2[1]+.012?Hn=2:u>O.werk1[1]+.012?Hn=u<O.werk2[0]-.01?1:Math.max(1,Hn):Hn=Math.min(1,Hn),He<2)return{m:He,e:0};if(He<4)return{m:2,e:0};if(He===4)return{m:3,e:In,halt:In>.86};if(Hn===0){let m=x((u-We)/(L0-We),0,1);return{m:4,e:.4+.6*m,halt:m>.9}}if(Hn===1){let m=x((u-O.werk1[2])/(F0-O.werk1[2]),0,1);return m>.08?{m:4,e:.4+.56*m,halt:m>.82}:{m:5,e:0}}return{m:5,e:0}}function Rr(u,m,g,_){if(en.length>60){let se=h?h.currentTime:0;en=en.filter(Z=>Z.bis>se)}if(!Ie||ge||!(m>0))return;m*=2.2;let S=Pe(g),T=zt(u),C=Math.max(.3,_||1.2),U=h.createGain(),K=h.createBiquadFilter();U.gain.setValueAtTime(1e-4,S),U.gain.linearRampToValueAtTime(m,S+.014),U.gain.setTargetAtTime(m*.28,S+.014,.32),U.gain.setTargetAtTime(1e-4,S+C,.22),K.type="lowpass",K.Q.value=.3,K.frequency.value=Math.min(1900,T*3.6),K.connect(U),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(se){let Z=h.createOscillator(),Ve=h.createGain();Z.type=se[1],Z.frequency.value=se[0],Ve.gain.value=se[2],Z.connect(Ve),Ve.connect(K),Z.start(S),Z.stop(S+C+1.4)});let ee=h.createGain();U.connect(ee),en.push({g:ee,von:S,bis:S+C+1.4});let ie=h.createGain();ie.gain.value=.55,ee.connect(ie),ie.connect(F),ee.connect(J)}function Ur(u,m,g,_,S,T,C){let U=W*2;u.forEach(function(K){let ee=m+K[1]*U,ie=K[2]*U*.95;_===1?Rr(K[0],g,ee,ie+.4):ae(K[0],g,ee,ie,.07,C),S&&ae(K[0]-12,g*S,ee,ie,.06,4.2),T&&mt(zt(K[0]+12)/rn,g*T,Math.max(0,ee-h.currentTime),2.2,en)})}function v2(u){let m=ye%8,g=(ye>>3)%8,_=g%4;m===0&&g===0&&be++;let S=I0(),T=qt,C=1-.7*vn,U=l==="v",K=He===5?si.hub:1;rn!==K&&m===0&&(rn=K,pe=-1);let ee=S.m<2?0:S.halt?si.dom:(S.m===4||S.m===3&&S.e>.6?si.epischF:si.sanftF)[_],ie=ut[ee],se=Bi(ie);if(m===0&&ee!==pe&&Kt(ee,u),m===0){let Z=S.m<2?1:S.m===2?.85:S.m===3?.9+.25*S.e:S.m===4?.6+.55*S.e:.42;Math.abs(Z-yn)>.04&&(yn=Z,dr(S.m===5?.5:1.1))}if(S.m===0)m===0&&te(se,.04,u);else if(S.m===1)m===0&&(te(se,.06+.08*T,u),ae(ie+12,.02+.014*gn,u,W*7,.3),ae(ie+19,.01+.01*gn,u,W*7,.4));else if(S.m===2||S.m===5){let Z=S.m===2&&He===3,Ve=S.m===5?.5*C:He===2?1.1:.74+.035*et,dt=(.5+.5*T)*Ve;m===0&&(ae(ie+12,.022*dt,u,W*7.6,.3,3.6),Z&&te(se,(.05+.07*T)*Ve,u),U?Ur(si.sanft[g],u,(.044+.03*T)*Ve,0,0,Z&&et>=4?.4:0,3.2):Ur(si.sanft[g],u,(.052+.03*T)*Ve,1,0,0)),U?(T>.1||Z)&&_t(ie+[0,7,12,7,12,7,12,7][m],(.012+.028*T)*Ve,u):(m%2===0&&si.tasten[ee].forEach(jt=>Rr(jt,(.014+.012*T)*Ve*(m===0?1.2:.85),u,W*1.8)),Z&&et>=4&&T>.1&&_t(ie+(m%2?12:0),(.008+.02*T)*Ve,u))}else if(S.m===3){let Z=S.e,Ve=(.5+.5*T)*(1.15+.5*Z),dt=1-d(.15,.55,Z);m===0||m===4||Z>.6&&(m===3||m===6)?te(se,((m===0?.1:.06)+.16*Z)*Ve,u):S.halt&&te(se,(.05+.5*(Z-.72))*Ve,u),Z>.93&&te(se,(.04+.45*(Z-.72))*Ve,u+W/2),_t(ie+(m%2?12:0),(.028+.06*Z)*Ve,u),Z>.5&&(Kn((.008+.03*Z)*Ve,u),Z>.8&&Kn((.006+.02*Z)*Ve,u+W/2)),!U&&m%2===0&&!S.halt&&si.tasten[ee].forEach(jt=>Rr(jt,.02*Ve*(m===0?1.2:.85),u,W*1.8)),m===0&&(ae(ie+12,(.03+.03*Z)*Ve,u,W*7.6,.25,4),S.halt?si.halt.forEach((jt,Tn)=>ae(jt,(.045+.04*Z)*Ve*(Tn===2?1:.8),u,W*7.6,.1)):U?(dt>.05&&Ur(si.sanft[g],u,(.04+.025*T)*dt,0,0,0,3.2),Z>.6?Ur(si.episch[_],u,(.03+.05*Z)*Ve,0,.5,0):Z>.3?Ur(g2(si.episch[_%2]),u,(.036+.04*Z)*Ve,0,0,0,4):_%2===0&&Ur([[50,0,1],[55,1,3]],u,(.034+.03*Z)*Ve,0,0,0,4)):(Ur(si.sanft[g],u,.056*Ve,1,0,0),Z>.45?Ur(si.sanft[g],u,(.02+.05*Z)*Ve,0,Z>.7?.5:0,0):Z>.12&&Ur([[si.sanft[g][0][0]-12,0,2]],u,(.03+.03*Z)*Ve,0,0,0,4)))}else{let Z=S.e,Ve=be===1&&wn,dt=(.3+.7*T)*(.6+Z),jt=[1,0,0,Z>.45?.45:0,.6,0,Z>.45?.5:0,Z>.7?.3:0][m];S.halt?(te(se,(m===0?.2:.06+.3*(Z-.5))*dt,u),Z>.93&&te(se,(.05+.3*(Z-.5))*dt,u+W/2)):jt&&te(se,.34*jt*dt,u),m===0&&(Ve||Z>.7)&&se-12>=28&&te(se-12,.16*dt,u),_t(ie+(m%2?12:0),(.03+.05*Z)*dt,u),Z>.55&&_t(ie+12+[0,7,12,7][m%4],(.018+.03*Z)*dt,u),Z>.8&&_t(ie+(m%2?0:12),(.02+.03*Z)*dt,u+W/2),Z>.6&&(m%2&&Kn((.01+.03*Z)*dt,u),Z>.85&&Kn((.008+.02*Z)*dt,u+W/2)),!U&&m%2===0&&si.tasten[ee].forEach(Tn=>Rr(Tn,.02*dt,u,W*1.8)),m===0&&(ae(ie+12,(.026+.02*Z)*dt,u,W*7.6,.2,4.5),S.halt?si.halt.forEach((Tn,Ni)=>{ae(Tn,(.045+.035*Z)*dt,u,W*7.6,.1),Ni===2&&ae(Tn+12,(.03+.03*Z)*dt,u,W*7.6,.1)}):Ur(si.episch[g],u,(.05+.05*Z)*dt,0,Ve||Z>.5?.55:0,Ve||Z>.66?.5:0))}ye++}function x2(u,m,g){let _=W*2,S=si.klang,T=Bi(ut[0]);u==="ring"?(Yn(g),kn(g),ye=0,be=0,Re=g+.03,Kt(0,g),si.tasten&&S.slice(0,6).forEach((C,U)=>Rr(C,.034,g+.03+U*.09,3)),S.slice(0,6).forEach((C,U)=>ae(C,(.06-.004*U)*(si.tasten?.6:1),g+.02+U*.06,_*4.5,.35,3.8)),te(T,.28,g+.02)):u==="muendung"?(et=Math.max(et,Math.min(8,m+1)),P0(g)):u==="zuenden2"?(rn=1,Yn(g),kn(g),et=0,He=3,ye=0,be=0,Re=g+.03,Kt(0,g),te(T,.24,g+.02),ae(S[0],.042,g+.02,_*4,.12,4),ae(S[1],.03,g+.02,_*4,.12,4)):u==="bruch"?(Yn(g),kn(g),rn=si.hub,He=5,Hn=0,ye=0,be=0,wn=!0,Re=g+.02,qt=Math.max(qt,.8),at=g+8*_,Qt=-1,ni=0,Oe||F.gain.setTargetAtTime(gi(),g,.015),Kt(0,g),[[S[0],.034,5.5],[S[1],.024,5],[S[2],.032,5],[S[3],.026,4.5],[S[4],.024,4]].forEach(C=>ae(C[0],C[1],g+.015,_*3.2,.045,C[2])),T-12>=28&&te(T-12,.2,g+.015),kr(g,.04)):u==="werk"&&(Yn(g),kn(g),Hn=m+1,ye=0,be=0,wn=!1,Re=g+4*_,at=0,yn=.42,dr(.45),Kt(0,g),S.forEach((C,U)=>ae(C,[.042,.03,.042,.034,.034,.04,.034,.03,.034][U],g+.012,_*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][U])),te(T,.46,g+.012),T-12>=28&&te(T-12,.26,g+.012),si.glocken.forEach((C,U)=>mt(zt(C)/rn,[.09,.075,.065,.05][U],.015,5)),kr(g,.065))}let jn=!De&&!pt?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:ca.concat(bl)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},D0=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],Ga=-99;function z0(u,m,g,_,S){let T=jn.tasten[u],C=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][m],U=g*(m===0?1.25:m===4?1.1:.8);Rr(C,U,_,W*2.4),S>0&&Rr(C+12,U*S*.7,_,W*2)}function B1(u,m,g,_,S){let T=D0[m%4][g];if(T<0||!(_>0))return;let C=jn.tasten[u],U=[C[0]+24,C[1]+24,C[2]+24,C[0]+36,C[1]+36][T];mt(zt(U)/rn,_,Math.max(0,S-h.currentTime),2.6,en),Rr(U-12,_*(g%4===0?.55:.4),S,W*3)}function y2(u,m){let g=Math.max(m,Re);for(;g-W>m+.01;)g-=W;if(g<kt+W*.9&&(g=kt+W),g>m+W*6)return;kt=g;let _=jn.lsg[Math.max(0,Math.min(7,u))],S=Math.max(0,g-h.currentTime);Rr(_,.09,g,1.7),Rr(_-12,.04,g,1.5),mt(zt(_+12)/rn,.075,S,3.2),mt(zt(_+19)/rn,.028,S+W,2.4),u>=7&&mt(zt(_+24)/rn,.03,S+2*W,3.2),te(Bi(ut[pe]||ut[0]),.06,g)}function _2(u){let m=ye%8,g=(ye>>3)%8,_=g%4;m===0&&g===0&&be++;let S=I0(),T=qt,C=1-.7*vn,U=He===5?jn.hub:1;rn!==U&&m===0&&(rn=U,pe=-1);let K=S.m===3&&S.e>.55,ee=S.m<2?0:S.halt||K?jn.dom:jn.folge[_],ie=ut[ee],se=Bi(ie);if(m===0&&ee!==pe&&Kt(ee,u),m===0){let Z=S.m<2?.5:S.m===2?.3:S.m===3?.3+.25*S.e:S.m===4?.32+.28*S.e:.1;Math.abs(Z-yn)>.03&&(yn=Z,dr(S.m===5?.5:1.1))}if(S.m===0)m===0&&te(se,.04,u);else if(S.m===1)m===0&&(te(se,.05+.07*T,u),ae(ie+12,.018+.012*gn,u,W*7,.3,3.4)),m%2===0&&gn>.3&&Rr(jn.tasten[0][(m>>1)%3],.01+.014*gn,u,W*2.4);else if(S.m===2){let Z=He===3,Ve=Z?.82+.04*et:.9,dt=(.6+.4*T)*Ve;z0(ee,m,(.02+.012*T)*Ve,u,0),m===0&&(ae(ie+12,.02*dt,u,W*7.6,.3,3.4),Z&&te(se,(.05+.06*T)*Ve,u),Ur(jn.mel[g],u,(.056+.028*T)*Ve,jn.wie,jn.wie?Z&&et>=4?.35:0:Z&&et>=6?.4:0,jn.wie||Z&&et>=3?.4:.22,3.2)),Z&&et>=2&&_t(ie+(m%2?12:0),(.006+.004*et+.016*T)*Ve,u),Z&&et>=5&&m===4&&te(se,.045*Ve,u)}else if(S.m===3){let Z=S.e,Ve=(.55+.45*T)*(1.15+.75*Z)*(jn.wie?1.35:1);if(m===0||m===4||Z>.5&&(m===3||m===6)?te(se,((m===0?.12:.07)+.16*Z)*Ve,u):Z>.72&&te(se,(.04+.5*(Z-.72))*Ve,u),Z>.86&&te(se,(.04+.45*(Z-.72))*Ve,u+W/2),_t(ie+(m%2?12:0),(.03+.06*Z)*Ve,u),Z>.4&&_t(ie+12+[0,7,12,7][m%4],(.012+.035*Z)*Ve,u),Z>.82&&_t(ie+(m%2?0:12),(.02+.03*Z)*Ve,u+W/2),Z>.3&&(Kn((.01+.03*Z)*Ve,u),Z>.6&&Kn((.006+.022*Z)*Ve,u+W/2)),z0(ee,m,(.022+.014*Z)*Ve,u,Z>.3?Z:0),!K)m===0&&(ae(ie+12,(.03+.03*Z)*Ve,u,W*7.6,.25,3.8),Ur(jn.mel[g],u,(.06+.04*Z)*Ve,jn.wie,jn.wie?0:.3+.5*Z,.4,3.4),jn.wie&&Z>.15&&Ur(jn.mel[g],u,(.02+.07*Z)*Ve,0,Z>.35?.5:0,0,3.4));else{let dt=Math.min(3,Math.floor((Z-.55)/.45*4));if(dt!==Qt||m===0&&u-Dt>W*3.5){let jt=dt!==Qt,Tn=W*(jt&&m?5:7.5),Ni=jn.steig[dt];Qt=dt,Dt=u,ae(Ni,(.065+.045*Z)*Ve,u,Tn,.1),ae(Ni-12,(.04+.03*Z)*Ve,u,Tn,.1,4.2),jt&&mt(zt(Ni+12)/rn,.04,Math.max(0,u-h.currentTime),2.4,en),dt>=2&&ae(jn.halt[0]-12,.04*Ve,u,Tn,.12,4),dt===3&&jn.halt.forEach(q2=>ae(q2,.044*Ve,u,Tn,.12))}}}else if(S.m===4){let Z=S.e,Ve=be===1&&wn,dt=(.3+.7*T)*(.75+1.25*Z),jt=[1,0,0,Z>.45?.45:0,.6,0,Z>.45?.5:0,Z>.7?.3:0][m];S.halt?(te(se,(m===0?.2:.06+.3*(Z-.5))*dt,u),Z>.93&&te(se,(.05+.3*(Z-.5))*dt,u+W/2)):jt&&te(se,.34*jt*dt,u),m===0&&(Ve||Z>.7)&&se-12>=28&&te(se-12,.16*dt,u),_t(ie+(m%2?12:0),(.03+.05*Z)*dt,u),Z>.55&&_t(ie+12+[0,7,12,7][m%4],(.018+.03*Z)*dt,u),Z>.8&&_t(ie+(m%2?0:12),(.02+.03*Z)*dt,u+W/2),Z>.6&&(m%2&&Kn((.01+.03*Z)*dt,u),Z>.85&&Kn((.008+.02*Z)*dt,u+W/2)),S.halt||z0(ee,m,.026*dt,u,.7),m===0&&(ae(ie+12,(.02+.014*Z)*dt,u,W*7.6,.2,3.6),S.halt?jn.halt.forEach((Tn,Ni)=>{ae(Tn,(.045+.035*Z)*dt,u,W*7.6,.1),Ni===2&&ae(Tn+12,(.03+.03*Z)*dt,u,W*7.6,.1)}):Ur(jn.mel[g],u,(.052+.05*Z)*dt,0,Ve||Z>.5?.55:.25,Ve||Z>.66?.5:.28))}else{let Z=d(0,8*W,u-Ga),Ve=(.62+.38*T)*C*(.4+.6*Z);B1(ee,g,m,.085*Ve,u),m===0&&(ae(ie+12,.019*Ve,u,W*7.6,.4,3.2),Rr(jn.tasten[ee][0],.032*Ve,u,W*6),Rr(jn.tasten[ee][2],.022*Ve,u,W*6))}K||(Qt=-1),ye++}function b2(u,m,g){let _=W*2,S=jn.klang,T=Bi(ut[0]);u==="ring"?(Yn(g),kn(g),ye=0,be=0,Re=g+2*_,Kt(0,g),S.slice(1,8).forEach((C,U)=>Rr(C,(jn.wie?.05:.04)+.003*U,g+.03+U*.085,3.2)),mt(zt(S[8])/rn,.055,.03+7*.085,3.4),S.slice(0,5).forEach((C,U)=>ae(C,.034-.003*U,g+.02+U*.06,_*4,.35,3.6)),te(T,.26,g+.02)):u==="muendung"?(et=Math.max(et,Math.min(8,m+1)),y2(m,g)):u==="zuenden2"?(rn=1,Yn(g),kn(g),et=0,He=3,ye=0,be=0,Re=g+.03,Kt(0,g),te(T,.22,g+.02),ae(S[0],.036,g+.02,_*4,.12,3.8),ae(S[1],.026,g+.02,_*4,.12,3.8)):u==="bruch"?(Yn(g),kn(g),rn=jn.hub,He=5,Hn=0,ye=0,be=0,wn=!0,Re=g+.02,qt=Math.max(qt,.8),at=g+8*_,Qt=-1,ni=0,Oe||F.gain.setTargetAtTime(gi(),g,.015),Kt(0,g),[[S[0],.034,5],[S[1],.024,4.6],[S[2],.032,4.6],[S[3],.026,4.2],[S[4],.024,4]].forEach(C=>ae(C[0],C[1],g+.015,_*3.2,.045,C[2])),T-12>=28&&te(T-12,.2,g+.015),kr(g,.04)):u==="werk"&&(Yn(g),kn(g),Hn=m+1,ye=0,be=0,wn=!1,Re=g+2*_,at=0,Ga=g,yn=.1,dr(.45),Kt(0,g),S.forEach((C,U)=>ae(C,[.04,.028,.04,.034,.034,.04,.034,.03,.034][U],g+.012,_*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][U])),te(T,.46,g+.012),T-12>=28&&te(T-12,.26,g+.012),jn.glocken.forEach((C,U)=>mt(zt(C)/rn,[.09,.075,.065,.05][U],.015,5)),kr(g,.065))}let N1=Math.pow(2,2/12);function M2(u,m){let g=Math.max(m,Re);for(;g-W>m+.01;)g-=W;if(g<kt+W*.9&&(g=kt+W),g>m+W*6)return;kt=g;let _=jn.lsg[Math.max(0,Math.min(7,u))],S=Math.max(0,g-h.currentTime);ae(_,.062,g,.9,.025,5),ae(_-12,.03,g,.8,.03,4.4),mt(zt(_+12)/rn,.07,S,2.8),u>=7&&mt(zt(_+19)/rn,.03,S+W,2.6),te(Bi(ut[pe]||ut[0]),.09,g)}function S2(u){let m=ye%8,g=(ye>>3)%8,_=g%4;m===0&&g===0&&be++;let S=I0(),T=qt,C=1-.7*vn,U=He===5&&Hn>=2?N1:1;rn!==U&&m===0&&(rn=U,pe=-1);let K=He===4&&In>.55,ee=He===5&&S.m===4&&S.halt,ie=He===0||He===2?0:K||ee?1:_,se=ut[ie];if(m===0&&ie!==pe&&Kt(ie,u),m===0){let Z=He<4?.45:He===4?.4+.22*In:S.m===4?.34+(st?.32:.22)*S.e:.12;Math.abs(Z-yn)>.03&&(yn=Z,dr(S.m===5?.5:1.1))}if(He===0)m===0&&te(41,.04,u);else if(He===1)m===0&&(te(se,.07+.1*T,u),ae(se+12,.023+.016*gn,u,W*7,.3),ae(se+19,.011+.01*gn,u,W*7,.4)),T>.12&&_t(se+(m%2?12:0),.02+.035*T,u);else if(He===2){let Z=d(O.ring[0],O.zuend,En);m%2===0&&te(m%4?36:41,.06+.2*Z,u),_t(41+(m%2?12:0),.03+.05*Z,u),m===0&&ae(60,.04+.03*Z,u,W*7,.2)}else if(He===3){let Z=.86+.035*et;m===0?te(se,(.14+.1*T)*Z,u):m===4&&te(se,(.06+.06*T)*Z,u),_t(se+[0,12,7,12][m%4],(.028+.04*T)*Z,u),m===0&&(ae(se+12,.02*Z,u,W*7.5,.25,3.6),Ji(_,u,W*2,(.056+.03*T)*Z,g===0||et>=3,st&&et>=6,ca))}else if(He===4){let Z=In,Ve=st?1.08+.32*Z:1;m===0||m===4||Z>.5&&(m===3||m===6)?te(se,((m===0?.2:.12)+.14*Z)*Ve,u):Z>.72&&te(36,(.05+.5*(Z-.72))*Ve,u),Z>.84&&te(36,(.04+.45*(Z-.72))*Ve,u+W/2),_t(se+(m%2?12:0),(.045+.05*Z)*Ve,u),Z>.3&&(Kn(.012+.035*Z,u),Kn(.008+.025*Z,u+W/2)),st&&Z>.4&&_t(se+12+[0,7,12,7][m%4],(.018+.04*Z)*Ve,u+W/2);let dt=Math.min(3,Math.floor(Z*4));if(dt!==Qt||m===0&&u-Dt>W*3.5){let jt=dt!==Qt,Tn=W*(jt&&m?5:7.5),Ni=[67,72,74,76][dt];Qt=dt,Dt=u,ae(Ni,(.06+.04*Z)*Ve,u,Tn,.1),st&&(ae(Ni-12,(.04+.03*Z)*Ve,u,Tn,.1,4.4),dt>=1&&ae(48,.04*Ve,u,Tn,.12,4.6),jt&&te(36,.3*Ve,u)),dt===3&&(ae(72,.042*Ve,u,Tn,.12),ae(67,.042*Ve,u,Tn,.12),ae(60,.036*Ve,u,Tn,.12),st&&ae(79,.03*Ve,u,Tn,.12))}}else if(S.m===4){let Z=S.e,Ve=be===1&&wn&&g<4,dt=g<4,jt=(.3+.7*T)*C*(st?.82+.78*Z:.72+.62*Z),Tn=[.42,0,0,Z>.5?.22:.14,.28,0,.2,Z>.7?.24:.1][m];ee?(te(36,(m===0?.22:.06+.34*(Z-.5))*jt,u),(Z>.93||st)&&te(36,(.04+.3*(Z-.5))*jt,u+W/2)):Tn&&te(se,Tn*1.1*jt,u),m===0&&!ee&&(Ve||Z>.7||st)&&te(se-12,.17*jt,u),_t(se+[0,12,7,12][m%4],(.03+.05*Z)*jt,u),Z>(st?.5:.62)&&_t(se+12+[0,7,12,7][m%4],(.016+.03*Z)*jt,u+W/2),Z>.6&&(m%2&&Kn((.01+.03*Z)*jt,u),Z>.85&&Kn((.008+.02*Z)*jt,u+W/2)),m===0&&(ae(se+12,(.026+.02*Z)*jt,u,W*7.5,.2,4.5),st&&ae(se+19,(.014+.014*Z)*jt,u,W*7.5,.25,4.2),ee?([60,64,67].forEach(Ni=>ae(Ni,(.045+.035*Z)*jt,u,W*7.5,.1)),ae(76,(.03+.03*Z)*jt,u,W*7.5,.1),st&&ae(79,(.024+.02*Z)*jt,u,W*7.5,.1)):Ji(_,u,W*2,(.05+.042*Z)*jt,dt||Ve,!dt||Ve||st&&Z>.5,dt?ca:bl))}else{let Z=d(0,8*W,u-Ga),Ve=(.62+.38*T)*C*(.4+.6*Z);B1(ie,g,m,(st?.078:.068)*Ve,u),m===0&&(ae(se+12,.021*Ve,u,W*7.6,.4,3.2),ae(se+24,.011*Ve,u,W*7.6,.5,3.2))}He!==4&&(Qt=-1),ye++}function w2(u,m,g){let _=W*2;if(u==="ring")jn.klang.slice(0,6).forEach((S,T)=>Rr(S,.034,g+.03+T*.09,3)),jn.klang.slice(0,6).forEach((S,T)=>ae(S,(.05-.004*T)*.7,g+.02+T*.06,_*4,.35,3.8)),te(41,.26,g+.02);else if(u==="muendung")et=Math.max(et,Math.min(8,m+1)),M2(m,g);else if(u==="zuenden2")rn=1,Yn(g),kn(g),et=0,He=3,ye=0,be=0,Re=g+.03,qt=Math.max(qt,.7),at=g+4*_,te(29,.28,g+.02);else if(u==="bruch"){let S=g+(st?4:2)*_;if(rn=1,Yn(g),kn(g),He=5,Hn=0,ye=0,be=0,wn=!0,Re=S,qt=Math.max(qt,st?.85:.8),at=S+8*_,Qt=-1,ni=0,Oe||F.gain.setTargetAtTime(gi(),g,.015),Kt(0,g),!st)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ae(T[0],T[1],g+.015,_*2.3,.045,T[2])),te(41,.3,g+.015),te(41,.15,g+_),_t(41,.07,g+_),te(48,.2,g+1.5*_),_t(48,.08,g+1.5*_),te(48,.25,g+1.75*_),_t(53,.09,g+1.75*_),la(.035,g+.9*_,1.05*_);else{yn=.66,dr(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(C=>ae(C[0],C[1],g+.015,_*1.8,.045,C[2])),te(41,.34,g+.015),te(29,.22,g+.015),kr(g,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(C){let U=g+C[1]*_;ae(C[0],C[3],U,C[2]*_*.95,.04,4.6),ae(C[0]-12,C[3]*.6,U,C[2]*_*.95,.05,4.6),te(C[0]===60?36:41,.2+.06*C[1],U),_t(C[0]-24,.07,U)}),ae(53,.04,g+2*_,_*.95,.05,5),ae(41,.04,g+2*_,_*.95,.05,5.5);let T=g+3*_;Kt(1,T),ae(72,.09,T,_*.98,.04,4.4),ae(60,.05,T,_*.98,.05,4.6),[36,48,55,64].forEach(C=>ae(C,.04,T,_*.98,.05,5));for(let C=0;C<4;C++)te(36,.14+.07*C,T+C*W/2),_t(36+(C%2?12:0),.06+.012*C,T+C*W/2);la(.04,T+.05,_*.9)}}else u==="werk"&&(Yn(g),kn(g),Hn=m+1,rn=m?N1:1,ye=0,be=0,wn=!1,Re=g+2*_,at=0,Ga=g,yn=.12,dr(.45),Kt(0,g),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(S=>ae(S[0],S[1]*(st?1.12:1),g+.012,_*2.6,.04,S[2])),te(41,.42,g+.012),te(29,.22,g+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(S=>mt(zt(S[0])/rn,S[1],.015,4.5)),kr(g,.06))}let ji=Se?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:ca.concat(bl)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][Jt-1]:null;function hr(u,m,g){let _=ji.pc[u],S=[];for(let T=m;T<=g;T++)_.indexOf((T%12+12)%12)>=0&&S.push(T);return S}function O1(u,m,g,_){let S=ji.pc[u];return hr(u,m,g).filter(T=>T>=50||(T%12+12)%12===S[0]||(T%12+12)%12===S[2]).slice(0,_)}function Br(u,m,g,_,S){if(en.length>80){let jt=h?h.currentTime:0;en=en.filter(Tn=>Tn.bis>jt)}if(!Ie||ge||!(m>0))return;m*=1.5;let T=Pe(g),C=zt(u),U=S||.25,K=Math.max(.4,_||2),ee=h.createGain();ee.gain.setValueAtTime(1e-4,T),ee.gain.linearRampToValueAtTime(m,T+U),ee.gain.setTargetAtTime(1e-4,T+K,.4);let ie=h.createBiquadFilter();ie.type="lowpass",ie.frequency.value=Math.min(2800,C*5),ie.Q.value=.3;let se=h.createBiquadFilter();se.type="peaking",se.frequency.value=780,se.Q.value=1.4,se.gain.value=7;let Z=h.createBiquadFilter();Z.type="peaking",Z.frequency.value=1180,Z.Q.value=1.8,Z.gain.value=5,ie.connect(se),se.connect(Z),Z.connect(ee),(f?[-7,7]:[-10,0,10]).forEach(function(jt){let Tn=h.createOscillator(),Ni=h.createGain();Tn.type="sawtooth",Tn.frequency.value=C,Tn.detune.value=jt,Ni.gain.value=f?.5:.36,Tn.connect(Ni),Ni.connect(ie),Tn.start(T),Tn.stop(T+K+1.8)});let Ve=h.createGain();ee.connect(Ve),en.push({g:Ve,von:T,bis:T+K+1.8});let dt=h.createGain();dt.gain.value=.45,Ve.connect(dt),dt.connect(F),Ve.connect(J)}function Qi(u,m){if(!Ie||ge||!(u>0))return;u*=1.5;let g=Pe(m),_=h.createOscillator(),S=h.createGain();_.type="sine",_.frequency.value=zt(ji?ji.tr:29),S.gain.setValueAtTime(1e-4,g),S.gain.exponentialRampToValueAtTime(u,g+.006),S.gain.exponentialRampToValueAtTime(1e-4,g+.95);let T=h.createGain();T.gain.value=.3,_.connect(S),S.connect(F),S.connect(T),T.connect(J),_.start(g),_.stop(g+1);let C=h.createBufferSource(),U=h.createBiquadFilter(),K=h.createGain();C.buffer=Er,U.type="lowpass",U.frequency.value=520,U.Q.value=.6,K.gain.setValueAtTime(u*.9,g),K.gain.exponentialRampToValueAtTime(1e-4,g+.28),C.connect(U),U.connect(K),K.connect(F),K.connect(T),C.start(g),Ar(S,g,g+1),Ar(K,g,g+.3)}function Cr(u,m,g,_){if(!Ie||ge||!(u>0))return;let S=Pe(m),T=g||2.6,C=h.createBufferSource(),U=h.createBiquadFilter(),K=h.createBiquadFilter(),ee=h.createGain();C.buffer=Tr,C.loop=!0,U.type="highpass",U.frequency.value=3e3,K.type="lowpass",K.frequency.value=8e3,ee.gain.setValueAtTime(1e-4,S),_?(ee.gain.exponentialRampToValueAtTime(u,S+_),ee.gain.exponentialRampToValueAtTime(1e-4,S+_+.08)):(ee.gain.exponentialRampToValueAtTime(u,S+.012),ee.gain.exponentialRampToValueAtTime(1e-4,S+T)),C.connect(U),U.connect(K),K.connect(ee),ee.connect(F),ee.connect(J),C.start(S),C.stop(S+(_?_+.2:T+.1)),Ar(ee,S,S+(_||T))}function ua(u,m,g,_){if(!Ie||ge||!(m>0))return;m*=2;let S=Pe(g),T=zt(u),C=h.createGain(),U=h.createBiquadFilter();C.gain.setValueAtTime(1e-4,S),C.gain.exponentialRampToValueAtTime(m,S+.006),C.gain.exponentialRampToValueAtTime(m*.25,S+.11),C.gain.exponentialRampToValueAtTime(1e-4,S+W*.9),U.type="lowpass",U.Q.value=2,U.frequency.value=Math.min(3e3,500+2400*(_||.3)),U.connect(C),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(ie){let se=h.createOscillator(),Z=h.createGain();se.type=ie[0],se.frequency.value=T,se.detune.value=ie[1],Z.gain.value=ie[2],se.connect(Z),Z.connect(U),se.start(S),se.stop(S+W+.1)});let K=h.createGain();K.gain.value=.5,C.connect(K),K.connect(F);let ee=h.createGain();ee.gain.value=.5,C.connect(ee),ee.connect(J),Ar(C,S,S+W)}function H1(u,m,g){let _=h.createBufferSource(),S=h.createBiquadFilter(),T=h.createGain();_.buffer=Tr,_.loop=!0,S.type="bandpass",S.frequency.value=1500,S.Q.value=.5,T.gain.setValueAtTime(1e-4,u),T.gain.exponentialRampToValueAtTime(g,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.06),_.connect(S),S.connect(T),T.connect(F),T.connect(J),_.start(u),_.stop(m+.15)}function E2(u,m){let g=Re;for(;g-W>m+.14;)g-=W;for(;g<m+.14;)g+=W;if(g<kt+2*W&&(g=kt+2*W),g>m+6*W)return;kt=g;let _=Math.max(0,ye+Math.round((g-Re)/W)),S=He===3?(_>>3)%4:pe>=0&&pe<4?pe:0,T=hr(S,55,86),C=T[Math.min(T.length-1,u)],U=ut[S],K=ji.stil;H1(m,g,.028+.004*u),te(Bi(U),.1+.01*u,g),K!=="weite"&&Qi(.08+.012*u,g),Br(C,.05+.004*u,g,W*6,.03),Br(C-12,.024,g,W*6,.05),ae(C,.03+.003*u,g,W*3,.05,3),K==="trailer"&&ae(Bi(U)+12,.05,g,W*2.5,.03,3.4),K==="puls"&&(ua(C,.05,g,.6),ua(C-12,.035,g+W,.4)),kr(g,.012+.002*u)}function Wa(u,m,g,_,S,T){let C=ji.stil;if(C==="trailer")_t(_+12+uh[m],S*C0[m],u),T&&_t(_+12+uh[m],S*.5,u+W/2);else if(C==="puls"){let U=hr(g,57,76),K=.25+Math.min(.45,S*8);ua(U[[0,1,2,1,3,2,1,2][m]%U.length],S*(m%4===0?1.25:1),u,K),T&&ua(U[[2,3,1,3,4,3,2,0][m]%U.length],S*.7,u+W/2,K)}else C==="weite"?(_t(_+[12,19,24,19][m%4],S*.9,u),T&&m%2===0&&_t(_+24,S*.4,u+W/2)):(_t(_+[0,12,7,12][m%4],S,u),T&&_t(_+12+[0,7,12,7][m%4],S*.55,u+W/2))}function V1(u,m,g,_,S){let T=W*2;ji.mel[u%8].forEach(function(C){let U=m+C[1]*T,K=C[2]*T*.95,ee=C[0]+ji.okt;ae(ee,g,U,K,.06,ji.hf),_&&ae(ee-12,g*_,U,K,.06,4.2),S&&ae(ee+12,g*S,U,K,.08,3),ji.stil==="puls"&&S&&ua(C[0],g*.5,U,.5)})}function T2(u,m,g,_,S,T){let C=.8+.03*et,U=Bi(S);if(m===0?te(U,(.12+.08*T)*C,u):m===4&&et>=2&&te(U,(.05+.05*T)*C,u),et>=4&&m===0&&Qi(.08*C,u),et>=6&&m===4&&Qi(.05*C,u),Wa(u,m,_,S,(.012+.0035*et+.014*T)*C,et>=5),et>=6&&m%2&&Kn(.008+.002*et,u),m===0){let K=hr(_,55,86),ee=Math.min(et,f?3:6);for(let ie=Math.max(0,et-ee);ie<et;ie++)Br(K[Math.min(K.length-1,ie)],.012+.0015*et,u,W*7.6,.2);ae(S+12,.018*C,u,W*7.5,.25,3.4),V1(g,u,(.042+.022*T)*C,et>=7?.4:0,0)}}function A2(u,m,g){let _=ji.dom,S=ut[_],T=Bi(S),C=1+.7*g,U=ji.stil;if((m%2===0||g>.35)&&te(T,((m===0?.16:m%2?.05:.09)+.14*g)*C,u),g>.62&&te(T,(.03+.3*(g-.62))*C,u+W/2),g>.86&&(te(T,(.03+.3*(g-.62))*C,u+W/4),te(T,(.03+.3*(g-.62))*C,u+3*W/4)),(m===0||g>.3&&m===4||g>.7&&m%2===0)&&Qi((.1+.14*g)*C,u),_t(S+(m%2?12:0),(.03+.05*g)*C,u),g>.3&&_t(S+12+[0,7,12,7][m%4],(.014+.035*g)*C,u+W/2),U==="puls"){let ee=hr(_,57,76);ua(ee[m%ee.length],(.02+.04*g)*C,u,.3+.6*g),g>.4&&ua(ee[(m+2)%ee.length],(.015+.03*g)*C,u+W/2,.3+.6*g)}g>.25&&(Kn((.008+.03*g)*C,u),g>.55&&Kn((.006+.022*g)*C,u+W/2));let K=Math.min(3,Math.floor(g*4));if(K!==Qt||m===0&&u-Dt>W*3.5){let ee=K!==Qt,ie=W*(ee&&m?5:7.5),se=ji.steig[K];Qt=K,Dt=u,ae(se,(.055+.04*g)*C,u,ie,.08,3.6),ae(se-12,(.035+.03*g)*C,u,ie,.08,4),ee&&(te(T,.22*C,u),Qi(.16*C,u))}m===0&&(hr(_,55,84).slice(0,f?3:6).forEach((ee,ie)=>Br(ee,(.014+.03*g)*(1-.06*ie),u,W*7.8,.15)),ae(S,(.03+.03*g)*C,u,W*7.6,.1,4.2),g>.5&&Cr(.008+.045*(g-.5),u,0,W*7.9))}function R2(u,m,g,_,S,T){let C=ut[_],U=Bi(C),K=ji.stil,ee=(.6+.4*qt)*(1.05+.6*S)*(T?1.2:1),ie=K==="puls"?[1,0,.75,0,1,0,.75,0]:K==="trailer"?[1,0,0,.6,0,0,.8,0]:K==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];ie[m]&&Qi(.16*ie[m]*ee,u),K==="trailer"&&S>.7&&m===7&&(Qi(.07*ee,u),Qi(.1*ee,u+W/2));let se=[.32,0,0,.12,.22,0,.16,.1][m];K==="puls"?m%4===2&&te(U,.12*ee,u):se&&te(U,se*ee,u),m===0&&U-12>=28&&te(U-12,(T?.2:.12)*ee,u),Wa(u,m,_,C,(.03+.03*S)*ee,!0),(K==="puls"||S>.6)&&m%2&&Kn((.01+.02*S)*ee,u),m===0&&(hr(_,55,84).slice(0,f?3:6).forEach((Z,Ve)=>Br(Z,(.018+.022*S)*ee*(1-.06*Ve),u,W*7.8,.12)),ae(C,(.035+.02*S)*ee,u,W*7.6,.1,4.4),ae(C+7,(.02+.012*S)*ee,u,W*7.6,.12,4),K==="trailer"&&g%2===0&&ae(U,.05*ee,u,W*3,.03,3.2),V1(g,u,(.055+.035*S)*ee,.55,S>.55||T?.3:0),g%4===0&&Cr((T&&g===0?.045:.02)*ee,u,2.4)),m===6&&g%4===3&&Cr(.012+.02*S,u,0,W*1.9)}function C2(u,m,g,_,S){let T=d(0,8*W,u-Ga),C=(.62+.38*qt)*(1-.7*vn)*(.4+.6*T),U=D0[g%4][m];if(U>=0){let K=hr(_,74,92);mt(zt(K[U%K.length])/rn,.055*C,Math.max(0,u-h.currentTime),2.6,en)}m===0&&(ae(S+12,.018*C,u,W*7.6,.4,3.2),hr(_,60,72).slice(0,3).forEach(K=>Br(K,.011*C,u,W*7.6,.5))),ji.stil==="puls"&&m%2===0&&ua(hr(_,57,70)[(m>>1)%3],.012*C,u,.2)}function P2(){let u=En;if(u<O.werk1[0]-.01?Hn=0:u>O.werk2[1]+.012?Hn=2:u>O.werk1[1]+.012?Hn=u<O.werk2[0]-.01?1:Math.max(1,Hn):Hn=Math.min(1,Hn),He<4)return{m:He,e:0,bau:-1};if(He===4)return{m:3,e:In,bau:In};if(Hn===0){let m=x((u-We)/(L0-We),0,1);return{m:4,e:.6+.4*Math.min(1,m/.7),bau:m>.7?(m-.7)/.3:-1}}if(Hn===1&&u>O.werk1[2]){let m=x((u-O.werk1[2])/(F0-O.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,m/.45),bau:m>.45?(m-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let k0=-1;function L2(u){let m=P2();ye%8===0&&m.m===6&&k0===5&&(ye=0,be=0,Qi(.2,u),te(Bi(ut[0]),.2,u),Cr(.03,u,2.4)),k0=m.m;let g=ye%8,_=(ye>>3)%8,S=_%4,T=qt;g===0&&_===0&&be++,rn!==1&&g===0&&(rn=1,pe=-1);let C=He===0||He===2?0:m.bau>=0?ji.dom:S,U=ut[C];if(g===0){let K=He<3?.4:He===3?.3:m.m===3?.3+.25*m.e:m.m===4||m.m===6?.3+.2*m.e:.1;Math.abs(K-yn)>.03&&(yn=K,dr(m.m===5?.5:1.1))}if(g===0&&C!==pe&&Kt(C,u),He===0)g===0&&te(Bi(ut[0]),.04,u);else if(He===1)g===0&&(te(Bi(U),.06+.08*T,u),ae(U+12,.02+.014*gn,u,W*7,.3,3.2),Br(U+24,.008+.01*gn,u,W*7.6,.5)),T>.12&&g%2===0&&_t(U+12,.015+.025*T,u);else if(He===2){let K=d(O.ring[0],O.zuend,En),ee=ut[ji.dom];g%2===0&&te(Bi(g%4?ee:U),.06+.18*K,u),_t(U+(g%2?12:0),.025+.045*K,u),g===0&&(ae(U+19,.035+.03*K,u,W*7,.2,3.2),Br(U+24,.012+.015*K,u,W*7.6,.4))}else He===3?T2(u,g,_,C,U,T):m.bau>=0?A2(u,g,m.bau):m.m===4||m.m===6?R2(u,g,_,C,m.e,be===1&&wn&&_<4):C2(u,g,_,C,U);m.bau<0&&(Qt=-1),ye++}function F2(u,m,g){let _=W*2,S=ji.stil,T=ut[0],C=Bi(T),U=C-12>=28?C-12:C;if(u==="ring")hr(0,T+12,T+36).slice(0,6).forEach((K,ee)=>{ae(K,.032-.003*ee,g+.02+ee*.07,_*3.5,.3,3.4),Br(K+12,.022,g+.05+ee*.09,_*3.5,.4)}),te(C,.24,g+.02),kr(g+.02,.02);else if(u==="muendung")et=Math.max(et,Math.min(8,m+1)),E2(Math.min(7,m),g);else if(u==="zuenden2")rn=1,Yn(g),kn(g),et=0,He=3,ye=0,be=0,Re=g+.03,qt=Math.max(qt,.7),at=g+4*_,te(U,.28,g+.02),Qi(.16,g+.02);else if(u==="bruch"){let K=S==="puls"?1:S==="trailer"?2:4,ee=g+K*_,ie=g+.015;if(rn=1,Yn(g),kn(g),He=5,Hn=0,ye=0,be=0,wn=!0,Re=ee,qt=Math.max(qt,.85),at=ee+8*_,Qt=-1,ni=0,Oe||F.gain.setTargetAtTime(gi(),g,.015),Kt(0,g),yn=.6,dr(.25),O1(0,U,T+40,f?7:10).forEach((se,Z)=>ae(se,Z<2?.042:.03,ie,_*Math.max(1.6,K*.95),.04,se<50?5:4)),hr(0,T+12,T+40).slice(0,f?4:7).forEach(se=>Br(se,.03,ie,_*Math.max(1.5,K*.95),.04)),Qi(.5,ie),te(C,.36,ie),U!==C&&te(U,.24,ie),Cr(.07,ie,3.4),kr(g,.05),S==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(Z){let Ve=g+Z[1]*_;ae(Z[0],Z[3],Ve,Z[2]*_*.95,.04,4.6),ae(Z[0]-12,Z[3]*.6,Ve,Z[2]*_*.95,.05,4.6),te(Z[0]===60?36:41,.2+.06*Z[1],Ve),Qi(.12+.04*Z[1],Ve)});let se=g+3*_;Kt(1,se),ae(72,.09,se,_*.98,.04,4.4),ae(60,.05,se,_*.98,.05,4.6),[36,48,55,64].forEach(Z=>ae(Z,.04,se,_*.98,.05,5)),hr(1,55,79).forEach(Z=>Br(Z,.022,se,_*.98,.06));for(let Z=0;Z<4;Z++)te(36,.14+.07*Z,se+Z*W/2),_t(36+(Z%2?12:0),.06+.012*Z,se+Z*W/2);Cr(.05,se+.02,0,_*.95)}else if(S==="trailer"){[C,C+7,C+12].forEach(se=>ae(se,.06,ie,_*1.9,.05,3));for(let se=0;se<4;se++)Qi(.1+.05*se,g+_+se*W/2),te(C,.1+.05*se,g+_+se*W/2);Cr(.05,g+_,0,_*.97)}else if(S==="puls")hr(0,57,76).slice(0,2).forEach((se,Z)=>ua(se,.05,g+_/2+Z*W/2,.7)),Qi(.14,g+_/2),Cr(.035,g+.1,0,_*.85);else{for(let se=0;se<18;se++)te(C,.05+.016*se,g+_+se*W/3);ae(T+12,.05,g+_,_*3,.3,4),ae(T+19,.04,g+_,_*3,.3,4),Cr(.06,g+_,0,_*2.97)}}else if(u==="werk"){Yn(g),kn(g),Hn=m+1,rn=1,ye=0,be=0,wn=!1,Re=g+2*_,at=0,Ga=g,yn=.12,dr(.45),Qt=-1,k0=5,Kt(0,g);let K=g+.012;O1(0,T,T+40,f?7:10).forEach(ee=>ae(ee,.03,K,_*2.6,.04,ee<50?5:3.8)),hr(0,T+12,T+36).slice(0,f?3:5).forEach(ee=>Br(ee,.022,K,_*2.2,.04)),Qi(.42,K),te(C,.36,K),U!==C&&te(U,.2,K),Cr(.05,K,3),hr(0,76,92).slice(0,4).forEach((ee,ie)=>mt(zt(ee)/rn,[.08,.066,.056,.045][ie],.015,4.5)),kr(g,.06)}}let fr=1,Ic=0,Ms=null,U0=0,fh=null,dh=null,B0=0,N0=0,G1=0,Nr=0,qa=0,To=-1,Ao=0,I2=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],W1=.585,D2=2,q1=.5,ph=.65;function O0(u,m,g){let _=I2[u],S=[];for(let T=m;T<=g;T++)_.indexOf(T%12)>=0&&S.push(T);return S}function z2(){let u=h.createBufferSource(),m=h.createBiquadFilter(),g=h.createBiquadFilter(),_=h.createGain();Ms=h.createGain(),Ms.gain.value=0,u.buffer=Tr,u.loop=!0,m.type="lowpass",m.frequency.value=260,m.Q.value=.8,g.type="lowpass",g.frequency.value=420,u.connect(m),m.connect(g),g.connect(Ms);let S=h.createBiquadFilter(),T=h.createGain();S.type="bandpass",S.frequency.value=520,S.Q.value=.5,T.gain.value=.22,u.connect(S),S.connect(T),T.connect(Ms),_.gain.value=.3,Ms.connect(F),Ms.connect(_),_.connect(J),u.start();let C=U=>{let K=h.createGain(),ee=h.createBiquadFilter(),ie=h.createGain();return K.gain.value=0,ee.type="lowpass",ee.frequency.value=420,ee.Q.value=.4,ee.connect(K),U.forEach((se,Z)=>(f?[0]:[-6,6]).forEach(Ve=>{let dt=h.createOscillator(),jt=h.createGain();dt.type="sawtooth",dt.frequency.value=se,dt.detune.value=Ve,jt.gain.value=[.5,.42,.3][Z]*(f?1.6:1),dt.connect(jt),jt.connect(ee),dt.start()})),ie.gain.value=.5,K.connect(ie),ie.connect(F),K.connect(J),K.tp=ee,K};fh=C([73.42,110,146.83]),dh=C([65.41,98,130.81])}function k2(u,m,g){g>.03&&(g>.25||performance.now()-Gd<260)?Ic=0:Ic+=u;let _=Ic<.45||m<at?1:0;fr+=(_-fr)*(1-Math.exp(-u*(_>fr?14:2.6))),!_&&fr<.02&&(fr=0);{let U=fr<.5?1:0;U!==ra&&(ra=U,!Oe&&Ie&&F.gain.setTargetAtTime(gi(),m,U?.9:.22))}let S=En;S<O.werk1[0]-.01?Hn=0:S>O.werk2[1]+.012?Hn=2:S>O.werk1[1]+.012?Hn=S<O.werk2[0]-.01?1:Math.max(1,Hn):Hn=Math.min(1,Hn);let T=0;if(Nr=0,qa=0,He===3?T=et>=6?.1*(et-5):0:He===4?T=.3+.7*In:He===5&&(Hn===0?(qa=x((S-W1)/(L0-W1),0,1),qa>0&&(Nr=1)):Hn===1?S<=O.werk1[2]?Nr=2:(Nr=1,qa=x((S-O.werk1[2])/(F0-O.werk1[2]),0,1)):Nr=2,Nr===1&&(T=.8*qa)),G1=T,!Ms&&Tr&&z2(),Ms){let U=Math.pow(T,1.4)*fr;Math.abs(U-U0)>.006&&(U0=U,Ms.gain.setTargetAtTime(D2*U*(M>=3?.35:1),m,.1));let K=M>=3?0:1,ee=He===4?Math.pow(x((In-.15)/.85,0,1),1.2)*fr*K:0,ie=Nr===1?Math.pow(qa,1.3)*fr*K:0;Math.abs(ee-B0)>.006&&(B0=ee,fh.gain.setTargetAtTime(q1*ee,m,.09),fh.tp.frequency.setTargetAtTime(420+830*ee,m,.09)),Math.abs(ie-N0)>.006&&(N0=ie,dh.gain.setTargetAtTime(q1*.85*ie,m,.09),dh.tp.frequency.setTargetAtTime(420+700*ie,m,.09))}let C=Nr===2?.5:.4+.6*fr;Math.abs(C-yn)>.04&&(yn=C,dr(.8))}function U2(u,m,g){let _=W/2;Re<g-.5&&Eo(g);let S=Re+Math.round((g+m-Re)/_)*_;for(;S<g+.004;)S+=_;S<kt+W&&(S=kt+W),kt=S,et=Math.max(et,Math.min(8,u+1));let T=Math.max(0,ye+Math.round((S-Re)/W)),C=He===3?(T>>3)%4:pe>=0&&pe<4?pe:0,U=O0(C,55,86),K=U[Math.min(U.length-1,u)],ee=ut[C];return S-g>.07&&H1(g,S,.02+.003*u),te(Bi(ee),.1+.01*u,S),Qi(.08+.012*u,S),Br(K,.05+.004*u,S,W*6,.03),Br(K-12,.024,S,W*6,.05),ae(K,.03+.003*u,S,W*3,.05,3),kr(S,.012+.002*u),S-g}function B2(u){let m=ye%8,g=(ye>>3)%4;m===0&&g===0&&be++;let _=u<at?1:fr;if(ur!=="aus"&&He===5&&(_<=.08||U1(u,m,g,_))){ye++;return}if(He===5&&Nr){N2(u,m,_),ye++;return}To=-1,Ao=0;let S=In,T=He===0||He===2||He===4&&S>.2,C=T?0:g,U=ut[C],K=qt,ee=1-.7*vn;if(_<.03){He!==4&&(Qt=-1),ye++;return}if(m===0&&C!==pe&&Kt(C,u),He===0)m===0&&te(38,.04*_,u);else if(He===1)m===0&&(te(U,(.07+.1*K)*_,u),ae(U+12,(.023+.016*gn)*_,u,W*7,.3)),K>.12&&_t(U+(m%2?12:0),(.02+.035*K)*_,u);else if(He===2){let ie=d(O.ring[0],O.zuend,En);m%2===0&&te(m%4?45:38,(.06+.2*ie)*_,u),_t(38+(m%2?12:0),(.03+.05*ie)*_,u),m===0&&ae(57,(.04+.03*ie)*_,u,W*7,.2)}else if(He===3)m===0?te(U,(.16+.1*K)*_,u):m===4?te(U,(.07+.06*K)*_,u):(et>=6&&m===6||et>=7&&m===3||et>=8&&(m===2||m===7))&&te(U,(.045+.012*(et-5)+.04*K)*_,u),_t(U+(m%2?12:0),(.03+.04*K)*_,u),m===0&&et>=3&&ae(U+12,(.01+.002*et)*_,u,W*7.5,.3),m===0&&et>=[1,3,5,7][g]&&Ji(g,u,W*2,(.05+.03*K+.004*et)*_,et>=7);else if(He===4){let ie=(.9+.7*S)*_;m===0||m===4||S>.15&&(m===3||m===6)?te(U,((m===0?.2:.12)+.14*S)*ie,u):S>.3&&te(38,ph*(.05+.3*(S-.3))*ie,u),S>.55&&te(38,ph*(.04+.4*(S-.55))*ie,u+W/2),_t(U+(m%2?12:0),(.045+.05*S)*ie,u),S>.45&&_t(U+12+(m%2?0:7),(.012+.03*S)*ie,u+W/2),M>=3&&(Z1(S>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(S,1.2))*_,u),M===5&&S>.45&&ha(50,(.03+.3*(S-.45))*_,u+W/2)),S>.3&&(Kn((.008+.02*S)*_,u),Kn((.005+.015*S)*_,u+W/2));let se=Math.min(3,Math.floor(S*4));if(se!==Qt||m===0&&u-Dt>W*3.5){let Z=se!==Qt;Qt=se,Dt=u,ae([69,72,74,76][se],(.06+.04*S)*ie,u,W*(Z&&m?5:7.5),.1),ae([57,60,62,64][se],(.03+.025*S)*ie,u,W*(Z&&m?5:7.5),.1,4),se===3&&(ae(64,.05*ie,u,W*7.5,.12),ae(57,.05*ie,u,W*7.5,.12))}}else if(M>=3)G2(u,m,g,_);else{let ie=(.25+.75*K)*ee*_,se=[.4,0,0,.16,.28,0,.2,0][m],Z=be===1&&wn;se&&(vn<.6||m===0)&&te(U,se*ie,u),Z&&m===0&&te(U-12,.19*ie,u),vn<.6&&_t(U+(m%2?12:0),(.03+.05*K)*ee*_,u),m===0&&(be%2===1&&vn<.5?Ji(g,u,W*2,(.05+.05*K)*ee*_,!0,Z):ae(U+24,(.035+.02*K)*ee*_,u,W*7.5,.25)),be%2===0&&(m===2||m===5)&&vn<.6&&mt($e[4+ye*3%6],.03*ie,Math.max(0,u-h.currentTime),2)}He!==4&&(Qt=-1),ye++}function N2(u,m,g){let _=ye>>3,S=qt;if(Nr===1){if(Ao=0,g<.03)return;let se=qa;g*=.85+.75*se,To<0&&(kn(u),Kt(3,u)),m%4===0?te(36,((m===0?.15:.09)+.13*se)*g,u):(m%2===0?se>.15:se>.4)&&te(36,ph*(.035+.15*se)*g,u),se>.55&&te(36,ph*(.035+.4*(se-.55))*g,u+W/2),_t(36+(m%2?12:0),(.035+.05*se)*g,u),se>.35&&_t(48+(m%2?0:7),(.012+.03*se)*g,u+W/2),M>=3&&(Z1(se>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(se,1.2))*g,u),M===5&&se>.45&&ha(50,(.03+.25*(se-.45))*g,u+W/2));let Z=Hn?[67,69,70,72]:[62,64,65,67],Ve=Math.min(3,Math.floor(se*4));if(Ve!==To||m===0&&u-Dt>W*3.5){let dt=Ve!==To,jt=W*(dt&&m?5:7.5);To=Ve,Dt=u,ae(Z[Ve],(.05+.035*se)*g,u,jt,.1),ae(Z[Ve]-12,(.03+.02*se)*g,u,jt,.1,4),ae(48,(.03+.02*se)*g,u,jt,.15,4)}return}To=-1,m===0&&(fr<.5&&u>=at?Ao++:Ao=0);let T=Math.max(g,1-d(8,16,Ao)),C=d(0,8*W,u-Ga),U=1.35*(.7+.3*S)*(1-.6*vn)*(.45+.55*C)*T;if(U<.02)return;let K=[2,3,0,1][_%4],ee=ut[K],ie=(_>>2)%4;if(m===0&&(K!==pe&&Kt(K,u),ae(ee+12,.02*U,u,W*7.6,.4,3.2),ae(ee+19,.011*U,u,W*7.6,.5,3),_%2===0&&te(Bi(ee),.045*U,u)),ie%2===0){let se=D0[(_+ie)%4][m];if(se>=0){let Z=O0(K,74,92);mt(zt(Z[se%Z.length])/rn,.05*U,Math.max(0,u-h.currentTime),2.6,en)}}else m===0&&(ie===1?ca:bl)[_%4].forEach(se=>mt(zt(se[0]+12)/rn,.055*U,Math.max(0,u+se[1]*W*2-h.currentTime),3,en))}function O2(u,m,g){if((u==="bruch"||u==="werk")&&(Ms&&([Ms,fh,dh].forEach(C=>{C.gain.cancelScheduledValues(g),C.gain.setTargetAtTime(0,g,.025)}),U0=B0=N0=0),To=-1,Ic=0),u==="muendung")return et=Math.max(et,Math.min(8,m+1)),!0;if(u==="bruch"&&M>=3){let C=W*2,U=g+2*C,K=g+.015,ee=M===4;if(Yn(g),kn(g),He=5,ye=0,be=0,wn=!0,Re=U,qt=Math.max(qt,.8),at=U+8*C,Qt=-1,ni=0,Oe||F.gain.setTargetAtTime(gi(),g,.015),Kt(ee?2:0,g),(ee?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((ie,se)=>ae(ie,.052-.003*se,K,C*1.3,.03,3.6)),te(ee?41:38,.34,K),Qi(.4,K),Cr(.05,K,3),M===3)[62,64,65,67,69,70,72,74].forEach((ie,se)=>_t(ie,.045+.006*se,g+C+se*W/4)),te(45,.2,g+1.5*C),te(45,.25,g+1.75*C);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach(ie=>{ae(ie[0],.06,g+ie[1]*C,W*.9,.03,3.4),ha(48,.12+.05*ie[1],g+ie[1]*C)});else for(let ie=0;ie<8;ie++)ha(ie<4?43:50,.07+.025*ie,g+C+ie*W/4);return la(.03,g+.9*C,1.05*C),!0}if(u!=="werk")return!1;let _=W*2,S=g+.012,T=m?.95:.87;return Yn(g),kn(g),Hn=m+1,Nr=2,ye=0,be=0,wn=!1,Re=g+2*_,qt=Math.max(qt,.6),at=g+6*_,Ga=g,Ao=0,Kt(2,g),yn=.5,dr(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(m?[[77,.04,3]]:[]).forEach(C=>ae(C[0],C[1]*T,S,_*(M>=3?1.5:2.6),.04,C[2])),te(41,.4*T,S),M<3&&te(29,.22*T,S),Qi(.4*T,S),M>=3&&Cr(.04*T,S,2.6),[77,81,84,89].forEach((C,U)=>mt(zt(C)/rn,[.085,.07,.06,.045][U]*T,.015,4.5)),kr(g,.055),!0}function ha(u,m,g){if(!Ie||ge||!(m>0))return;m*=1.4;let _=Pe(g),S=zt(u),T=h.createOscillator(),C=h.createGain();T.type="sine",T.frequency.value=S,C.gain.setValueAtTime(1e-4,_),C.gain.exponentialRampToValueAtTime(m,_+.004),C.gain.exponentialRampToValueAtTime(1e-4,_+.42);let U=h.createGain();U.gain.value=.35,T.connect(C),C.connect(F),C.connect(U),U.connect(J),T.start(_),T.stop(_+.45);let K=h.createBufferSource(),ee=h.createBiquadFilter(),ie=h.createGain();K.buffer=Er,ee.type="bandpass",ee.frequency.value=Math.min(1400,S*4),ee.Q.value=.8,ie.gain.setValueAtTime(m*.8,_),ie.gain.exponentialRampToValueAtTime(1e-4,_+.12),K.connect(ee),ee.connect(ie),ie.connect(F),ie.connect(U),K.start(_),Ar(C,_,_+.45),Ar(ie,_,_+.15)}function Ml(u,m,g){if(!Ie||ge||!(m>0))return;m*=3;let _=Pe(g),S=zt(u),T=h.createGain(),C=h.createBiquadFilter(),U=h.createBiquadFilter();T.gain.setValueAtTime(1e-4,_),T.gain.exponentialRampToValueAtTime(m,_+.006),T.gain.exponentialRampToValueAtTime(1e-4,_+.19),C.type="lowpass",C.frequency.value=Math.min(3e3,S*9),C.Q.value=.7,U.type="highpass",U.frequency.value=140,C.connect(U),U.connect(T),[[S,.55,-4],[S,.4,5],[S*2,.25,0]].forEach(function(ie){let se=h.createOscillator(),Z=h.createGain();se.type="sawtooth",se.frequency.value=ie[0],se.detune.value=ie[2],Z.gain.value=ie[1],se.connect(Z),Z.connect(C),se.start(_),se.stop(_+.22)});let K=h.createGain();K.gain.value=.6,T.connect(K),K.connect(F);let ee=h.createGain();ee.gain.value=.5,T.connect(ee),ee.connect(J),Ar(T,_,_+.22)}function X1(u,m,g){u.forEach((_,S)=>ae(_,m*(1-.08*S),g,W*.9,.02,3.4))}function Z1(u,m,g){m>.002&&u.forEach(_=>{Ml(_,m,g),Ml(_,m*.85,g+W/2)})}let H2=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],V2={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function G2(u,m,g,_){let S=qt,T=1.25*(1-.7*vn),C=1.4*(.4+.6*S)*T*_,U=be===1&&wn,K=U?1.2:1;if(C<.02)return;let ee=M===4?[2,3,0,1][g]:g,ie=ut[ee],se=Bi(ie),Z=O0(ee,ie+12,ie+26);if(m===0&&ee!==pe&&Kt(ee,u),M===3){let Ve=[ie+12,ie+12,ie+24,ie+12,ie+19,ie+12,ie+24,ie+19];vn<.7&&(Ml(Ve[2*m%8],(.03+.03*S)*T*_*(m%4===0?1.3:1),u),Ml(Ve[(2*m+1)%8],(.022+.024*S)*T*_,u+W/2)),(m===0||m===3||m===6)&&ha(m===0?se+7:se+12,(m===0?.2:.13)*C*K,u),m===0?te(se,.28*C*K,u):m===4&&te(se,.12*C,u),be%2===1&&vn<.5?m===0&&Ji(g,u,W*2,(.05+.045*S)*T*_*K,!0):((m===0||m===3)&&vn<.6&&X1(Z.slice(0,3),(.04+.03*S)*C,u),m===0&&ae(ie+24,(.03+.02*S)*T*_,u,W*7.5,.25)),g===3&&m===4&&vn<.6&&Cr(.012+.02*S,u,0,W*3.9)}else if(M===4){if(vn<.7&&(_t(ie+12+(m%2?12:0),(.028+.03*S)*T*_,u),Ml(ie+24+(m%2?7:0),(.014+.022*S)*T*_,u+W/2)),m===0?te(se,.26*C*K,u):m===4?te(se,.14*C,u):(m===2||m===6)&&ha(43,.07*C,u),g%2===1&&m>=6&&vn<.6&&(ha(m===6?43:47,.12*C,u),ha(m===6?45:50,.14*C,u+W/2)),m===0&&g===0&&Cr((U?.035:.02)*C,u,2.4),m===0){let Ve=be%2?ca:bl,dt=(.05+.04*S)*T*_*K;Ve[g].forEach(jt=>{let Tn=u+jt[1]*W*2,Ni=jt[2]*W*2*.95;ae(jt[0],dt,Tn,Ni,.05,3.4),ae(jt[0]+12,dt*.3,Tn,Ni,.07,2.6),be%2&&mt(zt(jt[0]+12)/rn,dt*.4,Math.max(0,Tn-h.currentTime),2,en)}),ae(ie+19,(.016+.01*S)*T*_,u,W*7.5,.3,3)}}else{let Ve=H2[g];[Ve[2*m],Ve[2*m+1]].forEach((dt,jt)=>{let Tn=V2[dt];Tn&&(vn<.6||dt==="X")&&ha(Tn[0],Tn[1]*C*K,u+jt*W/2)}),m===0&&te(se,.2*C*K,u),vn<.7&&(_t(ie+12+(m%2?7:0),(.03+.03*S)*T*_,u),Ml(ie+24,(.014+.02*S)*T*_,u+W/2)),be%2===1&&vn<.5?m===0&&Ji(g,u,W*2,(.05+.04*S)*T*_*K,!0):vn<.6&&g%2===0&&m<2&&X1([ie+(m?31:24),ie+(m?24:19)],(.05+.03*S)*C,u),m===0&&g===0&&be%2===1&&Cr(.025*C,u,2.4)}}function W2(u,m,g){if(u==="station-wirbel"){ch=+m||0;return}if(u==="station-akzent"){l==="s"&&a2(m,g);return}if(u==="station"){l==="s"&&(o2(m,g),E&&m!=="aus"&&(Nr=0));return}if(Se){F2(u,m,g);return}if(pt){w2(u,m,g);return}if(De){b2(u,m,g);return}if(Ge){x2(u,m,g);return}if(l==="t"){d2(u,m,g);return}if(l==="u"){m2(u,m,g);return}if(!(E&&O2(u,m,g))){if(u==="ring"?(ae(45,.05,0,3.2,.3),ae(52,.04,0,3.2,.3),te(45,.22)):u==="muendung"&&(et=Math.max(et,Math.min(8,m+1))),u==="werk"&&l==="r"&&(te(38,.45),te(26,.25),m===0?(Kt(3),[48,55,64].forEach(_=>ae(_,.06,0,3,.1))):(Kt(0),[50,57,62].forEach(_=>ae(_,.06,0,3,.1))),ht=pe,Le=1,bs=g),l==="r"){if(u==="zuenden2")et=0,Kt(0),te(38,.45),te(26,.28),Ji(0,g+.06,.3,.085,!0),bs=g;else if(u==="muendung"){let _=m%4;Kt(_),te(ut[_],m>=4?.3:.16),Ji(_,g+.03,.27,m>=4?.08:.06,m>=4),bs=g,Le=0}else if(u==="bruch"){He=5,Le=0,ht=0,Ee=0;let _=.7,S=4*_,T=g+.3;oa=T+4*S+2.5;for(let U=0;U<4;U++){let K=T+U*S;Kt(U,K),Ji(U,K,_,.1,!0),te(ut[U],.42,K),te(ut[U],.2,K+2*_),te(ut[U],.14,K+3.5*_);for(let ee=0;ee<8;ee++)_t(ut[U]+(ee%2?12:0),.05,K+ee*_/2)}let C=T+4*S;Kt(0,C),ae(74,.11,C,3.2),ae(62,.08,C,3.2),te(38,.5,C),te(26,.3,C),mt(zt(86),.06,C-h.currentTime,4)}}else if(u==="zuenden2")Yn(g),et=0,He=3,ye=0,Re=g+.03,te(26,.28),Ji(0,g+.04,W*2,.08,!0);else if(u==="muendung"){let _=Math.max(g,Re);for(;_-W>g+.01;)_-=W;_-kt>W*.9&&(kt=_,te(ut[pe],.14,_),_t(ut[pe]+12,.07,_))}else if(u==="bruch"){let _=W*2,S=g+2*_;Yn(g),He=5,ye=0,be=0,wn=!0,Re=S,qt=Math.max(qt,.8),at=S+8*_,Qt=-1,kn(g),ni=0,Oe||F.gain.setTargetAtTime(gi(),g,.015),Kt(0,g),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>ae(T[0],T[1],g+.015,_*2.3,.045,T[2])),te(38,.3,g+.015),te(38,.15,g+_),_t(38,.07,g+_),te(45,.2,g+1.5*_),_t(45,.08,g+1.5*_),te(45,.25,g+1.75*_),_t(50,.09,g+1.75*_),la(.035,g+.9*_,1.05*_)}else if(u==="werk"){let _=W*2,S=ut[pe]||38,T=0;for(let C=Re-W;C>g+.012;C-=W)T++;Yn(g),kn(g);for(let C=1;C<=T;C++)(ye-C)%32===0&&be--;ye=Math.max(0,ye-T),Re=g+.012,Ns=Re,wn=!1,qt=Math.max(qt,.6),at=g+4*_,[[S,.05,5.5],[S+12,.06,5],[S+19,.05,5],[S+24,.06,4],[S+31,.045,3.4],[S+36,.05,3.2]].forEach(C=>ae(C[0],C[1],g+.012,_*2.1,.04,C[2])),te(S,.4,g+.012),te(S-12,.2,g+.012),[[S+36,.085],[S+43,.07],[S+48,.055]].forEach((C,U)=>mt(zt(C[0]),C[1],.015+U*.012,4.2));{let C=h.createBufferSource(),U=h.createBiquadFilter(),K=h.createGain();C.buffer=Ot(1.3,1.8),U.type="highpass",U.frequency.value=2600,U.Q.value=.5,K.gain.setValueAtTime(1e-4,g),K.gain.exponentialRampToValueAtTime(.055,g+.03),K.gain.exponentialRampToValueAtTime(1e-4,g+1.2),C.connect(U),U.connect(K),K.connect(F),K.connect(J),C.start(g)}}}}function dr(u){if(!h)return;let m=h.currentTime,g=M>=3?1-.5*x(Je/.5,0,1):1,_=[.17*g,.13*g,.1*Je,.085*Je,.07*Je];j.forEach((S,T)=>{S.g.gain.setTargetAtTime(_[T]*yn*R0,m,u||1.4)}),Y.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow(Je,1.4),m,1)}function K1(){if(ge||!h&&!_i())return!1;if(h.state==="suspended"&&h.resume(),!Ie){Ie=!0,F.gain.setTargetAtTime(gi(),h.currentTime,.9),dr();try{sessionStorage.setItem("lw-ton","an")}catch{}}return Dr&&!Va&&(Va=setInterval(function(){Ie&&!ge&&!Oe&&!document.hidden&&h.state==="running"&&fi>=0&&Eo(h.currentTime)},90)),!0}return{start:K1,laeuft:()=>Ie&&!ge,aus:()=>ge,voraus:()=>h&&Dr?+(Re-h.currentTime).toFixed(3):null,schalte(){ge=!ge;try{sessionStorage.setItem("lw-ton",ge?"aus":"an")}catch{}return ge?(h&&F.gain.setTargetAtTime(0,h.currentTime,.15),Ie=!1):K1(),!ge},takt(u,m,g,_,S){if(!Ie||ge)return;let T=h.currentTime;Math.abs((S||0)-Qe)>.02&&(Qe=S||0,Oe||F.gain.setTargetAtTime(gi(),T,2.2));let C=(De?.55:pt||Se?.62:1)*(_?(.35+.65*d(We+.005,.62,m))*(1-.72*d(.84,.97,m))*((Ge||pt||Se)&&Hn?.5:1):Ge&&m>=O.ring[0]?.2+.12*d(O.linie,We,m):0);Math.abs(C-Je)>.02&&(Je=C,dr());let U=Math.min(1,Math.abs(g)*9);ve.gain.setTargetAtTime(U*.16,T,.12),ue.frequency.setTargetAtTime(350+U*1500,T,.2),$i&&i2(u,m,g,_,T,U);{let K=m>=O.eng[0]&&m<O.zuend?Math.floor((m-O.eng[0])/(O.zuend-O.eng[0])*6):-1;K>hi&&K>=0&&g>0&&(mt(xn[K],.03+.006*K,0,1.3),$i&&te(K%2?mn+7:mn,.1+.035*K)),hi=K}if(it+=u,!$i&&it>13&&(it=0,pe=(pe+1)%Rn.length,j.forEach((K,ee)=>K.os.forEach(ie=>ie.frequency.setTargetAtTime(Rn[pe][ee],T,1.3)))),nn-=u*(1+U*2)*(E?.35+.65*fr:1),nn<=0){nn=((_?.7:1.8)+Math.random()*(_?1.9:3.2))*(1+2.5*Qe);let K=_?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((Ge||pt||Se)&&m>=O.ring[0])&&!(E&&Nr===2)&&!(E&&(ur!=="aus"||fr<.3))&&mt($e[K]*(pe===1&&!$i?.943874:1),(_?.05:.035)*(1-.5*Qe)*(E?.6+.4*fr:1),0,3)}},ereignis(u,m){if(!Ie||ge)return;let g=h.currentTime;if($i&&W2(u,m,g),u==="bruch"){let _=h.createOscillator(),S=h.createGain();_.type="sine",_.frequency.setValueAtTime(96,g),_.frequency.exponentialRampToValueAtTime(30,g+1.5);let T=Ge||Se?.36:Dr?M>=3?.42:.6:1;S.gain.setValueAtTime(.9*T,g),S.gain.exponentialRampToValueAtTime(1e-4,g+2),_.connect(S),S.connect(F),_.start(g),_.stop(g+2.1);let C=h.createBufferSource(),U=h.createBiquadFilter(),K=h.createGain();C.buffer=Ot(1.6,1.5),U.type="lowpass",U.frequency.setValueAtTime(8e3,g),U.frequency.exponentialRampToValueAtTime(160,g+1.4),K.gain.value=.4*T,C.connect(U),U.connect(K),K.connect(F),K.connect(J),C.start(g),(bt==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:bt==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((ee,ie)=>mt(ee,(Ge?.07:.11)*(T<1?.7:1),.03+ie*.07,4.5)),Je=.5,dr()}else if(u==="werk"&&!Dr){let _=h.createOscillator(),S=h.createGain();_.type="sine",_.frequency.setValueAtTime(110,g),_.frequency.exponentialRampToValueAtTime(41,g+1.2),S.gain.setValueAtTime(.55,g),S.gain.exponentialRampToValueAtTime(1e-4,g+1.6),_.connect(S),S.connect(F),_.start(g),_.stop(g+1.7);let T=h.createBufferSource(),C=h.createBiquadFilter(),U=h.createGain();T.buffer=Ot(1.3,1.8),C.type="lowpass",C.frequency.setValueAtTime(400,g),C.frequency.exponentialRampToValueAtTime(5200,g+.5),U.gain.value=.16,T.connect(C),C.connect(U),U.connect(F),U.connect(J),T.start(g),(l==="s"?m?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:m?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((K,ee)=>mt(K,.1-ee*.012,.04+ee*.09,4.2))}else if(u==="ring"){bt==="w"?(mt(1318.51,.075,0,3.6),mt(2637.02,.03,.02,3),mt(1760,.035,.09,3.2)):(mt(1174.66,.075,0,3.6),mt(2349.32,.04,.02,3),mt(1760,.035,.09,3.2));let _=h.createBufferSource(),S=h.createBiquadFilter(),T=h.createGain();_.buffer=Ot(1.1,1.6),S.type="bandpass",S.Q.value=1.1,S.frequency.value=1500,T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.04,g+.12),T.gain.exponentialRampToValueAtTime(1e-4,g+1),_.connect(S),S.connect(T),T.connect(F),T.connect(J),_.start(g)}else if(u==="enger")mt(bt==="w"?659.25:587.33,.03,.1,2);else if(u==="zuenden2"){let _=h.createOscillator(),S=h.createOscillator(),T=h.createGain();_.type="sine",S.type="sine",_.frequency.value=bt==="v"?98:bt==="w"?110:l==="z2"?73.42:65.41,S.frequency.value=_.frequency.value*2;let C=h.createGain();C.gain.value=.3,S.connect(C),C.connect(T),T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.4,g+.02),T.gain.exponentialRampToValueAtTime(1e-4,g+1.4),_.connect(T),T.connect(F),T.connect(J),_.start(g),S.start(g),_.stop(g+1.5),S.stop(g+1.5);let U=h.createBufferSource(),K=h.createBiquadFilter(),ee=h.createGain();U.buffer=Ot(.7,3),K.type="lowpass",K.frequency.value=1500,K.Q.value=.5,ee.gain.value=.13,U.connect(K),K.connect(ee),ee.connect(F),ee.connect(J),U.start(g),(bt==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((ie,se)=>mt(ie[0],ie[1],.02+se*.045,4.2))}else if(u==="muendung"&&!De&&!pt&&!Se&&!E){let _=$e[2+m%8];mt(_,.05,0,3.4),mt(_*1.5,.018,.06,2.6);let S=h.createOscillator(),T=h.createGain();S.type="sine",S.frequency.value=_/4,T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.07,g+.12),T.gain.exponentialRampToValueAtTime(1e-4,g+1.6),S.connect(T),T.connect(F),S.start(g),S.stop(g+1.7)}else if(u==="zuenden")mt(1174.66,.11,0,3.6),mt(2349.32,.035,.015,2.2),mt(1760,.045,.11,3.2);else if(u==="welle")mt($e[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(u==="tipp")mt($e[4+m%9],.016,0,.8);else if(u==="funke")mt(1174.66,.09,0,3),mt(1760,.06,.12,3.4);else if(u==="feld")mt(1174.66,.045,0,2.6),mt(1760,.03,.12,2.8);else if(u==="bahn")mt($e[2+m%7],.04,0,2.2);else if(u==="idee")gn=x(m,0,1);else if(u==="wunsch"){let _=Zn[Math.min(Zn.length-1,Math.floor(gn*Zn.length))];ci(_,.13),mt(_*1.5,.04,.07,2.2)}},ducke(u){Oe=u,h&&Ie&&F.gain.setTargetAtTime(gi(),h.currentTime,u?Dr?.7:.25:.8)},pegel(){if(!Q)return 0;let u=new Float32Array(Q.fftSize);Q.getFloatTimeDomainData(u);let m=0;for(let g=0;g<u.length;g++)m+=u[g]*u[g];return Math.sqrt(m/u.length)},muendung(u,m){return E&&Ie&&!ge&&h?U2(u,m,h.currentTime):null},sicht(u){if(!h)return;let m=h.currentTime;if(!u)F.gain.cancelScheduledValues(m),F.gain.setTargetAtTime(0,m,.06),Yn(m),kn(m),setTimeout(function(){document.hidden&&h.state==="running"&&h.suspend()},320);else if(Ie&&!ge){let g=function(){let _=h.currentTime;Re=0,F.gain.cancelScheduledValues(_),F.gain.setTargetAtTime(gi(),_,.7)};h.state==="suspended"?h.resume().then(g,g):g()}},s2(){return E?{wach:+fr.toFixed(2),mod:Nr,bau:+qa.toFixed(2),spann:+G1.toFixed(2),zu:et,teil:He,nachWerk:Hn,steh:+Ic.toFixed(1),ruhTakte:Ao,st:ur,stAn:+ch.toFixed(2)}:null},zustand(){return h?h.state:"keiner"},rate(){return h?Math.round(h.sampleRate/1e3)+" kHz":"aus"},messer(){return Q},leiser(){return Qe},stille(u){Math.abs(u-Xr)<.01||(Xr=u,h&&Ie&&!Oe&&F.gain.setTargetAtTime(gi(),h.currentTime,.6))},stilleWert(){return Xr}}})(s);function gs(l){let M=l.length,E=[];for(let h=0;h<M;h++){let F=l[Math.max(0,h-1)],Y=l[Math.min(M-1,h+1)],J=(Y[1]-F[1])/(Y[0]-F[0]);if(h>0&&h<M-1){let Q=(l[h][1]-F[1])/(l[h][0]-F[0]),j=(Y[1]-l[h][1])/(Y[0]-l[h][0]);J=Q*j<=0?0:Math.sign(Q)*Math.min(Math.abs(J),3*Math.abs(Q),3*Math.abs(j))}E.push(J)}return function(h){let F=0;for(;F<M-2&&h>l[F+1][0];)F++;let Y=l[F],J=l[F+1],Q=J[0]-Y[0],j=x((h-Y[0])/Q,0,1),ve=j*j,ue=ve*j;return(2*ue-3*ve+1)*Y[1]+(ue-2*ve+j)*Q*E[F]+(-2*ue+3*ve)*J[1]+(ue-ve)*Q*E[F+1]}}let vx=1.35,Pm=.25,Od=[5,5],Hd=null,uc=null,Lm=null,Fm=null,Im=null,Dm=null,zm=null,km=null,Um=null,hl=45,xx=112;function yx(){let l=Et.aspect,M=Math.tan(hl*Math.PI/360),E=l<.8;Od=pn.map(Je=>Math.max(Je.b/((E?.94:.7)*2*M*l),Je.h/(.62*2*M)));let[h,F]=pn,Y=Od,J=Be,Q=B,j=O,ve=E?1.25:1;uc=gs([[0,le],[j.auftakt,le+.1],[j.ideen[0],fe],[.106,fe+(Fe-fe)*.205],[.13,fe+(Fe-fe)*.494],[.152,fe+(Fe-fe)*.759],[j.ideen[1],Fe],[j.zuend,qe],[j.schuss,qe+Ne],[j.loesungen,qe+Ne+.55],[j.linie,Ct(vt-1)+.35],[.32,-2.3],[.347,-1.15],[j.eintritt,Mn-.05],[j.bruch,0],[.378,3.4],[.392,5.2],[j.faecher,7.6],[j.lenken[0],Xt],[j.lenken[1],H],[j.bahnen,H+2.2],[.62,h.oben_s-2.8],[j.werk1[0],h.oben_s],[j.werk1[1],h.unten_s+.4],[j.werk1[2],h.unten_s+1.3],[j.andere,h.unten_s+4.8],[.762,F.oben_s-3.85],[j.werk2[0],F.oben_s],[j.werk2[1],F.unten_s+.4],[j.werk2[2],F.unten_s+1.3],[.875,F.unten_s+5],[.915,Q-2.5],[j.schluss,Q],[.945,Q+1.5],[1,Q+3]]);let ue=E?.74:1,ge=[[0,.05,4.4],[j.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[j.ideen[1],.03,6.4],[.1815,-.02,5.95],[j.zuend,-.06,5],[j.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Je=>[Je[0],uc(Je[0])-Je[1]*2*Je[2]*ue*M,Je[2]*ue]),Ie=Je=>[Je,uc(Je)-vx];Hd=gs(ge.map(Je=>[Je[0],Je[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],Ie(.408),Ie(j.faecher),Ie(j.lenken[0]),Ie(j.lenken[1]),Ie(j.bahnen),Ie(.62),[.638,h.s-2.9],[j.werk1[1],h.s-.12],[j.werk1[2],h.s+.45],Ie(j.andere),Ie(.762),[.779,F.s-3],[j.werk2[1],F.s-.12],[j.werk2[2],F.s+.45],Ie(.875),[.915,Q-3.2],[.935,Q-.1],[1,Q]]));let Oe=E?(6*bn+1.6)/(2*M*l):Math.max(x(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*l)),Qe=6.2;xx=E?0:112,Lm=gs(ge.map(Je=>[Je[1],Je[2]]).concat([[-3.3,6.3*ue],[-1.6,(E?5.3:6)*ve],[-.4,(E?5.35:5.45)*ve],[1.5,5.6*ve],[4.2,Oe*.94],[6.5,Oe],[h.s-6.2,Oe],[h.s-1.6,Y[0]],[h.s+.8,Y[0]],[h.s+5.5,Oe],[F.s-6.5,Oe],[F.s-1.6,Y[1]],[F.s+.8,Y[1]]].concat(cn?[[F.s+5.5,Oe],[J-14,Oe]]:[]).concat([[J-2,Qe],[J,Qe]]))),Fm=gs([[le-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[J,0]]),Im=gs([[le-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[h.s-5.5,.5],[h.s-1.2,0],[h.s+.8,0],[h.s+4.5,.5],[F.s-5.5,.5],[F.s-1.2,0],[F.s+.8,0],[F.s+4.5,.5],[J-6,.5],[J-1,0],[J,0]]),Dm=gs([[le-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[h.s-5.5,1.5],[h.s-1.2,0],[h.s+.8,0],[h.s+4.5,1.5],[F.s-5.5,1.5],[F.s-1.2,0],[F.s+.8,0],[F.s+4.5,1.5],[J-6,1.5],[J-1,0],[J,0]]),nh=F1(),zm=gs([[le-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Wt],[J,Wt]]),km=gs([[le-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Wt],[J,Wt]]),Um=gs([[le-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[h.s-4,.42],[h.s-1.2,.24],[h.s+.8,.24],[h.s+5,.42],[F.s-4,.42],[F.s-1.2,.24],[F.s+.8,.24],[F.s+5,.42],[J-3,.4],[J-.5,.17],[J,.17]]),Pm=.04*2*4.5*ue*M*l,Ce.uRadK.value=E?.85:1,lx(E),Dx()}let lr=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(l=>{let M=l.hasAttribute("data-lw-st3"),E=l.getAttribute(M?"data-lw-st3":"data-lw-st").split(","),h=F=>M?je+F*gt:Yt(F);return{el:l,von:h(+E[0]),bis:h(+E[1]),vonP:+E[0],d3:M,ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(F=>({el:F,ab:h(+F.getAttribute("data-lw-ab"))})),bleibt:l.querySelector(".lw-bleibt")}}),Bm=lr.find(l=>l.ort==="anfrage"),Bu=Bm?Bm.vonP:.935;function Nm(l){let M=lr.length?lr[0].ort:"";return lr.forEach(E=>{E.ort&&l>=E.von-.004&&(M=E.ort)}),M}f&&lr.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let Om=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),xo=e.querySelector(".lw-weg"),yo=0;function Hm(){return yo||(yo=Math.max(1,(xo?xo.offsetHeight:i.scrollHeight)-innerHeight)),yo}window.addEventListener("resize",function(){yo=0}),window.addEventListener("load",function(){yo=0});let hc=1,_x=0;function bx(){if(hc>lr.length||_x++%3)return;let l=hc>1?lr[hc-1]:null,M=lr[hc]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",f&&(l.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),hc++}let Vm=-9,Gm=-9,Wm=0;function Mx(l,M){let E=innerHeight;Math.abs(l-Vm)<1e-6&&Math.abs(M-Gm)<.004&&E===Wm||(Vm=l,Gm=M,Wm=E,lr.forEach((h,F)=>{let Y=h.dv||(h.dv=1/$d(tn(h.von))),J=h.db||(h.db=1/$d(tn(h.bis))),Q=h.von<=0?1:d(h.von-.004*Y,h.von+.012*Y,l),j=h.bis>=rt-1e-6?1:1-d(h.bis-.012*J,h.bis+.004*J,l),ve=Math.min(Q,j);if(ve<=0&&h.sicht===0&&!(h.bleibt&&l>h.bis&&l<h.bis+.06))return;let ue=ve;if(h.bleibt){let Ie=1-d(h.bis+.03*J,h.bis+.044*J,l),Oe=Math.min(Q,Ie);ue=Math.max(ve,Oe);let Qe=ue>.001?ve/ue:0;h.el.style.setProperty("--lw-rest",Qe.toFixed(3)),h.el.style.setProperty("--lw-glanz",x((Oe-ve)*1.4,0,1).toFixed(3))}if(h.sicht=ue,h.el.style.opacity=ue.toFixed(3),f){let Ie=ue>.001;Ie!==h.daV&&(h.daV=Ie,h.el.style.visibility=Ie?"":"hidden")}let ge=F===0?-d(0,O.auftakt*1.12,l)*.12*E:(j-Q)*.07*E+((h.von+h.bis)/2-l)*60;h.el.style.transform="translate3d("+(h.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+ge.toFixed(1)+"px,0)",h.el.classList.toggle("lw-da",ve>.6),h.spaet.forEach(Ie=>{Ie.el.style.opacity=(d(Ie.ab,Ie.ab+.014/$d(tn(Ie.ab)),l)*(h.bleibt&&ue>.001?ve/ue:1)).toFixed(3)})}),Om.forEach(h=>{let F=Xe(h.getAttribute("data-lw-sprung"));h.setAttribute("aria-current",Math.abs(l-F)<.06?"true":"false")}))}function Nu(l,M){window.scrollTo({top:jm(l)*Hm(),behavior:M?"auto":"smooth"})}lr.forEach((l,M)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||Nu(M===0?0:(l.von+l.bis)/2,!0)})}),Om.forEach(l=>{l.addEventListener("click",function(){Nu(Xe(l.getAttribute("data-lw-sprung")))})});let qm=document.querySelector("#menue [data-kontakt]");qm&&qm.addEventListener("click",function(l){l.preventDefault(),Nu(rt)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let M=Nm(Math.max(0,cr));M==="loesungen"&&!/\/[opqrs]\/?$/.test(l.getAttribute("href").split("#")[0])&&(M="linie"),l.href=l.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let fc=e.querySelector(".lw-weiter"),Vd=fc?fc.querySelector("span"):null,Gd=performance.now(),Wd=!1,qd=0,uw=e.querySelector(".lw-start"),Fs=null;function js(){let l=hn.laeuft();i.classList.toggle("lw-ton-an",l),Fs&&(Fs.setAttribute("aria-pressed",l?"true":"false"),Fs.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),Fs.title=l?"Musik aus":"Musik an")}function Ou(){i.classList.add("lw-gewaehlt"),qd=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(Fs=document.createElement("button"),Fs.type="button",Fs.className="rund lw-ton",Fs.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(Fs,l.firstChild),Fs.addEventListener("click",function(){hn.laeuft()||hn.aus()?hn.schalte():hn.start(),js(),Ou()}));let M=e.querySelector("[data-lw-los]"),E=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){hn.aus()?hn.schalte():hn.start(),js(),Ou(),hn.ereignis("funke"),Ce.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),E&&E.addEventListener("click",function(){hn.aus()||hn.schalte(),js(),Ou()});let h=Q=>!!(Q&&Q.target&&Q.target.closest&&Q.target.closest(".lw-ton")),F="";try{F=sessionStorage.getItem("lw-ton")||""}catch{}if(F&&i.classList.add("lw-gewaehlt"),F==="an"){hn.start();let Q=function(j){h(j)||(hn.start(),js(),window.removeEventListener("pointerdown",Q,!0),window.removeEventListener("keydown",Q,!0))};window.addEventListener("pointerdown",Q,!0),window.addEventListener("keydown",Q,!0)}let Y=["pointerdown","pointerup","touchend","keydown","click"],J=function(Q){if(h(Q)||hn.aus())return;let j=hn.laeuft();hn.start(),js(),!j&&hn.laeuft()&&Ou(),hn.zustand()==="running"&&Y.forEach(ve=>window.removeEventListener(ve,J,!0))};Y.forEach(Q=>window.addEventListener(Q,J,!0)),js()})();let Xd=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Li=e.querySelector(".lw-live"),Zd=Li?Li.querySelector("iframe"):null,Sx=Li?Li.querySelector("[data-lw-live-name]"):null,wx=Li?Li.querySelector("[data-lw-live-neu]"):null,Wr=!1;function Xm(l){let M=pn[l],E=Xd[l];if(!Li||Wr)return;let h=E.getBoundingClientRect();Li.style.setProperty("--x",h.left+"px"),Li.style.setProperty("--y",h.top+"px"),Li.style.setProperty("--w",h.width+"px"),Li.style.setProperty("--h",h.height+"px"),Sx.textContent=M.name,wx.href=M.url.split("?")[0],Zd.title="Website "+M.name,Zd.src=M.url,Li.hidden=!1,Li.offsetWidth,Li.classList.add("lw-auf"),i.classList.add("lw-fest"),Wr=!0,hn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let F=Li.querySelector("[data-lw-live-zu]");F&&F.focus()}function Hu(l){if(Wr){if(Wr=!1,Li.classList.remove("lw-auf"),i.classList.remove("lw-fest"),hn.ducke(!1),setTimeout(function(){Wr||(Li.hidden=!0,Zd.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}y0.getDelta(),qd=performance.now()+7e3}}if(Xd.forEach((l,M)=>{l.addEventListener("click",function(){hn.start(),js(),Xm(M)})}),Li){let l=Li.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){Hu(!1)})}window.addEventListener("popstate",function(){Hu(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&Wr&&Hu(!1)});let Ia=e.querySelector("form"),fl=0,Ex=0;function Tx(){if(!Ia)return;let l=E=>{let h=Ia.querySelector('[name="'+E+'"]');return h&&h.value.trim()?1:0},M=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");M>fl&&hn.ereignis("feld"),fl=M,Ia.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}Ia&&(Ia.addEventListener("input",function(){Ce.uPuls.value=Math.min(1,Ce.uPuls.value+.5),hn.ereignis("tipp",Ex++),Tx()}),Ia.addEventListener("focusin",function(){Ce.uPuls.value=Math.max(Ce.uPuls.value,.6),hn.start(),js()}));let Kd=!1,Da=0,cr=0,Vu=0,dc=0,On=-1,pc=0,Ri=0,za=0,ka=0,Is=0,Qs=0,Ua=!1,as=null,Zm=0,_o=0,Ba=0,mc=0;window.addEventListener("wheel",function(l){!Wr&&l.deltaX&&(Ba=x(Ba+l.deltaX*.0018,-1,1)),!Wr&&On>.985&&l.deltaY&&(Ds=x(Ds+l.deltaY*.0011,0,1))},{passive:!0});let Ds=0,Gu=null;window.addEventListener("touchstart",function(l){Gu=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(Gu===null||!l.touches[0]||On<.985)return;let M=l.touches[0].clientY;Ds=x(Ds+(Gu-M)*.0025,0,1),Gu=M},{passive:!0}),document.addEventListener("keydown",function(l){On<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?Ds=x(Ds+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(Ds=x(Ds-.15,0,1)))}),document.addEventListener("keydown",function(l){Wr||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?Ba=x(Ba-.55,-1,1):l.key==="ArrowRight"&&(Ba=x(Ba+.55,-1,1)))});let Km=1960,Ym=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Ax=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],$m=l=>M=>{let E=0;for(;E<l.length-2&&M>l[E+1][0];)E++;let h=l[E],F=l[E+1];return h[1]+(F[1]-h[1])*d(h[0],F[0],M)},Wu=Ke?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],Yd=$m((l=>{if(!Wu)return l;let M=l.findIndex(E=>E[0]>=Wu[0][0]);return l.slice(0,M).concat(Wu,l.slice(M)).map(E=>a&&(E[0]===.736||E[0]===.766)?[E[0],.9]:E)})(f?Ax:Ym)),zs={r:Km/1400},ea=4e3,ks=new Float64Array(ea+1);{let l=1/ea,M=F=>{let Y=0,J=F(0);for(let Q=1;Q<=ea;Q++){let j=F(Q*l);Y+=(J+j)*l/2,J=j}return Y};zs.f=1+(zs.r-1)/M($m(Ym));let E=0,h=Yd(0);for(let F=1;F<=ea;F++){let Y=Yd(F*l);E+=(h+Y)*l/2,h=Y,ks[F]=E}if(f||Wu||gt){zs.r=1+(zs.f-1)*E;let F=(zs.r+gt)*1400-Km;if(xo&&F>.5){let Y=document.createElement("div");Y.style.height=F.toFixed(1)+"vh",xo.appendChild(Y),yo=0}}for(let F=0;F<=ea;F++)ks[F]=F*l+(zs.f-1)*ks[F]}function $d(l){return 1+(zs.f-1)*Yd(l)}function Jd(l){let M=x(l,0,1)*ea,E=Math.min(ea-1,Math.floor(M));return ks[E]+(ks[E+1]-ks[E])*(M-E)}function Jm(l){l=x(l,0,zs.r);let M=0,E=ea;for(;E-M>1;){let h=M+E>>1;ks[h]<=l?M=h:E=h}return x((M+(l-ks[M])/Math.max(1e-12,ks[E]-ks[M]))/ea,0,1)}let Rx=.87,gc=zs.r+gt,vc=Ue?Jd(Rx):0;if(Ue&&xo){let l=document.createElement("div");l.style.height=(100+(gc*1400-100)*(gc-vc)/gc).toFixed(1)+"vh",xo.textContent="",xo.appendChild(l),yo=0,i.classList.add("lw-gewaehlt")}function jm(l){return l=x(l,0,rt),x((Jd(tn(l))+(l>je?Math.min(l-je,gt):0)-vc)/(gc-vc),0,1)}function Cx(l){let M=vc+x(l,0,1)*(gc-vc),E=Jd(je);return M<=E?Jm(M):M<=E+gt?je+(M-E):Jm(M-gt)+gt}function Qm(l){return jm(Yt(l))}function qu(){Da=as!==null?as:Cx(x((window.scrollY||i.scrollTop)/Hm(),0,1)),dc=tn(Da)}window.addEventListener("scroll",function(){qu(),Gd=performance.now(),(window.scrollY||0)>30&&(Wd=!0,dc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0}),(function(){if(!("ontouchstart"in window)||!matchMedia("(pointer: coarse)").matches||n.get("scroll")==="normal")return;i.classList.add("lw-eigenscroll"),i.style.scrollBehavior="auto";let M=778.4,E=Math.log(.78)/Math.log(.9),h="",F=-1,Y=-1,J=0,Q=0,j=0,ve=[],ue=0,ge=null,Ie=null,Oe=0,Qe=function(){return Math.max(0,i.scrollHeight-innerHeight)},Je=function(){ue&&(cancelAnimationFrame(ue),ue=0)},pe=function(De){for(let Ge=De;Ge&&Ge.nodeType===1;Ge=Ge.parentElement){let pt=getComputedStyle(Ge).touchAction;if(pt==="none"||pt==="pan-x"||pt==="pinch-zoom")return!1}return!0},it=function(De){for(let Ge=De;Ge&&Ge!==document.body&&Ge!==i&&Ge.nodeType===1;Ge=Ge.parentElement)if(Ge.scrollHeight>Ge.clientHeight+2&&/auto|scroll/.test(getComputedStyle(Ge).overflowY))return Ge;return null},nn=function(De){if(ge){let st=ge.scrollTop;if(ge.scrollTop=st+De,De-=ge.scrollTop-st,Math.abs(De)<.5)return!0}let Ge=x(Oe+De,0,Qe()),pt=Math.abs(Ge-Oe)>.01;return Oe=Ge,window.scrollTo(0,Oe),pt};window.addEventListener("pointerdown",function(De){De.pointerType==="touch"&&(Y=De.pointerId)},!0),window.addEventListener("touchstart",function(De){if(Je(),De.touches.length>1){h="viel";return}let Ge=De.touches[0];F=Ge.identifier,J=Ge.clientX,Q=j=Ge.clientY,ve=[[De.timeStamp,Ge.clientY]],Ie=De.target,Oe=window.scrollY||i.scrollTop||0,h=/^(TEXTAREA|INPUT|SELECT)$/.test(Ie.tagName)&&document.activeElement===Ie||!pe(Ie)?"fremd":"offen",ge=it(Ie)},{passive:!0,capture:!0}),window.addEventListener("touchmove",function(De){if(h==="viel"){De.cancelable&&De.preventDefault();return}if(h==="fremd"||h==="")return;if(!De.cancelable){h="";return}let Ge=null;for(let st=0;st<De.touches.length;st++)De.touches[st].identifier===F&&(Ge=De.touches[st]);if(!Ge)return;if(De.preventDefault(),h==="offen"){let st=Math.abs(Ge.clientX-J),Se=Math.abs(Ge.clientY-Q);if(st<4&&Se<4)return;if(Se>=st){h="mein",j=Q;try{Ie.dispatchEvent(new PointerEvent("pointercancel",{bubbles:!0,pointerId:Y,pointerType:"touch",isPrimary:!0}))}catch{}}else{h="quer";return}}if(h!=="mein")return;let pt=De.timeStamp;for(nn(j-Ge.clientY),j=Ge.clientY,ve.push([pt,Ge.clientY]);ve.length>2&&pt-ve[0][0]>110;)ve.shift()},{passive:!1,capture:!0});let St=function(De){if(De.touches.length){if(h==="viel")return;h="";return}let Ge=h;if(h="",Ge!=="mein"||ve.length<2)return;let pt=ve[0],st=ve[ve.length-1],Se=st[0]-pt[0];if(Se<8||De.timeStamp-st[0]>90)return;let Jt=x((pt[1]-st[1])/Se*1e3,-8e3,8e3);if(Math.abs(Jt)<60)return;let bt=Math.log(.35*Math.abs(Jt)/M),Rn=1e3*Math.exp(bt/(E-1)),$e=M*Math.exp(E/(E-1)*bt)*Math.sign(Jt),xn=performance.now(),mn=0,Zn=function(){let yn=Math.min(1,(performance.now()-xn)/Rn),gn=$e*(1-Math.pow(1-yn,E)),ei=nn(gn-mn);mn=gn,ue=yn<1&&ei?requestAnimationFrame(Zn):0};ue=requestAnimationFrame(Zn)};window.addEventListener("touchend",St,{passive:!0,capture:!0}),window.addEventListener("touchcancel",function(){h=""},{passive:!0,capture:!0}),document.addEventListener("gesturestart",function(De){De.preventDefault()},{passive:!1})})();let ta=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let M=l.clientX/innerWidth*2-1,E=l.clientY/innerHeight*2-1;if(Zm+=Math.hypot(M-za,E-ka),za=M,ka=E,Ua=!0,Kd=l.pointerType==="mouse",ta&&l.pointerType==="mouse"){ta.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",ta.classList.add("lw-an");let h=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;ta.classList.toggle("lw-tauchen",!!(h&&h.hasAttribute("data-lw-tauch"))),ta.classList.toggle("lw-klick",!!(h&&!h.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Ua=!1,ta&&ta.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(Ua=!1)});let Xu=new hu,fw=w(),vs=w(),e1=new ls,dl=w();function Px(l,M,E){return Xu.setFromCamera({x:l,y:-M},Et),Et.getWorldDirection(vs),e1.setFromNormalAndCoplanarPoint(vs,dl),Xu.ray.intersectPlane(e1,E)}window.addEventListener("pointerdown",function(l){if(Wr)return;let M=l.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let E=Px(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,w());E&&(Ce.uWelle1.value.set(E.x,E.y,E.z,Ce.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!hn.aus()&&(hn.start(),js()),hn.ereignis("welle"))});let t1=e.querySelector(".lw-buehne"),Fr={w:0,h:0,pr:0,sch:0};function jd(){let l=t1.clientWidth||innerWidth,M=t1.clientHeight||innerHeight,E=l/M,h=ke.getPixelRatio(),F=M;f&&Fr.w===l&&Fr.pr===h&&Fr.sch===on&&Math.abs(M-Fr.h)<Fr.h*.22&&(F=Fr.h),(Fr.w!==l||Fr.h!==F||Fr.pr!==h||Fr.sch!==on)&&(Fr.w=l,Fr.h=F,Fr.pr=h,Fr.sch=on,ke.setSize(l,F,!1),Mr.setPixelRatio(h),Mr.setSize(l,F),Dd.setSize(Math.max(2,Math.round(l*h*zn)),Math.max(2,Math.round(F*h*zn)))),go.uniforms.uAufl.value.set(l*h,F*h),Et.aspect=E,hl=E>=1.25?45:x(2*Math.atan(Math.tan(27*Math.PI/180)/E)*180/Math.PI,45,92),Et.fov=hl,Et.updateProjectionMatrix();let Y=F*h;Ce.uSeit.value=E,Ce.uTanH.value=Math.tan(hl*Math.PI/360),Ce.uBildPx.value=Y,Ce.leereGroesse.value=Y*.012,Ce.staubGroesse.value=Y*.014,Ce.ideenGroesse.value=Y*.028,Ce.flussGroesse.value=Y*.01,yx(),On=-1,pl.forEach(J=>{J.breit=0}),typeof _l<"u"&&_l&&_l.groesse&&_l.groesse(E)}let n1=e.querySelector(".lw-schilder"),pl=[],xc=w();function yc(l,M){let E=document.createElement("span");E.className="lw-schild"+(M?" "+M:""),E.innerHTML=l,n1&&n1.appendChild(E);let h={el:E,ort:w(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(F,Y,J){let Q=x(F||0,0,1),j=1;if(h.k=1,Q>.004){xc.copy(h.ort).applyMatrix4(Et.matrixWorldInverse);let ve=-xc.z;if(ve<.3)Q=0;else{Q*=d(h.nah*.5,h.nah,ve)*(1-d(h.fern*.7,h.fern,ve)),j=h.fest?1:x(5.5/ve,h.kMin||.55,h.kMax||1.3),h.zug&&(j*=1-.3*h.zug),h.k=j,xc.applyMatrix4(Et.projectionMatrix),h.breit||(h.breit=Math.max(E.offsetWidth,h.platz?h.platz.offsetWidth:0)||1);let ue=h.breit*j/2;h.x=h.randX?h.randX>0?innerWidth-16-ue:16+ue:x((xc.x*.5+.5)*innerWidth+(Y||0)+h.seite*(ue+h.luft),ue+10,innerWidth-ue-10),h.y=(-xc.y*.5+.5)*innerHeight+(J||0)+h.hoch,Q*=d(f?112:64,f?150:104,h.y)}}if(Q<=.004){h.da&&(h.da=!1,E.style.opacity="0",E.style.visibility="hidden");return}h.da||(h.da=!0,E.style.visibility="visible"),E.style.opacity=Q.toFixed(3),E.style.transform="translate3d("+h.x.toFixed(1)+"px,"+h.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+j.toFixed(3)+")"}};return pl.push(h),h}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){pl.forEach(l=>{l.breit=0})});let Zu=e.querySelector(".lw-satzpunkt"),ml=lr.length?lr[0].el:null,wi=w(),_c=w(),dw=w(),Ki=w(),bo=0,pw=0,mw=0,gw=0,Lx=-1,Mo=0,vw=0,i1=0,r1=0,s1=0,Na=w(),a1=w(),xw=w(),Ir=w(),o1=w(),gl=new yi,l1=new yi;function yw(l,M){if(bo<.3)return-1;let E=-1,h=f?38:26;for(let F=0;F<Xi;F++){let Y=Pt[F];if(Y.sx<-900)continue;let J=Math.hypot(Y.sx-l,Y.sy-M);J<h&&(h=J,E=F)}return E}let Fx=null,_w=6,Ku=-9,Qd=.5,e0=2.2,Yu=-1,c1=0,t0=!1,u1=0,h1=0,bw=null,vl=-9,n0=-99,i0=0,f1=.8,Ix=.02,d1=.095,Yi=0,xs=0,So=0,$u=Ai,wo=null,Us=-99,r0=-99,Oa=null,s0=0,p1=new yi,m1=new yi,a0=w(),g1=new yi,bc=0,xl=0,o0=-9,v1=!1,Mc=w(0,-qe,0),Sc=0,wc=0;function x1(l,M){let E=d(le+.05,le+.7,l)*(1-d(fe+.9,Fe-.45,l));return M.set(Math.sin((l-le)*1.9)*Pm*E,-l,0)}function Mw(l,M,E){Xu.setFromCamera({x:l/innerWidth*2-1,y:-(M/innerHeight*2-1)},Et);let h=Xu.ray;return Math.abs(h.direction.z)<1e-5?null:E.copy(h.direction).multiplyScalar(-h.origin.z/h.direction.z).add(h.origin)}function Dx(){Pt.forEach(function(l){x1(fe+(Fe-fe)*l.g,l.heim).add(l.ab)})}let Ec=yc(nt.funke,f?"lw-marke lw-mittig":"lw-marke");f?Ec.hoch=30:(Ec.seite=1,Ec.luft=20),Ec.wo=function(){return Ec.ort.copy(wi),d(O.funke[0]+.001,O.funke[0]+.012,On)*(1-d(O.funke[1]-.01,O.funke[1]+.001,On))};function Ju(l,M){let E=yc(l,"lw-wunsch");return E.kMin=.98,f?(E.seite=M?1:-1,E.luft=-22,E.hoch=-19,E.kMax=1):(E.seite=M?1:-1,E.luft=13,E.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),E}let y1=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',zx=nt.fest.slice(),ju=[];function kx(){let l=zx.shift();if(!l){let M=nt.versteckt.filter(E=>ju.indexOf(E)<0);l=M[Math.floor(Math.random()*M.length)]||nt.versteckt[0]}return ju.push(l),ju.length>10&&ju.shift(),l}let Ux=[];for(let l=0;l<6;l++){let M=Ju("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let E=Pt[M.pt];M.ort.copy(E.ort);let h=E.sx>=innerWidth/2;return h!==M.rechts&&(M.rechts=h,M.seite=h?1:-1,M.breit=0,f||(M.el.classList.toggle("lw-nach-rechts",h),M.el.classList.toggle("lw-nach-links",!h))),M.a},Ux.push(M)}let Ui=Pt.map((l,M)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,M)),l0=(function(){let l=nt.versteckt.slice();for(let M=l.length-1;M>0;M--){let E=Math.floor(k()*(M+1)),h=l[M];l[M]=l[E],l[E]=h}return nt.fest.concat(l).map(function(M){let E=Ju(y1(M),!0);E.el.classList.add("lw-versteckt"),E.text=M,E.id=null,E.hoch0=E.hoch;let h=null;return E.wo=function(){let F=E.id;return!F||F.lbl<.004?(h=null,E.zug=0,0):(E.ort.copy(F.ort),h===null&&(h=F.sx>=Sr||F.sx<-900,E.seite=f?0:h?1:-1,E.breit=0,f||(E.el.classList.toggle("lw-nach-rechts",h),E.el.classList.toggle("lw-nach-links",!h)),E.el.classList.remove("lw-plopp"),E.el.offsetWidth,E.el.classList.add("lw-plopp")),E.hoch=E.hoch0+(F.schieb||0),E.zug=F.zug||0,F.lbl*(F.dimm===void 0?1:F.dimm)*d(qr-8,qr-34,F.sy+E.hoch+12))},E})})(),Qu=()=>l0.find(l=>!l.id)||l0.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||l0.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,M)=>(l.id.seit||0)-(M.id.seit||0))[0];function Bx(l){if(l.schild)return!0;let M=Qu();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=l,l.schild=M,l.spruch=M.text,!0):!1}Pt.forEach(function(l){if(!l.text)return;let M=Ju(l.text,l.ab.x>0);if(!l.versteckt){M.wo=function(){return M.ort.copy(l.ort),l.sicht};return}M.el.classList.add("lw-versteckt");let E=null,h=!1;M.wo=function(){if(l.sicht<.004)return h=!1,0;h||(h=!0,M.el.innerHTML=y1(kx()),M.breit=0),M.ort.copy(l.ort);let F=l.sx>=innerWidth/2;return F!==E&&(E=F,M.seite=F?1:-1,M.breit=0,f||(M.el.classList.toggle("lw-nach-rechts",F),M.el.classList.toggle("lw-nach-links",!F))),l.sicht}});let Sr=0,na=0,c0=lr.find(l=>l.ort==="ideen")||null,_1=c0?c0.el.querySelector("h2"):null,qr=600,Nx=["funke","linie","loesungen"].map(l=>lr.find(M=>M.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function Ox(){let l=_1?_1.getBoundingClientRect().top-(c0.sicht<.5?innerHeight*.075:0):innerHeight*.74;Nx.forEach(M=>{M.s.sicht>.03&&(l=Math.min(l,M.h2.getBoundingClientRect().top))}),qr=l}function u0(l,M){let E=innerWidth,h=innerHeight;if(l.sx<-900)return!1;let F=l.schild||Qu(),Y=(F&&(F.breit||F.el.offsetWidth)||230)*x(5.5/Math.max(.5,Ce.uFokus.value-l.nah),.98,1.3);if(f)return(M?l.vz<.3||l.nah<.35||l.sy<172||l.sy>qr-60:l.vz<.1||l.sy<120||l.sy>qr-26)?!1:!(Math.abs(l.sy-19-na)<32&&Math.abs(x(l.sx,Y/2+10,E-Y/2-10)-Sr)<Y/2+22);if(M){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(h*.69,qr-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>qr-30||l.sx<8||l.sx>E-8)return!1;let J=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=Sr;if((J?E-l.sx:l.sx)<13+Y+(M?18:0))return!1;let Q=J?l.sx:l.sx-13-Y,j=J?l.sx+13+Y:l.sx;return!(Math.abs(l.sy-na)<34&&Sr>Q-26&&Sr<j+26)}function Hx(l){let M=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(f)return l.sy>=110&&l.sy<=qr-26&&l.sx>20&&l.sx<M-20;if(l.sy<80||l.sy>qr-30||l.sx<8||l.sx>M-8)return!1;let E=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?M-l.sx:l.sx)>=13+E*.9}let b1=new yi,h0=w(),M1=w(),Tc=w();function Vx(l){let M=Mo;if(M<.05)return 1.5;M1.set(Ir.x/M,Ir.y/M,0),h0.copy(l.weit).applyQuaternion(gl);let E=innerHeight/(2*Math.tan(Et.fov*Math.PI/360)),h=Ce.uFokus.value,F=Math.max(.01,h0.length()),Y=0;for(let J=1;J<=6;J++){let Q=J*.25;b1.setFromAxisAngle(M1,M*Q),Tc.copy(h0).applyQuaternion(b1);let j=E/Math.max(1,h-Tc.z),ve=Sr+Tc.x*j,ue=na-Tc.y*j;if(Tc.z/F<.06||ue<96||ue>qr-36||ve<40||ve>innerWidth-40)break;Y=Q}return Y}function Gx(l){let M=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>qr-56)return!1;if(f)return!0;let E=l.schild||Qu(),h=(E&&(E.breit||E.el.offsetWidth)||230)*1.06,F=l.sx>=Sr;if((F?M-l.sx:l.sx)<13+h+10)return!1;let Y=F?l.sx:l.sx-13-h,J=F?l.sx+13+h:l.sx;return!(Math.abs(l.sy-na)<34&&Sr>Y-26&&Sr<J+26)}function Wx(l){let M=l.schild||Qu(),E=(M&&M.breit||230)*1.1,h=l.sx>=Sr,F=f?x(l.sx,E/2+10,innerWidth-E/2-10)-E/2:h?l.sx:l.sx-15-E,Y=F+E+(f?0:15),J=l.sy+(f?-19:0);for(let Q=0;Q<Ui.length;Q++){let j=Pt[Ui[Q]];if(j===l||!(j.zeigen&&j.t===0||j.lbl>.02)||j.sx<-900)continue;if(Math.abs(j.sy-l.sy)<26&&Math.abs(j.sx-l.sx)<70)return!1;let ve=j.schild;if(!ve)continue;let ue=(ve.breit||230)*(ve.k||1)/2,ge=ve.da?ve.x:j.sx+(ve.seite||0)*(ue+13),Ie=ve.da?ve.y:j.sy;if(Math.abs(Ie-J)<42&&F<ge+ue+16&&Y>ge-ue-16)return!1}return!0}function S1(l){let M=l.schild;if(!M||l.sx<-900)return 0;let E=(M.breit||230)*(M.k||1)/2,h=(M.seite||0)*(E+(M.luft||13));for(let F=0;F<Ui.length;F++){let Y=Pt[Ui[F]];if(Y===l||!(Y.lbl>.03)||!Y.schild||!Y.schild.da)continue;let J=Y.schild,Q=J.breit*(J.k||1)/2;for(let j=1;j<=5;j++){let ve=j/6,ue=l.sx+(Sr-l.sx)*ve+h,ge=l.sy+(na-l.sy)*ve+(M.hoch||0);if(Math.abs(ue-J.x)<E+Q+10&&Math.abs(ge-J.y)<30)return 0}}return 1}po.forEach(function(l,M){let E=Ju(l.text,l.seite>0),h=Ct(M),F=M===0,Y=M===vt-1;E.el.classList.add("lw-antwort","lw-zufluss"),l.schild=E,f?(E.randX=l.seite,E.hoch=-34,E.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(E.luft=6,E.hoch=2),E.wo=function(){let J=Ce.uFront.value,Q=J-h;return!(On>O.zuend)||Q<-xt-Mt||Q>1.6?0:(E.ort.copy(l.p[0]),f?(F?d(-xt+.05,-xt+.3,Q):d(-Mt-.02,-Mt+.08,Q))*(1-(Y?d(.25,.5,Q):d(-.08,.02,Q))):d(-xt,-xt+.28,Q)*(1-d(.9,1.3,Q)))}});let qx=1.9,w1=.14,Xx=.96,Zx=2.2,E1=.995,f0=l=>E1-d1-l*Ix,T1=-9,A1=0;function Kx(l,M,E){let h=Math.tan(Et.fov*Math.PI/360),F=x(E,le,Mn);x1(F,_c),Et.getWorldDirection(vs);let Y=2*Math.max(.5,Ki.copy(_c).sub(Et.position).dot(vs))*h/innerHeight,J=1-d(fe+.9,Fe-.45,F);_c.x+=Is*20*Y*J*_o,_c.y-=Qs*12*Y*J*_o,wi.copy(_c),Ei.copy(wi).project(Et),Sr=(Ei.x*.5+.5)*innerWidth,na=(-Ei.y*.5+.5)*innerHeight;let Q=al.material.uniforms,j=1,ve=0,ue=2.4,ge=M*.045/O.auftakt,Ie=Math.exp(-Math.pow((ge-.036)/.0055,2));h1<.034&&ge>=.034&&ge<.05&&Ri>0&&(hn.ereignis("zuenden"),Ku=Vt,Qd=Vt*7.31%1),h1=ge,ge<.05?(j=d(.031,.037,ge),ve=0,ue=2.4,Zu&&(Zu.style.opacity=(1-d(.016,.025,ge)).toFixed(3)),ml&&(ml.style.setProperty("--lw-weg",d(.004,.026,ge).toFixed(3)),ml.style.setProperty("--lw-fort",d(.002,.012,ge).toFixed(3))),t0=!1):t0||(t0=!0,Zu&&(Zu.style.opacity="0"),ml&&(ml.style.setProperty("--lw-weg","1"),ml.style.setProperty("--lw-fort","1")));let Oe=(E-fe)/(Fe-fe),Qe=he(M),Je=Qe>0&&M<xe;i0=Oe;let pe=!Je&&M>=xe?Xi:0,it=0,nn=0,St=0,De=!1;{let Ot=x((M-O.ring[0])/(O.ring[1]-O.ring[0]),0,1);So=1-(1-Ot)*(1-Ot)*(1-Ot)}{let Ot=x((M-O.eng[0])/(O.zuend-O.eng[0]),0,1);Yi=Ot*Ot*(.55+.45*Ot)}if(xs=d(O.zuend-.003,O.zuend+.0015,M),$u=(rl+(Ai-rl)*Math.pow(1-Yi,1.25))*(.1+.9*So),Je){let Ot=Ce.uZug.value*.18/(Fe-fe),_i=d(.03,.4,Math.abs(Ce.uZug.value)),mt=d(.3,1,Qe)*(1-d(xe-.0035,xe-4e-4,M));bo=d(Pu[0],Pu[1],Oe)*(1-d(Pu[2],Pu[3],Oe));{let zt=Ua?za-i1:0,Pe=Ua?ka-r1:0;i1=za,r1=ka;let ut=Math.abs(zt)<.4&&Math.abs(Pe)<.4?1:0,ri=1-Math.exp(-l*5),$n=Math.max(l,.008),W=1-Math.exp(-l*9);Sc+=(za-Sc)*W,wc+=(ka-wc)*W;let He=Math.max(Math.abs(Sc),Math.abs(wc)),et=Math.hypot(Sc,wc)||1,In=qx*Math.pow(x((He-w1)/(Xx-w1),0,1),Zx)*_o*(Kd?1:0),vn=(-(zt/$n)*1.35*ut-Sc/et*In-mc*1+(f?.3:.03))*mt,Ci=(-(Pe/$n)*1.35*ut-wc/et*In-x(Ri*22,-.5,.5)*mt*(1-d(.45,.62,Oe)))*mt;Ir.x+=(Ci-Ir.x)*ri,Ir.y+=(vn-Ir.y)*ri;{let En=Math.hypot(Ir.x,Ir.y);En>3.4&&Ir.multiplyScalar(3.4/En)}let qt=Math.hypot(Ir.x,Ir.y);qt>1e-5&&(o1.set(Ir.x/qt,Ir.y/qt,0),l1.setFromAxisAngle(o1,qt*l),gl.premultiply(l1).normalize(),s1+=qt*l),Mo=qt}Et.getWorldDirection(vs),a1.copy(Et.position).sub(wi).normalize(),a0.set(0,-E,0),p1.copy(g1).invert().premultiply(Ha),g1.copy(Ha);let ci=mo;for(let zt=0;zt<Xi;zt++){let Pe=Pt[zt],ut=x((Oe-(Pe.g-Pe.reise))/Pe.reise,0,1);ut>0&&!Pe.los&&(Pe.flugMit=!!(Pe.zeigen&&Pe.schild));let ri=ut>0&&Pe.flugMit,$n=ri?ut*(.55+.45*ut):ut*ut*(.3+.7*ut);if(Pe.eFlug=$n,ut>0&&ut<1){(Pe.eAlt===null||Pe.eAlt===void 0)&&(Pe.eAlt=$n,Pe.ev=0,Pe.bew=0);let En=($n-Pe.eAlt)/Math.max(l,.001),fi=Math.sign(Pe.ev)*d(.05,.25,Math.abs(Pe.ev));Pe.eAlt=$n,Pe.ev+=(En-Pe.ev)*(1-Math.exp(-l*6)),Pe.bew+=(fi-Pe.bew)*(1-Math.exp(-l*(fi*Pe.bew>=0&&Math.abs(fi)>Math.abs(Pe.bew)?7:4.5)))}else Pe.eAlt=null,Pe.ev=0,Pe.bew=0;let W=d(Pe.geb,Pe.geb+.26,Qe);Pe.eb=W;let He=.8+.2*Math.sin(Vt*(.45+Pe.k%.9)+Pe.k)+.55*Math.pow(Math.max(0,Math.sin(Vt*(.11+Pe.k*7.7%.09)+Pe.k*3.1)),60),et=W*(1-d(.88,1,ut)),In=.024*(1-$n);if(Na.copy(Pe.heim),!Pe.text||Pe.versteckt){Ei.copy(wi).addScaledVector(Pe.weit,1+.6*(1-W)*(1-W)),Na.lerp(Ei,bo);let En=Pe.weit.dot(a1),fi=En/Math.max(.01,Pe.weit.length());Pe.dvz=(Pe.dvz||0)+((fi-(Pe.vz||0))/Math.max(l,.001)-(Pe.dvz||0))*(1-Math.exp(-l*4)),Pe.vz=fi,Pe.nah=En}if(ut>0){if(Pe.los||(Pe.los=w().copy(Na),Pe.tVor=ut,Pe.tBew=Vt,ut<.7&&(Pe.flugMit||Pe.hell>1.2)&&(Pe.schweif=cx())),ut>Pe.tVor+1e-6&&(Pe.tBew=Vt),ri){let En=d(0,.4,ut)*x((ut-Pe.tVor)/Math.max(l,.001)/.25,0,1);En>.001&&(m1.identity().slerp(p1,En),Pe.los.sub(a0).applyQuaternion(m1).add(a0))}Pe.tVor=ut,Na.copy(Pe.los)}else Pe.los=null,Pe.flugMit=!1;if((ut<=0||ut>=1)&&Pe.schweif>=0){let En=Pe.schweif*(is+1)*2;for(let fi=0;fi<(is+1)*2;fi++)ci.aa[En+fi]=0;bm(Pe)}Pe.t=ut;let vn=Math.exp(-Math.max(0,Vt-Pe.klick)*1.6),Ci=x(ut-Ot/Pe.reise,0,1);Pe.ort.set(Na.x+Math.sin(Vt*.33+Pe.k)*In,Na.y+Math.sin(Vt*.29+Pe.k*1.7)*In,Na.z).lerp(wi,$n);{let En=ri?Ci*(.55+.45*Ci):Ci*Ci*(.3+.7*Ci);Ki.copy(Na).lerp(wi,En)}if(Pe.schweif>=0&&Pe.los){let En=Math.abs(Pe.bew||0),fi=(Pe.bew||0)<0,_n=(ri?.24:.17)*d(0,.7,En),Ee=et*d(0,.09,ut)*(1-d(.8,.97,ut))*(ri?.62:.2*Math.min(1.5,Pe.hell))*d(0,.45,En),Le=(ri?7.5:4.2)*(f?.8:1);ia.copy(wi).sub(Pe.los).normalize();for(let ht=0;ht<=is;ht++){let Sn=(Pe.schweif*(is+1)+ht)*2,Jn=ht*_n/is,Qt=fi?Math.min(1,$n+Jn):Math.max(0,$n-Jn);Ei.copy(Pe.los).lerp(wi,Qt),ci.pos.set([Ei.x,Ei.y,Ei.z,Ei.x,Ei.y,Ei.z],Sn*3),ci.tan.set([ia.x,ia.y,ia.z,ia.x,ia.y,ia.z],Sn*3),ci.aa[Sn]=ci.aa[Sn+1]=(fi?$n+Jn<1:$n>Jn)?Ee:0,ci.bb[Sn]=ci.bb[Sn+1]=Le*(1-.82*ht/is)}De=!0}et>.05?(Ei.copy(Pe.ort).project(Et),Pe.sx=(Ei.x*.5+.5)*innerWidth,Pe.sy=(-Ei.y*.5+.5)*innerHeight):Pe.sx=-999,Pe.hov=Pe.lbl,Mm.set([Pe.ort.x,Pe.ort.y,Pe.ort.z,Ki.x,Ki.y,Ki.z],zt*6);let qt=Pe.schweif>=0&&ut>0?d(0,.12,ut)*d(0,.5,Math.abs(Pe.bew||0)):0;Cd[zt*2]=et*Pe.hell*(He+1.3*$n)*(1+1.4*Pe.hov+2.2*vn+(ri?.9:.5)*qt),Cd[zt*2+1]=et*Pe.hell*(ut>0&&ut<1?1:0)*_i*(Pe.schweif>=0?.35:1),Lu[zt*2]=Pe.gr*(1+.6*Pe.hov+.9*vn+(ri?.35:.15)*qt),Pd[zt*2]=Pd[zt*2+1]=Math.min(1,Pe.hov*1.6+(ri?1:0)),Pe.sicht=Pe.versteckt?Pe.hov*et:d(Pe.auf,Pe.auf+.07,Oe)*(1-d(.55,.92,ut)),pe+=d(0,.028,Oe-Pe.g);{let En=(Oe-Pe.g)/.06;En>0&&En<1&&(it+=Math.sin(En*Math.PI)*(1-En))}Oe>=Pe.g&&nn++,ut>=.94&&St++}it=Math.min(it,1.1),xl+=(it-xl)*(1-Math.exp(-l*5)),it=xl;{let zt=f?2:6,Pe=1-Math.exp(-l*7),ut=Oe>f1,ri=innerWidth,$n=Mo<.5,W=$n?1.5:.7;Ox(),Oe<f1-.02&&Pt.forEach(_n=>{_n.fin=!1}),Ui.forEach(_n=>{let Ee=Pt[_n];Ee.t>=.985?Ee.zeigen&&(Ee.zeigen=!1,Ee.sperre=Vt+2):Ee.t>0&&Ee.t<.9&&Ri<0&&Ee.flugMit&&!Ee.zeigen&&Ee.schild&&Ee.schild.id===Ee?(Ee.zeigen=!0,Ee.seit=Vt,Ee.dimm=1):Ee.zeigen&&Ee.t===0&&!(ut&&Ee.fin?Ee.sx>0&&Ee.sx<ri&&Ee.sy>60&&Ee.sy<qr-24&&Ee.vz>-.3:Vt-Ee.seit<W?Hx(Ee):u0(Ee,!1))&&(Ee.zeigen=!1,Ee.fin=!1,Ee.sperre=Vt+1.2)}),Oe<vl-.02&&(vl=-9);let He=-1,et=9;for(let _n=0;_n<Xi;_n++){let Ee=Pt[_n],Le=Ee.g-Ee.reise;Ee.t===0&&Le>Oe&&Le<et&&(et=Le,He=_n)}let In=(_n,Ee)=>S1(Pt[Ee])-S1(Pt[_n])||Pt[_n].seit-Pt[Ee].seit,vn=_n=>!Ui.some(Ee=>Pt[Ee].fin&&Pt[Ee].finPlatz===_n&&(Pt[Ee].zeigen||Pt[Ee].t>0&&Pt[Ee].t<1));if(ut){let _n=Ui.filter(Ee=>{let Le=Pt[Ee];return Le.zeigen&&Le.t===0&&!Le.fin}).sort(In);for(let Ee=_n.length-1;Ee>=0;Ee--){let Le=Pt[_n[Ee]],ht=0;for(;ht<zt&&!(vn(ht)&&f0(ht)>=Oe+.003);)ht++;let Sn=ht<zt?f0(ht):Oe+.003,Jn=Math.min(d1,E1-Sn);if(Jn<.03){Le.zeigen=!1;continue}Le.g=Sn+Jn,Le.reise=Jn,Le.fin=!0,Le.finPlatz=ht<zt?ht:-1}}else if(He>=0&&!Pt[He].zeigen&&et-Oe<.03&&Ri>0&&et-vl>.055){let _n=Ui.filter(Le=>Pt[Le].t>0&&Pt[Le].t<.985&&Pt[Le].flugMit&&Pt[Le].schild).map(Le=>Pt[Le].schild.seite),Ee=Ui.filter(Le=>{let ht=Pt[Le];return ht.zeigen&&ht.t===0&&ht.lbl>.5&&Vt-ht.seit>.9&&(f?!_n.length:_n.indexOf(ht.schild.seite)<0)}).sort(In)[0];if(Ee!==void 0){let Le=Pt[He],ht=Pt[Ee];[Le.g,ht.g]=[ht.g,Le.g],[Le.reise,ht.reise]=[ht.reise,Le.reise],ht.reise=.17,ht.g=et+.17,vl=et}}let Ci=Ui.filter(_n=>{let Ee=Pt[_n];return Ee.zeigen&&Ee.t===0||Ee.lbl>.02&&(!f||Ee.t===0)}).length,qt=$n?Qe<.95?.4:.22:.14,En=!ut;if(ut)for(let _n=0;_n<zt;_n++)vn(_n)&&f0(_n)>=Oe+.03&&(En=!0);let fi=ut&&!En&&Ci<2;if(fi&&(En=!0),Ci<zt&&En&&Qe>.2&&Vt-o0>qt){let _n=Ui.filter(Ee=>{let Le=Pt[Ee];return!Le.zeigen&&Le.t===0&&Le.eb>.55&&!(Le.sperre>Vt)&&(ut&&!fi||Le.g-Le.reise-Oe>(fi?.015:.035))&&($n?u0(Le,!0):Gx(Le)&&(Le.dauer=Vx(Le))>=(Ci<2?.5:.75))}).sort((Ee,Le)=>$n?Pt[Le].nah-Pt[Ee].nah:Pt[Le].dauer-Pt[Ee].dauer||Pt[Le].nah-Pt[Ee].nah);for(let Ee=0;Ee<_n.length&&Ci<zt&&Vt-o0>qt;Ee++){let Le=Pt[_n[Ee]];if(Wx(Le)&&Bx(Le)&&(Le.zeigen=!0,Le.seit=Vt,Le.schieb=0,Le.dimm=1,Le.fin=fi,Le.finPlatz=-1,Le.vzMin=$n?.1:-.02,Ci++,o0=Vt,Mo>.2&&Vt-T1>.28&&(T1=Vt,hn.ereignis("tipp",_n[Ee])),!ut)){let ht=null;for(let Sn=0;Sn<Xi;Sn++){let Jn=Pt[Sn];!Jn.zeigen&&Jn.t===0&&(!ht||Jn.g-Jn.reise>ht.g-ht.reise)&&(ht=Jn)}ht&&ht.g-ht.reise>Le.g-Le.reise&&([Le.g,ht.g]=[ht.g,Le.g],[Le.reise,ht.reise]=[ht.reise,Le.reise])}}}Pt.forEach(_n=>{_n.vorn=0}),Ui.forEach(_n=>{let Ee=Pt[_n];Ee.dimmZ=1,Ee.schiebZ=0});{let _n=Ui.filter(Ee=>Pt[Ee].lbl>.03&&Pt[Ee].schild&&Pt[Ee].schild.da);_n.forEach(Ee=>{let Le=Pt[Ee],ht=Le.schild,Sn=ht.breit*(ht.k||1)/2+14,Jn=11*(ht.k||1)+14;Math.abs(Sr-ht.x)<Sn&&Math.abs(na-ht.y)<Jn&&(Le.dimmZ=0,Le.t>0&&(Le.wegF=!0))});for(let Ee=0;Ee<_n.length;Ee++)for(let Le=Ee+1;Le<_n.length;Le++){let ht=Pt[_n[Ee]],Sn=Pt[_n[Le]],Jn=ht.schild,Qt=Sn.schild,aa=Jn.y-(ht.schieb||0),oa=Qt.y-(Sn.schieb||0),bs=ht.t>0&&Vt-(ht.tBew||-9)<.4,Re=Sn.t>0&&Vt-(Sn.tBew||-9)<.4,ye=bs||Re;if(Math.abs(Jn.x-Qt.x)>(Jn.breit*(Jn.k||1)+Qt.breit*(Qt.k||1))/2+(ye?34:12)||Math.abs(aa-oa)>=(ye?62:44))continue;if(ye){(bs&&Re?ht.t>Sn.t?ht:Sn:bs?Sn:ht).dimmZ=0;continue}let be=(44-Math.abs(aa-oa))/2,at=aa<=oa?ht:Sn,kt=at===ht?Sn:ht;if(at.schiebZ-=be,kt.schiebZ+=be,Math.abs(Jn.y-Qt.y)<($n?21:34)&&Math.abs(Jn.x-Qt.x)<(Jn.breit*(Jn.k||1)+Qt.breit*(Qt.k||1))/2+($n?-4:10)){let Dt=ht.seit>Sn.seit?ht:Sn;Dt.dimmZ=0,$n||(Dt.dimm=Math.min(Dt.dimm===void 0?1:Dt.dimm,.5))}}Ui.forEach(Ee=>{let Le=Pt[Ee];Le.t>0&&Le.wegF?Le.dimmZ=0:Le.t===0&&(Le.wegF=!1)})}bc=0,Ui.forEach(_n=>{let Ee=Pt[_n];Ee.dimm=(Ee.dimm===void 0?1:Ee.dimm)+(Ee.dimmZ-(Ee.dimm===void 0?1:Ee.dimm))*(1-Math.exp(-l*(Ee.dimmZ<Ee.dimm?15:9))),Ee.schieb=(Ee.schieb||0)+(Ee.schiebZ-(Ee.schieb||0))*(1-Math.exp(-l*5));let Le=Ee.zeigen?(Ee.t>0?1:Ee.fin?d(-.35,-.05,Ee.vz):d(Ee.vzMin===void 0?.1:Ee.vzMin,(Ee.vzMin===void 0?.1:Ee.vzMin)+.2,Ee.vz))*d(.3,.7,bo):0;if(Ee.lbl+=(Le-Ee.lbl)*Pe,Ee.t>0){let ht=Ee.sx>-900?Math.hypot(Ee.sx-Sr,Ee.sy-na):0;(Ee.d0===null||Ee.d0===void 0)&&(Ee.d0=Math.max(ht,40));let Sn=Math.min(d(.08,.26,ht/Ee.d0),d(22,58,ht))*(1-d(.9,.975,Ee.t));Sn*=1-d(.15,.5,Ki.copy(Ee.ort).distanceTo(Et.position)-wi.distanceTo(Et.position)),Ee.lbl=Math.min(Ee.lbl,Sn),Ee.zug=1-Sn}else Ee.d0=null,Ee.zug=0;Ee.vorn=Ee.lbl,Ee.zeigen&&Ee.t>0&&(Ee.mit=!0),Ee.mit&&Ee.t<.985&&(bc=Math.max(bc,d(.8,.985,Ee.t))),Ee.mit&&Ee.t>=.95?(Ee.mit=!1,Ri>0&&!Ee.wTon&&(Ee.wTon=!0,n0=Vt,hn.ereignis("wunsch",_n))):Ee.t===0&&(Ee.mit=!1,Ee.wTon=!1)})}rs.attributes.position.needsUpdate=!0,rs.attributes.aA.needsUpdate=!0,rs.attributes.aG.needsUpdate=!0,rs.attributes.aS.needsUpdate=!0,Ld.striche.material.uniforms.uStrich.value=_i,(De||ci.m.visible)&&["position","aTan","aA","aB"].forEach(zt=>{ci.g.attributes[zt].needsUpdate=!0}),ci.m.visible=De,St>Yu&&Yu>=0&&Ri>0&&Vt-c1>.075&&(c1=Vt,hn.ereignis("idee",St/Xi)),Yu=St}else Yu=Oe<=-.02?0:Xi,bo=0,Lx=-1,vl=-9,bc=0,Mo=0,Ir.set(0,0,0),xl*=Math.exp(-l*1.6),M<xe&&(xl=0),it=xl,mo.m.visible&&(mo.m.visible=!1,mo.aa.fill(0),Pt.forEach(bm)),Ui.forEach(Ot=>{let _i=Pt[Ot];_i.zeigen=!1,_i.lbl=0,_i.mit=!1,_i.zug=0});Ld.punkte.visible=Ld.striche.visible=Je;{let Ot=Je&&bo>.5&&!f;Ot!==v1&&(v1=Ot,i.classList.toggle("lw-o-wolke",Ot))}wo!==null&&wo<O.ring[0]&&M>=O.ring[0]&&M<O.eng[0]&&Ri>0&&(r0=Vt,hn.ereignis("ring")),wo!==null&&wo<O.eng[0]+.003&&M>=O.eng[0]+.003&&Ri>0&&hn.ereignis("enger"),wo!==null&&wo<O.zuend&&M>=O.zuend&&Ri>0&&(Us=Vt,Ce.uWelle0.value.set(Mc.x,Mc.y,Mc.z,Vt),hn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),wo=M;let Ge=Vt-Us,pt=Us>0&&Ge>=0&&Ge<4,st=pt?(1-Math.exp(-Ge*30))*Math.exp(-Ge*3):0,Se=Vt-r0,Jt=r0>0&&Se>=0&&Se<3&&M<O.zuend?(1-Math.exp(-Se*20))*Math.exp(-Se*2.4):0,bt=ki.material.uniforms;ki.visible=So>.002&&xs<1&&M<O.zuend+.004,ki.visible&&(ki.position.copy(wi),bt.uR.value=$u,bt.uB.value=(f?.019:.0165)*(1-.4*Yi)+.005,bt.uA.value=d(0,.22,So)*(.8+2*Yi*Yi+.55*Jt)*(1-xs),bt.uEng.value=Yi,bt.uInnen.value=.1*So+1.25*Math.pow(Yi,1.5));let Rn=Ys.material.uniforms;if(Ys.visible=pt||Yi>.02&&xs<1,Ys.visible){let Ot=pt?Mc:wi,_i=2*Math.max(.5,Ki.copy(Ot).sub(Et.position).dot(vs))*h/innerHeight;Ys.position.copy(Ot),Rn.uPx.value=f?620:900,Ys.scale.setScalar(Rn.uPx.value*_i),Rn.uA.value=pt?Ge:-1,Rn.uEng.value=Yi*Yi*(1-xs)}if($s.visible=pt&&Ge<1,$s.visible){let Ot=$s.material.uniforms;$s.position.copy(Mc),Ot.uR.value=.1+(f?2.4:3.2)*(1-Math.exp(-Ge*4.5)),Ot.uB.value=.012+.03*Ge,Ot.uA.value=Math.exp(-Ge*5.5)*.55*(1-Math.exp(-Ge*40))}let $e=Lr.material.uniforms,xn=M>O.zuend,mn=0,Zn=-1,yn=0,gn=0;if(a&&(s0+=((Oa===null?0:(E-Oa)/Math.max(l,.004))-s0)*(1-Math.exp(-l*9))),po.forEach(function(Ot,_i){let mt=Ct(_i),ci=xn?x((E-(mt-xt))/xt,0,1):0;Ot.z.set(ci*ci*(3-2*ci)*.55+ci*.45,d(mt+.05,mt+1.05,E),d(mt-xt+.3,mt-.2,E)*(1-d(mt+.9,mt+2.7,E)),xn?d(mt-xt,mt-xt+.32,E):0);let zt=a?mt-(Ot.vor||0):mt,Pe=xn?d(zt,zt+.32,E):0;if(mn+=Pe,a){if(E<zt-.3||!xn)Ot.tonDa=!1,Ot.blitzZeit=-99,Ot.tAn=-99;else if(!Ot.tonDa)if(Oa!==null&&Oa<zt&&Ri>0){let et=Math.min(s0,(E-Oa)/Math.max(l,.004)*1.5),In=E>=zt?0:et>1e-4?(zt-E)/et:9;if(In<.11){let vn=hn.muendung?hn.muendung(_i,In):null;(vn!==null||In===0)&&(Ot.tonDa=!0,Ot.blitzZeit=Vt+(vn||0),Ot.tAn=-99)}}else E>=zt&&(Ot.tonDa=!0)}else Oa!==null&&Oa<mt&&E>=mt&&Ri>0&&xn?(Ot.blitzZeit=Vt,Ot.tAn=-99,hn.ereignis("muendung",_i)):E<mt-.05&&(Ot.blitzZeit=-99,Ot.tAn=-99);let ut=Vt-Ot.blitzZeit,ri=Ot.blitzZeit>0&&ut>=0&&ut<4,$n=ri?Math.exp(-ut*2.1)*(1-Math.exp(-ut*16)):0,W=a&&Ot.pT?-Ot.pT.y:mt-Ln,He=ri?W+ut*2.6:99;if(Ot.blitz=xn?.45*Math.exp(-Math.pow((E-zt)/.38,2))+.9*$n:0,ri&&He>=E-.05&&Ot.tAn<0&&(Ot.tAn=Vt),$e.uKom.value[_i].set(W,Pe,He,ri?Math.exp(-ut*.9)*(1-Math.exp(-ut*25))*(1-d(E-.1,E+.3,He))*1.1:0),Ot.tAn>0){let et=Vt-Ot.tAn;et<2.5&&(gn=Math.max(gn,(1-Math.exp(-et*14))*Math.exp(-et*2.4)))}Ot.blitz>yn&&(yn=Ot.blitz,Zn=_i)}),Oa=E,ox.visible=xn&&E>Ct(0)-xt-.05&&E<Ct(vt-1)+2.8,rc.visible=yn>.01,rc.visible){let Ot=po[Zn],_i=a&&Ot.pT?Ot.pT:Ot.p[3],mt=rc.material.uniforms,ci=2*Math.max(.5,Ki.copy(_i).sub(Et.position).dot(vs))*h/innerHeight;mt.uStark.value=Math.min(.9,.75*yn),mt.uUnruhe.value=.15,mt.uGlimm.value=0,mt.uSplit.value.set(9,0),mt.uBunt.value=0,mt.uWeich.value=1,Id(rc,_i,1.4+1.4*yn,(15+26*yn)*(f?.7:1),ci)}let ei=2*Math.max(.5,Math.hypot(Et.position.x,Et.position.z))*h/innerHeight;Lr.visible=M>=O.zuend-.001&&E>qe+.005&&E<30,Lr.visible&&($e.uKern.value=(f?1.3:1.55)*ei,$e.uEnde.value=E,$e.uAn.value=1,$e.uZuend.value=pt?Math.exp(-Ge*5)*.6:0,$e.uBreit.value=Math.min(1.8,(($e.uKern.value*(1+vt*$e.uSchritt.value)*2.7+2*ei)*2+4*ei)*2.8*3.4));let hi=pe/Xi,Er=d(qe,ft,E),Tr=1-d(.5,.9,hi),ni=Math.abs(Ri);e0-=l,(e0<=0||ni>.02&&u1<=.02&&Vt-Ku>.7)&&Tr>0&&j>.9&&(Ku=Vt,Qd=Vt*7.31%1,e0=3+Vt*3.7%1*1.4),u1=ni;let Dr=Vt-Ku;Q.uSplit.value.set(Tr>0?Dr:9,Qd);let $i=Vt-n0,rn=Math.max(bc,$i>=0&&$i<3.5?Math.exp(-$i*2.3):0)*1.45;Q.uGlimm.value=(Math.exp(-Dr*5)*.55+Math.min(.6,ni*7))*(.35+.65*Tr)+it*.7+Ce.uPuls.value*.5+Ie*1.4+rn*1.05+Jt*.9+Yi*Yi*(1-xs)*.8+st*1.2+gn*.9,Q.uGlimm.value+=.7*d(.92,1,hi)*(1-xs),Q.uUnruhe.value=(1-.62*hi)*(1-.5*Er)+Yi*(1-xs)*.5,Q.uFlach.value=ve,Q.uStark.value=j*(1-d(-.2,4,E)*.85);let zr=d(O.zuend-.0015,O.zuend+.0025,M),Xr=1-.5*Math.pow(Yi,1.4),ra=d(.92,1,hi)*(1-zr),ys=(ge<.05?ue:2.4+4.6*hi+.6*Er+it*.9)*(1+.9*Ie+.36*rn+.3*Jt+.25*gn),_s=(13+37*hi+14*Er)*(1+it*.12+1.5*Ie+.42*rn+.3*Jt+.18*gn)*(f?.65:1)*Xr*(1+.3*ra),gi=(2.2+.22*mn)*(1+.35*gn)*(f?.85:1),sa=(13+1.6*mn)*(1+.45*gn+.35*st)*(f?.75:1);Id(al,wi,ys+(gi-ys)*zr,_s+(sa-_s)*zr,Y),al.visible=Q.uStark.value>.002,Q.uWarm.value=d(0,.3,hi)*(1-zr)*(1-.6*Yi),Ce.uFunkeL.value.set(wi.x,wi.y,wi.z,Q.uStark.value*(.6+.9*hi+.5*Jt+.5*Yi*(1-xs)+1.6*st+.6*gn)),Ce.uRingL.value.set(wi.x,wi.y,wi.z,$u),Ce.uRingHell.value=ki.visible?d(0,.5,So)*(.35+2*Yi)*(1-xs):0,Ce.uStrahlL.value.set(qe,E,Lr.visible?(.42+.085*mn)*(1+1.5*st):0,$e.uKern.value*(1+$e.uSchritt.value*mn)*2.7+2*ei),A1=mn}pn.forEach(function(l){let M=l.b/2+.04,E=l.h/2+.04,h=[],F=[];[[0,E,M,E,0,.25],[M,E,M,-E,.25,.7],[M,-E,0,-E,.7,1]].forEach(Q=>{[1,-1].forEach(j=>{h.push(Q[0]*j,Q[1],0,Q[2]*j,Q[3],0),F.push(Q[4],Q[5])})});let Y=new ti;Y.setAttribute("position",new pi(h,3)),Y.setAttribute("aL",new pi(F,1));let J=new Ma(Y,oc.material.clone());J.renderOrder=16,J.frustumCulled=!1,l.gruppe.add(J),l.rahmen=J.material.uniforms});let R1=nt.farben.map(function(l,M){let E=yc("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");E.fest=!0,E.platz=E.el.querySelector("i"),E.platzA=-1,E.sicht=0;let h={};return q(Zt(M)).getRGB(h,ui),E.el.style.setProperty("--lw-f","rgb("+[h.r,h.g,h.b].map(F=>Math.round((F*.42+.58)*255)).join(",")+")"),E.wo=function(){return E.sicht},E}),yl=[],d0=[],C1=new Float32Array(Ye),p0=new Float32Array(Ye),m0=w(),eh=w(),Ei=w(),ia=w();for(let l=0;l<Ye;l++)yl.push(w()),d0.push({x:0,y:0,w:0});let Ac=new ti,P1=new Float32Array(Ye*6),g0=new Float32Array(Ye*2);Ac.setAttribute("position",new fn(P1,3).setUsage(ds)),Ac.setAttribute("aA",new fn(g0,1).setUsage(ds));let th=new Ma(Ac,new dn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},ct)));th.frustumCulled=!1,th.renderOrder=5,Ht.add(th);let v0=-1,L1=0,nh=1.4,ih=null;function F1(){let l=Math.tan(hl*Math.PI/360),M=Et.aspect<.8;!ih&&Ia&&(ih=Ia.closest(".lw-text"));let E=ih?ih.offsetTop:0;return(E>20?1-2*Math.max(M?120:96,E-(M?26:58))/innerHeight:M?.7:.53)*6.2*l}function Yx(l,M){let E=Math.tan(Et.fov*Math.PI/360),[h,F]=pn,Y=li,J=M>4.7&&M<F.oben_s-3||!!Y&&M>F.unten_s+4.6&&M<Y.oben_s-2.4,Q=Ke&&!f?d(H+.62,H+.9,M)*(1-d(H+1.9,H+2.3,M)):0;if(J){Et.getWorldDirection(vs),m0.setFromMatrixColumn(Et.matrixWorld,0),eh.setFromMatrixColumn(Et.matrixWorld,1);let ge=0;for(let Qe=0;Qe<Ye;Qe++){let Je=d0[Qe];ns(Qe,M,Ks,yl[Qe],ia),Je.w=2*Math.max(.5,Ki.copy(yl[Qe]).sub(Et.position).dot(vs))*E/innerHeight,Ki.copy(yl[Qe]).project(Et),Je.x=(Ki.x*.5+.5)*innerWidth,Je.y=(-Ki.y*.5+.5)*innerHeight,ge=Math.max(ge,Je.y),ns(Qe,M+.85,Ks,Ei,ia),Ei.project(Et),C1[Qe]=(Ei.x*.5+.5)*innerWidth}let Ie=ge+(f?46:70);for(let Qe=0;Qe<Ye;Qe++)p0[Qe]=x(C1[Qe],70,innerWidth-70);let Oe=1-d(H+2.6,H+4.2,M);for(let Qe=0;Qe<Ye;Qe++){let Je=R1[Qe],pe=d0[Qe],it=Ze(Qe),nn=f?4.9+.5*Qe:5+.29*Qe,St,De;if(f)St=d(it-.83,it-.63,M)*(Qe<Ye-1?1-d(it-.05,it+.13,M):1-d(it+.35,it+.7,M)),De=d(it-.83,it-.63,M);else{St=d(it-.95,it-.45,M)*Oe,De=d(it-.4,it-.15,M)*(Qe<Ye-1?1-d(it+Gn-.65,it+Gn-.42,M):Ke?1-d(H+.3,H+.5,M):1)*(1-d(H+1.6,H+2.6,M)),De=Math.max(De,Q);let Se=x(Math.round((M-Xt)/Gn),0,Ye-1),Jt=d(Xt-1.2,Xt-.7,M)*(1-d(H+(Ke?.3:.4),H+(Ke?.7:1.2),M));Qe!==Se&&(St*=1-.55*Jt)}let Ge=Qe===h.leit?h:F,pt=Qe===h.leit?d(nr+.05,nr+1.05,M)*(1-d(h.oben_s-3.9,h.oben_s-2.7,M)):Qe===F.leit?d(h.unten_s+5.2,h.unten_s+6.2,M)*(1-d(F.oben_s-3.9,F.oben_s-2.7,M)):0;if(Y&&Qe===Y.leit){let Se=d(F.unten_s+5.2,F.unten_s+6.2,M)*(1-d(Y.oben_s-3.9,Y.oben_s-2.7,M));Se>pt&&(pt=Se,Ge=Y)}St=Math.max(St,pt),De=Math.max(De,d(.5,1,pt));{let Se=pt>.02?Ge.leitText:Ke&&(f||M>H+.56)?Ke[Qe]:nt.farben[Qe][1];Je.platz.textContent!==Se&&(Je.el.classList.toggle("lw-leit",pt>.02),Je.el.classList.toggle("lw-konz",!!Ke&&Se===Ke[Qe]),Je.platz.textContent=Se,Je.breit=Math.max(Je.el.offsetWidth,Je.platz.offsetWidth)+8||0)}Je.sicht=St,Je.ort.copy(yl[Qe]).addScaledVector(m0,(p0[Qe]-pe.x)*pe.w).addScaledVector(eh,(pe.y-Ie)*pe.w),Math.abs(De-Je.platzA)>.004&&(Je.platzA=De,Je.platz.style.opacity=De.toFixed(3));let st=(Ie-15-pe.y-10)/Math.max(1,Ie-pe.y);Ki.copy(yl[Qe]).addScaledVector(eh,-10*pe.w),Ei.copy(Ki).addScaledVector(m0,(p0[Qe]-pe.x)*pe.w*st).addScaledVector(eh,-(Ie-15-pe.y-10)*pe.w),P1.set([Ki.x,Ki.y,Ki.z,Ei.x,Ei.y,Ei.z],Qe*6),g0[Qe*2]=St*.22,g0[Qe*2+1]=St*.8}Ac.attributes.position.needsUpdate=!0,Ac.attributes.aA.needsUpdate=!0}else for(let ge=0;ge<Ye;ge++)R1[ge].sicht=0;th.visible=!1;let j=x(Math.floor((M-Xt)/Gn)+1,0,Ye);j>v0&&v0>=0&&Ri>0&&Vt-L1>.09&&(L1=Vt,hn.ereignis("bahn",j-1)),v0=j;let ve=d(Be-1.5,Be+1.2,M),ue=Fu.material.uniforms;if(Fu.visible=ve>.001,Fu.visible){Et.getWorldDirection(vs);let ge=2*Math.max(.5,Ki.copy(wm).sub(Et.position).dot(vs))*E/innerHeight;nh+=(F1()-nh)*(1-Math.exp(-l*5)),ue.uStark.value=ve,ue.uGlimm.value=Ce.uPuls.value*.7,ue.uUnruhe.value=.8-.1*fl,ue.uBunt.value=.6+.1*fl,Id(Fu,wm,3.2+fl*1.5+Ce.uPuls.value*1.2,(24+fl*13)*(f?.7:1),ge)}}let I1=cn?gs(cn.licht):null,wr={t:0},_l=cn?cn.baue({szene:Ht,kamera:Et,renderer:ke,U:Ce,KUNDE:tr,LEICHT:f,ADD:ct,weich:d,klemme:x,tafel:gs,v3:w,spektrum:q,zuf:k,BAHN_X:Wt,S_ST:oi,ZONE:li,L3:wt,wurzel:e,html:i,Klang:hn,schild:yc,leuchten:Zi,korn:vo,param:n,bandOrt:(l,M,E,h)=>ns(l,M,Ks,E,h)}):null;window.addEventListener("resize",jd),jd(),qu();let Rc=s==="z"||s==="z1"||s==="z3"?1:s==="zz"||s==="z2"||s==="z4"||a?2:0,Cc=null,rh=-1,x0=Rc?(function(){let l=document.createElement("canvas"),M=l.getContext("2d");if(!M)return null;let E=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(E==="auto"?"":"z-index:"+E),t.insertAdjacentElement("afterend",l);let h=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],F=h.map(function(De){let Ge=document.createElement("canvas"),pt=96,st=pt/2,Se=Ge.getContext("2d");Ge.width=Ge.height=pt;let Jt=function(bt,Rn,$e,xn,mn){let Zn=Se.createRadialGradient(0,0,0,0,0,$e);Zn.addColorStop(0,xn),Zn.addColorStop(.3,mn),Zn.addColorStop(1,"rgba(0,0,0,0)"),Se.save(),Se.translate(st,st),Se.scale(bt,Rn),Se.fillStyle=Zn,Se.beginPath(),Se.arc(0,0,$e,0,6.2832),Se.fill(),Se.restore()};return Se.globalCompositeOperation="lighter",Jt(1,1,st*.5,"#ffffff",De),Jt(1,.085,st,"#ffffff",De),Jt(.085,1,st,"#ffffff",De),Ge}),Y=[],J=1,Q=0,j=0,ve=!0,ue=0,ge=Math.random(),Ie=0,Oe=0,Qe=0,Je=function(){J=Math.min(f?1.25:1.5,window.devicePixelRatio||1),Q=innerWidth,j=innerHeight,l.width=Math.round(Q*J),l.height=Math.round(j*J),ve=!0};Je(),window.addEventListener("resize",Je);let pe=(De,Ge)=>De+(Ge-De)*Math.random(),it=(Rc===2?120:64)*(f?.6:1),nn=Rc===2?1.3:1;function St(De,Ge){let pt=De[2]-De[0],st=De[3]-De[1],Se=Ge%1*2*(pt+st);return Se<pt?[Se-pt/2,-st/2]:Se<pt+st?[pt/2,Se-pt-st/2]:Se<2*pt+st?[pt/2-(Se-pt-st),st/2]:[-pt/2,st/2-(Se-2*pt-st)]}return{stoss(De){let Ge=De[2]-De[0],pt=De[3]-De[1],st=Math.hypot(Ge,pt)/2;Oe=(De[0]+De[2])/2,Qe=(De[1]+De[3])/2;for(let Se=0;Se<it;Se++){let Jt=Math.random()*6.2832,bt=pe(.42,1.12)*st*(Math.random()<.2?1.2:1),Rn=pe(1.7,2.6);Y.push({x:Math.cos(Jt)*Ge*.04,y:Math.sin(Jt)*pt*.04,vx:Math.cos(Jt)*bt*Rn,vy:Math.sin(Jt)*bt*Rn*.8-pe(0,30),zug:Rn,fall:pe(18,46)*nn,r:pe(8,17)*(Math.random()<.14?1.6:1)*nn*(f?.8:1),alt:-pe(0,.12),leben:pe(1.3,2.5),f:Se%h.length,ph:Math.random()*6.28,fl:pe(7,15),a:pe(.65,1)})}},bild(De,Ge,pt){if(Ge&&(Oe=(Ge[0]+Ge[2])/2,Qe=(Ge[1]+Ge[3])/2),Ge&&pt){if(ue-=De,ue<=0){ue=(Rc===2?.1:.2)*pe(.5,1.5);let st;if(Math.random()<.45){let Se=Math.random()*6.2832,Jt=f?12.5:14.4,bt=Math.min(Ge[2]-Ge[0],Jt*22)/2+pe(6,22),Rn=Jt*1.25+pe(6,16);st=[Math.cos(Se)*bt,(Ge[3]-Ge[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-Jt*1.25+Math.sin(Se)*Rn]}else st=St(Ge,Math.random());Y.push({x:st[0],y:st[1],vx:st[0]*.012,vy:st[1]*.012-4,zug:1,fall:0,r:pe(8,15)*nn*(f?.8:1),alt:0,leben:pe(1,1.7),f:Math.floor(Math.random()*h.length),ph:Math.random()*6.28,fl:pe(5,9),a:pe(.6,.95)})}if(Rc===2&&(ge=(ge+De/4.4)%1,Ie-=De,Ie<=0)){Ie=.014;let st=St(Ge,ge);Y.push({x:st[0],y:st[1],vx:0,vy:0,zug:1,fall:0,r:pe(9,15),alt:0,leben:pe(.4,.7),f:Math.random()<.5?7:Math.floor(ge*7),ph:0,fl:0,a:.85})}}if(!Y.length){ve||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,l.width,l.height),ve=!0);return}ve=!1,M.setTransform(J,0,0,J,0,0),M.clearRect(0,0,Q,j),M.globalCompositeOperation="lighter",Y.length>320&&Y.splice(0,Y.length-320);for(let st=Y.length-1;st>=0;st--){let Se=Y[st];if(Se.alt+=De,Se.alt>=Se.leben){Y.splice(st,1);continue}if(Se.alt<0)continue;let Jt=Math.exp(-De*Se.zug);Se.vx*=Jt,Se.vy=Se.vy*Jt+Se.fall*De,Se.x+=Se.vx*De,Se.y+=Se.vy*De;let bt=Se.alt/Se.leben,Rn=Se.a*Math.min(1,Se.alt*14)*(bt>.55?1-(bt-.55)/.45:1)*(Se.fl?.62+.38*Math.sin(Se.ph+Se.alt*Se.fl):1),$e=Se.r*(1-.35*bt);Rn<=.01||(M.globalAlpha=Rn,M.drawImage(F[Se.f],Oe+Se.x-$e,Qe+Se.y-$e,$e*2,$e*2))}M.globalAlpha=1}}})():null,y0=new Go,Pc=ne,_0=!0,sh=!document.hidden,Vt=0,Lc=null,ah=-99,b0=null,oh=0,D1=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){sh=!document.hidden,hn.sicht&&hn.sicht(sh),sh&&(y0.getDelta(),lh(1500),Lt.letzt=0,requestAnimationFrame(E0))}),window.addEventListener("resize",function(){lh(1500)});let M0=w(),Bs=w(),Fc=w(),S0=w(),Ha=new yi,$x=new yi,Jx=new yi,jx=new $r,w0=w(),Qx=new yi;function e2(l,M){let E=1-d(-1.5,1.5,l),h=M&&On<O.zuend?1-d(xe+.0015,O.zuend-.005,On):0,F=M?1-h:1;sl.a.material.uniforms.uDa.value=F,sl.b.visible=h>.002,sl.b.material.uniforms.uDa.value=h,sc.a.visible=E*F>.001,sc.a.material.uniforms.uHell.value=E*F,sc.b.visible=E*h>.002,sc.b.material.uniforms.uHell.value=E*h,h>.002&&(w0.set(0,-l,0),[sl.b,sc.b].forEach(function(Y){Y.quaternion.copy(gl),Y.position.copy(w0).applyQuaternion(gl).negate().add(w0)})),ss.quaternion.copy(M?gl:Qx)}function E0(){if(!sh)return;requestAnimationFrame(E0);let l=Math.min(y0.getDelta(),.05);if(Wr)return;Vt+=l,On<0?(cr=Da,pc=cr):cr+=(Da-cr)*(1-Math.exp(-l*6.5)),Math.abs(Da-cr)<2e-5&&(cr=Da),On=tn(cr),Vu=sn(cr),Ri+=((cr-pc)/Math.max(l,.001)-Ri)*(1-Math.exp(-l*8)),pc=cr;let M=I1?I1(Vu):0,E=Hd(On)+M,h=uc(On)+M;de(h,_0?9:l),oh+=((h-(b0===null?h:b0))/Math.max(l,.001)-oh)*(1-Math.exp(-l*10)),b0=h,Ce.uZug.value=x(oh*.11,-1.3,1.3),Ce.uFront.value=h,Ce.uZeit.value=Vt,vo.uniforms.uZeit.value=Vt%10,Ce.uPuls.value*=Math.exp(-l*2.2),Ce.uFluss.value+=l*(.85+1.25*Math.max(0,oh)),Ce.uNebel.value=1-d(-3,2,h),ss.visible=Ce.uNebel.value>.001&&y.indexOf("nebel")<0,Is+=(za-Is)*(1-Math.exp(-l*3.5)),Qs+=(ka-Qs)*(1-Math.exp(-l*3.5)),_o+=((Ua?1:0)-_o)*(1-Math.exp(-l*5)),Ce.uMausAn.value=_o,Ua&&Ce.uMaus.value.set(za,-ka),Ba*=Math.exp(-l*1.4),mc+=(Ba-mc)*(1-Math.exp(-l*5));let F=x(Is+mc,-1.4,1.4);Mx(cr,F),bx(),Lc===null?h>=0&&i.classList.add("lw-gebrochen"):Lc<0&&h>=0?(ah=Vt,i.classList.add("lw-gebrochen"),Ce.uWelle0.value.set(La.x,La.y,La.z,Vt),hn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):h<-.3&&Lc>=-.3&&i.classList.remove("lw-gebrochen"),Lc=h,D1!==null&&(ah=Vt-D1,Ce.uWelle0.value.set(La.x,La.y,La.z,ah));let Y=Vt-ah,J=Y<6?Math.exp(-Y*1.7):0,Q=Y<2?Math.exp(-Y*11):0,j=Y<3?Math.exp(-Y*2.4)*(1-Math.exp(-Y*22)):0,ve=d(-2,-1.3,h),ue=d(-1.5,-1,h)*(1-d(14,22,h)),ge=.44*(1-d(-1.6,-.9,h)),Ie=Math.exp(-Math.pow((h+.86)/.1,2));oc.material.uniforms.uZeichne.value=ve,oc.material.uniforms.uAn.value=1-d(12,20,h)*.9+Ie*1.5,oc.visible=ve>0&&h<24,go.uniforms.uLicht.value=ue,Am.uniforms.uLicht.value=ue,go.uniforms.uBruch.value=J,go.uniforms.uGlut.value=d(Mn-2.5,Mn+.1,h)*(1-d(10,20,h)*.7)+J*1.2,go.uniforms.uFarbig.value=d(-.1,.3,h),ac.visible=zd.visible=ue>.002,lc.material.uniforms.uInnen.value=x((h-Mn)/-Mn,0,1)*1.15,lc.visible=h>Mn&&h<26;let Oe=d(-2,-1.3,h)*(1-d(.6,3.5,h)),Qe=ne+(Math.sin(Vt*.5)*.012+Is*.13)*Oe;Math.abs(Qe-Pc)>1e-5&&(Pc+=(Qe-Pc)*(1-Math.exp(-l*7)),ux(Pc)),ol.rotation.z=Pc-ne+ge,ol.rotation.x=Qs*.1*Oe,ol.rotation.y=Math.sin(Vt*.3)*.03+Is*.06*Oe,Js.material.uniforms.uBruch.value=J,Js.material.uniforms.uGrell.value=Q,Js.material.uniforms.uRest.value=d(-.05,.4,h)*(1-d(3,7,h)),Js.visible=h>-.1&&h<8,Ls.material.uniforms.uR.value=Y*.16,Ls.material.uniforms.uA.value=Y<5?Math.exp(-Y*1.1)*1.4:0,Ls.visible=Y<5,Ce.bandHell.value=1+J*.9;let Je=-1,pe=-1,it=0,nn=0;if(pn.forEach(($e,xn)=>{let mn=x((h-$e.oben_s)/($e.unten_s+.4-$e.oben_s),0,1),Zn=d($e.s+1,$e.s+2.6,E),yn=d($e.oben_s-2.2,$e.oben_s-.3,h);$e.auf=mn,$e.fern=Zn,$e.flaeche.uAuf.value=mn,$e.schein.uAn.value=d(.1,1,mn),$e.rahmen.uZeichne.value=yn,$e.rahmen.uAn.value=1-.8*d(.05,.9,mn),$e.gruppe.visible=!Ue&&yn>0&&E<$e.s+9,mn>.985&&Zn<.03&&(Je=xn),!Ue&&mn>.3&&Zn<.6&&(pe=xn),mn>.805&&!$e.fertig?($e.fertig=!0,Lc!==null&&Ri>1e-5&&($e.moment=Vt,Ce.uWelle0.value.set(Wt,-$e.s,0,Vt),Ce.uWelle1.value.set(Wt,-$e.s,0,Vt),hn.ereignis("werk",xn),rh=xn)):mn<.5&&($e.fertig=!1);let gn=Vt-$e.moment,ei=gn<3?Math.exp(-gn*3.2)*(1-Math.exp(-gn*30)):0;$e.flaeche.uBlitz.value=ei,$e.schein.uAn.value*=1+2.6*ei,$e.ring.visible=gn<4.5,$e.ring.visible&&($e.ring.material.uniforms.uR.value=gn*.2+.12,$e.ring.material.uniforms.uA.value=Math.exp(-gn*1.2)*1.1),it=Math.max(it,ei),nn=Math.max(nn,gn<3?Math.exp(-gn*2.6)*(1-Math.exp(-gn*22)):0);let hi=Je===xn?1:0;$e.gruppe.rotation.y+=(Is*.09*hi-$e.gruppe.rotation.y)*(1-Math.exp(-l*4)),$e.gruppe.rotation.x+=(Qs*.06*hi-$e.gruppe.rotation.x)*(1-Math.exp(-l*4))}),!Ue&&h>Te[0]-9&&!Fa.length&&(Fa=Nd.map($e=>zu($e,0))),Je===0&&Fa.length){Uu+=l;let $e=pn[0].flaeche;Uu>4.2?($e.uBild.value=Fa[ku],ku=(ku+1)%Fa.length,$e.uBild2.value=Fa[ku],$e.uMisch.value=0,Uu=0):$e.uBild2.value!==ul&&($e.uMisch.value=d(3,4.2,Uu))}if(!Ue&&h>Te[1]-12&&mx(),br){let $e=pn[1].auf>.5&&pn[1].fern<.6;if($e&&br.paused){let mn=br.play();mn&&mn.catch&&mn.catch(function(){})}else!$e&&!br.paused&&br.pause();let xn=pn[1].flaeche;xn.uMisch.value+=((cc&&$e?1:0)-xn.uMisch.value)*(1-Math.exp(-l*3))}let St=Us>0&&Vt-Us>=0&&Vt-Us<2?Math.exp(-(Vt-Us)*9)*.6:0;Zi.strength=.5+.22*d(.3,1,On)+Q*.9+J*.2+it*.45+St*.5,vo.uniforms.uSaum.value=7e-4*d(-.5,.5,h)+J*.012+Math.min(.004,Math.abs(Ri)*.02)*d(-.6,.4,h);let De=Um(E),Ge=Vt-Us,pt=Us>0&&Ge>=0&&Ge<3?Math.exp(-Ge*2.6)*(1-Math.exp(-Ge*22)):0,st=Lm(E)+j*1.3+nn*.55+pt*.45,Se=Fm(E)+F*.3*De+Math.sin(Vt*.17)*.015*De,Jt=Im(E)-Qs*.5*De+Math.sin(Vt*.23)*.03*De;if(Bs.set(km(E)+Math.sin(Se)*st,-E+Jt,Math.cos(Se)*st),dl.set(zm(E)+F*.42*De,-E-Dm(E)-d(Be-6,Be-1,E)*nh-Qs*.2*De,0),j>.001&&(Bs.x+=Math.sin(Y*41)*.05*j,Bs.y+=Math.cos(Y*53)*.05*j),pt>.001&&(Bs.x+=Math.sin(Ge*37)*.025*pt,Bs.y+=Math.cos(Ge*47)*.03*pt),f){let $e=pn[0],xn=d(nr-.2,nr+1.3,h)*(1-d($e.oben_s-7,$e.oben_s-3.2,h))*1.05;Bs.x-=xn,dl.x-=xn}{let $e=d(.15,.85,he(On)),xn=On>=xe,mn=$e*_o*(1-d(O.eng[0],O.zuend-.002,On));Ha.identity(),S0.set(0,1,0),$e>.001&&On<O.zuend&&(Fc.set(0,-h,0),xn||Ha.slerp($x.copy(gl).invert(),$e),Ha.multiply(Jx.setFromEuler(jx.set(Qs*.05*mn,Is*.07*mn,0))),Bs.sub(Fc).applyQuaternion(Ha).add(Fc),dl.sub(Fc).applyQuaternion(Ha).add(Fc),S0.applyQuaternion(Ha)),e2(h,xn)}Et.position.copy(Bs),Et.up.copy(S0),Et.lookAt(dl),ss.position.copy(Bs),Ce.uFokus.value=Bs.distanceTo(dl);let bt=d(O.zuend-.004,O.zuend+.004,On)*(1-d(We-.01,We+.02,On));Et.rotateZ(x(Ri*1.4,-.07,.07)*(1-.7*d(1,6,E))*(1-bt)-F*.055*De*(1-.6*bt));let Rn=hl+x(Math.abs(Ri)*70,0,7)+j*6+nn*3.5+pt*2.5;Math.abs(Et.fov-Rn)>.01&&(Et.fov+=(Rn-Et.fov)*(1-Math.exp(-l*6)),Et.updateProjectionMatrix()),_l&&(wr.t=Vu,wr.dt=l,wr.zeit=Vt,wr.front=h,wr.tau=E,wr.neig=F,wr.zx=Is,wr.zy=Qs,wr.tempo=Ri,wr.pp=cr,wr.p=On,wr.hoch=Et.aspect<.8,wr.seit=Et.aspect,wr.ton=hn,_l.bild(wr)),Et.updateMatrixWorld(),Kx(l,On,h),Yx(l,h);for(let $e=0;$e<pl.length;$e++){let xn=pl[$e];xn.wo&&xn.zeige(xn.wo())}if(Cc=null,Xd.forEach(($e,xn)=>{let mn=pn[xn],Zn=pe===xn;if(Zn){mn.gruppe.updateMatrixWorld();let yn=1e9,gn=1e9,ei=-1e9,hi=-1e9;for(let Er=0;Er<4;Er++){M0.set((Er%2?.5:-.5)*mn.b,(Er<2?.5:-.5)*mn.h,0).applyMatrix4(mn.gruppe.matrixWorld).project(Et);let Tr=(M0.x*.5+.5)*innerWidth,ni=(-M0.y*.5+.5)*innerHeight;yn=Math.min(yn,Tr),gn=Math.min(gn,ni),ei=Math.max(ei,Tr),hi=Math.max(hi,ni)}$e.style.left=yn+"px",$e.style.top=gn+"px",$e.style.width=ei-yn+"px",$e.style.height=hi-gn+"px",Cc=[yn,gn,ei,hi]}$e.hidden===Zn&&($e.hidden=!Zn,!Zn&&ta&&ta.classList.remove("lw-tauchen"))}),x0&&(rh>=0&&(Cc&&pe===rh&&x0.stoss(Cc),rh=-1),x0.bild(l,Cc,pe>=0&&pn[pe].fertig&&!Wr)),fc){let $e=performance.now(),xn=$e-Gd,mn=!Wd&&(Ue?On<je-.002:On<.02),Zn=$e<qd&&xn>250,yn=bo>.5&&On<xe,gn=i.classList.contains("lw-selbst"),ei=(mn||Zn||xn>700&&On<Bu-.04)&&!Wr&&On<Bu-.005;if(fc.classList.toggle("lw-an",ei),fc.classList.toggle("lw-gross",mn||Zn||yn&&xn>2600||!gn&&xn>3200),Vd){let hi=mn?"Nach unten scrollen":pe>=0&&Li?f?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":gn?"Ausprobieren oder weiter scrollen":"Weiter scrollen";Vd.textContent!==hi&&(Vd.textContent=hi)}}On<Bu-.01&&(Ds*=Math.exp(-l*.8)),hn.stille(Ds),hn.takt(l,On,Ri,h>=0,d(.86,Bu+.02,On)),ac.visible&&(Cm.forEach($e=>{$e.userData.s=$e.visible,$e.visible=!1}),ke.setRenderTarget(Dd),ke.clear(),ke.render(Ht,Et),ke.setRenderTarget(null),Cm.forEach($e=>{$e.visible=$e.userData.s})),y.indexOf("komp")>=0&&!v?ke.render(Ht,Et):Mr.render(l),_0&&(_0=!1,i.classList.add("lw-bereit"),v?(Ce.uMenge.value=Nt[Lt.stufe].menge,Lt.ruhBis=performance.now()+900,Lt.einmessBis=performance.now()+13e3,Lt.t=0,Lt.n=0):lh(f?5e3:3500),Ue||setTimeout(function(){Fa.length||(Fa=Nd.map((xn,mn)=>zu(xn,mn*450)))},3200)),t2()}let Lt={einmessBis:0,stufe:$t,liste:[],gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function lh(l){Lt.ruhBis=Math.max(Lt.ruhBis,performance.now()+l),Lt.t=0,Lt.n=0}function T0(l){let M=Lt.stufe,E=Nt[M],h=Nt[l],F=performance.now();if(l>M&&F-Lt.hochZeit<2e4&&(Lt.gesperrt[M]=!0),l<M&&(Lt.hochZeit=F),Lt.stufe=l,Lt.gut=0,Lt.schlecht=0,Lt.wechsel++,i.setAttribute("data-lw-stufe",l),Ce.uMenge.value=h.menge,Mr.glaettung&&Mr.glaettung(h.ms||0),v&&!f&&(zn=h.ms?.75:.5,i.toggleAttribute("data-lw-spar",!h.ms)),h.pr!==E.pr||h.schein!==E.schein){on=h.schein,ke.setPixelRatio(h.pr);let Y=On;jd(),On=Y,pc=Y}v&&F<Lt.einmessBis?(Lt.ruhBis=F+450,Lt.t=0,Lt.n=0):lh(1500)}let z1=n.has("mess")?(function(){let l=document.createElement("div");return l.style.cssText="position:fixed;left:6px;bottom:6px;z-index:2147483647;font:600 11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#b6ffb0;background:rgba(0,0,0,.66);padding:4px 7px;border-radius:5px;pointer-events:none;white-space:pre",document.body.appendChild(l),l})():null,rr={t:0,n:0,mx:0,tief:999,hg:0};function t2(){if(n.has("fest"))return;let l=performance.now(),M=Lt.letzt?(l-Lt.letzt)/1e3:0;if(Lt.letzt=l,z1&&M&&(rr.t+=M,rr.n++,M>rr.mx&&(rr.mx=M),M>.1&&rr.hg++,rr.t>=.5)){let F=rr.n/rr.t,Y=Nt[Lt.stufe];l>Lt.ruhBis+2e3&&F<rr.tief&&(rr.tief=F),z1.textContent=Math.round(F)+" Bilder/s \xB7 l\xE4ngstes "+Math.round(rr.mx*1e3)+` ms
Stufe `+(Lt.stufe+1)+"/"+Nt.length+" \xB7 Dichte "+Y.pr+" von "+Math.round(yt*100)/100+(v?" \xB7 schlank":" \xB7 alt")+`
tiefster Wert `+(rr.tief<999?Math.round(rr.tief):"\u2013")+" \xB7 H\xE4nger "+rr.hg+" \xB7 Ton "+(hn.rate?hn.rate():"\u2013")+`
`+p.replace(/^ANGLE \(|\)$/g,"").slice(0,44),rr.t=0,rr.n=0,rr.mx=0}if(!M||l<Lt.ruhBis){Lt.t=0,Lt.n=0;return}if(v?M>1.5:M>.2){Lt.t=0,Lt.n=0;return}Lt.t+=M,Lt.n||(Lt.liste.length=0),Lt.n++,Lt.liste.push(M);let E=v&&l<Lt.einmessBis;if(Lt.t<(v?E?.6:1:2)||v&&Lt.n<3)return;let h=v?1/Lt.liste.sort((F,Y)=>F-Y)[Lt.liste.length>>1]:Lt.n/Lt.t;if(Lt.bps=h,Lt.t=0,Lt.n=0,Lt.pruef&&(h<Lt.pruef*1.1&&!(v&&h<26)&&(Lt.fest=!0),Lt.pruef=0),h<(E?48:f||v?42:30)){if(Lt.gut=0,++Lt.schlecht>=(E||v&&h<22?1:f||v?2:3)&&Lt.stufe<Nt.length-1&&!Lt.fest){let F=v?h<12?3:h<24?2:1:1;T0(Math.min(Nt.length-1,Lt.stufe+F)),Lt.pruef=h}}else h>50?(Lt.schlecht=0,++Lt.gut>=(f?8:5)&&Lt.stufe>0&&!Lt.gesperrt[Lt.stufe-1]&&(Lt.fest=!1,T0(Lt.stufe-1))):(Lt.schlecht=0,Lt.gut=0)}n.has("p")&&(as=x(parseFloat(n.get("p"))||0,0,rt),Da=as,dc=tn(as));let A0=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),n2={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(A0&&as===null){let l=lr.find(M=>M.ort===A0[1])||lr.find(M=>M.ort===n2[A0[1]]);l&&l.von>0&&(Nu((l.von+l.bis)/2,!0),qu(),Wd=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:r,p:On,pp:cr,t3:Vu,ppMax:rt,pS:je,ort:Nm(Math.max(0,cr)),tau:Hd(Math.max(0,On)),front:Ce.uFront.value,leicht:f,abstand:Od,ton:hn.zustand(),pegel:hn.pegel(),voraus:hn.voraus?hn.voraus():null,tonAn:hn.laeuft(),leiser:hn.leiser(),neigung:Is+mc,sEin:Mn,funke:[wi.x,wi.y,wi.z],punktOk:Fx}},wolke:function(){return Pt.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Ui.map(l=>[+Pt[l].vz.toFixed(2),+(Pt[l].g-Pt[l].reise).toFixed(3),+Pt[l].t.toFixed(2),Math.round(Pt[l].sx),Math.round(Pt[l].sy),Pt[l].zeigen?1:0,+Pt[l].lbl.toFixed(2),+(Pt[l].nah||0).toFixed(2),(Pt[l].spruch||"").replace(/<[^>]+>/g,""),+(Pt[l].bew||0).toFixed(2),Pt[l].schweif])},wolkeStand:function(){return{g:(uc(Math.max(0,On))-fe)/(Fe-fe),geburt:he(Math.max(0,On)),wunschLetzt:vl,wunschAb:n0,zeit:Vt,roh:Qm(Math.max(0,On)),dehnF:zs.f}},roh:function(l){return Qm(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Mo.toFixed(2)};return Ui.forEach(M=>{let E=Pt[M];if(E.zeigen){l.zeigen++;return}if(E.t>0){l.fliegt++;return}if(E.sperre>Vt){l.sperre++;return}if(!(E.g-E.reise-i0>.035)){l.baldLos++;return}if(!u0(E,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return Ui.forEach(M=>{let E=Pt[M],h=E.schild;if(!h||!h.da)return;let F=+h.el.style.opacity;if(!(F>.05))return;let Y=h.el.getBoundingClientRect();l.push({text:(E.spruch||"").replace(/<[^>]+>/g,""),a:+F.toFixed(2),x0:Math.round(Y.left),y0:Math.round(Y.top),x1:Math.round(Y.right),y1:Math.round(Y.bottom),t:+E.t.toFixed(2),vz:+E.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(qr),funke:[Math.round(Sr),Math.round(na)],tempo:+Mo.toFixed(3),g:+i0.toFixed(3),winkel:+s1.toFixed(3),punkte:Pt.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+So.toFixed(3),kEng:+Yi.toFixed(3),koll:+xs.toFixed(3),rRing:+$u.toFixed(3),ring:ki.visible,front:+Ce.uFront.value.toFixed(3),sZuend:qe,zuendZeit:Us,strahl:Lr.visible,eingemuendet:+A1.toFixed(2),funke:[al.visible,+al.material.uniforms.uStark.value.toFixed(3),+al.scale.x.toFixed(4)],zufluesse:po.map(l=>[+Ct(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:Lr.material.uniforms.uKom.value.map(l=>l.toArray().map(M=>+M.toFixed(2))),hand:On>=xe,umweltGedreht:sl.b.visible?+sl.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=Nt[Lt.stufe];return{stufe:Lt.stufe,von:Nt.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(Lt.bps),wechsel:Lt.wechsel,gesperrt:Object.keys(Lt.gesperrt).join(",")}},stufe:function(l){return T0(x(l|0,0,Nt.length-1)),Nt[Lt.stufe]},szene:Ht,oeffne:Xm,zu:Hu,klang:hn,schild:yc,schilder:pl,kamera:Et,zeiger:function(l,M){za=l,ka=M,Ua=!0,Kd=!0,Zm+=.05},setze:function(l,M){if(l===null){as=null,qu();return}as=x(+l||0,0,rt),Da=as,dc=tn(as),M&&(cr=as,On=dc,pc=as)}},(function(){let M=[],E=[],h=null,F=!1,Y=function(Q){try{i.style.setProperty("--lw-lade",Q.toFixed(3)),i.classList.add("lw-lade-js");let j=document.querySelector(".lw-lade b");j&&(j.textContent=Math.round(Q*100)+" %")}catch{}},J=function(){if(!F){F=!0;try{ke.setRenderTarget(h),ke.render(Ht,Et)}catch(Q){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",Q)}try{ke.setRenderTarget(null),h&&h.dispose()}catch{}M.forEach(function(Q){Q.visible=!1}),E.forEach(function(Q){Q.frustumCulled=!0}),Y(1),requestAnimationFrame(E0)}};try{if(Ht.traverse(function(Q){Q.visible||(M.push(Q),Q.visible=!0),Q.frustumCulled&&(E.push(Q),Q.frustumCulled=!1)}),h=new xi(32,32,{type:Di}),Y(.3),ke.compileAsync&&ke.extensions.has("KHR_parallel_shader_compile")&&!n.has("vwalt")){ke.setRenderTarget(h);let Q=ke.compileAsync(Ht,Et);ke.setRenderTarget(null);let j=function(){clearInterval(ve),J()},ve=setInterval(function(){let ue=ke.info.programs||[],ge=0;ue.forEach(function(Ie){(!Ie.isReady||Ie.isReady())&&ge++}),Y(.3+.65*(ue.length?ge/ue.length:1)),ge>=ue.length&&j()},120);Q.then(j,j),setTimeout(j,4e4)}else J()}catch(Q){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",Q),J()}})()})();})();
