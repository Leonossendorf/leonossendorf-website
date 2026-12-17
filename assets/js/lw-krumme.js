/* Lichtwerk by Leon Oßendorf, persönliche Fassung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
var s1=0,v0=1,a1=2;var x0=1,mf=2,ha=3,Ys=0,lr=1,Gi=2,$s=0,Ho=1,Ls=2,_0=3,y0=4,gf=5,lo=100,o1=101,l1=102,c1=103,u1=104,h1=200,vf=201,f1=202,d1=203,zh=204,zl=205,p1=206,m1=207,g1=208,v1=209,x1=210,_1=211,y1=212,M1=213,b1=214,xf=0,_f=1,yf=2,Vo=3,Mf=4,bf=5,Sf=6,Ef=7,M0=0,S1=1,E1=2,Fa=0,wf=1,Tf=2,Af=3,Rf=4,w1=5,Cf=6,Jl=7;var b0=300,el=301,tl=302,Pf=303,If=304,gu=306,kl=1e3,oa=1001,Ol=1002,Nr=1003,T1=1004;var vu=1005;var Ts=1006,Lf=1007;var xo=1008;var fa=1009,S0=1010,E0=1011,Ql=1012,Df=1013,_o=1014,Ds=1015,zr=1016,Uf=1017,Ff=1018,nl=1020,w0=35902,T0=1021,A0=1022,ds=1023,R0=1024,C0=1025,Oo=1026,Go=1027,P0=1028,Nf=1029,I0=1030,Bf=1031;var zf=1033,xu=33776,_u=33777,yu=33778,Mu=33779,kf=35840,Of=35841,Hf=35842,Vf=35843,Gf=36196,Wf=37492,qf=37496,Xf=37808,Zf=37809,Yf=37810,Kf=37811,$f=37812,Jf=37813,Qf=37814,jf=37815,ed=37816,td=37817,nd=37818,id=37819,rd=37820,sd=37821,bu=36492,ad=36494,od=36495,L0=36283,ld=36284,cd=36285,ud=36286;var Vc=2300,kh=2301,Bh=2302,r0=2400,s0=2401,a0=2402;var A1=3200,R1=3201;var D0=0,C1=1,Na="",qi="srgb",Wo="srgb-linear",Gc="linear",pi="srgb";var ko=7680;var o0=519,P1=512,I1=513,L1=514,U0=515,D1=516,U1=517,F1=518,N1=519,l0=35044,Us=35048;var F0="300 es",la=2e3,Wc=2001,Da=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ur=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pp=Math.PI/180,Oh=180/Math.PI;function jl(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ur[i&255]+Ur[i>>8&255]+Ur[i>>16&255]+Ur[i>>24&255]+"-"+Ur[e&255]+Ur[e>>8&255]+"-"+Ur[e>>16&15|64]+Ur[e>>24&255]+"-"+Ur[t&63|128]+Ur[t>>8&255]+"-"+Ur[t>>16&255]+Ur[t>>24&255]+Ur[n&255]+Ur[n>>8&255]+Ur[n>>16&255]+Ur[n>>24&255]).toLowerCase()}function jn(i,e,t){return Math.max(e,Math.min(t,i))}function l_(i,e){return(i%e+e)%e}function Ip(i,e,t){return(1-t)*i+t*e}function Dc(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=jn(this.x,e.x,t.x),this.y=jn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=jn(this.x,e,t),this.y=jn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class i{constructor(e,t,n,r,s,a,o,u,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,u,c)}set(e,t,n,r,s,a,o,u,c){let p=this.elements;return p[0]=e,p[1]=r,p[2]=o,p[3]=t,p[4]=s,p[5]=u,p[6]=n,p[7]=a,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],u=n[6],c=n[1],p=n[4],g=n[7],_=n[2],x=n[5],v=n[8],R=r[0],E=r[3],y=r[6],W=r[1],F=r[4],I=r[7],j=r[2],q=r[5],Q=r[8];return s[0]=a*R+o*W+u*j,s[3]=a*E+o*F+u*q,s[6]=a*y+o*I+u*Q,s[1]=c*R+p*W+g*j,s[4]=c*E+p*F+g*q,s[7]=c*y+p*I+g*Q,s[2]=_*R+x*W+v*j,s[5]=_*E+x*F+v*q,s[8]=_*y+x*I+v*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],c=e[7],p=e[8];return t*a*p-t*o*c-n*s*p+n*o*u+r*s*c-r*a*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],c=e[7],p=e[8],g=p*a-o*c,_=o*u-p*s,x=c*s-a*u,v=t*g+n*_+r*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/v;return e[0]=g*R,e[1]=(r*c-p*n)*R,e[2]=(o*n-r*a)*R,e[3]=_*R,e[4]=(p*t-r*u)*R,e[5]=(r*s-o*t)*R,e[6]=x*R,e[7]=(n*u-c*t)*R,e[8]=(a*t-n*s)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let u=Math.cos(s),c=Math.sin(s);return this.set(n*u,n*c,-n*(u*a+c*o)+a+e,-r*c,r*u,-r*(-c*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Lp.makeScale(e,t)),this}rotate(e){return this.premultiply(Lp.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lp=new zn;function N0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function B1(){let i=Hl("canvas");return i.style.display="block",i}var Tg={};function il(i){i in Tg||(Tg[i]=!0,console.warn(i))}function z1(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function k1(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function O1(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ag=new zn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rg=new zn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c_(){let i={enabled:!0,workingColorSpace:Wo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===pi&&(r.r=La(r.r),r.g=La(r.g),r.b=La(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pi&&(r.r=Nl(r.r),r.g=Nl(r.g),r.b=Nl(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Na?Gc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wo]:{primaries:e,whitePoint:n,transfer:Gc,toXYZ:Ag,fromXYZ:Rg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qi},outputColorSpaceConfig:{drawingBufferColorSpace:qi}},[qi]:{primaries:e,whitePoint:n,transfer:pi,toXYZ:Ag,fromXYZ:Rg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qi}}}),i}var ri=c_();function La(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sl,Hh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Sl===void 0&&(Sl=Hl("canvas")),Sl.width=e.width,Sl.height=e.height;let n=Sl.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Sl}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=La(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(La(t[n]/255)*255):t[n]=La(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},u_=0,qc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=jl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Dp(r[a].image)):s.push(Dp(r[a]))}else s=Dp(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Dp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var h_=0,pr=class i extends Da{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oa,r=oa,s=Ts,a=xo,o=ds,u=fa,c=i.DEFAULT_ANISOTROPY,p=Na){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=jl(),this.name="",this.source=new qc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=u,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==b0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kl:e.x=e.x-Math.floor(e.x);break;case oa:e.x=e.x<0?0:1;break;case Ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kl:e.y=e.y-Math.floor(e.y);break;case oa:e.y=e.y<0?0:1;break;case Ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pr.DEFAULT_IMAGE=null;pr.DEFAULT_MAPPING=b0;pr.DEFAULT_ANISOTROPY=1;var ni=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,u=e.elements,c=u[0],p=u[4],g=u[8],_=u[1],x=u[5],v=u[9],R=u[2],E=u[6],y=u[10];if(Math.abs(p-_)<.01&&Math.abs(g-R)<.01&&Math.abs(v-E)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+R)<.1&&Math.abs(v+E)<.1&&Math.abs(c+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let F=(c+1)/2,I=(x+1)/2,j=(y+1)/2,q=(p+_)/4,Q=(g+R)/4,ee=(v+E)/4;return F>I&&F>j?F<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(F),r=q/n,s=Q/n):I>j?I<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(I),n=q/r,s=ee/r):j<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(j),n=Q/s,r=ee/s),this.set(n,r,s,t),this}let W=Math.sqrt((E-v)*(E-v)+(g-R)*(g-R)+(_-p)*(_-p));return Math.abs(W)<.001&&(W=1),this.x=(E-v)/W,this.y=(g-R)/W,this.z=(_-p)/W,this.w=Math.acos((c+x+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=jn(this.x,e.x,t.x),this.y=jn(this.y,e.y,t.y),this.z=jn(this.z,e.z,t.z),this.w=jn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=jn(this.x,e,t),this.y=jn(this.y,e,t),this.z=jn(this.z,e,t),this.w=jn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vh=class extends Da{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ni(0,0,e,t),this.scissorTest=!1,this.viewport=new ni(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ts,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new pr(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new qc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},or=class extends Vh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xc=class extends pr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Nr,this.minFilter=Nr,this.wrapR=oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gh=class extends pr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Nr,this.minFilter=Nr,this.wrapR=oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let u=n[r+0],c=n[r+1],p=n[r+2],g=n[r+3],_=s[a+0],x=s[a+1],v=s[a+2],R=s[a+3];if(o===0){e[t+0]=u,e[t+1]=c,e[t+2]=p,e[t+3]=g;return}if(o===1){e[t+0]=_,e[t+1]=x,e[t+2]=v,e[t+3]=R;return}if(g!==R||u!==_||c!==x||p!==v){let E=1-o,y=u*_+c*x+p*v+g*R,W=y>=0?1:-1,F=1-y*y;if(F>Number.EPSILON){let j=Math.sqrt(F),q=Math.atan2(j,y*W);E=Math.sin(E*q)/j,o=Math.sin(o*q)/j}let I=o*W;if(u=u*E+_*I,c=c*E+x*I,p=p*E+v*I,g=g*E+R*I,E===1-o){let j=1/Math.sqrt(u*u+c*c+p*p+g*g);u*=j,c*=j,p*=j,g*=j}}e[t]=u,e[t+1]=c,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],u=n[r+1],c=n[r+2],p=n[r+3],g=s[a],_=s[a+1],x=s[a+2],v=s[a+3];return e[t]=o*v+p*g+u*x-c*_,e[t+1]=u*v+p*_+c*g-o*x,e[t+2]=c*v+p*x+o*_-u*g,e[t+3]=p*v-o*g-u*_-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,u=Math.sin,c=o(n/2),p=o(r/2),g=o(s/2),_=u(n/2),x=u(r/2),v=u(s/2);switch(a){case"XYZ":this._x=_*p*g+c*x*v,this._y=c*x*g-_*p*v,this._z=c*p*v+_*x*g,this._w=c*p*g-_*x*v;break;case"YXZ":this._x=_*p*g+c*x*v,this._y=c*x*g-_*p*v,this._z=c*p*v-_*x*g,this._w=c*p*g+_*x*v;break;case"ZXY":this._x=_*p*g-c*x*v,this._y=c*x*g+_*p*v,this._z=c*p*v+_*x*g,this._w=c*p*g-_*x*v;break;case"ZYX":this._x=_*p*g-c*x*v,this._y=c*x*g+_*p*v,this._z=c*p*v-_*x*g,this._w=c*p*g+_*x*v;break;case"YZX":this._x=_*p*g+c*x*v,this._y=c*x*g+_*p*v,this._z=c*p*v-_*x*g,this._w=c*p*g-_*x*v;break;case"XZY":this._x=_*p*g-c*x*v,this._y=c*x*g-_*p*v,this._z=c*p*v+_*x*g,this._w=c*p*g+_*x*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],u=t[9],c=t[2],p=t[6],g=t[10],_=n+o+g;if(_>0){let x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(p-u)*x,this._y=(s-c)*x,this._z=(a-r)*x}else if(n>o&&n>g){let x=2*Math.sqrt(1+n-o-g);this._w=(p-u)/x,this._x=.25*x,this._y=(r+a)/x,this._z=(s+c)/x}else if(o>g){let x=2*Math.sqrt(1+o-n-g);this._w=(s-c)/x,this._x=(r+a)/x,this._y=.25*x,this._z=(u+p)/x}else{let x=2*Math.sqrt(1+g-n-o);this._w=(a-r)/x,this._x=(s+c)/x,this._y=(u+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,u=t._y,c=t._z,p=t._w;return this._x=n*p+a*o+r*c-s*u,this._y=r*p+a*u+s*o-n*c,this._z=s*p+a*c+n*u-r*o,this._w=a*p-n*o-r*u-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let u=1-o*o;if(u<=Number.EPSILON){let x=1-t;return this._w=x*a+t*this._w,this._x=x*n+t*this._x,this._y=x*r+t*this._y,this._z=x*s+t*this._z,this.normalize(),this}let c=Math.sqrt(u),p=Math.atan2(c,o),g=Math.sin((1-t)*p)/c,_=Math.sin(t*p)/c;return this._w=a*g+this._w*_,this._x=n*g+this._x*_,this._y=r*g+this._y*_,this._z=s*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,u=e.w,c=2*(a*r-o*n),p=2*(o*t-s*r),g=2*(s*n-a*t);return this.x=t+u*c+a*g-o*p,this.y=n+u*p+o*c-s*g,this.z=r+u*g+s*p-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=jn(this.x,e.x,t.x),this.y=jn(this.y,e.y,t.y),this.z=jn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=jn(this.x,e,t),this.y=jn(this.y,e,t),this.z=jn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,u=t.z;return this.x=r*u-s*o,this.y=s*a-n*u,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Up.copy(this).projectOnVector(e),this.sub(Up)}reflect(e){return this.sub(Up.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Up=new X,Cg=new Vi,co=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qs):qs.fromBufferAttribute(s,a),qs.applyMatrix4(e.matrixWorld),this.expandByPoint(qs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fh.copy(n.boundingBox)),fh.applyMatrix4(e.matrixWorld),this.union(fh)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qs),qs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Uc),dh.subVectors(this.max,Uc),El.subVectors(e.a,Uc),wl.subVectors(e.b,Uc),Tl.subVectors(e.c,Uc),to.subVectors(wl,El),no.subVectors(Tl,wl),Fo.subVectors(El,Tl);let t=[0,-to.z,to.y,0,-no.z,no.y,0,-Fo.z,Fo.y,to.z,0,-to.x,no.z,0,-no.x,Fo.z,0,-Fo.x,-to.y,to.x,0,-no.y,no.x,0,-Fo.y,Fo.x,0];return!Fp(t,El,wl,Tl,dh)||(t=[1,0,0,0,1,0,0,0,1],!Fp(t,El,wl,Tl,dh))?!1:(ph.crossVectors(to,no),t=[ph.x,ph.y,ph.z],Fp(t,El,wl,Tl,dh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Aa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Aa=[new X,new X,new X,new X,new X,new X,new X,new X],qs=new X,fh=new co,El=new X,wl=new X,Tl=new X,to=new X,no=new X,Fo=new X,Uc=new X,dh=new X,ph=new X,No=new X;function Fp(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){No.fromArray(i,s);let o=r.x*Math.abs(No.x)+r.y*Math.abs(No.y)+r.z*Math.abs(No.z),u=e.dot(No),c=t.dot(No),p=n.dot(No);if(Math.max(-Math.max(u,c,p),Math.min(u,c,p))>o)return!1}return!0}var f_=new co,Fc=new X,Np=new X,uo=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):f_.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fc.subVectors(e,this.center);let t=Fc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Fc,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Np.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fc.copy(e.center).add(Np)),this.expandByPoint(Fc.copy(e.center).sub(Np))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ra=new X,Bp=new X,mh=new X,io=new X,zp=new X,gh=new X,kp=new X,qo=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ra)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ra.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ra.copy(this.origin).addScaledVector(this.direction,t),Ra.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Bp.copy(e).add(t).multiplyScalar(.5),mh.copy(t).sub(e).normalize(),io.copy(this.origin).sub(Bp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(mh),o=io.dot(this.direction),u=-io.dot(mh),c=io.lengthSq(),p=Math.abs(1-a*a),g,_,x,v;if(p>0)if(g=a*u-o,_=a*o-u,v=s*p,g>=0)if(_>=-v)if(_<=v){let R=1/p;g*=R,_*=R,x=g*(g+a*_+2*o)+_*(a*g+_+2*u)+c}else _=s,g=Math.max(0,-(a*_+o)),x=-g*g+_*(_+2*u)+c;else _=-s,g=Math.max(0,-(a*_+o)),x=-g*g+_*(_+2*u)+c;else _<=-v?(g=Math.max(0,-(-a*s+o)),_=g>0?-s:Math.min(Math.max(-s,-u),s),x=-g*g+_*(_+2*u)+c):_<=v?(g=0,_=Math.min(Math.max(-s,-u),s),x=_*(_+2*u)+c):(g=Math.max(0,-(a*s+o)),_=g>0?s:Math.min(Math.max(-s,-u),s),x=-g*g+_*(_+2*u)+c);else _=a>0?-s:s,g=Math.max(0,-(a*_+o)),x=-g*g+_*(_+2*u)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(Bp).addScaledVector(mh,_),x}intersectSphere(e,t){Ra.subVectors(e.center,this.origin);let n=Ra.dot(this.direction),r=Ra.dot(Ra)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,u,c=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return c>=0?(n=(e.min.x-_.x)*c,r=(e.max.x-_.x)*c):(n=(e.max.x-_.x)*c,r=(e.min.x-_.x)*c),p>=0?(s=(e.min.y-_.y)*p,a=(e.max.y-_.y)*p):(s=(e.max.y-_.y)*p,a=(e.min.y-_.y)*p),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),g>=0?(o=(e.min.z-_.z)*g,u=(e.max.z-_.z)*g):(o=(e.max.z-_.z)*g,u=(e.min.z-_.z)*g),n>u||o>r)||((o>n||n!==n)&&(n=o),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ra)!==null}intersectTriangle(e,t,n,r,s){zp.subVectors(t,e),gh.subVectors(n,e),kp.crossVectors(zp,gh);let a=this.direction.dot(kp),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;io.subVectors(this.origin,e);let u=o*this.direction.dot(gh.crossVectors(io,gh));if(u<0)return null;let c=o*this.direction.dot(zp.cross(io));if(c<0||u+c>a)return null;let p=-o*io.dot(kp);return p<0?null:this.at(p/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class i{constructor(e,t,n,r,s,a,o,u,c,p,g,_,x,v,R,E){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,u,c,p,g,_,x,v,R,E)}set(e,t,n,r,s,a,o,u,c,p,g,_,x,v,R,E){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=s,y[5]=a,y[9]=o,y[13]=u,y[2]=c,y[6]=p,y[10]=g,y[14]=_,y[3]=x,y[7]=v,y[11]=R,y[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Al.setFromMatrixColumn(e,0).length(),s=1/Al.setFromMatrixColumn(e,1).length(),a=1/Al.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(r),c=Math.sin(r),p=Math.cos(s),g=Math.sin(s);if(e.order==="XYZ"){let _=a*p,x=a*g,v=o*p,R=o*g;t[0]=u*p,t[4]=-u*g,t[8]=c,t[1]=x+v*c,t[5]=_-R*c,t[9]=-o*u,t[2]=R-_*c,t[6]=v+x*c,t[10]=a*u}else if(e.order==="YXZ"){let _=u*p,x=u*g,v=c*p,R=c*g;t[0]=_+R*o,t[4]=v*o-x,t[8]=a*c,t[1]=a*g,t[5]=a*p,t[9]=-o,t[2]=x*o-v,t[6]=R+_*o,t[10]=a*u}else if(e.order==="ZXY"){let _=u*p,x=u*g,v=c*p,R=c*g;t[0]=_-R*o,t[4]=-a*g,t[8]=v+x*o,t[1]=x+v*o,t[5]=a*p,t[9]=R-_*o,t[2]=-a*c,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){let _=a*p,x=a*g,v=o*p,R=o*g;t[0]=u*p,t[4]=v*c-x,t[8]=_*c+R,t[1]=u*g,t[5]=R*c+_,t[9]=x*c-v,t[2]=-c,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){let _=a*u,x=a*c,v=o*u,R=o*c;t[0]=u*p,t[4]=R-_*g,t[8]=v*g+x,t[1]=g,t[5]=a*p,t[9]=-o*p,t[2]=-c*p,t[6]=x*g+v,t[10]=_-R*g}else if(e.order==="XZY"){let _=a*u,x=a*c,v=o*u,R=o*c;t[0]=u*p,t[4]=-g,t[8]=c*p,t[1]=_*g+R,t[5]=a*p,t[9]=x*g-v,t[2]=v*g-x,t[6]=o*p,t[10]=R*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d_,e,p_)}lookAt(e,t,n){let r=this.elements;return Es.subVectors(e,t),Es.lengthSq()===0&&(Es.z=1),Es.normalize(),ro.crossVectors(n,Es),ro.lengthSq()===0&&(Math.abs(n.z)===1?Es.x+=1e-4:Es.z+=1e-4,Es.normalize(),ro.crossVectors(n,Es)),ro.normalize(),vh.crossVectors(Es,ro),r[0]=ro.x,r[4]=vh.x,r[8]=Es.x,r[1]=ro.y,r[5]=vh.y,r[9]=Es.y,r[2]=ro.z,r[6]=vh.z,r[10]=Es.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],u=n[8],c=n[12],p=n[1],g=n[5],_=n[9],x=n[13],v=n[2],R=n[6],E=n[10],y=n[14],W=n[3],F=n[7],I=n[11],j=n[15],q=r[0],Q=r[4],ee=r[8],D=r[12],P=r[1],J=r[5],G=r[9],me=r[13],be=r[2],ke=r[6],_e=r[10],je=r[14],fe=r[3],wt=r[7],dt=r[11],Ct=r[15];return s[0]=a*q+o*P+u*be+c*fe,s[4]=a*Q+o*J+u*ke+c*wt,s[8]=a*ee+o*G+u*_e+c*dt,s[12]=a*D+o*me+u*je+c*Ct,s[1]=p*q+g*P+_*be+x*fe,s[5]=p*Q+g*J+_*ke+x*wt,s[9]=p*ee+g*G+_*_e+x*dt,s[13]=p*D+g*me+_*je+x*Ct,s[2]=v*q+R*P+E*be+y*fe,s[6]=v*Q+R*J+E*ke+y*wt,s[10]=v*ee+R*G+E*_e+y*dt,s[14]=v*D+R*me+E*je+y*Ct,s[3]=W*q+F*P+I*be+j*fe,s[7]=W*Q+F*J+I*ke+j*wt,s[11]=W*ee+F*G+I*_e+j*dt,s[15]=W*D+F*me+I*je+j*Ct,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],u=e[9],c=e[13],p=e[2],g=e[6],_=e[10],x=e[14],v=e[3],R=e[7],E=e[11],y=e[15];return v*(+s*u*g-r*c*g-s*o*_+n*c*_+r*o*x-n*u*x)+R*(+t*u*x-t*c*_+s*a*_-r*a*x+r*c*p-s*u*p)+E*(+t*c*g-t*o*x-s*a*g+n*a*x+s*o*p-n*c*p)+y*(-r*o*p-t*u*g+t*o*_+r*a*g-n*a*_+n*u*p)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],c=e[7],p=e[8],g=e[9],_=e[10],x=e[11],v=e[12],R=e[13],E=e[14],y=e[15],W=g*E*c-R*_*c+R*u*x-o*E*x-g*u*y+o*_*y,F=v*_*c-p*E*c-v*u*x+a*E*x+p*u*y-a*_*y,I=p*R*c-v*g*c+v*o*x-a*R*x-p*o*y+a*g*y,j=v*g*u-p*R*u-v*o*_+a*R*_+p*o*E-a*g*E,q=t*W+n*F+r*I+s*j;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/q;return e[0]=W*Q,e[1]=(R*_*s-g*E*s-R*r*x+n*E*x+g*r*y-n*_*y)*Q,e[2]=(o*E*s-R*u*s+R*r*c-n*E*c-o*r*y+n*u*y)*Q,e[3]=(g*u*s-o*_*s-g*r*c+n*_*c+o*r*x-n*u*x)*Q,e[4]=F*Q,e[5]=(p*E*s-v*_*s+v*r*x-t*E*x-p*r*y+t*_*y)*Q,e[6]=(v*u*s-a*E*s-v*r*c+t*E*c+a*r*y-t*u*y)*Q,e[7]=(a*_*s-p*u*s+p*r*c-t*_*c-a*r*x+t*u*x)*Q,e[8]=I*Q,e[9]=(v*g*s-p*R*s-v*n*x+t*R*x+p*n*y-t*g*y)*Q,e[10]=(a*R*s-v*o*s+v*n*c-t*R*c-a*n*y+t*o*y)*Q,e[11]=(p*o*s-a*g*s-p*n*c+t*g*c+a*n*x-t*o*x)*Q,e[12]=j*Q,e[13]=(p*R*r-v*g*r+v*n*_-t*R*_-p*n*E+t*g*E)*Q,e[14]=(v*o*r-a*R*r-v*n*u+t*R*u+a*n*E-t*o*E)*Q,e[15]=(a*g*r-p*o*r+p*n*u-t*g*u-a*n*_+t*o*_)*Q,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,u=e.z,c=s*a,p=s*o;return this.set(c*a+n,c*o-r*u,c*u+r*o,0,c*o+r*u,p*o+n,p*u-r*a,0,c*u-r*o,p*u+r*a,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,u=t._w,c=s+s,p=a+a,g=o+o,_=s*c,x=s*p,v=s*g,R=a*p,E=a*g,y=o*g,W=u*c,F=u*p,I=u*g,j=n.x,q=n.y,Q=n.z;return r[0]=(1-(R+y))*j,r[1]=(x+I)*j,r[2]=(v-F)*j,r[3]=0,r[4]=(x-I)*q,r[5]=(1-(_+y))*q,r[6]=(E+W)*q,r[7]=0,r[8]=(v+F)*Q,r[9]=(E-W)*Q,r[10]=(1-(_+R))*Q,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Al.set(r[0],r[1],r[2]).length(),a=Al.set(r[4],r[5],r[6]).length(),o=Al.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Xs.copy(this);let c=1/s,p=1/a,g=1/o;return Xs.elements[0]*=c,Xs.elements[1]*=c,Xs.elements[2]*=c,Xs.elements[4]*=p,Xs.elements[5]*=p,Xs.elements[6]*=p,Xs.elements[8]*=g,Xs.elements[9]*=g,Xs.elements[10]*=g,t.setFromRotationMatrix(Xs),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=la){let u=this.elements,c=2*s/(t-e),p=2*s/(n-r),g=(t+e)/(t-e),_=(n+r)/(n-r),x,v;if(o===la)x=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Wc)x=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=g,u[12]=0,u[1]=0,u[5]=p,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=la){let u=this.elements,c=1/(t-e),p=1/(n-r),g=1/(a-s),_=(t+e)*c,x=(n+r)*p,v,R;if(o===la)v=(a+s)*g,R=-2*g;else if(o===Wc)v=s*g,R=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=2*c,u[4]=0,u[8]=0,u[12]=-_,u[1]=0,u[5]=2*p,u[9]=0,u[13]=-x,u[2]=0,u[6]=0,u[10]=R,u[14]=-v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Al=new X,Xs=new vi,d_=new X(0,0,0),p_=new X(1,1,1),ro=new X,vh=new X,Es=new X,Pg=new vi,Ig=new Vi,es=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],u=r[1],c=r[5],p=r[9],g=r[2],_=r[6],x=r[10];switch(t){case"XYZ":this._y=Math.asin(jn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(_,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(jn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-jn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-jn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-p,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ig.setFromEuler(this),this.setFromQuaternion(Ig,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";var Vl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},m_=0,Lg=new X,Rl=new Vi,Ca=new vi,xh=new X,Nc=new X,g_=new X,v_=new Vi,Dg=new X(1,0,0),Ug=new X(0,1,0),Fg=new X(0,0,1),Ng={type:"added"},x_={type:"removed"},Cl={type:"childadded",child:null},Op={type:"childremoved",child:null},wr=class i extends Da{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=jl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new es,n=new Vi,r=new X(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vi},normalMatrix:{value:new zn}}),this.matrix=new vi,this.matrixWorld=new vi,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rl.setFromAxisAngle(e,t),this.quaternion.multiply(Rl),this}rotateOnWorldAxis(e,t){return Rl.setFromAxisAngle(e,t),this.quaternion.premultiply(Rl),this}rotateX(e){return this.rotateOnAxis(Dg,e)}rotateY(e){return this.rotateOnAxis(Ug,e)}rotateZ(e){return this.rotateOnAxis(Fg,e)}translateOnAxis(e,t){return Lg.copy(e).applyQuaternion(this.quaternion),this.position.add(Lg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dg,e)}translateY(e){return this.translateOnAxis(Ug,e)}translateZ(e){return this.translateOnAxis(Fg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xh.copy(e):xh.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Nc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(Nc,xh,this.up):Ca.lookAt(xh,Nc,this.up),this.quaternion.setFromRotationMatrix(Ca),r&&(Ca.extractRotation(r.matrixWorld),Rl.setFromRotationMatrix(Ca),this.quaternion.premultiply(Rl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ng),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x_),Op.child=e,this.dispatchEvent(Op),Op.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ca.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ca),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ng),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nc,e,g_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nc,v_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let c=0,p=u.length;c<p;c++){let g=u[c];s(e.shapes,g)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,c=this.material.length;u<c;u++)o.push(s(e.materials,this.material[u]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];r.animations.push(s(e.animations,u))}}if(t){let o=a(e.geometries),u=a(e.materials),c=a(e.textures),p=a(e.images),g=a(e.shapes),_=a(e.skeletons),x=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),_.length>0&&(n.skeletons=_),x.length>0&&(n.animations=x),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let u=[];for(let c in o){let p=o[c];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};wr.DEFAULT_UP=new X(0,1,0);wr.DEFAULT_MATRIX_AUTO_UPDATE=!0;wr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zs=new X,Pa=new X,Hp=new X,Ia=new X,Pl=new X,Il=new X,Bg=new X,Vp=new X,Gp=new X,Wp=new X,qp=new ni,Xp=new ni,Zp=new ni,oo=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Zs.subVectors(e,t),r.cross(Zs);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Zs.subVectors(r,t),Pa.subVectors(n,t),Hp.subVectors(e,t);let a=Zs.dot(Zs),o=Zs.dot(Pa),u=Zs.dot(Hp),c=Pa.dot(Pa),p=Pa.dot(Hp),g=a*c-o*o;if(g===0)return s.set(0,0,0),null;let _=1/g,x=(c*u-o*p)*_,v=(a*p-o*u)*_;return s.set(1-x-v,v,x)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ia)===null?!1:Ia.x>=0&&Ia.y>=0&&Ia.x+Ia.y<=1}static getInterpolation(e,t,n,r,s,a,o,u){return this.getBarycoord(e,t,n,r,Ia)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Ia.x),u.addScaledVector(a,Ia.y),u.addScaledVector(o,Ia.z),u)}static getInterpolatedAttribute(e,t,n,r,s,a){return qp.setScalar(0),Xp.setScalar(0),Zp.setScalar(0),qp.fromBufferAttribute(e,t),Xp.fromBufferAttribute(e,n),Zp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(qp,s.x),a.addScaledVector(Xp,s.y),a.addScaledVector(Zp,s.z),a}static isFrontFacing(e,t,n,r){return Zs.subVectors(n,t),Pa.subVectors(e,t),Zs.cross(Pa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zs.subVectors(this.c,this.b),Pa.subVectors(this.a,this.b),Zs.cross(Pa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Pl.subVectors(r,n),Il.subVectors(s,n),Vp.subVectors(e,n);let u=Pl.dot(Vp),c=Il.dot(Vp);if(u<=0&&c<=0)return t.copy(n);Gp.subVectors(e,r);let p=Pl.dot(Gp),g=Il.dot(Gp);if(p>=0&&g<=p)return t.copy(r);let _=u*g-p*c;if(_<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(Pl,a);Wp.subVectors(e,s);let x=Pl.dot(Wp),v=Il.dot(Wp);if(v>=0&&x<=v)return t.copy(s);let R=x*c-u*v;if(R<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Il,o);let E=p*v-x*g;if(E<=0&&g-p>=0&&x-v>=0)return Bg.subVectors(s,r),o=(g-p)/(g-p+(x-v)),t.copy(r).addScaledVector(Bg,o);let y=1/(E+R+_);return a=R*y,o=_*y,t.copy(n).addScaledVector(Pl,a).addScaledVector(Il,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},H1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},so={h:0,s:0,l:0},_h={h:0,s:0,l:0};function Yp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var un=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ri.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ri.workingColorSpace){return this.r=e,this.g=t,this.b=n,ri.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ri.workingColorSpace){if(e=l_(e,1),t=jn(t,0,1),n=jn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Yp(a,s,e+1/3),this.g=Yp(a,s,e),this.b=Yp(a,s,e-1/3)}return ri.toWorkingColorSpace(this,r),this}setStyle(e,t=qi){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qi){let n=H1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}copyLinearToSRGB(e){return this.r=Nl(e.r),this.g=Nl(e.g),this.b=Nl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qi){return ri.fromWorkingColorSpace(Fr.copy(this),e),Math.round(jn(Fr.r*255,0,255))*65536+Math.round(jn(Fr.g*255,0,255))*256+Math.round(jn(Fr.b*255,0,255))}getHexString(e=qi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ri.workingColorSpace){ri.fromWorkingColorSpace(Fr.copy(this),t);let n=Fr.r,r=Fr.g,s=Fr.b,a=Math.max(n,r,s),o=Math.min(n,r,s),u,c,p=(o+a)/2;if(o===a)u=0,c=0;else{let g=a-o;switch(c=p<=.5?g/(a+o):g/(2-a-o),a){case n:u=(r-s)/g+(r<s?6:0);break;case r:u=(s-n)/g+2;break;case s:u=(n-r)/g+4;break}u/=6}return e.h=u,e.s=c,e.l=p,e}getRGB(e,t=ri.workingColorSpace){return ri.fromWorkingColorSpace(Fr.copy(this),t),e.r=Fr.r,e.g=Fr.g,e.b=Fr.b,e}getStyle(e=qi){ri.fromWorkingColorSpace(Fr.copy(this),e);let t=Fr.r,n=Fr.g,r=Fr.b;return e!==qi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(so),this.setHSL(so.h+e,so.s+t,so.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(so),e.getHSL(_h);let n=Ip(so.h,_h.h,t),r=Ip(so.s,_h.s,t),s=Ip(so.l,_h.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fr=new un;un.NAMES=H1;var __=0,ca=class extends Da{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=jl(),this.name="",this.type="Material",this.blending=Ho,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=zl,this.blendEquation=lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new un(0,0,0),this.blendAlpha=0,this.depthFunc=Vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=o0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ho&&(n.blending=this.blending),this.side!==Ys&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zh&&(n.blendSrc=this.blendSrc),this.blendDst!==zl&&(n.blendDst=this.blendDst),this.blendEquation!==lo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==o0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ko&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ko&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ko&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let u=s[o];delete u.metadata,a.push(u)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Br=class extends ca{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new un(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=M0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ar=new X,yh=new lt,nn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=l0,this.updateRanges=[],this.gpuType=Ds,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yh.fromBufferAttribute(this,t),yh.applyMatrix3(e),this.setXY(t,yh.x,yh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix3(e),this.setXYZ(t,ar.x,ar.y,ar.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix4(e),this.setXYZ(t,ar.x,ar.y,ar.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyNormalMatrix(e),this.setXYZ(t,ar.x,ar.y,ar.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.transformDirection(e),this.setXYZ(t,ar.x,ar.y,ar.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dc(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=fs(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dc(t,this.array)),t}setX(e,t){return this.normalized&&(t=fs(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dc(t,this.array)),t}setY(e,t){return this.normalized&&(t=fs(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fs(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dc(t,this.array)),t}setW(e,t){return this.normalized&&(t=fs(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=fs(t,this.array),n=fs(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=fs(t,this.array),n=fs(n,this.array),r=fs(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=fs(t,this.array),n=fs(n,this.array),r=fs(r,this.array),s=fs(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==l0&&(e.usage=this.usage),e}};var Zc=class extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Yc=class extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var si=class extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},y_=0,Ps=new vi,Kp=new wr,Ll=new X,ws=new co,Bc=new co,Er=new X,ai=class i extends Da{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=jl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(N0(e)?Yc:Zc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new zn().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ps.makeRotationFromQuaternion(e),this.applyMatrix4(Ps),this}rotateX(e){return Ps.makeRotationX(e),this.applyMatrix4(Ps),this}rotateY(e){return Ps.makeRotationY(e),this.applyMatrix4(Ps),this}rotateZ(e){return Ps.makeRotationZ(e),this.applyMatrix4(Ps),this}translate(e,t,n){return Ps.makeTranslation(e,t,n),this.applyMatrix4(Ps),this}scale(e,t,n){return Ps.makeScale(e,t,n),this.applyMatrix4(Ps),this}lookAt(e){return Kp.lookAt(e),Kp.updateMatrix(),this.applyMatrix4(Kp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ll).negate(),this.translate(Ll.x,Ll.y,Ll.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new si(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ws.setFromBufferAttribute(s),this.morphTargetsRelative?(Er.addVectors(this.boundingBox.min,ws.min),this.boundingBox.expandByPoint(Er),Er.addVectors(this.boundingBox.max,ws.max),this.boundingBox.expandByPoint(Er)):(this.boundingBox.expandByPoint(ws.min),this.boundingBox.expandByPoint(ws.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(ws.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Bc.setFromBufferAttribute(o),this.morphTargetsRelative?(Er.addVectors(ws.min,Bc.min),ws.expandByPoint(Er),Er.addVectors(ws.max,Bc.max),ws.expandByPoint(Er)):(ws.expandByPoint(Bc.min),ws.expandByPoint(Bc.max))}ws.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Er.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Er));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],u=this.morphTargetsRelative;for(let c=0,p=o.count;c<p;c++)Er.fromBufferAttribute(o,c),u&&(Ll.fromBufferAttribute(e,c),Er.add(Ll)),r=Math.max(r,n.distanceToSquared(Er))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],u=[];for(let ee=0;ee<n.count;ee++)o[ee]=new X,u[ee]=new X;let c=new X,p=new X,g=new X,_=new lt,x=new lt,v=new lt,R=new X,E=new X;function y(ee,D,P){c.fromBufferAttribute(n,ee),p.fromBufferAttribute(n,D),g.fromBufferAttribute(n,P),_.fromBufferAttribute(s,ee),x.fromBufferAttribute(s,D),v.fromBufferAttribute(s,P),p.sub(c),g.sub(c),x.sub(_),v.sub(_);let J=1/(x.x*v.y-v.x*x.y);isFinite(J)&&(R.copy(p).multiplyScalar(v.y).addScaledVector(g,-x.y).multiplyScalar(J),E.copy(g).multiplyScalar(x.x).addScaledVector(p,-v.x).multiplyScalar(J),o[ee].add(R),o[D].add(R),o[P].add(R),u[ee].add(E),u[D].add(E),u[P].add(E))}let W=this.groups;W.length===0&&(W=[{start:0,count:e.count}]);for(let ee=0,D=W.length;ee<D;++ee){let P=W[ee],J=P.start,G=P.count;for(let me=J,be=J+G;me<be;me+=3)y(e.getX(me+0),e.getX(me+1),e.getX(me+2))}let F=new X,I=new X,j=new X,q=new X;function Q(ee){j.fromBufferAttribute(r,ee),q.copy(j);let D=o[ee];F.copy(D),F.sub(j.multiplyScalar(j.dot(D))).normalize(),I.crossVectors(q,D);let J=I.dot(u[ee])<0?-1:1;a.setXYZW(ee,F.x,F.y,F.z,J)}for(let ee=0,D=W.length;ee<D;++ee){let P=W[ee],J=P.start,G=P.count;for(let me=J,be=J+G;me<be;me+=3)Q(e.getX(me+0)),Q(e.getX(me+1)),Q(e.getX(me+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,x=n.count;_<x;_++)n.setXYZ(_,0,0,0);let r=new X,s=new X,a=new X,o=new X,u=new X,c=new X,p=new X,g=new X;if(e)for(let _=0,x=e.count;_<x;_+=3){let v=e.getX(_+0),R=e.getX(_+1),E=e.getX(_+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,R),a.fromBufferAttribute(t,E),p.subVectors(a,s),g.subVectors(r,s),p.cross(g),o.fromBufferAttribute(n,v),u.fromBufferAttribute(n,R),c.fromBufferAttribute(n,E),o.add(p),u.add(p),c.add(p),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(R,u.x,u.y,u.z),n.setXYZ(E,c.x,c.y,c.z)}else for(let _=0,x=t.count;_<x;_+=3)r.fromBufferAttribute(t,_+0),s.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),p.subVectors(a,s),g.subVectors(r,s),p.cross(g),n.setXYZ(_+0,p.x,p.y,p.z),n.setXYZ(_+1,p.x,p.y,p.z),n.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Er.fromBufferAttribute(e,t),Er.normalize(),e.setXYZ(t,Er.x,Er.y,Er.z)}toNonIndexed(){function e(o,u){let c=o.array,p=o.itemSize,g=o.normalized,_=new c.constructor(u.length*p),x=0,v=0;for(let R=0,E=u.length;R<E;R++){o.isInterleavedBufferAttribute?x=u[R]*o.data.stride+o.offset:x=u[R]*p;for(let y=0;y<p;y++)_[v++]=c[x++]}return new nn(_,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let u=r[o],c=e(u,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let u=[],c=s[o];for(let p=0,g=c.length;p<g;p++){let _=c[p],x=e(_,n);u.push(x)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,u=a.length;o<u;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let c in u)u[c]!==void 0&&(e[c]=u[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let c=n[u];e.data.attributes[u]=c.toJSON(e.data)}let r={},s=!1;for(let u in this.morphAttributes){let c=this.morphAttributes[u],p=[];for(let g=0,_=c.length;g<_;g++){let x=c[g];p.push(x.toJSON(e.data))}p.length>0&&(r[u]=p,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let p=r[c];this.setAttribute(c,p.clone(t))}let s=e.morphAttributes;for(let c in s){let p=[],g=s[c];for(let _=0,x=g.length;_<x;_++)p.push(g[_].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,p=a.length;c<p;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zg=new vi,Bo=new qo,Mh=new uo,kg=new X,bh=new X,Sh=new X,Eh=new X,$p=new X,wh=new X,Og=new X,Th=new X,kn=class extends wr{constructor(e=new ai,t=new Br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){wh.set(0,0,0);for(let u=0,c=s.length;u<c;u++){let p=o[u],g=s[u];p!==0&&($p.fromBufferAttribute(g,e),a?wh.addScaledVector($p,p):wh.addScaledVector($p.sub(t),p))}t.add(wh)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mh.copy(n.boundingSphere),Mh.applyMatrix4(s),Bo.copy(e.ray).recast(e.near),!(Mh.containsPoint(Bo.origin)===!1&&(Bo.intersectSphere(Mh,kg)===null||Bo.origin.distanceToSquared(kg)>(e.far-e.near)**2))&&(zg.copy(s).invert(),Bo.copy(e.ray).applyMatrix4(zg),!(n.boundingBox!==null&&Bo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bo)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,u=s.attributes.position,c=s.attributes.uv,p=s.attributes.uv1,g=s.attributes.normal,_=s.groups,x=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,R=_.length;v<R;v++){let E=_[v],y=a[E.materialIndex],W=Math.max(E.start,x.start),F=Math.min(o.count,Math.min(E.start+E.count,x.start+x.count));for(let I=W,j=F;I<j;I+=3){let q=o.getX(I),Q=o.getX(I+1),ee=o.getX(I+2);r=Ah(this,y,e,n,c,p,g,q,Q,ee),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=E.materialIndex,t.push(r))}}else{let v=Math.max(0,x.start),R=Math.min(o.count,x.start+x.count);for(let E=v,y=R;E<y;E+=3){let W=o.getX(E),F=o.getX(E+1),I=o.getX(E+2);r=Ah(this,a,e,n,c,p,g,W,F,I),r&&(r.faceIndex=Math.floor(E/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let v=0,R=_.length;v<R;v++){let E=_[v],y=a[E.materialIndex],W=Math.max(E.start,x.start),F=Math.min(u.count,Math.min(E.start+E.count,x.start+x.count));for(let I=W,j=F;I<j;I+=3){let q=I,Q=I+1,ee=I+2;r=Ah(this,y,e,n,c,p,g,q,Q,ee),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=E.materialIndex,t.push(r))}}else{let v=Math.max(0,x.start),R=Math.min(u.count,x.start+x.count);for(let E=v,y=R;E<y;E+=3){let W=E,F=E+1,I=E+2;r=Ah(this,a,e,n,c,p,g,W,F,I),r&&(r.faceIndex=Math.floor(E/3),t.push(r))}}}};function M_(i,e,t,n,r,s,a,o){let u;if(e.side===lr?u=n.intersectTriangle(a,s,r,!0,o):u=n.intersectTriangle(r,s,a,e.side===Ys,o),u===null)return null;Th.copy(o),Th.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Th);return c<t.near||c>t.far?null:{distance:c,point:Th.clone(),object:i}}function Ah(i,e,t,n,r,s,a,o,u,c){i.getVertexPosition(o,bh),i.getVertexPosition(u,Sh),i.getVertexPosition(c,Eh);let p=M_(i,e,t,n,bh,Sh,Eh,Og);if(p){let g=new X;oo.getBarycoord(Og,bh,Sh,Eh,g),r&&(p.uv=oo.getInterpolatedAttribute(r,o,u,c,g,new lt)),s&&(p.uv1=oo.getInterpolatedAttribute(s,o,u,c,g,new lt)),a&&(p.normal=oo.getInterpolatedAttribute(a,o,u,c,g,new X),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let _={a:o,b:u,c,normal:new X,materialIndex:0};oo.getNormal(bh,Sh,Eh,_.normal),p.face=_,p.barycoord=g}return p}var ua=class i extends ai{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let u=[],c=[],p=[],g=[],_=0,x=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new si(c,3)),this.setAttribute("normal",new si(p,3)),this.setAttribute("uv",new si(g,2));function v(R,E,y,W,F,I,j,q,Q,ee,D){let P=I/Q,J=j/ee,G=I/2,me=j/2,be=q/2,ke=Q+1,_e=ee+1,je=0,fe=0,wt=new X;for(let dt=0;dt<_e;dt++){let Ct=dt*J-me;for(let Zt=0;Zt<ke;Zt++){let Bn=Zt*P-G;wt[R]=Bn*W,wt[E]=Ct*F,wt[y]=be,c.push(wt.x,wt.y,wt.z),wt[R]=0,wt[E]=0,wt[y]=q>0?1:-1,p.push(wt.x,wt.y,wt.z),g.push(Zt/Q),g.push(1-dt/ee),je+=1}}for(let dt=0;dt<ee;dt++)for(let Ct=0;Ct<Q;Ct++){let Zt=_+Ct+ke*dt,Bn=_+Ct+ke*(dt+1),Te=_+(Ct+1)+ke*(dt+1),ot=_+(Ct+1)+ke*dt;u.push(Zt,Bn,ot),u.push(Bn,Te,ot),fe+=6}o.addGroup(x,fe,D),x+=fe,_+=je}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rl(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function kr(i){let e={};for(let t=0;t<i.length;t++){let n=rl(i[t]);for(let r in n)e[r]=n[r]}return e}function b_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function B0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ri.workingColorSpace}var Ba={clone:rl,merge:kr},S_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends ca{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S_,this.fragmentShader=E_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rl(e.uniforms),this.uniformsGroups=b_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Kc=class extends wr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vi,this.projectionMatrix=new vi,this.projectionMatrixInverse=new vi,this.coordinateSystem=la}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ao=new X,Hg=new lt,Vg=new lt,Rr=class extends Kc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oh*2*Math.atan(Math.tan(Pp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ao.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ao.x,ao.y).multiplyScalar(-e/ao.z),ao.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ao.x,ao.y).multiplyScalar(-e/ao.z)}getViewSize(e,t){return this.getViewBounds(e,Hg,Vg),t.subVectors(Vg,Hg)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pp*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*n/c,r*=a.width/u,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dl=-90,Ul=1,Wh=class extends wr{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Rr(Dl,Ul,e,t);r.layers=this.layers,this.add(r);let s=new Rr(Dl,Ul,e,t);s.layers=this.layers,this.add(s);let a=new Rr(Dl,Ul,e,t);a.layers=this.layers,this.add(a);let o=new Rr(Dl,Ul,e,t);o.layers=this.layers,this.add(o);let u=new Rr(Dl,Ul,e,t);u.layers=this.layers,this.add(u);let c=new Rr(Dl,Ul,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,u]=t;for(let c of t)this.remove(c);if(e===la)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Wc)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,u,c,p]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,u),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=R,e.setRenderTarget(n,5,r),e.render(t,p),e.setRenderTarget(g,_,x),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},$c=class extends pr{constructor(e,t,n,r,s,a,o,u,c,p){e=e!==void 0?e:[],t=t!==void 0?t:el,super(e,t,n,r,s,a,o,u,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qh=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new $c(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ts}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ua(5,5,5),s=new In({name:"CubemapFromEquirect",uniforms:rl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:lr,blending:$s});s.uniforms.tEquirect.value=t;let a=new kn(r,s),o=t.minFilter;return t.minFilter===xo&&(t.minFilter=Ts),new Wh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var Xo=class extends wr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Gl=class extends pr{constructor(e=null,t=1,n=1,r,s,a,o,u,c=Nr,p=Nr,g,_){super(null,a,o,u,c,p,r,s,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jp=new X,w_=new X,T_=new zn,jr=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Jp.subVectors(n,t).cross(w_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Jp),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||T_.getNormalMatrix(e),r=this.coplanarPoint(Jp).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zo=new uo,Rh=new X,Wl=class{constructor(e=new jr,t=new jr,n=new jr,r=new jr,s=new jr,a=new jr){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=la){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],u=r[3],c=r[4],p=r[5],g=r[6],_=r[7],x=r[8],v=r[9],R=r[10],E=r[11],y=r[12],W=r[13],F=r[14],I=r[15];if(n[0].setComponents(u-s,_-c,E-x,I-y).normalize(),n[1].setComponents(u+s,_+c,E+x,I+y).normalize(),n[2].setComponents(u+a,_+p,E+v,I+W).normalize(),n[3].setComponents(u-a,_-p,E-v,I-W).normalize(),n[4].setComponents(u-o,_-g,E-R,I-F).normalize(),t===la)n[5].setComponents(u+o,_+g,E+R,I+F).normalize();else if(t===Wc)n[5].setComponents(o,g,R,F).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zo)}intersectsSprite(e){return zo.center.set(0,0,0),zo.radius=.7071067811865476,zo.applyMatrix4(e.matrixWorld),this.intersectsSphere(zo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Rh.x=r.normal.x>0?e.max.x:e.min.x,Rh.y=r.normal.y>0?e.max.y:e.min.y,Rh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Rh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ql=class extends ca{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new un(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xh=new X,Zh=new X,Gg=new vi,zc=new qo,Ch=new uo,Qp=new X,Wg=new X,Yh=class extends wr{constructor(e=new ai,t=new ql){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Xh.fromBufferAttribute(t,r-1),Zh.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Xh.distanceTo(Zh);e.setAttribute("lineDistance",new si(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ch.copy(n.boundingSphere),Ch.applyMatrix4(r),Ch.radius+=s,e.ray.intersectsSphere(Ch)===!1)return;Gg.copy(r).invert(),zc.copy(e.ray).applyMatrix4(Gg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=this.isLineSegments?2:1,p=n.index,_=n.attributes.position;if(p!==null){let x=Math.max(0,a.start),v=Math.min(p.count,a.start+a.count);for(let R=x,E=v-1;R<E;R+=c){let y=p.getX(R),W=p.getX(R+1),F=Ph(this,e,zc,u,y,W);F&&t.push(F)}if(this.isLineLoop){let R=p.getX(v-1),E=p.getX(x),y=Ph(this,e,zc,u,R,E);y&&t.push(y)}}else{let x=Math.max(0,a.start),v=Math.min(_.count,a.start+a.count);for(let R=x,E=v-1;R<E;R+=c){let y=Ph(this,e,zc,u,R,R+1);y&&t.push(y)}if(this.isLineLoop){let R=Ph(this,e,zc,u,v-1,x);R&&t.push(R)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ph(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(Xh.fromBufferAttribute(a,r),Zh.fromBufferAttribute(a,s),t.distanceSqToSegment(Xh,Zh,Qp,Wg)>n)return;Qp.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Qp);if(!(u<e.near||u>e.far))return{distance:u,point:Wg.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var qg=new X,Xg=new X,Ks=class extends Yh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)qg.fromBufferAttribute(t,r),Xg.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+qg.distanceTo(Xg);e.setAttribute("lineDistance",new si(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kh=class extends ca{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new un(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zg=new vi,c0=new qo,Ih=new uo,Lh=new X,ho=class extends wr{constructor(e=new ai,t=new Kh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ih.copy(n.boundingSphere),Ih.applyMatrix4(r),Ih.radius+=s,e.ray.intersectsSphere(Ih)===!1)return;Zg.copy(r).invert(),c0.copy(e.ray).applyMatrix4(Zg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=n.index,g=n.attributes.position;if(c!==null){let _=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let v=_,R=x;v<R;v++){let E=c.getX(v);Lh.fromBufferAttribute(g,E),Yg(Lh,E,u,r,e,t,this)}}else{let _=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count);for(let v=_,R=x;v<R;v++)Lh.fromBufferAttribute(g,v),Yg(Lh,v,u,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Yg(i,e,t,n,r,s,a){let o=c0.distanceSqToPoint(i);if(o<t){let u=new X;c0.closestPointToPoint(i,u),u.applyMatrix4(n);let c=r.ray.origin.distanceTo(u);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ts=class extends wr{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jc=class extends pr{constructor(e,t,n,r,s,a,o,u,c){super(e,t,n,r,s,a,o,u,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Ts,this.magFilter=s!==void 0?s:Ts,this.generateMipmaps=!1;let p=this;function g(){p.needsUpdate=!0,e.requestVideoFrameCallback(g)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(g)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Qc=class extends pr{constructor(e,t,n,r,s,a,o,u,c){super(e,t,n,r,s,a,o,u,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},jc=class extends pr{constructor(e,t,n,r,s,a,o,u,c,p=Oo){if(p!==Oo&&p!==Go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===Oo&&(n=_o),n===void 0&&p===Go&&(n=nl),super(null,r,s,a,o,u,p,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Nr,this.minFilter=u!==void 0?u:Nr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},As=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,u=s-1,c;for(;o<=u;)if(r=Math.floor(o+(u-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)u=r-1;else{u=r;break}if(r=u,n[r]===a)return r/(s-1);let p=n[r],_=n[r+1]-p,x=(a-p)/_;return(r+x)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),u=t||(a.isVector2?new lt:new X);return u.copy(o).sub(a).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new X,r=[],s=[],a=[],o=new X,u=new vi;for(let x=0;x<=e;x++){let v=x/e;r[x]=this.getTangentAt(v,new X)}s[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,p=Math.abs(r[0].x),g=Math.abs(r[0].y),_=Math.abs(r[0].z);p<=c&&(c=p,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),_<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let x=1;x<=e;x++){if(s[x]=s[x-1].clone(),a[x]=a[x-1].clone(),o.crossVectors(r[x-1],r[x]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(jn(r[x-1].dot(r[x]),-1,1));s[x].applyMatrix4(u.makeRotationAxis(o,v))}a[x].crossVectors(r[x],s[x])}if(t===!0){let x=Math.acos(jn(s[0].dot(s[e]),-1,1));x/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(x=-x);for(let v=1;v<=e;v++)s[v].applyMatrix4(u.makeRotationAxis(r[v],x*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xl=class extends As{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(e,t=new lt){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,u=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),_=u-this.aX,x=c-this.aY;u=_*p-x*g+this.aX,c=_*g+x*p+this.aY}return n.set(u,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$h=class extends Xl{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function z0(){let i=0,e=0,t=0,n=0;function r(s,a,o,u){i=s,e=o,t=-3*s+3*a-2*o-u,n=2*s-2*a+o+u}return{initCatmullRom:function(s,a,o,u,c){r(a,o,c*(o-s),c*(u-a))},initNonuniformCatmullRom:function(s,a,o,u,c,p,g){let _=(a-s)/c-(o-s)/(c+p)+(o-a)/p,x=(o-a)/p-(u-a)/(p+g)+(u-o)/g;_*=p,x*=p,r(a,o,_,x)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Dh=new X,jp=new z0,e0=new z0,t0=new z0,Zl=class extends As{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new X){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:u===0&&o===s-1&&(o=s-2,u=1);let c,p;this.closed||o>0?c=r[(o-1)%s]:(Dh.subVectors(r[0],r[1]).add(r[0]),c=Dh);let g=r[o%s],_=r[(o+1)%s];if(this.closed||o+2<s?p=r[(o+2)%s]:(Dh.subVectors(r[s-1],r[s-2]).add(r[s-1]),p=Dh),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(g),x),R=Math.pow(g.distanceToSquared(_),x),E=Math.pow(_.distanceToSquared(p),x);R<1e-4&&(R=1),v<1e-4&&(v=R),E<1e-4&&(E=R),jp.initNonuniformCatmullRom(c.x,g.x,_.x,p.x,v,R,E),e0.initNonuniformCatmullRom(c.y,g.y,_.y,p.y,v,R,E),t0.initNonuniformCatmullRom(c.z,g.z,_.z,p.z,v,R,E)}else this.curveType==="catmullrom"&&(jp.initCatmullRom(c.x,g.x,_.x,p.x,this.tension),e0.initCatmullRom(c.y,g.y,_.y,p.y,this.tension),t0.initCatmullRom(c.z,g.z,_.z,p.z,this.tension));return n.set(jp.calc(u),e0.calc(u),t0.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kg(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,u=i*o;return(2*t-2*n+s+a)*u+(-3*t+3*n-2*s-a)*o+s*i+t}function A_(i,e){let t=1-i;return t*t*e}function R_(i,e){return 2*(1-i)*i*e}function C_(i,e){return i*i*e}function Oc(i,e,t,n){return A_(i,e)+R_(i,t)+C_(i,n)}function P_(i,e){let t=1-i;return t*t*t*e}function I_(i,e){let t=1-i;return 3*t*t*i*e}function L_(i,e){return 3*(1-i)*i*i*e}function D_(i,e){return i*i*i*e}function Hc(i,e,t,n,r){return P_(i,e)+I_(i,t)+L_(i,n)+D_(i,r)}var eu=class extends As{constructor(e=new lt,t=new lt,n=new lt,r=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new lt){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Hc(e,r.x,s.x,a.x,o.x),Hc(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jh=class extends As{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Hc(e,r.x,s.x,a.x,o.x),Hc(e,r.y,s.y,a.y,o.y),Hc(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tu=class extends As{constructor(e=new lt,t=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new lt){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new lt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qh=class extends As{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=class extends As{constructor(e=new lt,t=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new lt){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Oc(e,r.x,s.x,a.x),Oc(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends As{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Oc(e,r.x,s.x,a.x),Oc(e,r.y,s.y,a.y),Oc(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends As{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new lt){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,u=r[a===0?a:a-1],c=r[a],p=r[a>r.length-2?r.length-1:a+1],g=r[a>r.length-3?r.length-1:a+2];return n.set(Kg(o,u.x,c.x,p.x,g.x),Kg(o,u.y,c.y,p.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new lt().fromArray(r))}return this}},jh=Object.freeze({__proto__:null,ArcCurve:$h,CatmullRomCurve3:Zl,CubicBezierCurve:eu,CubicBezierCurve3:Jh,EllipseCurve:Xl,LineCurve:tu,LineCurve3:Qh,QuadraticBezierCurve:nu,QuadraticBezierCurve3:iu,SplineCurve:ru}),ef=class extends As{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],u=o.getLength(),c=u===0?0:1-a/u;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(o);for(let c=0;c<u.length;c++){let p=u[c];n&&n.equals(p)||(t.push(p),n=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new jh[r.type]().fromJSON(r))}return this}},Zo=class extends ef{constructor(e){super(),this.type="Path",this.currentPoint=new lt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new tu(this.currentPoint.clone(),new lt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new nu(this.currentPoint.clone(),new lt(e,t),new lt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new eu(this.currentPoint.clone(),new lt(e,t),new lt(n,r),new lt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ru(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+o,t+u,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,u){let c=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+c,t+p,n,r,s,a,o,u),this}absellipse(e,t,n,r,s,a,o,u){let c=new Xl(e,t,n,r,s,a,o,u);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let p=c.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var fo=class i extends ai{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:u};let c=this;r=Math.floor(r),s=Math.floor(s);let p=[],g=[],_=[],x=[],v=0,R=[],E=n/2,y=0;W(),a===!1&&(e>0&&F(!0),t>0&&F(!1)),this.setIndex(p),this.setAttribute("position",new si(g,3)),this.setAttribute("normal",new si(_,3)),this.setAttribute("uv",new si(x,2));function W(){let I=new X,j=new X,q=0,Q=(t-e)/n;for(let ee=0;ee<=s;ee++){let D=[],P=ee/s,J=P*(t-e)+e;for(let G=0;G<=r;G++){let me=G/r,be=me*u+o,ke=Math.sin(be),_e=Math.cos(be);j.x=J*ke,j.y=-P*n+E,j.z=J*_e,g.push(j.x,j.y,j.z),I.set(ke,Q,_e).normalize(),_.push(I.x,I.y,I.z),x.push(me,1-P),D.push(v++)}R.push(D)}for(let ee=0;ee<r;ee++)for(let D=0;D<s;D++){let P=R[D][ee],J=R[D+1][ee],G=R[D+1][ee+1],me=R[D][ee+1];(e>0||D!==0)&&(p.push(P,J,me),q+=3),(t>0||D!==s-1)&&(p.push(J,G,me),q+=3)}c.addGroup(y,q,0),y+=q}function F(I){let j=v,q=new lt,Q=new X,ee=0,D=I===!0?e:t,P=I===!0?1:-1;for(let G=1;G<=r;G++)g.push(0,E*P,0),_.push(0,P,0),x.push(.5,.5),v++;let J=v;for(let G=0;G<=r;G++){let be=G/r*u+o,ke=Math.cos(be),_e=Math.sin(be);Q.x=D*_e,Q.y=E*P,Q.z=D*ke,g.push(Q.x,Q.y,Q.z),_.push(0,P,0),q.x=ke*.5+.5,q.y=_e*.5*P+.5,x.push(q.x,q.y),v++}for(let G=0;G<r;G++){let me=j+G,be=J+G;I===!0?p.push(be,be+1,me):p.push(be+1,be,me),ee+=3}c.addGroup(y,ee,I===!0?1:2),y+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var po=class extends Zo{constructor(e){super(e),this.uuid=jl(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Zo().fromJSON(r))}return this}},U_={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=V1(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,u,c,p,g,_,x;if(n&&(s=k_(i,e,s,t)),i.length>80*t){o=c=i[0],u=p=i[1];for(let v=t;v<r;v+=t)g=i[v],_=i[v+1],g<o&&(o=g),_<u&&(u=_),g>c&&(c=g),_>p&&(p=_);x=Math.max(c-o,p-u),x=x!==0?32767/x:0}return su(s,a,t,o,u,x,0),a}};function V1(i,e,t,n,r){let s,a;if(r===$_(i,e,t,n)>0)for(s=e;s<t;s+=n)a=$g(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=$g(s,i[s],i[s+1],a);return a&&hd(a,a.next)&&(ou(a),a=a.next),a}function Yo(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(hd(t,t.next)||Xi(t.prev,t,t.next)===0)){if(ou(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function su(i,e,t,n,r,s,a){if(!i)return;!a&&s&&W_(i,n,r,s);let o=i,u,c;for(;i.prev!==i.next;){if(u=i.prev,c=i.next,s?N_(i,n,r,s):F_(i)){e.push(u.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),ou(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=B_(Yo(i),e,t),su(i,e,t,n,r,s,2)):a===2&&z_(i,e,t,n,r,s):su(Yo(i),e,t,n,r,s,1);break}}}function F_(i){let e=i.prev,t=i,n=i.next;if(Xi(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,u=t.y,c=n.y,p=r<s?r<a?r:a:s<a?s:a,g=o<u?o<c?o:c:u<c?u:c,_=r>s?r>a?r:a:s>a?s:a,x=o>u?o>c?o:c:u>c?u:c,v=n.next;for(;v!==e;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=x&&Fl(r,o,s,u,a,c,v.x,v.y)&&Xi(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function N_(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Xi(r,s,a)>=0)return!1;let o=r.x,u=s.x,c=a.x,p=r.y,g=s.y,_=a.y,x=o<u?o<c?o:c:u<c?u:c,v=p<g?p<_?p:_:g<_?g:_,R=o>u?o>c?o:c:u>c?u:c,E=p>g?p>_?p:_:g>_?g:_,y=u0(x,v,e,t,n),W=u0(R,E,e,t,n),F=i.prevZ,I=i.nextZ;for(;F&&F.z>=y&&I&&I.z<=W;){if(F.x>=x&&F.x<=R&&F.y>=v&&F.y<=E&&F!==r&&F!==a&&Fl(o,p,u,g,c,_,F.x,F.y)&&Xi(F.prev,F,F.next)>=0||(F=F.prevZ,I.x>=x&&I.x<=R&&I.y>=v&&I.y<=E&&I!==r&&I!==a&&Fl(o,p,u,g,c,_,I.x,I.y)&&Xi(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;F&&F.z>=y;){if(F.x>=x&&F.x<=R&&F.y>=v&&F.y<=E&&F!==r&&F!==a&&Fl(o,p,u,g,c,_,F.x,F.y)&&Xi(F.prev,F,F.next)>=0)return!1;F=F.prevZ}for(;I&&I.z<=W;){if(I.x>=x&&I.x<=R&&I.y>=v&&I.y<=E&&I!==r&&I!==a&&Fl(o,p,u,g,c,_,I.x,I.y)&&Xi(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function B_(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!hd(r,s)&&G1(r,n,n.next,s)&&au(r,s)&&au(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),ou(n),ou(n.next),n=i=s),n=n.next}while(n!==i);return Yo(n)}function z_(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Z_(a,o)){let u=W1(a,o);a=Yo(a,a.next),u=Yo(u,u.next),su(a,e,t,n,r,s,0),su(u,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function k_(i,e,t,n){let r=[],s,a,o,u,c;for(s=0,a=e.length;s<a;s++)o=e[s]*n,u=s<a-1?e[s+1]*n:i.length,c=V1(i,o,u,n,!1),c===c.next&&(c.steiner=!0),r.push(X_(c));for(r.sort(O_),s=0;s<r.length;s++)t=H_(r[s],t);return t}function O_(i,e){return i.x-e.x}function H_(i,e){let t=V_(i,e);if(!t)return e;let n=W1(t,i);return Yo(n,n.next),Yo(t,t.next)}function V_(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=s&&_>n&&(n=_,r=t.x<t.next.x?t:t.next,_===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,u=r.x,c=r.y,p=1/0,g;t=r;do s>=t.x&&t.x>=u&&s!==t.x&&Fl(a<c?s:n,a,u,c,a<c?n:s,a,t.x,t.y)&&(g=Math.abs(a-t.y)/(s-t.x),au(t,i)&&(g<p||g===p&&(t.x>r.x||t.x===r.x&&G_(r,t)))&&(r=t,p=g)),t=t.next;while(t!==o);return r}function G_(i,e){return Xi(i.prev,i,e.prev)<0&&Xi(e.next,i,i.next)<0}function W_(i,e,t,n){let r=i;do r.z===0&&(r.z=u0(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,q_(r)}function q_(i){let e,t,n,r,s,a,o,u,c=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(u=c;o>0||u>0&&n;)o!==0&&(u===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,u--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(a>1);return i}function u0(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function X_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Fl(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Z_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Y_(i,e)&&(au(i,e)&&au(e,i)&&K_(i,e)&&(Xi(i.prev,i,e.prev)||Xi(i,e.prev,e))||hd(i,e)&&Xi(i.prev,i,i.next)>0&&Xi(e.prev,e,e.next)>0)}function Xi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hd(i,e){return i.x===e.x&&i.y===e.y}function G1(i,e,t,n){let r=Fh(Xi(i,e,t)),s=Fh(Xi(i,e,n)),a=Fh(Xi(t,n,i)),o=Fh(Xi(t,n,e));return!!(r!==s&&a!==o||r===0&&Uh(i,t,e)||s===0&&Uh(i,n,e)||a===0&&Uh(t,i,n)||o===0&&Uh(t,e,n))}function Uh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fh(i){return i>0?1:i<0?-1:0}function Y_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&G1(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function au(i,e){return Xi(i.prev,i,i.next)<0?Xi(i,e,i.next)>=0&&Xi(i,i.prev,e)>=0:Xi(i,e,i.prev)<0||Xi(i,i.next,e)<0}function K_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function W1(i,e){let t=new h0(i.i,i.x,i.y),n=new h0(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function $g(i,e,t,n){let r=new h0(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ou(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function h0(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $_(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Bl=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Jg(e),Qg(n,e);let a=e.length;t.forEach(Jg);for(let u=0;u<t.length;u++)r.push(a),a+=t[u].length,Qg(n,t[u]);let o=U_.triangulate(n,r);for(let u=0;u<o.length;u+=3)s.push(o.slice(u,u+3));return s}};function Jg(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ko=class i extends ai{constructor(e=new po([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,u=e.length;o<u;o++){let c=e[o];a(c)}this.setAttribute("position",new si(r,3)),this.setAttribute("uv",new si(s,2)),this.computeVertexNormals();function a(o){let u=[],c=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,_=t.bevelEnabled!==void 0?t.bevelEnabled:!0,x=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:x-.1,R=t.bevelOffset!==void 0?t.bevelOffset:0,E=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,W=t.UVGenerator!==void 0?t.UVGenerator:J_,F,I=!1,j,q,Q,ee;y&&(F=y.getSpacedPoints(p),I=!0,_=!1,j=y.computeFrenetFrames(p,!1),q=new X,Q=new X,ee=new X),_||(E=0,x=0,v=0,R=0);let D=o.extractPoints(c),P=D.shape,J=D.holes;if(!Bl.isClockWise(P)){P=P.reverse();for(let He=0,pe=J.length;He<pe;He++){let O=J[He];Bl.isClockWise(O)&&(J[He]=O.reverse())}}let me=Bl.triangulateShape(P,J),be=P;for(let He=0,pe=J.length;He<pe;He++){let O=J[He];P=P.concat(O)}function ke(He,pe,O){return pe||console.error("THREE.ExtrudeGeometry: vec does not exist"),He.clone().addScaledVector(pe,O)}let _e=P.length,je=me.length;function fe(He,pe,O){let Jt,st,Ht,yt=He.x-pe.x,Vt=He.y-pe.y,St=O.x-He.x,N=O.y-He.y,A=yt*yt+Vt*Vt,de=yt*N-Vt*St;if(Math.abs(de)>Number.EPSILON){let Be=Math.sqrt(A),ze=Math.sqrt(St*St+N*N),Oe=pe.x-Vt/Be,Qe=pe.y+yt/Be,ft=O.x-N/ze,Et=O.y+St/ze,Ln=((ft-Oe)*N-(Et-Qe)*St)/(yt*N-Vt*St);Jt=Oe+yt*Ln-He.x,st=Qe+Vt*Ln-He.y;let ct=Jt*Jt+st*st;if(ct<=2)return new lt(Jt,st);Ht=Math.sqrt(ct/2)}else{let Be=!1;yt>Number.EPSILON?St>Number.EPSILON&&(Be=!0):yt<-Number.EPSILON?St<-Number.EPSILON&&(Be=!0):Math.sign(Vt)===Math.sign(N)&&(Be=!0),Be?(Jt=-Vt,st=yt,Ht=Math.sqrt(A)):(Jt=yt,st=Vt,Ht=Math.sqrt(A/2))}return new lt(Jt/Ht,st/Ht)}let wt=[];for(let He=0,pe=be.length,O=pe-1,Jt=He+1;He<pe;He++,O++,Jt++)O===pe&&(O=0),Jt===pe&&(Jt=0),wt[He]=fe(be[He],be[O],be[Jt]);let dt=[],Ct,Zt=wt.concat();for(let He=0,pe=J.length;He<pe;He++){let O=J[He];Ct=[];for(let Jt=0,st=O.length,Ht=st-1,yt=Jt+1;Jt<st;Jt++,Ht++,yt++)Ht===st&&(Ht=0),yt===st&&(yt=0),Ct[Jt]=fe(O[Jt],O[Ht],O[yt]);dt.push(Ct),Zt=Zt.concat(Ct)}for(let He=0;He<E;He++){let pe=He/E,O=x*Math.cos(pe*Math.PI/2),Jt=v*Math.sin(pe*Math.PI/2)+R;for(let st=0,Ht=be.length;st<Ht;st++){let yt=ke(be[st],wt[st],Jt);_t(yt.x,yt.y,-O)}for(let st=0,Ht=J.length;st<Ht;st++){let yt=J[st];Ct=dt[st];for(let Vt=0,St=yt.length;Vt<St;Vt++){let N=ke(yt[Vt],Ct[Vt],Jt);_t(N.x,N.y,-O)}}}let Bn=v+R;for(let He=0;He<_e;He++){let pe=_?ke(P[He],Zt[He],Bn):P[He];I?(Q.copy(j.normals[0]).multiplyScalar(pe.x),q.copy(j.binormals[0]).multiplyScalar(pe.y),ee.copy(F[0]).add(Q).add(q),_t(ee.x,ee.y,ee.z)):_t(pe.x,pe.y,0)}for(let He=1;He<=p;He++)for(let pe=0;pe<_e;pe++){let O=_?ke(P[pe],Zt[pe],Bn):P[pe];I?(Q.copy(j.normals[He]).multiplyScalar(O.x),q.copy(j.binormals[He]).multiplyScalar(O.y),ee.copy(F[He]).add(Q).add(q),_t(ee.x,ee.y,ee.z)):_t(O.x,O.y,g/p*He)}for(let He=E-1;He>=0;He--){let pe=He/E,O=x*Math.cos(pe*Math.PI/2),Jt=v*Math.sin(pe*Math.PI/2)+R;for(let st=0,Ht=be.length;st<Ht;st++){let yt=ke(be[st],wt[st],Jt);_t(yt.x,yt.y,g+O)}for(let st=0,Ht=J.length;st<Ht;st++){let yt=J[st];Ct=dt[st];for(let Vt=0,St=yt.length;Vt<St;Vt++){let N=ke(yt[Vt],Ct[Vt],Jt);I?_t(N.x,N.y+F[p-1].y,F[p-1].x+O):_t(N.x,N.y,g+O)}}}Te(),ot();function Te(){let He=r.length/3;if(_){let pe=0,O=_e*pe;for(let Jt=0;Jt<je;Jt++){let st=me[Jt];Dt(st[2]+O,st[1]+O,st[0]+O)}pe=p+E*2,O=_e*pe;for(let Jt=0;Jt<je;Jt++){let st=me[Jt];Dt(st[0]+O,st[1]+O,st[2]+O)}}else{for(let pe=0;pe<je;pe++){let O=me[pe];Dt(O[2],O[1],O[0])}for(let pe=0;pe<je;pe++){let O=me[pe];Dt(O[0]+_e*p,O[1]+_e*p,O[2]+_e*p)}}n.addGroup(He,r.length/3-He,0)}function ot(){let He=r.length/3,pe=0;qt(be,pe),pe+=be.length;for(let O=0,Jt=J.length;O<Jt;O++){let st=J[O];qt(st,pe),pe+=st.length}n.addGroup(He,r.length/3-He,1)}function qt(He,pe){let O=He.length;for(;--O>=0;){let Jt=O,st=O-1;st<0&&(st=He.length-1);for(let Ht=0,yt=p+E*2;Ht<yt;Ht++){let Vt=_e*Ht,St=_e*(Ht+1),N=pe+Jt+Vt,A=pe+st+Vt,de=pe+st+St,Be=pe+Jt+St;_n(N,A,de,Be)}}}function _t(He,pe,O){u.push(He),u.push(pe),u.push(O)}function Dt(He,pe,O){pn(He),pn(pe),pn(O);let Jt=r.length/3,st=W.generateTopUV(n,r,Jt-3,Jt-2,Jt-1);ei(st[0]),ei(st[1]),ei(st[2])}function _n(He,pe,O,Jt){pn(He),pn(pe),pn(Jt),pn(pe),pn(O),pn(Jt);let st=r.length/3,Ht=W.generateSideWallUV(n,r,st-6,st-3,st-2,st-1);ei(Ht[0]),ei(Ht[1]),ei(Ht[3]),ei(Ht[1]),ei(Ht[2]),ei(Ht[3])}function pn(He){r.push(u[He*3+0]),r.push(u[He*3+1]),r.push(u[He*3+2])}function ei(He){s.push(He.x),s.push(He.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Q_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new jh[r.type]().fromJSON(r)),new i(n,e.options)}},J_={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],u=e[n*3+1],c=e[r*3],p=e[r*3+1];return[new lt(s,a),new lt(o,u),new lt(c,p)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],u=e[t*3+2],c=e[n*3],p=e[n*3+1],g=e[n*3+2],_=e[r*3],x=e[r*3+1],v=e[r*3+2],R=e[s*3],E=e[s*3+1],y=e[s*3+2];return Math.abs(o-p)<Math.abs(a-c)?[new lt(a,1-u),new lt(c,1-g),new lt(_,1-v),new lt(R,1-y)]:[new lt(o,1-u),new lt(p,1-g),new lt(x,1-v),new lt(E,1-y)]}};function Q_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nr=class i extends ai{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),u=Math.floor(r),c=o+1,p=u+1,g=e/o,_=t/u,x=[],v=[],R=[],E=[];for(let y=0;y<p;y++){let W=y*_-a;for(let F=0;F<c;F++){let I=F*g-s;v.push(I,-W,0),R.push(0,0,1),E.push(F/o),E.push(1-y/u)}}for(let y=0;y<u;y++)for(let W=0;W<o;W++){let F=W+c*y,I=W+c*(y+1),j=W+1+c*(y+1),q=W+1+c*y;x.push(F,I,q),x.push(I,j,q)}this.setIndex(x),this.setAttribute("position",new si(v,3)),this.setAttribute("normal",new si(R,3)),this.setAttribute("uv",new si(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var mo=class i extends ai{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+o,Math.PI),c=0,p=[],g=new X,_=new X,x=[],v=[],R=[],E=[];for(let y=0;y<=n;y++){let W=[],F=y/n,I=0;y===0&&a===0?I=.5/t:y===n&&u===Math.PI&&(I=-.5/t);for(let j=0;j<=t;j++){let q=j/t;g.x=-e*Math.cos(r+q*s)*Math.sin(a+F*o),g.y=e*Math.cos(a+F*o),g.z=e*Math.sin(r+q*s)*Math.sin(a+F*o),v.push(g.x,g.y,g.z),_.copy(g).normalize(),R.push(_.x,_.y,_.z),E.push(q+I,1-F),W.push(c++)}p.push(W)}for(let y=0;y<n;y++)for(let W=0;W<t;W++){let F=p[y][W+1],I=p[y][W],j=p[y+1][W],q=p[y+1][W+1];(y!==0||a>0)&&x.push(F,I,q),(y!==n-1||u<Math.PI)&&x.push(I,j,q)}this.setIndex(x),this.setAttribute("position",new si(v,3)),this.setAttribute("normal",new si(R,3)),this.setAttribute("uv",new si(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var lu=class i extends ai{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],u=[],c=[],p=new X,g=new X,_=new X;for(let x=0;x<=n;x++)for(let v=0;v<=r;v++){let R=v/r*s,E=x/n*Math.PI*2;g.x=(e+t*Math.cos(E))*Math.cos(R),g.y=(e+t*Math.cos(E))*Math.sin(R),g.z=t*Math.sin(E),o.push(g.x,g.y,g.z),p.x=e*Math.cos(R),p.y=e*Math.sin(R),_.subVectors(g,p).normalize(),u.push(_.x,_.y,_.z),c.push(v/r),c.push(x/n)}for(let x=1;x<=n;x++)for(let v=1;v<=r;v++){let R=(r+1)*x+v-1,E=(r+1)*(x-1)+v-1,y=(r+1)*(x-1)+v,W=(r+1)*x+v;a.push(R,E,W),a.push(E,y,W)}this.setIndex(a),this.setAttribute("position",new si(o,3)),this.setAttribute("normal",new si(u,3)),this.setAttribute("uv",new si(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var cu=class i extends ai{constructor(e=new iu(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new X,u=new X,c=new lt,p=new X,g=[],_=[],x=[],v=[];R(),this.setIndex(v),this.setAttribute("position",new si(g,3)),this.setAttribute("normal",new si(_,3)),this.setAttribute("uv",new si(x,2));function R(){for(let F=0;F<t;F++)E(F);E(s===!1?t:0),W(),y()}function E(F){p=e.getPointAt(F/t,p);let I=a.normals[F],j=a.binormals[F];for(let q=0;q<=r;q++){let Q=q/r*Math.PI*2,ee=Math.sin(Q),D=-Math.cos(Q);u.x=D*I.x+ee*j.x,u.y=D*I.y+ee*j.y,u.z=D*I.z+ee*j.z,u.normalize(),_.push(u.x,u.y,u.z),o.x=p.x+n*u.x,o.y=p.y+n*u.y,o.z=p.z+n*u.z,g.push(o.x,o.y,o.z)}}function y(){for(let F=1;F<=t;F++)for(let I=1;I<=r;I++){let j=(r+1)*(F-1)+(I-1),q=(r+1)*F+(I-1),Q=(r+1)*F+I,ee=(r+1)*(F-1)+I;v.push(j,q,ee),v.push(q,Q,ee)}}function W(){for(let F=0;F<=t;F++)for(let I=0;I<=r;I++)c.x=F/t,c.y=I/r,x.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new jh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var uu=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ua=class extends ca{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new un(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new un(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=D0,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hu=class extends Ua{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new un(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new un(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new un(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var tf=class extends ca{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nf=class extends ca{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nh(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function j_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $o=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rf=class extends $o{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:r0,endingEnd:r0}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],u=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case s0:s=e,o=2*t-n;break;case a0:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(u===void 0)switch(this.getSettings_().endingEnd){case s0:a=e,u=2*n-t;break;case a0:a=1,u=n+r[1]-r[0];break;default:a=e-1,u=t}let c=(n-t)*.5,p=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(u-n),this._offsetPrev=s*p,this._offsetNext=a*p}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,c=u-o,p=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,x=this._weightNext,v=(n-t)/(r-t),R=v*v,E=R*v,y=-_*E+2*_*R-_*v,W=(1+_)*E+(-1.5-2*_)*R+(-.5+_)*v+1,F=(-1-x)*E+(1.5+x)*R+.5*v,I=x*E-x*R;for(let j=0;j!==o;++j)s[j]=y*a[p+j]+W*a[c+j]+F*a[u+j]+I*a[g+j];return s}},sf=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,c=u-o,p=(n-t)/(r-t),g=1-p;for(let _=0;_!==o;++_)s[_]=a[c+_]*g+a[u+_]*p;return s}},af=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Is=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nh(t,this.TimeBufferType),this.values=Nh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Nh(e.times,Array),values:Nh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vc:t=this.InterpolantFactoryMethodDiscrete;break;case kh:t=this.InterpolantFactoryMethodLinear;break;case Bh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vc;case this.InterpolantFactoryMethodLinear:return kh;case this.InterpolantFactoryMethodSmooth:return Bh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let u=n[o];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,u),e=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,u,a),e=!1;break}a=u}if(r!==void 0&&j_(r))for(let o=0,u=r.length;o!==u;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Bh,s=e.length-1,a=1;for(let o=1;o<s;++o){let u=!1,c=e[o],p=e[o+1];if(c!==p&&(o!==1||c!==e[0]))if(r)u=!0;else{let g=o*n,_=g-n,x=g+n;for(let v=0;v!==n;++v){let R=t[g+v];if(R!==t[_+v]||R!==t[x+v]){u=!0;break}}}if(u){if(o!==a){e[a]=e[o];let g=o*n,_=a*n;for(let x=0;x!==n;++x)t[_+x]=t[g+x]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,u=a*n,c=0;c!==n;++c)t[u+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Is.prototype.TimeBufferType=Float32Array;Is.prototype.ValueBufferType=Float32Array;Is.prototype.DefaultInterpolation=kh;var go=class extends Is{constructor(e,t,n){super(e,t,n)}};go.prototype.ValueTypeName="bool";go.prototype.ValueBufferType=Array;go.prototype.DefaultInterpolation=Vc;go.prototype.InterpolantFactoryMethodLinear=void 0;go.prototype.InterpolantFactoryMethodSmooth=void 0;var of=class extends Is{};of.prototype.ValueTypeName="color";var lf=class extends Is{};lf.prototype.ValueTypeName="number";var cf=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(n-t)/(r-t),c=e*o;for(let p=c+o;c!==p;c+=4)Vi.slerpFlat(s,0,a,c-o,a,c,u);return s}},fu=class extends Is{InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}};fu.prototype.ValueTypeName="quaternion";fu.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Is{constructor(e,t,n){super(e,t,n)}};vo.prototype.ValueTypeName="string";vo.prototype.ValueBufferType=Array;vo.prototype.DefaultInterpolation=Vc;vo.prototype.InterpolantFactoryMethodLinear=void 0;vo.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends Is{};uf.prototype.ValueTypeName="vector";var f0={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},hf=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,u,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(p){o++,s===!1&&r.onStart!==void 0&&r.onStart(p,a,o),s=!0},this.itemEnd=function(p){a++,r.onProgress!==void 0&&r.onProgress(p,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,g){return c.push(p,g),this},this.removeHandler=function(p){let g=c.indexOf(p);return g!==-1&&c.splice(g,2),this},this.getHandler=function(p){for(let g=0,_=c.length;g<_;g+=2){let x=c[g],v=c[g+1];if(x.global&&(x.lastIndex=0),x.test(p))return v}return null}}},q1=new hf,Yl=class{constructor(e){this.manager=e!==void 0?e:q1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ff=class extends Yl{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=f0.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Hl("img");function u(){p(),f0.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(g){p(),r&&r(g),s.manager.itemError(e),s.manager.itemEnd(e)}function p(){o.removeEventListener("load",u,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",u,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var du=class extends Yl{constructor(e){super(e)}load(e,t,n,r){let s=new pr,a=new ff(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Kl=class extends wr{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new un(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},pu=class extends Kl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new un(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},n0=new vi,jg=new X,e1=new X,df=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new vi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wl,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ni(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;jg.setFromMatrixPosition(e.matrixWorld),t.position.copy(jg),e1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(e1),t.updateMatrixWorld(),n0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(n0),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(n0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var t1=new vi,kc=new X,i0=new X,d0=class extends df{constructor(){super(new Rr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new ni(2,1,1,1),new ni(0,1,1,1),new ni(3,1,1,1),new ni(1,1,1,1),new ni(3,0,1,1),new ni(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),kc.setFromMatrixPosition(e.matrixWorld),n.position.copy(kc),i0.copy(n.position),i0.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(i0),n.updateMatrixWorld(),r.makeTranslation(-kc.x,-kc.y,-kc.z),t1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(t1)}},Jo=class extends Kl{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new d0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qo=class extends Kc{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=p*this.view.offsetY,u=o-p*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},p0=class extends df{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$l=class extends Kl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wr.DEFAULT_UP),this.updateMatrix(),this.target=new wr,this.shadow=new p0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var pf=class extends Rr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},jo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=n1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=n1();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function n1(){return performance.now()}var k0="\\[\\]\\.:\\/",ey=new RegExp("["+k0+"]","g"),O0="[^"+k0+"]",ty="[^"+k0.replace("\\.","")+"]",ny=/((?:WC+[\/:])*)/.source.replace("WC",O0),iy=/(WCOD+)?/.source.replace("WCOD",ty),ry=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",O0),sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",O0),ay=new RegExp("^"+ny+iy+ry+sy+"$"),oy=["material","materials","bones","map"],m0=class{constructor(e,t,n){let r=n||ki.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ki=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ey,"")}static parseTrackName(e){let t=ay.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);oy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let u=n(o.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===c){c=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ki.Composite=m0;ki.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ki.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ki.prototype.GetterByBindingType=[ki.prototype._getValue_direct,ki.prototype._getValue_array,ki.prototype._getValue_arrayElement,ki.prototype._getValue_toArray];ki.prototype.SetterByBindingTypeAndVersioning=[[ki.prototype._setValue_direct,ki.prototype._setValue_direct_setNeedsUpdate,ki.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ki.prototype._setValue_array,ki.prototype._setValue_array_setNeedsUpdate,ki.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ki.prototype._setValue_arrayElement,ki.prototype._setValue_arrayElement_setNeedsUpdate,ki.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ki.prototype._setValue_fromArray,ki.prototype._setValue_fromArray_setNeedsUpdate,ki.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oE=new Float32Array(1);var i1=new vi,mu=class{constructor(e,t,n=0,r=1/0){this.ray=new qo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Vl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return i1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(i1),this}intersectObject(e,t=!0,n=[]){return g0(e,this,n,t),n.sort(r1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)g0(e[r],this,n,t);return n.sort(r1),n}};function r1(i,e){return i.distance-e.distance}function g0(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)g0(s[a],e,t,!0)}}function H0(i,e,t,n){let r=ly(n);switch(t){case T0:return i*e;case R0:return i*e;case C0:return i*e*2;case P0:return i*e/r.components*r.byteLength;case Nf:return i*e/r.components*r.byteLength;case I0:return i*e*2/r.components*r.byteLength;case Bf:return i*e*2/r.components*r.byteLength;case A0:return i*e*3/r.components*r.byteLength;case ds:return i*e*4/r.components*r.byteLength;case zf:return i*e*4/r.components*r.byteLength;case xu:case _u:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yu:case Mu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Of:case Vf:return Math.max(i,16)*Math.max(e,8)/4;case kf:case Hf:return Math.max(i,8)*Math.max(e,8)/2;case Gf:case Wf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $f:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ed:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case td:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case id:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bu:case ad:case od:return Math.ceil(i/4)*Math.ceil(e/4)*16;case L0:case ld:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cd:case ud:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ly(i){switch(i){case fa:case S0:return{byteLength:1,components:1};case Ql:case E0:case zr:return{byteLength:2,components:1};case Uf:case Ff:return{byteLength:2,components:4};case _o:case Df:case Ds:return{byteLength:4,components:1};case w0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function mv(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function gy(i){let e=new WeakMap;function t(o,u){let c=o.array,p=o.usage,g=c.byteLength,_=i.createBuffer();i.bindBuffer(u,_),i.bufferData(u,c,p),o.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:_,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,u,c){let p=u.array,g=u.updateRanges;if(i.bindBuffer(c,o),g.length===0)i.bufferSubData(c,0,p);else{g.sort((x,v)=>x.start-v.start);let _=0;for(let x=1;x<g.length;x++){let v=g[_],R=g[x];R.start<=v.start+v.count+1?v.count=Math.max(v.count,R.start+R.count-v.start):(++_,g[_]=R)}g.length=_+1;for(let x=0,v=g.length;x<v;x++){let R=g[x];i.bufferSubData(c,R.start*p.BYTES_PER_ELEMENT,p,R.start,R.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,u));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,u),c.version=o.version}}return{get:r,remove:s,update:a}}var vy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xy=`#ifdef USE_ALPHAHASH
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
#endif`,_y=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,My=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,by=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sy=`#ifdef USE_AOMAP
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
#endif`,Ey=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wy=`#ifdef USE_BATCHING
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
#endif`,Ty=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ay=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ry=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Py=`#ifdef USE_IRIDESCENCE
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
#endif`,Iy=`#ifdef USE_BUMPMAP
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
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,By=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ky=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Oy=`#define PI 3.141592653589793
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
} // validated`,Hy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vy=`vec3 transformedNormal = objectNormal;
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
#endif`,Gy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ky=`#ifdef USE_ENVMAP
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
#endif`,$y=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jy=`#ifdef USE_ENVMAP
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
#endif`,Qy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jy=`#ifdef USE_ENVMAP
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
#endif`,e2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r2=`#ifdef USE_GRADIENTMAP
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
}`,s2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l2=`uniform bool receiveShadow;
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
#endif`,c2=`#ifdef USE_ENVMAP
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
#endif`,u2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p2=`PhysicalMaterial material;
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
#endif`,m2=`struct PhysicalMaterial {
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
}`,g2=`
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
#endif`,v2=`#if defined( RE_IndirectDiffuse )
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
#endif`,x2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T2=`#if defined( USE_POINTS_UV )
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
#endif`,A2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L2=`#ifdef USE_MORPHTARGETS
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
#endif`,D2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k2=`#ifdef USE_NORMALMAP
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
#endif`,O2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tM=`float getShadowMask() {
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
}`,nM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iM=`#ifdef USE_SKINNING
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
#endif`,rM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sM=`#ifdef USE_SKINNING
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
#endif`,aM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uM=`#ifdef USE_TRANSMISSION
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
#endif`,hM=`#ifdef USE_TRANSMISSION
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vM=`uniform sampler2D t2D;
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
}`,xM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_M=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`#include <common>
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
}`,SM=`#if DEPTH_PACKING == 3200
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
}`,EM=`#define DISTANCE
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
}`,wM=`#define DISTANCE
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RM=`uniform float scale;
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
}`,CM=`uniform vec3 diffuse;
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
}`,PM=`#include <common>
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
}`,IM=`uniform vec3 diffuse;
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
}`,LM=`#define LAMBERT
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
}`,DM=`#define LAMBERT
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
}`,UM=`#define MATCAP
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
}`,FM=`#define MATCAP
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
}`,NM=`#define NORMAL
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
}`,BM=`#define NORMAL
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
}`,zM=`#define PHONG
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
}`,kM=`#define PHONG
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
}`,OM=`#define STANDARD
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
}`,HM=`#define STANDARD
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
}`,VM=`#define TOON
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
}`,GM=`#define TOON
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
}`,WM=`uniform float size;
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
}`,qM=`uniform vec3 diffuse;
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
}`,XM=`#include <common>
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
}`,ZM=`uniform vec3 color;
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
}`,YM=`uniform float rotation;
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
}`,KM=`uniform vec3 diffuse;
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
}`,Gn={alphahash_fragment:vy,alphahash_pars_fragment:xy,alphamap_fragment:_y,alphamap_pars_fragment:yy,alphatest_fragment:My,alphatest_pars_fragment:by,aomap_fragment:Sy,aomap_pars_fragment:Ey,batching_pars_vertex:wy,batching_vertex:Ty,begin_vertex:Ay,beginnormal_vertex:Ry,bsdfs:Cy,iridescence_fragment:Py,bumpmap_pars_fragment:Iy,clipping_planes_fragment:Ly,clipping_planes_pars_fragment:Dy,clipping_planes_pars_vertex:Uy,clipping_planes_vertex:Fy,color_fragment:Ny,color_pars_fragment:By,color_pars_vertex:zy,color_vertex:ky,common:Oy,cube_uv_reflection_fragment:Hy,defaultnormal_vertex:Vy,displacementmap_pars_vertex:Gy,displacementmap_vertex:Wy,emissivemap_fragment:qy,emissivemap_pars_fragment:Xy,colorspace_fragment:Zy,colorspace_pars_fragment:Yy,envmap_fragment:Ky,envmap_common_pars_fragment:$y,envmap_pars_fragment:Jy,envmap_pars_vertex:Qy,envmap_physical_pars_fragment:c2,envmap_vertex:jy,fog_vertex:e2,fog_pars_vertex:t2,fog_fragment:n2,fog_pars_fragment:i2,gradientmap_pars_fragment:r2,lightmap_pars_fragment:s2,lights_lambert_fragment:a2,lights_lambert_pars_fragment:o2,lights_pars_begin:l2,lights_toon_fragment:u2,lights_toon_pars_fragment:h2,lights_phong_fragment:f2,lights_phong_pars_fragment:d2,lights_physical_fragment:p2,lights_physical_pars_fragment:m2,lights_fragment_begin:g2,lights_fragment_maps:v2,lights_fragment_end:x2,logdepthbuf_fragment:_2,logdepthbuf_pars_fragment:y2,logdepthbuf_pars_vertex:M2,logdepthbuf_vertex:b2,map_fragment:S2,map_pars_fragment:E2,map_particle_fragment:w2,map_particle_pars_fragment:T2,metalnessmap_fragment:A2,metalnessmap_pars_fragment:R2,morphinstance_vertex:C2,morphcolor_vertex:P2,morphnormal_vertex:I2,morphtarget_pars_vertex:L2,morphtarget_vertex:D2,normal_fragment_begin:U2,normal_fragment_maps:F2,normal_pars_fragment:N2,normal_pars_vertex:B2,normal_vertex:z2,normalmap_pars_fragment:k2,clearcoat_normal_fragment_begin:O2,clearcoat_normal_fragment_maps:H2,clearcoat_pars_fragment:V2,iridescence_pars_fragment:G2,opaque_fragment:W2,packing:q2,premultiplied_alpha_fragment:X2,project_vertex:Z2,dithering_fragment:Y2,dithering_pars_fragment:K2,roughnessmap_fragment:$2,roughnessmap_pars_fragment:J2,shadowmap_pars_fragment:Q2,shadowmap_pars_vertex:j2,shadowmap_vertex:eM,shadowmask_pars_fragment:tM,skinbase_vertex:nM,skinning_pars_vertex:iM,skinning_vertex:rM,skinnormal_vertex:sM,specularmap_fragment:aM,specularmap_pars_fragment:oM,tonemapping_fragment:lM,tonemapping_pars_fragment:cM,transmission_fragment:uM,transmission_pars_fragment:hM,uv_pars_fragment:fM,uv_pars_vertex:dM,uv_vertex:pM,worldpos_vertex:mM,background_vert:gM,background_frag:vM,backgroundCube_vert:xM,backgroundCube_frag:_M,cube_vert:yM,cube_frag:MM,depth_vert:bM,depth_frag:SM,distanceRGBA_vert:EM,distanceRGBA_frag:wM,equirect_vert:TM,equirect_frag:AM,linedashed_vert:RM,linedashed_frag:CM,meshbasic_vert:PM,meshbasic_frag:IM,meshlambert_vert:LM,meshlambert_frag:DM,meshmatcap_vert:UM,meshmatcap_frag:FM,meshnormal_vert:NM,meshnormal_frag:BM,meshphong_vert:zM,meshphong_frag:kM,meshphysical_vert:OM,meshphysical_frag:HM,meshtoon_vert:VM,meshtoon_frag:GM,points_vert:WM,points_frag:qM,shadow_vert:XM,shadow_frag:ZM,sprite_vert:YM,sprite_frag:KM},Nt={common:{diffuse:{value:new un(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zn},alphaMap:{value:null},alphaMapTransform:{value:new zn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zn}},envmap:{envMap:{value:null},envMapRotation:{value:new zn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zn},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new un(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new un(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zn},alphaTest:{value:0},uvTransform:{value:new zn}},sprite:{diffuse:{value:new un(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zn},alphaMap:{value:null},alphaMapTransform:{value:new zn},alphaTest:{value:0}}},da={basic:{uniforms:kr([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:Gn.meshbasic_vert,fragmentShader:Gn.meshbasic_frag},lambert:{uniforms:kr([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new un(0)}}]),vertexShader:Gn.meshlambert_vert,fragmentShader:Gn.meshlambert_frag},phong:{uniforms:kr([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new un(0)},specular:{value:new un(1118481)},shininess:{value:30}}]),vertexShader:Gn.meshphong_vert,fragmentShader:Gn.meshphong_frag},standard:{uniforms:kr([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new un(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gn.meshphysical_vert,fragmentShader:Gn.meshphysical_frag},toon:{uniforms:kr([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new un(0)}}]),vertexShader:Gn.meshtoon_vert,fragmentShader:Gn.meshtoon_frag},matcap:{uniforms:kr([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:Gn.meshmatcap_vert,fragmentShader:Gn.meshmatcap_frag},points:{uniforms:kr([Nt.points,Nt.fog]),vertexShader:Gn.points_vert,fragmentShader:Gn.points_frag},dashed:{uniforms:kr([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gn.linedashed_vert,fragmentShader:Gn.linedashed_frag},depth:{uniforms:kr([Nt.common,Nt.displacementmap]),vertexShader:Gn.depth_vert,fragmentShader:Gn.depth_frag},normal:{uniforms:kr([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:Gn.meshnormal_vert,fragmentShader:Gn.meshnormal_frag},sprite:{uniforms:kr([Nt.sprite,Nt.fog]),vertexShader:Gn.sprite_vert,fragmentShader:Gn.sprite_frag},background:{uniforms:{uvTransform:{value:new zn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gn.background_vert,fragmentShader:Gn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zn}},vertexShader:Gn.backgroundCube_vert,fragmentShader:Gn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gn.cube_vert,fragmentShader:Gn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gn.equirect_vert,fragmentShader:Gn.equirect_frag},distanceRGBA:{uniforms:kr([Nt.common,Nt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gn.distanceRGBA_vert,fragmentShader:Gn.distanceRGBA_frag},shadow:{uniforms:kr([Nt.lights,Nt.fog,{color:{value:new un(0)},opacity:{value:1}}]),vertexShader:Gn.shadow_vert,fragmentShader:Gn.shadow_frag}};da.physical={uniforms:kr([da.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zn},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zn},sheen:{value:0},sheenColor:{value:new un(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zn},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zn},attenuationDistance:{value:0},attenuationColor:{value:new un(0)},specularColor:{value:new un(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zn},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zn}}]),vertexShader:Gn.meshphysical_vert,fragmentShader:Gn.meshphysical_frag};var fd={r:0,b:0,g:0},sl=new es,$M=new vi;function JM(i,e,t,n,r,s,a){let o=new un(0),u=s===!0?0:1,c,p,g=null,_=0,x=null;function v(F){let I=F.isScene===!0?F.background:null;return I&&I.isTexture&&(I=(F.backgroundBlurriness>0?t:e).get(I)),I}function R(F){let I=!1,j=v(F);j===null?y(o,u):j&&j.isColor&&(y(j,1),I=!0);let q=i.xr.getEnvironmentBlendMode();q==="additive"?n.buffers.color.setClear(0,0,0,1,a):q==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||I)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(F,I){let j=v(I);j&&(j.isCubeTexture||j.mapping===gu)?(p===void 0&&(p=new kn(new ua(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:rl(da.backgroundCube.uniforms),vertexShader:da.backgroundCube.vertexShader,fragmentShader:da.backgroundCube.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(q,Q,ee){this.matrixWorld.copyPosition(ee.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),sl.copy(I.backgroundRotation),sl.x*=-1,sl.y*=-1,sl.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(sl.y*=-1,sl.z*=-1),p.material.uniforms.envMap.value=j,p.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4($M.makeRotationFromEuler(sl)),p.material.toneMapped=ri.getTransfer(j.colorSpace)!==pi,(g!==j||_!==j.version||x!==i.toneMapping)&&(p.material.needsUpdate=!0,g=j,_=j.version,x=i.toneMapping),p.layers.enableAll(),F.unshift(p,p.geometry,p.material,0,0,null)):j&&j.isTexture&&(c===void 0&&(c=new kn(new nr(2,2),new In({name:"BackgroundMaterial",uniforms:rl(da.background.uniforms),vertexShader:da.background.vertexShader,fragmentShader:da.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=j,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.toneMapped=ri.getTransfer(j.colorSpace)!==pi,j.matrixAutoUpdate===!0&&j.updateMatrix(),c.material.uniforms.uvTransform.value.copy(j.matrix),(g!==j||_!==j.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,g=j,_=j.version,x=i.toneMapping),c.layers.enableAll(),F.unshift(c,c.geometry,c.material,0,0,null))}function y(F,I){F.getRGB(fd,B0(i)),n.buffers.color.setClear(fd.r,fd.g,fd.b,I,a)}function W(){p!==void 0&&(p.geometry.dispose(),p.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(F,I=1){o.set(F),u=I,y(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(F){u=F,y(o,u)},render:R,addToRenderList:E,dispose:W}}function QM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=_(null),s=r,a=!1;function o(P,J,G,me,be){let ke=!1,_e=g(me,G,J);s!==_e&&(s=_e,c(s.object)),ke=x(P,me,G,be),ke&&v(P,me,G,be),be!==null&&e.update(be,i.ELEMENT_ARRAY_BUFFER),(ke||a)&&(a=!1,I(P,J,G,me),be!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(be).buffer))}function u(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function p(P){return i.deleteVertexArray(P)}function g(P,J,G){let me=G.wireframe===!0,be=n[P.id];be===void 0&&(be={},n[P.id]=be);let ke=be[J.id];ke===void 0&&(ke={},be[J.id]=ke);let _e=ke[me];return _e===void 0&&(_e=_(u()),ke[me]=_e),_e}function _(P){let J=[],G=[],me=[];for(let be=0;be<t;be++)J[be]=0,G[be]=0,me[be]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:G,attributeDivisors:me,object:P,attributes:{},index:null}}function x(P,J,G,me){let be=s.attributes,ke=J.attributes,_e=0,je=G.getAttributes();for(let fe in je)if(je[fe].location>=0){let dt=be[fe],Ct=ke[fe];if(Ct===void 0&&(fe==="instanceMatrix"&&P.instanceMatrix&&(Ct=P.instanceMatrix),fe==="instanceColor"&&P.instanceColor&&(Ct=P.instanceColor)),dt===void 0||dt.attribute!==Ct||Ct&&dt.data!==Ct.data)return!0;_e++}return s.attributesNum!==_e||s.index!==me}function v(P,J,G,me){let be={},ke=J.attributes,_e=0,je=G.getAttributes();for(let fe in je)if(je[fe].location>=0){let dt=ke[fe];dt===void 0&&(fe==="instanceMatrix"&&P.instanceMatrix&&(dt=P.instanceMatrix),fe==="instanceColor"&&P.instanceColor&&(dt=P.instanceColor));let Ct={};Ct.attribute=dt,dt&&dt.data&&(Ct.data=dt.data),be[fe]=Ct,_e++}s.attributes=be,s.attributesNum=_e,s.index=me}function R(){let P=s.newAttributes;for(let J=0,G=P.length;J<G;J++)P[J]=0}function E(P){y(P,0)}function y(P,J){let G=s.newAttributes,me=s.enabledAttributes,be=s.attributeDivisors;G[P]=1,me[P]===0&&(i.enableVertexAttribArray(P),me[P]=1),be[P]!==J&&(i.vertexAttribDivisor(P,J),be[P]=J)}function W(){let P=s.newAttributes,J=s.enabledAttributes;for(let G=0,me=J.length;G<me;G++)J[G]!==P[G]&&(i.disableVertexAttribArray(G),J[G]=0)}function F(P,J,G,me,be,ke,_e){_e===!0?i.vertexAttribIPointer(P,J,G,be,ke):i.vertexAttribPointer(P,J,G,me,be,ke)}function I(P,J,G,me){R();let be=me.attributes,ke=G.getAttributes(),_e=J.defaultAttributeValues;for(let je in ke){let fe=ke[je];if(fe.location>=0){let wt=be[je];if(wt===void 0&&(je==="instanceMatrix"&&P.instanceMatrix&&(wt=P.instanceMatrix),je==="instanceColor"&&P.instanceColor&&(wt=P.instanceColor)),wt!==void 0){let dt=wt.normalized,Ct=wt.itemSize,Zt=e.get(wt);if(Zt===void 0)continue;let Bn=Zt.buffer,Te=Zt.type,ot=Zt.bytesPerElement,qt=Te===i.INT||Te===i.UNSIGNED_INT||wt.gpuType===Df;if(wt.isInterleavedBufferAttribute){let _t=wt.data,Dt=_t.stride,_n=wt.offset;if(_t.isInstancedInterleavedBuffer){for(let pn=0;pn<fe.locationSize;pn++)y(fe.location+pn,_t.meshPerAttribute);P.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let pn=0;pn<fe.locationSize;pn++)E(fe.location+pn);i.bindBuffer(i.ARRAY_BUFFER,Bn);for(let pn=0;pn<fe.locationSize;pn++)F(fe.location+pn,Ct/fe.locationSize,Te,dt,Dt*ot,(_n+Ct/fe.locationSize*pn)*ot,qt)}else{if(wt.isInstancedBufferAttribute){for(let _t=0;_t<fe.locationSize;_t++)y(fe.location+_t,wt.meshPerAttribute);P.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let _t=0;_t<fe.locationSize;_t++)E(fe.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Bn);for(let _t=0;_t<fe.locationSize;_t++)F(fe.location+_t,Ct/fe.locationSize,Te,dt,Ct*ot,Ct/fe.locationSize*_t*ot,qt)}}else if(_e!==void 0){let dt=_e[je];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(fe.location,dt);break;case 3:i.vertexAttrib3fv(fe.location,dt);break;case 4:i.vertexAttrib4fv(fe.location,dt);break;default:i.vertexAttrib1fv(fe.location,dt)}}}}W()}function j(){ee();for(let P in n){let J=n[P];for(let G in J){let me=J[G];for(let be in me)p(me[be].object),delete me[be];delete J[G]}delete n[P]}}function q(P){if(n[P.id]===void 0)return;let J=n[P.id];for(let G in J){let me=J[G];for(let be in me)p(me[be].object),delete me[be];delete J[G]}delete n[P.id]}function Q(P){for(let J in n){let G=n[J];if(G[P.id]===void 0)continue;let me=G[P.id];for(let be in me)p(me[be].object),delete me[be];delete G[P.id]}}function ee(){D(),a=!0,s!==r&&(s=r,c(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:ee,resetDefaultState:D,dispose:j,releaseStatesOfGeometry:q,releaseStatesOfProgram:Q,initAttributes:R,enableAttribute:E,disableUnusedAttributes:W}}function jM(i,e,t){let n;function r(c){n=c}function s(c,p){i.drawArrays(n,c,p),t.update(p,n,1)}function a(c,p,g){g!==0&&(i.drawArraysInstanced(n,c,p,g),t.update(p,n,g))}function o(c,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,p,0,g);let x=0;for(let v=0;v<g;v++)x+=p[v];t.update(x,n,1)}function u(c,p,g,_){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<c.length;v++)a(c[v],p[v],_[v]);else{x.multiDrawArraysInstancedWEBGL(n,c,0,p,0,_,0,g);let v=0;for(let R=0;R<g;R++)v+=p[R]*_[R];t.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function eb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(Q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(Q){return!(Q!==ds&&n.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(Q){let ee=Q===zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(Q!==fa&&n.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&Q!==Ds&&!ee)}function u(Q){if(Q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";Q="mediump"}return Q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",p=u(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let g=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),E=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),W=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),j=v>0,q=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:x,maxVertexTextures:v,maxTextureSize:R,maxCubemapSize:E,maxAttributes:y,maxVertexUniforms:W,maxVaryings:F,maxFragmentUniforms:I,vertexTextures:j,maxSamples:q}}function tb(i){let e=this,t=null,n=0,r=!1,s=!1,a=new jr,o=new zn,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){let x=g.length!==0||_||n!==0||r;return r=_,n=g.length,x},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,_){t=p(g,_,0)},this.setState=function(g,_,x){let v=g.clippingPlanes,R=g.clipIntersection,E=g.clipShadows,y=i.get(g);if(!r||v===null||v.length===0||s&&!E)s?p(null):c();else{let W=s?0:n,F=W*4,I=y.clippingState||null;u.value=I,I=p(v,_,F,x);for(let j=0;j!==F;++j)I[j]=t[j];y.clippingState=I,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=W}};function c(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(g,_,x,v){let R=g!==null?g.length:0,E=null;if(R!==0){if(E=u.value,v!==!0||E===null){let y=x+R*4,W=_.matrixWorldInverse;o.getNormalMatrix(W),(E===null||E.length<y)&&(E=new Float32Array(y));for(let F=0,I=x;F!==R;++F,I+=4)a.copy(g[F]).applyMatrix4(W,o),a.normal.toArray(E,I),E[I+3]=a.constant}u.value=E,u.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,E}}function nb(i){let e=new WeakMap;function t(a,o){return o===Pf?a.mapping=el:o===If&&(a.mapping=tl),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Pf||o===If)if(e.has(a)){let u=e.get(a).texture;return t(u,a.mapping)}else{let u=a.image;if(u&&u.height>0){let c=new qh(u.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var tc=4,X1=[.125,.215,.35,.446,.526,.582],ll=20,V0=new Qo,Z1=new un,G0=null,W0=0,q0=0,X0=!1,ol=(1+Math.sqrt(5))/2,ec=1/ol,Y1=[new X(-ol,ec,0),new X(ol,ec,0),new X(-ec,0,ol),new X(ec,0,ol),new X(0,ol,-ec),new X(0,ol,ec),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],ic=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){G0=this._renderer.getRenderTarget(),W0=this._renderer.getActiveCubeFace(),q0=this._renderer.getActiveMipmapLevel(),X0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=J1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(G0,W0,q0),this._renderer.xr.enabled=X0,e.scissorTest=!1,dd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===el||e.mapping===tl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),G0=this._renderer.getRenderTarget(),W0=this._renderer.getActiveCubeFace(),q0=this._renderer.getActiveMipmapLevel(),X0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ts,minFilter:Ts,generateMipmaps:!1,type:zr,format:ds,colorSpace:Wo,depthBuffer:!1},r=K1(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=K1(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ib(s)),this._blurMaterial=rb(s,e,t)}return r}_compileMaterial(e){let t=new kn(this._lodPlanes[0],e);this._renderer.compile(t,V0)}_sceneToCubeUV(e,t,n,r){let o=new Rr(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,_=p.toneMapping;p.getClearColor(Z1),p.toneMapping=Fa,p.autoClear=!1;let x=new Br({name:"PMREM.Background",side:lr,depthWrite:!1,depthTest:!1}),v=new kn(new ua,x),R=!1,E=e.background;E?E.isColor&&(x.color.copy(E),e.background=null,R=!0):(x.color.copy(Z1),R=!0);for(let y=0;y<6;y++){let W=y%3;W===0?(o.up.set(0,u[y],0),o.lookAt(c[y],0,0)):W===1?(o.up.set(0,0,u[y]),o.lookAt(0,c[y],0)):(o.up.set(0,u[y],0),o.lookAt(0,0,c[y]));let F=this._cubeSize;dd(r,W*F,y>2?F:0,F,F),p.setRenderTarget(r),R&&p.render(v,o),p.render(e,o)}v.geometry.dispose(),v.material.dispose(),p.toneMapping=_,p.autoClear=g,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===el||e.mapping===tl;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=J1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$1());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new kn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let u=this._cubeSize;dd(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,V0)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Y1[(r-s-1)%Y1.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let u=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,g=new kn(this._lodPlanes[r],c),_=c.uniforms,x=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*x):2*Math.PI/(2*ll-1),R=s/v,E=isFinite(s)?1+Math.floor(p*R):ll;E>ll&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${ll}`);let y=[],W=0;for(let Q=0;Q<ll;++Q){let ee=Q/R,D=Math.exp(-ee*ee/2);y.push(D),Q===0?W+=D:Q<E&&(W+=2*D)}for(let Q=0;Q<y.length;Q++)y[Q]=y[Q]/W;_.envMap.value=e.texture,_.samples.value=E,_.weights.value=y,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:F}=this;_.dTheta.value=v,_.mipInt.value=F-n;let I=this._sizeLods[r],j=3*I*(r>F-tc?r-F+tc:0),q=4*(this._cubeSize-I);dd(t,j,q,3*I,2*I),u.setRenderTarget(t),u.render(g,V0)}};function ib(i){let e=[],t=[],n=[],r=i,s=i-tc+1+X1.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let u=1/o;a>i-tc?u=X1[a-i+tc-1]:a===0&&(u=0),n.push(u);let c=1/(o-2),p=-c,g=1+c,_=[p,p,g,p,g,g,p,p,g,g,p,g],x=6,v=6,R=3,E=2,y=1,W=new Float32Array(R*v*x),F=new Float32Array(E*v*x),I=new Float32Array(y*v*x);for(let q=0;q<x;q++){let Q=q%3*2/3-1,ee=q>2?0:-1,D=[Q,ee,0,Q+2/3,ee,0,Q+2/3,ee+1,0,Q,ee,0,Q+2/3,ee+1,0,Q,ee+1,0];W.set(D,R*v*q),F.set(_,E*v*q);let P=[q,q,q,q,q,q];I.set(P,y*v*q)}let j=new ai;j.setAttribute("position",new nn(W,R)),j.setAttribute("uv",new nn(F,E)),j.setAttribute("faceIndex",new nn(I,y)),e.push(j),r>tc&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function K1(i,e,t){let n=new or(i,e,t);return n.texture.mapping=gu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dd(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function rb(i,e,t){let n=new Float32Array(ll),r=new X(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:ll,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:nm(),fragmentShader:`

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
		`,blending:$s,depthTest:!1,depthWrite:!1})}function $1(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nm(),fragmentShader:`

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
		`,blending:$s,depthTest:!1,depthWrite:!1})}function J1(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$s,depthTest:!1,depthWrite:!1})}function nm(){return`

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
	`}function sb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let u=o.mapping,c=u===Pf||u===If,p=u===el||u===tl;if(c||p){let g=e.get(o),_=g!==void 0?g.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return t===null&&(t=new ic(i)),g=c?t.fromEquirectangular(o,g):t.fromCubemap(o,g),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),g.texture;if(g!==void 0)return g.texture;{let x=o.image;return c&&x&&x.height>0||p&&x&&r(x)?(t===null&&(t=new ic(i)),g=c?t.fromEquirectangular(o):t.fromCubemap(o),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),o.addEventListener("dispose",s),g.texture):null}}}return o}function r(o){let u=0,c=6;for(let p=0;p<c;p++)o[p]!==void 0&&u++;return u===c}function s(o){let u=o.target;u.removeEventListener("dispose",s);let c=e.get(u);c!==void 0&&(e.delete(u),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ab(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&il("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ob(i,e,t,n){let r={},s=new WeakMap;function a(g){let _=g.target;_.index!==null&&e.remove(_.index);for(let v in _.attributes)e.remove(_.attributes[v]);_.removeEventListener("dispose",a),delete r[_.id];let x=s.get(_);x&&(e.remove(x),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(g,_){return r[_.id]===!0||(_.addEventListener("dispose",a),r[_.id]=!0,t.memory.geometries++),_}function u(g){let _=g.attributes;for(let x in _)e.update(_[x],i.ARRAY_BUFFER)}function c(g){let _=[],x=g.index,v=g.attributes.position,R=0;if(x!==null){let W=x.array;R=x.version;for(let F=0,I=W.length;F<I;F+=3){let j=W[F+0],q=W[F+1],Q=W[F+2];_.push(j,q,q,Q,Q,j)}}else if(v!==void 0){let W=v.array;R=v.version;for(let F=0,I=W.length/3-1;F<I;F+=3){let j=F+0,q=F+1,Q=F+2;_.push(j,q,q,Q,Q,j)}}else return;let E=new(N0(_)?Yc:Zc)(_,1);E.version=R;let y=s.get(g);y&&e.remove(y),s.set(g,E)}function p(g){let _=s.get(g);if(_){let x=g.index;x!==null&&_.version<x.version&&c(g)}else c(g);return s.get(g)}return{get:o,update:u,getWireframeAttribute:p}}function lb(i,e,t){let n;function r(_){n=_}let s,a;function o(_){s=_.type,a=_.bytesPerElement}function u(_,x){i.drawElements(n,x,s,_*a),t.update(x,n,1)}function c(_,x,v){v!==0&&(i.drawElementsInstanced(n,x,s,_*a,v),t.update(x,n,v))}function p(_,x,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,s,_,0,v);let E=0;for(let y=0;y<v;y++)E+=x[y];t.update(E,n,1)}function g(_,x,v,R){if(v===0)return;let E=e.get("WEBGL_multi_draw");if(E===null)for(let y=0;y<_.length;y++)c(_[y]/a,x[y],R[y]);else{E.multiDrawElementsInstancedWEBGL(n,x,0,s,_,0,R,0,v);let y=0;for(let W=0;W<v;W++)y+=x[W]*R[W];t.update(y,n,1)}}this.setMode=r,this.setIndex=o,this.render=u,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=g}function cb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ub(i,e,t){let n=new WeakMap,r=new ni;function s(a,o,u){let c=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=p!==void 0?p.length:0,_=n.get(o);if(_===void 0||_.count!==g){let D=function(){Q.dispose(),n.delete(o),o.removeEventListener("dispose",D)};_!==void 0&&_.texture.dispose();let x=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,E=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],W=o.morphAttributes.color||[],F=0;x===!0&&(F=1),v===!0&&(F=2),R===!0&&(F=3);let I=o.attributes.position.count*F,j=1;I>e.maxTextureSize&&(j=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let q=new Float32Array(I*j*4*g),Q=new Xc(q,I,j,g);Q.type=Ds,Q.needsUpdate=!0;let ee=F*4;for(let P=0;P<g;P++){let J=E[P],G=y[P],me=W[P],be=I*j*4*P;for(let ke=0;ke<J.count;ke++){let _e=ke*ee;x===!0&&(r.fromBufferAttribute(J,ke),q[be+_e+0]=r.x,q[be+_e+1]=r.y,q[be+_e+2]=r.z,q[be+_e+3]=0),v===!0&&(r.fromBufferAttribute(G,ke),q[be+_e+4]=r.x,q[be+_e+5]=r.y,q[be+_e+6]=r.z,q[be+_e+7]=0),R===!0&&(r.fromBufferAttribute(me,ke),q[be+_e+8]=r.x,q[be+_e+9]=r.y,q[be+_e+10]=r.z,q[be+_e+11]=me.itemSize===4?r.w:1)}}_={count:g,texture:Q,size:new lt(I,j)},n.set(o,_),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let R=0;R<c.length;R++)x+=c[R];let v=o.morphTargetsRelative?1:1-x;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",c)}u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:s}}function hb(i,e,t,n){let r=new WeakMap;function s(u){let c=n.render.frame,p=u.geometry,g=e.get(u,p);if(r.get(g)!==c&&(e.update(g),r.set(g,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),r.get(u)!==c&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){let _=u.skeleton;r.get(_)!==c&&(_.update(),r.set(_,c))}return g}function a(){r=new WeakMap}function o(u){let c=u.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var gv=new pr,Q1=new jc(1,1),vv=new Xc,xv=new Gh,_v=new $c,j1=[],ev=[],tv=new Float32Array(16),nv=new Float32Array(9),iv=new Float32Array(4);function rc(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=j1[r];if(s===void 0&&(s=new Float32Array(r),j1[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function mr(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gr(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gd(i,e){let t=ev[e];t===void 0&&(t=new Int32Array(e),ev[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mr(t,e))return;i.uniform2fv(this.addr,e),gr(t,e)}}function pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mr(t,e))return;i.uniform3fv(this.addr,e),gr(t,e)}}function mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mr(t,e))return;i.uniform4fv(this.addr,e),gr(t,e)}}function gb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mr(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gr(t,e)}else{if(mr(t,n))return;iv.set(n),i.uniformMatrix2fv(this.addr,!1,iv),gr(t,n)}}function vb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mr(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gr(t,e)}else{if(mr(t,n))return;nv.set(n),i.uniformMatrix3fv(this.addr,!1,nv),gr(t,n)}}function xb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mr(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gr(t,e)}else{if(mr(t,n))return;tv.set(n),i.uniformMatrix4fv(this.addr,!1,tv),gr(t,n)}}function _b(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mr(t,e))return;i.uniform2iv(this.addr,e),gr(t,e)}}function Mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mr(t,e))return;i.uniform3iv(this.addr,e),gr(t,e)}}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mr(t,e))return;i.uniform4iv(this.addr,e),gr(t,e)}}function Sb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mr(t,e))return;i.uniform2uiv(this.addr,e),gr(t,e)}}function wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mr(t,e))return;i.uniform3uiv(this.addr,e),gr(t,e)}}function Tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mr(t,e))return;i.uniform4uiv(this.addr,e),gr(t,e)}}function Ab(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Q1.compareFunction=U0,s=Q1):s=gv,t.setTexture2D(e||s,r)}function Rb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||xv,r)}function Cb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||_v,r)}function Pb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||vv,r)}function Ib(i){switch(i){case 5126:return fb;case 35664:return db;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return vb;case 35676:return xb;case 5124:case 35670:return _b;case 35667:case 35671:return yb;case 35668:case 35672:return Mb;case 35669:case 35673:return bb;case 5125:return Sb;case 36294:return Eb;case 36295:return wb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return Rb;case 35680:case 36300:case 36308:case 36293:return Cb;case 36289:case 36303:case 36311:case 36292:return Pb}}function Lb(i,e){i.uniform1fv(this.addr,e)}function Db(i,e){let t=rc(e,this.size,2);i.uniform2fv(this.addr,t)}function Ub(i,e){let t=rc(e,this.size,3);i.uniform3fv(this.addr,t)}function Fb(i,e){let t=rc(e,this.size,4);i.uniform4fv(this.addr,t)}function Nb(i,e){let t=rc(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bb(i,e){let t=rc(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zb(i,e){let t=rc(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kb(i,e){i.uniform1iv(this.addr,e)}function Ob(i,e){i.uniform2iv(this.addr,e)}function Hb(i,e){i.uniform3iv(this.addr,e)}function Vb(i,e){i.uniform4iv(this.addr,e)}function Gb(i,e){i.uniform1uiv(this.addr,e)}function Wb(i,e){i.uniform2uiv(this.addr,e)}function qb(i,e){i.uniform3uiv(this.addr,e)}function Xb(i,e){i.uniform4uiv(this.addr,e)}function Zb(i,e,t){let n=this.cache,r=e.length,s=gd(t,r);mr(n,s)||(i.uniform1iv(this.addr,s),gr(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||gv,s[a])}function Yb(i,e,t){let n=this.cache,r=e.length,s=gd(t,r);mr(n,s)||(i.uniform1iv(this.addr,s),gr(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||xv,s[a])}function Kb(i,e,t){let n=this.cache,r=e.length,s=gd(t,r);mr(n,s)||(i.uniform1iv(this.addr,s),gr(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||_v,s[a])}function $b(i,e,t){let n=this.cache,r=e.length,s=gd(t,r);mr(n,s)||(i.uniform1iv(this.addr,s),gr(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||vv,s[a])}function Jb(i){switch(i){case 5126:return Lb;case 35664:return Db;case 35665:return Ub;case 35666:return Fb;case 35674:return Nb;case 35675:return Bb;case 35676:return zb;case 5124:case 35670:return kb;case 35667:case 35671:return Ob;case 35668:case 35672:return Hb;case 35669:case 35673:return Vb;case 5125:return Gb;case 36294:return Wb;case 36295:return qb;case 36296:return Xb;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return Kb;case 36289:case 36303:case 36311:case 36292:return $b}}var Y0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ib(t.type)}},K0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jb(t.type)}},$0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Z0=/(\w+)(\])?(\[|\.)?/g;function rv(i,e){i.seq.push(e),i.map[e.id]=e}function Qb(i,e,t){let n=i.name,r=n.length;for(Z0.lastIndex=0;;){let s=Z0.exec(n),a=Z0.lastIndex,o=s[1],u=s[2]==="]",c=s[3];if(u&&(o=o|0),c===void 0||c==="["&&a+2===r){rv(t,c===void 0?new Y0(o,i,e):new K0(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new $0(o),rv(t,g)),t=g}}}var nc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Qb(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function sv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jb=37297,eS=0;function tS(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var av=new zn;function nS(i){ri._getMatrix(av,ri.workingColorSpace,i);let e=`mat3( ${av.elements.map(t=>t.toFixed(4))} )`;switch(ri.getTransfer(i)){case Gc:return[e,"LinearTransferOETF"];case pi:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ov(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+tS(i.getShaderSource(e),a)}else return r}function iS(i,e){let t=nS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rS(i,e){let t;switch(e){case wf:t="Linear";break;case Tf:t="Reinhard";break;case Af:t="Cineon";break;case Rf:t="ACESFilmic";break;case Cf:t="AgX";break;case Jl:t="Neutral";break;case w1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pd=new X;function sS(){ri.getLuminanceCoefficients(pd);let i=pd.x.toFixed(4),e=pd.y.toFixed(4),t=pd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Su).join(`
`)}function oS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Su(i){return i!==""}function lv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cS=/^[ \t]*#include +<([\w\d./]+)>/gm;function J0(i){return i.replace(cS,hS)}var uS=new Map;function hS(i,e){let t=Gn[e];if(t===void 0){let n=uS.get(e);if(n!==void 0)t=Gn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return J0(t)}var fS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uv(i){return i.replace(fS,dS)}function dS(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function pS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===x0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ha&&(e="SHADOWMAP_TYPE_VSM"),e}function mS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case el:case tl:e="ENVMAP_TYPE_CUBE";break;case gu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gS(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===tl&&(e="ENVMAP_MODE_REFRACTION"),e}function vS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case M0:e="ENVMAP_BLENDING_MULTIPLY";break;case S1:e="ENVMAP_BLENDING_MIX";break;case E1:e="ENVMAP_BLENDING_ADD";break}return e}function xS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _S(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,u=pS(t),c=mS(t),p=gS(t),g=vS(t),_=xS(t),x=aS(t),v=oS(s),R=r.createProgram(),E,y,W=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Su).join(`
`),E.length>0&&(E+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Su).join(`
`),y.length>0&&(y+=`
`)):(E=[hv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Su).join(`
`),y=[hv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fa?"#define TONE_MAPPING":"",t.toneMapping!==Fa?Gn.tonemapping_pars_fragment:"",t.toneMapping!==Fa?rS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Gn.colorspace_pars_fragment,iS("linearToOutputTexel",t.outputColorSpace),sS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Su).join(`
`)),a=J0(a),a=lv(a,t),a=cv(a,t),o=J0(o),o=lv(o,t),o=cv(o,t),a=uv(a),o=uv(o),t.isRawShaderMaterial!==!0&&(W=`#version 300 es
`,E=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,y=["#define varying in",t.glslVersion===F0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===F0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let F=W+E+a,I=W+y+o,j=sv(r,r.VERTEX_SHADER,F),q=sv(r,r.FRAGMENT_SHADER,I);r.attachShader(R,j),r.attachShader(R,q),t.index0AttributeName!==void 0?r.bindAttribLocation(R,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(R,0,"position"),r.linkProgram(R);function Q(J){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(R).trim(),me=r.getShaderInfoLog(j).trim(),be=r.getShaderInfoLog(q).trim(),ke=!0,_e=!0;if(r.getProgramParameter(R,r.LINK_STATUS)===!1)if(ke=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,R,j,q);else{let je=ov(r,j,"vertex"),fe=ov(r,q,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(R,r.VALIDATE_STATUS)+`

Material Name: `+J.name+`
Material Type: `+J.type+`

Program Info Log: `+G+`
`+je+`
`+fe)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(me===""||be==="")&&(_e=!1);_e&&(J.diagnostics={runnable:ke,programLog:G,vertexShader:{log:me,prefix:E},fragmentShader:{log:be,prefix:y}})}r.deleteShader(j),r.deleteShader(q),ee=new nc(r,R),D=lS(r,R)}let ee;this.getUniforms=function(){return ee===void 0&&Q(this),ee};let D;this.getAttributes=function(){return D===void 0&&Q(this),D};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(R,jb)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eS++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=j,this.fragmentShader=q,this}var yS=0,Q0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new j0(e),t.set(e,n)),n}},j0=class{constructor(e){this.id=yS++,this.code=e,this.usedTimes=0}};function MS(i,e,t,n,r,s,a){let o=new Vl,u=new Q0,c=new Set,p=[],g=r.logarithmicDepthBuffer,_=r.vertexTextures,x=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(D){return c.add(D),D===0?"uv":`uv${D}`}function E(D,P,J,G,me){let be=G.fog,ke=me.geometry,_e=D.isMeshStandardMaterial?G.environment:null,je=(D.isMeshStandardMaterial?t:e).get(D.envMap||_e),fe=je&&je.mapping===gu?je.image.height:null,wt=v[D.type];D.precision!==null&&(x=r.getMaxPrecision(D.precision),x!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",x,"instead."));let dt=ke.morphAttributes.position||ke.morphAttributes.normal||ke.morphAttributes.color,Ct=dt!==void 0?dt.length:0,Zt=0;ke.morphAttributes.position!==void 0&&(Zt=1),ke.morphAttributes.normal!==void 0&&(Zt=2),ke.morphAttributes.color!==void 0&&(Zt=3);let Bn,Te,ot,qt;if(wt){let qn=da[wt];Bn=qn.vertexShader,Te=qn.fragmentShader}else Bn=D.vertexShader,Te=D.fragmentShader,u.update(D),ot=u.getVertexShaderID(D),qt=u.getFragmentShaderID(D);let _t=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),_n=me.isInstancedMesh===!0,pn=me.isBatchedMesh===!0,ei=!!D.map,He=!!D.matcap,pe=!!je,O=!!D.aoMap,Jt=!!D.lightMap,st=!!D.bumpMap,Ht=!!D.normalMap,yt=!!D.displacementMap,Vt=!!D.emissiveMap,St=!!D.metalnessMap,N=!!D.roughnessMap,A=D.anisotropy>0,de=D.clearcoat>0,Be=D.dispersion>0,ze=D.iridescence>0,Oe=D.sheen>0,Qe=D.transmission>0,ft=A&&!!D.anisotropyMap,Et=de&&!!D.clearcoatMap,Ln=de&&!!D.clearcoatNormalMap,ct=de&&!!D.clearcoatRoughnessMap,Gt=ze&&!!D.iridescenceMap,Wt=ze&&!!D.iridescenceThicknessMap,zt=Oe&&!!D.sheenColorMap,gt=Oe&&!!D.sheenRoughnessMap,Pn=!!D.specularMap,Yt=!!D.specularColorMap,oi=!!D.specularIntensityMap,le=Qe&&!!D.transmissionMap,pt=Qe&&!!D.thicknessMap,Pe=!!D.gradientMap,Ge=!!D.alphaMap,mt=D.alphaTest>0,bt=!!D.alphaHash,rt=!!D.extensions,Wn=Fa;D.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Wn=i.toneMapping);let xi={shaderID:wt,shaderType:D.type,shaderName:D.name,vertexShader:Bn,fragmentShader:Te,defines:D.defines,customVertexShaderID:ot,customFragmentShaderID:qt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:x,batching:pn,batchingColor:pn&&me._colorsTexture!==null,instancing:_n,instancingColor:_n&&me.instanceColor!==null,instancingMorph:_n&&me.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Wo,alphaToCoverage:!!D.alphaToCoverage,map:ei,matcap:He,envMap:pe,envMapMode:pe&&je.mapping,envMapCubeUVHeight:fe,aoMap:O,lightMap:Jt,bumpMap:st,normalMap:Ht,displacementMap:_&&yt,emissiveMap:Vt,normalMapObjectSpace:Ht&&D.normalMapType===C1,normalMapTangentSpace:Ht&&D.normalMapType===D0,metalnessMap:St,roughnessMap:N,anisotropy:A,anisotropyMap:ft,clearcoat:de,clearcoatMap:Et,clearcoatNormalMap:Ln,clearcoatRoughnessMap:ct,dispersion:Be,iridescence:ze,iridescenceMap:Gt,iridescenceThicknessMap:Wt,sheen:Oe,sheenColorMap:zt,sheenRoughnessMap:gt,specularMap:Pn,specularColorMap:Yt,specularIntensityMap:oi,transmission:Qe,transmissionMap:le,thicknessMap:pt,gradientMap:Pe,opaque:D.transparent===!1&&D.blending===Ho&&D.alphaToCoverage===!1,alphaMap:Ge,alphaTest:mt,alphaHash:bt,combine:D.combine,mapUv:ei&&R(D.map.channel),aoMapUv:O&&R(D.aoMap.channel),lightMapUv:Jt&&R(D.lightMap.channel),bumpMapUv:st&&R(D.bumpMap.channel),normalMapUv:Ht&&R(D.normalMap.channel),displacementMapUv:yt&&R(D.displacementMap.channel),emissiveMapUv:Vt&&R(D.emissiveMap.channel),metalnessMapUv:St&&R(D.metalnessMap.channel),roughnessMapUv:N&&R(D.roughnessMap.channel),anisotropyMapUv:ft&&R(D.anisotropyMap.channel),clearcoatMapUv:Et&&R(D.clearcoatMap.channel),clearcoatNormalMapUv:Ln&&R(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&R(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&R(D.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&R(D.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&R(D.sheenColorMap.channel),sheenRoughnessMapUv:gt&&R(D.sheenRoughnessMap.channel),specularMapUv:Pn&&R(D.specularMap.channel),specularColorMapUv:Yt&&R(D.specularColorMap.channel),specularIntensityMapUv:oi&&R(D.specularIntensityMap.channel),transmissionMapUv:le&&R(D.transmissionMap.channel),thicknessMapUv:pt&&R(D.thicknessMap.channel),alphaMapUv:Ge&&R(D.alphaMap.channel),vertexTangents:!!ke.attributes.tangent&&(Ht||A),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ke.attributes.color&&ke.attributes.color.itemSize===4,pointsUvs:me.isPoints===!0&&!!ke.attributes.uv&&(ei||Ge),fog:!!be,useFog:D.fog===!0,fogExp2:!!be&&be.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Dt,skinning:me.isSkinnedMesh===!0,morphTargets:ke.morphAttributes.position!==void 0,morphNormals:ke.morphAttributes.normal!==void 0,morphColors:ke.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Zt,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:D.dithering,shadowMapEnabled:i.shadowMap.enabled&&J.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wn,decodeVideoTexture:ei&&D.map.isVideoTexture===!0&&ri.getTransfer(D.map.colorSpace)===pi,decodeVideoTextureEmissive:Vt&&D.emissiveMap.isVideoTexture===!0&&ri.getTransfer(D.emissiveMap.colorSpace)===pi,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Gi,flipSided:D.side===lr,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:rt&&D.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&D.extensions.multiDraw===!0||pn)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return xi.vertexUv1s=c.has(1),xi.vertexUv2s=c.has(2),xi.vertexUv3s=c.has(3),c.clear(),xi}function y(D){let P=[];if(D.shaderID?P.push(D.shaderID):(P.push(D.customVertexShaderID),P.push(D.customFragmentShaderID)),D.defines!==void 0)for(let J in D.defines)P.push(J),P.push(D.defines[J]);return D.isRawShaderMaterial===!1&&(W(P,D),F(P,D),P.push(i.outputColorSpace)),P.push(D.customProgramCacheKey),P.join()}function W(D,P){D.push(P.precision),D.push(P.outputColorSpace),D.push(P.envMapMode),D.push(P.envMapCubeUVHeight),D.push(P.mapUv),D.push(P.alphaMapUv),D.push(P.lightMapUv),D.push(P.aoMapUv),D.push(P.bumpMapUv),D.push(P.normalMapUv),D.push(P.displacementMapUv),D.push(P.emissiveMapUv),D.push(P.metalnessMapUv),D.push(P.roughnessMapUv),D.push(P.anisotropyMapUv),D.push(P.clearcoatMapUv),D.push(P.clearcoatNormalMapUv),D.push(P.clearcoatRoughnessMapUv),D.push(P.iridescenceMapUv),D.push(P.iridescenceThicknessMapUv),D.push(P.sheenColorMapUv),D.push(P.sheenRoughnessMapUv),D.push(P.specularMapUv),D.push(P.specularColorMapUv),D.push(P.specularIntensityMapUv),D.push(P.transmissionMapUv),D.push(P.thicknessMapUv),D.push(P.combine),D.push(P.fogExp2),D.push(P.sizeAttenuation),D.push(P.morphTargetsCount),D.push(P.morphAttributeCount),D.push(P.numDirLights),D.push(P.numPointLights),D.push(P.numSpotLights),D.push(P.numSpotLightMaps),D.push(P.numHemiLights),D.push(P.numRectAreaLights),D.push(P.numDirLightShadows),D.push(P.numPointLightShadows),D.push(P.numSpotLightShadows),D.push(P.numSpotLightShadowsWithMaps),D.push(P.numLightProbes),D.push(P.shadowMapType),D.push(P.toneMapping),D.push(P.numClippingPlanes),D.push(P.numClipIntersection),D.push(P.depthPacking)}function F(D,P){o.disableAll(),P.supportsVertexTextures&&o.enable(0),P.instancing&&o.enable(1),P.instancingColor&&o.enable(2),P.instancingMorph&&o.enable(3),P.matcap&&o.enable(4),P.envMap&&o.enable(5),P.normalMapObjectSpace&&o.enable(6),P.normalMapTangentSpace&&o.enable(7),P.clearcoat&&o.enable(8),P.iridescence&&o.enable(9),P.alphaTest&&o.enable(10),P.vertexColors&&o.enable(11),P.vertexAlphas&&o.enable(12),P.vertexUv1s&&o.enable(13),P.vertexUv2s&&o.enable(14),P.vertexUv3s&&o.enable(15),P.vertexTangents&&o.enable(16),P.anisotropy&&o.enable(17),P.alphaHash&&o.enable(18),P.batching&&o.enable(19),P.dispersion&&o.enable(20),P.batchingColor&&o.enable(21),D.push(o.mask),o.disableAll(),P.fog&&o.enable(0),P.useFog&&o.enable(1),P.flatShading&&o.enable(2),P.logarithmicDepthBuffer&&o.enable(3),P.reverseDepthBuffer&&o.enable(4),P.skinning&&o.enable(5),P.morphTargets&&o.enable(6),P.morphNormals&&o.enable(7),P.morphColors&&o.enable(8),P.premultipliedAlpha&&o.enable(9),P.shadowMapEnabled&&o.enable(10),P.doubleSided&&o.enable(11),P.flipSided&&o.enable(12),P.useDepthPacking&&o.enable(13),P.dithering&&o.enable(14),P.transmission&&o.enable(15),P.sheen&&o.enable(16),P.opaque&&o.enable(17),P.pointsUvs&&o.enable(18),P.decodeVideoTexture&&o.enable(19),P.decodeVideoTextureEmissive&&o.enable(20),P.alphaToCoverage&&o.enable(21),D.push(o.mask)}function I(D){let P=v[D.type],J;if(P){let G=da[P];J=Ba.clone(G.uniforms)}else J=D.uniforms;return J}function j(D,P){let J;for(let G=0,me=p.length;G<me;G++){let be=p[G];if(be.cacheKey===P){J=be,++J.usedTimes;break}}return J===void 0&&(J=new _S(i,P,D,s),p.push(J)),J}function q(D){if(--D.usedTimes===0){let P=p.indexOf(D);p[P]=p[p.length-1],p.pop(),D.destroy()}}function Q(D){u.remove(D)}function ee(){u.dispose()}return{getParameters:E,getProgramCacheKey:y,getUniforms:I,acquireProgram:j,releaseProgram:q,releaseShaderCache:Q,programs:p,dispose:ee}}function bS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,u){i.get(a)[o]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function SS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dv(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(g,_,x,v,R,E){let y=i[e];return y===void 0?(y={id:g.id,object:g,geometry:_,material:x,groupOrder:v,renderOrder:g.renderOrder,z:R,group:E},i[e]=y):(y.id=g.id,y.object=g,y.geometry=_,y.material=x,y.groupOrder=v,y.renderOrder=g.renderOrder,y.z=R,y.group=E),e++,y}function o(g,_,x,v,R,E){let y=a(g,_,x,v,R,E);x.transmission>0?n.push(y):x.transparent===!0?r.push(y):t.push(y)}function u(g,_,x,v,R,E){let y=a(g,_,x,v,R,E);x.transmission>0?n.unshift(y):x.transparent===!0?r.unshift(y):t.unshift(y)}function c(g,_){t.length>1&&t.sort(g||SS),n.length>1&&n.sort(_||fv),r.length>1&&r.sort(_||fv)}function p(){for(let g=e,_=i.length;g<_;g++){let x=i[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:u,finish:p,sort:c}}function ES(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new dv,i.set(n,[a])):r>=s.length?(a=new dv,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function wS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new un};break;case"SpotLight":t={position:new X,direction:new X,color:new un,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new un,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new un,groundColor:new un};break;case"RectAreaLight":t={color:new un,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function TS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var AS=0;function RS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function CS(i){let e=new wS,t=TS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let r=new X,s=new vi,a=new vi;function o(c){let p=0,g=0,_=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let x=0,v=0,R=0,E=0,y=0,W=0,F=0,I=0,j=0,q=0,Q=0;c.sort(RS);for(let D=0,P=c.length;D<P;D++){let J=c[D],G=J.color,me=J.intensity,be=J.distance,ke=J.shadow&&J.shadow.map?J.shadow.map.texture:null;if(J.isAmbientLight)p+=G.r*me,g+=G.g*me,_+=G.b*me;else if(J.isLightProbe){for(let _e=0;_e<9;_e++)n.probe[_e].addScaledVector(J.sh.coefficients[_e],me);Q++}else if(J.isDirectionalLight){let _e=e.get(J);if(_e.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let je=J.shadow,fe=t.get(J);fe.shadowIntensity=je.intensity,fe.shadowBias=je.bias,fe.shadowNormalBias=je.normalBias,fe.shadowRadius=je.radius,fe.shadowMapSize=je.mapSize,n.directionalShadow[x]=fe,n.directionalShadowMap[x]=ke,n.directionalShadowMatrix[x]=J.shadow.matrix,W++}n.directional[x]=_e,x++}else if(J.isSpotLight){let _e=e.get(J);_e.position.setFromMatrixPosition(J.matrixWorld),_e.color.copy(G).multiplyScalar(me),_e.distance=be,_e.coneCos=Math.cos(J.angle),_e.penumbraCos=Math.cos(J.angle*(1-J.penumbra)),_e.decay=J.decay,n.spot[R]=_e;let je=J.shadow;if(J.map&&(n.spotLightMap[j]=J.map,j++,je.updateMatrices(J),J.castShadow&&q++),n.spotLightMatrix[R]=je.matrix,J.castShadow){let fe=t.get(J);fe.shadowIntensity=je.intensity,fe.shadowBias=je.bias,fe.shadowNormalBias=je.normalBias,fe.shadowRadius=je.radius,fe.shadowMapSize=je.mapSize,n.spotShadow[R]=fe,n.spotShadowMap[R]=ke,I++}R++}else if(J.isRectAreaLight){let _e=e.get(J);_e.color.copy(G).multiplyScalar(me),_e.halfWidth.set(J.width*.5,0,0),_e.halfHeight.set(0,J.height*.5,0),n.rectArea[E]=_e,E++}else if(J.isPointLight){let _e=e.get(J);if(_e.color.copy(J.color).multiplyScalar(J.intensity),_e.distance=J.distance,_e.decay=J.decay,J.castShadow){let je=J.shadow,fe=t.get(J);fe.shadowIntensity=je.intensity,fe.shadowBias=je.bias,fe.shadowNormalBias=je.normalBias,fe.shadowRadius=je.radius,fe.shadowMapSize=je.mapSize,fe.shadowCameraNear=je.camera.near,fe.shadowCameraFar=je.camera.far,n.pointShadow[v]=fe,n.pointShadowMap[v]=ke,n.pointShadowMatrix[v]=J.shadow.matrix,F++}n.point[v]=_e,v++}else if(J.isHemisphereLight){let _e=e.get(J);_e.skyColor.copy(J.color).multiplyScalar(me),_e.groundColor.copy(J.groundColor).multiplyScalar(me),n.hemi[y]=_e,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=_;let ee=n.hash;(ee.directionalLength!==x||ee.pointLength!==v||ee.spotLength!==R||ee.rectAreaLength!==E||ee.hemiLength!==y||ee.numDirectionalShadows!==W||ee.numPointShadows!==F||ee.numSpotShadows!==I||ee.numSpotMaps!==j||ee.numLightProbes!==Q)&&(n.directional.length=x,n.spot.length=R,n.rectArea.length=E,n.point.length=v,n.hemi.length=y,n.directionalShadow.length=W,n.directionalShadowMap.length=W,n.pointShadow.length=F,n.pointShadowMap.length=F,n.spotShadow.length=I,n.spotShadowMap.length=I,n.directionalShadowMatrix.length=W,n.pointShadowMatrix.length=F,n.spotLightMatrix.length=I+j-q,n.spotLightMap.length=j,n.numSpotLightShadowsWithMaps=q,n.numLightProbes=Q,ee.directionalLength=x,ee.pointLength=v,ee.spotLength=R,ee.rectAreaLength=E,ee.hemiLength=y,ee.numDirectionalShadows=W,ee.numPointShadows=F,ee.numSpotShadows=I,ee.numSpotMaps=j,ee.numLightProbes=Q,n.version=AS++)}function u(c,p){let g=0,_=0,x=0,v=0,R=0,E=p.matrixWorldInverse;for(let y=0,W=c.length;y<W;y++){let F=c[y];if(F.isDirectionalLight){let I=n.directional[g];I.direction.setFromMatrixPosition(F.matrixWorld),r.setFromMatrixPosition(F.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(E),g++}else if(F.isSpotLight){let I=n.spot[x];I.position.setFromMatrixPosition(F.matrixWorld),I.position.applyMatrix4(E),I.direction.setFromMatrixPosition(F.matrixWorld),r.setFromMatrixPosition(F.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(E),x++}else if(F.isRectAreaLight){let I=n.rectArea[v];I.position.setFromMatrixPosition(F.matrixWorld),I.position.applyMatrix4(E),a.identity(),s.copy(F.matrixWorld),s.premultiply(E),a.extractRotation(s),I.halfWidth.set(F.width*.5,0,0),I.halfHeight.set(0,F.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),v++}else if(F.isPointLight){let I=n.point[_];I.position.setFromMatrixPosition(F.matrixWorld),I.position.applyMatrix4(E),_++}else if(F.isHemisphereLight){let I=n.hemi[R];I.direction.setFromMatrixPosition(F.matrixWorld),I.direction.transformDirection(E),R++}}}return{setup:o,setupView:u,state:n}}function pv(i){let e=new CS(i),t=[],n=[];function r(p){c.camera=p,t.length=0,n.length=0}function s(p){t.push(p)}function a(p){n.push(p)}function o(){e.setup(t)}function u(p){e.setupView(t,p)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:u,pushLight:s,pushShadow:a}}function PS(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new pv(i),e.set(r,[o])):s>=a.length?(o=new pv(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var IS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LS=`uniform sampler2D shadow_pass;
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
}`;function DS(i,e,t){let n=new Wl,r=new lt,s=new lt,a=new ni,o=new tf({depthPacking:R1}),u=new nf,c={},p=t.maxTextureSize,g={[Ys]:lr,[lr]:Ys,[Gi]:Gi},_=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:IS,fragmentShader:LS}),x=_.clone();x.defines.HORIZONTAL_PASS=1;let v=new ai;v.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new kn(v,_),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=x0;let y=this.type;this.render=function(q,Q,ee){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||q.length===0)return;let D=i.getRenderTarget(),P=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),G=i.state;G.setBlending($s),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let me=y!==ha&&this.type===ha,be=y===ha&&this.type!==ha;for(let ke=0,_e=q.length;ke<_e;ke++){let je=q[ke],fe=je.shadow;if(fe===void 0){console.warn("THREE.WebGLShadowMap:",je,"has no shadow.");continue}if(fe.autoUpdate===!1&&fe.needsUpdate===!1)continue;r.copy(fe.mapSize);let wt=fe.getFrameExtents();if(r.multiply(wt),s.copy(fe.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/wt.x),r.x=s.x*wt.x,fe.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/wt.y),r.y=s.y*wt.y,fe.mapSize.y=s.y)),fe.map===null||me===!0||be===!0){let Ct=this.type!==ha?{minFilter:Nr,magFilter:Nr}:{};fe.map!==null&&fe.map.dispose(),fe.map=new or(r.x,r.y,Ct),fe.map.texture.name=je.name+".shadowMap",fe.camera.updateProjectionMatrix()}i.setRenderTarget(fe.map),i.clear();let dt=fe.getViewportCount();for(let Ct=0;Ct<dt;Ct++){let Zt=fe.getViewport(Ct);a.set(s.x*Zt.x,s.y*Zt.y,s.x*Zt.z,s.y*Zt.w),G.viewport(a),fe.updateMatrices(je,Ct),n=fe.getFrustum(),I(Q,ee,fe.camera,je,this.type)}fe.isPointLightShadow!==!0&&this.type===ha&&W(fe,ee),fe.needsUpdate=!1}y=this.type,E.needsUpdate=!1,i.setRenderTarget(D,P,J)};function W(q,Q){let ee=e.update(R);_.defines.VSM_SAMPLES!==q.blurSamples&&(_.defines.VSM_SAMPLES=q.blurSamples,x.defines.VSM_SAMPLES=q.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),q.mapPass===null&&(q.mapPass=new or(r.x,r.y)),_.uniforms.shadow_pass.value=q.map.texture,_.uniforms.resolution.value=q.mapSize,_.uniforms.radius.value=q.radius,i.setRenderTarget(q.mapPass),i.clear(),i.renderBufferDirect(Q,null,ee,_,R,null),x.uniforms.shadow_pass.value=q.mapPass.texture,x.uniforms.resolution.value=q.mapSize,x.uniforms.radius.value=q.radius,i.setRenderTarget(q.map),i.clear(),i.renderBufferDirect(Q,null,ee,x,R,null)}function F(q,Q,ee,D){let P=null,J=ee.isPointLight===!0?q.customDistanceMaterial:q.customDepthMaterial;if(J!==void 0)P=J;else if(P=ee.isPointLight===!0?u:o,i.localClippingEnabled&&Q.clipShadows===!0&&Array.isArray(Q.clippingPlanes)&&Q.clippingPlanes.length!==0||Q.displacementMap&&Q.displacementScale!==0||Q.alphaMap&&Q.alphaTest>0||Q.map&&Q.alphaTest>0){let G=P.uuid,me=Q.uuid,be=c[G];be===void 0&&(be={},c[G]=be);let ke=be[me];ke===void 0&&(ke=P.clone(),be[me]=ke,Q.addEventListener("dispose",j)),P=ke}if(P.visible=Q.visible,P.wireframe=Q.wireframe,D===ha?P.side=Q.shadowSide!==null?Q.shadowSide:Q.side:P.side=Q.shadowSide!==null?Q.shadowSide:g[Q.side],P.alphaMap=Q.alphaMap,P.alphaTest=Q.alphaTest,P.map=Q.map,P.clipShadows=Q.clipShadows,P.clippingPlanes=Q.clippingPlanes,P.clipIntersection=Q.clipIntersection,P.displacementMap=Q.displacementMap,P.displacementScale=Q.displacementScale,P.displacementBias=Q.displacementBias,P.wireframeLinewidth=Q.wireframeLinewidth,P.linewidth=Q.linewidth,ee.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let G=i.properties.get(P);G.light=ee}return P}function I(q,Q,ee,D,P){if(q.visible===!1)return;if(q.layers.test(Q.layers)&&(q.isMesh||q.isLine||q.isPoints)&&(q.castShadow||q.receiveShadow&&P===ha)&&(!q.frustumCulled||n.intersectsObject(q))){q.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,q.matrixWorld);let me=e.update(q),be=q.material;if(Array.isArray(be)){let ke=me.groups;for(let _e=0,je=ke.length;_e<je;_e++){let fe=ke[_e],wt=be[fe.materialIndex];if(wt&&wt.visible){let dt=F(q,wt,D,P);q.onBeforeShadow(i,q,Q,ee,me,dt,fe),i.renderBufferDirect(ee,null,me,dt,q,fe),q.onAfterShadow(i,q,Q,ee,me,dt,fe)}}}else if(be.visible){let ke=F(q,be,D,P);q.onBeforeShadow(i,q,Q,ee,me,ke,null),i.renderBufferDirect(ee,null,me,ke,q,null),q.onAfterShadow(i,q,Q,ee,me,ke,null)}}let G=q.children;for(let me=0,be=G.length;me<be;me++)I(G[me],Q,ee,D,P)}function j(q){q.target.removeEventListener("dispose",j);for(let ee in c){let D=c[ee],P=q.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}var US={[xf]:_f,[yf]:Sf,[Mf]:Ef,[Vo]:bf,[_f]:xf,[Sf]:yf,[Ef]:Mf,[bf]:Vo};function FS(i,e){function t(){let le=!1,pt=new ni,Pe=null,Ge=new ni(0,0,0,0);return{setMask:function(mt){Pe!==mt&&!le&&(i.colorMask(mt,mt,mt,mt),Pe=mt)},setLocked:function(mt){le=mt},setClear:function(mt,bt,rt,Wn,xi){xi===!0&&(mt*=Wn,bt*=Wn,rt*=Wn),pt.set(mt,bt,rt,Wn),Ge.equals(pt)===!1&&(i.clearColor(mt,bt,rt,Wn),Ge.copy(pt))},reset:function(){le=!1,Pe=null,Ge.set(-1,0,0,0)}}}function n(){let le=!1,pt=!1,Pe=null,Ge=null,mt=null;return{setReversed:function(bt){if(pt!==bt){let rt=e.get("EXT_clip_control");pt?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT);let Wn=mt;mt=null,this.setClear(Wn)}pt=bt},getReversed:function(){return pt},setTest:function(bt){bt?_t(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(bt){Pe!==bt&&!le&&(i.depthMask(bt),Pe=bt)},setFunc:function(bt){if(pt&&(bt=US[bt]),Ge!==bt){switch(bt){case xf:i.depthFunc(i.NEVER);break;case _f:i.depthFunc(i.ALWAYS);break;case yf:i.depthFunc(i.LESS);break;case Vo:i.depthFunc(i.LEQUAL);break;case Mf:i.depthFunc(i.EQUAL);break;case bf:i.depthFunc(i.GEQUAL);break;case Sf:i.depthFunc(i.GREATER);break;case Ef:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ge=bt}},setLocked:function(bt){le=bt},setClear:function(bt){mt!==bt&&(pt&&(bt=1-bt),i.clearDepth(bt),mt=bt)},reset:function(){le=!1,Pe=null,Ge=null,mt=null,pt=!1}}}function r(){let le=!1,pt=null,Pe=null,Ge=null,mt=null,bt=null,rt=null,Wn=null,xi=null;return{setTest:function(qn){le||(qn?_t(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(qn){pt!==qn&&!le&&(i.stencilMask(qn),pt=qn)},setFunc:function(qn,Oi,ir){(Pe!==qn||Ge!==Oi||mt!==ir)&&(i.stencilFunc(qn,Oi,ir),Pe=qn,Ge=Oi,mt=ir)},setOp:function(qn,Oi,ir){(bt!==qn||rt!==Oi||Wn!==ir)&&(i.stencilOp(qn,Oi,ir),bt=qn,rt=Oi,Wn=ir)},setLocked:function(qn){le=qn},setClear:function(qn){xi!==qn&&(i.clearStencil(qn),xi=qn)},reset:function(){le=!1,pt=null,Pe=null,Ge=null,mt=null,bt=null,rt=null,Wn=null,xi=null}}}let s=new t,a=new n,o=new r,u=new WeakMap,c=new WeakMap,p={},g={},_=new WeakMap,x=[],v=null,R=!1,E=null,y=null,W=null,F=null,I=null,j=null,q=null,Q=new un(0,0,0),ee=0,D=!1,P=null,J=null,G=null,me=null,be=null,ke=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),_e=!1,je=0,fe=i.getParameter(i.VERSION);fe.indexOf("WebGL")!==-1?(je=parseFloat(/^WebGL (\d)/.exec(fe)[1]),_e=je>=1):fe.indexOf("OpenGL ES")!==-1&&(je=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),_e=je>=2);let wt=null,dt={},Ct=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),Bn=new ni().fromArray(Ct),Te=new ni().fromArray(Zt);function ot(le,pt,Pe,Ge){let mt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(le,bt),i.texParameteri(le,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(le,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<Pe;rt++)le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Ge,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(pt+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return bt}let qt={};qt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),qt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Vo),st(!1),Ht(v0),_t(i.CULL_FACE),O($s);function _t(le){p[le]!==!0&&(i.enable(le),p[le]=!0)}function Dt(le){p[le]!==!1&&(i.disable(le),p[le]=!1)}function _n(le,pt){return g[le]!==pt?(i.bindFramebuffer(le,pt),g[le]=pt,le===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=pt),le===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function pn(le,pt){let Pe=x,Ge=!1;if(le){Pe=_.get(pt),Pe===void 0&&(Pe=[],_.set(pt,Pe));let mt=le.textures;if(Pe.length!==mt.length||Pe[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,rt=mt.length;bt<rt;bt++)Pe[bt]=i.COLOR_ATTACHMENT0+bt;Pe.length=mt.length,Ge=!0}}else Pe[0]!==i.BACK&&(Pe[0]=i.BACK,Ge=!0);Ge&&i.drawBuffers(Pe)}function ei(le){return v!==le?(i.useProgram(le),v=le,!0):!1}let He={[lo]:i.FUNC_ADD,[o1]:i.FUNC_SUBTRACT,[l1]:i.FUNC_REVERSE_SUBTRACT};He[c1]=i.MIN,He[u1]=i.MAX;let pe={[h1]:i.ZERO,[vf]:i.ONE,[f1]:i.SRC_COLOR,[zh]:i.SRC_ALPHA,[x1]:i.SRC_ALPHA_SATURATE,[g1]:i.DST_COLOR,[p1]:i.DST_ALPHA,[d1]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[v1]:i.ONE_MINUS_DST_COLOR,[m1]:i.ONE_MINUS_DST_ALPHA,[_1]:i.CONSTANT_COLOR,[y1]:i.ONE_MINUS_CONSTANT_COLOR,[M1]:i.CONSTANT_ALPHA,[b1]:i.ONE_MINUS_CONSTANT_ALPHA};function O(le,pt,Pe,Ge,mt,bt,rt,Wn,xi,qn){if(le===$s){R===!0&&(Dt(i.BLEND),R=!1);return}if(R===!1&&(_t(i.BLEND),R=!0),le!==gf){if(le!==E||qn!==D){if((y!==lo||I!==lo)&&(i.blendEquation(i.FUNC_ADD),y=lo,I=lo),qn)switch(le){case Ho:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFunc(i.ONE,i.ONE);break;case _0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case y0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",le);break}else switch(le){case Ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case y0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",le);break}W=null,F=null,j=null,q=null,Q.set(0,0,0),ee=0,E=le,D=qn}return}mt=mt||pt,bt=bt||Pe,rt=rt||Ge,(pt!==y||mt!==I)&&(i.blendEquationSeparate(He[pt],He[mt]),y=pt,I=mt),(Pe!==W||Ge!==F||bt!==j||rt!==q)&&(i.blendFuncSeparate(pe[Pe],pe[Ge],pe[bt],pe[rt]),W=Pe,F=Ge,j=bt,q=rt),(Wn.equals(Q)===!1||xi!==ee)&&(i.blendColor(Wn.r,Wn.g,Wn.b,xi),Q.copy(Wn),ee=xi),E=le,D=!1}function Jt(le,pt){le.side===Gi?Dt(i.CULL_FACE):_t(i.CULL_FACE);let Pe=le.side===lr;pt&&(Pe=!Pe),st(Pe),le.blending===Ho&&le.transparent===!1?O($s):O(le.blending,le.blendEquation,le.blendSrc,le.blendDst,le.blendEquationAlpha,le.blendSrcAlpha,le.blendDstAlpha,le.blendColor,le.blendAlpha,le.premultipliedAlpha),a.setFunc(le.depthFunc),a.setTest(le.depthTest),a.setMask(le.depthWrite),s.setMask(le.colorWrite);let Ge=le.stencilWrite;o.setTest(Ge),Ge&&(o.setMask(le.stencilWriteMask),o.setFunc(le.stencilFunc,le.stencilRef,le.stencilFuncMask),o.setOp(le.stencilFail,le.stencilZFail,le.stencilZPass)),Vt(le.polygonOffset,le.polygonOffsetFactor,le.polygonOffsetUnits),le.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(le){P!==le&&(le?i.frontFace(i.CW):i.frontFace(i.CCW),P=le)}function Ht(le){le!==s1?(_t(i.CULL_FACE),le!==J&&(le===v0?i.cullFace(i.BACK):le===a1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),J=le}function yt(le){le!==G&&(_e&&i.lineWidth(le),G=le)}function Vt(le,pt,Pe){le?(_t(i.POLYGON_OFFSET_FILL),(me!==pt||be!==Pe)&&(i.polygonOffset(pt,Pe),me=pt,be=Pe)):Dt(i.POLYGON_OFFSET_FILL)}function St(le){le?_t(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function N(le){le===void 0&&(le=i.TEXTURE0+ke-1),wt!==le&&(i.activeTexture(le),wt=le)}function A(le,pt,Pe){Pe===void 0&&(wt===null?Pe=i.TEXTURE0+ke-1:Pe=wt);let Ge=dt[Pe];Ge===void 0&&(Ge={type:void 0,texture:void 0},dt[Pe]=Ge),(Ge.type!==le||Ge.texture!==pt)&&(wt!==Pe&&(i.activeTexture(Pe),wt=Pe),i.bindTexture(le,pt||qt[le]),Ge.type=le,Ge.texture=pt)}function de(){let le=dt[wt];le!==void 0&&le.type!==void 0&&(i.bindTexture(le.type,null),le.type=void 0,le.texture=void 0)}function Be(){try{i.compressedTexImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function ze(){try{i.compressedTexImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Oe(){try{i.texSubImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Qe(){try{i.texSubImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Ln(){try{i.texStorage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Gt(){try{i.texImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Wt(){try{i.texImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function zt(le){Bn.equals(le)===!1&&(i.scissor(le.x,le.y,le.z,le.w),Bn.copy(le))}function gt(le){Te.equals(le)===!1&&(i.viewport(le.x,le.y,le.z,le.w),Te.copy(le))}function Pn(le,pt){let Pe=c.get(pt);Pe===void 0&&(Pe=new WeakMap,c.set(pt,Pe));let Ge=Pe.get(le);Ge===void 0&&(Ge=i.getUniformBlockIndex(pt,le.name),Pe.set(le,Ge))}function Yt(le,pt){let Ge=c.get(pt).get(le);u.get(pt)!==Ge&&(i.uniformBlockBinding(pt,Ge,le.__bindingPointIndex),u.set(pt,Ge))}function oi(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},wt=null,dt={},g={},_=new WeakMap,x=[],v=null,R=!1,E=null,y=null,W=null,F=null,I=null,j=null,q=null,Q=new un(0,0,0),ee=0,D=!1,P=null,J=null,G=null,me=null,be=null,Bn.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:_t,disable:Dt,bindFramebuffer:_n,drawBuffers:pn,useProgram:ei,setBlending:O,setMaterial:Jt,setFlipSided:st,setCullFace:Ht,setLineWidth:yt,setPolygonOffset:Vt,setScissorTest:St,activeTexture:N,bindTexture:A,unbindTexture:de,compressedTexImage2D:Be,compressedTexImage3D:ze,texImage2D:Gt,texImage3D:Wt,updateUBOMapping:Pn,uniformBlockBinding:Yt,texStorage2D:Ln,texStorage3D:ct,texSubImage2D:Oe,texSubImage3D:Qe,compressedTexSubImage2D:ft,compressedTexSubImage3D:Et,scissor:zt,viewport:gt,reset:oi}}function NS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,p=new WeakMap,g,_=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,A){return x?new OffscreenCanvas(N,A):Hl("canvas")}function R(N,A,de){let Be=1,ze=St(N);if((ze.width>de||ze.height>de)&&(Be=de/Math.max(ze.width,ze.height)),Be<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Oe=Math.floor(Be*ze.width),Qe=Math.floor(Be*ze.height);g===void 0&&(g=v(Oe,Qe));let ft=A?v(Oe,Qe):g;return ft.width=Oe,ft.height=Qe,ft.getContext("2d").drawImage(N,0,0,Oe,Qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ze.width+"x"+ze.height+") to ("+Oe+"x"+Qe+")."),ft}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ze.width+"x"+ze.height+")."),N;return N}function E(N){return N.generateMipmaps}function y(N){i.generateMipmap(N)}function W(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function F(N,A,de,Be,ze=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Oe=A;if(A===i.RED&&(de===i.FLOAT&&(Oe=i.R32F),de===i.HALF_FLOAT&&(Oe=i.R16F),de===i.UNSIGNED_BYTE&&(Oe=i.R8)),A===i.RED_INTEGER&&(de===i.UNSIGNED_BYTE&&(Oe=i.R8UI),de===i.UNSIGNED_SHORT&&(Oe=i.R16UI),de===i.UNSIGNED_INT&&(Oe=i.R32UI),de===i.BYTE&&(Oe=i.R8I),de===i.SHORT&&(Oe=i.R16I),de===i.INT&&(Oe=i.R32I)),A===i.RG&&(de===i.FLOAT&&(Oe=i.RG32F),de===i.HALF_FLOAT&&(Oe=i.RG16F),de===i.UNSIGNED_BYTE&&(Oe=i.RG8)),A===i.RG_INTEGER&&(de===i.UNSIGNED_BYTE&&(Oe=i.RG8UI),de===i.UNSIGNED_SHORT&&(Oe=i.RG16UI),de===i.UNSIGNED_INT&&(Oe=i.RG32UI),de===i.BYTE&&(Oe=i.RG8I),de===i.SHORT&&(Oe=i.RG16I),de===i.INT&&(Oe=i.RG32I)),A===i.RGB_INTEGER&&(de===i.UNSIGNED_BYTE&&(Oe=i.RGB8UI),de===i.UNSIGNED_SHORT&&(Oe=i.RGB16UI),de===i.UNSIGNED_INT&&(Oe=i.RGB32UI),de===i.BYTE&&(Oe=i.RGB8I),de===i.SHORT&&(Oe=i.RGB16I),de===i.INT&&(Oe=i.RGB32I)),A===i.RGBA_INTEGER&&(de===i.UNSIGNED_BYTE&&(Oe=i.RGBA8UI),de===i.UNSIGNED_SHORT&&(Oe=i.RGBA16UI),de===i.UNSIGNED_INT&&(Oe=i.RGBA32UI),de===i.BYTE&&(Oe=i.RGBA8I),de===i.SHORT&&(Oe=i.RGBA16I),de===i.INT&&(Oe=i.RGBA32I)),A===i.RGB&&de===i.UNSIGNED_INT_5_9_9_9_REV&&(Oe=i.RGB9_E5),A===i.RGBA){let Qe=ze?Gc:ri.getTransfer(Be);de===i.FLOAT&&(Oe=i.RGBA32F),de===i.HALF_FLOAT&&(Oe=i.RGBA16F),de===i.UNSIGNED_BYTE&&(Oe=Qe===pi?i.SRGB8_ALPHA8:i.RGBA8),de===i.UNSIGNED_SHORT_4_4_4_4&&(Oe=i.RGBA4),de===i.UNSIGNED_SHORT_5_5_5_1&&(Oe=i.RGB5_A1)}return(Oe===i.R16F||Oe===i.R32F||Oe===i.RG16F||Oe===i.RG32F||Oe===i.RGBA16F||Oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Oe}function I(N,A){let de;return N?A===null||A===_o||A===nl?de=i.DEPTH24_STENCIL8:A===Ds?de=i.DEPTH32F_STENCIL8:A===Ql&&(de=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===_o||A===nl?de=i.DEPTH_COMPONENT24:A===Ds?de=i.DEPTH_COMPONENT32F:A===Ql&&(de=i.DEPTH_COMPONENT16),de}function j(N,A){return E(N)===!0||N.isFramebufferTexture&&N.minFilter!==Nr&&N.minFilter!==Ts?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function q(N){let A=N.target;A.removeEventListener("dispose",q),ee(A),A.isVideoTexture&&p.delete(A)}function Q(N){let A=N.target;A.removeEventListener("dispose",Q),P(A)}function ee(N){let A=n.get(N);if(A.__webglInit===void 0)return;let de=N.source,Be=_.get(de);if(Be){let ze=Be[A.__cacheKey];ze.usedTimes--,ze.usedTimes===0&&D(N),Object.keys(Be).length===0&&_.delete(de)}n.remove(N)}function D(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let de=N.source,Be=_.get(de);delete Be[A.__cacheKey],a.memory.textures--}function P(N){let A=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Be=0;Be<6;Be++){if(Array.isArray(A.__webglFramebuffer[Be]))for(let ze=0;ze<A.__webglFramebuffer[Be].length;ze++)i.deleteFramebuffer(A.__webglFramebuffer[Be][ze]);else i.deleteFramebuffer(A.__webglFramebuffer[Be]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Be])}else{if(Array.isArray(A.__webglFramebuffer))for(let Be=0;Be<A.__webglFramebuffer.length;Be++)i.deleteFramebuffer(A.__webglFramebuffer[Be]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Be=0;Be<A.__webglColorRenderbuffer.length;Be++)A.__webglColorRenderbuffer[Be]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Be]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let de=N.textures;for(let Be=0,ze=de.length;Be<ze;Be++){let Oe=n.get(de[Be]);Oe.__webglTexture&&(i.deleteTexture(Oe.__webglTexture),a.memory.textures--),n.remove(de[Be])}n.remove(N)}let J=0;function G(){J=0}function me(){let N=J;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),J+=1,N}function be(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function ke(N,A){let de=n.get(N);if(N.isVideoTexture&&yt(N),N.isRenderTargetTexture===!1&&N.version>0&&de.__version!==N.version){let Be=N.image;if(Be===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Be.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Te(de,N,A);return}}t.bindTexture(i.TEXTURE_2D,de.__webglTexture,i.TEXTURE0+A)}function _e(N,A){let de=n.get(N);if(N.version>0&&de.__version!==N.version){Te(de,N,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,de.__webglTexture,i.TEXTURE0+A)}function je(N,A){let de=n.get(N);if(N.version>0&&de.__version!==N.version){Te(de,N,A);return}t.bindTexture(i.TEXTURE_3D,de.__webglTexture,i.TEXTURE0+A)}function fe(N,A){let de=n.get(N);if(N.version>0&&de.__version!==N.version){ot(de,N,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture,i.TEXTURE0+A)}let wt={[kl]:i.REPEAT,[oa]:i.CLAMP_TO_EDGE,[Ol]:i.MIRRORED_REPEAT},dt={[Nr]:i.NEAREST,[T1]:i.NEAREST_MIPMAP_NEAREST,[vu]:i.NEAREST_MIPMAP_LINEAR,[Ts]:i.LINEAR,[Lf]:i.LINEAR_MIPMAP_NEAREST,[xo]:i.LINEAR_MIPMAP_LINEAR},Ct={[P1]:i.NEVER,[N1]:i.ALWAYS,[I1]:i.LESS,[U0]:i.LEQUAL,[L1]:i.EQUAL,[F1]:i.GEQUAL,[D1]:i.GREATER,[U1]:i.NOTEQUAL};function Zt(N,A){if(A.type===Ds&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ts||A.magFilter===Lf||A.magFilter===vu||A.magFilter===xo||A.minFilter===Ts||A.minFilter===Lf||A.minFilter===vu||A.minFilter===xo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,wt[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,wt[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,wt[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,dt[A.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,dt[A.minFilter]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ct[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Nr||A.minFilter!==vu&&A.minFilter!==xo||A.type===Ds&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Bn(N,A){let de=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",q));let Be=A.source,ze=_.get(Be);ze===void 0&&(ze={},_.set(Be,ze));let Oe=be(A);if(Oe!==N.__cacheKey){ze[Oe]===void 0&&(ze[Oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,de=!0),ze[Oe].usedTimes++;let Qe=ze[N.__cacheKey];Qe!==void 0&&(ze[N.__cacheKey].usedTimes--,Qe.usedTimes===0&&D(A)),N.__cacheKey=Oe,N.__webglTexture=ze[Oe].texture}return de}function Te(N,A,de){let Be=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Be=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Be=i.TEXTURE_3D);let ze=Bn(N,A),Oe=A.source;t.bindTexture(Be,N.__webglTexture,i.TEXTURE0+de);let Qe=n.get(Oe);if(Oe.version!==Qe.__version||ze===!0){t.activeTexture(i.TEXTURE0+de);let ft=ri.getPrimaries(ri.workingColorSpace),Et=A.colorSpace===Na?null:ri.getPrimaries(A.colorSpace),Ln=A.colorSpace===Na||ft===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ln);let ct=R(A.image,!1,r.maxTextureSize);ct=Vt(A,ct);let Gt=s.convert(A.format,A.colorSpace),Wt=s.convert(A.type),zt=F(A.internalFormat,Gt,Wt,A.colorSpace,A.isVideoTexture);Zt(Be,A);let gt,Pn=A.mipmaps,Yt=A.isVideoTexture!==!0,oi=Qe.__version===void 0||ze===!0,le=Oe.dataReady,pt=j(A,ct);if(A.isDepthTexture)zt=I(A.format===Go,A.type),oi&&(Yt?t.texStorage2D(i.TEXTURE_2D,1,zt,ct.width,ct.height):t.texImage2D(i.TEXTURE_2D,0,zt,ct.width,ct.height,0,Gt,Wt,null));else if(A.isDataTexture)if(Pn.length>0){Yt&&oi&&t.texStorage2D(i.TEXTURE_2D,pt,zt,Pn[0].width,Pn[0].height);for(let Pe=0,Ge=Pn.length;Pe<Ge;Pe++)gt=Pn[Pe],Yt?le&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,gt.width,gt.height,Gt,Wt,gt.data):t.texImage2D(i.TEXTURE_2D,Pe,zt,gt.width,gt.height,0,Gt,Wt,gt.data);A.generateMipmaps=!1}else Yt?(oi&&t.texStorage2D(i.TEXTURE_2D,pt,zt,ct.width,ct.height),le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,Gt,Wt,ct.data)):t.texImage2D(i.TEXTURE_2D,0,zt,ct.width,ct.height,0,Gt,Wt,ct.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Yt&&oi&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,zt,Pn[0].width,Pn[0].height,ct.depth);for(let Pe=0,Ge=Pn.length;Pe<Ge;Pe++)if(gt=Pn[Pe],A.format!==ds)if(Gt!==null)if(Yt){if(le)if(A.layerUpdates.size>0){let mt=H0(gt.width,gt.height,A.format,A.type);for(let bt of A.layerUpdates){let rt=gt.data.subarray(bt*mt/gt.data.BYTES_PER_ELEMENT,(bt+1)*mt/gt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,bt,gt.width,gt.height,1,Gt,rt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,gt.width,gt.height,ct.depth,Gt,gt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pe,zt,gt.width,gt.height,ct.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,gt.width,gt.height,ct.depth,Gt,Wt,gt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Pe,zt,gt.width,gt.height,ct.depth,0,Gt,Wt,gt.data)}else{Yt&&oi&&t.texStorage2D(i.TEXTURE_2D,pt,zt,Pn[0].width,Pn[0].height);for(let Pe=0,Ge=Pn.length;Pe<Ge;Pe++)gt=Pn[Pe],A.format!==ds?Gt!==null?Yt?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Pe,0,0,gt.width,gt.height,Gt,gt.data):t.compressedTexImage2D(i.TEXTURE_2D,Pe,zt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?le&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,gt.width,gt.height,Gt,Wt,gt.data):t.texImage2D(i.TEXTURE_2D,Pe,zt,gt.width,gt.height,0,Gt,Wt,gt.data)}else if(A.isDataArrayTexture)if(Yt){if(oi&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,zt,ct.width,ct.height,ct.depth),le)if(A.layerUpdates.size>0){let Pe=H0(ct.width,ct.height,A.format,A.type);for(let Ge of A.layerUpdates){let mt=ct.data.subarray(Ge*Pe/ct.data.BYTES_PER_ELEMENT,(Ge+1)*Pe/ct.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,ct.width,ct.height,1,Gt,Wt,mt)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Gt,Wt,ct.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,ct.width,ct.height,ct.depth,0,Gt,Wt,ct.data);else if(A.isData3DTexture)Yt?(oi&&t.texStorage3D(i.TEXTURE_3D,pt,zt,ct.width,ct.height,ct.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Gt,Wt,ct.data)):t.texImage3D(i.TEXTURE_3D,0,zt,ct.width,ct.height,ct.depth,0,Gt,Wt,ct.data);else if(A.isFramebufferTexture){if(oi)if(Yt)t.texStorage2D(i.TEXTURE_2D,pt,zt,ct.width,ct.height);else{let Pe=ct.width,Ge=ct.height;for(let mt=0;mt<pt;mt++)t.texImage2D(i.TEXTURE_2D,mt,zt,Pe,Ge,0,Gt,Wt,null),Pe>>=1,Ge>>=1}}else if(Pn.length>0){if(Yt&&oi){let Pe=St(Pn[0]);t.texStorage2D(i.TEXTURE_2D,pt,zt,Pe.width,Pe.height)}for(let Pe=0,Ge=Pn.length;Pe<Ge;Pe++)gt=Pn[Pe],Yt?le&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,Gt,Wt,gt):t.texImage2D(i.TEXTURE_2D,Pe,zt,Gt,Wt,gt);A.generateMipmaps=!1}else if(Yt){if(oi){let Pe=St(ct);t.texStorage2D(i.TEXTURE_2D,pt,zt,Pe.width,Pe.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,Wt,ct)}else t.texImage2D(i.TEXTURE_2D,0,zt,Gt,Wt,ct);E(A)&&y(Be),Qe.__version=Oe.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function ot(N,A,de){if(A.image.length!==6)return;let Be=Bn(N,A),ze=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+de);let Oe=n.get(ze);if(ze.version!==Oe.__version||Be===!0){t.activeTexture(i.TEXTURE0+de);let Qe=ri.getPrimaries(ri.workingColorSpace),ft=A.colorSpace===Na?null:ri.getPrimaries(A.colorSpace),Et=A.colorSpace===Na||Qe===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Ln=A.isCompressedTexture||A.image[0].isCompressedTexture,ct=A.image[0]&&A.image[0].isDataTexture,Gt=[];for(let Ge=0;Ge<6;Ge++)!Ln&&!ct?Gt[Ge]=R(A.image[Ge],!0,r.maxCubemapSize):Gt[Ge]=ct?A.image[Ge].image:A.image[Ge],Gt[Ge]=Vt(A,Gt[Ge]);let Wt=Gt[0],zt=s.convert(A.format,A.colorSpace),gt=s.convert(A.type),Pn=F(A.internalFormat,zt,gt,A.colorSpace),Yt=A.isVideoTexture!==!0,oi=Oe.__version===void 0||Be===!0,le=ze.dataReady,pt=j(A,Wt);Zt(i.TEXTURE_CUBE_MAP,A);let Pe;if(Ln){Yt&&oi&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Pn,Wt.width,Wt.height);for(let Ge=0;Ge<6;Ge++){Pe=Gt[Ge].mipmaps;for(let mt=0;mt<Pe.length;mt++){let bt=Pe[mt];A.format!==ds?zt!==null?Yt?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt,0,0,bt.width,bt.height,zt,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt,Pn,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt,0,0,bt.width,bt.height,zt,gt,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt,Pn,bt.width,bt.height,0,zt,gt,bt.data)}}}else{if(Pe=A.mipmaps,Yt&&oi){Pe.length>0&&pt++;let Ge=St(Gt[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Pn,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(ct){Yt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Gt[Ge].width,Gt[Ge].height,zt,gt,Gt[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Pn,Gt[Ge].width,Gt[Ge].height,0,zt,gt,Gt[Ge].data);for(let mt=0;mt<Pe.length;mt++){let rt=Pe[mt].image[Ge].image;Yt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt+1,0,0,rt.width,rt.height,zt,gt,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt+1,Pn,rt.width,rt.height,0,zt,gt,rt.data)}}else{Yt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,zt,gt,Gt[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Pn,zt,gt,Gt[Ge]);for(let mt=0;mt<Pe.length;mt++){let bt=Pe[mt];Yt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt+1,0,0,zt,gt,bt.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt+1,Pn,zt,gt,bt.image[Ge])}}}E(A)&&y(i.TEXTURE_CUBE_MAP),Oe.__version=ze.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function qt(N,A,de,Be,ze,Oe){let Qe=s.convert(de.format,de.colorSpace),ft=s.convert(de.type),Et=F(de.internalFormat,Qe,ft,de.colorSpace),Ln=n.get(A),ct=n.get(de);if(ct.__renderTarget=A,!Ln.__hasExternalTextures){let Gt=Math.max(1,A.width>>Oe),Wt=Math.max(1,A.height>>Oe);ze===i.TEXTURE_3D||ze===i.TEXTURE_2D_ARRAY?t.texImage3D(ze,Oe,Et,Gt,Wt,A.depth,0,Qe,ft,null):t.texImage2D(ze,Oe,Et,Gt,Wt,0,Qe,ft,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Ht(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,ze,ct.__webglTexture,0,st(A)):(ze===i.TEXTURE_2D||ze>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ze<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Be,ze,ct.__webglTexture,Oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(N,A,de){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let Be=A.depthTexture,ze=Be&&Be.isDepthTexture?Be.type:null,Oe=I(A.stencilBuffer,ze),Qe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=st(A);Ht(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Oe,A.width,A.height):de?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Oe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Qe,i.RENDERBUFFER,N)}else{let Be=A.textures;for(let ze=0;ze<Be.length;ze++){let Oe=Be[ze],Qe=s.convert(Oe.format,Oe.colorSpace),ft=s.convert(Oe.type),Et=F(Oe.internalFormat,Qe,ft,Oe.colorSpace),Ln=st(A);de&&Ht(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ln,Et,A.width,A.height):Ht(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ln,Et,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Et,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Be=n.get(A.depthTexture);Be.__renderTarget=A,(!Be.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ke(A.depthTexture,0);let ze=Be.__webglTexture,Oe=st(A);if(A.depthTexture.format===Oo)Ht(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ze,0,Oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ze,0);else if(A.depthTexture.format===Go)Ht(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ze,0,Oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ze,0);else throw new Error("Unknown depthTexture format")}function _n(N){let A=n.get(N),de=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let Be=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Be){let ze=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Be.removeEventListener("dispose",ze)};Be.addEventListener("dispose",ze),A.__depthDisposeCallback=ze}A.__boundDepthTexture=Be}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(de)throw new Error("target.depthTexture not supported in Cube render targets");Dt(A.__webglFramebuffer,N)}else if(de){A.__webglDepthbuffer=[];for(let Be=0;Be<6;Be++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Be]),A.__webglDepthbuffer[Be]===void 0)A.__webglDepthbuffer[Be]=i.createRenderbuffer(),_t(A.__webglDepthbuffer[Be],N,!1);else{let ze=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=A.__webglDepthbuffer[Be];i.bindRenderbuffer(i.RENDERBUFFER,Oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,Oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),_t(A.__webglDepthbuffer,N,!1);else{let Be=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ze),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,ze)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pn(N,A,de){let Be=n.get(N);A!==void 0&&qt(Be.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),de!==void 0&&_n(N)}function ei(N){let A=N.texture,de=n.get(N),Be=n.get(A);N.addEventListener("dispose",Q);let ze=N.textures,Oe=N.isWebGLCubeRenderTarget===!0,Qe=ze.length>1;if(Qe||(Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture()),Be.__version=A.version,a.memory.textures++),Oe){de.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0){de.__webglFramebuffer[ft]=[];for(let Et=0;Et<A.mipmaps.length;Et++)de.__webglFramebuffer[ft][Et]=i.createFramebuffer()}else de.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){de.__webglFramebuffer=[];for(let ft=0;ft<A.mipmaps.length;ft++)de.__webglFramebuffer[ft]=i.createFramebuffer()}else de.__webglFramebuffer=i.createFramebuffer();if(Qe)for(let ft=0,Et=ze.length;ft<Et;ft++){let Ln=n.get(ze[ft]);Ln.__webglTexture===void 0&&(Ln.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Ht(N)===!1){de.__webglMultisampledFramebuffer=i.createFramebuffer(),de.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer);for(let ft=0;ft<ze.length;ft++){let Et=ze[ft];de.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,de.__webglColorRenderbuffer[ft]);let Ln=s.convert(Et.format,Et.colorSpace),ct=s.convert(Et.type),Gt=F(Et.internalFormat,Ln,ct,Et.colorSpace,N.isXRRenderTarget===!0),Wt=st(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Gt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,de.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(de.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(de.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Be.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,A);for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)qt(de.__webglFramebuffer[ft][Et],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Et);else qt(de.__webglFramebuffer[ft],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);E(A)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Qe){for(let ft=0,Et=ze.length;ft<Et;ft++){let Ln=ze[ft],ct=n.get(Ln);t.bindTexture(i.TEXTURE_2D,ct.__webglTexture),Zt(i.TEXTURE_2D,Ln),qt(de.__webglFramebuffer,N,Ln,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),E(Ln)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let ft=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ft=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ft,Be.__webglTexture),Zt(ft,A),A.mipmaps&&A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)qt(de.__webglFramebuffer[Et],N,A,i.COLOR_ATTACHMENT0,ft,Et);else qt(de.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,ft,0);E(A)&&y(ft),t.unbindTexture()}N.depthBuffer&&_n(N)}function He(N){let A=N.textures;for(let de=0,Be=A.length;de<Be;de++){let ze=A[de];if(E(ze)){let Oe=W(N),Qe=n.get(ze).__webglTexture;t.bindTexture(Oe,Qe),y(Oe),t.unbindTexture()}}}let pe=[],O=[];function Jt(N){if(N.samples>0){if(Ht(N)===!1){let A=N.textures,de=N.width,Be=N.height,ze=i.COLOR_BUFFER_BIT,Oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qe=n.get(N),ft=A.length>1;if(ft)for(let Et=0;Et<A.length;Et++)t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let Et=0;Et<A.length;Et++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ze|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ze|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Qe.__webglColorRenderbuffer[Et]);let Ln=n.get(A[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ln,0)}i.blitFramebuffer(0,0,de,Be,0,0,de,Be,ze,i.NEAREST),u===!0&&(pe.length=0,O.length=0,pe.push(i.COLOR_ATTACHMENT0+Et),N.depthBuffer&&N.resolveDepthBuffer===!1&&(pe.push(Oe),O.push(Oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Et=0;Et<A.length;Et++){t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Qe.__webglColorRenderbuffer[Et]);let Ln=n.get(A[Et]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Ln,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&u){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function st(N){return Math.min(r.maxSamples,N.samples)}function Ht(N){let A=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function yt(N){let A=a.render.frame;p.get(N)!==A&&(p.set(N,A),N.update())}function Vt(N,A){let de=N.colorSpace,Be=N.format,ze=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||de!==Wo&&de!==Na&&(ri.getTransfer(de)===pi?(Be!==ds||ze!==fa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",de)),A}function St(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=G,this.setTexture2D=ke,this.setTexture2DArray=_e,this.setTexture3D=je,this.setTextureCube=fe,this.rebindTextures=pn,this.setupRenderTarget=ei,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=Ht}function BS(i,e){function t(n,r=Na){let s,a=ri.getTransfer(r);if(n===fa)return i.UNSIGNED_BYTE;if(n===Uf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ff)return i.UNSIGNED_SHORT_5_5_5_1;if(n===w0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===S0)return i.BYTE;if(n===E0)return i.SHORT;if(n===Ql)return i.UNSIGNED_SHORT;if(n===Df)return i.INT;if(n===_o)return i.UNSIGNED_INT;if(n===Ds)return i.FLOAT;if(n===zr)return i.HALF_FLOAT;if(n===T0)return i.ALPHA;if(n===A0)return i.RGB;if(n===ds)return i.RGBA;if(n===R0)return i.LUMINANCE;if(n===C0)return i.LUMINANCE_ALPHA;if(n===Oo)return i.DEPTH_COMPONENT;if(n===Go)return i.DEPTH_STENCIL;if(n===P0)return i.RED;if(n===Nf)return i.RED_INTEGER;if(n===I0)return i.RG;if(n===Bf)return i.RG_INTEGER;if(n===zf)return i.RGBA_INTEGER;if(n===xu||n===_u||n===yu||n===Mu)if(a===pi)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===xu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_u)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===xu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_u)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kf||n===Of||n===Hf||n===Vf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===kf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Of)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gf||n===Wf||n===qf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Gf||n===Wf)return a===pi?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qf)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xf||n===Zf||n===Yf||n===Kf||n===$f||n===Jf||n===Qf||n===jf||n===ed||n===td||n===nd||n===id||n===rd||n===sd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xf)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zf)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yf)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kf)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$f)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jf)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qf)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jf)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ed)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===td)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===id)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bu||n===ad||n===od)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===bu)return a===pi?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ad)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===od)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===L0||n===ld||n===cd||n===ud)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===bu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ld)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ud)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zS={type:"move"},Eu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,u=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let R of e.hand.values()){let E=t.getJointPose(R,n),y=this._getHandJoint(c,R);E!==null&&(y.matrix.fromArray(E.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=E.radius),y.visible=E!==null}let p=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],_=p.position.distanceTo(g.position),x=.02,v=.005;c.inputState.pinching&&_>x+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&_<=x-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zS)))}return o!==null&&(o.visible=r!==null),u!==null&&(u.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ts;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OS=`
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

}`,em=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new pr,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:kS,fragmentShader:OS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kn(new nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tm=class extends Da{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",u=1,c=null,p=null,g=null,_=null,x=null,v=null,R=new em,E=t.getContextAttributes(),y=null,W=null,F=[],I=[],j=new lt,q=null,Q=new Rr;Q.viewport=new ni;let ee=new Rr;ee.viewport=new ni;let D=[Q,ee],P=new pf,J=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Te){let ot=F[Te];return ot===void 0&&(ot=new Eu,F[Te]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Te){let ot=F[Te];return ot===void 0&&(ot=new Eu,F[Te]=ot),ot.getGripSpace()},this.getHand=function(Te){let ot=F[Te];return ot===void 0&&(ot=new Eu,F[Te]=ot),ot.getHandSpace()};function me(Te){let ot=I.indexOf(Te.inputSource);if(ot===-1)return;let qt=F[ot];qt!==void 0&&(qt.update(Te.inputSource,Te.frame,c||a),qt.dispatchEvent({type:Te.type,data:Te.inputSource}))}function be(){r.removeEventListener("select",me),r.removeEventListener("selectstart",me),r.removeEventListener("selectend",me),r.removeEventListener("squeeze",me),r.removeEventListener("squeezestart",me),r.removeEventListener("squeezeend",me),r.removeEventListener("end",be),r.removeEventListener("inputsourceschange",ke);for(let Te=0;Te<F.length;Te++){let ot=I[Te];ot!==null&&(I[Te]=null,F[Te].disconnect(ot))}J=null,G=null,R.reset(),e.setRenderTarget(y),x=null,_=null,g=null,r=null,W=null,Bn.stop(),n.isPresenting=!1,e.setPixelRatio(q),e.setSize(j.width,j.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Te){s=Te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Te){o=Te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Te){c=Te},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return g},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Te){if(r=Te,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",me),r.addEventListener("selectstart",me),r.addEventListener("selectend",me),r.addEventListener("squeeze",me),r.addEventListener("squeezestart",me),r.addEventListener("squeezeend",me),r.addEventListener("end",be),r.addEventListener("inputsourceschange",ke),E.xrCompatible!==!0&&await t.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(j),r.renderState.layers===void 0){let ot={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,t,ot),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),W=new or(x.framebufferWidth,x.framebufferHeight,{format:ds,type:fa,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil})}else{let ot=null,qt=null,_t=null;E.depth&&(_t=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ot=E.stencil?Go:Oo,qt=E.stencil?nl:_o);let Dt={colorFormat:t.RGBA8,depthFormat:_t,scaleFactor:s};g=new XRWebGLBinding(r,t),_=g.createProjectionLayer(Dt),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),W=new or(_.textureWidth,_.textureHeight,{format:ds,type:fa,depthTexture:new jc(_.textureWidth,_.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}W.isXRRenderTarget=!0,this.setFoveation(u),c=null,a=await r.requestReferenceSpace(o),Bn.setContext(r),Bn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function ke(Te){for(let ot=0;ot<Te.removed.length;ot++){let qt=Te.removed[ot],_t=I.indexOf(qt);_t>=0&&(I[_t]=null,F[_t].disconnect(qt))}for(let ot=0;ot<Te.added.length;ot++){let qt=Te.added[ot],_t=I.indexOf(qt);if(_t===-1){for(let _n=0;_n<F.length;_n++)if(_n>=I.length){I.push(qt),_t=_n;break}else if(I[_n]===null){I[_n]=qt,_t=_n;break}if(_t===-1)break}let Dt=F[_t];Dt&&Dt.connect(qt)}}let _e=new X,je=new X;function fe(Te,ot,qt){_e.setFromMatrixPosition(ot.matrixWorld),je.setFromMatrixPosition(qt.matrixWorld);let _t=_e.distanceTo(je),Dt=ot.projectionMatrix.elements,_n=qt.projectionMatrix.elements,pn=Dt[14]/(Dt[10]-1),ei=Dt[14]/(Dt[10]+1),He=(Dt[9]+1)/Dt[5],pe=(Dt[9]-1)/Dt[5],O=(Dt[8]-1)/Dt[0],Jt=(_n[8]+1)/_n[0],st=pn*O,Ht=pn*Jt,yt=_t/(-O+Jt),Vt=yt*-O;if(ot.matrixWorld.decompose(Te.position,Te.quaternion,Te.scale),Te.translateX(Vt),Te.translateZ(yt),Te.matrixWorld.compose(Te.position,Te.quaternion,Te.scale),Te.matrixWorldInverse.copy(Te.matrixWorld).invert(),Dt[10]===-1)Te.projectionMatrix.copy(ot.projectionMatrix),Te.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let St=pn+yt,N=ei+yt,A=st-Vt,de=Ht+(_t-Vt),Be=He*ei/N*St,ze=pe*ei/N*St;Te.projectionMatrix.makePerspective(A,de,Be,ze,St,N),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert()}}function wt(Te,ot){ot===null?Te.matrixWorld.copy(Te.matrix):Te.matrixWorld.multiplyMatrices(ot.matrixWorld,Te.matrix),Te.matrixWorldInverse.copy(Te.matrixWorld).invert()}this.updateCamera=function(Te){if(r===null)return;let ot=Te.near,qt=Te.far;R.texture!==null&&(R.depthNear>0&&(ot=R.depthNear),R.depthFar>0&&(qt=R.depthFar)),P.near=ee.near=Q.near=ot,P.far=ee.far=Q.far=qt,(J!==P.near||G!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),J=P.near,G=P.far),Q.layers.mask=Te.layers.mask|2,ee.layers.mask=Te.layers.mask|4,P.layers.mask=Q.layers.mask|ee.layers.mask;let _t=Te.parent,Dt=P.cameras;wt(P,_t);for(let _n=0;_n<Dt.length;_n++)wt(Dt[_n],_t);Dt.length===2?fe(P,Q,ee):P.projectionMatrix.copy(Q.projectionMatrix),dt(Te,P,_t)};function dt(Te,ot,qt){qt===null?Te.matrix.copy(ot.matrixWorld):(Te.matrix.copy(qt.matrixWorld),Te.matrix.invert(),Te.matrix.multiply(ot.matrixWorld)),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.updateMatrixWorld(!0),Te.projectionMatrix.copy(ot.projectionMatrix),Te.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Te.isPerspectiveCamera&&(Te.fov=Oh*2*Math.atan(1/Te.projectionMatrix.elements[5]),Te.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(_===null&&x===null))return u},this.setFoveation=function(Te){u=Te,_!==null&&(_.fixedFoveation=Te),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Te)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(P)};let Ct=null;function Zt(Te,ot){if(p=ot.getViewerPose(c||a),v=ot,p!==null){let qt=p.views;x!==null&&(e.setRenderTargetFramebuffer(W,x.framebuffer),e.setRenderTarget(W));let _t=!1;qt.length!==P.cameras.length&&(P.cameras.length=0,_t=!0);for(let _n=0;_n<qt.length;_n++){let pn=qt[_n],ei=null;if(x!==null)ei=x.getViewport(pn);else{let pe=g.getViewSubImage(_,pn);ei=pe.viewport,_n===0&&(e.setRenderTargetTextures(W,pe.colorTexture,_.ignoreDepthValues?void 0:pe.depthStencilTexture),e.setRenderTarget(W))}let He=D[_n];He===void 0&&(He=new Rr,He.layers.enable(_n),He.viewport=new ni,D[_n]=He),He.matrix.fromArray(pn.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(pn.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(ei.x,ei.y,ei.width,ei.height),_n===0&&(P.matrix.copy(He.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),_t===!0&&P.cameras.push(He)}let Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let _n=g.getDepthInformation(qt[0]);_n&&_n.isValid&&_n.texture&&R.init(e,_n,r.renderState)}}for(let qt=0;qt<F.length;qt++){let _t=I[qt],Dt=F[qt];_t!==null&&Dt!==void 0&&Dt.update(_t,ot,c||a)}Ct&&Ct(Te,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),v=null}let Bn=new mv;Bn.setAnimationLoop(Zt),this.setAnimationLoop=function(Te){Ct=Te},this.dispose=function(){}}},al=new es,HS=new vi;function VS(i,e){function t(E,y){E.matrixAutoUpdate===!0&&E.updateMatrix(),y.value.copy(E.matrix)}function n(E,y){y.color.getRGB(E.fogColor.value,B0(i)),y.isFog?(E.fogNear.value=y.near,E.fogFar.value=y.far):y.isFogExp2&&(E.fogDensity.value=y.density)}function r(E,y,W,F,I){y.isMeshBasicMaterial||y.isMeshLambertMaterial?s(E,y):y.isMeshToonMaterial?(s(E,y),g(E,y)):y.isMeshPhongMaterial?(s(E,y),p(E,y)):y.isMeshStandardMaterial?(s(E,y),_(E,y),y.isMeshPhysicalMaterial&&x(E,y,I)):y.isMeshMatcapMaterial?(s(E,y),v(E,y)):y.isMeshDepthMaterial?s(E,y):y.isMeshDistanceMaterial?(s(E,y),R(E,y)):y.isMeshNormalMaterial?s(E,y):y.isLineBasicMaterial?(a(E,y),y.isLineDashedMaterial&&o(E,y)):y.isPointsMaterial?u(E,y,W,F):y.isSpriteMaterial?c(E,y):y.isShadowMaterial?(E.color.value.copy(y.color),E.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(E,y){E.opacity.value=y.opacity,y.color&&E.diffuse.value.copy(y.color),y.emissive&&E.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(E.map.value=y.map,t(y.map,E.mapTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.bumpMap&&(E.bumpMap.value=y.bumpMap,t(y.bumpMap,E.bumpMapTransform),E.bumpScale.value=y.bumpScale,y.side===lr&&(E.bumpScale.value*=-1)),y.normalMap&&(E.normalMap.value=y.normalMap,t(y.normalMap,E.normalMapTransform),E.normalScale.value.copy(y.normalScale),y.side===lr&&E.normalScale.value.negate()),y.displacementMap&&(E.displacementMap.value=y.displacementMap,t(y.displacementMap,E.displacementMapTransform),E.displacementScale.value=y.displacementScale,E.displacementBias.value=y.displacementBias),y.emissiveMap&&(E.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,E.emissiveMapTransform)),y.specularMap&&(E.specularMap.value=y.specularMap,t(y.specularMap,E.specularMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest);let W=e.get(y),F=W.envMap,I=W.envMapRotation;F&&(E.envMap.value=F,al.copy(I),al.x*=-1,al.y*=-1,al.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(al.y*=-1,al.z*=-1),E.envMapRotation.value.setFromMatrix4(HS.makeRotationFromEuler(al)),E.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=y.reflectivity,E.ior.value=y.ior,E.refractionRatio.value=y.refractionRatio),y.lightMap&&(E.lightMap.value=y.lightMap,E.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,E.lightMapTransform)),y.aoMap&&(E.aoMap.value=y.aoMap,E.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,E.aoMapTransform))}function a(E,y){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,y.map&&(E.map.value=y.map,t(y.map,E.mapTransform))}function o(E,y){E.dashSize.value=y.dashSize,E.totalSize.value=y.dashSize+y.gapSize,E.scale.value=y.scale}function u(E,y,W,F){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,E.size.value=y.size*W,E.scale.value=F*.5,y.map&&(E.map.value=y.map,t(y.map,E.uvTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest)}function c(E,y){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,E.rotation.value=y.rotation,y.map&&(E.map.value=y.map,t(y.map,E.mapTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest)}function p(E,y){E.specular.value.copy(y.specular),E.shininess.value=Math.max(y.shininess,1e-4)}function g(E,y){y.gradientMap&&(E.gradientMap.value=y.gradientMap)}function _(E,y){E.metalness.value=y.metalness,y.metalnessMap&&(E.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,E.metalnessMapTransform)),E.roughness.value=y.roughness,y.roughnessMap&&(E.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,E.roughnessMapTransform)),y.envMap&&(E.envMapIntensity.value=y.envMapIntensity)}function x(E,y,W){E.ior.value=y.ior,y.sheen>0&&(E.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),E.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(E.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,E.sheenColorMapTransform)),y.sheenRoughnessMap&&(E.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,E.sheenRoughnessMapTransform))),y.clearcoat>0&&(E.clearcoat.value=y.clearcoat,E.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(E.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,E.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(E.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(E.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===lr&&E.clearcoatNormalScale.value.negate())),y.dispersion>0&&(E.dispersion.value=y.dispersion),y.iridescence>0&&(E.iridescence.value=y.iridescence,E.iridescenceIOR.value=y.iridescenceIOR,E.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(E.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,E.iridescenceMapTransform)),y.iridescenceThicknessMap&&(E.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,E.iridescenceThicknessMapTransform))),y.transmission>0&&(E.transmission.value=y.transmission,E.transmissionSamplerMap.value=W.texture,E.transmissionSamplerSize.value.set(W.width,W.height),y.transmissionMap&&(E.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,E.transmissionMapTransform)),E.thickness.value=y.thickness,y.thicknessMap&&(E.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,E.thicknessMapTransform)),E.attenuationDistance.value=y.attenuationDistance,E.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(E.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(E.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,E.anisotropyMapTransform))),E.specularIntensity.value=y.specularIntensity,E.specularColor.value.copy(y.specularColor),y.specularColorMap&&(E.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,E.specularColorMapTransform)),y.specularIntensityMap&&(E.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,E.specularIntensityMapTransform))}function v(E,y){y.matcap&&(E.matcap.value=y.matcap)}function R(E,y){let W=e.get(y).light;E.referencePosition.value.setFromMatrixPosition(W.matrixWorld),E.nearDistance.value=W.shadow.camera.near,E.farDistance.value=W.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function GS(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(W,F){let I=F.program;n.uniformBlockBinding(W,I)}function c(W,F){let I=r[W.id];I===void 0&&(v(W),I=p(W),r[W.id]=I,W.addEventListener("dispose",E));let j=F.program;n.updateUBOMapping(W,j);let q=e.render.frame;s[W.id]!==q&&(_(W),s[W.id]=q)}function p(W){let F=g();W.__bindingPointIndex=F;let I=i.createBuffer(),j=W.__size,q=W.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,j,q),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,F,I),I}function g(){for(let W=0;W<o;W++)if(a.indexOf(W)===-1)return a.push(W),W;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(W){let F=r[W.id],I=W.uniforms,j=W.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let q=0,Q=I.length;q<Q;q++){let ee=Array.isArray(I[q])?I[q]:[I[q]];for(let D=0,P=ee.length;D<P;D++){let J=ee[D];if(x(J,q,D,j)===!0){let G=J.__offset,me=Array.isArray(J.value)?J.value:[J.value],be=0;for(let ke=0;ke<me.length;ke++){let _e=me[ke],je=R(_e);typeof _e=="number"||typeof _e=="boolean"?(J.__data[0]=_e,i.bufferSubData(i.UNIFORM_BUFFER,G+be,J.__data)):_e.isMatrix3?(J.__data[0]=_e.elements[0],J.__data[1]=_e.elements[1],J.__data[2]=_e.elements[2],J.__data[3]=0,J.__data[4]=_e.elements[3],J.__data[5]=_e.elements[4],J.__data[6]=_e.elements[5],J.__data[7]=0,J.__data[8]=_e.elements[6],J.__data[9]=_e.elements[7],J.__data[10]=_e.elements[8],J.__data[11]=0):(_e.toArray(J.__data,be),be+=je.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,J.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(W,F,I,j){let q=W.value,Q=F+"_"+I;if(j[Q]===void 0)return typeof q=="number"||typeof q=="boolean"?j[Q]=q:j[Q]=q.clone(),!0;{let ee=j[Q];if(typeof q=="number"||typeof q=="boolean"){if(ee!==q)return j[Q]=q,!0}else if(ee.equals(q)===!1)return ee.copy(q),!0}return!1}function v(W){let F=W.uniforms,I=0,j=16;for(let Q=0,ee=F.length;Q<ee;Q++){let D=Array.isArray(F[Q])?F[Q]:[F[Q]];for(let P=0,J=D.length;P<J;P++){let G=D[P],me=Array.isArray(G.value)?G.value:[G.value];for(let be=0,ke=me.length;be<ke;be++){let _e=me[be],je=R(_e),fe=I%j,wt=fe%je.boundary,dt=fe+wt;I+=wt,dt!==0&&j-dt<je.storage&&(I+=j-dt),G.__data=new Float32Array(je.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=I,I+=je.storage}}}let q=I%j;return q>0&&(I+=j-q),W.__size=I,W.__cache={},this}function R(W){let F={boundary:0,storage:0};return typeof W=="number"||typeof W=="boolean"?(F.boundary=4,F.storage=4):W.isVector2?(F.boundary=8,F.storage=8):W.isVector3||W.isColor?(F.boundary=16,F.storage=12):W.isVector4?(F.boundary=16,F.storage=16):W.isMatrix3?(F.boundary=48,F.storage=48):W.isMatrix4?(F.boundary=64,F.storage=64):W.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",W),F}function E(W){let F=W.target;F.removeEventListener("dispose",E);let I=a.indexOf(F.__bindingPointIndex);a.splice(I,1),i.deleteBuffer(r[F.id]),delete r[F.id],delete s[F.id]}function y(){for(let W in r)i.deleteBuffer(r[W]);a=[],r={},s={}}return{bind:u,update:c,dispose:y}}var md=class{constructor(e={}){let{canvas:t=B1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=new Uint32Array(4),R=new Int32Array(4),E=null,y=null,W=[],F=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qi,this.toneMapping=Fa,this.toneMappingExposure=1;let I=this,j=!1,q=0,Q=0,ee=null,D=-1,P=null,J=new ni,G=new ni,me=null,be=new un(0),ke=0,_e=t.width,je=t.height,fe=1,wt=null,dt=null,Ct=new ni(0,0,_e,je),Zt=new ni(0,0,_e,je),Bn=!1,Te=new Wl,ot=!1,qt=!1,_t=new vi,Dt=new vi,_n=new X,pn=new ni,ei={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function pe(){return ee===null?fe:1}let O=n;function Jt(U,se){return t.getContext(U,se)}try{let U={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",bt,!1),O===null){let se="webgl2";if(O=Jt(se,U),O===null)throw Jt(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let st,Ht,yt,Vt,St,N,A,de,Be,ze,Oe,Qe,ft,Et,Ln,ct,Gt,Wt,zt,gt,Pn,Yt,oi,le;function pt(){st=new ab(O),st.init(),Yt=new BS(O,st),Ht=new eb(O,st,e,Yt),yt=new FS(O,st),Ht.reverseDepthBuffer&&_&&yt.buffers.depth.setReversed(!0),Vt=new cb(O),St=new bS,N=new NS(O,st,yt,St,Ht,Yt,Vt),A=new nb(I),de=new sb(I),Be=new gy(O),oi=new QM(O,Be),ze=new ob(O,Be,Vt,oi),Oe=new hb(O,ze,Be,Vt),zt=new ub(O,Ht,N),ct=new tb(St),Qe=new MS(I,A,de,st,Ht,oi,ct),ft=new VS(I,St),Et=new ES,Ln=new PS(st),Wt=new JM(I,A,de,yt,Oe,x,u),Gt=new DS(I,Oe,Ht),le=new GS(O,Vt,Ht,yt),gt=new jM(O,st,Vt),Pn=new lb(O,st,Vt),Vt.programs=Qe.programs,I.capabilities=Ht,I.extensions=st,I.properties=St,I.renderLists=Et,I.shadowMap=Gt,I.state=yt,I.info=Vt}pt();let Pe=new tm(I,O);this.xr=Pe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let U=st.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=st.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(U){U!==void 0&&(fe=U,this.setSize(_e,je,!1))},this.getSize=function(U){return U.set(_e,je)},this.setSize=function(U,se,ye=!0){if(Pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}_e=U,je=se,t.width=Math.floor(U*fe),t.height=Math.floor(se*fe),ye===!0&&(t.style.width=U+"px",t.style.height=se+"px"),this.setViewport(0,0,U,se)},this.getDrawingBufferSize=function(U){return U.set(_e*fe,je*fe).floor()},this.setDrawingBufferSize=function(U,se,ye){_e=U,je=se,fe=ye,t.width=Math.floor(U*ye),t.height=Math.floor(se*ye),this.setViewport(0,0,U,se)},this.getCurrentViewport=function(U){return U.copy(J)},this.getViewport=function(U){return U.copy(Ct)},this.setViewport=function(U,se,ye,Se){U.isVector4?Ct.set(U.x,U.y,U.z,U.w):Ct.set(U,se,ye,Se),yt.viewport(J.copy(Ct).multiplyScalar(fe).round())},this.getScissor=function(U){return U.copy(Zt)},this.setScissor=function(U,se,ye,Se){U.isVector4?Zt.set(U.x,U.y,U.z,U.w):Zt.set(U,se,ye,Se),yt.scissor(G.copy(Zt).multiplyScalar(fe).round())},this.getScissorTest=function(){return Bn},this.setScissorTest=function(U){yt.setScissorTest(Bn=U)},this.setOpaqueSort=function(U){wt=U},this.setTransparentSort=function(U){dt=U},this.getClearColor=function(U){return U.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(U=!0,se=!0,ye=!0){let Se=0;if(U){let ue=!1;if(ee!==null){let et=ee.texture.format;ue=et===zf||et===Bf||et===Nf}if(ue){let et=ee.texture.type,At=et===fa||et===_o||et===Ql||et===nl||et===Uf||et===Ff,ut=Wt.getClearColor(),Ye=Wt.getClearAlpha(),We=ut.r,rn=ut.g,It=ut.b;At?(v[0]=We,v[1]=rn,v[2]=It,v[3]=Ye,O.clearBufferuiv(O.COLOR,0,v)):(R[0]=We,R[1]=rn,R[2]=It,R[3]=Ye,O.clearBufferiv(O.COLOR,0,R))}else Se|=O.COLOR_BUFFER_BIT}se&&(Se|=O.DEPTH_BUFFER_BIT),ye&&(Se|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",bt,!1),Wt.dispose(),Et.dispose(),Ln.dispose(),St.dispose(),A.dispose(),de.dispose(),Oe.dispose(),oi.dispose(),le.dispose(),Qe.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",ms),Pe.removeEventListener("sessionend",Di),Hr.stop()};function Ge(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;let U=Vt.autoReset,se=Gt.enabled,ye=Gt.autoUpdate,Se=Gt.needsUpdate,ue=Gt.type;pt(),Vt.autoReset=U,Gt.enabled=se,Gt.autoUpdate=ye,Gt.needsUpdate=Se,Gt.type=ue}function bt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function rt(U){let se=U.target;se.removeEventListener("dispose",rt),Wn(se)}function Wn(U){xi(U),St.remove(U)}function xi(U){let se=St.get(U).programs;se!==void 0&&(se.forEach(function(ye){Qe.releaseProgram(ye)}),U.isShaderMaterial&&Qe.releaseShaderCache(U))}this.renderBufferDirect=function(U,se,ye,Se,ue,et){se===null&&(se=ei);let At=ue.isMesh&&ue.matrixWorld.determinant()<0,ut=bo(U,se,ye,Se,ue);yt.setMaterial(Se,At);let Ye=ye.index,We=1;if(Se.wireframe===!0){if(Ye=ze.getWireframeAttribute(ye),Ye===void 0)return;We=2}let rn=ye.drawRange,It=ye.attributes.position,vn=rn.start*We,Hn=(rn.start+rn.count)*We;et!==null&&(vn=Math.max(vn,et.start*We),Hn=Math.min(Hn,(et.start+et.count)*We)),Ye!==null?(vn=Math.max(vn,0),Hn=Math.min(Hn,Ye.count)):It!=null&&(vn=Math.max(vn,0),Hn=Math.min(Hn,It.count));let Ti=Hn-vn;if(Ti<0||Ti===1/0)return;oi.setup(ue,Se,ut,ye,Ye);let mi,Xn=gt;if(Ye!==null&&(mi=Be.get(Ye),Xn=Pn,Xn.setIndex(mi)),ue.isMesh)Se.wireframe===!0?(yt.setLineWidth(Se.wireframeLinewidth*pe()),Xn.setMode(O.LINES)):Xn.setMode(O.TRIANGLES);else if(ue.isLine){let jt=Se.linewidth;jt===void 0&&(jt=1),yt.setLineWidth(jt*pe()),ue.isLineSegments?Xn.setMode(O.LINES):ue.isLineLoop?Xn.setMode(O.LINE_LOOP):Xn.setMode(O.LINE_STRIP)}else ue.isPoints?Xn.setMode(O.POINTS):ue.isSprite&&Xn.setMode(O.TRIANGLES);if(ue.isBatchedMesh)if(ue._multiDrawInstances!==null)Xn.renderMultiDrawInstances(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount,ue._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Xn.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let jt=ue._multiDrawStarts,_i=ue._multiDrawCounts,$n=ue._multiDrawCount,Cr=Ye?Be.get(Ye).bytesPerElement:1,Js=St.get(Se).currentProgram.getUniforms();for(let Ui=0;Ui<$n;Ui++)Js.setValue(O,"_gl_DrawID",Ui),Xn.render(jt[Ui]/Cr,_i[Ui])}else if(ue.isInstancedMesh)Xn.renderInstances(vn,Ti,ue.count);else if(ye.isInstancedBufferGeometry){let jt=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,_i=Math.min(ye.instanceCount,jt);Xn.renderInstances(vn,Ti,_i)}else Xn.render(vn,Ti)};function qn(U,se,ye){U.transparent===!0&&U.side===Gi&&U.forceSinglePass===!1?(U.side=lr,U.needsUpdate=!0,Kn(U,se,ye),U.side=Ys,U.needsUpdate=!0,Kn(U,se,ye),U.side=Gi):Kn(U,se,ye)}this.compile=function(U,se,ye=null){ye===null&&(ye=U),y=Ln.get(ye),y.init(se),F.push(y),ye.traverseVisible(function(ue){ue.isLight&&ue.layers.test(se.layers)&&(y.pushLight(ue),ue.castShadow&&y.pushShadow(ue))}),U!==ye&&U.traverseVisible(function(ue){ue.isLight&&ue.layers.test(se.layers)&&(y.pushLight(ue),ue.castShadow&&y.pushShadow(ue))}),y.setupLights();let Se=new Set;return U.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let et=ue.material;if(et)if(Array.isArray(et))for(let At=0;At<et.length;At++){let ut=et[At];qn(ut,ye,ue),Se.add(ut)}else qn(et,ye,ue),Se.add(et)}),F.pop(),y=null,Se},this.compileAsync=function(U,se,ye=null){let Se=this.compile(U,se,ye);return new Promise(ue=>{function et(){if(Se.forEach(function(At){St.get(At).currentProgram.isReady()&&Se.delete(At)}),Se.size===0){ue(U);return}setTimeout(et,10)}st.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Oi=null;function ir(U){Oi&&Oi(U)}function ms(){Hr.stop()}function Di(){Hr.start()}let Hr=new mv;Hr.setAnimationLoop(ir),typeof self<"u"&&Hr.setContext(self),this.setAnimationLoop=function(U){Oi=U,Pe.setAnimationLoop(U),U===null?Hr.stop():Hr.start()},Pe.addEventListener("sessionstart",ms),Pe.addEventListener("sessionend",Di),this.render=function(U,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(se),se=Pe.getCamera()),U.isScene===!0&&U.onBeforeRender(I,U,se,ee),y=Ln.get(U,F.length),y.init(se),F.push(y),Dt.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Te.setFromProjectionMatrix(Dt),qt=this.localClippingEnabled,ot=ct.init(this.clippingPlanes,qt),E=Et.get(U,W.length),E.init(),W.push(E),Pe.enabled===!0&&Pe.isPresenting===!0){let et=I.xr.getDepthSensingMesh();et!==null&&An(et,se,-1/0,I.sortObjects)}An(U,se,0,I.sortObjects),E.finish(),I.sortObjects===!0&&E.sort(wt,dt),He=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,He&&Wt.addToRenderList(E,U),this.info.render.frame++,ot===!0&&ct.beginShadows();let ye=y.state.shadowsArray;Gt.render(ye,U,se),ot===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Se=E.opaque,ue=E.transmissive;if(y.setupLights(),se.isArrayCamera){let et=se.cameras;if(ue.length>0)for(let At=0,ut=et.length;At<ut;At++){let Ye=et[At];Ut(Se,ue,U,Ye)}He&&Wt.render(U);for(let At=0,ut=et.length;At<ut;At++){let Ye=et[At];Ns(E,U,Ye,Ye.viewport)}}else ue.length>0&&Ut(Se,ue,U,se),He&&Wt.render(U),Ns(E,U,se);ee!==null&&(N.updateMultisampleRenderTarget(ee),N.updateRenderTargetMipmap(ee)),U.isScene===!0&&U.onAfterRender(I,U,se),oi.resetDefaultState(),D=-1,P=null,F.pop(),F.length>0?(y=F[F.length-1],ot===!0&&ct.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,W.pop(),W.length>0?E=W[W.length-1]:E=null};function An(U,se,ye,Se){if(U.visible===!1)return;if(U.layers.test(se.layers)){if(U.isGroup)ye=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(se);else if(U.isLight)y.pushLight(U),U.castShadow&&y.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Te.intersectsSprite(U)){Se&&pn.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Dt);let At=Oe.update(U),ut=U.material;ut.visible&&E.push(U,At,ut,ye,pn.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Te.intersectsObject(U))){let At=Oe.update(U),ut=U.material;if(Se&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),pn.copy(U.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),pn.copy(At.boundingSphere.center)),pn.applyMatrix4(U.matrixWorld).applyMatrix4(Dt)),Array.isArray(ut)){let Ye=At.groups;for(let We=0,rn=Ye.length;We<rn;We++){let It=Ye[We],vn=ut[It.materialIndex];vn&&vn.visible&&E.push(U,At,vn,ye,pn.z,It)}}else ut.visible&&E.push(U,At,ut,ye,pn.z,null)}}let et=U.children;for(let At=0,ut=et.length;At<ut;At++)An(et[At],se,ye,Se)}function Ns(U,se,ye,Se){let ue=U.opaque,et=U.transmissive,At=U.transparent;y.setupLightsView(ye),ot===!0&&ct.setGlobalState(I.clippingPlanes,ye),Se&&yt.viewport(J.copy(Se)),ue.length>0&&Mi(ue,se,ye),et.length>0&&Mi(et,se,ye),At.length>0&&Mi(At,se,ye),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ut(U,se,ye,Se){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[Se.id]===void 0&&(y.state.transmissionRenderTarget[Se.id]=new or(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?zr:fa,minFilter:xo,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ri.workingColorSpace}));let et=y.state.transmissionRenderTarget[Se.id],At=Se.viewport||J;et.setSize(At.z,At.w);let ut=I.getRenderTarget();I.setRenderTarget(et),I.getClearColor(be),ke=I.getClearAlpha(),ke<1&&I.setClearColor(16777215,.5),I.clear(),He&&Wt.render(ye);let Ye=I.toneMapping;I.toneMapping=Fa;let We=Se.viewport;if(Se.viewport!==void 0&&(Se.viewport=void 0),y.setupLightsView(Se),ot===!0&&ct.setGlobalState(I.clippingPlanes,Se),Mi(U,ye,Se),N.updateMultisampleRenderTarget(et),N.updateRenderTargetMipmap(et),st.has("WEBGL_multisampled_render_to_texture")===!1){let rn=!1;for(let It=0,vn=se.length;It<vn;It++){let Hn=se[It],Ti=Hn.object,mi=Hn.geometry,Xn=Hn.material,jt=Hn.group;if(Xn.side===Gi&&Ti.layers.test(Se.layers)){let _i=Xn.side;Xn.side=lr,Xn.needsUpdate=!0,li(Ti,ye,Se,mi,Xn,jt),Xn.side=_i,Xn.needsUpdate=!0,rn=!0}}rn===!0&&(N.updateMultisampleRenderTarget(et),N.updateRenderTargetMipmap(et))}I.setRenderTarget(ut),I.setClearColor(be,ke),We!==void 0&&(Se.viewport=We),I.toneMapping=Ye}function Mi(U,se,ye){let Se=se.isScene===!0?se.overrideMaterial:null;for(let ue=0,et=U.length;ue<et;ue++){let At=U[ue],ut=At.object,Ye=At.geometry,We=Se===null?At.material:Se,rn=At.group;ut.layers.test(ye.layers)&&li(ut,se,ye,Ye,We,rn)}}function li(U,se,ye,Se,ue,et){U.onBeforeRender(I,se,ye,Se,ue,et),U.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ue.onBeforeRender(I,se,ye,Se,U,et),ue.transparent===!0&&ue.side===Gi&&ue.forceSinglePass===!1?(ue.side=lr,ue.needsUpdate=!0,I.renderBufferDirect(ye,se,Se,ue,U,et),ue.side=Ys,ue.needsUpdate=!0,I.renderBufferDirect(ye,se,Se,ue,U,et),ue.side=Gi):I.renderBufferDirect(ye,se,Se,ue,U,et),U.onAfterRender(I,se,ye,Se,ue,et)}function Kn(U,se,ye){se.isScene!==!0&&(se=ei);let Se=St.get(U),ue=y.state.lights,et=y.state.shadowsArray,At=ue.state.version,ut=Qe.getParameters(U,ue.state,et,se,ye),Ye=Qe.getProgramCacheKey(ut),We=Se.programs;Se.environment=U.isMeshStandardMaterial?se.environment:null,Se.fog=se.fog,Se.envMap=(U.isMeshStandardMaterial?de:A).get(U.envMap||Se.environment),Se.envMapRotation=Se.environment!==null&&U.envMap===null?se.environmentRotation:U.envMapRotation,We===void 0&&(U.addEventListener("dispose",rt),We=new Map,Se.programs=We);let rn=We.get(Ye);if(rn!==void 0){if(Se.currentProgram===rn&&Se.lightsStateVersion===At)return Bs(U,ut),rn}else ut.uniforms=Qe.getUniforms(U),U.onBeforeCompile(ut,I),rn=Qe.acquireProgram(ut,Ye),We.set(Ye,rn),Se.uniforms=ut.uniforms;let It=Se.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(It.clippingPlanes=ct.uniform),Bs(U,ut),Se.needsLights=Wi(U),Se.lightsStateVersion=At,Se.needsLights&&(It.ambientLightColor.value=ue.state.ambient,It.lightProbe.value=ue.state.probe,It.directionalLights.value=ue.state.directional,It.directionalLightShadows.value=ue.state.directionalShadow,It.spotLights.value=ue.state.spot,It.spotLightShadows.value=ue.state.spotShadow,It.rectAreaLights.value=ue.state.rectArea,It.ltc_1.value=ue.state.rectAreaLTC1,It.ltc_2.value=ue.state.rectAreaLTC2,It.pointLights.value=ue.state.point,It.pointLightShadows.value=ue.state.pointShadow,It.hemisphereLights.value=ue.state.hemi,It.directionalShadowMap.value=ue.state.directionalShadowMap,It.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,It.spotShadowMap.value=ue.state.spotShadowMap,It.spotLightMatrix.value=ue.state.spotLightMatrix,It.spotLightMap.value=ue.state.spotLightMap,It.pointShadowMap.value=ue.state.pointShadowMap,It.pointShadowMatrix.value=ue.state.pointShadowMatrix),Se.currentProgram=rn,Se.uniformsList=null,rn}function Vr(U){if(U.uniformsList===null){let se=U.currentProgram.getUniforms();U.uniformsList=nc.seqWithValue(se.seq,U.uniforms)}return U.uniformsList}function Bs(U,se){let ye=St.get(U);ye.outputColorSpace=se.outputColorSpace,ye.batching=se.batching,ye.batchingColor=se.batchingColor,ye.instancing=se.instancing,ye.instancingColor=se.instancingColor,ye.instancingMorph=se.instancingMorph,ye.skinning=se.skinning,ye.morphTargets=se.morphTargets,ye.morphNormals=se.morphNormals,ye.morphColors=se.morphColors,ye.morphTargetsCount=se.morphTargetsCount,ye.numClippingPlanes=se.numClippingPlanes,ye.numIntersection=se.numClipIntersection,ye.vertexAlphas=se.vertexAlphas,ye.vertexTangents=se.vertexTangents,ye.toneMapping=se.toneMapping}function bo(U,se,ye,Se,ue){se.isScene!==!0&&(se=ei),N.resetTextureUnits();let et=se.fog,At=Se.isMeshStandardMaterial?se.environment:null,ut=ee===null?I.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Wo,Ye=(Se.isMeshStandardMaterial?de:A).get(Se.envMap||At),We=Se.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,rn=!!ye.attributes.tangent&&(!!Se.normalMap||Se.anisotropy>0),It=!!ye.morphAttributes.position,vn=!!ye.morphAttributes.normal,Hn=!!ye.morphAttributes.color,Ti=Fa;Se.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ti=I.toneMapping);let mi=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,Xn=mi!==void 0?mi.length:0,jt=St.get(Se),_i=y.state.lights;if(ot===!0&&(qt===!0||U!==P)){let bi=U===P&&Se.id===D;ct.setState(Se,U,bi)}let $n=!1;Se.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==_i.state.version||jt.outputColorSpace!==ut||ue.isBatchedMesh&&jt.batching===!1||!ue.isBatchedMesh&&jt.batching===!0||ue.isBatchedMesh&&jt.batchingColor===!0&&ue.colorTexture===null||ue.isBatchedMesh&&jt.batchingColor===!1&&ue.colorTexture!==null||ue.isInstancedMesh&&jt.instancing===!1||!ue.isInstancedMesh&&jt.instancing===!0||ue.isSkinnedMesh&&jt.skinning===!1||!ue.isSkinnedMesh&&jt.skinning===!0||ue.isInstancedMesh&&jt.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&jt.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&jt.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&jt.instancingMorph===!1&&ue.morphTexture!==null||jt.envMap!==Ye||Se.fog===!0&&jt.fog!==et||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==ct.numPlanes||jt.numIntersection!==ct.numIntersection)||jt.vertexAlphas!==We||jt.vertexTangents!==rn||jt.morphTargets!==It||jt.morphNormals!==vn||jt.morphColors!==Hn||jt.toneMapping!==Ti||jt.morphTargetsCount!==Xn)&&($n=!0):($n=!0,jt.__version=Se.version);let Cr=jt.currentProgram;$n===!0&&(Cr=Kn(Se,se,ue));let Js=!1,Ui=!1,zs=!1,Zn=Cr.getUniforms(),Fi=jt.uniforms;if(yt.useProgram(Cr.program)&&(Js=!0,Ui=!0,zs=!0),Se.id!==D&&(D=Se.id,Ui=!0),Js||P!==U){yt.buffers.depth.getReversed()?(_t.copy(U.projectionMatrix),k1(_t),O1(_t),Zn.setValue(O,"projectionMatrix",_t)):Zn.setValue(O,"projectionMatrix",U.projectionMatrix),Zn.setValue(O,"viewMatrix",U.matrixWorldInverse);let yi=Zn.map.cameraPosition;yi!==void 0&&yi.setValue(O,_n.setFromMatrixPosition(U.matrixWorld)),Ht.logarithmicDepthBuffer&&Zn.setValue(O,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Se.isMeshPhongMaterial||Se.isMeshToonMaterial||Se.isMeshLambertMaterial||Se.isMeshBasicMaterial||Se.isMeshStandardMaterial||Se.isShaderMaterial)&&Zn.setValue(O,"isOrthographic",U.isOrthographicCamera===!0),P!==U&&(P=U,Ui=!0,zs=!0)}if(ue.isSkinnedMesh){Zn.setOptional(O,ue,"bindMatrix"),Zn.setOptional(O,ue,"bindMatrixInverse");let bi=ue.skeleton;bi&&(bi.boneTexture===null&&bi.computeBoneTexture(),Zn.setValue(O,"boneTexture",bi.boneTexture,N))}ue.isBatchedMesh&&(Zn.setOptional(O,ue,"batchingTexture"),Zn.setValue(O,"batchingTexture",ue._matricesTexture,N),Zn.setOptional(O,ue,"batchingIdTexture"),Zn.setValue(O,"batchingIdTexture",ue._indirectTexture,N),Zn.setOptional(O,ue,"batchingColorTexture"),ue._colorsTexture!==null&&Zn.setValue(O,"batchingColorTexture",ue._colorsTexture,N));let Ni=ye.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&zt.update(ue,ye,Cr),(Ui||jt.receiveShadow!==ue.receiveShadow)&&(jt.receiveShadow=ue.receiveShadow,Zn.setValue(O,"receiveShadow",ue.receiveShadow)),Se.isMeshGouraudMaterial&&Se.envMap!==null&&(Fi.envMap.value=Ye,Fi.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),Se.isMeshStandardMaterial&&Se.envMap===null&&se.environment!==null&&(Fi.envMapIntensity.value=se.environmentIntensity),Ui&&(Zn.setValue(O,"toneMappingExposure",I.toneMappingExposure),jt.needsLights&&Zi(Fi,zs),et&&Se.fog===!0&&ft.refreshFogUniforms(Fi,et),ft.refreshMaterialUniforms(Fi,Se,fe,je,y.state.transmissionRenderTarget[U.id]),nc.upload(O,Vr(jt),Fi,N)),Se.isShaderMaterial&&Se.uniformsNeedUpdate===!0&&(nc.upload(O,Vr(jt),Fi,N),Se.uniformsNeedUpdate=!1),Se.isSpriteMaterial&&Zn.setValue(O,"center",ue.center),Zn.setValue(O,"modelViewMatrix",ue.modelViewMatrix),Zn.setValue(O,"normalMatrix",ue.normalMatrix),Zn.setValue(O,"modelMatrix",ue.matrixWorld),Se.isShaderMaterial||Se.isRawShaderMaterial){let bi=Se.uniformsGroups;for(let yi=0,Gr=bi.length;yi<Gr;yi++){let gs=bi[yi];le.update(gs,Cr),le.bind(gs,Cr)}}return Cr}function Zi(U,se){U.ambientLightColor.needsUpdate=se,U.lightProbe.needsUpdate=se,U.directionalLights.needsUpdate=se,U.directionalLightShadows.needsUpdate=se,U.pointLights.needsUpdate=se,U.pointLightShadows.needsUpdate=se,U.spotLights.needsUpdate=se,U.spotLightShadows.needsUpdate=se,U.rectAreaLights.needsUpdate=se,U.hemisphereLights.needsUpdate=se}function Wi(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(U,se,ye){St.get(U.texture).__webglTexture=se,St.get(U.depthTexture).__webglTexture=ye;let Se=St.get(U);Se.__hasExternalTextures=!0,Se.__autoAllocateDepthBuffer=ye===void 0,Se.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,se){let ye=St.get(U);ye.__webglFramebuffer=se,ye.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(U,se=0,ye=0){ee=U,q=se,Q=ye;let Se=!0,ue=null,et=!1,At=!1;if(U){let Ye=St.get(U);if(Ye.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(O.FRAMEBUFFER,null),Se=!1;else if(Ye.__webglFramebuffer===void 0)N.setupRenderTarget(U);else if(Ye.__hasExternalTextures)N.rebindTextures(U,St.get(U.texture).__webglTexture,St.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let It=U.depthTexture;if(Ye.__boundDepthTexture!==It){if(It!==null&&St.has(It)&&(U.width!==It.image.width||U.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(U)}}let We=U.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(At=!0);let rn=St.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(rn[se])?ue=rn[se][ye]:ue=rn[se],et=!0):U.samples>0&&N.useMultisampledRTT(U)===!1?ue=St.get(U).__webglMultisampledFramebuffer:Array.isArray(rn)?ue=rn[ye]:ue=rn,J.copy(U.viewport),G.copy(U.scissor),me=U.scissorTest}else J.copy(Ct).multiplyScalar(fe).floor(),G.copy(Zt).multiplyScalar(fe).floor(),me=Bn;if(yt.bindFramebuffer(O.FRAMEBUFFER,ue)&&Se&&yt.drawBuffers(U,ue),yt.viewport(J),yt.scissor(G),yt.setScissorTest(me),et){let Ye=St.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ye.__webglTexture,ye)}else if(At){let Ye=St.get(U.texture),We=se||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ye.__webglTexture,ye||0,We)}D=-1},this.readRenderTargetPixels=function(U,se,ye,Se,ue,et,At){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=St.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&At!==void 0&&(ut=ut[At]),ut){yt.bindFramebuffer(O.FRAMEBUFFER,ut);try{let Ye=U.texture,We=Ye.format,rn=Ye.type;if(!Ht.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(rn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=U.width-Se&&ye>=0&&ye<=U.height-ue&&O.readPixels(se,ye,Se,ue,Yt.convert(We),Yt.convert(rn),et)}finally{let Ye=ee!==null?St.get(ee).__webglFramebuffer:null;yt.bindFramebuffer(O.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(U,se,ye,Se,ue,et,At){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=St.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&At!==void 0&&(ut=ut[At]),ut){let Ye=U.texture,We=Ye.format,rn=Ye.type;if(!Ht.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(rn))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=U.width-Se&&ye>=0&&ye<=U.height-ue){yt.bindFramebuffer(O.FRAMEBUFFER,ut);let It=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,It),O.bufferData(O.PIXEL_PACK_BUFFER,et.byteLength,O.STREAM_READ),O.readPixels(se,ye,Se,ue,Yt.convert(We),Yt.convert(rn),0);let vn=ee!==null?St.get(ee).__webglFramebuffer:null;yt.bindFramebuffer(O.FRAMEBUFFER,vn);let Hn=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await z1(O,Hn,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,It),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,et),O.deleteBuffer(It),O.deleteSync(Hn),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,se=null,ye=0){U.isTexture!==!0&&(il("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,U=arguments[1]);let Se=Math.pow(2,-ye),ue=Math.floor(U.image.width*Se),et=Math.floor(U.image.height*Se),At=se!==null?se.x:0,ut=se!==null?se.y:0;N.setTexture2D(U,0),O.copyTexSubImage2D(O.TEXTURE_2D,ye,0,0,At,ut,ue,et),yt.unbindTexture()};let On=O.createFramebuffer(),Yi=O.createFramebuffer();this.copyTextureToTexture=function(U,se,ye=null,Se=null,ue=0,et=null){U.isTexture!==!0&&(il("WebGLRenderer: copyTextureToTexture function signature has changed."),Se=arguments[0]||null,U=arguments[1],se=arguments[2],et=arguments[3]||0,ye=null),et===null&&(ue!==0?(il("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=ue,ue=0):et=0);let At,ut,Ye,We,rn,It,vn,Hn,Ti,mi=U.isCompressedTexture?U.mipmaps[et]:U.image;if(ye!==null)At=ye.max.x-ye.min.x,ut=ye.max.y-ye.min.y,Ye=ye.isBox3?ye.max.z-ye.min.z:1,We=ye.min.x,rn=ye.min.y,It=ye.isBox3?ye.min.z:0;else{let Ni=Math.pow(2,-ue);At=Math.floor(mi.width*Ni),ut=Math.floor(mi.height*Ni),U.isDataArrayTexture?Ye=mi.depth:U.isData3DTexture?Ye=Math.floor(mi.depth*Ni):Ye=1,We=0,rn=0,It=0}Se!==null?(vn=Se.x,Hn=Se.y,Ti=Se.z):(vn=0,Hn=0,Ti=0);let Xn=Yt.convert(se.format),jt=Yt.convert(se.type),_i;se.isData3DTexture?(N.setTexture3D(se,0),_i=O.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(N.setTexture2DArray(se,0),_i=O.TEXTURE_2D_ARRAY):(N.setTexture2D(se,0),_i=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,se.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,se.unpackAlignment);let $n=O.getParameter(O.UNPACK_ROW_LENGTH),Cr=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Js=O.getParameter(O.UNPACK_SKIP_PIXELS),Ui=O.getParameter(O.UNPACK_SKIP_ROWS),zs=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,mi.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,mi.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,We),O.pixelStorei(O.UNPACK_SKIP_ROWS,rn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,It);let Zn=U.isDataArrayTexture||U.isData3DTexture,Fi=se.isDataArrayTexture||se.isData3DTexture;if(U.isDepthTexture){let Ni=St.get(U),bi=St.get(se),yi=St.get(Ni.__renderTarget),Gr=St.get(bi.__renderTarget);yt.bindFramebuffer(O.READ_FRAMEBUFFER,yi.__webglFramebuffer),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Gr.__webglFramebuffer);for(let gs=0;gs<Ye;gs++)Zn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(U).__webglTexture,ue,It+gs),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(se).__webglTexture,et,Ti+gs)),O.blitFramebuffer(We,rn,At,ut,vn,Hn,At,ut,O.DEPTH_BUFFER_BIT,O.NEAREST);yt.bindFramebuffer(O.READ_FRAMEBUFFER,null),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ue!==0||U.isRenderTargetTexture||St.has(U)){let Ni=St.get(U),bi=St.get(se);yt.bindFramebuffer(O.READ_FRAMEBUFFER,On),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Yi);for(let yi=0;yi<Ye;yi++)Zn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ni.__webglTexture,ue,It+yi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ni.__webglTexture,ue),Fi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,bi.__webglTexture,et,Ti+yi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bi.__webglTexture,et),ue!==0?O.blitFramebuffer(We,rn,At,ut,vn,Hn,At,ut,O.COLOR_BUFFER_BIT,O.NEAREST):Fi?O.copyTexSubImage3D(_i,et,vn,Hn,Ti+yi,We,rn,At,ut):O.copyTexSubImage2D(_i,et,vn,Hn,We,rn,At,ut);yt.bindFramebuffer(O.READ_FRAMEBUFFER,null),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Fi?U.isDataTexture||U.isData3DTexture?O.texSubImage3D(_i,et,vn,Hn,Ti,At,ut,Ye,Xn,jt,mi.data):se.isCompressedArrayTexture?O.compressedTexSubImage3D(_i,et,vn,Hn,Ti,At,ut,Ye,Xn,mi.data):O.texSubImage3D(_i,et,vn,Hn,Ti,At,ut,Ye,Xn,jt,mi):U.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,et,vn,Hn,At,ut,Xn,jt,mi.data):U.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,et,vn,Hn,mi.width,mi.height,Xn,mi.data):O.texSubImage2D(O.TEXTURE_2D,et,vn,Hn,At,ut,Xn,jt,mi);O.pixelStorei(O.UNPACK_ROW_LENGTH,$n),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Cr),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Js),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ui),O.pixelStorei(O.UNPACK_SKIP_IMAGES,zs),et===0&&se.generateMipmaps&&O.generateMipmap(_i),yt.unbindTexture()},this.copyTextureToTexture3D=function(U,se,ye=null,Se=null,ue=0){return U.isTexture!==!0&&(il("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ye=arguments[0]||null,Se=arguments[1]||null,U=arguments[2],se=arguments[3],ue=arguments[4]||0),il('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,se,ye,Se,ue)},this.initRenderTarget=function(U){St.get(U).__webglFramebuffer===void 0&&N.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?N.setTextureCube(U,0):U.isData3DTexture?N.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?N.setTexture2DArray(U,0):N.setTexture2D(U,0),yt.unbindTexture()},this.resetState=function(){q=0,Q=0,ee=null,yt.reset(),oi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return la}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ri._getDrawingBufferColorSpace(e),t.unpackColorSpace=ri._getUnpackColorSpace()}};var vd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Rs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},WS=new Qo(-1,1,1,-1,0,1),im=class extends ai{constructor(){super(),this.setAttribute("position",new si([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new si([0,2,0,0,2,0],2))}},qS=new im,yo=class{constructor(e){this._mesh=new kn(qS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,WS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var sc=class extends Rs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof In?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ba.clone(e.uniforms),this.material=new In({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new yo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var wu=class extends Rs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},xd=class extends Rs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var _d=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new lt);this._width=n.width,this._height=n.height,t=new or(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sc(vd),this.copyPass.material.blending=$s,this.clock=new jo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}wu!==void 0&&(a instanceof wu?n=!0:a instanceof xd&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yd=class extends Rs{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new un}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Mv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new un(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ac=class i extends Rs{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new lt(e.x,e.y):new lt(256,256),this.clearColor=new un(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new or(s,a,{type:zr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){let _=new or(s,a,{type:zr});_.texture.name="UnrealBloomPass.h"+g,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);let x=new or(s,a,{type:zr});x.texture.name="UnrealBloomPass.v"+g,x.texture.generateMipmaps=!1,this.renderTargetsVertical.push(x),s=Math.round(s/2),a=Math.round(a/2)}let o=Mv;this.highPassUniforms=Ba.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new In({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let u=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(u[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new lt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let p=vd;this.copyUniforms=Ba.clone(p.uniforms),this.blendMaterial=new In({uniforms:this.copyUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,blending:Ls,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new un,this.oldClearAlpha=1,this.basic=new Br,this.fsQuad=new yo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new lt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new In({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new In({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ac.BlurDirectionX=new lt(1,0);ac.BlurDirectionY=new lt(0,1);var bv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Md=class extends Rs{constructor(){super();let e=bv;this.uniforms=Ba.clone(e.uniforms),this.material=new uu({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new yo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ri.getTransfer(this._outputColorSpace)===pi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Tf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Af?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Or={name:"Krumme",ort:"Stadtlohn",pfad:"krumme",spektrum:{"1":["#c98a4e",.45]},worte:{funke:"eure neue Website",fest:["Zeigen, was eine Krumme-K\xFCche <em>kann</em>.","Die sch\xF6nsten K\xFCchen <em>ganz oben</em>.","Echte <em>K\xFCchen</em> statt Musterbilder.","Die eigene <em>Schreinerei</em> zeigen.","<em>Material</em>, das man fast anfasst.","Auch in <em>Ahaus</em> und Vreden zu finden.","Zeigen, in welchen <em>H\xE4usern</em> sie stehen.","Schnell zum <em>Termin</em> im Studio.","Einen <em>Monteur</em> f\xFCrs Team finden.","Man soll die <em>Familie</em> dahinter sehen.","Von der Idee bis zur <em>Montage</em>.","Auf dem <em>Handy</em> genauso sch\xF6n."],versteckt:["Griffmulden statt <em>Griffe</em>.","<em>Keramik</em>, die man sp\xFCrt.","Stolz auf <em>Stadtlohn</em>.","Die <em>Ausstellung</em> zeigen.","K\xFCchen seit <em>1969</em>.","Die <em>3D-Planung</em> zeigen.","<em>Sonderma\xDFe</em> sind Alltag.","Nicht wie jedes <em>K\xFCchenstudio</em>.","Kunden kommen <em>wieder</em>.","<em>Landhaus</em> kann auch modern.","Marken, die man <em>kennt</em>.","W\xE4rme durch <em>Holz</em>.","Vom <em>Aufma\xDF</em> bis zur \xDCbergabe.","<em>Bewertungen</em> zeigen.","Anfragen muss <em>ganz einfach</em> sein.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Eure besten K\xFCchen gro\xDF auf der Startseite.","Jede K\xFCche mit Ort, Material und Geschichte.","Die Schreinerei bekommt ihren eigenen Platz.","Keramik, Glas und Nussbaum ganz nah.","Eigene Seiten f\xFCr Ahaus, Vreden und Borken.","Eure K\xFCchen in den H\xE4usern von Engelshove.","Ein Knopf \xFCberall: Beratungstermin.","Bewerben in einer Minute, auch per WhatsApp."],allgemeineDazu:14},konzept:null,station:{breite:3.2,hinweis:"Scrollen: Die K\xFCche entsteht",schild:"F\xFCr Krumme inszeniert",mass:"Breite der Insel",leitText:"eure K\xFCchen, zum Greifen nah"},leit:["der Referenz Engelshove Bau: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"]};var Tu=new X;function Fs(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),u=Math.PI/4;Tu.copy(e),Tu[n]=0,Tu.normalize();let c=.5*a/(a+o),p=1-Tu.angleTo(i)/u;return Math.sign(Tu[t])===1?p*c:o/(a+o)+c+c*(1-p)}var bd=class extends ua{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new X,u=new X,c=new X(e,t,n).divideScalar(2).subScalar(s),p=this.attributes.position.array,g=this.attributes.normal.array,_=this.attributes.uv.array,x=p.length/6,v=new X,R=.5/r;for(let E=0,y=0;E<p.length;E+=3,y+=2)switch(o.fromArray(p,E),u.copy(o),u.x-=Math.sign(u.x)*R,u.y-=Math.sign(u.y)*R,u.z-=Math.sign(u.z)*R,u.normalize(),p[E+0]=c.x*Math.sign(o.x)+u.x*s,p[E+1]=c.y*Math.sign(o.y)+u.y*s,p[E+2]=c.z*Math.sign(o.z)+u.z*s,g[E+0]=u.x,g[E+1]=u.y,g[E+2]=u.z,Math.floor(E/x)){case 0:v.set(1,0,0),_[y+0]=Fs(v,u,"z","y",s,n),_[y+1]=1-Fs(v,u,"y","z",s,t);break;case 1:v.set(-1,0,0),_[y+0]=1-Fs(v,u,"z","y",s,n),_[y+1]=1-Fs(v,u,"y","z",s,t);break;case 2:v.set(0,1,0),_[y+0]=1-Fs(v,u,"x","z",s,e),_[y+1]=Fs(v,u,"z","x",s,n);break;case 3:v.set(0,-1,0),_[y+0]=1-Fs(v,u,"x","z",s,e),_[y+1]=1-Fs(v,u,"z","x",s,n);break;case 4:v.set(0,0,1),_[y+0]=1-Fs(v,u,"x","y",s,e),_[y+1]=1-Fs(v,u,"y","x",s,t);break;case 5:v.set(0,0,-1),_[y+0]=Fs(v,u,"x","y",s,e),_[y+1]=1-Fs(v,u,"y","x",s,t);break}}};function Au(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,u=new ai,c=0;for(let p=0;p<i.length;++p){let g=i[p],_=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in g.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(g.attributes[x]),_++}if(_!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in g.morphAttributes){if(!r.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;a[x]===void 0&&(a[x]=[]),a[x].push(g.morphAttributes[x])}if(e){let x;if(t)x=g.index.count;else if(g.attributes.position!==void 0)x=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;u.addGroup(c,x,p),c+=x}}if(t){let p=0,g=[];for(let _=0;_<i.length;++_){let x=i[_].index;for(let v=0;v<x.count;++v)g.push(x.getX(v)+p);p+=i[_].attributes.position.count}u.setIndex(g)}for(let p in s){let g=Sv(s[p]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;u.setAttribute(p,g)}for(let p in a){let g=a[p][0].length;if(g===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[p]=[];for(let _=0;_<g;++_){let x=[];for(let R=0;R<a[p].length;++R)x.push(a[p][R][_]);let v=Sv(x);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;u.morphAttributes[p].push(v)}}return u}function Sv(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let p=i[c];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=p.gpuType),r!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=p.count*t}let a=new e(s),o=new nn(a,t,n),u=0;for(let c=0;c<i.length;++c){let p=i[c];if(p.isInterleavedBufferAttribute){let g=u/t;for(let _=0,x=p.count;_<x;_++)for(let v=0;v<t;v++){let R=p.getComponent(_,v);o.setComponent(_+g,v,R)}}else a.set(p.array,u);u+=p.count*t}return r!==void 0&&(o.gpuType=r),o}function Ev(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,r=[new X,new X,new X],s=new X,a=new X,o=new X,u=new X;function c(R){let E=~~(R.x*n),y=~~(R.y*n),W=~~(R.z*n);return`${E},${y},${W}`}let p=i.index?i.toNonIndexed():i,g=p.attributes.position,_={};for(let R=0,E=g.count/3;R<E;R++){let y=3*R,W=r[0].fromBufferAttribute(g,y+0),F=r[1].fromBufferAttribute(g,y+1),I=r[2].fromBufferAttribute(g,y+2);s.subVectors(I,F),a.subVectors(W,F);let j=new X().crossVectors(s,a).normalize();for(let q=0;q<3;q++){let Q=r[q],ee=c(Q);ee in _||(_[ee]=[]),_[ee].push(j)}}let x=new Float32Array(g.count*3),v=new nn(x,3,!1);for(let R=0,E=g.count/3;R<E;R++){let y=3*R,W=r[0].fromBufferAttribute(g,y+0),F=r[1].fromBufferAttribute(g,y+1),I=r[2].fromBufferAttribute(g,y+2);s.subVectors(I,F),a.subVectors(W,F),o.crossVectors(s,a).normalize();for(let j=0;j<3;j++){let q=r[j],Q=c(q),ee=_[Q];u.set(0,0,0);for(let D=0,P=ee.length;D<P;D++){let J=ee[D];o.dot(J)>t&&u.add(J)}u.normalize(),v.setXYZ(y+j,u.x,u.y,u.z)}}return p.setAttribute("normal",v),p}var T3=Math.PI/180,ps=Math.PI,rm=10.4,Mo=i=>i/rm,Ru=8.5,Sd=.4,hn={l:3.2,t:1.2,h:.93,platte:.012,sockel:.09},wv=21,Pi={an:[.7,1.7],stein:[1.5,2.7],raum:[3.25,3.75],hub:[3.78,4.55],hahn:[4.45,4.8],zug:[4.75,5.4],theke:[5.3,6.15],tisch:[5.5,6.1],tuer:[7.35,7.8],schub:[7.8,8.12],auszug:[8.1,8.45],weg:[9.95,10.22],raus:[10.05,10.38]},Tv=[[1.7,-1.15,-1.5,1.3,.05,1.5,.78],[2.7,-1.75,-.85,1.27,0,1.65,.62],[3.7,-2.25,-1.55,1.52,.1,1.5,.34],[5,-2.45,-1.95,1.6,.2,1.5,.3],[6.1,-2.4,-2.2,1.62,.3,1.42,.4],[6.9,-2.4,-2.2,1.62,.3,1.42,.4],[7.6,1.1,3.25,1.6,-2.9,3.85,.82],[8.55,1,3.35,1.58,-2.9,3.85,.8],[9.25,1.75,-3.1,2.05,-.75,2.4,.2],[10.4,1.85,-3.25,2.1,-.75,2.4,.2]],ZS=Tv.map(i=>[i[0],i[4]+(i[1]-i[4])*1.22,i[5]+(i[2]-i[5])*1.22,i[6]+(i[3]-i[6])*1.22+.1,i[4],i[5],i[6]-.22]),Ed={weg:rm,laenge:wv,zone:[Ru,Ru+Sd+hn.l+.3],breite:hn.t,leit:2,licht:[[0,0],[Mo(.55),2.6],[Mo(.95),6.6],[Mo(Pi.stein[0]),Ru+Sd],[Mo(Pi.stein[1]),Ru+Sd+hn.l],[Mo(3.4),14.6],[Mo(9.6),18.5],[1,wv]],baue(i){let{szene:e,kamera:t,renderer:n,weich:r,klemme:s,v3:a,BAHN_X:o,S_ST:u,LEICHT:c,KUNDE:p,spektrum:g,param:_}=i,x=p.station||{},v=_&&_.get("kk")?_.get("kk").split("_").map(Number):null,R=u+Ru+Sd,E=-.045,y=E-hn.h,W=(k,Z,re)=>k+(Z-k)*re,F=(k,Z,re)=>new X(k,Z,re),I=(k,Z)=>r(k[0],k[1],Z);function j(k,Z){let re=k.length,Me=k.map(he=>he[0]),De=k.map(he=>he[Z]),Ze=[],ge=new Array(re);for(let he=0;he<re-1;he++)Ze.push((De[he+1]-De[he])/(Me[he+1]-Me[he]));ge[0]=0,ge[re-1]=0;for(let he=1;he<re-1;he++)ge[he]=Ze[he-1]*Ze[he]<=0?0:2*Ze[he-1]*Ze[he]/(Ze[he-1]+Ze[he]);return he=>{if(he<=Me[0])return De[0];if(he>=Me[re-1])return De[re-1];let kt=0;for(;he>Me[kt+1];)kt++;let bn=Me[kt+1]-Me[kt],an=(he-Me[kt])/bn,wn=an*an,ui=wn*an;return(2*ui-3*wn+1)*De[kt]+(ui-2*wn+an)*bn*ge[kt]+(-2*ui+3*wn)*De[kt+1]+(ui-wn)*bn*ge[kt+1]}}let q=[1,2,3,4,5,6].map(k=>j(Tv,k)),Q=[1,2,3,4,5,6].map(k=>j(ZS,k)),ee=23,D=()=>(ee=ee*16807%2147483647,ee/2147483647);function P(k,Z,re,Me){let De=document.createElement("canvas");De.width=k,De.height=Z,re(De.getContext("2d"),k,Z);let Ze=new Qc(De);return Me!==!1&&(Ze.colorSpace=qi),Ze.anisotropy=8,Ze}function J(){let k=new Xo,Z=new mo(60,40,24),re=Z.attributes.position,Me=new Float32Array(re.count*3);for(let he=0;he<re.count;he++){let kt=re.getZ(he)/60,bn=r(-.1,.9,kt),an=Math.exp(-Math.pow(kt/.22,2));Me[he*3]=.012+bn*.085+an*.035,Me[he*3+1]=.012+bn*.075+an*.034,Me[he*3+2]=.014+bn*.062+an*.04}Z.setAttribute("color",new nn(Me,3)),k.add(new kn(Z,new Br({vertexColors:!0,side:lr,toneMapped:!1})));let De=(he,kt,bn,an,wn,ui,Fn,Si,Ai)=>{let Ii=new kn(new nr(he,kt),new Br({color:new un(bn,an,wn),side:Gi,toneMapped:!1}));Ii.position.set(ui,Fn,Si),Ii.up.set(0,Ai?1:0,Ai?0:1),Ii.lookAt(0,0,0),k.add(Ii)};De(5.2,5,3.6,3.25,2.7,.9,1.5,16,!0),De(5.2,5,3.6,3.25,2.7,.9,-5,16,!0),[-13,-6.5,0,6.5,13].forEach(he=>De(5.2,8,.42,.45,.5,22,he,5)),De(17,9,3.3,3,2.6,-13,-17,5),De(11,8,2,1.85,1.6,12,17,5),De(10,8,1.9,1.7,1.4,-16,15,9),De(9,7,1.5,1.45,1.4,3,-22,6);let Ze=new ic(n),ge=Ze.fromScene(k,.025);return Ze.dispose(),k.traverse(he=>{he.geometry&&he.geometry.dispose(),he.material&&he.material.dispose()}),ge.texture}let G=J(),me=new $l(16771538,0),be=new $l(13622527,0),ke=new pu(12167314,2762274,0),_e=new Jo(16770760,0,9,1.6),je=new Jo(16763274,0,6,1.8),fe=new Jo(16767406,0,3.2,1.6),wt=F(-.42,.5,.76).normalize();be.position.set(.8,-.5,.45),ke.position.set(0,0,1),[me,me.target,be,ke].forEach(k=>e.add(k));let dt=!c;if(dt){n.shadowMap.enabled=!0,n.shadowMap.type=mf,me.castShadow=!0;let k=me.shadow;k.mapSize.set(2048,2048),k.bias=-4e-4,k.normalBias=.012,k.radius=3.5,k.autoUpdate=!1;let Z=k.camera;Z.left=-6,Z.right=6,Z.top=6,Z.bottom=-6,Z.near=2,Z.far=30,Z.updateProjectionMatrix()}n.localClippingEnabled=!0;let Ct=new jr(F(0,1,0),0),Zt={p:{mats:[],koerper:[],vor:[],wert:-1},r:{mats:[],koerper:[],vor:[],wert:-1},b:{mats:[],koerper:[],vor:[],wert:-1}},Bn=(k,Z,re)=>(Z.envMap=G,Z.envMapIntensity=re??1,Z.transparent=!0,Zt[k].mats.push(Z),Z),Te=(k,Z,re,Me,De)=>Bn(k,new Ua({color:Z,roughness:re,metalness:Me||0}),De),ot=(k,Z,re,Me,De)=>Bn(k,c?new Ua({color:Z,roughness:re,metalness:0}):new hu({color:Z,roughness:re,metalness:0,clearcoat:De??.5,clearcoatRoughness:.12}),Me),qt=k=>{let Z=new Br({color:0,transparent:!0});return Zt[k].mats.push(Z),Z},_t=new Br({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),Dt=(function(){let k=c?1024:2048,Z=c?256:512,re=(ge,he)=>{let kt=ge.createLinearGradient(0,0,0,Z);kt.addColorStop(0,he?"#7b7b7b":"#674732"),kt.addColorStop(.35,he?"#8a8a8a":"#735039"),kt.addColorStop(.7,he?"#787878":"#61422d"),kt.addColorStop(1,he?"#858585":"#6d4c37"),ge.fillStyle=kt,ge.fillRect(0,0,k,Z);for(let bn=0;bn<46;bn++){let an=D()*Z,wn=Z*(.02+.09*D()),ui=D()<.6;ge.fillStyle=he?ui?"rgba(40,40,40,.16)":"rgba(200,200,200,.12)":ui?"rgba(52,30,16,.13)":"rgba(168,118,74,.10)",ge.beginPath();let Fn=-20,Si=an;ge.moveTo(Fn,Si);let Ai=D()*9,Ii=Z*(.004+.02*D()),ji=.002+.004*D();for(;Fn<=k+20;Fn+=24)ge.lineTo(Fn,an+Math.sin(Fn*ji+Ai)*Ii+Math.sin(Fn*ji*2.7+Ai*2)*Ii*.35);for(Fn=k+20;Fn>=-20;Fn-=24)ge.lineTo(Fn,an+wn*(.6+.4*Math.sin(Fn*ji*.7+Ai))+Math.sin(Fn*ji+Ai+.4)*Ii);ge.closePath(),ge.fill()}for(let bn=0;bn<7;bn++){let an=D()*k,wn=D()*Z,ui=k*(.08+.12*D()),Fn=Z*(.05+.07*D());for(let Si=1;Si<9;Si++)ge.strokeStyle=he?"rgba(30,30,30,"+(.05+.05*D()).toFixed(3)+")":"rgba(44,24,12,"+(.07+.08*D()).toFixed(3)+")",ge.lineWidth=1+D()*2.4,ge.beginPath(),ge.ellipse(an,wn,ui*Si/8,Fn*Si/8,0,ps*.5,ps*1.5),ge.stroke()}for(let bn=0;bn<(c?900:2400);bn++){let an=D()*Z,wn=D()*k,ui=k*(.03+.2*D()),Fn=D()<.62,Si=(.04+.1*D()).toFixed(3);ge.strokeStyle=he?Fn?"rgba(20,20,20,"+Si+")":"rgba(235,235,235,"+Si+")":Fn?"rgba(38,20,10,"+Si+")":"rgba(196,144,96,"+Si+")",ge.lineWidth=.6+D()*1.3,ge.beginPath(),ge.moveTo(wn,an),ge.bezierCurveTo(wn+ui*.33,an+(D()-.5)*5,wn+ui*.66,an+(D()-.5)*5,wn+ui,an+(D()-.5)*4),ge.stroke()}for(let bn=0;bn<(c?2500:8e3);bn++){let an=D()*k,wn=D()*Z;ge.fillStyle=he?"rgba(10,10,10,.22)":"rgba(30,16,8,.28)",ge.fillRect(an,wn,2+D()*7,1)}},Me=ee,De=P(k,Z,ge=>re(ge,!1));ee=Me;let Ze=P(k,Z,ge=>re(ge,!0),!1);return[De,Ze].forEach(ge=>{ge.wrapS=ge.wrapT=Ol}),{farbe:De,hoehe:Ze}})(),_n=k=>Bn(k,new Ua({map:Dt.farbe,bumpMap:Dt.hoehe,bumpScale:c?.6:.9,roughness:.62,metalness:0,color:15130070}),.4),pn=P(c?1024:2048,c?1024:2048,(k,Z)=>{let re=Z/4;k.fillStyle="#b9b3aa",k.fillRect(0,0,Z,Z);for(let Me=0;Me<4;Me++)for(let De=0;De<4;De++){let Ze=178+Math.round(D()*7);k.fillStyle="rgb("+(Ze+5)+","+(Ze+1)+","+(Ze-6)+")",k.fillRect(Me*re,De*re,re,re)}for(let Me=0;Me<260;Me++){let De=D()*Z,Ze=D()*Z,ge=Z*(.08+.2*D()),he=k.createRadialGradient(De,Ze,0,De,Ze,ge),kt=D()<.5;he.addColorStop(0,kt?"rgba(214,208,198,.035)":"rgba(120,114,106,.035)"),he.addColorStop(1,"rgba(0,0,0,0)"),k.fillStyle=he,k.fillRect(De-ge,Ze-ge,2*ge,2*ge)}for(let Me=0;Me<9e3;Me++)k.fillStyle=D()<.5?"rgba(90,86,80,.05)":"rgba(235,230,222,.05)",k.fillRect(D()*Z,D()*Z,1+D()*2,1+D()*2);k.strokeStyle="rgba(112,107,100,.85)",k.lineWidth=Math.max(1.5,Z/900);for(let Me=0;Me<=4;Me++)k.beginPath(),k.moveTo(Me*re,0),k.lineTo(Me*re,Z),k.stroke(),k.beginPath(),k.moveTo(0,Me*re),k.lineTo(Z,Me*re),k.stroke()});pn.wrapS=pn.wrapT=kl;let ei=P(128,128,(k,Z)=>{let re=k.createRadialGradient(Z/2,Z/2,0,Z/2,Z/2,Z/2);re.addColorStop(0,"rgba(255,255,255,1)"),re.addColorStop(.25,"rgba(255,255,255,.35)"),re.addColorStop(1,"rgba(255,255,255,0)"),k.fillStyle=re,k.fillRect(0,0,Z,Z)}),He=P(128,128,(k,Z)=>{let re=k.createRadialGradient(Z/2,Z/2,Z*.12,Z/2,Z/2,Z/2);re.addColorStop(0,"rgba(0,0,0,.9)"),re.addColorStop(.55,"rgba(0,0,0,.5)"),re.addColorStop(1,"rgba(0,0,0,0)"),k.fillStyle=re,k.fillRect(0,0,Z,Z)}),pe={};pe.p={keramik:Te("p","#2b2b2d",.58,0,1),kochfeld:ot("p","#060607",.06,.24,.6),becken:Te("p","#3a3c40",.34,.85,.8),weiss:Te("p","#e4e2dc",.4,0,.6),dunkel:Te("p","#0b0b0c",.8,0,.3)},pe.r={keramik:Te("r","#2b2b2d",.58,0,1),glas:Te("r","#313236",.34,0,1.05),korpus:Te("r","#0c0c0d",.8,0,.35),mulde:Te("r","#050506",.9,0,.2),lippe:Te("r","#4a4c50",.4,.2,.9),stahl:Te("r","#a3a7ae",.3,1,.6),grafit:Te("r","#1b1c1f",.14,.1,1.1),alu:Te("r","#1d1e21",.45,.7,.8),scheibe:Te("r","#030405",.3,0,.7),kupfer:Te("r","#4e3828",.4,.8,.7),birne:qt("r"),kasten:Te("r","#2e2f33",.55,.1,.6),boden:null,innen:Te("r","#4b4744",.6,0,.5),led:qt("r"),feld:qt("r"),spot:qt("r"),rahmen:Te("r","#b9bcc1",.32,1,.9)};let O=new jr(F(0,0,1),0);pe.k={glas:Te("r","#313236",.34,0,1.05),korpus:Te("r","#0c0c0d",.8,0,.35),mulde:Te("r","#050506",.9,0,.2),lippe:Te("r","#4a4c50",.4,.2,.9),stahl:Te("r","#a3a7ae",.3,1,.6),kasten:Te("r","#2e2f33",.55,.1,.6)},Object.keys(pe.k).forEach(k=>{pe.k[k].clippingPlanes=[O]}),pe.b={nuss:_n("b"),leder:Te("b","#1f1612",.7,0,.2),chrom:Te("b","#d9dbdf",.12,1,1)},[pe.p.keramik,pe.p.kochfeld,pe.p.becken,pe.p.weiss,pe.p.dunkel].forEach(k=>{k.clippingPlanes=[Ct]});let Jt=[],st=F(0,0,0),Ht=new Vi,yt=new es,Vt=F(1,1,1),St=new vi;function N(k,Z,re,Me,De){let Ze=new ts;return Ze.position.set(re||0,-(Me||0),De||0),Ze.userData.teile=new Map,Ze.userData.f=Z,k.add(Ze),Jt.push(Ze),Ze}function A(k,Z,re,Me,De,Ze,ge,he,kt){let bn=Z.index?Z.toNonIndexed():Z;for(let wn in bn.attributes)wn!=="position"&&wn!=="normal"&&wn!=="uv"&&bn.deleteAttribute(wn);bn.applyMatrix4(St.compose(st.set(Me||0,-(De||0),Ze||0),Ht.setFromEuler(yt.set(ge||0,he||0,kt||0)),Vt));let an=k.userData.teile.get(re);return an||k.userData.teile.set(re,an=[]),an.push(bn),bn}let de=new Map,Be=k=>{let Z=k.clippingPlanes&&k.clippingPlanes[0];if(!Z)return _t;let re=de.get(Z);return re||(re=_t.clone(),re.clippingPlanes=[Z],de.set(Z,re)),re};function ze(k,Z,re,Me,De){let Ze=new kn(Z,re);Ze.renderOrder=De||40,Ze.castShadow=Ze.receiveShadow=dt,k.add(Ze),Zt[Me].koerper.push(Ze);let ge=new kn(Z,Be(re));return ge.visible=!1,ge.renderOrder=39,k.add(ge),Zt[Me].vor.push(ge),Ze}function Oe(){Jt.forEach(k=>{k.userData.teile&&(k.userData.teile.forEach((Z,re)=>{let Me=Z.length>1?Au(Z,!1):Z[0];Z.length>1&&Z.forEach(De=>De.dispose()),ze(k,Me,re,k.userData.f)}),k.userData.teile=null)})}let Qe=(k,Z,re,Me,De)=>new bd(k,Z,re,De??(c?1:2),Me??.002),ft=(k,Z,re)=>new fo(k,k,Z,re||20).rotateX(ps/2),Et=(k,Z,re)=>new fo(k,k,Z,re||16),Ln=(k,Z,re)=>new fo(k,k,Z,re||16).rotateZ(ps/2),ct=k=>Ev(k,.6);function Gt(k,Z,re,Me,De,Ze){let ge=Ze||new po;return ge.moveTo(k+De,Z),ge.lineTo(re-De,Z),ge.quadraticCurveTo(re,Z,re,Z+De),ge.lineTo(re,Me-De),ge.quadraticCurveTo(re,Me,re-De,Me),ge.lineTo(k+De,Me),ge.quadraticCurveTo(k,Me,k,Me-De),ge.lineTo(k,Z+De),ge.quadraticCurveTo(k,Z,k+De,Z),ge}function Wt(k,Z,re){let Me=k.index?k.toNonIndexed():k,De=Me.attributes.position,Ze=Me.attributes.normal,ge=new Float32Array(De.count*2),he=2.6,kt=.62,bn=re||0;for(let an=0;an<De.count;an++){let wn=De.getX(an),ui=De.getY(an),Fn=De.getZ(an),Si=Math.abs(Ze.getX(an)),Ai=Math.abs(Ze.getY(an)),Ii=Math.abs(Ze.getZ(an)),ji,vs;Z==="z"?(ji=Fn,vs=Si>=Ai?ui:wn,Ii>Si&&Ii>Ai&&(ji=wn*.25,vs=ui)):(ji=ui,vs=Ii>=Si?wn:Fn+.31,Ai>Si&&Ai>Ii&&(ji=wn*.22+Fn*.5,vs=Fn)),ge[an*2]=ji/he+bn,ge[an*2+1]=vs/kt+bn*.7}return Me.setAttribute("uv",new nn(ge,2)),Me}let zt=new ts;zt.position.set(o,-R,y),zt.visible=!1,e.add(zt),zt.add(_e,je,fe);let gt=N(zt,"p",0,0,0),Pn=hn.t/2,Yt={u0:2.14,u1:2.66,x0:-.44,x1:-.04,tief:.2};{let k=Gt(-Pn-.004,-hn.l-.004,Pn+.004,.004,.003);k.holes.push(Gt(Yt.x0,-Yt.u1,Yt.x1,-Yt.u0,.018,new Zo));let Z=new Ko(k,{depth:hn.platte-.002,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:1,curveSegments:6});Z.translate(0,0,hn.h-hn.platte+.001),A(gt,ct(Z),pe.p.keramik,0,0,0);let re=(Yt.x0+Yt.x1)/2,Me=(Yt.u0+Yt.u1)/2,De=Yt.x1-Yt.x0,Ze=Yt.u1-Yt.u0,ge=hn.h-hn.platte,he=.012;A(gt,Qe(De+.02,Ze+.02,he,.002,1),pe.p.becken,re,Me,ge-Yt.tief),[[re,Yt.u0-he/2,De+.02,he],[re,Yt.u1+he/2,De+.02,he]].forEach(kt=>A(gt,Qe(kt[2],kt[3],Yt.tief,.002,1),pe.p.becken,kt[0],kt[1],ge-Yt.tief/2)),[[Yt.x0-he/2,Me],[Yt.x1+he/2,Me]].forEach(kt=>A(gt,Qe(he,Ze+.04,Yt.tief,.002,1),pe.p.becken,kt[0],kt[1],ge-Yt.tief/2)),A(gt,ft(.045,.004,24),pe.p.dunkel,re,Me,ge-Yt.tief+.008),A(gt,Qe(.52,.9,.003,.001,1),pe.p.kochfeld,-.2,.7,hn.h+.0012),A(gt,ft(.052,.006,28),pe.p.weiss,.16,1.78,hn.h+.002)}let oi=(function(){let Z=[],re=new un,Me=0;for(let De=0;De<7;De++)Z.push(De===2?2.4:1),Me+=Z[De];return P(512,4,(De,Ze,ge)=>{let he=0;for(let kt=0;kt<7;kt++){g(kt/6,re);let bn=Z[kt]/Me*Ze;De.fillStyle="#"+re.clone().convertLinearToSRGB().getHexString(),De.fillRect(Math.floor(he),0,Math.ceil(bn)+1,ge),he+=bn}})})();oi.wrapS=oi.wrapT=oa,oi.anisotropy=1;let le={uVorn:{value:0},uAn:{value:0},uFarben:{value:oi}},pt=new kn(new nr(hn.t+.008,hn.l+.008),new In({transparent:!0,blending:Ls,depthWrite:!1,depthTest:!0,uniforms:le,vertexShader:"varying vec2 vUv; varying float vU; void main() { vUv = uv; vU = -position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uVorn, uAn; uniform sampler2D uFarben; varying vec2 vUv; varying float vU;
        void main() { float d = uVorn - vU; if (d < 0.0) discard; vec3 f = texture2D(uFarben, vec2(vUv.x, .5)).rgb;
          float glut = exp(-d / .62) * 1.25 + exp(-d / .09) * 1.1; vec3 c = f * glut + vec3(1.0, .97, .9) * exp(-d / .03) * 1.6;
          gl_FragColor = vec4(clamp(c * uAn, 0.0, 20.0), 1.0); }`}));pt.geometry.translate(0,-hn.l/2,0),pt.position.set(0,0,hn.h+.004),pt.renderOrder=46,pt.visible=!1,zt.add(pt);let Pe=new kn(new nr(.52,.9),new Br({transparent:!0,opacity:0,depthWrite:!1,clippingPlanes:[Ct],map:P(256,512,(k,Z,re)=>{k.clearRect(0,0,Z,re),k.strokeStyle="rgba(150,152,158,.55)",k.lineWidth=1.5,[[.3,.2,.16],[.3,.56,.16],[.72,.22,.12],[.72,.52,.15]].forEach(Me=>{k.beginPath(),k.arc(Me[0]*Z,Me[1]*re,Me[2]*Z,0,ps*2),k.stroke()}),k.fillStyle="rgba(150,152,158,.5)";for(let Me=0;Me<7;Me++)k.fillRect(Z*(.2+Me*.09),re*.9,Z*.05,2)})}));Pe.position.set(-.2,-.7,hn.h+.0031),Pe.renderOrder=41,zt.add(Pe);let Ge=N(zt,"r",0,0,0),mt=hn.h-hn.platte-hn.sockel,bt=hn.sockel+mt/2,rt=.019,Wn=.003;A(Ge,Qe(hn.t-.12,hn.l-.1,hn.sockel,.002,1),pe.k.korpus,0,hn.l/2,hn.sockel/2),A(Ge,Qe(hn.t-2*rt-.004,hn.l-2*rt-.004,mt-.004,.002,1),pe.k.korpus,0,hn.l/2,bt),[0+rt/2,hn.l-rt/2].forEach(k=>A(Ge,Qe(hn.t,rt,mt,.0025),pe.k.glas,0,k,bt)),A(Ge,Qe(rt,hn.l-2*rt-2*Wn,mt,.0025),pe.k.glas,Pn-rt/2,hn.l/2,bt);let xi=[[rt+Wn,1.2,3],[1.2,1.8,1],[1.8,2.6,3],[2.6,hn.l-rt-Wn,3]],qn=[.135,(mt-.135)/2,(mt-.135)/2],Oi=[];xi.forEach((k,Z)=>{let re=k[0]+(Z?Wn/2:0),Me=k[1]-(Z<3?Wn/2:0),De=Me-re,Ze=(re+Me)/2,ge=hn.sockel+mt;(k[2]===1?[mt]:qn).forEach((he,kt)=>{let bn=he-Wn,an=ge-he/2;ge-=he;let wn=N(Ge,"r",-Pn+rt/2,Ze,an);if(A(wn,Qe(rt,De,bn,.0025),pe.k.glas,0,0,0),k[2]===1)A(wn,Et(.008,De-.08,14),pe.k.stahl,-rt/2-.034,0,bn/2-.05),[-1,1].forEach(ui=>A(wn,Ln(.006,.034,10),pe.k.stahl,-rt/2-.017,ui*(De/2-.09),bn/2-.05));else{let ui=bn/2-.034;A(wn,Qe(.004,.15,.024,.0019,2),pe.k.mulde,-rt/2+.0012,0,ui),A(wn,Qe(.004,.146,.004,.0015,1),pe.k.lippe,-rt/2+6e-4,0,ui-.0125),A(wn,Qe(.46,De-.05,Math.max(.06,bn-.06),.003,1),pe.k.kasten,rt/2+.23,0,-.012)}k[2]!==1&&kt===0&&Oi.push({g:wn,x0:-Pn+rt/2,nr:Oi.length})})});let ir=(function(){let k=[],Z=hn.t+.012,re=hn.l+.012,Me=.008,De=(ge,he,kt,bn)=>{let an=new ua(ge,he,Me).toNonIndexed();an.translate(kt,bn,0),k.push(an)};De(Z,.004,0,.006),De(Z,.004,0,-hn.l-.006),De(.004,re,-Pn-.006,-hn.l/2),De(.004,re,Pn+.006,-hn.l/2);let Ze=new kn(Au(k,!1),new Br({color:0,transparent:!0,blending:Ls,depthWrite:!1,depthTest:!0}));return Ze.renderOrder=46,Ze.visible=!1,zt.add(Ze),Ze})(),ms=N(zt,"r",.06,2.4,hn.h);A(ms,ft(.027,.035,24),pe.r.stahl,0,0,.0175),A(ms,ft(.0135,.27,18),pe.r.stahl,0,0,.17);{let k=new Zl([F(0,0,.3),F(-.006,0,.355),F(-.05,0,.405),F(-.13,0,.415),F(-.2,0,.385),F(-.225,0,.33)]);A(ms,new cu(k,c?14:28,.0125,c?8:14,!1),pe.r.stahl,0,0,0),A(ms,ft(.015,.03,16),pe.r.stahl,-.226,0,.318),A(ms,Qe(.012,.07,.012,.004,1),pe.r.stahl,0,-.045,.075)}let Di={x0:.31,x1:.87,u0:-.2,u1:2.3,d:.11},Hr=N(zt,"b",0,0,0);A(Hr,Wt(Qe(Di.x1-Di.x0,Di.u1-Di.u0,Di.d,.004),"u"),pe.b.nuss,(Di.x0+Di.x1)/2,(Di.u0+Di.u1)/2,hn.h+Di.d/2+5e-4),A(Hr,Wt(Qe(Di.x1-Di.x0-.01,.1,hn.h,.004),"z",.37),pe.b.nuss,(Di.x0+Di.x1)/2,Di.u0+.055,hn.h/2);let An={x:2.5,u:1.3,l:2.4,b:.98,h:.76,d:.075},Ns=N(zt,"b",0,0,0);A(Ns,Wt(Qe(An.b,An.l,An.d,.004),"u",.21),pe.b.nuss,An.x,An.u,An.h-An.d/2),[-1,1].forEach(k=>A(Ns,Wt(Qe(An.b-.2,.075,An.h-An.d,.004),"z",.5+k*.13),pe.b.nuss,An.x,An.u+k*(An.l/2-.32),(An.h-An.d)/2));{let Z=(ge,he,kt,bn,an,wn,ui,Fn,Si)=>{let Ai=kt.index?kt.toNonIndexed():kt;for(let Ii in Ai.attributes)Ii!=="position"&&Ii!=="normal"&&Ii!=="uv"&&Ai.deleteAttribute(Ii);Ai.applyMatrix4(St.compose(st.set(bn,an,wn),Ht.setFromEuler(yt.set(ui||0,Fn||0,Si||0)),Vt)),ge.push(Ai)},re=[],Me=[];[-1,1].forEach(ge=>{Z(re,0,Ln(.011,.46,10),.01,ge*.215,.011),Z(re,0,ft(.011,.45,10),.235,ge*.215,.235),Z(re,0,Ln(.011,.45,10),.015,ge*.215,.455),Z(re,0,ft(.011,.47,10),-.215,ge*.215,.69,0,-.12,0)}),Z(re,0,Et(.011,.43,10),-.215,0,.011),Z(re,0,Et(.011,.43,10),.235,0,.011),Z(Me,0,Qe(.44,.43,.05,.015),.01,0,.485),Z(Me,0,Qe(.04,.43,.4,.015),-.235,0,.74,0,-.12,0);let De=Au(re,!1),Ze=Au(Me,!1);[[-1,-.78],[-1,0],[-1,.78],[1,-.78],[1,0],[1,.78]].forEach(ge=>{let he=new ts;he.position.set(An.x+ge[0]*(An.b/2+.13),-(An.u+ge[1]),0),he.rotation.z=ge[0]<0?0:ps,Ns.add(he),ze(he,De,pe.b.chrom,"b"),ze(he,Ze,pe.b.leder,"b")})}let Ut={x:-2.78,t:.62,u0:2,h:2.2,so:.09},Mi=N(zt,"r",0,0,0),li=[Ut.u0,Ut.u0+.6,Ut.u0+1.2,Ut.u0+2.4,Ut.u0+3],Kn={u0:li[2],u1:li[3],z0:hn.h,z1:2.02};A(Mi,Qe(Ut.t-.06,3-.02,Ut.so,.002,1),pe.r.korpus,Ut.x-Ut.t/2-.03,Ut.u0+1.5,Ut.so/2),[[li[0],li[2]],[li[3],li[4]]].forEach(k=>A(Mi,Qe(Ut.t-rt,k[1]-k[0]-.002,Ut.h-Ut.so,.002,1),pe.r.korpus,Ut.x-rt-(Ut.t-rt)/2,(k[0]+k[1])/2,Ut.so+(Ut.h-Ut.so)/2)),[li[0]+rt/2-.001,li[4]-rt/2+.001].forEach(k=>A(Mi,Qe(Ut.t,rt,Ut.h-Ut.so,.0025),pe.r.glas,Ut.x-Ut.t/2,k,Ut.so+(Ut.h-Ut.so)/2));let Vr=(k,Z,re,Me,De,Ze)=>{let ge=Z-k-Wn,he=Me-re-Wn;A(Mi,Qe(rt,ge,he,.0025),De||pe.r.glas,Ut.x-rt/2,(k+Z)/2,(re+Me)/2),Ze&&(A(Mi,Qe(.004,.024,.15,.0019,2),pe.r.mulde,Ut.x+.0012,Ze>0?Z-.04:k+.04,1.06),A(Mi,Qe(.004,.004,.146,.0015,1),pe.r.lippe,Ut.x+6e-4,(Ze>0?Z-.04:k+.04)+.0125,1.06))};Vr(li[0],li[1],Ut.so,1.42,null,1),Vr(li[0],li[1],1.42,Ut.h,null,0),Vr(li[1],li[2],Ut.so,.58,null,0),Vr(li[1],li[2],.58,1.175,pe.r.grafit,0),Vr(li[1],li[2],1.175,1.63,pe.r.grafit,0),Vr(li[1],li[2],1.63,Ut.h,null,0),[[.58,1.175],[1.175,1.63]].forEach(k=>A(Mi,Et(.007,.5,12),pe.r.stahl,Ut.x+.03,(li[1]+li[2])/2,k[1]-.06)),Vr(li[3],li[4],Ut.so,Ut.h,null,-1);{let k=(Kn.u0+Kn.u1)/2,Z=Kn.u1-Kn.u0,re=Ut.x-Ut.t/2;A(Mi,Qe(Ut.t-.04,Z-.002,Kn.z0-.014-Ut.so,.002,1),pe.r.korpus,re-.02,k,Ut.so+(Kn.z0-.014-Ut.so)/2),[.3,.62].forEach(Me=>A(Mi,Qe(.002,Z-.09,.003,5e-4,1),pe.r.lippe,Ut.x-.0395,k,Me)),A(Mi,Qe(.02,Z,Kn.z1-Kn.z0+.04,.002,1),pe.r.innen,Ut.x-Ut.t+.01,k,(Kn.z0+Kn.z1)/2),[Kn.u0+.045,Kn.u1-.045].forEach(Me=>A(Mi,Qe(Ut.t-.05,.018,Kn.z1-Kn.z0,.002,1),pe.r.innen,re-.02,Me,(Kn.z0+Kn.z1)/2)),A(Mi,Qe(Ut.t,Z-.002,Ut.h-Kn.z1,.002,1),pe.r.korpus,re,k,(Kn.z1+Ut.h)/2),A(Mi,Qe(Ut.t-.07,Z-.13,.02,.002,1),pe.r.innen,re-.03,k,1.5),A(Mi,Qe(.02,Z-.16,.012,.003,1),pe.r.led,Ut.x-Ut.t+.06,k,Kn.z1-.012),fe.position.set(Ut.x-.28,-k,1.72)}let Bs=N(Mi,"r",0,0,0);A(Bs,Qe(Ut.t-.045,Kn.u1-Kn.u0-.135,hn.platte,.0015,1),pe.r.keramik,Ut.x-(Ut.t-.045)/2-.012,(Kn.u0+Kn.u1)/2,Kn.z0-hn.platte/2);let bo=[[Kn.u0,1],[Kn.u1,-1]].map(k=>{let Z=new ts;Z.position.set(Ut.x-rt/2,-k[0],0),Mi.add(Z);let re=N(Z,"r",0,0,0),Me=(Kn.u1-Kn.u0)/2-Wn,De=Ut.h-Ut.so-Wn;return A(re,Qe(rt,Me,De,.0025),pe.r.glas,0,k[1]*(Me/2+Wn/2),Ut.so+(Ut.h-Ut.so)/2),A(re,Qe(.004,.024,.15,.0019,2),pe.r.mulde,rt/2+.0012,k[1]*(Me-.035),1.06),A(re,Qe(.004,.004,.146,.0015,1),pe.r.lippe,rt/2+6e-4,k[1]*(Me-.035)+.0125,1.06),{dreh:Z,s:k[1]}}),Zi={x:-.05,u:1.05,bx:.78,lu:1.52},Wi=N(zt,"r",0,0,0),On={x0:-3.4,x1:4.7,u0:-4.2,u1:7.7},Yi=2.62,U=[.4,1.6],se=k=>r(-4,-.6,k);{let k=new nr(On.x1-On.x0+8,20,48,80),Z=k.attributes.position,re=new Float32Array(Z.count*3),Me=k.attributes.uv;k.translate((On.x0+On.x1)/2,-1.7,0);for(let Ze=0;Ze<Z.count;Ze++){let ge=Z.getX(Ze),he=Z.getY(Ze),kt=-he,bn=Math.hypot((ge-U[0])/1.1,(kt-U[1])*.8),an=(.16+.84*Math.pow(1-r(1.2,7.5,bn),1.5))*r(-8.2,-2.2,kt)*(1-r(On.x1+.2,On.x1+3.5,ge))*(1-r(-On.x0+.2,-On.x0+3.5,-ge));re[Ze*3]=an*.8,re[Ze*3+1]=an*.775,re[Ze*3+2]=an*.74,Me.setXY(Ze,(ge+.37)/3.2,(he+.11)/3.2)}k.setAttribute("color",new nn(re,3)),pe.r.boden=Bn("r",new Ua({map:pn,vertexColors:!0,roughness:.62,metalness:0}),.1);let De=ze(Wi,k,pe.r.boden,"r");De.castShadow=De.receiveShadow=!1}let ye=(k,Z,re,Me)=>{let De=P(Math.round(k*re),Math.round(Z*re),(ge,he,kt)=>Me(ge,he,kt,re)),Ze=new Br({map:De,transparent:!0,side:Gi});return Zt.r.mats.push(Ze),[new nr(k,Z),Ze]},Se=(k,Z,re,Me,De,Ze)=>{k.save(),k.translate(Z,re),k.scale(Me,De);let ge=k.createRadialGradient(0,0,0,0,0,1);ge.addColorStop(0,"rgba(255,232,198,"+Ze+")"),ge.addColorStop(.5,"rgba(255,232,198,"+(Ze*.42).toFixed(3)+")"),ge.addColorStop(1,"rgba(255,232,198,0)"),k.fillStyle=ge,k.fillRect(-1,-1,2,2),k.restore()},ue=(k,Z,re,Me,De,Ze,ge)=>{let he=k.createLinearGradient(Z,re,Me,De);he.addColorStop(0,"rgba(0,0,0,"+Ze+")"),he.addColorStop(1,"rgba(0,0,0,"+ge+")"),k.fillStyle=he,k.fillRect(0,0,k.canvas.width,k.canvas.height)},et=c?64:128,At=On.x1-On.x0,ut=On.u1-On.u0;{let[k,Z]=ye(At,Yi,et,(Me,De,Ze,ge)=>{Me.fillStyle="#9a9086",Me.fillRect(0,0,De,Ze),[1,2.9,4.8,6.7].forEach(he=>Se(Me,he*ge,-.1*ge,.95*ge,2.3*ge,.5)),ue(Me,0,0,0,Ze,0,.38),ue(Me,0,0,.9*ge,0,.42,0),ue(Me,De,0,De-.9*ge,0,.42,0),ue(Me,0,Ze,0,Ze-.35*ge,.3,0)});k.rotateX(ps/2),k.translate((On.x0+On.x1)/2,-On.u1,Yi/2);let re=ze(Wi,k,Z,"r");re.castShadow=re.receiveShadow=!1}{let[k,Z]=ye(ut,Yi,et,(Me,De,Ze,ge)=>{Me.fillStyle="#8f867c",Me.fillRect(0,0,De,Ze),[.9,2.6,4.3,9.6,11].forEach(kt=>Se(Me,De-kt*ge,-.1*ge,.9*ge,2.2*ge,.42)),ue(Me,0,0,0,Ze,0,.4),ue(Me,De,0,De-.9*ge,0,.42,0),ue(Me,0,Ze,0,Ze-.35*ge,.3,0);let he=Me.createLinearGradient(0,0,3.6*ge,0);he.addColorStop(0,"rgba(0,0,0,1)"),he.addColorStop(1,"rgba(0,0,0,0)"),Me.fillStyle=he,Me.fillRect(0,0,De,Ze)});k.rotateX(ps/2),k.rotateZ(-ps/2),k.translate(On.x0,-(On.u0+On.u1)/2,Yi/2);let re=ze(Wi,k,Z,"r");re.castShadow=re.receiveShadow=!1}{let[k,Z]=ye(At,ut,c?32:64,(Me,De,Ze,ge)=>{Me.fillStyle="#6f685f",Me.fillRect(0,0,De,Ze),Se(Me,(Zi.x-On.x0)*ge,(Zi.u-On.u0)*ge,3.2*ge,3.6*ge,.34),Se(Me,(An.x-On.x0)*ge,(An.u-On.u0)*ge,1.8*ge,1.8*ge,.22),ue(Me,0,0,1.1*ge,0,.3,0),ue(Me,De,0,De-1.1*ge,0,.3,0),ue(Me,0,Ze,0,Ze-1.1*ge,.3,0);let he=Me.createLinearGradient(0,0,0,4*ge);he.addColorStop(0,"rgba(0,0,0,1)"),he.addColorStop(1,"rgba(0,0,0,0)"),Me.fillStyle=he,Me.fillRect(0,0,De,Ze)});k.rotateX(ps),k.rotateZ(ps),k.scale(-1,1,1),k.translate((On.x0+On.x1)/2,-(On.u0+On.u1)/2,Yi);let re=ze(Wi,k,Z,"r");re.material.side=Gi,re.castShadow=re.receiveShadow=!1}[-1.75,.15,2.05,3.95,5.85,On.u1-.04].forEach(re=>A(Wi,Qe(.09,.075,Yi,.003,1),pe.r.alu,On.x1-.045,re,Yi/2)),[.04,Yi-.04].forEach(re=>A(Wi,Qe(.09,On.u1- -1.75,.08,.003,1),pe.r.alu,On.x1-.045,(-1.75+On.u1)/2,re)),A(Wi,Qe(.012,On.u1- -1.75,Yi,.001,1),pe.r.scheibe,On.x1-.03,(-1.75+On.u1)/2,Yi/2);{let k=Yi-.02;[[-1,0],[1,0]].forEach(Z=>A(Wi,Qe(.035,Zi.lu,.045,.003,1),pe.r.rahmen,Zi.x+Z[0]*(Zi.bx/2-.0175),Zi.u,k)),[-1,0,1].forEach(Z=>A(Wi,Qe(Zi.bx-.07,.035,.045,.003,1),pe.r.rahmen,Zi.x,Zi.u+Z*(Zi.lu/2-.0175),k)),[-1,1].forEach(Z=>A(Wi,Qe(Zi.bx-.075,Zi.lu/2-.058,.006,.001,1),pe.r.feld,Zi.x,Zi.u+Z*(Zi.lu/4-.0045),k+.012)),_e.position.set(Zi.x,-Zi.u,Yi-.35)}[[-1.6,-.4],[-1.6,1.1],[-1.6,2.6],[-1.6,4.1],[-1.6,5.6],[1.45,-.7],[1.45,.6],[1.45,1.9],[1.45,3.2],[1.45,4.5],[3.75,-.4],[3.75,1.3],[3.75,3],[3.75,4.7],[-2.4,7.1],[-.5,7.1],[1.4,7.1],[3.3,7.1],[-.05,3.6],[-.05,5.2]].forEach(k=>{A(Wi,ft(.04,.004,20),pe.r.spot,k[0],k[1],Yi-.004),A(Wi,new lu(.046,.006,6,24),pe.r.rahmen,k[0],k[1],Yi-.004)}),A(Wi,ft(.004,Yi-1.62-.3,6),pe.r.korpus,An.x,An.u,(Yi+1.62+.3)/2),A(Wi,ft(.05,.03,16),pe.r.kupfer,An.x,An.u,Yi-.015),[[.07,.17,.3],[.12,.235,.21],[.15,.255,.12],[.14,.225,.03],[.1,.17,-.05]].forEach(Z=>{let re=new fo(Z[0],Z[1],.12,c?18:30,1,!0).rotateX(ps/2);A(Wi,re,pe.r.kupfer,An.x,An.u,1.62+Z[2])}),A(Wi,new mo(.06,16,10),pe.r.birne,An.x,An.u,1.62+.08),pe.r.kupfer.side=Gi,je.position.set(An.x,-An.u,1.62-.12),Oe(),zt.traverse(k=>{let Z=k;for(;Z&&Z!==Mi&&Z!==Wi;)Z=Z.parent;Z&&k.isMesh&&(k.castShadow=!1)});let We=[[0,1.6,2.5,4.9,"k"],[Ut.x-.25,Ut.u0+1.5,1.9,4.6,"h"],[(Di.x0+Di.x1)/2,1.05,1.5,3.9,"t"],[An.x,An.u,2.6,3.9,"ti"]].map(k=>{let Z=new kn(new nr(k[2],k[3]),new Br({map:He,transparent:!0,depthWrite:!1,color:0,opacity:0}));return Z.position.set(k[0],-k[1],.004),Z.renderOrder=41,Z.userData.art=k[4],zt.add(Z),Z}),rn=new ai;rn.setAttribute("position",new nn(new Float32Array(18),3));let It=new Ks(rn,new ql({color:16777215,transparent:!0,opacity:0,blending:Ls,depthWrite:!1,depthTest:!1}));It.renderOrder=48,It.frustumCulled=!1,zt.add(It);let vn=document.querySelector("main.lw"),Hn=(k,Z,re)=>{let Me=document.createElement(k);return Me.className=Z,Me.setAttribute("aria-hidden","true"),Me.innerHTML=re,vn&&vn.appendChild(Me),Me},Ti=Hn("p","kr-schild","<i></i>"+(x.schild||"F\xFCr "+(p.name||"euch")+" inszeniert")),mi=Hn("p","kr-hinweis","<i></i>"+(x.hinweis||"Scrollen: Die K\xFCche entsteht")),Xn=Hn("p","kr-mass","<b>0,00 m</b><span>"+(x.mass||"Breite der Insel")+"</span>"),jt=Xn.querySelector("b"),_i="",$n=a(),Cr=a(),Js=a(),Ui=a(),zs=new Vi,Zn=new Vi,Fi=new vi,Ni=1.78,bi={zu:"aus",wirbel:-1},yi=-1,Gr=-1;function gs(k,Z){let re=Zt[k];if(Z===re.wert)return;re.wert=Z,re.mats.forEach(De=>{De.opacity=Z});let Me=Z>.001&&Z<.999;re.vor.forEach(De=>{De.visible=Me}),re.koerper.forEach(De=>{De.visible=Z>.001})}let Wr=k=>k*k*(3-2*k);return{groesse(k){Ni=k},bild(k){let Z=k.t,re=Z*rm,Me=re>.45&&Z<.9995;zt.visible=Me;let De=I(Pi.an,re)*(1-I(Pi.raus,re)),Ze=1-I(Pi.weg,re);if(k.ton&&k.ton.ereignis){let Bi=re<=.13||re>Pi.weg[0]?"aus":re<6.95?"ruhe":re<Pi.tuer[1]-.08?"wirbel":re<Pi.schub[0]+.06?"stopp":"finale",Ki=Math.round(s((re-6.95)/(Pi.tuer[1]-.08-6.95),0,1)*16)/16;Ki!==bi.wirbel&&(bi.wirbel=Ki,k.ton.ereignis("station-wirbel",Ki)),Bi!==bi.zu&&(bi.zu=Bi,k.ton.ereignis("station",Bi))}if(Ti.style.opacity=(r(2,2.4,re)*(1-r(9.7,9.95,re))).toFixed(3),!Me){Xn.style.opacity=0,mi.style.opacity=0;return}let ge=k.front-R;Ct.constant=k.front,gs("p",Ze),pt.visible=ge>0&&ge<hn.l+6&&Ze>0,le.uVorn.value=ge,le.uAn.value=Ze*(1-r(hn.l+.2,hn.l+4.5,ge));let he=I(Pi.raum,re)*Ze;gs("r",he),Pe.material.opacity=.8*Ze;let kt=I(Pi.hub,re),bn=k.dt>.25||yi<0?1:1-Math.exp(-k.dt*6);yi=yi<0?kt:yi+(kt-yi)*bn;let an=(hn.h-hn.platte)*(1-yi)-.004*yi;O.constant=-(y+an),Ge.visible=he>.001&&yi>.002;let wn=r(0,.06,yi)*(1-r(.93,.995,yi))*he;ir.visible=wn>.001,ir.position.z=an,ir.material.color.setRGB(2.4*wn,2.1*wn,1.6*wn);let ui=Wr(I(Pi.hahn,re));ms.scale.z=Math.max(.001,ui),ms.visible=ui>.002&&he>.001,Oi.forEach(Bi=>{let Ki=(re-Pi.zug[0])/(Pi.zug[1]-Pi.zug[0])*1.9-Bi.nr*.3,Qs=Ki>0&&Ki<1?Math.sin(Ki*ps):0;Bi.g.position.x=Bi.x0-.26*Qs*Qs});let Fn=I(Pi.raum,re)*Ze,Si=(c?1.25:1.7)*Fn;pe.r.feld.color.setRGB(Si,Si*.93,Si*.8),pe.r.spot.color.setRGB(2*Fn,1.75*Fn,1.35*Fn),_e.intensity=20*Fn,me.intensity=2.3*(.25+.75*Fn)*Ze,be.intensity=.7*Ze,ke.intensity=.75*Fn+.12*Ze,pe.r.birne.color.setRGB(3*Fn,2.2*Fn,1.3*Fn);let Ai=I(Pi.theke,re),Ii=k.dt>.25||Gr<0?1:1-Math.exp(-k.dt*6);Gr=Gr<0?Ai:Gr+(Ai-Gr)*Ii;let ji=Wr(Gr),vs=I(Pi.tisch,re);Hr.position.x=(1-ji)*1.5,Hr.visible=Gr>.002,Ns.visible=vs>.002,Ns.position.z=-(1-Wr(vs))*0,gs("b",Math.min(r(0,.35,Gr),1)*Ze),je.intensity=4*Fn;let So=Wr(I(Pi.tuer,re)),za=Wr(I(Pi.schub,re)),cl=Wr(I(Pi.auszug,re));bo.forEach(Bi=>{Bi.dreh.rotation.z=Bi.s*So*ps/2*.995,Bi.dreh.position.x=Ut.x-rt/2-za*(Ut.t-.05)+So*.004}),Bs.position.x=cl*.34;let Eo=r(.25,1,So)*Ze*Fn;pe.r.led.color.setRGB(3.6*Eo,2.9*Eo,2.1*Eo),fe.intensity=5.5*Eo,We.forEach(Bi=>{let Ki=Bi.userData.art;Bi.material.opacity=(Ki==="k"?Wr(yi)*.62:Ki==="h"?Wr(yi)*.5:Ki==="t"?ji*.4:Wr(vs)*.5)*he,Ki==="t"&&(Bi.position.x=(Di.x0+Di.x1)/2+(1-ji)*1.5)}),me.target.position.set(o,-R-1.6,y+.6),me.position.copy(me.target.position).addScaledVector(wt,14),dt&&(me.shadow.needsUpdate=!0);let xs=s(ge,0,hn.l),ka=rn.attributes.position.array,_s=-Pn-.012,pa=hn.h+.004;ka.set([_s,0,pa,_s,-xs,pa,_s-.1,0,pa,_s+.1,0,pa,_s-.1,-xs,pa,_s+.1,-xs,pa]),rn.attributes.position.needsUpdate=!0;let oc=r(Pi.stein[0]-.1,Pi.stein[0]+.12,re)*(1-r(3.3,3.6,re));It.material.opacity=oc*.8;let wo=(xs/hn.l*(x.breite||3.2)).toFixed(2).replace(".",",")+" m";if(wo!==_i&&(_i=wo,jt.textContent=wo),Xn.style.opacity=oc.toFixed(3),mi.style.opacity=(r(3.3,3.6,re)*(1-r(5,5.4,re))).toFixed(3),De>0){let Bi=Ni<1,Ki=Bi?Q:q,Qs=k.zx*.22,lc=-k.zy*.12+Math.sin(k.zeit*.31)*.012;$n.set(o+Ki[0](re)+Qs,-R-Ki[1](re),y+Ki[2](re)+lc),Cr.set(o+Ki[3](re),-R-Ki[4](re),y+Ki[5](re)),Js.set(0,0,1),v&&($n.set(o+v[0],-R-v[1],y+v[2]),Cr.set(o+v[3],-R-v[4],y+v[5])),Ui.copy(t.position),zs.copy(t.quaternion),Fi.lookAt($n,Cr,Js),Zn.setFromRotationMatrix(Fi);let To=Math.max($n.y,Ui.y),Oa=W(To,$n.y,r(Mo(Pi.an[1]-.16),Mo(Pi.an[1]),Z));t.position.copy(Ui).lerp($n,De),re<3.2&&(t.position.y=W(Ui.y,Oa,r(Pi.an[0],Pi.an[0]+.13,re))),t.quaternion.copy(zs).slerp(Zn,De)}}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),r=e.getAttribute("data-lw-konzept")||"",s=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(s);function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let u=null;try{u=document.createElement("canvas").getContext("webgl2")}catch{}if(!u){o("kein-webgl2");return}i.classList.add("lw-3d");let c=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),p=X,g=(l,M,w)=>new p(l,M,w),_=Math.PI*2,x=(l,M,w)=>Math.min(w,Math.max(M,l)),v=(l,M,w)=>{let f=x((w-l)/(M-l),0,1);return f*f*(3-2*f)},R=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),E=()=>{let l=0;for(let M=0;M<4;M++)l+=R();return(l-2)*.87},y=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new un().setRGB(l[0],l[1],l[2],qi));function W(l,M){l=x(l,0,1)*6;let w=Math.min(5,Math.floor(l));return(M||new un).copy(y[w]).lerp(y[w+1],l-w)}Object.keys(Or.spektrum||{}).forEach(function(l){let M=Or.spektrum[l],w=new un().setStyle(M[0],qi),f={};w.getRGB(f,qi);let L=Math.max(f.r,f.g,f.b,.001);w.setRGB(f.r/L,f.g/L,f.b/L,qi),y[+l]&&y[+l].lerp(w,x(+M[1],0,1))});let F=new un(1,.97,.92),I=l=>1.47+.15*l,j=1.05,q={x:0,z:.34};function Q(l){let M=[];for(let w=0;w<3;w++){let f=l+w*_/3;M.push([q.x+j*Math.cos(f),q.z+j*Math.sin(f)])}return M}function ee(l,M,w,f,L,Y){let K=-(l*w+M*f),ce=L/Y,te=1-ce*ce*(1-K*K);if(te<0)return null;let Ae=ce*K-Math.sqrt(te);return[ce*l+Ae*w,ce*M+Ae*f]}function D(l,M){let w=Q(l),f=-50,L=0,Y=1,K=0,ce=!1,te=[];for(let Ae=0;Ae<6;Ae++){let ve=null;for(let xe=0;xe<3;xe++){let Xe=w[xe],qe=w[(xe+1)%3],nt=qe[0]-Xe[0],tt=qe[1]-Xe[1],Re=Y*tt-K*nt;if(Math.abs(Re)<1e-9)continue;let vt=((Xe[0]-f)*tt-(Xe[1]-L)*nt)/Re,Dn=((Xe[0]-f)*K-(Xe[1]-L)*Y)/Re;if(vt>1e-6&&Dn>=0&&Dn<=1&&(!ve||vt<ve.t)){let Bt=tt,ht=-nt,Mt=Math.hypot(Bt,ht);Bt/=Mt,ht/=Mt;let Ot=(Xe[0]+qe[0])/2-q.x,Rt=(Xe[1]+qe[1])/2-q.z;Bt*Ot+ht*Rt<0&&(Bt=-Bt,ht=-ht),ve={t:vt,nx:Bt,nz:ht,s:Dn,k:xe}}}if(!ve)return null;if(f+=Y*ve.t,L+=K*ve.t,te.push([f,L,ve.s,ve.k]),ce){let xe=ee(Y,K,-ve.nx,-ve.nz,M,1);if(xe)return{ein:te[0],aus:[f,L],d:xe};let Xe=Y*ve.nx+K*ve.nz;Y-=2*Xe*ve.nx,K-=2*Xe*ve.nz}else{let xe=ee(Y,K,ve.nx,ve.nz,1,M);if(!xe)return null;Y=xe[0],K=xe[1],ce=!0}}return null}let P=0,J=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let M=D(l,I(.5));if(!M)continue;let w=Math.atan2(M.d[1],M.d[0]);w>.2&&w<J&&M.ein[2]>.3&&M.ein[2]<.7&&(J=w,P=l)}let G={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:Or.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},me=l=>x((l-G.geburt[0])/(G.geburt[1]-G.geburt[0]),0,1),be=G.bruch,ke=G.ideen[1]+8e-4,_e={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(Or.worte){let l=Or.worte;l.funke&&(_e.funke=l.funke),l.fest&&l.fest.length&&(_e.fest=l.fest),l.linie&&l.linie.length===8&&(_e.linie=l.linie),l.versteckt&&l.versteckt.length&&(_e.versteckt=l.versteckt.concat(_e.versteckt.slice(0,l.allgemeineDazu||0)))}let je=Or.konzept&&Or.konzept.length===7?Or.konzept:null,fe=7,wt=c?.4:.25,dt=Ed&&Ed.baue?Ed:null,Ct=.875,Zt=dt?dt.weg*100/1400:0,Bn=1+Zt,Te=l=>l>Ct?l+Zt:l,ot=l=>l<=Ct?l:l<=Ct+Zt?Ct:l-Zt,qt=l=>Zt?x((l-Ct)/Zt,0,1):0,_t=l=>/^s3:/.test(l)?Ct+parseFloat(l.slice(3))*Zt:Te(+l),Dt=-22,_n=[28,45],pn=60,ei=dt?dt.laenge:0,He=pn+ei,pe=-18.5,O=-4.6,Jt=-8.6,st=3.6,Ht=1.1,yt=l=>st*(1-.93*v(Jt,O,l)),Vt=Dt+.8,St=pe-.75,N=St+.3,A=2.6,de=8,Be=1.26,ze=c?1.4:1.9,Oe=.55,Qe=N+A+2.45,ft=l=>Qe+l*Be,Et=8.6,Ln=1,ct=.35,Gt=1.5,Wt=9.4,zt=1,gt=Wt+(fe-1)*zt,Pn=l=>Et+(l-3)*Ln,Yt=l=>Gt*(l-3)*(l-3)/9,oi=l=>2*Gt*(l-3)/(9*Ln),le=l=>Wt+l*zt,pt=Math.ceil(He/wt)+1,Pe=Math.ceil((gt+2)/wt)+1,Ge=l=>l/(fe-1),mt=[];for(let l=0;l<fe;l++)mt.push(D(P,I(Ge(l))));let bt=mt[0].ein[0],rt=[{s:_n[0],b:5.2,h:3.25,u:.05,leit:0,leitText:Or.leit&&Or.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:_n[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:Or.leit&&Or.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];rt.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=W(l.u)});let Wn=rt[1].unten_s+5,xi=rt.slice(),qn=dt?{s:Wn+(dt.zone[0]+dt.zone[1])/2,b:dt.breite,h:dt.zone[1]-dt.zone[0],oben_s:Wn+dt.zone[0],unten_s:Wn+dt.zone[1],leit:dt.leit,leitText:Or.station&&Or.station.leitText||""}:null;qn&&xi.push(qn);let Oi=new Float32Array(fe),ir=c?gt+1.05:gt+(je?2.3:.15);function ms(l,M,w){let f=xi[l];return M!==f.leit?0:l===xi.length-1?1-v(f.unten_s+.6,f.unten_s+3,w):1}let Di=g(),Hr=g(),An=[0,0,0,0];function Ns(l,M,w){let f=M.d[1]/M.d[0],L=M.aus[1],Y=M.aus[0],K=Pn(l),ce=le(l),te=2*(Y+(K-L)/f)-ce,Ae=Math.max(ce-te,.5),ve=x((w-te)/Ae,0,1);return w<=te?(An[0]=L+f*(w-Y),An[1]=f):w>=ce?(An[0]=K,An[1]=0):(An[0]=L+f*(te-Y)+f*(w-te-Ae*ve*ve*ve*(1-.5*ve)),An[1]=f*(1-ve*ve*(3-2*ve))),An[2]=ve,An[3]=Yt(l)*v(te,ce+1.5,w),An}function Ut(l,M,w,f,L){let Y=w[l],K=v(1.5,6,M),ce=(Y.aus[0]+Y.d[0]*M)*(1-K)+M*K,te=Ns(l,Y,ce),Ae=te[0],ve=te[1],xe=te[2],Xe=te[3],qe=l===3?0:Xe/Yt(l);f.set(Ae,-ce,Xe),L.set(1,ve,oi(l)*qe+.42*Math.sin(Math.PI*xe)).normalize();let nt=l<fe-1?l+1:l-1;te=Ns(nt,w[nt],ce);let tt=Math.max(.012,Math.hypot(te[0]-Ae,te[3]-Xe)/Math.sqrt(1+ve*ve)*.52),Re=Math.min(tt,ct)*(1+(l===rt[0].leit?.78:.55)*Oi[l]*v(Wt-1.2,Wt-.2,M)),vt=1-v(.8,1.15,tt/ct);for(let ht=0;ht<xi.length;ht++){let Mt=xi[ht],Ot=ht===xi.length-1;if(M<Mt.oben_s-7||!Ot&&M>Mt.unten_s+6.4)continue;let Rt=v(Mt.oben_s-7,Mt.oben_s-.8,M)*(Ot?1:1-v(Mt.unten_s+.8,Mt.unten_s+6.4,M)),Ee=0,fn=0;for(let Nn=0;Nn<fe;Nn++){let $e=1+1.4*ms(ht,Nn,M);Ee+=$e,Nn<l&&(fn+=$e)}let Lt=1+1.4*ms(ht,l,M);Di.set(Et+((fn+Lt/2)/Ee-.5)*Mt.b,-M,-.06),f.lerp(Di,Rt),Hr.set(1,0,0),L.lerp(Hr,Rt).normalize(),Re+=(Lt/Ee*Mt.b/2*1.02-Re)*Rt,vt=Math.max(vt,Rt)}let Dn=xi[xi.length-1].unten_s+.8,Bt=x((M-Dn)/(He-.15-Dn),0,1);return Bt>0&&(f.x+=(Et-f.x)*Bt,f.z*=1-Bt,Re=Math.max(.012,Re*(1-Bt)*(1+1.8*Bt))),[Re,vt]}let Mi=new Float32Array(pt*fe*4),li=new Float32Array(pt*fe*4),Kn=g(),Vr=g(),Bs=mt;function bo(l,M){Bs=l;for(let w=0;w<fe;w++)for(let f=0;f<M;f++){let L=Ut(w,f*wt,l,Kn,Vr),Y=(w*pt+f)*4;Mi[Y]=Kn.x,Mi[Y+1]=Kn.y,Mi[Y+2]=Kn.z,Mi[Y+3]=L[0],li[Y]=Vr.x,li[Y+1]=Vr.y,li[Y+2]=Vr.z,li[Y+3]=L[1]}}bo(mt,pt);function Zi(l){let M=new Gl(l,pt,fe,ds,Ds);return M.minFilter=M.magFilter=Nr,M.needsUpdate=!0,M}let Wi=Zi(Mi),On=Zi(li),Yi=!1;function U(l,M){let[w,f]=rt,L=qn,Y=1-Math.exp(-M*7),K=[v(ir,ir+.6,l)*(1-v(w.unten_s+2,w.unten_s+4,l)),v(w.unten_s+5.15,w.unten_s+5.75,l)*(1-v(f.unten_s+2,f.unten_s+4,l))];L&&K.push(v(f.unten_s+5.15,f.unten_s+5.75,l)*(1-v(L.unten_s+2,L.unten_s+4,l)));let ce=!1,te=new Float32Array(fe);xi.forEach((Ae,ve)=>{te[Ae.leit]=Math.max(te[Ae.leit],K[ve])}),xi.map(Ae=>Ae.leit).filter((Ae,ve,xe)=>xe.indexOf(Ae)===ve).forEach(Ae=>{let ve=Oi[Ae]+(te[Ae]-Oi[Ae])*Y;Math.abs(te[Ae]-ve)<.002&&(ve=te[Ae]),ve!==Oi[Ae]&&(Oi[Ae]=ve,ce=!0)}),We.uLeitA.value=Oi[w.leit],We.uLeitB.value=Oi[f.leit],We.uLeitC.value=L&&L.leit!==w.leit&&L.leit!==f.leit?Oi[L.leit]:0,(ce||!Yi)&&(Yi=!0,bo(Bs,pt),Wi.needsUpdate=!0,On.needsUpdate=!0)}let se=new md({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),ye=window.devicePixelRatio||1,Se=Math.min(ye,c?1.5:2),ue=Math.min(ye,c?1:1.25),et=(function(){let l=[Se];[1.5,1.25,1].forEach(f=>{f<l[l.length-1]-.01&&f>=ue-.01&&l.push(f)});let M=l.map(f=>({pr:f,schein:1,menge:1})),w=l[l.length-1];return M.push({pr:w,schein:.62,menge:1},{pr:w,schein:.62,menge:.55}),M})(),At=1;se.setPixelRatio(et[0].pr),se.setClearColor(0,1);let ut=new Xo,Ye=new Rr(45,1,.05,300),We={uFront:{value:Dt},uZeit:{value:0},uMaus:{value:new lt(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:y},tC:{value:Wi},tB:{value:On},uWelle0:{value:new ni(0,0,0,-99)},uWelle1:{value:new ni(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new ni(0,22,0,0)},uStrahlL:{value:new ni(0,0,0,0)},uRingL:{value:new ni(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},rn=(l,M)=>{let w={};return l.forEach(f=>{w[f]=We[f]}),Object.assign(w,M||{})},It={blending:Ls,depthWrite:!1,depthTest:!1,transparent:!0},vn=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Hn=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Ti=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,mi=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,Xn=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${pt}.0; const float NB = ${fe}.0; const float DS = ${wt.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${rt[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${rt[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${qn?qn.leit:99}.0))) * uLeitC) * smoothstep(${(Wt-1.2).toFixed(2)}, ${(Wt-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(Wt-1.2).toFixed(2)}, ${(Wt-.2).toFixed(2)}, s); }`;(function(){let l=fe*pt*2,M=new Float32Array(l),w=new Float32Array(l),f=new Float32Array(l),L=[];for(let Bt=0,ht=0;Bt<fe;Bt++)for(let Mt=0;Mt<pt;Mt++)for(let Ot=0;Ot<2;Ot++,ht++)M[ht]=Mt*wt,w[ht]=Ot?1:-1,f[ht]=Bt;for(let Bt=0;Bt<fe;Bt++)for(let ht=0;ht<pt-1;ht++){let Mt=(Bt*pt+ht)*2;L.push(Mt,Mt+1,Mt+2,Mt+1,Mt+3,Mt+2)}let Y=new ai;Y.setAttribute("position",new nn(new Float32Array(l*3),3)),Y.setAttribute("aS",new nn(M,1)),Y.setAttribute("aU",new nn(w,1)),Y.setAttribute("aI",new nn(f,1)),Y.setIndex(L);let K=new kn(Y,new In(Object.assign({side:Gi,uniforms:rn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:vn+Hn+Xn+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:vn+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},It)));K.frustumCulled=!1,K.renderOrder=3,ut.add(K),We.bandHell=K.material.uniforms.uHell;let ce=c?900:2600,te=ce*2,Ae=new Float32Array(te),ve=new Float32Array(te),xe=new Float32Array(te),Xe=new Float32Array(te),qe=new Float32Array(te),nt=new Float32Array(te);for(let Bt=0;Bt<ce;Bt++){let ht=Math.floor(R()*fe),Mt=R()*He,Ot=(R()*2-1)*.95,Rt=1.6+R()*3.4,Ee=R()*100;for(let fn=0;fn<2;fn++){let Lt=Bt*2+fn;Ae[Lt]=ht,ve[Lt]=Mt,xe[Lt]=Ot,Xe[Lt]=Rt,qe[Lt]=Ee,nt[Lt]=fn}}let tt=new ai;tt.setAttribute("position",new nn(new Float32Array(te*3),3)),[["aI",Ae],["aS0",ve],["aU",xe],["aV",Xe],["aK",qe],["aEnde",nt]].forEach(Bt=>tt.setAttribute(Bt[0],new nn(Bt[1],1)));let Re=Bt=>new In(Object.assign({uniforms:rn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:vn+Hn+Xn+Ti+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${He.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Bt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Bt?mi+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},It)),vt=new Ks(tt,Re(!1)),Dn=new ho(tt,Re(!0));vt.frustumCulled=Dn.frustumCulled=!1,vt.renderOrder=Dn.renderOrder=4,ut.add(vt,Dn),We.flussGroesse=Dn.material.uniforms.uGroesse})();let jt=(function(){let l=c?240:420,M=l*2,w=new Float32Array(M),f=new Float32Array(M),L=[],Y=N-.3,K=bt+.02;for(let ve=0;ve<l;ve++)for(let xe=0;xe<2;xe++)w[ve*2+xe]=Y+(K-Y)*ve/(l-1),f[ve*2+xe]=xe?1:-1;for(let ve=0;ve<l-1;ve++){let xe=ve*2;L.push(xe,xe+1,xe+2,xe+1,xe+3,xe+2)}let ce=new ai;ce.setAttribute("position",new nn(new Float32Array(M*3),3)),ce.setAttribute("aS",new nn(w,1)),ce.setAttribute("aSeite",new nn(f,1)),ce.setIndex(L);let te=[];for(let ve=0;ve<de;ve++)te.push(new ni(99,0,99,0));let Ae=new kn(ce,new In(Object.assign({side:Gi,uniforms:rn(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:te}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:vn+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${de}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${de}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(N-.06).toFixed(3)}, ${(N+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},It)));return Ae.frustumCulled=!1,Ae.renderOrder=6,Ae.visible=!1,ut.add(Ae),Ae})(),_i=.46,$n=g(1,0,0),Cr=g(0,Math.sin(_i),-Math.cos(_i)),Js=g(0,Math.cos(_i),Math.sin(_i)),Ui=c?.7:1.02,zs=.085,Zn=new kn(new nr(2*Ui+1.8,2*Ui+1.8),new In(Object.assign({side:Gi,uniforms:{uZeit:We.uZeit,uR:{value:Ui},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Ui+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:vn+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},It)));Zn.rotation.x=-Math.PI/2+_i,Zn.renderOrder=5,Zn.frustumCulled=!1,Zn.visible=!1,ut.add(Zn);let Fi=new kn(new nr(1,1),new In(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},It)));Fi.renderOrder=11,Fi.frustumCulled=!1,Fi.visible=!1,ut.add(Fi);let Ni=new kn(new nr(16,16),new In(Object.assign({side:Gi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},It)));Ni.rotation.x=-Math.PI/2+_i,Ni.renderOrder=8,Ni.frustumCulled=!1,Ni.visible=!1,ut.add(Ni);let bi=_e.linie.map((l,M)=>({text:l,j:M,seite:M%2?-1:1,p:[g(),g(),g(),g()],z:new ni,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),yi=(function(){let l=c?56:90,M=de*l*2,w=new Float32Array(M),f=new Float32Array(M),L=new Float32Array(M),Y=[];for(let Ae=0,ve=0;Ae<de;Ae++)for(let xe=0;xe<l;xe++)for(let Xe=0;Xe<2;Xe++,ve++)w[ve]=Ae,f[ve]=xe/(l-1),L[ve]=Xe?1:-1;for(let Ae=0;Ae<de;Ae++)for(let ve=0;ve<l-1;ve++){let xe=(Ae*l+ve)*2;Y.push(xe,xe+1,xe+2,xe+1,xe+3,xe+2)}let K=new ai;K.setAttribute("position",new nn(new Float32Array(M*3),3)),K.setAttribute("aJ",new nn(w,1)),K.setAttribute("aT",new nn(f,1)),K.setAttribute("aSeite",new nn(L,1)),K.setIndex(Y);let ce=Ae=>bi.map(ve=>ve.p[Ae]),te=new kn(K,new In(Object.assign({side:Gi,uniforms:rn(["uFront","uZeit"],{uP0:{value:ce(0)},uP1:{value:ce(1)},uP2:{value:ce(2)},uP3:{value:ce(3)},uZ:{value:bi.map(Ae=>Ae.z)},uBreite:{value:c?.034:.03}}),vertexShader:`uniform vec3 uP0[${de}]; uniform vec3 uP1[${de}]; uniform vec3 uP2[${de}]; uniform vec3 uP3[${de}]; uniform vec4 uZ[${de}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:vn+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},It)));return te.frustumCulled=!1,te.renderOrder=6,te.visible=!1,ut.add(te),te})();function Gr(l,M,w){let f=1-M,[L,Y,K,ce]=l.p;return w.set(f*f*f*L.x+3*f*f*M*Y.x+3*f*M*M*K.x+M*M*M*ce.x,f*f*f*L.y+3*f*f*M*Y.y+3*f*M*M*K.y+M*M*M*ce.y,f*f*f*L.z+3*f*f*M*Y.z+3*f*M*M*K.z+M*M*M*ce.z)}function gs(l){bi.forEach(function(M,w){let f=ft(w),L=(l?.98:1.5)+(l?.1:.2)*(w*7%3)/2,Y=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][w]*(l?.45:1),K=(l?1.75:2.05)+.14*(w*5%3),[ce,te,Ae,ve]=M.p;if(ve.set(0,-(f-Oe),0),ce.set(M.seite*L,ve.y+K,Y),te.set(ce.x*.42,ce.y-.22,ce.z*.42),Ae.copy(ve),Ae.y+=.95,a){let xe=new X,Xe=0,qe=1;for(let Re=0;Re<22;Re++){let vt=(Xe+qe)/2;Gr(M,vt,xe),Math.hypot(xe.x,xe.z)>.09?Xe=vt:qe=vt}Gr(M,qe,xe),M.pT=(M.pT||new X).copy(xe);let nt=0,tt=1;for(let Re=0;Re<22;Re++){let vt=(nt+tt)/2;vt*vt*(3-2*vt)*.55+vt*.45<qe?nt=vt:tt=vt}M.vor=(1-tt)*ze}})}let Wr=vs();Wr.visible=!1;let k=c?8:16,Z=14,re=(function(){let l=k*(Z+1)*2,M=new Float32Array(l*3),w=new Float32Array(l*3),f=new Float32Array(l),L=new Float32Array(l),Y=new Float32Array(l),K=new Float32Array(l),ce=[];for(let xe=0;xe<k;xe++)for(let Xe=0;Xe<=Z;Xe++)for(let qe=0;qe<2;qe++){let nt=(xe*(Z+1)+Xe)*2+qe;f[nt]=qe?1:-1,L[nt]=Xe/Z}for(let xe=0;xe<k;xe++)for(let Xe=0;Xe<Z;Xe++){let qe=(xe*(Z+1)+Xe)*2;ce.push(qe,qe+1,qe+2,qe+1,qe+3,qe+2)}let te=new ai;te.setAttribute("position",new nn(M,3).setUsage(Us)),te.setAttribute("aTan",new nn(w,3).setUsage(Us)),te.setAttribute("aSeite",new nn(f,1)),te.setAttribute("aK",new nn(L,1)),te.setAttribute("aA",new nn(Y,1).setUsage(Us)),te.setAttribute("aB",new nn(K,1).setUsage(Us)),te.setIndex(ce);let Ae=new kn(te,new In(Object.assign({side:Gi,uniforms:rn(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},It)));Ae.frustumCulled=!1,Ae.renderOrder=7,Ae.visible=!1,ut.add(Ae);let ve=[];for(let xe=k-1;xe>=0;xe--)ve.push(xe);return{m:Ae,g:te,pos:M,tan:w,aa:Y,bb:K,frei:ve}})();function Me(){return re.frei.length?re.frei.pop():-1}function De(l){l.schweif>=0&&(re.frei.push(l.schweif),l.schweif=-1)}let Ze=[-1,-.9,1.5,1.6],ge=c?88:156,he=[],kt=new ai,bn=new Float32Array(ge*6),an=new Float32Array(ge*2),wn=new Float32Array(ge*2),ui=new Float32Array(ge*2),Fn=new Float32Array(ge*2);(function(){let l=_e.ideen,M=c?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],w=[.24,.36,.48,.9],f=0,L=0;for(let K=0;K<ge;K++){let ce=(K+R()*.8)/ge,te=!1,Ae=ce<.55?.26+.58*ce/.55:.84+.145*(ce-.55)/.45,ve,xe,Xe;if(te)ve=M[K][0],xe=M[K][1],Xe=M[K][2];else{let fn=R()*_,Lt=(.55+.45*R())*(.85+.75*Ae);ve=Math.cos(fn)*Lt*(c?1:1.3),xe=Math.sin(fn)*Lt*(c?1.5:1),xe<.12&&(xe=.12+(.12-xe)*.7),Xe=E()*1}let qe=Ae-.25*R()*R(),nt=R()*_,tt=Math.acos(R()*2-1),Re=(c?1.3:1.75)+Math.pow(R(),.8)*(c?1.25:2.15),vt=g(Math.sin(tt)*Math.cos(nt)*Re*(c?.85:1.25),Math.cos(tt)*Re,Math.sin(tt)*Math.sin(nt)*Re);vt.y<0?vt.y*=.4:c&&(vt.y*=1.4);let Dn="",Bt=Ae>.84?.1+.04*R():.14+.04*R(),ht=R()*100,Mt=R(),Ot=Math.pow(R(),2.6),Rt=.62+.45*Mt+1*Ot,Ee=.42+1.9*Ot;he.push({g:Ae,auf:Math.max(0,Ae-qe),reise:Bt,ab:g(ve,xe,Xe),heim:g(),weit:vt,k:ht,gr:Rt,hell:Ee,text:Dn,versteckt:!te,sicht:0,ort:g(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),ui[K*2+1]=1}he.forEach(function(K){let ce=K.k*.6180339%1;K.geb=x(Math.min(.74*ce,.06+1.5*(K.g-K.reise)-.1),0,.74)}),kt.setAttribute("position",new nn(bn,3).setUsage(Us)),kt.setAttribute("aA",new nn(an,1).setUsage(Us)),kt.setAttribute("aG",new nn(wn,1)),kt.setAttribute("aEnde",new nn(ui,1)),kt.setAttribute("aS",new nn(Fn,1).setUsage(Us));for(let K=0;K<ge;K++)wn[K*2]=wn[K*2+1]=he[K].gr;let Y=new Float32Array(ge*2);for(let K=0;K<ge;K++)Y[K*2]=Y[K*2+1]=he[K].k;kt.setAttribute("aK",new nn(Y,1))})();let Si=(function(){let l=f=>new In(Object.assign({uniforms:rn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:vn+Hn+Ti+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${f?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${f?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:f?mi+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},It)),M=new ho(kt,l(!0)),w=new Ks(kt,l(!1));return M.frustumCulled=w.frustumCulled=!1,M.renderOrder=w.renderOrder=7,ut.add(M,w),We.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:w}})(),Ai=(function(){let l=c?3200:8200,M=new Float32Array(l*3),w=new Float32Array(l),f=new Float32Array(l),L=new Float32Array(l);for(let ve=0;ve<l;ve++){let xe=Dt-12+R()*(He-Dt+26),Xe=xe<3,qe=(Xe?5.2:5)+Math.pow(R(),.65)*17,nt=R()*_;Xe&&Math.sin(nt)*qe>1.2&&(nt=-nt),M.set([Math.cos(nt)*qe+Et*v(1,9,xe),-xe,Math.sin(nt)*qe],ve*3),w[ve]=R()*100,f[ve]=(.2+R()*.42)*(1+1.6*v(0,He,xe)),L[ve]=xe<0?0:v(0,20,xe)*(R()<.55?1:0)}let Y=new ai;Y.setAttribute("position",new nn(M,3)),Y.setAttribute("aK",new nn(w,1)),Y.setAttribute("aH",new nn(f,1)),Y.setAttribute("aF",new nn(L,1));let K={value:1},ce=()=>{let ve=new ho(Y,new In(Object.assign({uniforms:rn(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:K,uDa:{value:1}}),vertexShader:vn+Hn+Ti+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:mi+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},It)));return ve.frustumCulled=!1,ve.renderOrder=1,ut.add(ve),ve},te=ce(),Ae=ce();return Ae.visible=!1,We.leereGroesse=K,{a:te,b:Ae}})(),Ii=(function(){let l=c?1300:3400,M=c?8:20,w=c?260:620,f=l+M+w,L=new Float32Array(f*3),Y=new Float32Array(f),K=new Float32Array(f),ce=new Float32Array(f);for(let qe=0;qe<l;qe++){let nt=R()<.2,tt=nt?Dt-5+R()*(N+5-Dt+5):Dt-3+R()*(bt+.5-Dt+3),Re=nt?3.8+R()*5.4:.3+3.3*R(),vt=R()*_,Dn=Math.cos(vt)*Re,Bt=Math.sin(vt)*Re;Bt>.8&&Math.abs(Dn)<2.4&&(Bt=-Bt),L.set([Dn,-tt,Bt],qe*3),Y[qe]=R()*100,K[qe]=.35+.9*Math.pow(R(),2.2)}{let qe=(tt,Re)=>{let vt=Math.sin(tt*12.9898+Re*78.233)*43758.5453;return vt-Math.floor(vt)},nt=(Vt+St)/2;for(let tt=0;tt<M;tt++){let Re=l+tt,vt=qe(tt,1)*2-1,Dn=qe(tt,2)*_,Bt=Math.sqrt(1-vt*vt),ht=4.3+1.2*qe(tt,3),Mt=Bt*Math.cos(Dn),Ot=Bt*Math.sin(Dn)*.8,Rt=vt;Rt>.55&&(Rt=-Rt),L.set([Mt*ht,-nt+Ot*ht,Rt*ht],Re*3),Y[Re]=qe(tt,4)*100,K[Re]=4+3*qe(tt,5)}for(let tt=0;tt<w;tt++){let Re=l+M+tt,vt=qe(tt,6)*_,Dn=(qe(tt,7)<.7?.17:.5)*Math.sqrt(qe(tt,8)),Bt=N+.2+qe(tt,9)*(bt+.1-N-.2);L.set([Math.cos(vt)*Dn,-Bt,Math.sin(vt)*Dn],Re*3),Y[Re]=qe(tt,10)*100,K[Re]=1,ce[Re]=1}}let te=new ai;te.setAttribute("position",new nn(L,3)),te.setAttribute("aK",new nn(Y,1)),te.setAttribute("aH",new nn(K,1)),te.setAttribute("aT",new nn(ce,1));let Ae={value:1},ve=()=>{let qe=new ho(te,new In(Object.assign({uniforms:rn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:Ae,uHell:{value:1}}),vertexShader:vn+Hn+Ti+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(_i).toFixed(4)}, ${Math.sin(_i).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:mi+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},It)));return qe.frustumCulled=!1,qe.renderOrder=2,ut.add(qe),qe},xe=ve(),Xe=ve();return Xe.visible=!1,We.staubGroesse=Ae,{a:xe,b:Xe}})(),ji=new kn(new mo(150,40,20),new In({side:lr,depthWrite:!1,depthTest:!1,blending:Ls,transparent:!0,uniforms:rn(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:vn+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));ji.renderOrder=0,ji.frustumCulled=!1,ut.add(ji);function vs(){let l=new kn(new nr(1,1),new In(Object.assign({uniforms:{uZeit:We.uZeit,uSp:We.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new lt(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:vn+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},It)));return l.frustumCulled=!1,l.renderOrder=9,ut.add(l),l}function So(l,M,w,f,L){let Y=l.material.uniforms,K=2*(f*3.2+36);Y.uKern.value=w,Y.uHof.value=f,Y.uPx.value=K,l.position.copy(M),l.scale.setScalar(K*L)}let za=vs(),cl=vs(),Eo=g(Et,-He,0),xs=1,ka=new ts;ka.position.set(q.z,-q.x,0);let _s=Q(P).map(l=>new lt(l[1]-q.z,-(l[0]-q.x))),pa=(function(){let l=new po(_s),M=new Ko(l,{depth:2*xs-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-xs+.07),M.computeVertexNormals(),M})(),oc=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,wo=new or(4,4,{type:zr,depthBuffer:!1}),Bi=new In({transparent:!0,depthWrite:!1,depthTest:!1,side:Ys,uniforms:{tHinter:{value:wo.texture},uAufl:{value:new lt(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new X},uZeit:We.uZeit,uSp:We.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:vn+oc+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Ki=new In(Object.assign({side:lr,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:oc+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},It)),Qs=new kn(pa,Bi),lc=new kn(pa,Ki);Qs.renderOrder=12,lc.renderOrder=8;let To=(function(){let l=[],M=[],w=[];for(let ce=0;ce<3;ce++){let te=_s[ce],Ae=_s[(ce+1)%3];w.push([te.x,te.y,xs,Ae.x,Ae.y,xs])}for(let ce=0;ce<3;ce++){let te=_s[ce];w.push([te.x,te.y,xs,te.x,te.y,-xs])}for(let ce=0;ce<3;ce++){let te=_s[ce],Ae=_s[(ce+1)%3];w.push([te.x,te.y,-xs,Ae.x,Ae.y,-xs])}let f=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],L=[.18,.36,.54,.7,.7,.7,.82,.91,1];w.forEach((ce,te)=>{let Ae=te<3?f[te]:te<6?.54:[.7,.8,.9][te-6],ve=te<3?L[te]:te<6?.7:[.8,.9,1][te-6];l.push(...ce),M.push(Ae,ve)});let Y=new ai;Y.setAttribute("position",new si(l,3)),Y.setAttribute("aL",new si(M,1));let K=new Ks(Y,new In(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},It)));return K.renderOrder=13,K})();ka.add(lc,Qs,To),ut.add(ka);let Oa=new ai,wd=new Float32Array((fe+1)*2*3),Td=new Float32Array((fe+1)*2*3),Ad=new Float32Array((fe+1)*2),Cu=new un;{let l=[];for(let M=0;M<fe;M++){let w=M*2;l.push(w,w+1,w+2,w+1,w+3,w+2)}Oa.setIndex(l);for(let M=0;M<=fe;M++)W((M-.5)/(fe-1),Cu).lerp(F,.35),Td.set([1,.97,.92],M*6),Td.set([Cu.r,Cu.g,Cu.b],M*6+3),Ad[M*2]=0,Ad[M*2+1]=1}Oa.setAttribute("position",new nn(wd,3).setUsage(Us)),Oa.setAttribute("color",new nn(Td,3)),Oa.setAttribute("aD",new nn(Ad,1));let cc=new kn(Oa,new In(Object.assign({side:Gi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:We.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},It)));cc.frustumCulled=!1,cc.renderOrder=10,ut.add(cc);function sm(l){for(let w=0;w<=fe;w++){let f=l[Math.min(w,fe-1)],L=l[Math.max(w-1,0)],Y=(w/fe-.5)*2*.07;wd.set([f.ein[1]+Y,-f.ein[0],0],w*6);let K=(f.aus[1]+L.aus[1])/2,ce=-(f.aus[0]+L.aus[0])/2,te=w===0?f.aus[1]-(l[1].aus[1]-f.aus[1])*.5:w===fe?L.aus[1]+(L.aus[1]-l[fe-2].aus[1])*.5:K,Ae=w===0?-f.aus[0]+(l[1].aus[0]-f.aus[0])*.5:w===fe?-L.aus[0]-(L.aus[0]-l[fe-2].aus[0])*.5:ce;wd.set([te,Ae,0],w*6+3)}Oa.attributes.position.needsUpdate=!0}sm(mt),Bi.uniforms.uEin.value.set(mt[0].ein[1],-mt[0].ein[0],0);let Ha=g((mt[0].aus[1]+mt[fe-1].aus[1])/2,-(mt[0].aus[0]+mt[fe-1].aus[0])/2,0),ma=new kn(new nr(15,15),new In(Object.assign({uniforms:{uZeit:We.uZeit,uSp:We.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:vn+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},It)));ma.position.copy(Ha),ma.frustumCulled=!1,ma.renderOrder=14,ut.add(ma);let js=new kn(new nr(56,56),new In(Object.assign({side:Gi,uniforms:{uSp:We.uSp,uZeit:We.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:vn+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},It)));js.position.copy(Ha),js.frustumCulled=!1,js.renderOrder=14,ut.add(js);let am=[Qs,ma,js];function Av(l){let M=[];for(let w=0;w<fe;w++)M.push(D(l,I(Ge(w)))||mt[w]);bo(M,Pe),Wi.needsUpdate=!0,On.needsUpdate=!0,sm(M)}let Rv=new du,Pu=null;function Cv(){return Pu||(Pu=new Promise(function(l){try{let M=navigator.userAgent,w=/^((?!chrome|android).)*safari/i.test(M),f=w?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||w&&f<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(L){let Y=document.createElement("canvas");Y.width=1,Y.height=2;let K=Y.getContext("2d");K.drawImage(L,0,0);let ce=K.getImageData(0,0,1,1).data;l(ce[2]>200&&ce[0]<50)},function(){l(!1)})}catch{l(!1)}}),Pu)}function Iu(l,M){let w=new pr;w.colorSpace=qi,w.anisotropy=4;let f=function(){let K=function(){try{se.initTexture(w)}catch{}};window.requestIdleCallback?requestIdleCallback(K,{timeout:1500}):setTimeout(K,60)},L=function(){Rv.load(l,function(K){w.image=K.image,w.flipY=!0,w.needsUpdate=!0,f()})},Y=function(){Cv().then(function(K){if(!K){L();return}fetch(l).then(function(ce){if(!ce.ok)throw new Error(ce.status);return ce.blob()}).then(function(ce){return createImageBitmap(ce,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(ce){w.image=ce,w.flipY=!1,w.needsUpdate=!0,f()}).catch(L)})};return M>0?setTimeout(Y,M):Y(),w}let Lu=new Gl(new Uint8Array([6,7,10,255]),1,1);Lu.needsUpdate=!0,rt.forEach(function(l){let M=new ts;M.position.set(Et,-l.s,0),ut.add(M);let w=new kn(new nr(l.b,l.h),new In({transparent:!0,depthWrite:!1,depthTest:!1,blending:gf,blendSrc:vf,blendDst:zl,uniforms:{uBild:{value:Lu},uBild2:{value:Lu},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:We.uZeit,uSp:We.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:vn+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));w.renderOrder=15,w.frustumCulled=!1;let f=new kn(new nr(l.b+5,l.h+5),new In(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new lt(l.b/(l.b+5),l.h/(l.h+5))},uZeit:We.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},It)));f.position.z=-.08,f.renderOrder=2,f.frustumCulled=!1,M.add(f,w);let L=new kn(js.geometry,js.material.clone());L.position.z=-.12,L.renderOrder=14,L.frustumCulled=!1,L.visible=!1,M.add(L),l.ring=L,l.moment=-99,l.gruppe=M,l.flaeche=w.material.uniforms,l.schein=f.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let Rd=["hero",1,2,4,5].map(l=>"/assets/img/ref-eh-"+l+".webp"),Va=[],Du=0,Uu=0,Pv=Iu(Rd[0]);rt[0].flaeche.uBild.value=Pv;let Iv=Iu("/assets/img/ref-golf-film.webp");rt[1].flaeche.uBild.value=Iv;let qr=null,uc=null;function Lv(){qr||(qr=document.createElement("video"),qr.muted=!0,qr.loop=!0,qr.playsInline=!0,qr.setAttribute("playsinline",""),qr.preload="auto",qr.src="/assets/img/ref-golf-film.mp4",qr.addEventListener("playing",function(){uc||(uc=new Jc(qr),uc.colorSpace=qi,rt[1].flaeche.uBild2.value=uc)}))}let Dv=new or(4,4,{type:zr,samples:c?0:4}),Ao=new _d(se,Dv);Ao.addPass(new yd(ut,Ye));let ns=new ac(new lt(256,256),.5,.6,.78);Ao.addPass(ns),(function(){let l=[1.36,2.45,3.53,4.6,5.7];ns.separableBlurMaterials.forEach(M=>M.dispose()),ns.separableBlurMaterials=l.map(function(M){let w=Math.ceil(M*3)+1,f=ns.getSeperableBlurMaterial(w),L=[];for(let Y=0;Y<w;Y++)L.push(Math.exp(-.5*Y*Y/(M*M)));return f.uniforms.gaussianCoefficients.value=L,f}),ns.threshold=.6,ns.highPassUniforms.smoothWidth.value=.38})(),(function(){let l=ns.compositeMaterial;ns.radius=0,l.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],l.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new lt(1,1))};let M=(L,Y)=>`bik(blurTexture${L}, vUv, uTexel[${Y}])`,w=L=>`texture2D(blurTexture${L}, vUv)`;l.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${w(1)} + bloomFactors[1] * ${c?w(2):M(2,1)} + bloomFactors[2] * ${M(3,2)}
        + bloomFactors[3] * ${M(4,3)} + bloomFactors[4] * ${M(5,4)}); }`,l.needsUpdate=!0;let f=ns.setSize.bind(ns);ns.setSize=function(L,Y){f(Math.max(8,Math.round(L*At)),Math.max(8,Math.round(Y*At))),ns.renderTargetsVertical.forEach((K,ce)=>{l.uniforms.uTexel.value[ce].set(1/K.width,1/K.height)})}})(),se.toneMapping=Jl,se.toneMappingExposure=1,Ao.addPass(new Md);let Fu=new sc({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Ao.addPass(Fu);function Uv(l){let M=l==="p",w=M?4:8,f=null,L,Y,K,ce,te,Ae,ve,xe,Xe,qe,nt,tt=[],Re=!1,vt=!1,Dn=!1,Bt=0,ht=0;try{Re=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Mt=M?.8:.5,Ot=()=>Re||Dn?0:Mt*(1-.8*Bt)*(1-.85*ht),Rt=Ve=>440*Math.pow(2,(Ve-69)/12),Ee=0,fn=0,Lt=0,Nn=0,$e=0,Sn=0,yn=0,gi=0,Mn=0;function En(Ve,Ke){let Ne=Math.floor(f.sampleRate*Ve),it=f.createBuffer(2,Ne,f.sampleRate);for(let Pt=0;Pt<2;Pt++){let at=it.getChannelData(Pt);for(let ne=0;ne<Ne;ne++)at[ne]=(Math.random()*2-1)*(Ke?Math.pow(1-ne/Ne,Ke):1)}return it}let Ei={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Qi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Yr=["F","C","Dm","Bb"],Kr={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},wi=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],ss=60/76/4,_r=0,sn=0,as="Dm",bs=!0,hr=0,Gs=0,rr=0,aa=[],en=[38,45,50,52,57,62,64,69],on=[38,45,50,54,57,62,64,69],ln=[38,45,50,54,57,62,66,69],Un=[33,45,52,57,61,64,69,73],$t=[ln,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Un],Qn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Fe=0,B=0,Ce=0,Je=2.5,Yn=-1,dn=0,hi=0,Xt=0,Li=0,sr=0,tr=0,Vn=M?Ei.Dm.pad:en;function Ri(){let Ve=window.AudioContext||window.webkitAudioContext;if(!Ve)return!1;f=(function(){try{return new Ve(c?{latencyHint:"playback"}:{})}catch{return new Ve}})(),L=f.createGain(),L.gain.value=0;let Ke=f.createDynamicsCompressor();Ke.threshold.value=-16,Ke.ratio.value=4,Ke.attack.value=.01,Ke.release.value=.3,K=f.createAnalyser(),K.fftSize=1024,L.connect(Ke),Ke.connect(K),K.connect(f.destination),Y=f.createConvolver(),Y.buffer=En(4.2,2.4);let Ne=f.createGain();Ne.gain.value=.55,Y.connect(Ne),Ne.connect(L),te=f.createBiquadFilter(),te.type="lowpass",te.frequency.value=220,te.Q.value=.4,te.connect(L),te.connect(Y),ce=f.createGain(),ce.gain.value=1,ce.connect(te),Ae=f.createOscillator(),Ae.frequency.value=5,ve=f.createGain(),ve.gain.value=0,Ae.connect(ve),ve.connect(ce.gain),Ae.start();for(let at=0;at<w;at++){let ne=f.createGain();ne.gain.value=0,ne.connect(ce);let Rn=[-6,7].map(function(Tr){let Hi=f.createOscillator();return Hi.type="sawtooth",Hi.frequency.value=Rt(Vn[at]),Hi.detune.value=Tr+(at-w/2)*1.3,Hi.connect(ne),Hi.start(),Hi}),$r=f.createOscillator(),zi=f.createGain();$r.frequency.value=.05+at*.021,zi.gain.value=.008,$r.connect(zi),zi.connect(ne.gain),$r.start(),tt.push({g:ne,os:Rn})}nt=En(2,0);let it=f.createBufferSource();it.buffer=nt,it.loop=!0,Xe=f.createBiquadFilter(),Xe.type="bandpass",Xe.frequency.value=500,Xe.Q.value=.7,xe=f.createGain(),xe.gain.value=0,it.connect(Xe),Xe.connect(xe),xe.connect(L),xe.connect(Y);let Pt=f.createBiquadFilter();return Pt.type="highpass",Pt.frequency.value=4200,qe=f.createGain(),qe.gain.value=0,it.connect(Pt),Pt.connect(qe),qe.connect(L),qe.connect(Y),it.start(),!0}function cn(Ve,Ke,Ne){Vn=Ve,tt.forEach((it,Pt)=>it.os.forEach(at=>at.frequency.setTargetAtTime(Rt(Ve[Pt]),Ne,Ke)))}function we(Ve,Ke,Ne){tt.forEach((it,Pt)=>it.g.gain.setTargetAtTime(Ve[Pt]||0,Ne,Ke))}function Ie(Ve,Ke,Ne,it,Pt,at,ne){if(!vt||Re||!(Ke>0))return;let Rn=Math.max(f.currentTime,Ne||0),$r=Rt(Ve),zi=it||1.6,Tr=Pt||.006,Hi=f.createGain();Hi.gain.setValueAtTime(1e-4,Rn),Hi.gain.exponentialRampToValueAtTime(Ke,Rn+Tr),Hi.gain.exponentialRampToValueAtTime(1e-4,Rn+Tr+zi);let Mr=f.createBiquadFilter();Mr.type="lowpass",Mr.frequency.value=Math.min(9e3,$r*(at||4)),Mr.Q.value=.3,Mr.connect(Hi);let ci=f.createOscillator();ci.type=ne||"triangle",ci.frequency.value=$r,ci.connect(Mr);let ba=f.createOscillator(),ae=f.createGain();ba.type="sine",ba.frequency.value=$r*2,ae.gain.value=.16,ba.connect(ae),ae.connect(Mr);let Tt=Hi;if(f.createStereoPanner){let Ss=f.createStereoPanner();Ss.pan.value=Math.random()-.5,Hi.connect(Ss),Tt=Ss}let ii=f.createGain();ii.gain.value=.55,Tt.connect(ii),ii.connect(L),Tt.connect(Y),ci.start(Rn),ba.start(Rn),ci.stop(Rn+Tr+zi+.1),ba.stop(Rn+Tr+zi+.1)}function Le(Ve,Ke,Ne,it){if(!vt||Re||!(Ke>0))return;let Pt=Math.max(f.currentTime,Ne||0),at=f.createOscillator(),ne=f.createGain();at.type="sine",at.frequency.value=Rt(Ve),ne.gain.setValueAtTime(1e-4,Pt),ne.gain.exponentialRampToValueAtTime(Ke,Pt+.012),ne.gain.exponentialRampToValueAtTime(1e-4,Pt+it),at.connect(ne),ne.connect(L),at.start(Pt),at.stop(Pt+it+.1)}function Tn(Ve,Ke,Ne,it,Pt,at,ne){if(!vt||Re||!(Ve>0))return;let Rn=Math.max(f.currentTime,Ke||0),$r=ne||.01,zi=f.createBufferSource(),Tr=f.createBiquadFilter(),Hi=f.createGain();zi.buffer=nt,zi.loop=!0,Tr.type=it,Tr.frequency.value=Pt,Tr.Q.value=at||.7,Hi.gain.setValueAtTime(1e-4,Rn),Hi.gain.exponentialRampToValueAtTime(Ve,Rn+$r),Hi.gain.exponentialRampToValueAtTime(1e-4,Rn+$r+Ne),zi.connect(Tr),Tr.connect(Hi),Hi.connect(L),Hi.connect(Y),zi.start(Rn),zi.stop(Rn+$r+Ne+.1)}function fi(){if(Re||!f&&!Ri())return!1;if(f.state==="suspended"&&f.resume(),!vt){vt=!0,L.gain.setTargetAtTime(Ot(),f.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function yr(){return Ee<=1?"Dm":Ee===2?"As":Ee===3?Qi[Lt]:Ee===4?"Cs":Yr[Math.floor(Math.max(0,rr-1)/2)%4]}function gn(Ve){let Ke=sn%16;Ke===0&&Ee===5&&rr++;let Ne=yr();(Ne!==as||bs)&&(as=Ne,bs=!1,cn(Ei[as].pad,.012,Ve));let it=Ei[as],Pt=1-Sn;if(aa.length){let at=aa.shift();Ie(at[0],at[1],Ve,at[2]),at[3]&&Ie(at[3],at[1]*.5,Ve+ss,at[2])}else if(hr>0&&Ee<=2){hr--;let at=x(Math.floor(fn*wi.length)+[0,1,0,2][Gs++%4]-1,0,wi.length-1);Ie(wi[at],.05+.04*fn,Ve,1.1)}if(Ee===0)Ke%8===0&&Math.random()<.5&&Ie(it.toene[Math.floor(Math.random()*4)],.04,Ve,2.6);else if(Ee===1)Ke%8===0&&!hr&&Math.random()<.5&&Ie(it.toene[Math.floor(Math.random()*3)]-12,.04,Ve,2.4);else if(Ee===2)Ke%4===0&&Ie(Ke%8?69:57,.03+.05*$e,Ve,.9),Ke%8===0&&Le(33,.08+.1*$e,Ve,.8);else if(Ee===3||Ee===4){(Ke===0||Ke===8)&&Le(it.pad[0]<34?it.pad[0]+12:it.pad[0],.12+.012*Lt,Ve,1.4);let at=Ee===4&&Nn>.5&&yn>.2;if(yn>.06?at||Ke%2===0:Ke%4===0&&Math.random()<.6){let ne=Gs++;Ie(it.toene[[0,1,2,3,2,1][ne%6]]+(Ee===4&&ne%12>5?12:0),(.028+.03*yn)*(1+.5*Nn),Ve,1)}Ee===4&&Ke%4===0&&Le(36,.05+.12*Nn,Ve,.5)}else{(Ke===0||Ke===8||Ke===14)&&Le(it.pad[0]+12,(Ke===14?.1:.16)*(.4+.6*Pt),Ve,1.3),(Ke===0||Ke===8)&&yn>.05&&Le(31,.16*Math.min(1,yn*2)*Pt,Ve,.22);let at=Gs++;if((yn>.06?Ke%2===0:Ke%4===0)&&Ie(it.toene[[0,2,1,3,2,1,3,2][at%8]]+(at%16>7?12:0),(.022+.03*yn)*(.3+.7*Pt),Ve,1.1),Ke===0||Ke===8){let ne=Kr[as];ne&&Ie(ne[Math.max(0,rr-1)%2*2+(Ke?1:0)],.05*(.5+.5*Pt),Ve,2.6,.03,3)}}sn++}function Ft(Ve,Ke){if(gi+=Ve,gi>.15){gi=0;let Ne=Ee===0?240:Ee===1?240+420*fn:Ee===2?700+500*$e:Ee===3?900+150*Lt:Ee===4?2100+1500*Nn:500+2900*(1-.75*Sn),it=Ee<=1?.6+.3*fn:Ee===2?.95:Ee===3?.8+.04*Lt:Ee===4?1.1+.2*Nn:1.15-.45*Sn;te.frequency.setTargetAtTime(Ne+2400*Mn,Ke,.4),we([.1,.085,.075,.065].map(Pt=>Pt*it),.6,Ke)}for(_r<Ke-.5&&(_r=Ke+.02);_r<Ke+.14;)gn(_r),_r+=ss}function Qt(Ve,Ke){let Ne=Ee===4?v(.93,1,Nn):0;if(tr-=Ve,Ee===5){if(Xt+=hi,Xt>1e3&&tr<=0){Xt=0,Fe=(Fe+1)%$t.length;let Pt=1-.7*Sn;Le($t[Fe][0]+12,.12*Pt,Ke,1.8),Ie($t[Fe][7]+12,.04*Pt,Ke,3,.08,3),Mn=Math.max(Mn,.25*Pt)}}else Xt=0;Ee===5||Ee===3?(Li+=hi,Li>130&&(Li=0,Ie(Vn[2+[0,2,1,3,2,4,3,5][sr++%8]]+12,(.018+.03*yn)*(1-.6*Sn)*(Ee===3?.7:1),Ke,1.8,.02,3))):Li=0;let it=Ee<=2?en:Ee===3?Lt>=5?ln:Lt>=2?on:en:Ee===4?Un:$t[Fe];if(it!==Vn&&cn(it,.015,Ke),gi+=Ve,gi>.12){gi=0;let Pt=Ee===2||Ee===4?1:.72+.6*yn,at=[.085,.075,.07,.06,.055,.05,.045,.04],ne=at.map(function($r,zi){let Tr=Ee===0?zi<2?.5:0:Ee===1?zi<2?.5+.3*fn:x(fn*7-(zi-2),0,1)*.9:Ee===2?1+.15*$e:Ee===3?1+.05*Lt:Ee===4?(1.25+.35*Nn)*(1-.75*Ne):(1.2-.6*Sn)*(zi>5?.8:1);return $r*Tr*Pt});we(ne,Ee===4?.25:.4,Ke);let Rn=Ee===0?200:Ee===1?200+700*fn:Ee===2?950+400*$e:Ee===3?1100+170*Lt:Ee===4?(2400+2200*Nn)*(1-.6*Ne):600+2200*(1-.7*Sn);te.frequency.setTargetAtTime(Rn*.6*(.8+.55*yn)+1300*Mn,Ke,Ee===4?.2:.35),ve.gain.setTargetAtTime(Ee===4?.3*Nn*(1-Ne):0,Ke,.2),Ae.frequency.setTargetAtTime(5+5*Nn,Ke,.3),qe.gain.setTargetAtTime(Ee===4?.02*Nn*(1-Ne):Ee===5?.005*(1-Sn):0,Ke,.3)}Ee===4&&(Ce-=Ve,Ce<=0&&(Ce=.62-.36*Nn,Le(33,(.06+.16*Nn)*(1-Ne),Ke,.28))),Je-=Ve,Je<=0&&Ee!==4&&Ee!==2&&(Je=Ee===5?2+Math.random()*3:3.5+Math.random()*4,Ie(Vn[3+Math.floor(Math.random()*5)]+12,(Ee===5?.028:.018)*(1-.5*Sn),Ke,3.2,.12,3))}return{start:fi,laeuft:()=>vt&&!Re,aus:()=>Re,schalte(){Re=!Re;try{sessionStorage.setItem("lw-ton",Re?"aus":"an")}catch{}return Re?(f&&L.gain.setTargetAtTime(0,f.currentTime,.15),vt=!1):fi(),!Re},takt(Ve,Ke,Ne,it,Pt){if(!vt||Re)return;let at=f.currentTime;Math.abs((Pt||0)-Bt)>.02&&(Bt=Pt||0,Dn||L.gain.setTargetAtTime(Ot(),at,2.2)),Ee=it?5:Ke<G.ideen[0]?0:Ke<G.ring[0]?1:Ke<G.zuend?2:Ke<G.linie?3:4,Ke<G.loesungen-.02?Lt=0:Ke>=G.linie&&(Lt=8),Ke<G.ideen[0]?fn=0:Ke>=G.ring[0]&&(fn=1),Nn=v(G.linie,be,Ke),$e=v(G.ring[0],G.zuend,Ke),Sn=v(.84,.97,Ke);let ne=Math.min(1,Math.abs(Ne)*9);if(yn+=(ne-yn)*(1-Math.exp(-Ve*4)),Mn*=Math.exp(-Ve*.55),xe.gain.setTargetAtTime(ne*(M?.06:.1),at,.12),Xe.frequency.setTargetAtTime(350+ne*1500,at,.2),!dn){let Rn=document.querySelector(".lw-weg");dn=Math.max(4e3,(Rn?Rn.offsetHeight:0)-innerHeight)}hi=Yn<0?0:Math.abs(Ke-Yn)*dn,Yn=Ke,M?Ft(Ve,at):Qt(Ve,at)},ereignis(Ve,Ke){if(!vt||Re)return;let Ne=f.currentTime;if(M)if(Ve==="idee")fn=x(Ke,0,1);else if(Ve==="wunsch"){let it=x(Math.floor(fn*wi.length),0,wi.length-1);Tn(.05,Ne,.035,"bandpass",2600,1,.003),Ie(wi[it],.095,Ne,2.2,.004),Ie(wi[it]+7,.045,Ne+.09,2.2)}else if(Ve==="ring")bs=!0,Ie(69,.07,Ne,3,.05),Ie(76,.04,Ne+.1,2.8,.05);else if(Ve==="enger")Tn(.035,Ne,1,"bandpass",1400,.8,2.2);else if(Ve==="zuenden2")Ee=3,Lt=0,sn=0,_r=Ne+.03,bs=!0,Le(34,.42,Ne,2.4),Le(46,.2,Ne,2),Tn(.1,Ne,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((it,Pt)=>Ie(it,.07,Ne+.035*Pt,3.4)),Mn=.4;else if(Ve==="muendung"){Lt=Math.max(Lt,Math.min(8,Ke+1)),bs=!0;let it=Ei[Qi[Lt]];Ie(it.toene[3]+12,.055,Ne,2.6,.02),Le(it.pad[0]<34?it.pad[0]+12:it.pad[0],.14,Ne,1.6)}else if(Ve==="bruch")Ee=5,rr=0,sn=0,_r=Ne+.03,bs=!0,Gs=0,Le(29,.5,Ne,3.2),Le(41,.3,Ne,2.8),Tn(.12,Ne,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((it,Pt)=>Ie(it,.075,Ne+.03*Pt,4.2)),Mn=1;else if(Ve==="bahn")aa.length<4&&aa.push([[65,67,69,72,74,77,81][Ke%7],.06,2.2]);else if(Ve==="werk"){let it=Ei[as];Le(it.pad[0]+12,.25,Ne,2.2),Tn(.05,Ne,2,"highpass",2500,.5,.25),it.toene.concat([it.toene[0]+12,it.toene[2]+12]).forEach((Pt,at)=>Ie(Pt+12,.055,Ne+.04*at,3.6)),Mn=.5}else Ve==="welle"?aa.length<3&&aa.push([Ei[as].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Ve==="zuenden"?(Ie(74,.09,Ne,2.6),Ie(81,.05,Ne+.12,2.4)):Ve==="funke"?(Ie(62,.08,Ne,2.6),Ie(69,.06,Ne+.14,2.6),Ie(74,.05,Ne+.28,2.8)):Ve==="feld"?(Ie(77,.04,Ne,2.4),Ie(81,.03,Ne+.12,2.4)):Ve==="tipp"&&Ie([72,74,77,79,81,84][Ke%6],.018,Ne,.7);else if(Ve==="idee")fn=x(Ke,0,1);else if(Ve==="wunsch"){let it=Qn[x(Math.floor(fn*Qn.length),0,Qn.length-1)];Tn(.05,Ne,.035,"bandpass",2600,1,.003),Ie(it,.09,Ne,2.6,.006,3),Ie(it+7,.04,Ne+.08,2.4,.01,3),ce.gain.setTargetAtTime(1.18,Ne,.03),ce.gain.setTargetAtTime(1,Ne+.09,.22)}else Ve==="ring"?(Ie(69,.05,Ne,3.6,.45,2.5),Ie(76,.03,Ne+.1,3.4,.5,2.5)):Ve==="enger"?Tn(.05,Ne,1,"bandpass",1400,.8,2.2):Ve==="zuenden2"?(Le(26,.5,Ne,2.6),Le(38,.3,Ne,2.2),Tn(.14,Ne,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((it,Pt)=>Ie(it,.05,Ne+.02*Pt,4,.15,2.5)),Mn=.5):Ve==="muendung"?(Lt=Math.max(Lt,Math.min(8,Ke+1)),Ie([62,64,66,69,71,74,76,78][Ke%8],.055,Ne,3.2,.18,2.5),Le(38,.1,Ne,1.6)):Ve==="bruch"?(Ee=5,Fe=0,B=0,Le(26,.6,Ne,3.6),Le(38,.35,Ne,3.2),Tn(.07,Ne,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((it,Pt)=>Ie(it,.05,Ne+.015*Pt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(it=>Ie(it[0],.075,Ne+it[1],it[2],.07,3.5)),Mn=1):Ve==="bahn"?(Fe=[0,2,1,3,0,2,3][Ke%7],tr=2.5,Xt=0,Le($t[Fe][0]+12,.16,Ne,2),Tn(.03,Ne,1.2,"highpass",2200,.5,.15),Ie([62,66,69,74,78,81,86][Ke%7],.06,Ne,2.8,.05,3),Ie($t[Fe][5]+12,.035,Ne+.12,2.6,.05,3),Mn=Math.max(Mn,.4)):Ve==="werk"?(Fe=0,tr=4,Xt=0,Le(26,.42,Ne,3),Le(38,.3,Ne,2.6),Tn(.05,Ne,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((it,Pt)=>Ie(it,.045,Ne+.015*Pt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(it=>Ie(it[0],.06,Ne+it[1],it[2],.07,3.5)),Mn=.8):Ve==="welle"?Ie(Vn[4+Math.floor(Math.random()*4)]+12,.035,Ne,2.6,.06,2.5):Ve==="zuenden"?(Ie(74,.06,Ne,2.8,.02,3),Ie(81,.03,Ne+.1,2.6,.02,3)):Ve==="funke"?(Ie(62,.05,Ne,3,.05,3),Ie(69,.04,Ne+.15,3,.05,3),Ie(74,.035,Ne+.3,3,.05,3)):Ve==="feld"?(Ie(74,.03,Ne,2.4,.03,3),Ie(81,.02,Ne+.12,2.4,.03,3)):Ve==="tipp"&&Ie([74,76,78,81,83,86][Ke%6],.014,Ne,.7,.02,2.5)},ducke(Ve){Dn=Ve,f&&vt&&L.gain.setTargetAtTime(Ot(),f.currentTime,Ve?.25:.8)},pegel(){if(!K)return 0;let Ve=new Float32Array(K.fftSize);K.getFloatTimeDomainData(Ve);let Ke=0;for(let Ne=0;Ne<Ve.length;Ne++)Ke+=Ve[Ne]*Ve[Ne];return Math.sqrt(Ke/Ve.length)},zustand(){return f?f.state:"keiner"},leiser(){return Bt},stille(Ve){Math.abs(Ve-ht)<.01||(ht=Ve,f&&vt&&!Dn&&L.gain.setTargetAtTime(Ot(),f.currentTime,.6))},stilleWert(){return ht}}}let xn=s==="p"||s==="q"?Uv(s):(function(l){let M=/^s[2-5]$/.test(l)?+l[1]:0,w=M>=2;w&&(l="s");let f=null,L,Y,K,ce,te=[],Ae,ve,xe=!1,Xe=!1,qe=!1,nt=0,tt=0,Re=0,vt=0,Dn=1.5;try{xe=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Bt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],ht=l==="x"||l==="y",Mt=l==="v"||l==="w"||ht,Ot=l==="z"||l==="zz",Rt=l==="zz",Ee=/^z[1-4]$/.test(l),fn=Ee?+l[1]:0,Lt=l==="x"||Ot?"t":l==="y"?"w":Ee?["t","u","w","v"][fn-1]:l,Nn=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:Lt==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:Lt==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:Lt==="t"?[Bt[2],Bt[3],Bt[0],Bt[1]]:Lt==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:Bt,$e=Lt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:Lt==="u"||Lt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Sn=Lt==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:Lt==="u"||Lt==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],yn=Lt==="t"?41:Lt==="w"?40:38,gi=Lt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:Lt==="u"||Lt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Mn=1,En=0,Ei=null,Qi=-1,Yr=null,Kr=null,wi=0,ss=l==="s"||l==="t"||l==="u"||Mt||Ot||Ee,_r=l==="r"||ss,sn=1,as=.55,bs=0,hr=()=>xe||qe?0:as*(1-.8*nt)*(1-.85*bs)*(1-.75*wi),Gs={};function rr(h,m){let d=h+"/"+(m||0);if(Gs[d])return Gs[d];let b=Math.floor(f.sampleRate*h),S=Gs[d]=f.createBuffer(2,b,f.sampleRate);for(let T=0;T<2;T++){let C=S.getChannelData(T);for(let z=0;z<b;z++)C[z]=(Math.random()*2-1)*(m?Math.pow(1-z/b,m):1)}return S}function aa(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;f=(function(){try{return new h(c?{latencyHint:"playback"}:{})}catch{return new h}})(),L=f.createGain(),L.gain.value=0;let m=f.createDynamicsCompressor();m.threshold.value=-16,m.ratio.value=4,m.attack.value=.01,m.release.value=.3,ce=f.createAnalyser(),ce.fftSize=1024,L.connect(m),m.connect(ce),ce.connect(f.destination),K=f.createConvolver(),K.buffer=rr(c?2.4:3.8,2.6);let d=f.createGain();d.gain.value=.6,K.connect(d),d.connect(L),Y=f.createBiquadFilter(),Y.type="lowpass",Y.frequency.value=230,Y.Q.value=.5,Y.connect(L),Y.connect(K),Nn[0].forEach(function(S,T){let C=f.createGain();C.gain.value=0,C.connect(Y);let z=[-7,6].map(function(ie){let oe=f.createOscillator();return oe.type="sawtooth",oe.frequency.value=S,oe.detune.value=ie+(T-2)*1.5,oe.connect(C),oe.start(),oe}),V=f.createOscillator(),$=f.createGain();V.frequency.value=.05+T*.023,$.gain.value=.012,V.connect($),$.connect(C.gain),V.start(),te.push({g:C,os:z})});let b=f.createBufferSource();return b.buffer=rr(2,0),b.loop=!0,ve=f.createBiquadFilter(),ve.type="bandpass",ve.frequency.value=500,ve.Q.value=.7,Ae=f.createGain(),Ae.gain.value=0,b.connect(ve),ve.connect(Ae),Ae.connect(L),Ae.connect(K),b.start(),Ei=rr(.05,1.5),_r&&(Yr=rr(.3,2),Kr=rr(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(S=>rr(S[0],S[1])),!0}function en(h,m,d,b,S){if(!Xe||xe)return;let T=f.currentTime+(d||0),C=b||2.4;h*=sn;let z=f.createGain();z.gain.setValueAtTime(0,T),z.gain.linearRampToValueAtTime(m,T+.008),z.gain.exponentialRampToValueAtTime(1e-4,T+C);let V=f.createOscillator();V.type="sine",V.frequency.value=h,V.connect(z);let $=f.createOscillator(),ie=f.createGain();$.type="sine",$.frequency.value=h*2.76,ie.gain.value=.22,$.connect(ie),ie.connect(z);let oe=z;S&&(oe=f.createGain(),z.connect(oe),S.push({g:oe,von:T,bis:T+C}));let H=oe;if(f.createStereoPanner){let xt=f.createStereoPanner();xt.pan.value=Math.random()*1.4-.7,oe.connect(xt),H=xt}let Ue=f.createGain();Ue.gain.value=.45,H.connect(Ue),Ue.connect(L),H.connect(K),V.start(T),$.start(T),V.stop(T+C+.1),$.stop(T+C+.1)}function on(h,m){if(!Xe||xe)return;let d=f.currentTime;en(h,m,0,1.1),h<900&&en(h*2,m*.5,0,.8);let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=Ei,S.type="bandpass",S.frequency.value=2600,S.Q.value=1,T.gain.setValueAtTime(m*1.1,d),T.gain.exponentialRampToValueAtTime(1e-4,d+.04),b.connect(S),S.connect(T),T.connect(L),b.start(d)}let ln=h=>440*Math.pow(2,(h-69)/12)*sn,Un=h=>Math.max(f.currentTime,h||0),$t=Ee?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][fn-1]:Lt==="v"?[43,40,36,38]:Lt==="w"?[45,49,50,52]:Lt==="t"?[41,36,38,34]:Lt==="u"?[38,36,43,45]:[38,34,41,36],Qn=[38,41,43,45],Fe=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],B=60/(Ee?[92,100,112,76][fn-1]:Lt==="u"?104:Lt==="w"?80:92)/2,Ce=0,Je=0,Yn=0,dn=0,hi=0,Xt=0,Li=0,sr=-1,tr=0,Vn=0,Ri=0,cn=0,we=0,Ie=-1,Le=-1,Tn=0,fi=0,yr=0,gn=0,Ft=0,Qt=0,Ve=0,Ke=0,Ne=0,it=[],Pt=!1;function at(h,m){Re=h;let d=Un(m);te.forEach((b,S)=>b.os.forEach(function(T){T.frequency.cancelScheduledValues(d),T.frequency.setTargetAtTime(Nn[h][S]*sn,d,.04)}))}function ne(h,m,d,b,S,T){if(it.length>40){let xt=f?f.currentTime:0;it=it.filter(tn=>tn.bis>xt)}if(!Xe||xe||!(m>0))return;m*=2.8;let C=Un(d),z=ln(h),V=S||.07,$=Math.max(.2,b||1.2),ie=f.createGain();ie.gain.setValueAtTime(1e-4,C),ie.gain.linearRampToValueAtTime(m,C+V),ie.gain.setTargetAtTime(m*.7,C+V,.35),ie.gain.setTargetAtTime(1e-4,C+$,.18);let oe=f.createBiquadFilter();oe.type="lowpass",oe.Q.value=.4,oe.frequency.value=Math.min(T?3200:2400,z*(T||3.2)),oe.connect(ie),[[z,"sawtooth",.5],[z,"triangle",.6],[z/2,"triangle",.45]].forEach(function(xt){let tn=f.createOscillator(),Cn=f.createGain();tn.type=xt[1],tn.frequency.value=xt[0],Cn.gain.value=xt[2],tn.connect(Cn),Cn.connect(oe),tn.start(C),tn.stop(C+$+1.3)});let H=f.createGain();ie.connect(H),it.push({g:H,von:C,bis:C+$+1.4});let Ue=f.createGain();Ue.gain.value=.5,H.connect(Ue),Ue.connect(L),H.connect(K)}function Rn(h){it.forEach(m=>{m.bis>h&&m.g.gain.setTargetAtTime(0,h,.045)}),it=[]}let $r=c?.45:.25,zi=[],Tr=0,Hi=-9;function Mr(h,m,d){if(!(m<f.currentTime+.03)&&(zi.push({g:h,von:m,bis:d}),zi.length>120)){let b=f.currentTime;zi=zi.filter(S=>S.von>b)}}function ci(h){zi.forEach(function(m){m.von>h+.012&&(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h))}),zi=[],it=it.filter(function(m){return m.von>h+.012?(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h),!1):!0})}function ba(h){for(gn<h-.5&&(gn=h+.02);gn<h-.06;)Ft%8===0&&(Ft>>3)%4===0&&Qt++,Ft++,gn+=B;for(;gn<h+$r;)(Ee?Zx:Ot?kx:ht?Nx:Mt?Dx:l==="t"?Rx:l==="u"?Px:w?e_:wx)(gn),gn+=B}function ae(h,m,d){if(!Xe||xe||!(m>0))return;m*=1.3;let b=Un(d),S=ln(h),T=f.createOscillator(),C=f.createOscillator(),z=f.createGain(),V=f.createGain();T.type="sine",T.frequency.value=S,C.type="sine",C.frequency.value=S*2,z.gain.value=.5,C.connect(z),z.connect(V),T.connect(V),V.gain.setValueAtTime(1e-4,b),V.gain.exponentialRampToValueAtTime(m,b+.005),V.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let $=f.createGain();$.gain.value=.4,V.connect(L),V.connect($),$.connect(K),T.start(b),C.start(b),T.stop(b+1.2),C.stop(b+1.2);let ie=f.createBufferSource(),oe=f.createBiquadFilter(),H=f.createGain();ie.buffer=Yr,oe.type="lowpass",oe.frequency.value=260,oe.Q.value=.7,H.gain.setValueAtTime(m*1.2,b),H.gain.exponentialRampToValueAtTime(1e-4,b+.22),ie.connect(oe),oe.connect(H),H.connect(L),ie.start(b),Mr(V,b,b+1.2),Mr(H,b,b+.3)}function Tt(h,m,d){if(!Xe||xe||!(m>0))return;m*=2.6;let b=Un(d),S=ln(h),T=f.createGain(),C=f.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(m,b+.01),T.gain.exponentialRampToValueAtTime(1e-4,b+.24),C.type="lowpass",C.frequency.value=1e3,C.Q.value=.5,C.connect(T),[[S,.6],[S*2,.3]].forEach(function(V){let $=f.createOscillator(),ie=f.createGain();$.type="sawtooth",$.frequency.value=V[0],ie.gain.value=V[1],$.connect(ie),ie.connect(C),$.start(b),$.stop(b+.3)});let z=f.createGain();z.gain.value=.6,T.connect(z),z.connect(L),T.connect(K),Mr(T,b,b+.3)}function ii(h,m){if(!Xe||xe||!(h>0))return;let d=Un(m),b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=Ei,S.type="bandpass",S.frequency.value=1500,S.Q.value=.6,T.gain.setValueAtTime(h,d),T.gain.exponentialRampToValueAtTime(1e-4,d+.045),b.connect(S),S.connect(T),T.connect(L),T.connect(K),b.start(d),Mr(T,d,d+.1)}function Ss(h,m,d){if(!Xe||xe)return;let b=Un(m),S=f.createBufferSource(),T=f.createBiquadFilter(),C=f.createGain();S.buffer=Kr,S.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(h,b+d),C.gain.exponentialRampToValueAtTime(1e-4,b+d+.08),S.connect(T),T.connect(C),C.connect(L),C.connect(K),S.start(b),S.stop(b+d+.2)}function Ar(h,m,d,b,S,T,C){(C||Fe)[h].forEach(function(z){ne(z[0],b,m+z[1]*d,z[2]*d*.95),T&&ne(z[0]-12,b*.55,m+z[1]*d,z[2]*d*.95,.06,4.2),S&&en(ln(z[0]+12)/sn,b*.5,Math.max(0,m+z[1]*d-f.currentTime),2.2,it)})}function yx(h,m,d,b,S,T){if(!tr){let oe=document.querySelector(".lw-weg");tr=Math.max(4e3,(oe?oe.offsetHeight:0)-innerHeight)}let C=sr<0?0:m-sr,z=Math.abs(C)*tr,V=C>0;sr=m,Li=m,Ce=b?5:m<G.ideen[0]?0:m<G.ring[0]?1:m<G.zuend?2:m<G.linie?3:4,m<G.loesungen-.02?Je=0:m>=G.linie&&(Je=8),m<G.ideen[0]?En=0:m>=G.ring[0]&&(En=1),Yn=Ce===4?x((m-G.linie)/(be-G.linie),0,1):0,dn=v(.84,.97,m),hi+=(T-hi)*(1-Math.exp(-h*4));let $=Math.min(1,hi*1.6);Xt+=($-Xt)*(1-Math.exp(-h*($>Xt?5:.7))),ss&&S<Ve&&(Xt=Math.max(Xt,.7));let ie=Ce===4&&!ss?v(.93,.985,Yn):0;(Math.abs(ie-wi)>.03||ie===0!=(wi===0))&&(wi=ie,qe||L.gain.setTargetAtTime(hr(),S,.08)),w&&Qx(h,S,T),l==="r"?Mx(z,V,S):ba(S)}function Mx(h,m,d){if(Ce===0||Ce===2)Re!==0&&d>fi&&at(0),Tn=0;else if(Ce===1){let S=Math.min(3,Math.floor(En*4));S!==Tn&&(Tn=S,at(S),m&&(ne($t[S]+12,.05,0,2.8,.25),ae($t[S],.12)))}let b=-1;if(Ce===4&&Yn<.93&&(b=Math.min(31,Math.floor(Yn/.93*32))),b!==Ie){if(b>=0&&m&&d-we>.05){we=d;let S=b>>3;S!==Le&&(Le=S,at([0,2,1,0][S]),ne([69,72,74,76][S],.06+.012*S,0,2.4,.12),ae(Qn[S],.22+.06*S)),Tt(Qn[S]+(b%2?12:0),(.05+.05*Yn)*(b%4===0?1.3:1)),b%4===2&&ae(Qn[S],.08+.12*Yn),b===26&&Ss(.05,0,1.2)}Ie=b}if(Ce!==4&&(Le=-1),(Ce===3||Ce===5)&&d>fi){Vn+=h;let S=Ce===3?115:95*(1+1.5*dn);if(Vn>=S&&(Vn=0,d-we>.07)){we=d;let T=Ri%16,C=1-.65*dn;Ce===5&&T===0&&Ri>0&&(cn=(cn+1)%4,at(cn),ae($t[cn],.2*C),dn<.3&&d-yr>1.7&&(yr=d,Ar(cn,d+.02,.36,.06,!1))),Tt($t[Re]+[0,12,7,12][T%4],Ce===3?.03+.03*hi:(.035+.045*hi)*C),Ri++}}else Vn=0}let Sa="aus",gp=0,vp=1;function bx(h){if(!Xe||xe)return;let m=Un(h),d=f.createBufferSource(),b=f.createBiquadFilter(),S=f.createGain();d.buffer=Ei,b.type="bandpass",b.frequency.value=2300,b.Q.value=2.5,S.gain.setValueAtTime(.42,m),S.gain.exponentialRampToValueAtTime(1e-4,m+.06),d.connect(b),b.connect(S),S.connect(L),d.start(m),[[820,.08,.05],[1730,.04,.035]].forEach(function(T){let C=f.createOscillator(),z=f.createGain();C.type="triangle",C.frequency.value=T[0],z.gain.setValueAtTime(T[1],m),z.gain.exponentialRampToValueAtTime(1e-4,m+T[2]),C.connect(z),z.connect(L),C.start(m),C.stop(m+.1)})}function Sx(h){let m=0;for(let d=gn-B;d>h+.012;d-=B)m++;for(let d=1;d<=m;d++)(Ft-d)%32===0&&Qt--;Ft=Math.max(0,Ft-m),gn-=m*B}function pg(h,m,d){if(Sa==="ruhe")return m===0&&Re!==0&&at(0,h),(m===0||m===4)&&ae(38,m?.035:.06,h),m===0&&d%2===0&&(ne(57,.02,h,B*11,.5),ne(62,.014,h,B*11,.5)),!0;if(Sa==="wirbel"){let b=gp;m===0&&Re!==3&&at(3,h),m===0||m===4||b>.5&&(m===3||m===6)?ae(36,(m===0?.18:.11)+.14*b,h):b>.7&&ae(36,.05+.5*(b-.7),h),b>.84&&ae(36,.04+.42*(b-.7),h+B/2),Tt(36+(m%2?12:0),.04+.05*b,h),b>.25&&(ii(.012+.035*b,h),ii(.008+.025*b,h+B/2));let S=Math.min(3,Math.floor(b*4));if(S!==Le||m===0&&h-Ne>B*3.5){let T=S!==Le;Le=S,Ne=h,ne([67,69,70,72][S],.055+.04*b,h,B*(T&&m?5:7.5),.1),S===3&&(ne(60,.045,h,B*7.5,.12),ne(55,.045,h,B*7.5,.12))}return!0}if(Sa==="stopp")return m===0&&ae(36,.035,h),!0;if(Sa==="finale"){let b=[2,3,0,1][d],S=$t[b],T=1.2,C=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&b!==Re&&at(b,h),C&&Math.abs(h-Hi)>.05&&ae(S,C*T,h),m===0&&ae(S-12,.16*T,h),Tt(S+(m%2?12:0),.075*T,h),m===0&&(Ar(b,h,B*2,.1,!0,!0),[S+12,S+19,S+24].forEach(function(z){ne(z,.04,h,B*7.6,.08,4)})),!0}return!1}function Ex(h,m){let d=Sa;if(h!==d){Sa=h,Le=-1;{let b=h==="aus"?1:.16;b!==vp&&(vp=b,Dr())}if(h==="finale"&&(d==="stopp"||d==="wirbel")){let b=B*2,S=m+2*b;ci(m),Rn(m),Ft=0,Qt=0,Pt=!1,gn=S,Xt=Math.max(Xt,.8),Ve=S+8*b,at(2,m),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(T){ne(T[0],T[1],m+.015,b*2.3,.045,T[2])}),ae(41,.42,m+.015),ae(29,.22,m+.015),bx(m+.015),ae(41,.15,m+b),Tt(41,.07,m+b),ae(36,.2,m+1.5*b),Tt(36,.08,m+1.5*b),ae(36,.25,m+1.75*b),Tt(48,.09,m+1.75*b)}else ci(m),(h!=="aus"||d!=="finale")&&Rn(m),Sx(m)}}function wx(h){let m=Ft%8,d=(Ft>>3)%4;if(m===0&&d===0&&Qt++,Sa!=="aus"&&Ce===5&&pg(h,m,d)){Ft++;return}let b=Ce===0||Ce===2||Ce===4&&Yn>.55,S=b?0:d,T=$t[S],C=Xt,z=1-.7*dn;if(m===0&&S!==Re&&at(S,h),Ce===0)m===0&&ae(38,.04,h);else if(Ce===1)m===0&&(ae(T,.07+.1*C,h),ne(T+12,.023+.016*En,h,B*7,.3)),C>.12&&Tt(T+(m%2?12:0),.02+.035*C,h);else if(Ce===2){let V=v(G.ring[0],G.zuend,Li);m%2===0&&ae(m%4?45:38,.06+.2*V,h),Tt(38+(m%2?12:0),.03+.05*V,h),m===0&&ne(57,.04+.03*V,h,B*7,.2)}else if(Ce===3)m===0?ae(T,.16+.1*C,h):m===4&&ae(T,.07+.06*C,h),Tt(T+(m%2?12:0),.03+.04*C,h),m===0&&Je>=[1,3,5,7][d]&&Ar(d,h,B*2,.05+.03*C+.004*Je,Je>=7);else if(Ce===4){let V=Yn;if(wi<.5){m===0||m===4||V>.5&&(m===3||m===6)?ae(T,(m===0?.2:.12)+.14*V,h):V>.72&&ae(38,.05+.5*(V-.72),h),V>.84&&ae(38,.04+.45*(V-.72),h+B/2),Tt(T+(m%2?12:0),.045+.05*V,h),V>.3&&(ii(.012+.035*V,h),ii(.008+.025*V,h+B/2));let $=Math.min(3,Math.floor(V*4));if($!==Le||m===0&&h-Ne>B*3.5){let ie=$!==Le;Le=$,Ne=h,ne([69,72,74,76][$],.06+.04*V,h,B*(ie&&m?5:7.5),.1),$===3&&(ne(64,.05,h,B*7.5,.12),ne(57,.05,h,B*7.5,.12))}}}else{let V=(.25+.75*C)*z,$=[.4,0,0,.16,.28,0,.2,0][m],ie=Qt===1&&Pt,oe=Math.abs(h-Hi)>.05;$&&oe&&(dn<.6||m===0)&&ae(T,$*V,h),ie&&m===0&&ae(T-12,.19*V,h),dn<.6&&oe&&Tt(T+(m%2?12:0),(.03+.05*C)*z,h),m===0&&(Qt%2===1&&dn<.5?Ar(d,h,B*2,(.05+.05*C)*z,!0,ie):ne(T+24,(.035+.02*C)*z,h,B*7.5,.25)),Qt%2===0&&(m===2||m===5)&&dn<.6&&en($e[4+Ft*3%6],.03*V,Math.max(0,h-f.currentTime),2)}Ce!==4&&(Le=-1),Ft++}let Ea=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Ml=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],Tx=[69,67,74,76],Ax=[[66,67,71,74],[69,72,74,76]],oh=[0,7,12,0,7,12,0,7],xp=[1.4,.8,.85,1.25,.8,.85,1.25,.8],lh=0;function _p(h){let m=Math.max(h,gn);for(;m-B>h+.01;)m-=B;if(m-Ke>B*.9){Ke=m;let d=$t[Re]||$t[0];ae(d>46?d-12:d,.14,m),Tt(d+12,.07,m)}}function os(h,m){let d=f.createBufferSource(),b=f.createBiquadFilter(),S=f.createGain();d.buffer=rr(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,S.gain.setValueAtTime(1e-4,h),S.gain.exponentialRampToValueAtTime(m,h+.03),S.gain.exponentialRampToValueAtTime(1e-4,h+1.25),d.connect(b),b.connect(S),S.connect(L),S.connect(K),d.start(h)}function Rx(h){let m=Ft%8,d=(Ft>>3)%4;m===0&&d===0&&Qt++,sn!==1&&Ce!==5&&m===0&&(sn=1,Re=-1);let b=Ce===0||Ce===2?0:Ce===4&&Yn>.55?1:d,S=$t[b],T=Xt,C=1-.7*dn;if(m===0&&b!==Re&&at(b,h),Ce===0)m===0&&ae(41,.04,h);else if(Ce===1)m===0&&(ae(S,.07+.1*T,h),ne(S+12,.023+.016*En,h,B*7,.3),ne(S+19,.011+.01*En,h,B*7,.4)),T>.12&&Tt(S+(m%2?12:0),.02+.035*T,h);else if(Ce===2){let z=v(G.ring[0],G.zuend,Li);m%2===0&&ae(m%4?36:41,.06+.2*z,h),Tt(41+(m%2?12:0),.03+.05*z,h),m===0&&ne(60,.04+.03*z,h,B*7,.2)}else if(Ce===3)m===0?ae(S,.16+.1*T,h):m===4&&ae(S,.07+.06*T,h),Tt(S+[0,12,7,12][m%4],.03+.04*T,h),m===0&&Je>=[1,3,5,7][d]&&Ar(d,h,B*2,.05+.03*T+.004*Je,Je>=7,!1,Ea);else if(Ce===4){let z=Yn;m===0||m===4||z>.5&&(m===3||m===6)?ae(S,(m===0?.2:.12)+.14*z,h):z>.72&&ae(36,.05+.5*(z-.72),h),z>.84&&ae(36,.04+.45*(z-.72),h+B/2),Tt(S+(m%2?12:0),.045+.05*z,h),z>.3&&(ii(.012+.035*z,h),ii(.008+.025*z,h+B/2));let V=Math.min(3,Math.floor(z*4));if(V!==Le||m===0&&h-Ne>B*3.5){let $=V!==Le;Le=V,Ne=h,ne([67,72,74,76][V],.06+.04*z,h,B*($&&m?5:7.5),.1),V===3&&(ne(72,.042,h,B*7.5,.12),ne(67,.042,h,B*7.5,.12),ne(60,.036,h,B*7.5,.12))}}else{let z=(.25+.75*T)*C,V=[.42,0,0,.14,.28,0,.2,.1][m],$=Qt===1&&Pt,ie=Qt%2===1;V&&(dn<.6||m===0)&&ae(S,V*z,h),$&&m===0&&ae(S-12,.19*z,h),dn<.6&&Tt(S+[0,12,7,12][m%4],(.03+.05*T)*C,h),m===0&&(dn<.5?(ne(S+12,(.026+.02*T)*C,h,B*7.5,.2,4.5),Ar(d,h,B*2,(.05+.05*T)*C,ie||$,!ie||$,ie?Ea:Ml)):ne(S+24,(.035+.02*T)*C,h,B*7.5,.25))}Ce!==4&&(Le=-1),Ft++}function Cx(h,m,d){let b=B*2;if(h==="ring")ne(48,.05,0,3.2,.3),ne(55,.04,0,3.2,.3),ae(48,.22);else if(h==="muendung")Je=Math.max(Je,Math.min(8,m+1)),_p(d);else if(h==="zuenden2")sn=1,ci(d),Je=0,Ce=3,Ft=0,gn=d+.03,ae(29,.28),Ar(0,d+.04,b,.08,!0,!1,Ea);else if(h==="bruch"){let S=d+2*b;sn=1,ci(d),Rn(d),Ce=5,Ft=0,Qt=0,Pt=!0,gn=S,Xt=Math.max(Xt,.8),Ve=S+8*b,Le=-1,wi=0,qe||L.gain.setTargetAtTime(hr(),d,.015),at(0,d),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ne(T[0],T[1],d+.015,b*2.3,.045,T[2])),ae(41,.3,d+.015),ae(41,.15,d+b),Tt(41,.07,d+b),ae(48,.2,d+1.5*b),Tt(48,.08,d+1.5*b),ae(48,.25,d+1.75*b),Tt(53,.09,d+1.75*b),Ss(.035,d+.9*b,1.05*b)}else if(h==="werk"){let S=d+2*b;ci(d),Rn(d),sn=m?Math.pow(2,2/12):1,Ft=0,Qt=0,Pt=!0,gn=S,Xt=Math.max(Xt,.7),Ve=S+8*b,at(0,d),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>ne(T[0],T[1],d+.012,b*2.2,.04,T[2])),ae(41,.4,d+.012),ae(29,.2,d+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>en(ln(T[0])/sn,T[1],.015,4.5)),os(d,.06),ae(36,.14,d+b),ae(36,.19,d+1.5*b),Tt(48,.07,d+1.5*b),ae(36,.25,d+1.75*b),Tt(48,.09,d+1.75*b),Ss(.03,d+.9*b,1.05*b)}}function Px(h){let m=Ft%8,d=(Ft>>3)%4;m===0&&d===0&&Qt++;let b=Ce===0||Ce===2||Ce===4&&Yn>.55,S=b?0:d,T=$t[S],C=Xt,z=1-.7*dn,V=m===0||m===3||m===6;if(m===0&&S!==Re&&at(S,h),Ce===0)m===0&&ae(38,.04,h);else if(Ce===1)m===0&&(ae(T,.07+.1*C,h),ne(T+12,.022+.015*En,h,B*7,.3),ne(T+19,.013+.012*En,h,B*7,.4)),C>.12&&ja(T,.018+.03*C,h,m);else if(Ce===2){let $=v(G.ring[0],G.zuend,Li);V&&ae(38,.06+.2*$,h),ja(38,.03+.045*$,h,m),m===0&&(ne(57,.04+.03*$,h,B*7,.2),ne(50,.03+.02*$,h,B*7,.2))}else if(Ce===3){if(m===0?ae(T,.16+.1*C,h):V&&ae(T,.06+.06*C,h),ja(T,.028+.038*C,h,m,Je>=5),m===0&&Je>=[1,3,5,7][d]){let $=Tx[d];ne($,.045+.03*C+.004*Je,h,B*7.5,.2,4),ne($-12,.03+.015*C,h,B*7.5,.25,4),Je>=7&&en(ln($+12)/sn,.03,Math.max(0,h-f.currentTime),2.6,it)}}else if(Ce===4){let $=Yn;V?ae(T,(m===0?.2:.11)+.14*$,h):$>.72&&ae(38,.05+.5*($-.72),h),$>.84&&ae(38,.04+.45*($-.72),h+B/2),ja(T,.04+.045*$,h,m,$>.4),$>.3&&(ii(.012+.035*$,h),ii(.008+.025*$,h+B/2));let ie=Math.min(3,Math.floor($*4));if(ie!==Le||m===0&&h-Ne>B*3.5){let oe=ie!==Le;Le=ie,Ne=h,ne([69,71,74,76][ie],.06+.04*$,h,B*(oe&&m?5:7.5),.1),ie===3&&(ne(69,.05,h,B*7.5,.12),ne(62,.05,h,B*7.5,.12))}}else{let $=(.25+.75*C)*z,ie=[.44,0,0,.24,0,0,.3,0][m],oe=Qt===1&&Pt,H=oe||lh>0;if(ie&&(dn<.6||m===0)&&ae(T,ie*$,h),m===0&&(oe||C>.5)&&ae(T-12,.17*$,h),dn<.6&&(ja(T,(.03+.045*C)*z,h,m,H||C>.35),C>.3&&m%2&&ii(.008+.02*C,h)),m===0){let Ue=Ax[(Qt+1)%2][d],xt=(.05+.045*C)*z;dn<.5?(ne(Ue,xt,h,B*7.6,.16,4),ne(Ue-12,xt*.6,h,B*7.6,.2,4.2),ne(T+12,xt*.5,h,B*7.6,.25,4.5),(H||Qt%2===0)&&en(ln(Ue+12)/sn,xt*.5,Math.max(0,h-f.currentTime),3,it)):ne(T+24,(.035+.02*C)*z,h,B*7.5,.25)}}Ce!==4&&(Le=-1),Ft++}function Ix(h,m,d){let b=B*2;if(h==="ring")ne(45,.05,0,3.2,.3),ne(52,.04,0,3.2,.3),ae(45,.22);else if(h==="muendung")Je=Math.max(Je,Math.min(8,m+1)),_p(d);else if(h==="zuenden2")ci(d),Je=0,Ce=3,Ft=0,gn=d+.03,lh=0,ae(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(S=>ne(S[0],S[1],d+.04,b*3.4,.08,4));else if(h==="bruch"){let S=d+2*b;ci(d),Rn(d),Ce=5,Ft=0,Qt=0,Pt=!0,lh=0,gn=S,Xt=Math.max(Xt,.8),Ve=S+8*b,Le=-1,wi=0,qe||L.gain.setTargetAtTime(hr(),d,.015),at(0,d),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>ne(T[0],T[1],d+.015,b*2.3,.045,T[2])),ae(38,.3,d+.015),Tt(50,.06,d+b),Tt(57,.075,d+1.5*b),Tt(62,.09,d+1.75*b),ii(.03,d+1.5*b),ii(.04,d+1.75*b),Ss(.035,d+.9*b,1.05*b)}else if(h==="werk"){let S=d+2*b;ci(d),Rn(d),Ft=0,Qt=0,Pt=!0,lh=m?1:0,gn=S,Xt=Math.max(Xt,.7),Ve=S+8*b,at(0,d),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>ne(T[0],T[1],d+.012,b*2.6,.03,T[2])),ae(38,.42,d+.012),ae(26,.24,d+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>en(ln(T[0])/sn,T[1],.015,5)),os(d,.055),ii(.025,d+1.5*b),ii(.035,d+1.75*b),Ss(.03,d+.8*b,1.15*b)}}let Ci=Mt?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;Ci&&!Ci.episch&&(Ci.episch=Ci.sanft);let yp=G.werk1[0]+.68*(G.werk1[1]-G.werk1[0]),Mp=G.werk2[0]+.68*(G.werk2[1]-G.werk2[0]),ti=0,fr=h=>h>46?h-12:h,Lx=h=>h.map(m=>[m[0]-12,m[1],m[2]]);function bp(){let h=Li;if(h<G.werk1[0]-.01?ti=0:h>G.werk2[1]+.012?ti=2:h>G.werk1[1]+.012?ti=h<G.werk2[0]-.01?1:Math.max(1,ti):ti=Math.min(1,ti),Ce<2)return{m:Ce,e:0};if(Ce<4)return{m:2,e:0};if(Ce===4)return{m:3,e:Yn,halt:Yn>.86};if(ti===0){let m=x((h-be)/(yp-be),0,1);return{m:4,e:.4+.6*m,halt:m>.9}}if(ti===1){let m=x((h-G.werk1[2])/(Mp-G.werk1[2]),0,1);return m>.08?{m:4,e:.4+.56*m,halt:m>.82}:{m:5,e:0}}return{m:5,e:0}}function Jr(h,m,d,b){if(it.length>60){let oe=f?f.currentTime:0;it=it.filter(H=>H.bis>oe)}if(!Xe||xe||!(m>0))return;m*=2.2;let S=Un(d),T=ln(h),C=Math.max(.3,b||1.2),z=f.createGain(),V=f.createBiquadFilter();z.gain.setValueAtTime(1e-4,S),z.gain.linearRampToValueAtTime(m,S+.014),z.gain.setTargetAtTime(m*.28,S+.014,.32),z.gain.setTargetAtTime(1e-4,S+C,.22),V.type="lowpass",V.Q.value=.3,V.frequency.value=Math.min(1900,T*3.6),V.connect(z),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(oe){let H=f.createOscillator(),Ue=f.createGain();H.type=oe[1],H.frequency.value=oe[0],Ue.gain.value=oe[2],H.connect(Ue),Ue.connect(V),H.start(S),H.stop(S+C+1.4)});let $=f.createGain();z.connect($),it.push({g:$,von:S,bis:S+C+1.4});let ie=f.createGain();ie.gain.value=.55,$.connect(ie),ie.connect(L),$.connect(K)}function ls(h,m,d,b,S,T,C){let z=B*2;h.forEach(function(V){let $=m+V[1]*z,ie=V[2]*z*.95;b===1?Jr(V[0],d,$,ie+.4):ne(V[0],d,$,ie,.07,C),S&&ne(V[0]-12,d*S,$,ie,.06,4.2),T&&en(ln(V[0]+12)/sn,d*T,Math.max(0,$-f.currentTime),2.2,it)})}function Dx(h){let m=Ft%8,d=(Ft>>3)%8,b=d%4;m===0&&d===0&&Qt++;let S=bp(),T=Xt,C=1-.7*dn,z=l==="v",V=Ce===5?Ci.hub:1;sn!==V&&m===0&&(sn=V,Re=-1);let $=S.m<2?0:S.halt?Ci.dom:(S.m===4||S.m===3&&S.e>.6?Ci.epischF:Ci.sanftF)[b],ie=$t[$],oe=fr(ie);if(m===0&&$!==Re&&at($,h),m===0){let H=S.m<2?1:S.m===2?.85:S.m===3?.9+.25*S.e:S.m===4?.6+.55*S.e:.42;Math.abs(H-Mn)>.04&&(Mn=H,Dr(S.m===5?.5:1.1))}if(S.m===0)m===0&&ae(oe,.04,h);else if(S.m===1)m===0&&(ae(oe,.06+.08*T,h),ne(ie+12,.02+.014*En,h,B*7,.3),ne(ie+19,.01+.01*En,h,B*7,.4));else if(S.m===2||S.m===5){let H=S.m===2&&Ce===3,Ue=S.m===5?.5*C:Ce===2?1.1:.74+.035*Je,xt=(.5+.5*T)*Ue;m===0&&(ne(ie+12,.022*xt,h,B*7.6,.3,3.6),H&&ae(oe,(.05+.07*T)*Ue,h),z?ls(Ci.sanft[d],h,(.044+.03*T)*Ue,0,0,H&&Je>=4?.4:0,3.2):ls(Ci.sanft[d],h,(.052+.03*T)*Ue,1,0,0)),z?(T>.1||H)&&Tt(ie+[0,7,12,7,12,7,12,7][m],(.012+.028*T)*Ue,h):(m%2===0&&Ci.tasten[$].forEach(tn=>Jr(tn,(.014+.012*T)*Ue*(m===0?1.2:.85),h,B*1.8)),H&&Je>=4&&T>.1&&Tt(ie+(m%2?12:0),(.008+.02*T)*Ue,h))}else if(S.m===3){let H=S.e,Ue=(.5+.5*T)*(1.15+.5*H),xt=1-v(.15,.55,H);m===0||m===4||H>.6&&(m===3||m===6)?ae(oe,((m===0?.1:.06)+.16*H)*Ue,h):S.halt&&ae(oe,(.05+.5*(H-.72))*Ue,h),H>.93&&ae(oe,(.04+.45*(H-.72))*Ue,h+B/2),Tt(ie+(m%2?12:0),(.028+.06*H)*Ue,h),H>.5&&(ii((.008+.03*H)*Ue,h),H>.8&&ii((.006+.02*H)*Ue,h+B/2)),!z&&m%2===0&&!S.halt&&Ci.tasten[$].forEach(tn=>Jr(tn,.02*Ue*(m===0?1.2:.85),h,B*1.8)),m===0&&(ne(ie+12,(.03+.03*H)*Ue,h,B*7.6,.25,4),S.halt?Ci.halt.forEach((tn,Cn)=>ne(tn,(.045+.04*H)*Ue*(Cn===2?1:.8),h,B*7.6,.1)):z?(xt>.05&&ls(Ci.sanft[d],h,(.04+.025*T)*xt,0,0,0,3.2),H>.6?ls(Ci.episch[b],h,(.03+.05*H)*Ue,0,.5,0):H>.3?ls(Lx(Ci.episch[b%2]),h,(.036+.04*H)*Ue,0,0,0,4):b%2===0&&ls([[50,0,1],[55,1,3]],h,(.034+.03*H)*Ue,0,0,0,4)):(ls(Ci.sanft[d],h,.056*Ue,1,0,0),H>.45?ls(Ci.sanft[d],h,(.02+.05*H)*Ue,0,H>.7?.5:0,0):H>.12&&ls([[Ci.sanft[d][0][0]-12,0,2]],h,(.03+.03*H)*Ue,0,0,0,4)))}else{let H=S.e,Ue=Qt===1&&Pt,xt=(.3+.7*T)*(.6+H),tn=[1,0,0,H>.45?.45:0,.6,0,H>.45?.5:0,H>.7?.3:0][m];S.halt?(ae(oe,(m===0?.2:.06+.3*(H-.5))*xt,h),H>.93&&ae(oe,(.05+.3*(H-.5))*xt,h+B/2)):tn&&ae(oe,.34*tn*xt,h),m===0&&(Ue||H>.7)&&oe-12>=28&&ae(oe-12,.16*xt,h),Tt(ie+(m%2?12:0),(.03+.05*H)*xt,h),H>.55&&Tt(ie+12+[0,7,12,7][m%4],(.018+.03*H)*xt,h),H>.8&&Tt(ie+(m%2?0:12),(.02+.03*H)*xt,h+B/2),H>.6&&(m%2&&ii((.01+.03*H)*xt,h),H>.85&&ii((.008+.02*H)*xt,h+B/2)),!z&&m%2===0&&Ci.tasten[$].forEach(Cn=>Jr(Cn,.02*xt,h,B*1.8)),m===0&&(ne(ie+12,(.026+.02*H)*xt,h,B*7.6,.2,4.5),S.halt?Ci.halt.forEach((Cn,dr)=>{ne(Cn,(.045+.035*H)*xt,h,B*7.6,.1),dr===2&&ne(Cn+12,(.03+.03*H)*xt,h,B*7.6,.1)}):ls(Ci.episch[d],h,(.05+.05*H)*xt,0,Ue||H>.5?.55:0,Ue||H>.66?.5:0))}Ft++}function Ux(h,m,d){let b=B*2,S=Ci.klang,T=fr($t[0]);h==="ring"?(ci(d),Rn(d),Ft=0,Qt=0,gn=d+.03,at(0,d),Ci.tasten&&S.slice(0,6).forEach((C,z)=>Jr(C,.034,d+.03+z*.09,3)),S.slice(0,6).forEach((C,z)=>ne(C,(.06-.004*z)*(Ci.tasten?.6:1),d+.02+z*.06,b*4.5,.35,3.8)),ae(T,.28,d+.02)):h==="muendung"?(Je=Math.max(Je,Math.min(8,m+1)),_p(d)):h==="zuenden2"?(sn=1,ci(d),Rn(d),Je=0,Ce=3,Ft=0,Qt=0,gn=d+.03,at(0,d),ae(T,.24,d+.02),ne(S[0],.042,d+.02,b*4,.12,4),ne(S[1],.03,d+.02,b*4,.12,4)):h==="bruch"?(ci(d),Rn(d),sn=Ci.hub,Ce=5,ti=0,Ft=0,Qt=0,Pt=!0,gn=d+.02,Xt=Math.max(Xt,.8),Ve=d+8*b,Le=-1,wi=0,qe||L.gain.setTargetAtTime(hr(),d,.015),at(0,d),[[S[0],.034,5.5],[S[1],.024,5],[S[2],.032,5],[S[3],.026,4.5],[S[4],.024,4]].forEach(C=>ne(C[0],C[1],d+.015,b*3.2,.045,C[2])),T-12>=28&&ae(T-12,.2,d+.015),os(d,.04)):h==="werk"&&(ci(d),Rn(d),ti=m+1,Ft=0,Qt=0,Pt=!1,gn=d+4*b,Ve=0,Mn=.42,Dr(.45),at(0,d),S.forEach((C,z)=>ne(C,[.042,.03,.042,.034,.034,.04,.034,.03,.034][z],d+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][z])),ae(T,.46,d+.012),T-12>=28&&ae(T-12,.26,d+.012),Ci.glocken.forEach((C,z)=>en(ln(C)/sn,[.09,.075,.065,.05][z],.015,5)),os(d,.065))}let di=!ht&&!Ot?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Ea.concat(Ml)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},Sp=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],Qa=-99;function Ep(h,m,d,b,S){let T=di.tasten[h],C=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][m],z=d*(m===0?1.25:m===4?1.1:.8);Jr(C,z,b,B*2.4),S>0&&Jr(C+12,z*S*.7,b,B*2)}function mg(h,m,d,b,S){let T=Sp[m%4][d];if(T<0||!(b>0))return;let C=di.tasten[h],z=[C[0]+24,C[1]+24,C[2]+24,C[0]+36,C[1]+36][T];en(ln(z)/sn,b,Math.max(0,S-f.currentTime),2.6,it),Jr(z-12,b*(d%4===0?.55:.4),S,B*3)}function Fx(h,m){let d=Math.max(m,gn);for(;d-B>m+.01;)d-=B;if(d<Ke+B*.9&&(d=Ke+B),d>m+B*6)return;Ke=d;let b=di.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,d-f.currentTime);Jr(b,.09,d,1.7),Jr(b-12,.04,d,1.5),en(ln(b+12)/sn,.075,S,3.2),en(ln(b+19)/sn,.028,S+B,2.4),h>=7&&en(ln(b+24)/sn,.03,S+2*B,3.2),ae(fr($t[Re]||$t[0]),.06,d)}function Nx(h){let m=Ft%8,d=(Ft>>3)%8,b=d%4;m===0&&d===0&&Qt++;let S=bp(),T=Xt,C=1-.7*dn,z=Ce===5?di.hub:1;sn!==z&&m===0&&(sn=z,Re=-1);let V=S.m===3&&S.e>.55,$=S.m<2?0:S.halt||V?di.dom:di.folge[b],ie=$t[$],oe=fr(ie);if(m===0&&$!==Re&&at($,h),m===0){let H=S.m<2?.5:S.m===2?.3:S.m===3?.3+.25*S.e:S.m===4?.32+.28*S.e:.1;Math.abs(H-Mn)>.03&&(Mn=H,Dr(S.m===5?.5:1.1))}if(S.m===0)m===0&&ae(oe,.04,h);else if(S.m===1)m===0&&(ae(oe,.05+.07*T,h),ne(ie+12,.018+.012*En,h,B*7,.3,3.4)),m%2===0&&En>.3&&Jr(di.tasten[0][(m>>1)%3],.01+.014*En,h,B*2.4);else if(S.m===2){let H=Ce===3,Ue=H?.82+.04*Je:.9,xt=(.6+.4*T)*Ue;Ep($,m,(.02+.012*T)*Ue,h,0),m===0&&(ne(ie+12,.02*xt,h,B*7.6,.3,3.4),H&&ae(oe,(.05+.06*T)*Ue,h),ls(di.mel[d],h,(.056+.028*T)*Ue,di.wie,di.wie?H&&Je>=4?.35:0:H&&Je>=6?.4:0,di.wie||H&&Je>=3?.4:.22,3.2)),H&&Je>=2&&Tt(ie+(m%2?12:0),(.006+.004*Je+.016*T)*Ue,h),H&&Je>=5&&m===4&&ae(oe,.045*Ue,h)}else if(S.m===3){let H=S.e,Ue=(.55+.45*T)*(1.15+.75*H)*(di.wie?1.35:1);if(m===0||m===4||H>.5&&(m===3||m===6)?ae(oe,((m===0?.12:.07)+.16*H)*Ue,h):H>.72&&ae(oe,(.04+.5*(H-.72))*Ue,h),H>.86&&ae(oe,(.04+.45*(H-.72))*Ue,h+B/2),Tt(ie+(m%2?12:0),(.03+.06*H)*Ue,h),H>.4&&Tt(ie+12+[0,7,12,7][m%4],(.012+.035*H)*Ue,h),H>.82&&Tt(ie+(m%2?0:12),(.02+.03*H)*Ue,h+B/2),H>.3&&(ii((.01+.03*H)*Ue,h),H>.6&&ii((.006+.022*H)*Ue,h+B/2)),Ep($,m,(.022+.014*H)*Ue,h,H>.3?H:0),!V)m===0&&(ne(ie+12,(.03+.03*H)*Ue,h,B*7.6,.25,3.8),ls(di.mel[d],h,(.06+.04*H)*Ue,di.wie,di.wie?0:.3+.5*H,.4,3.4),di.wie&&H>.15&&ls(di.mel[d],h,(.02+.07*H)*Ue,0,H>.35?.5:0,0,3.4));else{let xt=Math.min(3,Math.floor((H-.55)/.45*4));if(xt!==Le||m===0&&h-Ne>B*3.5){let tn=xt!==Le,Cn=B*(tn&&m?5:7.5),dr=di.steig[xt];Le=xt,Ne=h,ne(dr,(.065+.045*H)*Ue,h,Cn,.1),ne(dr-12,(.04+.03*H)*Ue,h,Cn,.1,4.2),tn&&en(ln(dr+12)/sn,.04,Math.max(0,h-f.currentTime),2.4,it),xt>=2&&ne(di.halt[0]-12,.04*Ue,h,Cn,.12,4),xt===3&&di.halt.forEach(o_=>ne(o_,.044*Ue,h,Cn,.12))}}}else if(S.m===4){let H=S.e,Ue=Qt===1&&Pt,xt=(.3+.7*T)*(.75+1.25*H),tn=[1,0,0,H>.45?.45:0,.6,0,H>.45?.5:0,H>.7?.3:0][m];S.halt?(ae(oe,(m===0?.2:.06+.3*(H-.5))*xt,h),H>.93&&ae(oe,(.05+.3*(H-.5))*xt,h+B/2)):tn&&ae(oe,.34*tn*xt,h),m===0&&(Ue||H>.7)&&oe-12>=28&&ae(oe-12,.16*xt,h),Tt(ie+(m%2?12:0),(.03+.05*H)*xt,h),H>.55&&Tt(ie+12+[0,7,12,7][m%4],(.018+.03*H)*xt,h),H>.8&&Tt(ie+(m%2?0:12),(.02+.03*H)*xt,h+B/2),H>.6&&(m%2&&ii((.01+.03*H)*xt,h),H>.85&&ii((.008+.02*H)*xt,h+B/2)),S.halt||Ep($,m,.026*xt,h,.7),m===0&&(ne(ie+12,(.02+.014*H)*xt,h,B*7.6,.2,3.6),S.halt?di.halt.forEach((Cn,dr)=>{ne(Cn,(.045+.035*H)*xt,h,B*7.6,.1),dr===2&&ne(Cn+12,(.03+.03*H)*xt,h,B*7.6,.1)}):ls(di.mel[d],h,(.052+.05*H)*xt,0,Ue||H>.5?.55:.25,Ue||H>.66?.5:.28))}else{let H=v(0,8*B,h-Qa),Ue=(.62+.38*T)*C*(.4+.6*H);mg($,d,m,.085*Ue,h),m===0&&(ne(ie+12,.019*Ue,h,B*7.6,.4,3.2),Jr(di.tasten[$][0],.032*Ue,h,B*6),Jr(di.tasten[$][2],.022*Ue,h,B*6))}V||(Le=-1),Ft++}function Bx(h,m,d){let b=B*2,S=di.klang,T=fr($t[0]);h==="ring"?(ci(d),Rn(d),Ft=0,Qt=0,gn=d+2*b,at(0,d),S.slice(1,8).forEach((C,z)=>Jr(C,(di.wie?.05:.04)+.003*z,d+.03+z*.085,3.2)),en(ln(S[8])/sn,.055,.03+7*.085,3.4),S.slice(0,5).forEach((C,z)=>ne(C,.034-.003*z,d+.02+z*.06,b*4,.35,3.6)),ae(T,.26,d+.02)):h==="muendung"?(Je=Math.max(Je,Math.min(8,m+1)),Fx(m,d)):h==="zuenden2"?(sn=1,ci(d),Rn(d),Je=0,Ce=3,Ft=0,Qt=0,gn=d+.03,at(0,d),ae(T,.22,d+.02),ne(S[0],.036,d+.02,b*4,.12,3.8),ne(S[1],.026,d+.02,b*4,.12,3.8)):h==="bruch"?(ci(d),Rn(d),sn=di.hub,Ce=5,ti=0,Ft=0,Qt=0,Pt=!0,gn=d+.02,Xt=Math.max(Xt,.8),Ve=d+8*b,Le=-1,wi=0,qe||L.gain.setTargetAtTime(hr(),d,.015),at(0,d),[[S[0],.034,5],[S[1],.024,4.6],[S[2],.032,4.6],[S[3],.026,4.2],[S[4],.024,4]].forEach(C=>ne(C[0],C[1],d+.015,b*3.2,.045,C[2])),T-12>=28&&ae(T-12,.2,d+.015),os(d,.04)):h==="werk"&&(ci(d),Rn(d),ti=m+1,Ft=0,Qt=0,Pt=!1,gn=d+2*b,Ve=0,Qa=d,Mn=.1,Dr(.45),at(0,d),S.forEach((C,z)=>ne(C,[.04,.028,.04,.034,.034,.04,.034,.03,.034][z],d+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][z])),ae(T,.46,d+.012),T-12>=28&&ae(T-12,.26,d+.012),di.glocken.forEach((C,z)=>en(ln(C)/sn,[.09,.075,.065,.05][z],.015,5)),os(d,.065))}let gg=Math.pow(2,2/12);function zx(h,m){let d=Math.max(m,gn);for(;d-B>m+.01;)d-=B;if(d<Ke+B*.9&&(d=Ke+B),d>m+B*6)return;Ke=d;let b=di.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,d-f.currentTime);ne(b,.062,d,.9,.025,5),ne(b-12,.03,d,.8,.03,4.4),en(ln(b+12)/sn,.07,S,2.8),h>=7&&en(ln(b+19)/sn,.03,S+B,2.6),ae(fr($t[Re]||$t[0]),.09,d)}function kx(h){let m=Ft%8,d=(Ft>>3)%8,b=d%4;m===0&&d===0&&Qt++;let S=bp(),T=Xt,C=1-.7*dn,z=Ce===5&&ti>=2?gg:1;sn!==z&&m===0&&(sn=z,Re=-1);let V=Ce===4&&Yn>.55,$=Ce===5&&S.m===4&&S.halt,ie=Ce===0||Ce===2?0:V||$?1:b,oe=$t[ie];if(m===0&&ie!==Re&&at(ie,h),m===0){let H=Ce<4?.45:Ce===4?.4+.22*Yn:S.m===4?.34+(Rt?.32:.22)*S.e:.12;Math.abs(H-Mn)>.03&&(Mn=H,Dr(S.m===5?.5:1.1))}if(Ce===0)m===0&&ae(41,.04,h);else if(Ce===1)m===0&&(ae(oe,.07+.1*T,h),ne(oe+12,.023+.016*En,h,B*7,.3),ne(oe+19,.011+.01*En,h,B*7,.4)),T>.12&&Tt(oe+(m%2?12:0),.02+.035*T,h);else if(Ce===2){let H=v(G.ring[0],G.zuend,Li);m%2===0&&ae(m%4?36:41,.06+.2*H,h),Tt(41+(m%2?12:0),.03+.05*H,h),m===0&&ne(60,.04+.03*H,h,B*7,.2)}else if(Ce===3){let H=.86+.035*Je;m===0?ae(oe,(.14+.1*T)*H,h):m===4&&ae(oe,(.06+.06*T)*H,h),Tt(oe+[0,12,7,12][m%4],(.028+.04*T)*H,h),m===0&&(ne(oe+12,.02*H,h,B*7.5,.25,3.6),Ar(b,h,B*2,(.056+.03*T)*H,d===0||Je>=3,Rt&&Je>=6,Ea))}else if(Ce===4){let H=Yn,Ue=Rt?1.08+.32*H:1;m===0||m===4||H>.5&&(m===3||m===6)?ae(oe,((m===0?.2:.12)+.14*H)*Ue,h):H>.72&&ae(36,(.05+.5*(H-.72))*Ue,h),H>.84&&ae(36,(.04+.45*(H-.72))*Ue,h+B/2),Tt(oe+(m%2?12:0),(.045+.05*H)*Ue,h),H>.3&&(ii(.012+.035*H,h),ii(.008+.025*H,h+B/2)),Rt&&H>.4&&Tt(oe+12+[0,7,12,7][m%4],(.018+.04*H)*Ue,h+B/2);let xt=Math.min(3,Math.floor(H*4));if(xt!==Le||m===0&&h-Ne>B*3.5){let tn=xt!==Le,Cn=B*(tn&&m?5:7.5),dr=[67,72,74,76][xt];Le=xt,Ne=h,ne(dr,(.06+.04*H)*Ue,h,Cn,.1),Rt&&(ne(dr-12,(.04+.03*H)*Ue,h,Cn,.1,4.4),xt>=1&&ne(48,.04*Ue,h,Cn,.12,4.6),tn&&ae(36,.3*Ue,h)),xt===3&&(ne(72,.042*Ue,h,Cn,.12),ne(67,.042*Ue,h,Cn,.12),ne(60,.036*Ue,h,Cn,.12),Rt&&ne(79,.03*Ue,h,Cn,.12))}}else if(S.m===4){let H=S.e,Ue=Qt===1&&Pt&&d<4,xt=d<4,tn=(.3+.7*T)*C*(Rt?.82+.78*H:.72+.62*H),Cn=[.42,0,0,H>.5?.22:.14,.28,0,.2,H>.7?.24:.1][m];$?(ae(36,(m===0?.22:.06+.34*(H-.5))*tn,h),(H>.93||Rt)&&ae(36,(.04+.3*(H-.5))*tn,h+B/2)):Cn&&ae(oe,Cn*1.1*tn,h),m===0&&!$&&(Ue||H>.7||Rt)&&ae(oe-12,.17*tn,h),Tt(oe+[0,12,7,12][m%4],(.03+.05*H)*tn,h),H>(Rt?.5:.62)&&Tt(oe+12+[0,7,12,7][m%4],(.016+.03*H)*tn,h+B/2),H>.6&&(m%2&&ii((.01+.03*H)*tn,h),H>.85&&ii((.008+.02*H)*tn,h+B/2)),m===0&&(ne(oe+12,(.026+.02*H)*tn,h,B*7.5,.2,4.5),Rt&&ne(oe+19,(.014+.014*H)*tn,h,B*7.5,.25,4.2),$?([60,64,67].forEach(dr=>ne(dr,(.045+.035*H)*tn,h,B*7.5,.1)),ne(76,(.03+.03*H)*tn,h,B*7.5,.1),Rt&&ne(79,(.024+.02*H)*tn,h,B*7.5,.1)):Ar(b,h,B*2,(.05+.042*H)*tn,xt||Ue,!xt||Ue||Rt&&H>.5,xt?Ea:Ml))}else{let H=v(0,8*B,h-Qa),Ue=(.62+.38*T)*C*(.4+.6*H);mg(ie,d,m,(Rt?.078:.068)*Ue,h),m===0&&(ne(oe+12,.021*Ue,h,B*7.6,.4,3.2),ne(oe+24,.011*Ue,h,B*7.6,.5,3.2))}Ce!==4&&(Le=-1),Ft++}function Ox(h,m,d){let b=B*2;if(h==="ring")di.klang.slice(0,6).forEach((S,T)=>Jr(S,.034,d+.03+T*.09,3)),di.klang.slice(0,6).forEach((S,T)=>ne(S,(.05-.004*T)*.7,d+.02+T*.06,b*4,.35,3.8)),ae(41,.26,d+.02);else if(h==="muendung")Je=Math.max(Je,Math.min(8,m+1)),zx(m,d);else if(h==="zuenden2")sn=1,ci(d),Rn(d),Je=0,Ce=3,Ft=0,Qt=0,gn=d+.03,Xt=Math.max(Xt,.7),Ve=d+4*b,ae(29,.28,d+.02);else if(h==="bruch"){let S=d+(Rt?4:2)*b;if(sn=1,ci(d),Rn(d),Ce=5,ti=0,Ft=0,Qt=0,Pt=!0,gn=S,Xt=Math.max(Xt,Rt?.85:.8),Ve=S+8*b,Le=-1,wi=0,qe||L.gain.setTargetAtTime(hr(),d,.015),at(0,d),!Rt)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ne(T[0],T[1],d+.015,b*2.3,.045,T[2])),ae(41,.3,d+.015),ae(41,.15,d+b),Tt(41,.07,d+b),ae(48,.2,d+1.5*b),Tt(48,.08,d+1.5*b),ae(48,.25,d+1.75*b),Tt(53,.09,d+1.75*b),Ss(.035,d+.9*b,1.05*b);else{Mn=.66,Dr(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(C=>ne(C[0],C[1],d+.015,b*1.8,.045,C[2])),ae(41,.34,d+.015),ae(29,.22,d+.015),os(d,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(C){let z=d+C[1]*b;ne(C[0],C[3],z,C[2]*b*.95,.04,4.6),ne(C[0]-12,C[3]*.6,z,C[2]*b*.95,.05,4.6),ae(C[0]===60?36:41,.2+.06*C[1],z),Tt(C[0]-24,.07,z)}),ne(53,.04,d+2*b,b*.95,.05,5),ne(41,.04,d+2*b,b*.95,.05,5.5);let T=d+3*b;at(1,T),ne(72,.09,T,b*.98,.04,4.4),ne(60,.05,T,b*.98,.05,4.6),[36,48,55,64].forEach(C=>ne(C,.04,T,b*.98,.05,5));for(let C=0;C<4;C++)ae(36,.14+.07*C,T+C*B/2),Tt(36+(C%2?12:0),.06+.012*C,T+C*B/2);Ss(.04,T+.05,b*.9)}}else h==="werk"&&(ci(d),Rn(d),ti=m+1,sn=m?gg:1,Ft=0,Qt=0,Pt=!1,gn=d+2*b,Ve=0,Qa=d,Mn=.12,Dr(.45),at(0,d),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(S=>ne(S[0],S[1]*(Rt?1.12:1),d+.012,b*2.6,.04,S[2])),ae(41,.42,d+.012),ae(29,.22,d+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(S=>en(ln(S[0])/sn,S[1],.015,4.5)),os(d,.06))}let br=Ee?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:Ea.concat(Ml)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][fn-1]:null;function Lr(h,m,d){let b=br.pc[h],S=[];for(let T=m;T<=d;T++)b.indexOf((T%12+12)%12)>=0&&S.push(T);return S}function vg(h,m,d,b){let S=br.pc[h];return Lr(h,m,d).filter(T=>T>=50||(T%12+12)%12===S[0]||(T%12+12)%12===S[2]).slice(0,b)}function cs(h,m,d,b,S){if(it.length>80){let tn=f?f.currentTime:0;it=it.filter(Cn=>Cn.bis>tn)}if(!Xe||xe||!(m>0))return;m*=1.5;let T=Un(d),C=ln(h),z=S||.25,V=Math.max(.4,b||2),$=f.createGain();$.gain.setValueAtTime(1e-4,T),$.gain.linearRampToValueAtTime(m,T+z),$.gain.setTargetAtTime(1e-4,T+V,.4);let ie=f.createBiquadFilter();ie.type="lowpass",ie.frequency.value=Math.min(2800,C*5),ie.Q.value=.3;let oe=f.createBiquadFilter();oe.type="peaking",oe.frequency.value=780,oe.Q.value=1.4,oe.gain.value=7;let H=f.createBiquadFilter();H.type="peaking",H.frequency.value=1180,H.Q.value=1.8,H.gain.value=5,ie.connect(oe),oe.connect(H),H.connect($),(c?[-7,7]:[-10,0,10]).forEach(function(tn){let Cn=f.createOscillator(),dr=f.createGain();Cn.type="sawtooth",Cn.frequency.value=C,Cn.detune.value=tn,dr.gain.value=c?.5:.36,Cn.connect(dr),dr.connect(ie),Cn.start(T),Cn.stop(T+V+1.8)});let Ue=f.createGain();$.connect(Ue),it.push({g:Ue,von:T,bis:T+V+1.8});let xt=f.createGain();xt.gain.value=.45,Ue.connect(xt),xt.connect(L),Ue.connect(K)}function Sr(h,m){if(!Xe||xe||!(h>0))return;h*=1.5;let d=Un(m),b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.value=ln(br?br.tr:29),S.gain.setValueAtTime(1e-4,d),S.gain.exponentialRampToValueAtTime(h,d+.006),S.gain.exponentialRampToValueAtTime(1e-4,d+.95);let T=f.createGain();T.gain.value=.3,b.connect(S),S.connect(L),S.connect(T),T.connect(K),b.start(d),b.stop(d+1);let C=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createGain();C.buffer=Yr,z.type="lowpass",z.frequency.value=520,z.Q.value=.6,V.gain.setValueAtTime(h*.9,d),V.gain.exponentialRampToValueAtTime(1e-4,d+.28),C.connect(z),z.connect(V),V.connect(L),V.connect(T),C.start(d),Mr(S,d,d+1),Mr(V,d,d+.3)}function Qr(h,m,d,b){if(!Xe||xe||!(h>0))return;let S=Un(m),T=d||2.6,C=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createBiquadFilter(),$=f.createGain();C.buffer=Kr,C.loop=!0,z.type="highpass",z.frequency.value=3e3,V.type="lowpass",V.frequency.value=8e3,$.gain.setValueAtTime(1e-4,S),b?($.gain.exponentialRampToValueAtTime(h,S+b),$.gain.exponentialRampToValueAtTime(1e-4,S+b+.08)):($.gain.exponentialRampToValueAtTime(h,S+.012),$.gain.exponentialRampToValueAtTime(1e-4,S+T)),C.connect(z),z.connect(V),V.connect($),$.connect(L),$.connect(K),C.start(S),C.stop(S+(b?b+.2:T+.1)),Mr($,S,S+(b||T))}function wa(h,m,d,b){if(!Xe||xe||!(m>0))return;m*=2;let S=Un(d),T=ln(h),C=f.createGain(),z=f.createBiquadFilter();C.gain.setValueAtTime(1e-4,S),C.gain.exponentialRampToValueAtTime(m,S+.006),C.gain.exponentialRampToValueAtTime(m*.25,S+.11),C.gain.exponentialRampToValueAtTime(1e-4,S+B*.9),z.type="lowpass",z.Q.value=2,z.frequency.value=Math.min(3e3,500+2400*(b||.3)),z.connect(C),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(ie){let oe=f.createOscillator(),H=f.createGain();oe.type=ie[0],oe.frequency.value=T,oe.detune.value=ie[1],H.gain.value=ie[2],oe.connect(H),H.connect(z),oe.start(S),oe.stop(S+B+.1)});let V=f.createGain();V.gain.value=.5,C.connect(V),V.connect(L);let $=f.createGain();$.gain.value=.5,C.connect($),$.connect(K),Mr(C,S,S+B)}function xg(h,m,d){let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=Kr,b.loop=!0,S.type="bandpass",S.frequency.value=1500,S.Q.value=.5,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(d,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.06),b.connect(S),S.connect(T),T.connect(L),T.connect(K),b.start(h),b.stop(m+.15)}function Hx(h,m){let d=gn;for(;d-B>m+.14;)d-=B;for(;d<m+.14;)d+=B;if(d<Ke+2*B&&(d=Ke+2*B),d>m+6*B)return;Ke=d;let b=Math.max(0,Ft+Math.round((d-gn)/B)),S=Ce===3?(b>>3)%4:Re>=0&&Re<4?Re:0,T=Lr(S,55,86),C=T[Math.min(T.length-1,h)],z=$t[S],V=br.stil;xg(m,d,.028+.004*h),ae(fr(z),.1+.01*h,d),V!=="weite"&&Sr(.08+.012*h,d),cs(C,.05+.004*h,d,B*6,.03),cs(C-12,.024,d,B*6,.05),ne(C,.03+.003*h,d,B*3,.05,3),V==="trailer"&&ne(fr(z)+12,.05,d,B*2.5,.03,3.4),V==="puls"&&(wa(C,.05,d,.6),wa(C-12,.035,d+B,.4)),os(d,.012+.002*h)}function ja(h,m,d,b,S,T){let C=br.stil;if(C==="trailer")Tt(b+12+oh[m],S*xp[m],h),T&&Tt(b+12+oh[m],S*.5,h+B/2);else if(C==="puls"){let z=Lr(d,57,76),V=.25+Math.min(.45,S*8);wa(z[[0,1,2,1,3,2,1,2][m]%z.length],S*(m%4===0?1.25:1),h,V),T&&wa(z[[2,3,1,3,4,3,2,0][m]%z.length],S*.7,h+B/2,V)}else C==="weite"?(Tt(b+[12,19,24,19][m%4],S*.9,h),T&&m%2===0&&Tt(b+24,S*.4,h+B/2)):(Tt(b+[0,12,7,12][m%4],S,h),T&&Tt(b+12+[0,7,12,7][m%4],S*.55,h+B/2))}function _g(h,m,d,b,S){let T=B*2;br.mel[h%8].forEach(function(C){let z=m+C[1]*T,V=C[2]*T*.95,$=C[0]+br.okt;ne($,d,z,V,.06,br.hf),b&&ne($-12,d*b,z,V,.06,4.2),S&&ne($+12,d*S,z,V,.08,3),br.stil==="puls"&&S&&wa(C[0],d*.5,z,.5)})}function Vx(h,m,d,b,S,T){let C=.8+.03*Je,z=fr(S);if(m===0?ae(z,(.12+.08*T)*C,h):m===4&&Je>=2&&ae(z,(.05+.05*T)*C,h),Je>=4&&m===0&&Sr(.08*C,h),Je>=6&&m===4&&Sr(.05*C,h),ja(h,m,b,S,(.012+.0035*Je+.014*T)*C,Je>=5),Je>=6&&m%2&&ii(.008+.002*Je,h),m===0){let V=Lr(b,55,86),$=Math.min(Je,c?3:6);for(let ie=Math.max(0,Je-$);ie<Je;ie++)cs(V[Math.min(V.length-1,ie)],.012+.0015*Je,h,B*7.6,.2);ne(S+12,.018*C,h,B*7.5,.25,3.4),_g(d,h,(.042+.022*T)*C,Je>=7?.4:0,0)}}function Gx(h,m,d){let b=br.dom,S=$t[b],T=fr(S),C=1+.7*d,z=br.stil;if((m%2===0||d>.35)&&ae(T,((m===0?.16:m%2?.05:.09)+.14*d)*C,h),d>.62&&ae(T,(.03+.3*(d-.62))*C,h+B/2),d>.86&&(ae(T,(.03+.3*(d-.62))*C,h+B/4),ae(T,(.03+.3*(d-.62))*C,h+3*B/4)),(m===0||d>.3&&m===4||d>.7&&m%2===0)&&Sr((.1+.14*d)*C,h),Tt(S+(m%2?12:0),(.03+.05*d)*C,h),d>.3&&Tt(S+12+[0,7,12,7][m%4],(.014+.035*d)*C,h+B/2),z==="puls"){let $=Lr(b,57,76);wa($[m%$.length],(.02+.04*d)*C,h,.3+.6*d),d>.4&&wa($[(m+2)%$.length],(.015+.03*d)*C,h+B/2,.3+.6*d)}d>.25&&(ii((.008+.03*d)*C,h),d>.55&&ii((.006+.022*d)*C,h+B/2));let V=Math.min(3,Math.floor(d*4));if(V!==Le||m===0&&h-Ne>B*3.5){let $=V!==Le,ie=B*($&&m?5:7.5),oe=br.steig[V];Le=V,Ne=h,ne(oe,(.055+.04*d)*C,h,ie,.08,3.6),ne(oe-12,(.035+.03*d)*C,h,ie,.08,4),$&&(ae(T,.22*C,h),Sr(.16*C,h))}m===0&&(Lr(b,55,84).slice(0,c?3:6).forEach(($,ie)=>cs($,(.014+.03*d)*(1-.06*ie),h,B*7.8,.15)),ne(S,(.03+.03*d)*C,h,B*7.6,.1,4.2),d>.5&&Qr(.008+.045*(d-.5),h,0,B*7.9))}function Wx(h,m,d,b,S,T){let C=$t[b],z=fr(C),V=br.stil,$=(.6+.4*Xt)*(1.05+.6*S)*(T?1.2:1),ie=V==="puls"?[1,0,.75,0,1,0,.75,0]:V==="trailer"?[1,0,0,.6,0,0,.8,0]:V==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];ie[m]&&Sr(.16*ie[m]*$,h),V==="trailer"&&S>.7&&m===7&&(Sr(.07*$,h),Sr(.1*$,h+B/2));let oe=[.32,0,0,.12,.22,0,.16,.1][m];V==="puls"?m%4===2&&ae(z,.12*$,h):oe&&ae(z,oe*$,h),m===0&&z-12>=28&&ae(z-12,(T?.2:.12)*$,h),ja(h,m,b,C,(.03+.03*S)*$,!0),(V==="puls"||S>.6)&&m%2&&ii((.01+.02*S)*$,h),m===0&&(Lr(b,55,84).slice(0,c?3:6).forEach((H,Ue)=>cs(H,(.018+.022*S)*$*(1-.06*Ue),h,B*7.8,.12)),ne(C,(.035+.02*S)*$,h,B*7.6,.1,4.4),ne(C+7,(.02+.012*S)*$,h,B*7.6,.12,4),V==="trailer"&&d%2===0&&ne(z,.05*$,h,B*3,.03,3.2),_g(d,h,(.055+.035*S)*$,.55,S>.55||T?.3:0),d%4===0&&Qr((T&&d===0?.045:.02)*$,h,2.4)),m===6&&d%4===3&&Qr(.012+.02*S,h,0,B*1.9)}function qx(h,m,d,b,S){let T=v(0,8*B,h-Qa),C=(.62+.38*Xt)*(1-.7*dn)*(.4+.6*T),z=Sp[d%4][m];if(z>=0){let V=Lr(b,74,92);en(ln(V[z%V.length])/sn,.055*C,Math.max(0,h-f.currentTime),2.6,it)}m===0&&(ne(S+12,.018*C,h,B*7.6,.4,3.2),Lr(b,60,72).slice(0,3).forEach(V=>cs(V,.011*C,h,B*7.6,.5))),br.stil==="puls"&&m%2===0&&wa(Lr(b,57,70)[(m>>1)%3],.012*C,h,.2)}function Xx(){let h=Li;if(h<G.werk1[0]-.01?ti=0:h>G.werk2[1]+.012?ti=2:h>G.werk1[1]+.012?ti=h<G.werk2[0]-.01?1:Math.max(1,ti):ti=Math.min(1,ti),Ce<4)return{m:Ce,e:0,bau:-1};if(Ce===4)return{m:3,e:Yn,bau:Yn};if(ti===0){let m=x((h-be)/(yp-be),0,1);return{m:4,e:.6+.4*Math.min(1,m/.7),bau:m>.7?(m-.7)/.3:-1}}if(ti===1&&h>G.werk1[2]){let m=x((h-G.werk1[2])/(Mp-G.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,m/.45),bau:m>.45?(m-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let wp=-1;function Zx(h){let m=Xx();Ft%8===0&&m.m===6&&wp===5&&(Ft=0,Qt=0,Sr(.2,h),ae(fr($t[0]),.2,h),Qr(.03,h,2.4)),wp=m.m;let d=Ft%8,b=(Ft>>3)%8,S=b%4,T=Xt;d===0&&b===0&&Qt++,sn!==1&&d===0&&(sn=1,Re=-1);let C=Ce===0||Ce===2?0:m.bau>=0?br.dom:S,z=$t[C];if(d===0){let V=Ce<3?.4:Ce===3?.3:m.m===3?.3+.25*m.e:m.m===4||m.m===6?.3+.2*m.e:.1;Math.abs(V-Mn)>.03&&(Mn=V,Dr(m.m===5?.5:1.1))}if(d===0&&C!==Re&&at(C,h),Ce===0)d===0&&ae(fr($t[0]),.04,h);else if(Ce===1)d===0&&(ae(fr(z),.06+.08*T,h),ne(z+12,.02+.014*En,h,B*7,.3,3.2),cs(z+24,.008+.01*En,h,B*7.6,.5)),T>.12&&d%2===0&&Tt(z+12,.015+.025*T,h);else if(Ce===2){let V=v(G.ring[0],G.zuend,Li),$=$t[br.dom];d%2===0&&ae(fr(d%4?$:z),.06+.18*V,h),Tt(z+(d%2?12:0),.025+.045*V,h),d===0&&(ne(z+19,.035+.03*V,h,B*7,.2,3.2),cs(z+24,.012+.015*V,h,B*7.6,.4))}else Ce===3?Vx(h,d,b,C,z,T):m.bau>=0?Gx(h,d,m.bau):m.m===4||m.m===6?Wx(h,d,b,C,m.e,Qt===1&&Pt&&b<4):qx(h,d,b,C,z);m.bau<0&&(Le=-1),Ft++}function Yx(h,m,d){let b=B*2,S=br.stil,T=$t[0],C=fr(T),z=C-12>=28?C-12:C;if(h==="ring")Lr(0,T+12,T+36).slice(0,6).forEach((V,$)=>{ne(V,.032-.003*$,d+.02+$*.07,b*3.5,.3,3.4),cs(V+12,.022,d+.05+$*.09,b*3.5,.4)}),ae(C,.24,d+.02),os(d+.02,.02);else if(h==="muendung")Je=Math.max(Je,Math.min(8,m+1)),Hx(Math.min(7,m),d);else if(h==="zuenden2")sn=1,ci(d),Rn(d),Je=0,Ce=3,Ft=0,Qt=0,gn=d+.03,Xt=Math.max(Xt,.7),Ve=d+4*b,ae(z,.28,d+.02),Sr(.16,d+.02);else if(h==="bruch"){let V=S==="puls"?1:S==="trailer"?2:4,$=d+V*b,ie=d+.015;if(sn=1,ci(d),Rn(d),Ce=5,ti=0,Ft=0,Qt=0,Pt=!0,gn=$,Xt=Math.max(Xt,.85),Ve=$+8*b,Le=-1,wi=0,qe||L.gain.setTargetAtTime(hr(),d,.015),at(0,d),Mn=.6,Dr(.25),vg(0,z,T+40,c?7:10).forEach((oe,H)=>ne(oe,H<2?.042:.03,ie,b*Math.max(1.6,V*.95),.04,oe<50?5:4)),Lr(0,T+12,T+40).slice(0,c?4:7).forEach(oe=>cs(oe,.03,ie,b*Math.max(1.5,V*.95),.04)),Sr(.5,ie),ae(C,.36,ie),z!==C&&ae(z,.24,ie),Qr(.07,ie,3.4),os(d,.05),S==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(H){let Ue=d+H[1]*b;ne(H[0],H[3],Ue,H[2]*b*.95,.04,4.6),ne(H[0]-12,H[3]*.6,Ue,H[2]*b*.95,.05,4.6),ae(H[0]===60?36:41,.2+.06*H[1],Ue),Sr(.12+.04*H[1],Ue)});let oe=d+3*b;at(1,oe),ne(72,.09,oe,b*.98,.04,4.4),ne(60,.05,oe,b*.98,.05,4.6),[36,48,55,64].forEach(H=>ne(H,.04,oe,b*.98,.05,5)),Lr(1,55,79).forEach(H=>cs(H,.022,oe,b*.98,.06));for(let H=0;H<4;H++)ae(36,.14+.07*H,oe+H*B/2),Tt(36+(H%2?12:0),.06+.012*H,oe+H*B/2);Qr(.05,oe+.02,0,b*.95)}else if(S==="trailer"){[C,C+7,C+12].forEach(oe=>ne(oe,.06,ie,b*1.9,.05,3));for(let oe=0;oe<4;oe++)Sr(.1+.05*oe,d+b+oe*B/2),ae(C,.1+.05*oe,d+b+oe*B/2);Qr(.05,d+b,0,b*.97)}else if(S==="puls")Lr(0,57,76).slice(0,2).forEach((oe,H)=>wa(oe,.05,d+b/2+H*B/2,.7)),Sr(.14,d+b/2),Qr(.035,d+.1,0,b*.85);else{for(let oe=0;oe<18;oe++)ae(C,.05+.016*oe,d+b+oe*B/3);ne(T+12,.05,d+b,b*3,.3,4),ne(T+19,.04,d+b,b*3,.3,4),Qr(.06,d+b,0,b*2.97)}}else if(h==="werk"){ci(d),Rn(d),ti=m+1,sn=1,Ft=0,Qt=0,Pt=!1,gn=d+2*b,Ve=0,Qa=d,Mn=.12,Dr(.45),Le=-1,wp=5,at(0,d);let V=d+.012;vg(0,T,T+40,c?7:10).forEach($=>ne($,.03,V,b*2.6,.04,$<50?5:3.8)),Lr(0,T+12,T+36).slice(0,c?3:5).forEach($=>cs($,.022,V,b*2.2,.04)),Sr(.42,V),ae(C,.36,V),z!==C&&ae(z,.2,V),Qr(.05,V,3),Lr(0,76,92).slice(0,4).forEach(($,ie)=>en(ln($)/sn,[.08,.066,.056,.045][ie],.015,4.5)),os(d,.06)}}let us=1,Lc=0,Ws=null,Tp=0,ch=null,uh=null,Ap=0,Rp=0,yg=0,hs=0,eo=0,Do=-1,Uo=0,Kx=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],Mg=.585,$x=2,bg=.5,hh=.65;function Cp(h,m,d){let b=Kx[h],S=[];for(let T=m;T<=d;T++)b.indexOf(T%12)>=0&&S.push(T);return S}function Jx(){let h=f.createBufferSource(),m=f.createBiquadFilter(),d=f.createBiquadFilter(),b=f.createGain();Ws=f.createGain(),Ws.gain.value=0,h.buffer=Kr,h.loop=!0,m.type="lowpass",m.frequency.value=260,m.Q.value=.8,d.type="lowpass",d.frequency.value=420,h.connect(m),m.connect(d),d.connect(Ws);let S=f.createBiquadFilter(),T=f.createGain();S.type="bandpass",S.frequency.value=520,S.Q.value=.5,T.gain.value=.22,h.connect(S),S.connect(T),T.connect(Ws),b.gain.value=.3,Ws.connect(L),Ws.connect(b),b.connect(K),h.start();let C=z=>{let V=f.createGain(),$=f.createBiquadFilter(),ie=f.createGain();return V.gain.value=0,$.type="lowpass",$.frequency.value=420,$.Q.value=.4,$.connect(V),z.forEach((oe,H)=>(c?[0]:[-6,6]).forEach(Ue=>{let xt=f.createOscillator(),tn=f.createGain();xt.type="sawtooth",xt.frequency.value=oe,xt.detune.value=Ue,tn.gain.value=[.5,.42,.3][H]*(c?1.6:1),xt.connect(tn),tn.connect($),xt.start()})),ie.gain.value=.5,V.connect(ie),ie.connect(L),V.connect(K),V.tp=$,V};ch=C([73.42,110,146.83]),uh=C([65.41,98,130.81])}function Qx(h,m,d){d>.03?Lc=0:Lc+=h;let b=Lc<.7||m<Ve?1:0;us+=(b-us)*(1-Math.exp(-h*(b>us?14:2.2))),!b&&us<.02&&(us=0);let S=Li;S<G.werk1[0]-.01?ti=0:S>G.werk2[1]+.012?ti=2:S>G.werk1[1]+.012?ti=S<G.werk2[0]-.01?1:Math.max(1,ti):ti=Math.min(1,ti);let T=0;if(hs=0,eo=0,Ce===3?T=Je>=6?.1*(Je-5):0:Ce===4?T=.3+.7*Yn:Ce===5&&(ti===0?(eo=x((S-Mg)/(yp-Mg),0,1),eo>0&&(hs=1)):ti===1?S<=G.werk1[2]?hs=2:(hs=1,eo=x((S-G.werk1[2])/(Mp-G.werk1[2]),0,1)):hs=2,hs===1&&(T=.8*eo)),yg=T,!Ws&&Kr&&Jx(),Ws){let z=Math.pow(T,1.4)*us;Math.abs(z-Tp)>.006&&(Tp=z,Ws.gain.setTargetAtTime($x*z*(M>=3?.35:1),m,.1));let V=M>=3?0:1,$=Ce===4?Math.pow(x((Yn-.15)/.85,0,1),1.2)*us*V:0,ie=hs===1?Math.pow(eo,1.3)*us*V:0;Math.abs($-Ap)>.006&&(Ap=$,ch.gain.setTargetAtTime(bg*$,m,.09),ch.tp.frequency.setTargetAtTime(420+830*$,m,.09)),Math.abs(ie-Rp)>.006&&(Rp=ie,uh.gain.setTargetAtTime(bg*.85*ie,m,.09),uh.tp.frequency.setTargetAtTime(420+700*ie,m,.09))}let C=hs===2?.5:.4+.6*us;Math.abs(C-Mn)>.04&&(Mn=C,Dr(.8))}function jx(h,m,d){let b=B/2;gn<d-.5&&ba(d);let S=gn+Math.round((d+m-gn)/b)*b;for(;S<d+.004;)S+=b;S<Ke+B&&(S=Ke+B),Ke=S,Je=Math.max(Je,Math.min(8,h+1));let T=Math.max(0,Ft+Math.round((S-gn)/B)),C=Ce===3?(T>>3)%4:Re>=0&&Re<4?Re:0,z=Cp(C,55,86),V=z[Math.min(z.length-1,h)],$=$t[C];return S-d>.07&&xg(d,S,.02+.003*h),ae(fr($),.1+.01*h,S),Sr(.08+.012*h,S),cs(V,.05+.004*h,S,B*6,.03),cs(V-12,.024,S,B*6,.05),ne(V,.03+.003*h,S,B*3,.05,3),os(S,.012+.002*h),S-d}function e_(h){let m=Ft%8,d=(Ft>>3)%4;m===0&&d===0&&Qt++;let b=h<Ve?1:us;if(Sa!=="aus"&&Ce===5&&(b<=.08||pg(h,m,d))){Ft++;return}if(Ce===5&&hs){t_(h,m,b),Ft++;return}Do=-1,Uo=0;let S=Yn,T=Ce===0||Ce===2||Ce===4&&S>.2,C=T?0:d,z=$t[C],V=Xt,$=1-.7*dn;if(b<.03){Ce!==4&&(Le=-1),Ft++;return}if(m===0&&C!==Re&&at(C,h),Ce===0)m===0&&ae(38,.04*b,h);else if(Ce===1)m===0&&(ae(z,(.07+.1*V)*b,h),ne(z+12,(.023+.016*En)*b,h,B*7,.3)),V>.12&&Tt(z+(m%2?12:0),(.02+.035*V)*b,h);else if(Ce===2){let ie=v(G.ring[0],G.zuend,Li);m%2===0&&ae(m%4?45:38,(.06+.2*ie)*b,h),Tt(38+(m%2?12:0),(.03+.05*ie)*b,h),m===0&&ne(57,(.04+.03*ie)*b,h,B*7,.2)}else if(Ce===3)m===0?ae(z,(.16+.1*V)*b,h):m===4?ae(z,(.07+.06*V)*b,h):(Je>=6&&m===6||Je>=7&&m===3||Je>=8&&(m===2||m===7))&&ae(z,(.045+.012*(Je-5)+.04*V)*b,h),Tt(z+(m%2?12:0),(.03+.04*V)*b,h),m===0&&Je>=3&&ne(z+12,(.01+.002*Je)*b,h,B*7.5,.3),m===0&&Je>=[1,3,5,7][d]&&Ar(d,h,B*2,(.05+.03*V+.004*Je)*b,Je>=7);else if(Ce===4){let ie=(.9+.7*S)*b;m===0||m===4||S>.15&&(m===3||m===6)?ae(z,((m===0?.2:.12)+.14*S)*ie,h):S>.3&&ae(38,hh*(.05+.3*(S-.3))*ie,h),S>.55&&ae(38,hh*(.04+.4*(S-.55))*ie,h+B/2),Tt(z+(m%2?12:0),(.045+.05*S)*ie,h),S>.45&&Tt(z+12+(m%2?0:7),(.012+.03*S)*ie,h+B/2),M>=3&&(Eg(S>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(S,1.2))*b,h),M===5&&S>.45&&Ta(50,(.03+.3*(S-.45))*b,h+B/2)),S>.3&&(ii((.008+.02*S)*b,h),ii((.005+.015*S)*b,h+B/2));let oe=Math.min(3,Math.floor(S*4));if(oe!==Le||m===0&&h-Ne>B*3.5){let H=oe!==Le;Le=oe,Ne=h,ne([69,72,74,76][oe],(.06+.04*S)*ie,h,B*(H&&m?5:7.5),.1),ne([57,60,62,64][oe],(.03+.025*S)*ie,h,B*(H&&m?5:7.5),.1,4),oe===3&&(ne(64,.05*ie,h,B*7.5,.12),ne(57,.05*ie,h,B*7.5,.12))}}else if(M>=3)s_(h,m,d,b);else{let ie=(.25+.75*V)*$*b,oe=[.4,0,0,.16,.28,0,.2,0][m],H=Qt===1&&Pt;oe&&(dn<.6||m===0)&&ae(z,oe*ie,h),H&&m===0&&ae(z-12,.19*ie,h),dn<.6&&Tt(z+(m%2?12:0),(.03+.05*V)*$*b,h),m===0&&(Qt%2===1&&dn<.5?Ar(d,h,B*2,(.05+.05*V)*$*b,!0,H):ne(z+24,(.035+.02*V)*$*b,h,B*7.5,.25)),Qt%2===0&&(m===2||m===5)&&dn<.6&&en($e[4+Ft*3%6],.03*ie,Math.max(0,h-f.currentTime),2)}Ce!==4&&(Le=-1),Ft++}function t_(h,m,d){let b=Ft>>3,S=Xt;if(hs===1){if(Uo=0,d<.03)return;let oe=eo;d*=.85+.75*oe,Do<0&&(Rn(h),at(3,h)),m%4===0?ae(36,((m===0?.15:.09)+.13*oe)*d,h):(m%2===0?oe>.15:oe>.4)&&ae(36,hh*(.035+.15*oe)*d,h),oe>.55&&ae(36,hh*(.035+.4*(oe-.55))*d,h+B/2),Tt(36+(m%2?12:0),(.035+.05*oe)*d,h),oe>.35&&Tt(48+(m%2?0:7),(.012+.03*oe)*d,h+B/2),M>=3&&(Eg(oe>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(oe,1.2))*d,h),M===5&&oe>.45&&Ta(50,(.03+.25*(oe-.45))*d,h+B/2));let H=ti?[67,69,70,72]:[62,64,65,67],Ue=Math.min(3,Math.floor(oe*4));if(Ue!==Do||m===0&&h-Ne>B*3.5){let xt=Ue!==Do,tn=B*(xt&&m?5:7.5);Do=Ue,Ne=h,ne(H[Ue],(.05+.035*oe)*d,h,tn,.1),ne(H[Ue]-12,(.03+.02*oe)*d,h,tn,.1,4),ne(48,(.03+.02*oe)*d,h,tn,.15,4)}return}Do=-1,m===0&&(us<.5&&h>=Ve?Uo++:Uo=0);let T=Math.max(d,1-v(8,16,Uo)),C=v(0,8*B,h-Qa),z=1.35*(.7+.3*S)*(1-.6*dn)*(.45+.55*C)*T;if(z<.02)return;let V=[2,3,0,1][b%4],$=$t[V],ie=(b>>2)%4;if(m===0&&(V!==Re&&at(V,h),ne($+12,.02*z,h,B*7.6,.4,3.2),ne($+19,.011*z,h,B*7.6,.5,3),b%2===0&&ae(fr($),.045*z,h)),ie%2===0){let oe=Sp[(b+ie)%4][m];if(oe>=0){let H=Cp(V,74,92);en(ln(H[oe%H.length])/sn,.05*z,Math.max(0,h-f.currentTime),2.6,it)}}else m===0&&(ie===1?Ea:Ml)[b%4].forEach(oe=>en(ln(oe[0]+12)/sn,.055*z,Math.max(0,h+oe[1]*B*2-f.currentTime),3,it))}function n_(h,m,d){if((h==="bruch"||h==="werk")&&(Ws&&([Ws,ch,uh].forEach(C=>{C.gain.cancelScheduledValues(d),C.gain.setTargetAtTime(0,d,.025)}),Tp=Ap=Rp=0),Do=-1,Lc=0),h==="muendung")return Je=Math.max(Je,Math.min(8,m+1)),!0;if(h==="bruch"&&M>=3){let C=B*2,z=d+2*C,V=d+.015,$=M===4;if(ci(d),Rn(d),Ce=5,Ft=0,Qt=0,Pt=!0,gn=z,Xt=Math.max(Xt,.8),Ve=z+8*C,Le=-1,wi=0,qe||L.gain.setTargetAtTime(hr(),d,.015),at($?2:0,d),($?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((ie,oe)=>ne(ie,.052-.003*oe,V,C*1.3,.03,3.6)),ae($?41:38,.34,V),Sr(.4,V),Qr(.05,V,3),M===3)[62,64,65,67,69,70,72,74].forEach((ie,oe)=>Tt(ie,.045+.006*oe,d+C+oe*B/4)),ae(45,.2,d+1.5*C),ae(45,.25,d+1.75*C);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach(ie=>{ne(ie[0],.06,d+ie[1]*C,B*.9,.03,3.4),Ta(48,.12+.05*ie[1],d+ie[1]*C)});else for(let ie=0;ie<8;ie++)Ta(ie<4?43:50,.07+.025*ie,d+C+ie*B/4);return Ss(.03,d+.9*C,1.05*C),!0}if(h!=="werk")return!1;let b=B*2,S=d+.012,T=m?.95:.87;return ci(d),Rn(d),ti=m+1,hs=2,Ft=0,Qt=0,Pt=!1,gn=d+2*b,Xt=Math.max(Xt,.6),Ve=d+6*b,Qa=d,Uo=0,at(2,d),Mn=.5,Dr(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(m?[[77,.04,3]]:[]).forEach(C=>ne(C[0],C[1]*T,S,b*(M>=3?1.5:2.6),.04,C[2])),ae(41,.4*T,S),M<3&&ae(29,.22*T,S),Sr(.4*T,S),M>=3&&Qr(.04*T,S,2.6),[77,81,84,89].forEach((C,z)=>en(ln(C)/sn,[.085,.07,.06,.045][z]*T,.015,4.5)),os(d,.055),!0}function Ta(h,m,d){if(!Xe||xe||!(m>0))return;m*=1.4;let b=Un(d),S=ln(h),T=f.createOscillator(),C=f.createGain();T.type="sine",T.frequency.value=S,C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(m,b+.004),C.gain.exponentialRampToValueAtTime(1e-4,b+.42);let z=f.createGain();z.gain.value=.35,T.connect(C),C.connect(L),C.connect(z),z.connect(K),T.start(b),T.stop(b+.45);let V=f.createBufferSource(),$=f.createBiquadFilter(),ie=f.createGain();V.buffer=Yr,$.type="bandpass",$.frequency.value=Math.min(1400,S*4),$.Q.value=.8,ie.gain.setValueAtTime(m*.8,b),ie.gain.exponentialRampToValueAtTime(1e-4,b+.12),V.connect($),$.connect(ie),ie.connect(L),ie.connect(z),V.start(b),Mr(C,b,b+.45),Mr(ie,b,b+.15)}function bl(h,m,d){if(!Xe||xe||!(m>0))return;m*=3;let b=Un(d),S=ln(h),T=f.createGain(),C=f.createBiquadFilter(),z=f.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(m,b+.006),T.gain.exponentialRampToValueAtTime(1e-4,b+.19),C.type="lowpass",C.frequency.value=Math.min(3e3,S*9),C.Q.value=.7,z.type="highpass",z.frequency.value=140,C.connect(z),z.connect(T),[[S,.55,-4],[S,.4,5],[S*2,.25,0]].forEach(function(ie){let oe=f.createOscillator(),H=f.createGain();oe.type="sawtooth",oe.frequency.value=ie[0],oe.detune.value=ie[2],H.gain.value=ie[1],oe.connect(H),H.connect(C),oe.start(b),oe.stop(b+.22)});let V=f.createGain();V.gain.value=.6,T.connect(V),V.connect(L);let $=f.createGain();$.gain.value=.5,T.connect($),$.connect(K),Mr(T,b,b+.22)}function Sg(h,m,d){h.forEach((b,S)=>ne(b,m*(1-.08*S),d,B*.9,.02,3.4))}function Eg(h,m,d){m>.002&&h.forEach(b=>{bl(b,m,d),bl(b,m*.85,d+B/2)})}let i_=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],r_={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function s_(h,m,d,b){let S=Xt,T=1.25*(1-.7*dn),C=1.4*(.4+.6*S)*T*b,z=Qt===1&&Pt,V=z?1.2:1;if(C<.02)return;let $=M===4?[2,3,0,1][d]:d,ie=$t[$],oe=fr(ie),H=Cp($,ie+12,ie+26);if(m===0&&$!==Re&&at($,h),M===3){let Ue=[ie+12,ie+12,ie+24,ie+12,ie+19,ie+12,ie+24,ie+19];dn<.7&&(bl(Ue[2*m%8],(.03+.03*S)*T*b*(m%4===0?1.3:1),h),bl(Ue[(2*m+1)%8],(.022+.024*S)*T*b,h+B/2)),(m===0||m===3||m===6)&&Ta(m===0?oe+7:oe+12,(m===0?.2:.13)*C*V,h),m===0?ae(oe,.28*C*V,h):m===4&&ae(oe,.12*C,h),Qt%2===1&&dn<.5?m===0&&Ar(d,h,B*2,(.05+.045*S)*T*b*V,!0):((m===0||m===3)&&dn<.6&&Sg(H.slice(0,3),(.04+.03*S)*C,h),m===0&&ne(ie+24,(.03+.02*S)*T*b,h,B*7.5,.25)),d===3&&m===4&&dn<.6&&Qr(.012+.02*S,h,0,B*3.9)}else if(M===4){if(dn<.7&&(Tt(ie+12+(m%2?12:0),(.028+.03*S)*T*b,h),bl(ie+24+(m%2?7:0),(.014+.022*S)*T*b,h+B/2)),m===0?ae(oe,.26*C*V,h):m===4?ae(oe,.14*C,h):(m===2||m===6)&&Ta(43,.07*C,h),d%2===1&&m>=6&&dn<.6&&(Ta(m===6?43:47,.12*C,h),Ta(m===6?45:50,.14*C,h+B/2)),m===0&&d===0&&Qr((z?.035:.02)*C,h,2.4),m===0){let Ue=Qt%2?Ea:Ml,xt=(.05+.04*S)*T*b*V;Ue[d].forEach(tn=>{let Cn=h+tn[1]*B*2,dr=tn[2]*B*2*.95;ne(tn[0],xt,Cn,dr,.05,3.4),ne(tn[0]+12,xt*.3,Cn,dr,.07,2.6),Qt%2&&en(ln(tn[0]+12)/sn,xt*.4,Math.max(0,Cn-f.currentTime),2,it)}),ne(ie+19,(.016+.01*S)*T*b,h,B*7.5,.3,3)}}else{let Ue=i_[d];[Ue[2*m],Ue[2*m+1]].forEach((xt,tn)=>{let Cn=r_[xt];Cn&&(dn<.6||xt==="X")&&Ta(Cn[0],Cn[1]*C*V,h+tn*B/2)}),m===0&&ae(oe,.2*C*V,h),dn<.7&&(Tt(ie+12+(m%2?7:0),(.03+.03*S)*T*b,h),bl(ie+24,(.014+.02*S)*T*b,h+B/2)),Qt%2===1&&dn<.5?m===0&&Ar(d,h,B*2,(.05+.04*S)*T*b*V,!0):dn<.6&&d%2===0&&m<2&&Sg([ie+(m?31:24),ie+(m?24:19)],(.05+.03*S)*C,h),m===0&&d===0&&Qt%2===1&&Qr(.025*C,h,2.4)}}function a_(h,m,d){if(h==="station-wirbel"){gp=+m||0;return}if(h==="station"){l==="s"&&(Ex(m,d),w&&m!=="aus"&&(hs=0));return}if(Ee){Yx(h,m,d);return}if(Ot){Ox(h,m,d);return}if(ht){Bx(h,m,d);return}if(Mt){Ux(h,m,d);return}if(l==="t"){Cx(h,m,d);return}if(l==="u"){Ix(h,m,d);return}if(!(w&&n_(h,m,d))){if(h==="ring"?(ne(45,.05,0,3.2,.3),ne(52,.04,0,3.2,.3),ae(45,.22)):h==="muendung"&&(Je=Math.max(Je,Math.min(8,m+1))),h==="werk"&&l==="r"&&(ae(38,.45),ae(26,.25),m===0?(at(3),[48,55,64].forEach(b=>ne(b,.06,0,3,.1))):(at(0),[50,57,62].forEach(b=>ne(b,.06,0,3,.1))),cn=Re,Ri=1,yr=d),l==="r"){if(h==="zuenden2")Je=0,at(0),ae(38,.45),ae(26,.28),Ar(0,d+.06,.3,.085,!0),yr=d;else if(h==="muendung"){let b=m%4;at(b),ae($t[b],m>=4?.3:.16),Ar(b,d+.03,.27,m>=4?.08:.06,m>=4),yr=d,Ri=0}else if(h==="bruch"){Ce=5,Ri=0,cn=0,Vn=0;let b=.7,S=4*b,T=d+.3;fi=T+4*S+2.5;for(let z=0;z<4;z++){let V=T+z*S;at(z,V),Ar(z,V,b,.1,!0),ae($t[z],.42,V),ae($t[z],.2,V+2*b),ae($t[z],.14,V+3.5*b);for(let $=0;$<8;$++)Tt($t[z]+($%2?12:0),.05,V+$*b/2)}let C=T+4*S;at(0,C),ne(74,.11,C,3.2),ne(62,.08,C,3.2),ae(38,.5,C),ae(26,.3,C),en(ln(86),.06,C-f.currentTime,4)}}else if(h==="zuenden2")ci(d),Je=0,Ce=3,Ft=0,gn=d+.03,ae(26,.28),Ar(0,d+.04,B*2,.08,!0);else if(h==="muendung"){let b=Math.max(d,gn);for(;b-B>d+.01;)b-=B;b-Ke>B*.9&&(Ke=b,ae($t[Re],.14,b),Tt($t[Re]+12,.07,b))}else if(h==="bruch"){let b=B*2,S=d+2*b;ci(d),Ce=5,Ft=0,Qt=0,Pt=!0,gn=S,Xt=Math.max(Xt,.8),Ve=S+8*b,Le=-1,Rn(d),wi=0,qe||L.gain.setTargetAtTime(hr(),d,.015),at(0,d),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>ne(T[0],T[1],d+.015,b*2.3,.045,T[2])),ae(38,.3,d+.015),ae(38,.15,d+b),Tt(38,.07,d+b),ae(45,.2,d+1.5*b),Tt(45,.08,d+1.5*b),ae(45,.25,d+1.75*b),Tt(50,.09,d+1.75*b),Ss(.035,d+.9*b,1.05*b)}else if(h==="werk"){let b=B*2,S=$t[Re]||38,T=0;for(let C=gn-B;C>d+.012;C-=B)T++;ci(d),Rn(d);for(let C=1;C<=T;C++)(Ft-C)%32===0&&Qt--;Ft=Math.max(0,Ft-T),gn=d+.012,Hi=gn,Pt=!1,Xt=Math.max(Xt,.6),Ve=d+4*b,[[S,.05,5.5],[S+12,.06,5],[S+19,.05,5],[S+24,.06,4],[S+31,.045,3.4],[S+36,.05,3.2]].forEach(C=>ne(C[0],C[1],d+.012,b*2.1,.04,C[2])),ae(S,.4,d+.012),ae(S-12,.2,d+.012),[[S+36,.085],[S+43,.07],[S+48,.055]].forEach((C,z)=>en(ln(C[0]),C[1],.015+z*.012,4.2));{let C=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createGain();C.buffer=rr(1.3,1.8),z.type="highpass",z.frequency.value=2600,z.Q.value=.5,V.gain.setValueAtTime(1e-4,d),V.gain.exponentialRampToValueAtTime(.055,d+.03),V.gain.exponentialRampToValueAtTime(1e-4,d+1.2),C.connect(z),z.connect(V),V.connect(L),V.connect(K),C.start(d)}}}}function Dr(h){if(!f)return;let m=f.currentTime,d=M>=3?1-.5*x(tt/.5,0,1):1,b=[.17*d,.13*d,.1*tt,.085*tt,.07*tt];te.forEach((S,T)=>{S.g.gain.setTargetAtTime(b[T]*Mn*vp,m,h||1.4)}),Y.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow(tt,1.4),m,1)}function wg(){if(xe||!f&&!aa())return!1;if(f.state==="suspended"&&f.resume(),!Xe){Xe=!0,L.gain.setTargetAtTime(hr(),f.currentTime,.9),Dr();try{sessionStorage.setItem("lw-ton","an")}catch{}}return ss&&!Tr&&(Tr=setInterval(function(){Xe&&!xe&&!qe&&!document.hidden&&f.state==="running"&&sr>=0&&ba(f.currentTime)},90)),!0}return{start:wg,laeuft:()=>Xe&&!xe,aus:()=>xe,voraus:()=>f&&ss?+(gn-f.currentTime).toFixed(3):null,schalte(){xe=!xe;try{sessionStorage.setItem("lw-ton",xe?"aus":"an")}catch{}return xe?(f&&L.gain.setTargetAtTime(0,f.currentTime,.15),Xe=!1):wg(),!xe},takt(h,m,d,b,S){if(!Xe||xe)return;let T=f.currentTime;Math.abs((S||0)-nt)>.02&&(nt=S||0,qe||L.gain.setTargetAtTime(hr(),T,2.2));let C=(ht?.55:Ot||Ee?.62:1)*(b?(.35+.65*v(be+.005,.62,m))*(1-.72*v(.84,.97,m))*((Mt||Ot||Ee)&&ti?.5:1):Mt&&m>=G.ring[0]?.2+.12*v(G.linie,be,m):0);Math.abs(C-tt)>.02&&(tt=C,Dr());let z=Math.min(1,Math.abs(d)*9);Ae.gain.setTargetAtTime(z*.16,T,.12),ve.frequency.setTargetAtTime(350+z*1500,T,.2),_r&&yx(h,m,d,b,T,z);{let V=m>=G.eng[0]&&m<G.zuend?Math.floor((m-G.eng[0])/(G.zuend-G.eng[0])*6):-1;V>Qi&&V>=0&&d>0&&(en(Sn[V],.03+.006*V,0,1.3),_r&&ae(V%2?yn+7:yn,.1+.035*V)),Qi=V}if(vt+=h,!_r&&vt>13&&(vt=0,Re=(Re+1)%Nn.length,te.forEach((V,$)=>V.os.forEach(ie=>ie.frequency.setTargetAtTime(Nn[Re][$],T,1.3)))),Dn-=h*(1+z*2)*(w?.35+.65*us:1),Dn<=0){Dn=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*nt);let V=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((Mt||Ot||Ee)&&m>=G.ring[0])&&!(w&&hs===2)&&en($e[V]*(Re===1&&!_r?.943874:1),(b?.05:.035)*(1-.5*nt)*(w?.6+.4*us:1),0,3)}},ereignis(h,m){if(!Xe||xe)return;let d=f.currentTime;if(_r&&a_(h,m,d),h==="bruch"){let b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.setValueAtTime(96,d),b.frequency.exponentialRampToValueAtTime(30,d+1.5);let T=Mt||Ee?.36:ss?M>=3?.42:.6:1;S.gain.setValueAtTime(.9*T,d),S.gain.exponentialRampToValueAtTime(1e-4,d+2),b.connect(S),S.connect(L),b.start(d),b.stop(d+2.1);let C=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createGain();C.buffer=rr(1.6,1.5),z.type="lowpass",z.frequency.setValueAtTime(8e3,d),z.frequency.exponentialRampToValueAtTime(160,d+1.4),V.gain.value=.4*T,C.connect(z),z.connect(V),V.connect(L),V.connect(K),C.start(d),(Lt==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:Lt==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach(($,ie)=>en($,(Mt?.07:.11)*(T<1?.7:1),.03+ie*.07,4.5)),tt=.5,Dr()}else if(h==="werk"&&!ss){let b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.setValueAtTime(110,d),b.frequency.exponentialRampToValueAtTime(41,d+1.2),S.gain.setValueAtTime(.55,d),S.gain.exponentialRampToValueAtTime(1e-4,d+1.6),b.connect(S),S.connect(L),b.start(d),b.stop(d+1.7);let T=f.createBufferSource(),C=f.createBiquadFilter(),z=f.createGain();T.buffer=rr(1.3,1.8),C.type="lowpass",C.frequency.setValueAtTime(400,d),C.frequency.exponentialRampToValueAtTime(5200,d+.5),z.gain.value=.16,T.connect(C),C.connect(z),z.connect(L),z.connect(K),T.start(d),(l==="s"?m?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:m?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((V,$)=>en(V,.1-$*.012,.04+$*.09,4.2))}else if(h==="ring"){Lt==="w"?(en(1318.51,.075,0,3.6),en(2637.02,.03,.02,3),en(1760,.035,.09,3.2)):(en(1174.66,.075,0,3.6),en(2349.32,.04,.02,3),en(1760,.035,.09,3.2));let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=rr(1.1,1.6),S.type="bandpass",S.Q.value=1.1,S.frequency.value=1500,T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.04,d+.12),T.gain.exponentialRampToValueAtTime(1e-4,d+1),b.connect(S),S.connect(T),T.connect(L),T.connect(K),b.start(d)}else if(h==="enger")en(Lt==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let b=f.createOscillator(),S=f.createOscillator(),T=f.createGain();b.type="sine",S.type="sine",b.frequency.value=Lt==="v"?98:Lt==="w"?110:l==="z2"?73.42:65.41,S.frequency.value=b.frequency.value*2;let C=f.createGain();C.gain.value=.3,S.connect(C),C.connect(T),T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.4,d+.02),T.gain.exponentialRampToValueAtTime(1e-4,d+1.4),b.connect(T),T.connect(L),T.connect(K),b.start(d),S.start(d),b.stop(d+1.5),S.stop(d+1.5);let z=f.createBufferSource(),V=f.createBiquadFilter(),$=f.createGain();z.buffer=rr(.7,3),V.type="lowpass",V.frequency.value=1500,V.Q.value=.5,$.gain.value=.13,z.connect(V),V.connect($),$.connect(L),$.connect(K),z.start(d),(Lt==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((ie,oe)=>en(ie[0],ie[1],.02+oe*.045,4.2))}else if(h==="muendung"&&!ht&&!Ot&&!Ee&&!w){let b=$e[2+m%8];en(b,.05,0,3.4),en(b*1.5,.018,.06,2.6);let S=f.createOscillator(),T=f.createGain();S.type="sine",S.frequency.value=b/4,T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.07,d+.12),T.gain.exponentialRampToValueAtTime(1e-4,d+1.6),S.connect(T),T.connect(L),S.start(d),S.stop(d+1.7)}else if(h==="zuenden")en(1174.66,.11,0,3.6),en(2349.32,.035,.015,2.2),en(1760,.045,.11,3.2);else if(h==="welle")en($e[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")en($e[4+m%9],.016,0,.8);else if(h==="funke")en(1174.66,.09,0,3),en(1760,.06,.12,3.4);else if(h==="feld")en(1174.66,.045,0,2.6),en(1760,.03,.12,2.8);else if(h==="bahn")en($e[2+m%7],.04,0,2.2);else if(h==="idee")En=x(m,0,1);else if(h==="wunsch"){let b=gi[Math.min(gi.length-1,Math.floor(En*gi.length))];on(b,.13),en(b*1.5,.04,.07,2.2)}},ducke(h){qe=h,f&&Xe&&L.gain.setTargetAtTime(hr(),f.currentTime,h?ss?.7:.25:.8)},pegel(){if(!ce)return 0;let h=new Float32Array(ce.fftSize);ce.getFloatTimeDomainData(h);let m=0;for(let d=0;d<h.length;d++)m+=h[d]*h[d];return Math.sqrt(m/h.length)},muendung(h,m){return w&&Xe&&!xe&&f?jx(h,m,f.currentTime):null},s2(){return w?{wach:+us.toFixed(2),mod:hs,bau:+eo.toFixed(2),spann:+yg.toFixed(2),zu:Je,teil:Ce,nachWerk:ti,steh:+Lc.toFixed(1),ruhTakte:Uo,st:Sa,stAn:+gp.toFixed(2)}:null},zustand(){return f?f.state:"keiner"},messer(){return ce},leiser(){return nt},stille(h){Math.abs(h-bs)<.01||(bs=h,f&&Xe&&!qe&&L.gain.setTargetAtTime(hr(),f.currentTime,.6))},stilleWert(){return bs}}})(s);function ks(l){let M=l.length,w=[];for(let f=0;f<M;f++){let L=l[Math.max(0,f-1)],Y=l[Math.min(M-1,f+1)],K=(Y[1]-L[1])/(Y[0]-L[0]);if(f>0&&f<M-1){let ce=(l[f][1]-L[1])/(l[f][0]-L[0]),te=(Y[1]-l[f][1])/(Y[0]-l[f][0]);K=ce*te<=0?0:Math.sign(ce)*Math.min(Math.abs(K),3*Math.abs(ce),3*Math.abs(te))}w.push(K)}return function(f){let L=0;for(;L<M-2&&f>l[L+1][0];)L++;let Y=l[L],K=l[L+1],ce=K[0]-Y[0],te=x((f-Y[0])/ce,0,1),Ae=te*te,ve=Ae*te;return(2*ve-3*Ae+1)*Y[1]+(ve-2*Ae+te)*ce*w[L]+(-2*ve+3*Ae)*K[1]+(ve-Ae)*ce*w[L+1]}}let Fv=1.35,om=.25,Cd=[5,5],Pd=null,hc=null,lm=null,cm=null,um=null,hm=null,fm=null,dm=null,pm=null,ul=45,Nv=112;function Bv(){let l=Ye.aspect,M=Math.tan(ul*Math.PI/360),w=l<.8;Cd=rt.map(tt=>Math.max(tt.b/((w?.94:.7)*2*M*l),tt.h/(.62*2*M)));let[f,L]=rt,Y=Cd,K=He,ce=pn,te=G,Ae=w?1.25:1;hc=ks([[0,Dt],[te.auftakt,Dt+.1],[te.ideen[0],Vt],[.106,Vt+(St-Vt)*.205],[.13,Vt+(St-Vt)*.494],[.152,Vt+(St-Vt)*.759],[te.ideen[1],St],[te.zuend,N],[te.schuss,N+A],[te.loesungen,N+A+.55],[te.linie,ft(de-1)+.35],[.32,-2.3],[.347,-1.15],[te.eintritt,bt-.05],[te.bruch,0],[.378,3.4],[.392,5.2],[te.faecher,7.6],[te.lenken[0],Wt],[te.lenken[1],gt],[te.bahnen,gt+2.2],[.62,f.oben_s-2.8],[te.werk1[0],f.oben_s],[te.werk1[1],f.unten_s+.4],[te.werk1[2],f.unten_s+1.3],[te.andere,f.unten_s+4.8],[.762,L.oben_s-3.85],[te.werk2[0],L.oben_s],[te.werk2[1],L.unten_s+.4],[te.werk2[2],L.unten_s+1.3],[.875,L.unten_s+5],[.915,ce-2.5],[te.schluss,ce],[.945,ce+1.5],[1,ce+3]]);let ve=w?.74:1,xe=[[0,.05,4.4],[te.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[te.ideen[1],.03,6.4],[.1815,-.02,5.95],[te.zuend,-.06,5],[te.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(tt=>[tt[0],hc(tt[0])-tt[1]*2*tt[2]*ve*M,tt[2]*ve]),Xe=tt=>[tt,hc(tt)-Fv];Pd=ks(xe.map(tt=>[tt[0],tt[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],Xe(.408),Xe(te.faecher),Xe(te.lenken[0]),Xe(te.lenken[1]),Xe(te.bahnen),Xe(.62),[.638,f.s-2.9],[te.werk1[1],f.s-.12],[te.werk1[2],f.s+.45],Xe(te.andere),Xe(.762),[.779,L.s-3],[te.werk2[1],L.s-.12],[te.werk2[2],L.s+.45],Xe(.875),[.915,ce-3.2],[.935,ce-.1],[1,ce]]));let qe=w?(6*Ln+1.6)/(2*M*l):Math.max(x(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*l)),nt=6.2;Nv=w?0:112,lm=ks(xe.map(tt=>[tt[1],tt[2]]).concat([[-3.3,6.3*ve],[-1.6,(w?5.3:6)*Ae],[-.4,(w?5.35:5.45)*Ae],[1.5,5.6*Ae],[4.2,qe*.94],[6.5,qe],[f.s-6.2,qe],[f.s-1.6,Y[0]],[f.s+.8,Y[0]],[f.s+5.5,qe],[L.s-6.5,qe],[L.s-1.6,Y[1]],[L.s+.8,Y[1]]].concat(dt?[[L.s+5.5,qe],[K-14,qe]]:[]).concat([[K-2,nt],[K,nt]]))),cm=ks([[Dt-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[K,0]]),um=ks([[Dt-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[f.s-5.5,.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,.5],[L.s-5.5,.5],[L.s-1.2,0],[L.s+.8,0],[L.s+4.5,.5],[K-6,.5],[K-1,0],[K,0]]),hm=ks([[Dt-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[f.s-5.5,1.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,1.5],[L.s-5.5,1.5],[L.s-1.2,0],[L.s+.8,0],[L.s+4.5,1.5],[K-6,1.5],[K-1,0],[K,0]]),th=hg(),fm=ks([[Dt-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Et],[K,Et]]),dm=ks([[Dt-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Et],[K,Et]]),pm=ks([[Dt-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[f.s-4,.42],[f.s-1.2,.24],[f.s+.8,.24],[f.s+5,.42],[L.s-4,.42],[L.s-1.2,.24],[L.s+.8,.24],[L.s+5,.42],[K-3,.4],[K-.5,.17],[K,.17]]),om=.04*2*4.5*ve*M*l,We.uRadK.value=w?.85:1,gs(w),Jv()}let Pr=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(l=>{let M=l.hasAttribute("data-lw-st3"),w=l.getAttribute(M?"data-lw-st3":"data-lw-st").split(","),f=L=>M?Ct+L*Zt:Te(L);return{el:l,von:f(+w[0]),bis:f(+w[1]),vonP:+w[0],d3:M,ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(L=>({el:L,ab:f(+L.getAttribute("data-lw-ab"))})),bleibt:l.querySelector(".lw-bleibt")}}),mm=Pr.find(l=>l.ort==="anfrage"),Nu=mm?mm.vonP:.935;function gm(l){let M=Pr.length?Pr[0].ort:"";return Pr.forEach(w=>{w.ort&&l>=w.von-.004&&(M=w.ort)}),M}c&&Pr.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let vm=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Bu=e.querySelector(".lw-weg"),hl=0;function xm(){return hl||(hl=Math.max(1,(Bu?Bu.offsetHeight:i.scrollHeight)-innerHeight)),hl}window.addEventListener("resize",function(){hl=0}),window.addEventListener("load",function(){hl=0});let fc=1,zv=0;function kv(){if(fc>Pr.length||zv++%3)return;let l=fc>1?Pr[fc-1]:null,M=Pr[fc]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",c&&(l.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),fc++}let _m=-9,ym=-9,Mm=0;function Ov(l,M){let w=innerHeight;Math.abs(l-_m)<1e-6&&Math.abs(M-ym)<.004&&w===Mm||(_m=l,ym=M,Mm=w,Pr.forEach((f,L)=>{let Y=f.dv||(f.dv=1/zd(ot(f.von))),K=f.db||(f.db=1/zd(ot(f.bis))),ce=f.von<=0?1:v(f.von-.004*Y,f.von+.012*Y,l),te=f.bis>=Bn-1e-6?1:1-v(f.bis-.012*K,f.bis+.004*K,l),Ae=Math.min(ce,te);if(Ae<=0&&f.sicht===0&&!(f.bleibt&&l>f.bis&&l<f.bis+.06))return;let ve=Ae;if(f.bleibt){let Xe=1-v(f.bis+.03*K,f.bis+.044*K,l),qe=Math.min(ce,Xe);ve=Math.max(Ae,qe);let nt=ve>.001?Ae/ve:0;f.el.style.setProperty("--lw-rest",nt.toFixed(3)),f.el.style.setProperty("--lw-glanz",x((qe-Ae)*1.4,0,1).toFixed(3))}if(f.sicht=ve,f.el.style.opacity=ve.toFixed(3),c){let Xe=ve>.001;Xe!==f.daV&&(f.daV=Xe,f.el.style.visibility=Xe?"":"hidden")}let xe=L===0?-v(0,G.auftakt*1.12,l)*.12*w:(te-ce)*.07*w+((f.von+f.bis)/2-l)*60;f.el.style.transform="translate3d("+(f.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+xe.toFixed(1)+"px,0)",f.el.classList.toggle("lw-da",Ae>.6),f.spaet.forEach(Xe=>{Xe.el.style.opacity=(v(Xe.ab,Xe.ab+.014/zd(ot(Xe.ab)),l)*(f.bleibt&&ve>.001?Ae/ve:1)).toFixed(3)})}),vm.forEach(f=>{let L=_t(f.getAttribute("data-lw-sprung"));f.setAttribute("aria-current",Math.abs(l-L)<.06?"true":"false")}))}function zu(l,M){window.scrollTo({top:Im(l)*xm(),behavior:M?"auto":"smooth"})}Pr.forEach((l,M)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||zu(M===0?0:(l.von+l.bis)/2,!0)})}),vm.forEach(l=>{l.addEventListener("click",function(){zu(_t(l.getAttribute("data-lw-sprung")))})});let bm=document.querySelector("#menue [data-kontakt]");bm&&bm.addEventListener("click",function(l){l.preventDefault(),zu(Bn)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let M=gm(Math.max(0,Ir));M==="loesungen"&&!/\/[opqrs]\/?$/.test(l.getAttribute("href").split("#")[0])&&(M="linie"),l.href=l.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let dc=e.querySelector(".lw-weiter"),Id=dc?dc.querySelector("span"):null,Sm=performance.now(),Ld=!1,Dd=0,YS=e.querySelector(".lw-start"),ea=null;function ga(){let l=xn.laeuft();i.classList.toggle("lw-ton-an",l),ea&&(ea.setAttribute("aria-pressed",l?"true":"false"),ea.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),ea.title=l?"Musik aus":"Musik an")}function ku(){i.classList.add("lw-gewaehlt"),Dd=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(ea=document.createElement("button"),ea.type="button",ea.className="rund lw-ton",ea.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(ea,l.firstChild),ea.addEventListener("click",function(){xn.laeuft()||xn.aus()?xn.schalte():xn.start(),ga(),ku()}));let M=e.querySelector("[data-lw-los]"),w=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){xn.aus()?xn.schalte():xn.start(),ga(),ku(),xn.ereignis("funke"),We.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),w&&w.addEventListener("click",function(){xn.aus()||xn.schalte(),ga(),ku()});let f="";try{f=sessionStorage.getItem("lw-ton")||""}catch{}if(f&&i.classList.add("lw-gewaehlt"),f==="an"){xn.start();let K=function(){xn.start(),ga(),window.removeEventListener("pointerdown",K,!0),window.removeEventListener("keydown",K,!0)};window.addEventListener("pointerdown",K,!0),window.addEventListener("keydown",K,!0)}let L=["pointerdown","pointerup","touchend","keydown","click"],Y=function(){if(xn.aus())return;let K=xn.laeuft();xn.start(),ga(),!K&&xn.laeuft()&&ku(),xn.zustand()==="running"&&L.forEach(ce=>window.removeEventListener(ce,Y,!0))};L.forEach(K=>window.addEventListener(K,Y,!0)),ga()})();let Ud=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),cr=e.querySelector(".lw-live"),Fd=cr?cr.querySelector("iframe"):null,Hv=cr?cr.querySelector("[data-lw-live-name]"):null,Vv=cr?cr.querySelector("[data-lw-live-neu]"):null,ys=!1;function Em(l){let M=rt[l],w=Ud[l];if(!cr||ys)return;let f=w.getBoundingClientRect();cr.style.setProperty("--x",f.left+"px"),cr.style.setProperty("--y",f.top+"px"),cr.style.setProperty("--w",f.width+"px"),cr.style.setProperty("--h",f.height+"px"),Hv.textContent=M.name,Vv.href=M.url.split("?")[0],Fd.title="Website "+M.name,Fd.src=M.url,cr.hidden=!1,cr.offsetWidth,cr.classList.add("lw-auf"),i.classList.add("lw-fest"),ys=!0,xn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let L=cr.querySelector("[data-lw-live-zu]");L&&L.focus()}function Ou(l){if(ys){if(ys=!1,cr.classList.remove("lw-auf"),i.classList.remove("lw-fest"),xn.ducke(!1),setTimeout(function(){ys||(cr.hidden=!0,Fd.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}ap.getDelta(),Dd=performance.now()+7e3}}if(Ud.forEach((l,M)=>{l.addEventListener("click",function(){xn.start(),ga(),Em(M)})}),cr){let l=cr.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){Ou(!1)})}window.addEventListener("popstate",function(){Ou(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&ys&&Ou(!1)});let Ga=e.querySelector("form"),fl=0,Gv=0;function Wv(){if(!Ga)return;let l=w=>{let f=Ga.querySelector('[name="'+w+'"]');return f&&f.value.trim()?1:0},M=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");M>fl&&xn.ereignis("feld"),fl=M,Ga.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}Ga&&(Ga.addEventListener("input",function(){We.uPuls.value=Math.min(1,We.uPuls.value+.5),xn.ereignis("tipp",Gv++),Wv()}),Ga.addEventListener("focusin",function(){We.uPuls.value=Math.max(We.uPuls.value,.6),xn.start(),ga()}));let Nd=!1,Wa=0,Ir=0,Hu=0,pc=0,Jn=-1,mc=0,er=0,qa=0,Xa=0,ta=0,va=0,Za=!1,Cs=null,wm=0,Ro=0,Ya=0,gc=0;window.addEventListener("wheel",function(l){!ys&&l.deltaX&&(Ya=x(Ya+l.deltaX*.0018,-1,1)),!ys&&Jn>.985&&l.deltaY&&(na=x(na+l.deltaY*.0011,0,1))},{passive:!0});let na=0,Vu=null;window.addEventListener("touchstart",function(l){Vu=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(Vu===null||!l.touches[0]||Jn<.985)return;let M=l.touches[0].clientY;na=x(na+(Vu-M)*.0025,0,1),Vu=M},{passive:!0}),document.addEventListener("keydown",function(l){Jn<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?na=x(na+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(na=x(na-.15,0,1)))}),document.addEventListener("keydown",function(l){ys||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?Ya=x(Ya-.55,-1,1):l.key==="ArrowRight"&&(Ya=x(Ya+.55,-1,1)))});let Tm=1960,Am=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],qv=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Rm=l=>M=>{let w=0;for(;w<l.length-2&&M>l[w+1][0];)w++;let f=l[w],L=l[w+1];return f[1]+(L[1]-f[1])*v(f[0],L[0],M)},Gu=je?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],Bd=Rm((l=>{if(!Gu)return l;let M=l.findIndex(w=>w[0]>=Gu[0][0]);return l.slice(0,M).concat(Gu,l.slice(M)).map(w=>a&&(w[0]===.736||w[0]===.766)?[w[0],.9]:w)})(c?qv:Am)),Os={r:Tm/1400},xa=4e3,ia=new Float64Array(xa+1);{let l=1/xa,M=L=>{let Y=0,K=L(0);for(let ce=1;ce<=xa;ce++){let te=L(ce*l);Y+=(K+te)*l/2,K=te}return Y};Os.f=1+(Os.r-1)/M(Rm(Am));let w=0,f=Bd(0);for(let L=1;L<=xa;L++){let Y=Bd(L*l);w+=(f+Y)*l/2,f=Y,ia[L]=w}if(c||Gu||Zt){Os.r=1+(Os.f-1)*w;let L=(Os.r+Zt)*1400-Tm;if(Bu&&L>.5){let Y=document.createElement("div");Y.style.height=L.toFixed(1)+"vh",Bu.appendChild(Y),hl=0}}for(let L=0;L<=xa;L++)ia[L]=L*l+(Os.f-1)*ia[L]}function zd(l){return 1+(Os.f-1)*Bd(l)}function Cm(l){let M=x(l,0,1)*xa,w=Math.min(xa-1,Math.floor(M));return ia[w]+(ia[w+1]-ia[w])*(M-w)}function Pm(l){l=x(l,0,Os.r);let M=0,w=xa;for(;w-M>1;){let f=M+w>>1;ia[f]<=l?M=f:w=f}return x((M+(l-ia[M])/Math.max(1e-12,ia[w]-ia[M]))/xa,0,1)}function Im(l){return l=x(l,0,Bn),x((Cm(ot(l))+(l>Ct?Math.min(l-Ct,Zt):0))/(Os.r+Zt),0,1)}function Xv(l){let M=x(l,0,1)*(Os.r+Zt),w=Cm(Ct);return M<=w?Pm(M):M<=w+Zt?Ct+(M-w):Pm(M-Zt)+Zt}function Lm(l){return Im(Te(l))}function Wu(){Wa=Cs!==null?Cs:Xv(x((window.scrollY||i.scrollTop)/xm(),0,1)),pc=ot(Wa)}window.addEventListener("scroll",function(){Wu(),Sm=performance.now(),(window.scrollY||0)>30&&(Ld=!0,pc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let _a=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let M=l.clientX/innerWidth*2-1,w=l.clientY/innerHeight*2-1;if(wm+=Math.hypot(M-qa,w-Xa),qa=M,Xa=w,Za=!0,Nd=l.pointerType==="mouse",_a&&l.pointerType==="mouse"){_a.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",_a.classList.add("lw-an");let f=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;_a.classList.toggle("lw-tauchen",!!(f&&f.hasAttribute("data-lw-tauch"))),_a.classList.toggle("lw-klick",!!(f&&!f.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Za=!1,_a&&_a.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(Za=!1)});let qu=new mu,$S=g(),Hs=g(),Dm=new jr,dl=g();function Zv(l,M,w){return qu.setFromCamera({x:l,y:-M},Ye),Ye.getWorldDirection(Hs),Dm.setFromNormalAndCoplanarPoint(Hs,dl),qu.ray.intersectPlane(Dm,w)}window.addEventListener("pointerdown",function(l){if(ys)return;let M=l.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let w=Zv(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,g());w&&(We.uWelle1.value.set(w.x,w.y,w.z,We.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!xn.aus()&&(xn.start(),ga()),xn.ereignis("welle"))});let Um=e.querySelector(".lw-buehne"),is={w:0,h:0,pr:0,sch:0};function kd(){let l=Um.clientWidth||innerWidth,M=Um.clientHeight||innerHeight,w=l/M,f=se.getPixelRatio(),L=M;c&&is.w===l&&is.pr===f&&is.sch===At&&Math.abs(M-is.h)<is.h*.22&&(L=is.h),(is.w!==l||is.h!==L||is.pr!==f||is.sch!==At)&&(is.w=l,is.h=L,is.pr=f,is.sch=At,se.setSize(l,L,!1),Ao.setPixelRatio(f),Ao.setSize(l,L),wo.setSize(Math.max(2,Math.round(l*f*(c?.5:.75))),Math.max(2,Math.round(L*f*(c?.5:.75))))),Bi.uniforms.uAufl.value.set(l*f,L*f),Ye.aspect=w,ul=w>=1.25?45:x(2*Math.atan(Math.tan(27*Math.PI/180)/w)*180/Math.PI,45,92),Ye.fov=ul,Ye.updateProjectionMatrix();let Y=L*f;We.uSeit.value=w,We.uTanH.value=Math.tan(ul*Math.PI/360),We.uBildPx.value=Y,We.leereGroesse.value=Y*.012,We.staubGroesse.value=Y*.014,We.ideenGroesse.value=Y*.028,We.flussGroesse.value=Y*.01,Bv(),Jn=-1,pl.forEach(K=>{K.breit=0}),typeof yl<"u"&&yl&&yl.groesse&&yl.groesse(w)}let Fm=e.querySelector(".lw-schilder"),pl=[],vc=g();function xc(l,M){let w=document.createElement("span");w.className="lw-schild"+(M?" "+M:""),w.innerHTML=l,Fm&&Fm.appendChild(w);let f={el:w,ort:g(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(L,Y,K){let ce=x(L||0,0,1),te=1;if(f.k=1,ce>.004){vc.copy(f.ort).applyMatrix4(Ye.matrixWorldInverse);let Ae=-vc.z;if(Ae<.3)ce=0;else{ce*=v(f.nah*.5,f.nah,Ae)*(1-v(f.fern*.7,f.fern,Ae)),te=f.fest?1:x(5.5/Ae,f.kMin||.55,f.kMax||1.3),f.zug&&(te*=1-.3*f.zug),f.k=te,vc.applyMatrix4(Ye.projectionMatrix),f.breit||(f.breit=Math.max(w.offsetWidth,f.platz?f.platz.offsetWidth:0)||1);let ve=f.breit*te/2;f.x=f.randX?f.randX>0?innerWidth-16-ve:16+ve:x((vc.x*.5+.5)*innerWidth+(Y||0)+f.seite*(ve+f.luft),ve+10,innerWidth-ve-10),f.y=(-vc.y*.5+.5)*innerHeight+(K||0)+f.hoch,ce*=v(c?112:64,c?150:104,f.y)}}if(ce<=.004){f.da&&(f.da=!1,w.style.opacity="0",w.style.visibility="hidden");return}f.da||(f.da=!0,w.style.visibility="visible"),w.style.opacity=ce.toFixed(3),w.style.transform="translate3d("+f.x.toFixed(1)+"px,"+f.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+te.toFixed(3)+")"}};return pl.push(f),f}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){pl.forEach(l=>{l.breit=0})});let Xu=e.querySelector(".lw-satzpunkt"),ml=Pr.length?Pr[0].el:null,$i=g(),_c=g(),JS=g(),vr=g(),Co=0,QS=0,jS=0,eE=0,Yv=-1,Po=0,tE=0,Nm=0,Bm=0,zm=0,Ka=g(),km=g(),nE=g(),rs=g(),Om=g(),gl=new Vi,Hm=new Vi;function iE(l,M){if(Co<.3)return-1;let w=-1,f=c?38:26;for(let L=0;L<ge;L++){let Y=he[L];if(Y.sx<-900)continue;let K=Math.hypot(Y.sx-l,Y.sy-M);K<f&&(f=K,w=L)}return w}let Kv=null,rE=6,Zu=-9,Od=.5,Hd=2.2,Yu=-1,Vm=0,Vd=!1,Gm=0,Wm=0,sE=null,vl=-9,Gd=-99,Wd=0,qm=.8,$v=.02,Xm=.095,xr=0,Vs=0,Io=0,Ku=Ui,Lo=null,ra=-99,qd=-99,$a=null,Xd=0,Zm=new Vi,Ym=new Vi,Zd=g(),Km=new Vi,yc=0,xl=0,Yd=-9,$m=!1,Mc=g(0,-N,0),bc=0,Sc=0;function Jm(l,M){let w=v(Dt+.05,Dt+.7,l)*(1-v(Vt+.9,St-.45,l));return M.set(Math.sin((l-Dt)*1.9)*om*w,-l,0)}function aE(l,M,w){qu.setFromCamera({x:l/innerWidth*2-1,y:-(M/innerHeight*2-1)},Ye);let f=qu.ray;return Math.abs(f.direction.z)<1e-5?null:w.copy(f.direction).multiplyScalar(-f.origin.z/f.direction.z).add(f.origin)}function Jv(){he.forEach(function(l){Jm(Vt+(St-Vt)*l.g,l.heim).add(l.ab)})}let Ec=xc(_e.funke,c?"lw-marke lw-mittig":"lw-marke");c?Ec.hoch=30:(Ec.seite=1,Ec.luft=20),Ec.wo=function(){return Ec.ort.copy($i),v(G.funke[0]+.001,G.funke[0]+.012,Jn)*(1-v(G.funke[1]-.01,G.funke[1]+.001,Jn))};function $u(l,M){let w=xc(l,"lw-wunsch");return w.kMin=.98,c?(w.seite=M?1:-1,w.luft=-22,w.hoch=-19,w.kMax=1):(w.seite=M?1:-1,w.luft=13,w.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),w}let Qm=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',Qv=_e.fest.slice(),Ju=[];function jv(){let l=Qv.shift();if(!l){let M=_e.versteckt.filter(w=>Ju.indexOf(w)<0);l=M[Math.floor(Math.random()*M.length)]||_e.versteckt[0]}return Ju.push(l),Ju.length>10&&Ju.shift(),l}let ex=[];for(let l=0;l<6;l++){let M=$u("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let w=he[M.pt];M.ort.copy(w.ort);let f=w.sx>=innerWidth/2;return f!==M.rechts&&(M.rechts=f,M.seite=f?1:-1,M.breit=0,c||(M.el.classList.toggle("lw-nach-rechts",f),M.el.classList.toggle("lw-nach-links",!f))),M.a},ex.push(M)}let ur=he.map((l,M)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,M)),Kd=(function(){let l=_e.versteckt.slice();for(let M=l.length-1;M>0;M--){let w=Math.floor(R()*(M+1)),f=l[M];l[M]=l[w],l[w]=f}return _e.fest.concat(l).map(function(M){let w=$u(Qm(M),!0);w.el.classList.add("lw-versteckt"),w.text=M,w.id=null,w.hoch0=w.hoch;let f=null;return w.wo=function(){let L=w.id;return!L||L.lbl<.004?(f=null,w.zug=0,0):(w.ort.copy(L.ort),f===null&&(f=L.sx>=Xr||L.sx<-900,w.seite=c?0:f?1:-1,w.breit=0,c||(w.el.classList.toggle("lw-nach-rechts",f),w.el.classList.toggle("lw-nach-links",!f)),w.el.classList.remove("lw-plopp"),w.el.offsetWidth,w.el.classList.add("lw-plopp")),w.hoch=w.hoch0+(L.schieb||0),w.zug=L.zug||0,L.lbl*(L.dimm===void 0?1:L.dimm)*v(Ms-8,Ms-34,L.sy+w.hoch+12))},w})})(),Qu=()=>Kd.find(l=>!l.id)||Kd.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||Kd.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,M)=>(l.id.seit||0)-(M.id.seit||0))[0];function tx(l){if(l.schild)return!0;let M=Qu();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=l,l.schild=M,l.spruch=M.text,!0):!1}he.forEach(function(l){if(!l.text)return;let M=$u(l.text,l.ab.x>0);if(!l.versteckt){M.wo=function(){return M.ort.copy(l.ort),l.sicht};return}M.el.classList.add("lw-versteckt");let w=null,f=!1;M.wo=function(){if(l.sicht<.004)return f=!1,0;f||(f=!0,M.el.innerHTML=Qm(jv()),M.breit=0),M.ort.copy(l.ort);let L=l.sx>=innerWidth/2;return L!==w&&(w=L,M.seite=L?1:-1,M.breit=0,c||(M.el.classList.toggle("lw-nach-rechts",L),M.el.classList.toggle("lw-nach-links",!L))),l.sicht}});let Xr=0,ya=0,$d=Pr.find(l=>l.ort==="ideen")||null,jm=$d?$d.el.querySelector("h2"):null,Ms=600,nx=["funke","linie","loesungen"].map(l=>Pr.find(M=>M.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function ix(){let l=jm?jm.getBoundingClientRect().top-($d.sicht<.5?innerHeight*.075:0):innerHeight*.74;nx.forEach(M=>{M.s.sicht>.03&&(l=Math.min(l,M.h2.getBoundingClientRect().top))}),Ms=l}function Jd(l,M){let w=innerWidth,f=innerHeight;if(l.sx<-900)return!1;let L=l.schild||Qu(),Y=(L&&(L.breit||L.el.offsetWidth)||230)*x(5.5/Math.max(.5,We.uFokus.value-l.nah),.98,1.3);if(c)return(M?l.vz<.3||l.nah<.35||l.sy<172||l.sy>Ms-60:l.vz<.1||l.sy<120||l.sy>Ms-26)?!1:!(Math.abs(l.sy-19-ya)<32&&Math.abs(x(l.sx,Y/2+10,w-Y/2-10)-Xr)<Y/2+22);if(M){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(f*.69,Ms-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>Ms-30||l.sx<8||l.sx>w-8)return!1;let K=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=Xr;if((K?w-l.sx:l.sx)<13+Y+(M?18:0))return!1;let ce=K?l.sx:l.sx-13-Y,te=K?l.sx+13+Y:l.sx;return!(Math.abs(l.sy-ya)<34&&Xr>ce-26&&Xr<te+26)}function rx(l){let M=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(c)return l.sy>=110&&l.sy<=Ms-26&&l.sx>20&&l.sx<M-20;if(l.sy<80||l.sy>Ms-30||l.sx<8||l.sx>M-8)return!1;let w=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?M-l.sx:l.sx)>=13+w*.9}let eg=new Vi,Qd=g(),tg=g(),wc=g();function sx(l){let M=Po;if(M<.05)return 1.5;tg.set(rs.x/M,rs.y/M,0),Qd.copy(l.weit).applyQuaternion(gl);let w=innerHeight/(2*Math.tan(Ye.fov*Math.PI/360)),f=We.uFokus.value,L=Math.max(.01,Qd.length()),Y=0;for(let K=1;K<=6;K++){let ce=K*.25;eg.setFromAxisAngle(tg,M*ce),wc.copy(Qd).applyQuaternion(eg);let te=w/Math.max(1,f-wc.z),Ae=Xr+wc.x*te,ve=ya-wc.y*te;if(wc.z/L<.06||ve<96||ve>Ms-36||Ae<40||Ae>innerWidth-40)break;Y=ce}return Y}function ax(l){let M=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>Ms-56)return!1;if(c)return!0;let w=l.schild||Qu(),f=(w&&(w.breit||w.el.offsetWidth)||230)*1.06,L=l.sx>=Xr;if((L?M-l.sx:l.sx)<13+f+10)return!1;let Y=L?l.sx:l.sx-13-f,K=L?l.sx+13+f:l.sx;return!(Math.abs(l.sy-ya)<34&&Xr>Y-26&&Xr<K+26)}function ox(l){let M=l.schild||Qu(),w=(M&&M.breit||230)*1.1,f=l.sx>=Xr,L=c?x(l.sx,w/2+10,innerWidth-w/2-10)-w/2:f?l.sx:l.sx-15-w,Y=L+w+(c?0:15),K=l.sy+(c?-19:0);for(let ce=0;ce<ur.length;ce++){let te=he[ur[ce]];if(te===l||!(te.zeigen&&te.t===0||te.lbl>.02)||te.sx<-900)continue;if(Math.abs(te.sy-l.sy)<26&&Math.abs(te.sx-l.sx)<70)return!1;let Ae=te.schild;if(!Ae)continue;let ve=(Ae.breit||230)*(Ae.k||1)/2,xe=Ae.da?Ae.x:te.sx+(Ae.seite||0)*(ve+13),Xe=Ae.da?Ae.y:te.sy;if(Math.abs(Xe-K)<42&&L<xe+ve+16&&Y>xe-ve-16)return!1}return!0}function ng(l){let M=l.schild;if(!M||l.sx<-900)return 0;let w=(M.breit||230)*(M.k||1)/2,f=(M.seite||0)*(w+(M.luft||13));for(let L=0;L<ur.length;L++){let Y=he[ur[L]];if(Y===l||!(Y.lbl>.03)||!Y.schild||!Y.schild.da)continue;let K=Y.schild,ce=K.breit*(K.k||1)/2;for(let te=1;te<=5;te++){let Ae=te/6,ve=l.sx+(Xr-l.sx)*Ae+f,xe=l.sy+(ya-l.sy)*Ae+(M.hoch||0);if(Math.abs(ve-K.x)<w+ce+10&&Math.abs(xe-K.y)<30)return 0}}return 1}bi.forEach(function(l,M){let w=$u(l.text,l.seite>0),f=ft(M),L=M===0,Y=M===de-1;w.el.classList.add("lw-antwort","lw-zufluss"),l.schild=w,c?(w.randX=l.seite,w.hoch=-34,w.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(w.luft=6,w.hoch=2),w.wo=function(){let K=We.uFront.value,ce=K-f;return!(Jn>G.zuend)||ce<-ze-Be||ce>1.6?0:(w.ort.copy(l.p[0]),c?(L?v(-ze+.05,-ze+.3,ce):v(-Be-.02,-Be+.08,ce))*(1-(Y?v(.25,.5,ce):v(-.08,.02,ce))):v(-ze,-ze+.28,ce)*(1-v(.9,1.3,ce)))}});let lx=1.9,ig=.14,cx=.96,ux=2.2,rg=.995,jd=l=>rg-Xm-l*$v,sg=-9,ag=0;function hx(l,M,w){let f=Math.tan(Ye.fov*Math.PI/360),L=x(w,Dt,bt);Jm(L,_c),Ye.getWorldDirection(Hs);let Y=2*Math.max(.5,vr.copy(_c).sub(Ye.position).dot(Hs))*f/innerHeight,K=1-v(Vt+.9,St-.45,L);_c.x+=ta*20*Y*K*Ro,_c.y-=va*12*Y*K*Ro,$i.copy(_c),Ji.copy($i).project(Ye),Xr=(Ji.x*.5+.5)*innerWidth,ya=(-Ji.y*.5+.5)*innerHeight;let ce=za.material.uniforms,te=1,Ae=0,ve=2.4,xe=M*.045/G.auftakt,Xe=Math.exp(-Math.pow((xe-.036)/.0055,2));Wm<.034&&xe>=.034&&xe<.05&&er>0&&(xn.ereignis("zuenden"),Zu=Kt,Od=Kt*7.31%1),Wm=xe,xe<.05?(te=v(.031,.037,xe),Ae=0,ve=2.4,Xu&&(Xu.style.opacity=(1-v(.016,.025,xe)).toFixed(3)),ml&&(ml.style.setProperty("--lw-weg",v(.004,.026,xe).toFixed(3)),ml.style.setProperty("--lw-fort",v(.002,.012,xe).toFixed(3))),Vd=!1):Vd||(Vd=!0,Xu&&(Xu.style.opacity="0"),ml&&(ml.style.setProperty("--lw-weg","1"),ml.style.setProperty("--lw-fort","1")));let qe=(w-Vt)/(St-Vt),nt=me(M),tt=nt>0&&M<ke;Wd=qe;let Re=!tt&&M>=ke?ge:0,vt=0,Dn=0,Bt=0,ht=!1;{let on=x((M-G.ring[0])/(G.ring[1]-G.ring[0]),0,1);Io=1-(1-on)*(1-on)*(1-on)}{let on=x((M-G.eng[0])/(G.zuend-G.eng[0]),0,1);xr=on*on*(.55+.45*on)}if(Vs=v(G.zuend-.003,G.zuend+.0015,M),Ku=(zs+(Ui-zs)*Math.pow(1-xr,1.25))*(.1+.9*Io),tt){let on=We.uZug.value*.18/(St-Vt),ln=v(.03,.4,Math.abs(We.uZug.value)),Un=v(.3,1,nt)*(1-v(ke-.0035,ke-4e-4,M));Co=v(Ze[0],Ze[1],qe)*(1-v(Ze[2],Ze[3],qe));{let Qn=Za?qa-Nm:0,Fe=Za?Xa-Bm:0;Nm=qa,Bm=Xa;let B=Math.abs(Qn)<.4&&Math.abs(Fe)<.4?1:0,Ce=1-Math.exp(-l*5),Je=Math.max(l,.008),Yn=1-Math.exp(-l*9);bc+=(qa-bc)*Yn,Sc+=(Xa-Sc)*Yn;let dn=Math.max(Math.abs(bc),Math.abs(Sc)),hi=Math.hypot(bc,Sc)||1,Xt=lx*Math.pow(x((dn-ig)/(cx-ig),0,1),ux)*Ro*(Nd?1:0),Li=(-(Qn/Je)*1.35*B-bc/hi*Xt-gc*1+(c?.3:.03))*Un,sr=(-(Fe/Je)*1.35*B-Sc/hi*Xt-x(er*22,-.5,.5)*Un*(1-v(.45,.62,qe)))*Un;rs.x+=(sr-rs.x)*Ce,rs.y+=(Li-rs.y)*Ce;{let Vn=Math.hypot(rs.x,rs.y);Vn>3.4&&rs.multiplyScalar(3.4/Vn)}let tr=Math.hypot(rs.x,rs.y);tr>1e-5&&(Om.set(rs.x/tr,rs.y/tr,0),Hm.setFromAxisAngle(Om,tr*l),gl.premultiply(Hm).normalize(),zm+=tr*l),Po=tr}Ye.getWorldDirection(Hs),km.copy(Ye.position).sub($i).normalize(),Zd.set(0,-w,0),Zm.copy(Km).invert().premultiply(Ja),Km.copy(Ja);let $t=re;for(let Qn=0;Qn<ge;Qn++){let Fe=he[Qn],B=x((qe-(Fe.g-Fe.reise))/Fe.reise,0,1);B>0&&!Fe.los&&(Fe.flugMit=!!(Fe.zeigen&&Fe.schild));let Ce=B>0&&Fe.flugMit,Je=Ce?B*(.55+.45*B):B*B*(.3+.7*B);if(Fe.eFlug=Je,B>0&&B<1){(Fe.eAlt===null||Fe.eAlt===void 0)&&(Fe.eAlt=Je,Fe.ev=0,Fe.bew=0);let Vn=(Je-Fe.eAlt)/Math.max(l,.001),Ri=Math.sign(Fe.ev)*v(.05,.25,Math.abs(Fe.ev));Fe.eAlt=Je,Fe.ev+=(Vn-Fe.ev)*(1-Math.exp(-l*6)),Fe.bew+=(Ri-Fe.bew)*(1-Math.exp(-l*(Ri*Fe.bew>=0&&Math.abs(Ri)>Math.abs(Fe.bew)?7:4.5)))}else Fe.eAlt=null,Fe.ev=0,Fe.bew=0;let Yn=v(Fe.geb,Fe.geb+.26,nt);Fe.eb=Yn;let dn=.8+.2*Math.sin(Kt*(.45+Fe.k%.9)+Fe.k)+.55*Math.pow(Math.max(0,Math.sin(Kt*(.11+Fe.k*7.7%.09)+Fe.k*3.1)),60),hi=Yn*(1-v(.88,1,B)),Xt=.024*(1-Je);if(Ka.copy(Fe.heim),!Fe.text||Fe.versteckt){Ji.copy($i).addScaledVector(Fe.weit,1+.6*(1-Yn)*(1-Yn)),Ka.lerp(Ji,Co);let Vn=Fe.weit.dot(km),Ri=Vn/Math.max(.01,Fe.weit.length());Fe.dvz=(Fe.dvz||0)+((Ri-(Fe.vz||0))/Math.max(l,.001)-(Fe.dvz||0))*(1-Math.exp(-l*4)),Fe.vz=Ri,Fe.nah=Vn}if(B>0){if(Fe.los||(Fe.los=g().copy(Ka),Fe.tVor=B,Fe.tBew=Kt,B<.7&&(Fe.flugMit||Fe.hell>1.2)&&(Fe.schweif=Me())),B>Fe.tVor+1e-6&&(Fe.tBew=Kt),Ce){let Vn=v(0,.4,B)*x((B-Fe.tVor)/Math.max(l,.001)/.25,0,1);Vn>.001&&(Ym.identity().slerp(Zm,Vn),Fe.los.sub(Zd).applyQuaternion(Ym).add(Zd))}Fe.tVor=B,Ka.copy(Fe.los)}else Fe.los=null,Fe.flugMit=!1;if((B<=0||B>=1)&&Fe.schweif>=0){let Vn=Fe.schweif*(Z+1)*2;for(let Ri=0;Ri<(Z+1)*2;Ri++)$t.aa[Vn+Ri]=0;De(Fe)}Fe.t=B;let Li=Math.exp(-Math.max(0,Kt-Fe.klick)*1.6),sr=x(B-on/Fe.reise,0,1);Fe.ort.set(Ka.x+Math.sin(Kt*.33+Fe.k)*Xt,Ka.y+Math.sin(Kt*.29+Fe.k*1.7)*Xt,Ka.z).lerp($i,Je);{let Vn=Ce?sr*(.55+.45*sr):sr*sr*(.3+.7*sr);vr.copy(Ka).lerp($i,Vn)}if(Fe.schweif>=0&&Fe.los){let Vn=Math.abs(Fe.bew||0),Ri=(Fe.bew||0)<0,cn=(Ce?.24:.17)*v(0,.7,Vn),we=hi*v(0,.09,B)*(1-v(.8,.97,B))*(Ce?.62:.2*Math.min(1.5,Fe.hell))*v(0,.45,Vn),Ie=(Ce?7.5:4.2)*(c?.8:1);Ma.copy($i).sub(Fe.los).normalize();for(let Le=0;Le<=Z;Le++){let Tn=(Fe.schweif*(Z+1)+Le)*2,fi=Le*cn/Z,yr=Ri?Math.min(1,Je+fi):Math.max(0,Je-fi);Ji.copy(Fe.los).lerp($i,yr),$t.pos.set([Ji.x,Ji.y,Ji.z,Ji.x,Ji.y,Ji.z],Tn*3),$t.tan.set([Ma.x,Ma.y,Ma.z,Ma.x,Ma.y,Ma.z],Tn*3),$t.aa[Tn]=$t.aa[Tn+1]=(Ri?Je+fi<1:Je>fi)?we:0,$t.bb[Tn]=$t.bb[Tn+1]=Ie*(1-.82*Le/Z)}ht=!0}hi>.05?(Ji.copy(Fe.ort).project(Ye),Fe.sx=(Ji.x*.5+.5)*innerWidth,Fe.sy=(-Ji.y*.5+.5)*innerHeight):Fe.sx=-999,Fe.hov=Fe.lbl,bn.set([Fe.ort.x,Fe.ort.y,Fe.ort.z,vr.x,vr.y,vr.z],Qn*6);let tr=Fe.schweif>=0&&B>0?v(0,.12,B)*v(0,.5,Math.abs(Fe.bew||0)):0;an[Qn*2]=hi*Fe.hell*(dn+1.3*Je)*(1+1.4*Fe.hov+2.2*Li+(Ce?.9:.5)*tr),an[Qn*2+1]=hi*Fe.hell*(B>0&&B<1?1:0)*ln*(Fe.schweif>=0?.35:1),wn[Qn*2]=Fe.gr*(1+.6*Fe.hov+.9*Li+(Ce?.35:.15)*tr),Fn[Qn*2]=Fn[Qn*2+1]=Math.min(1,Fe.hov*1.6+(Ce?1:0)),Fe.sicht=Fe.versteckt?Fe.hov*hi:v(Fe.auf,Fe.auf+.07,qe)*(1-v(.55,.92,B)),Re+=v(0,.028,qe-Fe.g);{let Vn=(qe-Fe.g)/.06;Vn>0&&Vn<1&&(vt+=Math.sin(Vn*Math.PI)*(1-Vn))}qe>=Fe.g&&Dn++,B>=.94&&Bt++}vt=Math.min(vt,1.1),xl+=(vt-xl)*(1-Math.exp(-l*5)),vt=xl;{let Qn=c?2:6,Fe=1-Math.exp(-l*7),B=qe>qm,Ce=innerWidth,Je=Po<.5,Yn=Je?1.5:.7;ix(),qe<qm-.02&&he.forEach(cn=>{cn.fin=!1}),ur.forEach(cn=>{let we=he[cn];we.t>=.985?we.zeigen&&(we.zeigen=!1,we.sperre=Kt+2):we.t>0&&we.t<.9&&er<0&&we.flugMit&&!we.zeigen&&we.schild&&we.schild.id===we?(we.zeigen=!0,we.seit=Kt,we.dimm=1):we.zeigen&&we.t===0&&!(B&&we.fin?we.sx>0&&we.sx<Ce&&we.sy>60&&we.sy<Ms-24&&we.vz>-.3:Kt-we.seit<Yn?rx(we):Jd(we,!1))&&(we.zeigen=!1,we.fin=!1,we.sperre=Kt+1.2)}),qe<vl-.02&&(vl=-9);let dn=-1,hi=9;for(let cn=0;cn<ge;cn++){let we=he[cn],Ie=we.g-we.reise;we.t===0&&Ie>qe&&Ie<hi&&(hi=Ie,dn=cn)}let Xt=(cn,we)=>ng(he[we])-ng(he[cn])||he[cn].seit-he[we].seit,Li=cn=>!ur.some(we=>he[we].fin&&he[we].finPlatz===cn&&(he[we].zeigen||he[we].t>0&&he[we].t<1));if(B){let cn=ur.filter(we=>{let Ie=he[we];return Ie.zeigen&&Ie.t===0&&!Ie.fin}).sort(Xt);for(let we=cn.length-1;we>=0;we--){let Ie=he[cn[we]],Le=0;for(;Le<Qn&&!(Li(Le)&&jd(Le)>=qe+.003);)Le++;let Tn=Le<Qn?jd(Le):qe+.003,fi=Math.min(Xm,rg-Tn);if(fi<.03){Ie.zeigen=!1;continue}Ie.g=Tn+fi,Ie.reise=fi,Ie.fin=!0,Ie.finPlatz=Le<Qn?Le:-1}}else if(dn>=0&&!he[dn].zeigen&&hi-qe<.03&&er>0&&hi-vl>.055){let cn=ur.filter(Ie=>he[Ie].t>0&&he[Ie].t<.985&&he[Ie].flugMit&&he[Ie].schild).map(Ie=>he[Ie].schild.seite),we=ur.filter(Ie=>{let Le=he[Ie];return Le.zeigen&&Le.t===0&&Le.lbl>.5&&Kt-Le.seit>.9&&(c?!cn.length:cn.indexOf(Le.schild.seite)<0)}).sort(Xt)[0];if(we!==void 0){let Ie=he[dn],Le=he[we];[Ie.g,Le.g]=[Le.g,Ie.g],[Ie.reise,Le.reise]=[Le.reise,Ie.reise],Le.reise=.17,Le.g=hi+.17,vl=hi}}let sr=ur.filter(cn=>{let we=he[cn];return we.zeigen&&we.t===0||we.lbl>.02&&(!c||we.t===0)}).length,tr=Je?nt<.95?.4:.22:.14,Vn=!B;if(B)for(let cn=0;cn<Qn;cn++)Li(cn)&&jd(cn)>=qe+.03&&(Vn=!0);let Ri=B&&!Vn&&sr<2;if(Ri&&(Vn=!0),sr<Qn&&Vn&&nt>.2&&Kt-Yd>tr){let cn=ur.filter(we=>{let Ie=he[we];return!Ie.zeigen&&Ie.t===0&&Ie.eb>.55&&!(Ie.sperre>Kt)&&(B&&!Ri||Ie.g-Ie.reise-qe>(Ri?.015:.035))&&(Je?Jd(Ie,!0):ax(Ie)&&(Ie.dauer=sx(Ie))>=(sr<2?.5:.75))}).sort((we,Ie)=>Je?he[Ie].nah-he[we].nah:he[Ie].dauer-he[we].dauer||he[Ie].nah-he[we].nah);for(let we=0;we<cn.length&&sr<Qn&&Kt-Yd>tr;we++){let Ie=he[cn[we]];if(ox(Ie)&&tx(Ie)&&(Ie.zeigen=!0,Ie.seit=Kt,Ie.schieb=0,Ie.dimm=1,Ie.fin=Ri,Ie.finPlatz=-1,Ie.vzMin=Je?.1:-.02,sr++,Yd=Kt,Po>.2&&Kt-sg>.28&&(sg=Kt,xn.ereignis("tipp",cn[we])),!B)){let Le=null;for(let Tn=0;Tn<ge;Tn++){let fi=he[Tn];!fi.zeigen&&fi.t===0&&(!Le||fi.g-fi.reise>Le.g-Le.reise)&&(Le=fi)}Le&&Le.g-Le.reise>Ie.g-Ie.reise&&([Ie.g,Le.g]=[Le.g,Ie.g],[Ie.reise,Le.reise]=[Le.reise,Ie.reise])}}}he.forEach(cn=>{cn.vorn=0}),ur.forEach(cn=>{let we=he[cn];we.dimmZ=1,we.schiebZ=0});{let cn=ur.filter(we=>he[we].lbl>.03&&he[we].schild&&he[we].schild.da);cn.forEach(we=>{let Ie=he[we],Le=Ie.schild,Tn=Le.breit*(Le.k||1)/2+14,fi=11*(Le.k||1)+14;Math.abs(Xr-Le.x)<Tn&&Math.abs(ya-Le.y)<fi&&(Ie.dimmZ=0,Ie.t>0&&(Ie.wegF=!0))});for(let we=0;we<cn.length;we++)for(let Ie=we+1;Ie<cn.length;Ie++){let Le=he[cn[we]],Tn=he[cn[Ie]],fi=Le.schild,yr=Tn.schild,gn=fi.y-(Le.schieb||0),Ft=yr.y-(Tn.schieb||0),Qt=Le.t>0&&Kt-(Le.tBew||-9)<.4,Ve=Tn.t>0&&Kt-(Tn.tBew||-9)<.4,Ke=Qt||Ve;if(Math.abs(fi.x-yr.x)>(fi.breit*(fi.k||1)+yr.breit*(yr.k||1))/2+(Ke?34:12)||Math.abs(gn-Ft)>=(Ke?62:44))continue;if(Ke){(Qt&&Ve?Le.t>Tn.t?Le:Tn:Qt?Tn:Le).dimmZ=0;continue}let Ne=(44-Math.abs(gn-Ft))/2,it=gn<=Ft?Le:Tn,Pt=it===Le?Tn:Le;if(it.schiebZ-=Ne,Pt.schiebZ+=Ne,Math.abs(fi.y-yr.y)<(Je?21:34)&&Math.abs(fi.x-yr.x)<(fi.breit*(fi.k||1)+yr.breit*(yr.k||1))/2+(Je?-4:10)){let at=Le.seit>Tn.seit?Le:Tn;at.dimmZ=0,Je||(at.dimm=Math.min(at.dimm===void 0?1:at.dimm,.5))}}ur.forEach(we=>{let Ie=he[we];Ie.t>0&&Ie.wegF?Ie.dimmZ=0:Ie.t===0&&(Ie.wegF=!1)})}yc=0,ur.forEach(cn=>{let we=he[cn];we.dimm=(we.dimm===void 0?1:we.dimm)+(we.dimmZ-(we.dimm===void 0?1:we.dimm))*(1-Math.exp(-l*(we.dimmZ<we.dimm?15:9))),we.schieb=(we.schieb||0)+(we.schiebZ-(we.schieb||0))*(1-Math.exp(-l*5));let Ie=we.zeigen?(we.t>0?1:we.fin?v(-.35,-.05,we.vz):v(we.vzMin===void 0?.1:we.vzMin,(we.vzMin===void 0?.1:we.vzMin)+.2,we.vz))*v(.3,.7,Co):0;if(we.lbl+=(Ie-we.lbl)*Fe,we.t>0){let Le=we.sx>-900?Math.hypot(we.sx-Xr,we.sy-ya):0;(we.d0===null||we.d0===void 0)&&(we.d0=Math.max(Le,40));let Tn=Math.min(v(.08,.26,Le/we.d0),v(22,58,Le))*(1-v(.9,.975,we.t));Tn*=1-v(.15,.5,vr.copy(we.ort).distanceTo(Ye.position)-$i.distanceTo(Ye.position)),we.lbl=Math.min(we.lbl,Tn),we.zug=1-Tn}else we.d0=null,we.zug=0;we.vorn=we.lbl,we.zeigen&&we.t>0&&(we.mit=!0),we.mit&&we.t<.985&&(yc=Math.max(yc,v(.8,.985,we.t))),we.mit&&we.t>=.95?(we.mit=!1,er>0&&!we.wTon&&(we.wTon=!0,Gd=Kt,xn.ereignis("wunsch",cn))):we.t===0&&(we.mit=!1,we.wTon=!1)})}kt.attributes.position.needsUpdate=!0,kt.attributes.aA.needsUpdate=!0,kt.attributes.aG.needsUpdate=!0,kt.attributes.aS.needsUpdate=!0,Si.striche.material.uniforms.uStrich.value=ln,(ht||$t.m.visible)&&["position","aTan","aA","aB"].forEach(Qn=>{$t.g.attributes[Qn].needsUpdate=!0}),$t.m.visible=ht,Bt>Yu&&Yu>=0&&er>0&&Kt-Vm>.075&&(Vm=Kt,xn.ereignis("idee",Bt/ge)),Yu=Bt}else Yu=qe<=-.02?0:ge,Co=0,Yv=-1,vl=-9,yc=0,Po=0,rs.set(0,0,0),xl*=Math.exp(-l*1.6),M<ke&&(xl=0),vt=xl,re.m.visible&&(re.m.visible=!1,re.aa.fill(0),he.forEach(De)),ur.forEach(on=>{let ln=he[on];ln.zeigen=!1,ln.lbl=0,ln.mit=!1,ln.zug=0});Si.punkte.visible=Si.striche.visible=tt;{let on=tt&&Co>.5&&!c;on!==$m&&($m=on,i.classList.toggle("lw-o-wolke",on))}Lo!==null&&Lo<G.ring[0]&&M>=G.ring[0]&&M<G.eng[0]&&er>0&&(qd=Kt,xn.ereignis("ring")),Lo!==null&&Lo<G.eng[0]+.003&&M>=G.eng[0]+.003&&er>0&&xn.ereignis("enger"),Lo!==null&&Lo<G.zuend&&M>=G.zuend&&er>0&&(ra=Kt,We.uWelle0.value.set(Mc.x,Mc.y,Mc.z,Kt),xn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Lo=M;let Mt=Kt-ra,Ot=ra>0&&Mt>=0&&Mt<4,Rt=Ot?(1-Math.exp(-Mt*30))*Math.exp(-Mt*3):0,Ee=Kt-qd,fn=qd>0&&Ee>=0&&Ee<3&&M<G.zuend?(1-Math.exp(-Ee*20))*Math.exp(-Ee*2.4):0,Lt=Zn.material.uniforms;Zn.visible=Io>.002&&Vs<1&&M<G.zuend+.004,Zn.visible&&(Zn.position.copy($i),Lt.uR.value=Ku,Lt.uB.value=(c?.019:.0165)*(1-.4*xr)+.005,Lt.uA.value=v(0,.22,Io)*(.8+2*xr*xr+.55*fn)*(1-Vs),Lt.uEng.value=xr,Lt.uInnen.value=.1*Io+1.25*Math.pow(xr,1.5));let Nn=Fi.material.uniforms;if(Fi.visible=Ot||xr>.02&&Vs<1,Fi.visible){let on=Ot?Mc:$i,ln=2*Math.max(.5,vr.copy(on).sub(Ye.position).dot(Hs))*f/innerHeight;Fi.position.copy(on),Nn.uPx.value=c?620:900,Fi.scale.setScalar(Nn.uPx.value*ln),Nn.uA.value=Ot?Mt:-1,Nn.uEng.value=xr*xr*(1-Vs)}if(Ni.visible=Ot&&Mt<1,Ni.visible){let on=Ni.material.uniforms;Ni.position.copy(Mc),on.uR.value=.1+(c?2.4:3.2)*(1-Math.exp(-Mt*4.5)),on.uB.value=.012+.03*Mt,on.uA.value=Math.exp(-Mt*5.5)*.55*(1-Math.exp(-Mt*40))}let $e=jt.material.uniforms,Sn=M>G.zuend,yn=0,gi=-1,Mn=0,En=0;if(a&&(Xd+=(($a===null?0:(w-$a)/Math.max(l,.004))-Xd)*(1-Math.exp(-l*9))),bi.forEach(function(on,ln){let Un=ft(ln),$t=Sn?x((w-(Un-ze))/ze,0,1):0;on.z.set($t*$t*(3-2*$t)*.55+$t*.45,v(Un+.05,Un+1.05,w),v(Un-ze+.3,Un-.2,w)*(1-v(Un+.9,Un+2.7,w)),Sn?v(Un-ze,Un-ze+.32,w):0);let Qn=a?Un-(on.vor||0):Un,Fe=Sn?v(Qn,Qn+.32,w):0;if(yn+=Fe,a){if(w<Qn-.3||!Sn)on.tonDa=!1,on.blitzZeit=-99,on.tAn=-99;else if(!on.tonDa)if($a!==null&&$a<Qn&&er>0){let hi=Math.min(Xd,(w-$a)/Math.max(l,.004)*1.5),Xt=w>=Qn?0:hi>1e-4?(Qn-w)/hi:9;if(Xt<.11){let Li=xn.muendung?xn.muendung(ln,Xt):null;(Li!==null||Xt===0)&&(on.tonDa=!0,on.blitzZeit=Kt+(Li||0),on.tAn=-99)}}else w>=Qn&&(on.tonDa=!0)}else $a!==null&&$a<Un&&w>=Un&&er>0&&Sn?(on.blitzZeit=Kt,on.tAn=-99,xn.ereignis("muendung",ln)):w<Un-.05&&(on.blitzZeit=-99,on.tAn=-99);let B=Kt-on.blitzZeit,Ce=on.blitzZeit>0&&B>=0&&B<4,Je=Ce?Math.exp(-B*2.1)*(1-Math.exp(-B*16)):0,Yn=a&&on.pT?-on.pT.y:Un-Oe,dn=Ce?Yn+B*2.6:99;if(on.blitz=Sn?.45*Math.exp(-Math.pow((w-Qn)/.38,2))+.9*Je:0,Ce&&dn>=w-.05&&on.tAn<0&&(on.tAn=Kt),$e.uKom.value[ln].set(Yn,Fe,dn,Ce?Math.exp(-B*.9)*(1-Math.exp(-B*25))*(1-v(w-.1,w+.3,dn))*1.1:0),on.tAn>0){let hi=Kt-on.tAn;hi<2.5&&(En=Math.max(En,(1-Math.exp(-hi*14))*Math.exp(-hi*2.4)))}on.blitz>Mn&&(Mn=on.blitz,gi=ln)}),$a=w,yi.visible=Sn&&w>ft(0)-ze-.05&&w<ft(de-1)+2.8,Wr.visible=Mn>.01,Wr.visible){let on=bi[gi],ln=a&&on.pT?on.pT:on.p[3],Un=Wr.material.uniforms,$t=2*Math.max(.5,vr.copy(ln).sub(Ye.position).dot(Hs))*f/innerHeight;Un.uStark.value=Math.min(.9,.75*Mn),Un.uUnruhe.value=.15,Un.uGlimm.value=0,Un.uSplit.value.set(9,0),Un.uBunt.value=0,Un.uWeich.value=1,So(Wr,ln,1.4+1.4*Mn,(15+26*Mn)*(c?.7:1),$t)}let Ei=2*Math.max(.5,Math.hypot(Ye.position.x,Ye.position.z))*f/innerHeight;jt.visible=M>=G.zuend-.001&&w>N+.005&&w<30,jt.visible&&($e.uKern.value=(c?1.3:1.55)*Ei,$e.uEnde.value=w,$e.uAn.value=1,$e.uZuend.value=Ot?Math.exp(-Mt*5)*.6:0,$e.uBreit.value=Math.min(1.8,(($e.uKern.value*(1+de*$e.uSchritt.value)*2.7+2*Ei)*2+4*Ei)*2.8*3.4));let Qi=Re/ge,Yr=v(N,O,w),Kr=1-v(.5,.9,Qi),wi=Math.abs(er);Hd-=l,(Hd<=0||wi>.02&&Gm<=.02&&Kt-Zu>.7)&&Kr>0&&te>.9&&(Zu=Kt,Od=Kt*7.31%1,Hd=3+Kt*3.7%1*1.4),Gm=wi;let ss=Kt-Zu;ce.uSplit.value.set(Kr>0?ss:9,Od);let _r=Kt-Gd,sn=Math.max(yc,_r>=0&&_r<3.5?Math.exp(-_r*2.3):0)*1.45;ce.uGlimm.value=(Math.exp(-ss*5)*.55+Math.min(.6,wi*7))*(.35+.65*Kr)+vt*.7+We.uPuls.value*.5+Xe*1.4+sn*1.05+fn*.9+xr*xr*(1-Vs)*.8+Rt*1.2+En*.9,ce.uGlimm.value+=.7*v(.92,1,Qi)*(1-Vs),ce.uUnruhe.value=(1-.62*Qi)*(1-.5*Yr)+xr*(1-Vs)*.5,ce.uFlach.value=Ae,ce.uStark.value=te*(1-v(-.2,4,w)*.85);let as=v(G.zuend-.0015,G.zuend+.0025,M),bs=1-.5*Math.pow(xr,1.4),hr=v(.92,1,Qi)*(1-as),Gs=(xe<.05?ve:2.4+4.6*Qi+.6*Yr+vt*.9)*(1+.9*Xe+.36*sn+.3*fn+.25*En),rr=(13+37*Qi+14*Yr)*(1+vt*.12+1.5*Xe+.42*sn+.3*fn+.18*En)*(c?.65:1)*bs*(1+.3*hr),aa=(2.2+.22*yn)*(1+.35*En)*(c?.85:1),en=(13+1.6*yn)*(1+.45*En+.35*Rt)*(c?.75:1);So(za,$i,Gs+(aa-Gs)*as,rr+(en-rr)*as,Y),za.visible=ce.uStark.value>.002,ce.uWarm.value=v(0,.3,Qi)*(1-as)*(1-.6*xr),We.uFunkeL.value.set($i.x,$i.y,$i.z,ce.uStark.value*(.6+.9*Qi+.5*fn+.5*xr*(1-Vs)+1.6*Rt+.6*En)),We.uRingL.value.set($i.x,$i.y,$i.z,Ku),We.uRingHell.value=Zn.visible?v(0,.5,Io)*(.35+2*xr)*(1-Vs):0,We.uStrahlL.value.set(N,w,jt.visible?(.42+.085*yn)*(1+1.5*Rt):0,$e.uKern.value*(1+$e.uSchritt.value*yn)*2.7+2*Ei),ag=yn}rt.forEach(function(l){let M=l.b/2+.04,w=l.h/2+.04,f=[],L=[];[[0,w,M,w,0,.25],[M,w,M,-w,.25,.7],[M,-w,0,-w,.7,1]].forEach(ce=>{[1,-1].forEach(te=>{f.push(ce[0]*te,ce[1],0,ce[2]*te,ce[3],0),L.push(ce[4],ce[5])})});let Y=new ai;Y.setAttribute("position",new si(f,3)),Y.setAttribute("aL",new si(L,1));let K=new Ks(Y,To.material.clone());K.renderOrder=16,K.frustumCulled=!1,l.gruppe.add(K),l.rahmen=K.material.uniforms});let og=_e.farben.map(function(l,M){let w=xc("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");w.fest=!0,w.platz=w.el.querySelector("i"),w.platzA=-1,w.sicht=0;let f={};return W(Ge(M)).getRGB(f,qi),w.el.style.setProperty("--lw-f","rgb("+[f.r,f.g,f.b].map(L=>Math.round((L*.42+.58)*255)).join(",")+")"),w.wo=function(){return w.sicht},w}),_l=[],ep=[],lg=new Float32Array(fe),tp=new Float32Array(fe),np=g(),ju=g(),Ji=g(),Ma=g();for(let l=0;l<fe;l++)_l.push(g()),ep.push({x:0,y:0,w:0});let Tc=new ai,cg=new Float32Array(fe*6),ip=new Float32Array(fe*2);Tc.setAttribute("position",new nn(cg,3).setUsage(Us)),Tc.setAttribute("aA",new nn(ip,1).setUsage(Us));let eh=new Ks(Tc,new In(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},It)));eh.frustumCulled=!1,eh.renderOrder=5,ut.add(eh);let rp=-1,ug=0,th=1.4,nh=null;function hg(){let l=Math.tan(ul*Math.PI/360),M=Ye.aspect<.8;!nh&&Ga&&(nh=Ga.closest(".lw-text"));let w=nh?nh.offsetTop:0;return(w>20?1-2*Math.max(M?120:96,w-(M?26:58))/innerHeight:M?.7:.53)*6.2*l}function fx(l,M){let w=Math.tan(Ye.fov*Math.PI/360),[f,L]=rt,Y=qn,K=M>4.7&&M<L.oben_s-3||!!Y&&M>L.unten_s+4.6&&M<Y.oben_s-2.4,ce=je&&!c?v(gt+.62,gt+.9,M)*(1-v(gt+1.9,gt+2.3,M)):0;if(K){Ye.getWorldDirection(Hs),np.setFromMatrixColumn(Ye.matrixWorld,0),ju.setFromMatrixColumn(Ye.matrixWorld,1);let xe=0;for(let nt=0;nt<fe;nt++){let tt=ep[nt];Ut(nt,M,Bs,_l[nt],Ma),tt.w=2*Math.max(.5,vr.copy(_l[nt]).sub(Ye.position).dot(Hs))*w/innerHeight,vr.copy(_l[nt]).project(Ye),tt.x=(vr.x*.5+.5)*innerWidth,tt.y=(-vr.y*.5+.5)*innerHeight,xe=Math.max(xe,tt.y),Ut(nt,M+.85,Bs,Ji,Ma),Ji.project(Ye),lg[nt]=(Ji.x*.5+.5)*innerWidth}let Xe=xe+(c?46:70);for(let nt=0;nt<fe;nt++)tp[nt]=x(lg[nt],70,innerWidth-70);let qe=1-v(gt+2.6,gt+4.2,M);for(let nt=0;nt<fe;nt++){let tt=og[nt],Re=ep[nt],vt=le(nt),Dn=c?4.9+.5*nt:5+.29*nt,Bt,ht;if(c)Bt=v(vt-.83,vt-.63,M)*(nt<fe-1?1-v(vt-.05,vt+.13,M):1-v(vt+.35,vt+.7,M)),ht=v(vt-.83,vt-.63,M);else{Bt=v(vt-.95,vt-.45,M)*qe,ht=v(vt-.4,vt-.15,M)*(nt<fe-1?1-v(vt+zt-.65,vt+zt-.42,M):je?1-v(gt+.3,gt+.5,M):1)*(1-v(gt+1.6,gt+2.6,M)),ht=Math.max(ht,ce);let Ee=x(Math.round((M-Wt)/zt),0,fe-1),fn=v(Wt-1.2,Wt-.7,M)*(1-v(gt+(je?.3:.4),gt+(je?.7:1.2),M));nt!==Ee&&(Bt*=1-.55*fn)}let Mt=nt===f.leit?f:L,Ot=nt===f.leit?v(ir+.05,ir+1.05,M)*(1-v(f.oben_s-3.9,f.oben_s-2.7,M)):nt===L.leit?v(f.unten_s+5.2,f.unten_s+6.2,M)*(1-v(L.oben_s-3.9,L.oben_s-2.7,M)):0;if(Y&&nt===Y.leit){let Ee=v(L.unten_s+5.2,L.unten_s+6.2,M)*(1-v(Y.oben_s-3.9,Y.oben_s-2.7,M));Ee>Ot&&(Ot=Ee,Mt=Y)}Bt=Math.max(Bt,Ot),ht=Math.max(ht,v(.5,1,Ot));{let Ee=Ot>.02?Mt.leitText:je&&(c||M>gt+.56)?je[nt]:_e.farben[nt][1];tt.platz.textContent!==Ee&&(tt.el.classList.toggle("lw-leit",Ot>.02),tt.el.classList.toggle("lw-konz",!!je&&Ee===je[nt]),tt.platz.textContent=Ee,tt.breit=Math.max(tt.el.offsetWidth,tt.platz.offsetWidth)+8||0)}tt.sicht=Bt,tt.ort.copy(_l[nt]).addScaledVector(np,(tp[nt]-Re.x)*Re.w).addScaledVector(ju,(Re.y-Xe)*Re.w),Math.abs(ht-tt.platzA)>.004&&(tt.platzA=ht,tt.platz.style.opacity=ht.toFixed(3));let Rt=(Xe-15-Re.y-10)/Math.max(1,Xe-Re.y);vr.copy(_l[nt]).addScaledVector(ju,-10*Re.w),Ji.copy(vr).addScaledVector(np,(tp[nt]-Re.x)*Re.w*Rt).addScaledVector(ju,-(Xe-15-Re.y-10)*Re.w),cg.set([vr.x,vr.y,vr.z,Ji.x,Ji.y,Ji.z],nt*6),ip[nt*2]=Bt*.22,ip[nt*2+1]=Bt*.8}Tc.attributes.position.needsUpdate=!0,Tc.attributes.aA.needsUpdate=!0}else for(let xe=0;xe<fe;xe++)og[xe].sicht=0;eh.visible=!1;let te=x(Math.floor((M-Wt)/zt)+1,0,fe);te>rp&&rp>=0&&er>0&&Kt-ug>.09&&(ug=Kt,xn.ereignis("bahn",te-1)),rp=te;let Ae=v(He-1.5,He+1.2,M),ve=cl.material.uniforms;if(cl.visible=Ae>.001,cl.visible){Ye.getWorldDirection(Hs);let xe=2*Math.max(.5,vr.copy(Eo).sub(Ye.position).dot(Hs))*w/innerHeight;th+=(hg()-th)*(1-Math.exp(-l*5)),ve.uStark.value=Ae,ve.uGlimm.value=We.uPuls.value*.7,ve.uUnruhe.value=.8-.1*fl,ve.uBunt.value=.6+.1*fl,So(cl,Eo,3.2+fl*1.5+We.uPuls.value*1.2,(24+fl*13)*(c?.7:1),xe)}}let fg=dt?ks(dt.licht):null,Zr={t:0},yl=dt?dt.baue({szene:ut,kamera:Ye,renderer:se,U:We,KUNDE:Or,LEICHT:c,ADD:It,weich:v,klemme:x,tafel:ks,v3:g,spektrum:W,zuf:R,BAHN_X:Et,S_ST:Wn,ZONE:qn,L3:ei,wurzel:e,html:i,Klang:xn,schild:xc,leuchten:ns,korn:Fu,param:n,bandOrt:(l,M,w,f)=>Ut(l,M,Bs,w,f)}):null;window.addEventListener("resize",kd),kd(),Wu();let Ac=s==="z"||s==="z1"||s==="z3"?1:s==="zz"||s==="z2"||s==="z4"||a?2:0,Rc=null,ih=-1,sp=Ac?(function(){let l=document.createElement("canvas"),M=l.getContext("2d");if(!M)return null;let w=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(w==="auto"?"":"z-index:"+w),t.insertAdjacentElement("afterend",l);let f=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],L=f.map(function(ht){let Mt=document.createElement("canvas"),Ot=96,Rt=Ot/2,Ee=Mt.getContext("2d");Mt.width=Mt.height=Ot;let fn=function(Lt,Nn,$e,Sn,yn){let gi=Ee.createRadialGradient(0,0,0,0,0,$e);gi.addColorStop(0,Sn),gi.addColorStop(.3,yn),gi.addColorStop(1,"rgba(0,0,0,0)"),Ee.save(),Ee.translate(Rt,Rt),Ee.scale(Lt,Nn),Ee.fillStyle=gi,Ee.beginPath(),Ee.arc(0,0,$e,0,6.2832),Ee.fill(),Ee.restore()};return Ee.globalCompositeOperation="lighter",fn(1,1,Rt*.5,"#ffffff",ht),fn(1,.085,Rt,"#ffffff",ht),fn(.085,1,Rt,"#ffffff",ht),Mt}),Y=[],K=1,ce=0,te=0,Ae=!0,ve=0,xe=Math.random(),Xe=0,qe=0,nt=0,tt=function(){K=Math.min(c?1.25:1.5,window.devicePixelRatio||1),ce=innerWidth,te=innerHeight,l.width=Math.round(ce*K),l.height=Math.round(te*K),Ae=!0};tt(),window.addEventListener("resize",tt);let Re=(ht,Mt)=>ht+(Mt-ht)*Math.random(),vt=(Ac===2?120:64)*(c?.6:1),Dn=Ac===2?1.3:1;function Bt(ht,Mt){let Ot=ht[2]-ht[0],Rt=ht[3]-ht[1],Ee=Mt%1*2*(Ot+Rt);return Ee<Ot?[Ee-Ot/2,-Rt/2]:Ee<Ot+Rt?[Ot/2,Ee-Ot-Rt/2]:Ee<2*Ot+Rt?[Ot/2-(Ee-Ot-Rt),Rt/2]:[-Ot/2,Rt/2-(Ee-2*Ot-Rt)]}return{stoss(ht){let Mt=ht[2]-ht[0],Ot=ht[3]-ht[1],Rt=Math.hypot(Mt,Ot)/2;qe=(ht[0]+ht[2])/2,nt=(ht[1]+ht[3])/2;for(let Ee=0;Ee<vt;Ee++){let fn=Math.random()*6.2832,Lt=Re(.42,1.12)*Rt*(Math.random()<.2?1.2:1),Nn=Re(1.7,2.6);Y.push({x:Math.cos(fn)*Mt*.04,y:Math.sin(fn)*Ot*.04,vx:Math.cos(fn)*Lt*Nn,vy:Math.sin(fn)*Lt*Nn*.8-Re(0,30),zug:Nn,fall:Re(18,46)*Dn,r:Re(8,17)*(Math.random()<.14?1.6:1)*Dn*(c?.8:1),alt:-Re(0,.12),leben:Re(1.3,2.5),f:Ee%f.length,ph:Math.random()*6.28,fl:Re(7,15),a:Re(.65,1)})}},bild(ht,Mt,Ot){if(Mt&&(qe=(Mt[0]+Mt[2])/2,nt=(Mt[1]+Mt[3])/2),Mt&&Ot){if(ve-=ht,ve<=0){ve=(Ac===2?.1:.2)*Re(.5,1.5);let Rt;if(Math.random()<.45){let Ee=Math.random()*6.2832,fn=c?12.5:14.4,Lt=Math.min(Mt[2]-Mt[0],fn*22)/2+Re(6,22),Nn=fn*1.25+Re(6,16);Rt=[Math.cos(Ee)*Lt,(Mt[3]-Mt[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-fn*1.25+Math.sin(Ee)*Nn]}else Rt=Bt(Mt,Math.random());Y.push({x:Rt[0],y:Rt[1],vx:Rt[0]*.012,vy:Rt[1]*.012-4,zug:1,fall:0,r:Re(8,15)*Dn*(c?.8:1),alt:0,leben:Re(1,1.7),f:Math.floor(Math.random()*f.length),ph:Math.random()*6.28,fl:Re(5,9),a:Re(.6,.95)})}if(Ac===2&&(xe=(xe+ht/4.4)%1,Xe-=ht,Xe<=0)){Xe=.014;let Rt=Bt(Mt,xe);Y.push({x:Rt[0],y:Rt[1],vx:0,vy:0,zug:1,fall:0,r:Re(9,15),alt:0,leben:Re(.4,.7),f:Math.random()<.5?7:Math.floor(xe*7),ph:0,fl:0,a:.85})}}if(!Y.length){Ae||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,l.width,l.height),Ae=!0);return}Ae=!1,M.setTransform(K,0,0,K,0,0),M.clearRect(0,0,ce,te),M.globalCompositeOperation="lighter",Y.length>320&&Y.splice(0,Y.length-320);for(let Rt=Y.length-1;Rt>=0;Rt--){let Ee=Y[Rt];if(Ee.alt+=ht,Ee.alt>=Ee.leben){Y.splice(Rt,1);continue}if(Ee.alt<0)continue;let fn=Math.exp(-ht*Ee.zug);Ee.vx*=fn,Ee.vy=Ee.vy*fn+Ee.fall*ht,Ee.x+=Ee.vx*ht,Ee.y+=Ee.vy*ht;let Lt=Ee.alt/Ee.leben,Nn=Ee.a*Math.min(1,Ee.alt*14)*(Lt>.55?1-(Lt-.55)/.45:1)*(Ee.fl?.62+.38*Math.sin(Ee.ph+Ee.alt*Ee.fl):1),$e=Ee.r*(1-.35*Lt);Nn<=.01||(M.globalAlpha=Nn,M.drawImage(L[Ee.f],qe+Ee.x-$e,nt+Ee.y-$e,$e*2,$e*2))}M.globalAlpha=1}}})():null,ap=new jo,Cc=P,op=!0,lp=!document.hidden,Kt=0,Pc=null,rh=-99,cp=null,sh=0,dg=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){lp=!document.hidden,lp&&(ap.getDelta(),ah(1500),mn.letzt=0,requestAnimationFrame(dp))}),window.addEventListener("resize",function(){ah(1500)});let up=g(),sa=g(),Ic=g(),hp=g(),Ja=new Vi,dx=new Vi,px=new Vi,mx=new es,fp=g(),gx=new Vi;function vx(l,M){let w=1-v(-1.5,1.5,l),f=M&&Jn<G.zuend?1-v(ke+.0015,G.zuend-.005,Jn):0,L=M?1-f:1;Ai.a.material.uniforms.uDa.value=L,Ai.b.visible=f>.002,Ai.b.material.uniforms.uDa.value=f,Ii.a.visible=w*L>.001,Ii.a.material.uniforms.uHell.value=w*L,Ii.b.visible=w*f>.002,Ii.b.material.uniforms.uHell.value=w*f,f>.002&&(fp.set(0,-l,0),[Ai.b,Ii.b].forEach(function(Y){Y.quaternion.copy(gl),Y.position.copy(fp).applyQuaternion(gl).negate().add(fp)})),ji.quaternion.copy(M?gl:gx)}function dp(){if(!lp)return;requestAnimationFrame(dp);let l=Math.min(ap.getDelta(),.05);if(ys)return;Kt+=l,Jn<0?(Ir=Wa,mc=Ir):Ir+=(Wa-Ir)*(1-Math.exp(-l*6.5)),Math.abs(Wa-Ir)<2e-5&&(Ir=Wa),Jn=ot(Ir),Hu=qt(Ir),er+=((Ir-mc)/Math.max(l,.001)-er)*(1-Math.exp(-l*8)),mc=Ir;let M=fg?fg(Hu):0,w=Pd(Jn)+M,f=hc(Jn)+M;U(f,op?9:l),sh+=((f-(cp===null?f:cp))/Math.max(l,.001)-sh)*(1-Math.exp(-l*10)),cp=f,We.uZug.value=x(sh*.11,-1.3,1.3),We.uFront.value=f,We.uZeit.value=Kt,Fu.uniforms.uZeit.value=Kt%10,We.uPuls.value*=Math.exp(-l*2.2),We.uFluss.value+=l*(.85+1.25*Math.max(0,sh)),We.uNebel.value=1-v(-3,2,f),ji.visible=We.uNebel.value>.001,ta+=(qa-ta)*(1-Math.exp(-l*3.5)),va+=(Xa-va)*(1-Math.exp(-l*3.5)),Ro+=((Za?1:0)-Ro)*(1-Math.exp(-l*5)),We.uMausAn.value=Ro,Za&&We.uMaus.value.set(qa,-Xa),Ya*=Math.exp(-l*1.4),gc+=(Ya-gc)*(1-Math.exp(-l*5));let L=x(ta+gc,-1.4,1.4);Ov(Ir,L),kv(),Pc===null?f>=0&&i.classList.add("lw-gebrochen"):Pc<0&&f>=0?(rh=Kt,i.classList.add("lw-gebrochen"),We.uWelle0.value.set(Ha.x,Ha.y,Ha.z,Kt),xn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):f<-.3&&Pc>=-.3&&i.classList.remove("lw-gebrochen"),Pc=f,dg!==null&&(rh=Kt-dg,We.uWelle0.value.set(Ha.x,Ha.y,Ha.z,rh));let Y=Kt-rh,K=Y<6?Math.exp(-Y*1.7):0,ce=Y<2?Math.exp(-Y*11):0,te=Y<3?Math.exp(-Y*2.4)*(1-Math.exp(-Y*22)):0,Ae=v(-2,-1.3,f),ve=v(-1.5,-1,f)*(1-v(14,22,f)),xe=.44*(1-v(-1.6,-.9,f)),Xe=Math.exp(-Math.pow((f+.86)/.1,2));To.material.uniforms.uZeichne.value=Ae,To.material.uniforms.uAn.value=1-v(12,20,f)*.9+Xe*1.5,To.visible=Ae>0&&f<24,Bi.uniforms.uLicht.value=ve,Ki.uniforms.uLicht.value=ve,Bi.uniforms.uBruch.value=K,Bi.uniforms.uGlut.value=v(bt-2.5,bt+.1,f)*(1-v(10,20,f)*.7)+K*1.2,Bi.uniforms.uFarbig.value=v(-.1,.3,f),Qs.visible=lc.visible=ve>.002,cc.material.uniforms.uInnen.value=x((f-bt)/-bt,0,1)*1.15,cc.visible=f>bt&&f<26;let qe=v(-2,-1.3,f)*(1-v(.6,3.5,f)),nt=P+(Math.sin(Kt*.5)*.012+ta*.13)*qe;Math.abs(nt-Cc)>1e-5&&(Cc+=(nt-Cc)*(1-Math.exp(-l*7)),Av(Cc)),ka.rotation.z=Cc-P+xe,ka.rotation.x=va*.1*qe,ka.rotation.y=Math.sin(Kt*.3)*.03+ta*.06*qe,ma.material.uniforms.uBruch.value=K,ma.material.uniforms.uGrell.value=ce,ma.material.uniforms.uRest.value=v(-.05,.4,f)*(1-v(3,7,f)),ma.visible=f>-.1&&f<8,js.material.uniforms.uR.value=Y*.16,js.material.uniforms.uA.value=Y<5?Math.exp(-Y*1.1)*1.4:0,js.visible=Y<5,We.bandHell.value=1+K*.9;let tt=-1,Re=-1,vt=0,Dn=0;if(rt.forEach(($e,Sn)=>{let yn=x((f-$e.oben_s)/($e.unten_s+.4-$e.oben_s),0,1),gi=v($e.s+1,$e.s+2.6,w),Mn=v($e.oben_s-2.2,$e.oben_s-.3,f);$e.auf=yn,$e.fern=gi,$e.flaeche.uAuf.value=yn,$e.schein.uAn.value=v(.1,1,yn),$e.rahmen.uZeichne.value=Mn,$e.rahmen.uAn.value=1-.8*v(.05,.9,yn),$e.gruppe.visible=Mn>0&&w<$e.s+9,yn>.985&&gi<.03&&(tt=Sn),yn>.3&&gi<.6&&(Re=Sn),yn>.805&&!$e.fertig?($e.fertig=!0,Pc!==null&&er>1e-5&&($e.moment=Kt,We.uWelle0.value.set(Et,-$e.s,0,Kt),We.uWelle1.value.set(Et,-$e.s,0,Kt),xn.ereignis("werk",Sn),ih=Sn)):yn<.5&&($e.fertig=!1);let En=Kt-$e.moment,Ei=En<3?Math.exp(-En*3.2)*(1-Math.exp(-En*30)):0;$e.flaeche.uBlitz.value=Ei,$e.schein.uAn.value*=1+2.6*Ei,$e.ring.visible=En<4.5,$e.ring.visible&&($e.ring.material.uniforms.uR.value=En*.2+.12,$e.ring.material.uniforms.uA.value=Math.exp(-En*1.2)*1.1),vt=Math.max(vt,Ei),Dn=Math.max(Dn,En<3?Math.exp(-En*2.6)*(1-Math.exp(-En*22)):0);let Qi=tt===Sn?1:0;$e.gruppe.rotation.y+=(ta*.09*Qi-$e.gruppe.rotation.y)*(1-Math.exp(-l*4)),$e.gruppe.rotation.x+=(va*.06*Qi-$e.gruppe.rotation.x)*(1-Math.exp(-l*4))}),f>_n[0]-9&&!Va.length&&(Va=Rd.map($e=>Iu($e,0))),tt===0&&Va.length){Uu+=l;let $e=rt[0].flaeche;Uu>4.2?($e.uBild.value=Va[Du],Du=(Du+1)%Va.length,$e.uBild2.value=Va[Du],$e.uMisch.value=0,Uu=0):$e.uBild2.value!==Lu&&($e.uMisch.value=v(3,4.2,Uu))}if(f>_n[1]-12&&Lv(),qr){let $e=rt[1].auf>.5&&rt[1].fern<.6;if($e&&qr.paused){let yn=qr.play();yn&&yn.catch&&yn.catch(function(){})}else!$e&&!qr.paused&&qr.pause();let Sn=rt[1].flaeche;Sn.uMisch.value+=((uc&&$e?1:0)-Sn.uMisch.value)*(1-Math.exp(-l*3))}let Bt=ra>0&&Kt-ra>=0&&Kt-ra<2?Math.exp(-(Kt-ra)*9)*.6:0;ns.strength=.5+.22*v(.3,1,Jn)+ce*.9+K*.2+vt*.45+Bt*.5,Fu.uniforms.uSaum.value=7e-4*v(-.5,.5,f)+K*.012+Math.min(.004,Math.abs(er)*.02)*v(-.6,.4,f);let ht=pm(w),Mt=Kt-ra,Ot=ra>0&&Mt>=0&&Mt<3?Math.exp(-Mt*2.6)*(1-Math.exp(-Mt*22)):0,Rt=lm(w)+te*1.3+Dn*.55+Ot*.45,Ee=cm(w)+L*.3*ht+Math.sin(Kt*.17)*.015*ht,fn=um(w)-va*.5*ht+Math.sin(Kt*.23)*.03*ht;if(sa.set(dm(w)+Math.sin(Ee)*Rt,-w+fn,Math.cos(Ee)*Rt),dl.set(fm(w)+L*.42*ht,-w-hm(w)-v(He-6,He-1,w)*th-va*.2*ht,0),te>.001&&(sa.x+=Math.sin(Y*41)*.05*te,sa.y+=Math.cos(Y*53)*.05*te),Ot>.001&&(sa.x+=Math.sin(Mt*37)*.025*Ot,sa.y+=Math.cos(Mt*47)*.03*Ot),c){let $e=rt[0],Sn=v(ir-.2,ir+1.3,f)*(1-v($e.oben_s-7,$e.oben_s-3.2,f))*1.05;sa.x-=Sn,dl.x-=Sn}{let $e=v(.15,.85,me(Jn)),Sn=Jn>=ke,yn=$e*Ro*(1-v(G.eng[0],G.zuend-.002,Jn));Ja.identity(),hp.set(0,1,0),$e>.001&&Jn<G.zuend&&(Ic.set(0,-f,0),Sn||Ja.slerp(dx.copy(gl).invert(),$e),Ja.multiply(px.setFromEuler(mx.set(va*.05*yn,ta*.07*yn,0))),sa.sub(Ic).applyQuaternion(Ja).add(Ic),dl.sub(Ic).applyQuaternion(Ja).add(Ic),hp.applyQuaternion(Ja)),vx(f,Sn)}Ye.position.copy(sa),Ye.up.copy(hp),Ye.lookAt(dl),ji.position.copy(sa),We.uFokus.value=sa.distanceTo(dl);let Lt=v(G.zuend-.004,G.zuend+.004,Jn)*(1-v(be-.01,be+.02,Jn));Ye.rotateZ(x(er*1.4,-.07,.07)*(1-.7*v(1,6,w))*(1-Lt)-L*.055*ht*(1-.6*Lt));let Nn=ul+x(Math.abs(er)*70,0,7)+te*6+Dn*3.5+Ot*2.5;Math.abs(Ye.fov-Nn)>.01&&(Ye.fov+=(Nn-Ye.fov)*(1-Math.exp(-l*6)),Ye.updateProjectionMatrix()),yl&&(Zr.t=Hu,Zr.dt=l,Zr.zeit=Kt,Zr.front=f,Zr.tau=w,Zr.neig=L,Zr.zx=ta,Zr.zy=va,Zr.tempo=er,Zr.pp=Ir,Zr.p=Jn,Zr.hoch=Ye.aspect<.8,Zr.seit=Ye.aspect,Zr.ton=xn,yl.bild(Zr)),Ye.updateMatrixWorld(),hx(l,Jn,f),fx(l,f);for(let $e=0;$e<pl.length;$e++){let Sn=pl[$e];Sn.wo&&Sn.zeige(Sn.wo())}if(Rc=null,Ud.forEach(($e,Sn)=>{let yn=rt[Sn],gi=Re===Sn;if(gi){yn.gruppe.updateMatrixWorld();let Mn=1e9,En=1e9,Ei=-1e9,Qi=-1e9;for(let Yr=0;Yr<4;Yr++){up.set((Yr%2?.5:-.5)*yn.b,(Yr<2?.5:-.5)*yn.h,0).applyMatrix4(yn.gruppe.matrixWorld).project(Ye);let Kr=(up.x*.5+.5)*innerWidth,wi=(-up.y*.5+.5)*innerHeight;Mn=Math.min(Mn,Kr),En=Math.min(En,wi),Ei=Math.max(Ei,Kr),Qi=Math.max(Qi,wi)}$e.style.left=Mn+"px",$e.style.top=En+"px",$e.style.width=Ei-Mn+"px",$e.style.height=Qi-En+"px",Rc=[Mn,En,Ei,Qi]}$e.hidden===gi&&($e.hidden=!gi,!gi&&_a&&_a.classList.remove("lw-tauchen"))}),sp&&(ih>=0&&(Rc&&Re===ih&&sp.stoss(Rc),ih=-1),sp.bild(l,Rc,Re>=0&&rt[Re].fertig&&!ys)),dc){let $e=performance.now(),Sn=$e-Sm,yn=!Ld&&Jn<.02,gi=$e<Dd&&Sn>250,Mn=Co>.5&&Jn<ke,En=(yn||gi||Sn>(Mn?900:1800)&&Jn<Nu-.04)&&!ys&&Jn<Nu-.005;if(dc.classList.toggle("lw-an",En),dc.classList.toggle("lw-gross",yn||gi||Mn&&Sn>2600),Id){let Ei=yn?"Nach unten scrollen":Re>=0?c?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Id.textContent!==Ei&&(Id.textContent=Ei)}}Jn<Nu-.01&&(na*=Math.exp(-l*.8)),xn.stille(na),xn.takt(l,Jn,er,f>=0,v(.86,Nu+.02,Jn)),Qs.visible&&(am.forEach($e=>{$e.userData.s=$e.visible,$e.visible=!1}),se.setRenderTarget(wo),se.clear(),se.render(ut,Ye),se.setRenderTarget(null),am.forEach($e=>{$e.visible=$e.userData.s})),Ao.render(l),op&&(op=!1,i.classList.add("lw-bereit"),ah(c?5e3:3500),setTimeout(function(){Va.length||(Va=Rd.map((Sn,yn)=>Iu(Sn,yn*450)))},3200)),xx()}let mn={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function ah(l){mn.ruhBis=Math.max(mn.ruhBis,performance.now()+l),mn.t=0,mn.n=0}function pp(l){let M=mn.stufe,w=et[M],f=et[l],L=performance.now();if(l>M&&L-mn.hochZeit<2e4&&(mn.gesperrt[M]=!0),l<M&&(mn.hochZeit=L),mn.stufe=l,mn.gut=0,mn.schlecht=0,mn.wechsel++,i.setAttribute("data-lw-stufe",l),We.uMenge.value=f.menge,f.pr!==w.pr||f.schein!==w.schein){At=f.schein,se.setPixelRatio(f.pr);let Y=Jn;kd(),Jn=Y,mc=Y}ah(1500)}function xx(){let l=performance.now(),M=mn.letzt?(l-mn.letzt)/1e3:0;if(mn.letzt=l,!M||l<mn.ruhBis){mn.t=0,mn.n=0;return}if(M>.2){mn.t=0,mn.n=0;return}if(mn.t+=M,mn.n++,mn.t<2)return;let w=mn.n/mn.t;mn.bps=w,mn.t=0,mn.n=0,mn.pruef&&(w<mn.pruef*1.1&&(mn.fest=!0),mn.pruef=0),w<(c?42:30)?(mn.gut=0,++mn.schlecht>=(c?2:3)&&mn.stufe<et.length-1&&!mn.fest&&(pp(mn.stufe+1),mn.pruef=w)):w>50?(mn.schlecht=0,++mn.gut>=(c?8:5)&&mn.stufe>0&&!mn.gesperrt[mn.stufe-1]&&(mn.fest=!1,pp(mn.stufe-1))):(mn.schlecht=0,mn.gut=0)}n.has("p")&&(Cs=x(parseFloat(n.get("p"))||0,0,Bn),Wa=Cs,pc=ot(Cs));let mp=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),_x={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(mp&&Cs===null){let l=Pr.find(M=>M.ort===mp[1])||Pr.find(M=>M.ort===_x[mp[1]]);l&&l.von>0&&(zu((l.von+l.bis)/2,!0),Wu(),Ld=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:r,p:Jn,pp:Ir,t3:Hu,ppMax:Bn,pS:Ct,ort:gm(Math.max(0,Ir)),tau:Pd(Math.max(0,Jn)),front:We.uFront.value,leicht:c,abstand:Cd,ton:xn.zustand(),pegel:xn.pegel(),voraus:xn.voraus?xn.voraus():null,tonAn:xn.laeuft(),leiser:xn.leiser(),neigung:ta+gc,sEin:bt,funke:[$i.x,$i.y,$i.z],punktOk:Kv}},wolke:function(){return he.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return ur.map(l=>[+he[l].vz.toFixed(2),+(he[l].g-he[l].reise).toFixed(3),+he[l].t.toFixed(2),Math.round(he[l].sx),Math.round(he[l].sy),he[l].zeigen?1:0,+he[l].lbl.toFixed(2),+(he[l].nah||0).toFixed(2),(he[l].spruch||"").replace(/<[^>]+>/g,""),+(he[l].bew||0).toFixed(2),he[l].schweif])},wolkeStand:function(){return{g:(hc(Math.max(0,Jn))-Vt)/(St-Vt),geburt:me(Math.max(0,Jn)),wunschLetzt:vl,wunschAb:Gd,zeit:Kt,roh:Lm(Math.max(0,Jn)),dehnF:Os.f}},roh:function(l){return Lm(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Po.toFixed(2)};return ur.forEach(M=>{let w=he[M];if(w.zeigen){l.zeigen++;return}if(w.t>0){l.fliegt++;return}if(w.sperre>Kt){l.sperre++;return}if(!(w.g-w.reise-Wd>.035)){l.baldLos++;return}if(!Jd(w,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return ur.forEach(M=>{let w=he[M],f=w.schild;if(!f||!f.da)return;let L=+f.el.style.opacity;if(!(L>.05))return;let Y=f.el.getBoundingClientRect();l.push({text:(w.spruch||"").replace(/<[^>]+>/g,""),a:+L.toFixed(2),x0:Math.round(Y.left),y0:Math.round(Y.top),x1:Math.round(Y.right),y1:Math.round(Y.bottom),t:+w.t.toFixed(2),vz:+w.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(Ms),funke:[Math.round(Xr),Math.round(ya)],tempo:+Po.toFixed(3),g:+Wd.toFixed(3),winkel:+zm.toFixed(3),punkte:he.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+Io.toFixed(3),kEng:+xr.toFixed(3),koll:+Vs.toFixed(3),rRing:+Ku.toFixed(3),ring:Zn.visible,front:+We.uFront.value.toFixed(3),sZuend:N,zuendZeit:ra,strahl:jt.visible,eingemuendet:+ag.toFixed(2),funke:[za.visible,+za.material.uniforms.uStark.value.toFixed(3),+za.scale.x.toFixed(4)],zufluesse:bi.map(l=>[+ft(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:jt.material.uniforms.uKom.value.map(l=>l.toArray().map(M=>+M.toFixed(2))),hand:Jn>=ke,umweltGedreht:Ai.b.visible?+Ai.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=et[mn.stufe];return{stufe:mn.stufe,von:et.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(mn.bps),wechsel:mn.wechsel,gesperrt:Object.keys(mn.gesperrt).join(",")}},stufe:function(l){return pp(x(l|0,0,et.length-1)),et[mn.stufe]},szene:ut,oeffne:Em,zu:Ou,klang:xn,schild:xc,schilder:pl,kamera:Ye,zeiger:function(l,M){qa=l,Xa=M,Za=!0,Nd=!0,wm+=.05},setze:function(l,M){if(l===null){Cs=null,Wu();return}Cs=x(+l||0,0,Bn),Wa=Cs,pc=ot(Cs),M&&(Ir=Cs,Jn=pc,mc=Cs)}},(function(){let M=[],w=[],f=null;try{ut.traverse(function(L){L.visible||(M.push(L),L.visible=!0),L.frustumCulled&&(w.push(L),L.frustumCulled=!1)}),f=new or(32,32,{type:zr}),se.setRenderTarget(f),se.render(ut,Ye)}catch(L){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",L)}finally{try{se.setRenderTarget(null),f&&f.dispose()}catch{}M.forEach(function(L){L.visible=!1}),w.forEach(function(L){L.frustumCulled=!0})}})(),requestAnimationFrame(dp)})();
