/* Lichtwerk by Leon Oßendorf, persönliche Fassung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
var x1=0,C0=1,_1=2;var P0=1,Cf=2,_a=3,na=0,Ki=1,Fi=2,ia=0,jo=1,xs=2,I0=3,L0=4,Pf=5,Mo=100,y1=101,M1=102,b1=103,S1=104,E1=200,If=201,w1=202,T1=203,ef=204,jl=205,A1=206,R1=207,C1=208,P1=209,I1=210,L1=211,D1=212,F1=213,U1=214,Lf=0,Df=1,Ff=2,el=3,Uf=4,Nf=5,Bf=6,zf=7,D0=0,N1=1,B1=2,ra=0,kf=1,Of=2,Hf=3,Vf=4,z1=5,Gf=6,pc=7;var F0=300,hl=301,fl=302,Wf=303,qf=304,Fu=306,ec=1e3,ma=1001,tc=1002,Gr=1003,k1=1004;var Uu=1005;var Er=1006,Xf=1007;var Io=1008;var ya=1009,U0=1010,N0=1011,mc=1012,Zf=1013,Lo=1014,Hs=1015,Tr=1016,Yf=1017,Kf=1018,dl=1020,B0=35902,z0=1021,k0=1022,_s=1023,O0=1024,H0=1025,Qo=1026,tl=1027,V0=1028,$f=1029,G0=1030,Jf=1031;var Qf=1033,Nu=33776,Bu=33777,zu=33778,ku=33779,jf=35840,ed=35841,td=35842,nd=35843,id=36196,rd=37492,sd=37496,ad=37808,od=37809,ld=37810,cd=37811,ud=37812,hd=37813,fd=37814,dd=37815,pd=37816,md=37817,gd=37818,vd=37819,xd=37820,_d=37821,Ou=36492,yd=36494,Md=36495,W0=36283,bd=36284,Sd=36285,Ed=36286;var au=2300,tf=2301,jh=2302,g0=2400,v0=2401,x0=2402;var O1=3200,H1=3201;var q0=0,V1=1,Ka="",Bi="srgb",nl="srgb-linear",ou="linear",pi="srgb";var Jo=7680;var _0=519,G1=512,W1=513,q1=514,X0=515,X1=516,Z1=517,Y1=518,K1=519,y0=35044,Vs=35048;var Z0="300 es",ga=2e3,lu=2001,Za=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Or=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vp=Math.PI/180,nf=180/Math.PI;function gc(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Or[i&255]+Or[i>>8&255]+Or[i>>16&255]+Or[i>>24&255]+"-"+Or[e&255]+Or[e>>8&255]+"-"+Or[e>>16&15|64]+Or[e>>24&255]+"-"+Or[t&63|128]+Or[t>>8&255]+"-"+Or[t>>16&255]+Or[t>>24&255]+Or[n&255]+Or[n>>8&255]+Or[n>>16&255]+Or[n>>24&255]).toLowerCase()}function Jn(i,e,t){return Math.max(e,Math.min(t,i))}function g_(i,e){return(i%e+e)%e}function Gp(i,e,t){return(1-t)*i+t*e}function Jc(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var st=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Jn(this.x,e.x,t.x),this.y=Jn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Jn(this.x,e,t),this.y=Jn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class i{constructor(e,t,n,r,s,a,o,c,d){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,d)}set(e,t,n,r,s,a,o,c,d){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],d=n[1],u=n[4],v=n[7],x=n[2],y=n[5],S=n[8],A=r[0],_=r[3],f=r[6],H=r[1],F=r[4],I=r[7],ie=r[2],K=r[5],Q=r[8];return s[0]=a*A+o*H+c*ie,s[3]=a*_+o*F+c*K,s[6]=a*f+o*I+c*Q,s[1]=d*A+u*H+v*ie,s[4]=d*_+u*F+v*K,s[7]=d*f+u*I+v*Q,s[2]=x*A+y*H+S*ie,s[5]=x*_+y*F+S*K,s[8]=x*f+y*I+S*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8];return t*a*u-t*o*d-n*s*u+n*o*c+r*s*d-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8],v=u*a-o*d,x=o*c-u*s,y=d*s-a*c,S=t*v+n*x+r*y;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=v*A,e[1]=(r*d-u*n)*A,e[2]=(o*n-r*a)*A,e[3]=x*A,e[4]=(u*t-r*c)*A,e[5]=(r*s-o*t)*A,e[6]=y*A,e[7]=(n*c-d*t)*A,e[8]=(a*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),d=Math.sin(s);return this.set(n*c,n*d,-n*(c*a+d*o)+a+e,-r*d,r*c,-r*(-d*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wp.makeScale(e,t)),this}rotate(e){return this.premultiply(Wp.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wp=new Wn;function Y0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $1(){let i=nc("canvas");return i.style.display="block",i}var kg={};function pl(i){i in kg||(kg[i]=!0,console.warn(i))}function J1(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Q1(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function j1(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Og=new Wn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hg=new Wn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v_(){let i={enabled:!0,workingColorSpace:nl,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===pi&&(r.r=Xa(r.r),r.g=Xa(r.g),r.b=Xa(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pi&&(r.r=Jl(r.r),r.g=Jl(r.g),r.b=Jl(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ka?ou:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nl]:{primaries:e,whitePoint:n,transfer:ou,toXYZ:Og,fromXYZ:Hg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bi},outputColorSpaceConfig:{drawingBufferColorSpace:Bi}},[Bi]:{primaries:e,whitePoint:n,transfer:pi,toXYZ:Og,fromXYZ:Hg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bi}}}),i}var si=v_();function Xa(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zl,rf=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zl===void 0&&(zl=nc("canvas")),zl.width=e.width,zl.height=e.height;let n=zl.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zl}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Xa(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xa(t[n]/255)*255):t[n]=Xa(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x_=0,cu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=gc(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(qp(r[a].image)):s.push(qp(r[a]))}else s=qp(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function qp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var __=0,ur=class i extends Za{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ma,r=ma,s=Er,a=Io,o=_s,c=ya,d=i.DEFAULT_ANISOTROPY,u=Ka){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=gc(),this.name="",this.source=new cu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==F0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ec:e.x=e.x-Math.floor(e.x);break;case ma:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ec:e.y=e.y-Math.floor(e.y);break;case ma:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ur.DEFAULT_IMAGE=null;ur.DEFAULT_MAPPING=F0;ur.DEFAULT_ANISOTROPY=1;var ni=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,d=c[0],u=c[4],v=c[8],x=c[1],y=c[5],S=c[9],A=c[2],_=c[6],f=c[10];if(Math.abs(u-x)<.01&&Math.abs(v-A)<.01&&Math.abs(S-_)<.01){if(Math.abs(u+x)<.1&&Math.abs(v+A)<.1&&Math.abs(S+_)<.1&&Math.abs(d+y+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let F=(d+1)/2,I=(y+1)/2,ie=(f+1)/2,K=(u+x)/4,Q=(v+A)/4,X=(S+_)/4;return F>I&&F>ie?F<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(F),r=K/n,s=Q/n):I>ie?I<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(I),n=K/r,s=X/r):ie<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(ie),n=Q/s,r=X/s),this.set(n,r,s,t),this}let H=Math.sqrt((_-S)*(_-S)+(v-A)*(v-A)+(x-u)*(x-u));return Math.abs(H)<.001&&(H=1),this.x=(_-S)/H,this.y=(v-A)/H,this.z=(x-u)/H,this.w=Math.acos((d+y+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Jn(this.x,e.x,t.x),this.y=Jn(this.y,e.y,t.y),this.z=Jn(this.z,e.z,t.z),this.w=Jn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Jn(this.x,e,t),this.y=Jn(this.y,e,t),this.z=Jn(this.z,e,t),this.w=Jn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sf=class extends Za{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ni(0,0,e,t),this.scissorTest=!1,this.viewport=new ni(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Er,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new ur(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new cu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zi=class extends sf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uu=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gr,this.minFilter=Gr,this.wrapR=ma,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var af=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gr,this.minFilter=Gr,this.wrapR=ma,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],d=n[r+1],u=n[r+2],v=n[r+3],x=s[a+0],y=s[a+1],S=s[a+2],A=s[a+3];if(o===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=v;return}if(o===1){e[t+0]=x,e[t+1]=y,e[t+2]=S,e[t+3]=A;return}if(v!==A||c!==x||d!==y||u!==S){let _=1-o,f=c*x+d*y+u*S+v*A,H=f>=0?1:-1,F=1-f*f;if(F>Number.EPSILON){let ie=Math.sqrt(F),K=Math.atan2(ie,f*H);_=Math.sin(_*K)/ie,o=Math.sin(o*K)/ie}let I=o*H;if(c=c*_+x*I,d=d*_+y*I,u=u*_+S*I,v=v*_+A*I,_===1-o){let ie=1/Math.sqrt(c*c+d*d+u*u+v*v);c*=ie,d*=ie,u*=ie,v*=ie}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],d=n[r+2],u=n[r+3],v=s[a],x=s[a+1],y=s[a+2],S=s[a+3];return e[t]=o*S+u*v+c*y-d*x,e[t+1]=c*S+u*x+d*v-o*y,e[t+2]=d*S+u*y+o*x-c*v,e[t+3]=u*S-o*v-c*x-d*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,d=o(n/2),u=o(r/2),v=o(s/2),x=c(n/2),y=c(r/2),S=c(s/2);switch(a){case"XYZ":this._x=x*u*v+d*y*S,this._y=d*y*v-x*u*S,this._z=d*u*S+x*y*v,this._w=d*u*v-x*y*S;break;case"YXZ":this._x=x*u*v+d*y*S,this._y=d*y*v-x*u*S,this._z=d*u*S-x*y*v,this._w=d*u*v+x*y*S;break;case"ZXY":this._x=x*u*v-d*y*S,this._y=d*y*v+x*u*S,this._z=d*u*S+x*y*v,this._w=d*u*v-x*y*S;break;case"ZYX":this._x=x*u*v-d*y*S,this._y=d*y*v+x*u*S,this._z=d*u*S-x*y*v,this._w=d*u*v+x*y*S;break;case"YZX":this._x=x*u*v+d*y*S,this._y=d*y*v+x*u*S,this._z=d*u*S-x*y*v,this._w=d*u*v-x*y*S;break;case"XZY":this._x=x*u*v-d*y*S,this._y=d*y*v-x*u*S,this._z=d*u*S+x*y*v,this._w=d*u*v+x*y*S;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],d=t[2],u=t[6],v=t[10],x=n+o+v;if(x>0){let y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(u-c)*y,this._y=(s-d)*y,this._z=(a-r)*y}else if(n>o&&n>v){let y=2*Math.sqrt(1+n-o-v);this._w=(u-c)/y,this._x=.25*y,this._y=(r+a)/y,this._z=(s+d)/y}else if(o>v){let y=2*Math.sqrt(1+o-n-v);this._w=(s-d)/y,this._x=(r+a)/y,this._y=.25*y,this._z=(c+u)/y}else{let y=2*Math.sqrt(1+v-n-o);this._w=(a-r)/y,this._x=(s+d)/y,this._y=(c+u)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,d=t._z,u=t._w;return this._x=n*u+a*o+r*d-s*c,this._y=r*u+a*c+s*o-n*d,this._z=s*u+a*d+n*c-r*o,this._w=a*u-n*o-r*c-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let y=1-t;return this._w=y*a+t*this._w,this._x=y*n+t*this._x,this._y=y*r+t*this._y,this._z=y*s+t*this._z,this.normalize(),this}let d=Math.sqrt(c),u=Math.atan2(d,o),v=Math.sin((1-t)*u)/d,x=Math.sin(t*u)/d;return this._w=a*v+this._w*x,this._x=n*v+this._x*x,this._y=r*v+this._y*x,this._z=s*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,d=2*(a*r-o*n),u=2*(o*t-s*r),v=2*(s*n-a*t);return this.x=t+c*d+a*v-o*u,this.y=n+c*u+o*d-s*v,this.z=r+c*v+s*u-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Jn(this.x,e.x,t.x),this.y=Jn(this.y,e.y,t.y),this.z=Jn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Jn(this.x,e,t),this.y=Jn(this.y,e,t),this.z=Jn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xp.copy(this).projectOnVector(e),this.sub(Xp)}reflect(e){return this.sub(Xp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xp=new Y,Vg=new Di,bo=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(js.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(js.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=js.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,js):js.fromBufferAttribute(s,a),js.applyMatrix4(e.matrixWorld),this.expandByPoint(js);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rh.copy(n.boundingBox)),Rh.applyMatrix4(e.matrixWorld),this.union(Rh)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,js),js.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qc),Ch.subVectors(this.max,Qc),kl.subVectors(e.a,Qc),Ol.subVectors(e.b,Qc),Hl.subVectors(e.c,Qc),po.subVectors(Ol,kl),mo.subVectors(Hl,Ol),Zo.subVectors(kl,Hl);let t=[0,-po.z,po.y,0,-mo.z,mo.y,0,-Zo.z,Zo.y,po.z,0,-po.x,mo.z,0,-mo.x,Zo.z,0,-Zo.x,-po.y,po.x,0,-mo.y,mo.x,0,-Zo.y,Zo.x,0];return!Zp(t,kl,Ol,Hl,Ch)||(t=[1,0,0,0,1,0,0,0,1],!Zp(t,kl,Ol,Hl,Ch))?!1:(Ph.crossVectors(po,mo),t=[Ph.x,Ph.y,Ph.z],Zp(t,kl,Ol,Hl,Ch))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,js).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(js).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ha),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ha=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],js=new Y,Rh=new bo,kl=new Y,Ol=new Y,Hl=new Y,po=new Y,mo=new Y,Zo=new Y,Qc=new Y,Ch=new Y,Ph=new Y,Yo=new Y;function Zp(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Yo.fromArray(i,s);let o=r.x*Math.abs(Yo.x)+r.y*Math.abs(Yo.y)+r.z*Math.abs(Yo.z),c=e.dot(Yo),d=t.dot(Yo),u=n.dot(Yo);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>o)return!1}return!0}var y_=new bo,jc=new Y,Yp=new Y,So=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):y_.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jc.subVectors(e,this.center);let t=jc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(jc,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jc.copy(e.center).add(Yp)),this.expandByPoint(jc.copy(e.center).sub(Yp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Va=new Y,Kp=new Y,Ih=new Y,go=new Y,$p=new Y,Lh=new Y,Jp=new Y,il=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Va)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Va.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Va.copy(this.origin).addScaledVector(this.direction,t),Va.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Kp.copy(e).add(t).multiplyScalar(.5),Ih.copy(t).sub(e).normalize(),go.copy(this.origin).sub(Kp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ih),o=go.dot(this.direction),c=-go.dot(Ih),d=go.lengthSq(),u=Math.abs(1-a*a),v,x,y,S;if(u>0)if(v=a*c-o,x=a*o-c,S=s*u,v>=0)if(x>=-S)if(x<=S){let A=1/u;v*=A,x*=A,y=v*(v+a*x+2*o)+x*(a*v+x+2*c)+d}else x=s,v=Math.max(0,-(a*x+o)),y=-v*v+x*(x+2*c)+d;else x=-s,v=Math.max(0,-(a*x+o)),y=-v*v+x*(x+2*c)+d;else x<=-S?(v=Math.max(0,-(-a*s+o)),x=v>0?-s:Math.min(Math.max(-s,-c),s),y=-v*v+x*(x+2*c)+d):x<=S?(v=0,x=Math.min(Math.max(-s,-c),s),y=x*(x+2*c)+d):(v=Math.max(0,-(a*s+o)),x=v>0?s:Math.min(Math.max(-s,-c),s),y=-v*v+x*(x+2*c)+d);else x=a>0?-s:s,v=Math.max(0,-(a*x+o)),y=-v*v+x*(x+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,v),r&&r.copy(Kp).addScaledVector(Ih,x),y}intersectSphere(e,t){Va.subVectors(e.center,this.origin);let n=Va.dot(this.direction),r=Va.dot(Va)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,d=1/this.direction.x,u=1/this.direction.y,v=1/this.direction.z,x=this.origin;return d>=0?(n=(e.min.x-x.x)*d,r=(e.max.x-x.x)*d):(n=(e.max.x-x.x)*d,r=(e.min.x-x.x)*d),u>=0?(s=(e.min.y-x.y)*u,a=(e.max.y-x.y)*u):(s=(e.max.y-x.y)*u,a=(e.min.y-x.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),v>=0?(o=(e.min.z-x.z)*v,c=(e.max.z-x.z)*v):(o=(e.max.z-x.z)*v,c=(e.min.z-x.z)*v),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Va)!==null}intersectTriangle(e,t,n,r,s){$p.subVectors(t,e),Lh.subVectors(n,e),Jp.crossVectors($p,Lh);let a=this.direction.dot(Jp),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;go.subVectors(this.origin,e);let c=o*this.direction.dot(Lh.crossVectors(go,Lh));if(c<0)return null;let d=o*this.direction.dot($p.cross(go));if(d<0||c+d>a)return null;let u=-o*go.dot(Jp);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class i{constructor(e,t,n,r,s,a,o,c,d,u,v,x,y,S,A,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,d,u,v,x,y,S,A,_)}set(e,t,n,r,s,a,o,c,d,u,v,x,y,S,A,_){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=d,f[6]=u,f[10]=v,f[14]=x,f[3]=y,f[7]=S,f[11]=A,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Vl.setFromMatrixColumn(e,0).length(),s=1/Vl.setFromMatrixColumn(e,1).length(),a=1/Vl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),d=Math.sin(r),u=Math.cos(s),v=Math.sin(s);if(e.order==="XYZ"){let x=a*u,y=a*v,S=o*u,A=o*v;t[0]=c*u,t[4]=-c*v,t[8]=d,t[1]=y+S*d,t[5]=x-A*d,t[9]=-o*c,t[2]=A-x*d,t[6]=S+y*d,t[10]=a*c}else if(e.order==="YXZ"){let x=c*u,y=c*v,S=d*u,A=d*v;t[0]=x+A*o,t[4]=S*o-y,t[8]=a*d,t[1]=a*v,t[5]=a*u,t[9]=-o,t[2]=y*o-S,t[6]=A+x*o,t[10]=a*c}else if(e.order==="ZXY"){let x=c*u,y=c*v,S=d*u,A=d*v;t[0]=x-A*o,t[4]=-a*v,t[8]=S+y*o,t[1]=y+S*o,t[5]=a*u,t[9]=A-x*o,t[2]=-a*d,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let x=a*u,y=a*v,S=o*u,A=o*v;t[0]=c*u,t[4]=S*d-y,t[8]=x*d+A,t[1]=c*v,t[5]=A*d+x,t[9]=y*d-S,t[2]=-d,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let x=a*c,y=a*d,S=o*c,A=o*d;t[0]=c*u,t[4]=A-x*v,t[8]=S*v+y,t[1]=v,t[5]=a*u,t[9]=-o*u,t[2]=-d*u,t[6]=y*v+S,t[10]=x-A*v}else if(e.order==="XZY"){let x=a*c,y=a*d,S=o*c,A=o*d;t[0]=c*u,t[4]=-v,t[8]=d*u,t[1]=x*v+A,t[5]=a*u,t[9]=y*v-S,t[2]=S*v-y,t[6]=o*u,t[10]=A*v+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(M_,e,b_)}lookAt(e,t,n){let r=this.elements;return Ps.subVectors(e,t),Ps.lengthSq()===0&&(Ps.z=1),Ps.normalize(),vo.crossVectors(n,Ps),vo.lengthSq()===0&&(Math.abs(n.z)===1?Ps.x+=1e-4:Ps.z+=1e-4,Ps.normalize(),vo.crossVectors(n,Ps)),vo.normalize(),Dh.crossVectors(Ps,vo),r[0]=vo.x,r[4]=Dh.x,r[8]=Ps.x,r[1]=vo.y,r[5]=Dh.y,r[9]=Ps.y,r[2]=vo.z,r[6]=Dh.z,r[10]=Ps.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],d=n[12],u=n[1],v=n[5],x=n[9],y=n[13],S=n[2],A=n[6],_=n[10],f=n[14],H=n[3],F=n[7],I=n[11],ie=n[15],K=r[0],Q=r[4],X=r[8],U=r[12],D=r[1],j=r[5],Ee=r[9],pe=r[13],Ae=r[2],J=r[6],Pe=r[10],it=r[14],Ce=r[3],ut=r[7],yt=r[11],We=r[15];return s[0]=a*K+o*D+c*Ae+d*Ce,s[4]=a*Q+o*j+c*J+d*ut,s[8]=a*X+o*Ee+c*Pe+d*yt,s[12]=a*U+o*pe+c*it+d*We,s[1]=u*K+v*D+x*Ae+y*Ce,s[5]=u*Q+v*j+x*J+y*ut,s[9]=u*X+v*Ee+x*Pe+y*yt,s[13]=u*U+v*pe+x*it+y*We,s[2]=S*K+A*D+_*Ae+f*Ce,s[6]=S*Q+A*j+_*J+f*ut,s[10]=S*X+A*Ee+_*Pe+f*yt,s[14]=S*U+A*pe+_*it+f*We,s[3]=H*K+F*D+I*Ae+ie*Ce,s[7]=H*Q+F*j+I*J+ie*ut,s[11]=H*X+F*Ee+I*Pe+ie*yt,s[15]=H*U+F*pe+I*it+ie*We,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],d=e[13],u=e[2],v=e[6],x=e[10],y=e[14],S=e[3],A=e[7],_=e[11],f=e[15];return S*(+s*c*v-r*d*v-s*o*x+n*d*x+r*o*y-n*c*y)+A*(+t*c*y-t*d*x+s*a*x-r*a*y+r*d*u-s*c*u)+_*(+t*d*v-t*o*y-s*a*v+n*a*y+s*o*u-n*d*u)+f*(-r*o*u-t*c*v+t*o*x+r*a*v-n*a*x+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8],v=e[9],x=e[10],y=e[11],S=e[12],A=e[13],_=e[14],f=e[15],H=v*_*d-A*x*d+A*c*y-o*_*y-v*c*f+o*x*f,F=S*x*d-u*_*d-S*c*y+a*_*y+u*c*f-a*x*f,I=u*A*d-S*v*d+S*o*y-a*A*y-u*o*f+a*v*f,ie=S*v*c-u*A*c-S*o*x+a*A*x+u*o*_-a*v*_,K=t*H+n*F+r*I+s*ie;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/K;return e[0]=H*Q,e[1]=(A*x*s-v*_*s-A*r*y+n*_*y+v*r*f-n*x*f)*Q,e[2]=(o*_*s-A*c*s+A*r*d-n*_*d-o*r*f+n*c*f)*Q,e[3]=(v*c*s-o*x*s-v*r*d+n*x*d+o*r*y-n*c*y)*Q,e[4]=F*Q,e[5]=(u*_*s-S*x*s+S*r*y-t*_*y-u*r*f+t*x*f)*Q,e[6]=(S*c*s-a*_*s-S*r*d+t*_*d+a*r*f-t*c*f)*Q,e[7]=(a*x*s-u*c*s+u*r*d-t*x*d-a*r*y+t*c*y)*Q,e[8]=I*Q,e[9]=(S*v*s-u*A*s-S*n*y+t*A*y+u*n*f-t*v*f)*Q,e[10]=(a*A*s-S*o*s+S*n*d-t*A*d-a*n*f+t*o*f)*Q,e[11]=(u*o*s-a*v*s-u*n*d+t*v*d+a*n*y-t*o*y)*Q,e[12]=ie*Q,e[13]=(u*A*r-S*v*r+S*n*x-t*A*x-u*n*_+t*v*_)*Q,e[14]=(S*o*r-a*A*r-S*n*c+t*A*c+a*n*_-t*o*_)*Q,e[15]=(a*v*r-u*o*r+u*n*c-t*v*c-a*n*x+t*o*x)*Q,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,d=s*a,u=s*o;return this.set(d*a+n,d*o-r*c,d*c+r*o,0,d*o+r*c,u*o+n,u*c-r*a,0,d*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,d=s+s,u=a+a,v=o+o,x=s*d,y=s*u,S=s*v,A=a*u,_=a*v,f=o*v,H=c*d,F=c*u,I=c*v,ie=n.x,K=n.y,Q=n.z;return r[0]=(1-(A+f))*ie,r[1]=(y+I)*ie,r[2]=(S-F)*ie,r[3]=0,r[4]=(y-I)*K,r[5]=(1-(x+f))*K,r[6]=(_+H)*K,r[7]=0,r[8]=(S+F)*Q,r[9]=(_-H)*Q,r[10]=(1-(x+A))*Q,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Vl.set(r[0],r[1],r[2]).length(),a=Vl.set(r[4],r[5],r[6]).length(),o=Vl.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ea.copy(this);let d=1/s,u=1/a,v=1/o;return ea.elements[0]*=d,ea.elements[1]*=d,ea.elements[2]*=d,ea.elements[4]*=u,ea.elements[5]*=u,ea.elements[6]*=u,ea.elements[8]*=v,ea.elements[9]*=v,ea.elements[10]*=v,t.setFromRotationMatrix(ea),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=ga){let c=this.elements,d=2*s/(t-e),u=2*s/(n-r),v=(t+e)/(t-e),x=(n+r)/(n-r),y,S;if(o===ga)y=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===lu)y=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=v,c[12]=0,c[1]=0,c[5]=u,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ga){let c=this.elements,d=1/(t-e),u=1/(n-r),v=1/(a-s),x=(t+e)*d,y=(n+r)*u,S,A;if(o===ga)S=(a+s)*v,A=-2*v;else if(o===lu)S=s*v,A=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-x,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-y,c[2]=0,c[6]=0,c[10]=A,c[14]=-S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vl=new Y,ea=new vi,M_=new Y(0,0,0),b_=new Y(1,1,1),vo=new Y,Dh=new Y,Ps=new Y,Gg=new vi,Wg=new Di,is=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],d=r[5],u=r[9],v=r[2],x=r[6],y=r[10];switch(t){case"XYZ":this._y=Math.asin(Jn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,y),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(x,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Jn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,y),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-v,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,y),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Jn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Jn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-v,s)):(this._x=0,this._y=Math.atan2(o,y));break;case"XZY":this._z=Math.asin(-Jn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,d),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wg.setFromEuler(this),this.setFromQuaternion(Wg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var ic=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},S_=0,qg=new Y,Gl=new Di,Ga=new vi,Fh=new Y,eu=new Y,E_=new Y,w_=new Di,Xg=new Y(1,0,0),Zg=new Y(0,1,0),Yg=new Y(0,0,1),Kg={type:"added"},T_={type:"removed"},Wl={type:"childadded",child:null},Qp={type:"childremoved",child:null},wr=class i extends Za{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=gc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new is,n=new Di,r=new Y(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vi},normalMatrix:{value:new Wn}}),this.matrix=new vi,this.matrixWorld=new vi,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gl.setFromAxisAngle(e,t),this.quaternion.multiply(Gl),this}rotateOnWorldAxis(e,t){return Gl.setFromAxisAngle(e,t),this.quaternion.premultiply(Gl),this}rotateX(e){return this.rotateOnAxis(Xg,e)}rotateY(e){return this.rotateOnAxis(Zg,e)}rotateZ(e){return this.rotateOnAxis(Yg,e)}translateOnAxis(e,t){return qg.copy(e).applyQuaternion(this.quaternion),this.position.add(qg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xg,e)}translateY(e){return this.translateOnAxis(Zg,e)}translateZ(e){return this.translateOnAxis(Yg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ga.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fh.copy(e):Fh.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),eu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ga.lookAt(eu,Fh,this.up):Ga.lookAt(Fh,eu,this.up),this.quaternion.setFromRotationMatrix(Ga),r&&(Ga.extractRotation(r.matrixWorld),Gl.setFromRotationMatrix(Ga),this.quaternion.premultiply(Gl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kg),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T_),Qp.child=e,this.dispatchEvent(Qp),Qp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kg),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eu,e,E_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eu,w_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){let v=c[d];s(e.shapes,v)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,d=this.material.length;c<d;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),d=a(e.textures),u=a(e.images),v=a(e.shapes),x=a(e.skeletons),y=a(e.animations),S=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),u.length>0&&(n.images=u),v.length>0&&(n.shapes=v),x.length>0&&(n.skeletons=x),y.length>0&&(n.animations=y),S.length>0&&(n.nodes=S)}return n.object=r,n;function a(o){let c=[];for(let d in o){let u=o[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};wr.DEFAULT_UP=new Y(0,1,0);wr.DEFAULT_MATRIX_AUTO_UPDATE=!0;wr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ta=new Y,Wa=new Y,jp=new Y,qa=new Y,ql=new Y,Xl=new Y,$g=new Y,e0=new Y,t0=new Y,n0=new Y,i0=new ni,r0=new ni,s0=new ni,yo=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ta.subVectors(e,t),r.cross(ta);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ta.subVectors(r,t),Wa.subVectors(n,t),jp.subVectors(e,t);let a=ta.dot(ta),o=ta.dot(Wa),c=ta.dot(jp),d=Wa.dot(Wa),u=Wa.dot(jp),v=a*d-o*o;if(v===0)return s.set(0,0,0),null;let x=1/v,y=(d*c-o*u)*x,S=(a*u-o*c)*x;return s.set(1-y-S,S,y)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,qa)===null?!1:qa.x>=0&&qa.y>=0&&qa.x+qa.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,qa)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,qa.x),c.addScaledVector(a,qa.y),c.addScaledVector(o,qa.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return i0.setScalar(0),r0.setScalar(0),s0.setScalar(0),i0.fromBufferAttribute(e,t),r0.fromBufferAttribute(e,n),s0.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(i0,s.x),a.addScaledVector(r0,s.y),a.addScaledVector(s0,s.z),a}static isFrontFacing(e,t,n,r){return ta.subVectors(n,t),Wa.subVectors(e,t),ta.cross(Wa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ta.subVectors(this.c,this.b),Wa.subVectors(this.a,this.b),ta.cross(Wa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ql.subVectors(r,n),Xl.subVectors(s,n),e0.subVectors(e,n);let c=ql.dot(e0),d=Xl.dot(e0);if(c<=0&&d<=0)return t.copy(n);t0.subVectors(e,r);let u=ql.dot(t0),v=Xl.dot(t0);if(u>=0&&v<=u)return t.copy(r);let x=c*v-u*d;if(x<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(ql,a);n0.subVectors(e,s);let y=ql.dot(n0),S=Xl.dot(n0);if(S>=0&&y<=S)return t.copy(s);let A=y*d-c*S;if(A<=0&&d>=0&&S<=0)return o=d/(d-S),t.copy(n).addScaledVector(Xl,o);let _=u*S-y*v;if(_<=0&&v-u>=0&&y-S>=0)return $g.subVectors(s,r),o=(v-u)/(v-u+(y-S)),t.copy(r).addScaledVector($g,o);let f=1/(_+A+x);return a=A*f,o=x*f,t.copy(n).addScaledVector(ql,a).addScaledVector(Xl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ev={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xo={h:0,s:0,l:0},Uh={h:0,s:0,l:0};function a0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,si.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=si.workingColorSpace){return this.r=e,this.g=t,this.b=n,si.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=si.workingColorSpace){if(e=g_(e,1),t=Jn(t,0,1),n=Jn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=a0(a,s,e+1/3),this.g=a0(a,s,e),this.b=a0(a,s,e-1/3)}return si.toWorkingColorSpace(this,r),this}setStyle(e,t=Bi){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bi){let n=ev[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xa(e.r),this.g=Xa(e.g),this.b=Xa(e.b),this}copyLinearToSRGB(e){return this.r=Jl(e.r),this.g=Jl(e.g),this.b=Jl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bi){return si.fromWorkingColorSpace(Hr.copy(this),e),Math.round(Jn(Hr.r*255,0,255))*65536+Math.round(Jn(Hr.g*255,0,255))*256+Math.round(Jn(Hr.b*255,0,255))}getHexString(e=Bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=si.workingColorSpace){si.fromWorkingColorSpace(Hr.copy(this),t);let n=Hr.r,r=Hr.g,s=Hr.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,d,u=(o+a)/2;if(o===a)c=0,d=0;else{let v=a-o;switch(d=u<=.5?v/(a+o):v/(2-a-o),a){case n:c=(r-s)/v+(r<s?6:0);break;case r:c=(s-n)/v+2;break;case s:c=(n-r)/v+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=si.workingColorSpace){return si.fromWorkingColorSpace(Hr.copy(this),t),e.r=Hr.r,e.g=Hr.g,e.b=Hr.b,e}getStyle(e=Bi){si.fromWorkingColorSpace(Hr.copy(this),e);let t=Hr.r,n=Hr.g,r=Hr.b;return e!==Bi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(xo),this.setHSL(xo.h+e,xo.s+t,xo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xo),e.getHSL(Uh);let n=Gp(xo.h,Uh.h,t),r=Gp(xo.s,Uh.s,t),s=Gp(xo.l,Uh.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hr=new pn;pn.NAMES=ev;var A_=0,va=class extends Za{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=gc(),this.name="",this.type="Material",this.blending=jo,this.side=na,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ef,this.blendDst=jl,this.blendEquation=Mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pn(0,0,0),this.blendAlpha=0,this.depthFunc=el,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jo,this.stencilZFail=Jo,this.stencilZPass=Jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==jo&&(n.blending=this.blending),this.side!==na&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ef&&(n.blendSrc=this.blendSrc),this.blendDst!==jl&&(n.blendDst=this.blendDst),this.blendEquation!==Mo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==el&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Wr=class extends va{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=D0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nr=new Y,Nh=new st,Qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=y0,this.updateRanges=[],this.gpuType=Hs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nh.fromBufferAttribute(this,t),Nh.applyMatrix3(e),this.setXY(t,Nh.x,Nh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix4(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyNormalMatrix(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.transformDirection(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jc(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gs(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jc(t,this.array)),t}setX(e,t){return this.normalized&&(t=gs(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jc(t,this.array)),t}setY(e,t){return this.normalized&&(t=gs(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gs(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jc(t,this.array)),t}setW(e,t){return this.normalized&&(t=gs(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gs(t,this.array),n=gs(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=gs(t,this.array),n=gs(n,this.array),r=gs(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=gs(t,this.array),n=gs(n,this.array),r=gs(r,this.array),s=gs(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==y0&&(e.usage=this.usage),e}};var hu=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fu=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ai=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},R_=0,zs=new vi,o0=new wr,Zl=new Y,Is=new bo,tu=new bo,Sr=new Y,oi=class i extends Za{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R_++}),this.uuid=gc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Y0(e)?fu:hu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Wn().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zs.makeRotationFromQuaternion(e),this.applyMatrix4(zs),this}rotateX(e){return zs.makeRotationX(e),this.applyMatrix4(zs),this}rotateY(e){return zs.makeRotationY(e),this.applyMatrix4(zs),this}rotateZ(e){return zs.makeRotationZ(e),this.applyMatrix4(zs),this}translate(e,t,n){return zs.makeTranslation(e,t,n),this.applyMatrix4(zs),this}scale(e,t,n){return zs.makeScale(e,t,n),this.applyMatrix4(zs),this}lookAt(e){return o0.lookAt(e),o0.updateMatrix(),this.applyMatrix4(o0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zl).negate(),this.translate(Zl.x,Zl.y,Zl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ai(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Is.setFromBufferAttribute(s),this.morphTargetsRelative?(Sr.addVectors(this.boundingBox.min,Is.min),this.boundingBox.expandByPoint(Sr),Sr.addVectors(this.boundingBox.max,Is.max),this.boundingBox.expandByPoint(Sr)):(this.boundingBox.expandByPoint(Is.min),this.boundingBox.expandByPoint(Is.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(Is.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];tu.setFromBufferAttribute(o),this.morphTargetsRelative?(Sr.addVectors(Is.min,tu.min),Is.expandByPoint(Sr),Sr.addVectors(Is.max,tu.max),Is.expandByPoint(Sr)):(Is.expandByPoint(tu.min),Is.expandByPoint(tu.max))}Is.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Sr.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Sr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let d=0,u=o.count;d<u;d++)Sr.fromBufferAttribute(o,d),c&&(Zl.fromBufferAttribute(e,d),Sr.add(Zl)),r=Math.max(r,n.distanceToSquared(Sr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let X=0;X<n.count;X++)o[X]=new Y,c[X]=new Y;let d=new Y,u=new Y,v=new Y,x=new st,y=new st,S=new st,A=new Y,_=new Y;function f(X,U,D){d.fromBufferAttribute(n,X),u.fromBufferAttribute(n,U),v.fromBufferAttribute(n,D),x.fromBufferAttribute(s,X),y.fromBufferAttribute(s,U),S.fromBufferAttribute(s,D),u.sub(d),v.sub(d),y.sub(x),S.sub(x);let j=1/(y.x*S.y-S.x*y.y);isFinite(j)&&(A.copy(u).multiplyScalar(S.y).addScaledVector(v,-y.y).multiplyScalar(j),_.copy(v).multiplyScalar(y.x).addScaledVector(u,-S.x).multiplyScalar(j),o[X].add(A),o[U].add(A),o[D].add(A),c[X].add(_),c[U].add(_),c[D].add(_))}let H=this.groups;H.length===0&&(H=[{start:0,count:e.count}]);for(let X=0,U=H.length;X<U;++X){let D=H[X],j=D.start,Ee=D.count;for(let pe=j,Ae=j+Ee;pe<Ae;pe+=3)f(e.getX(pe+0),e.getX(pe+1),e.getX(pe+2))}let F=new Y,I=new Y,ie=new Y,K=new Y;function Q(X){ie.fromBufferAttribute(r,X),K.copy(ie);let U=o[X];F.copy(U),F.sub(ie.multiplyScalar(ie.dot(U))).normalize(),I.crossVectors(K,U);let j=I.dot(c[X])<0?-1:1;a.setXYZW(X,F.x,F.y,F.z,j)}for(let X=0,U=H.length;X<U;++X){let D=H[X],j=D.start,Ee=D.count;for(let pe=j,Ae=j+Ee;pe<Ae;pe+=3)Q(e.getX(pe+0)),Q(e.getX(pe+1)),Q(e.getX(pe+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let x=0,y=n.count;x<y;x++)n.setXYZ(x,0,0,0);let r=new Y,s=new Y,a=new Y,o=new Y,c=new Y,d=new Y,u=new Y,v=new Y;if(e)for(let x=0,y=e.count;x<y;x+=3){let S=e.getX(x+0),A=e.getX(x+1),_=e.getX(x+2);r.fromBufferAttribute(t,S),s.fromBufferAttribute(t,A),a.fromBufferAttribute(t,_),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),o.fromBufferAttribute(n,S),c.fromBufferAttribute(n,A),d.fromBufferAttribute(n,_),o.add(u),c.add(u),d.add(u),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(_,d.x,d.y,d.z)}else for(let x=0,y=t.count;x<y;x+=3)r.fromBufferAttribute(t,x+0),s.fromBufferAttribute(t,x+1),a.fromBufferAttribute(t,x+2),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),n.setXYZ(x+0,u.x,u.y,u.z),n.setXYZ(x+1,u.x,u.y,u.z),n.setXYZ(x+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sr.fromBufferAttribute(e,t),Sr.normalize(),e.setXYZ(t,Sr.x,Sr.y,Sr.z)}toNonIndexed(){function e(o,c){let d=o.array,u=o.itemSize,v=o.normalized,x=new d.constructor(c.length*u),y=0,S=0;for(let A=0,_=c.length;A<_;A++){o.isInterleavedBufferAttribute?y=c[A]*o.data.stride+o.offset:y=c[A]*u;for(let f=0;f<u;f++)x[S++]=d[y++]}return new Qt(x,u,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],d=e(c,n);t.setAttribute(o,d)}let s=this.morphAttributes;for(let o in s){let c=[],d=s[o];for(let u=0,v=d.length;u<v;u++){let x=d[u],y=e(x,n);c.push(y)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let d=a[o];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let d=n[c];e.data.attributes[c]=d.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],u=[];for(let v=0,x=d.length;v<x;v++){let y=d[v];u.push(y.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let d in r){let u=r[d];this.setAttribute(d,u.clone(t))}let s=e.morphAttributes;for(let d in s){let u=[],v=s[d];for(let x=0,y=v.length;x<y;x++)u.push(v[x].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let d=0,u=a.length;d<u;d++){let v=a[d];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jg=new vi,Ko=new il,Bh=new So,Qg=new Y,zh=new Y,kh=new Y,Oh=new Y,l0=new Y,Hh=new Y,jg=new Y,Vh=new Y,qn=class extends wr{constructor(e=new oi,t=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Hh.set(0,0,0);for(let c=0,d=s.length;c<d;c++){let u=o[c],v=s[c];u!==0&&(l0.fromBufferAttribute(v,e),a?Hh.addScaledVector(l0,u):Hh.addScaledVector(l0.sub(t),u))}t.add(Hh)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bh.copy(n.boundingSphere),Bh.applyMatrix4(s),Ko.copy(e.ray).recast(e.near),!(Bh.containsPoint(Ko.origin)===!1&&(Ko.intersectSphere(Bh,Qg)===null||Ko.origin.distanceToSquared(Qg)>(e.far-e.near)**2))&&(Jg.copy(s).invert(),Ko.copy(e.ray).applyMatrix4(Jg),!(n.boundingBox!==null&&Ko.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ko)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,v=s.attributes.normal,x=s.groups,y=s.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,A=x.length;S<A;S++){let _=x[S],f=a[_.materialIndex],H=Math.max(_.start,y.start),F=Math.min(o.count,Math.min(_.start+_.count,y.start+y.count));for(let I=H,ie=F;I<ie;I+=3){let K=o.getX(I),Q=o.getX(I+1),X=o.getX(I+2);r=Gh(this,f,e,n,d,u,v,K,Q,X),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let S=Math.max(0,y.start),A=Math.min(o.count,y.start+y.count);for(let _=S,f=A;_<f;_+=3){let H=o.getX(_),F=o.getX(_+1),I=o.getX(_+2);r=Gh(this,a,e,n,d,u,v,H,F,I),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let S=0,A=x.length;S<A;S++){let _=x[S],f=a[_.materialIndex],H=Math.max(_.start,y.start),F=Math.min(c.count,Math.min(_.start+_.count,y.start+y.count));for(let I=H,ie=F;I<ie;I+=3){let K=I,Q=I+1,X=I+2;r=Gh(this,f,e,n,d,u,v,K,Q,X),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let S=Math.max(0,y.start),A=Math.min(c.count,y.start+y.count);for(let _=S,f=A;_<f;_+=3){let H=_,F=_+1,I=_+2;r=Gh(this,a,e,n,d,u,v,H,F,I),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function C_(i,e,t,n,r,s,a,o){let c;if(e.side===Ki?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===na,o),c===null)return null;Vh.copy(o),Vh.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(Vh);return d<t.near||d>t.far?null:{distance:d,point:Vh.clone(),object:i}}function Gh(i,e,t,n,r,s,a,o,c,d){i.getVertexPosition(o,zh),i.getVertexPosition(c,kh),i.getVertexPosition(d,Oh);let u=C_(i,e,t,n,zh,kh,Oh,jg);if(u){let v=new Y;yo.getBarycoord(jg,zh,kh,Oh,v),r&&(u.uv=yo.getInterpolatedAttribute(r,o,c,d,v,new st)),s&&(u.uv1=yo.getInterpolatedAttribute(s,o,c,d,v,new st)),a&&(u.normal=yo.getInterpolatedAttribute(a,o,c,d,v,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let x={a:o,b:c,c:d,normal:new Y,materialIndex:0};yo.getNormal(zh,kh,Oh,x.normal),u.face=x,u.barycoord=v}return u}var xa=class i extends oi{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],d=[],u=[],v=[],x=0,y=0;S("z","y","x",-1,-1,n,t,e,a,s,0),S("z","y","x",1,-1,n,t,-e,a,s,1),S("x","z","y",1,1,e,n,t,r,a,2),S("x","z","y",1,-1,e,n,-t,r,a,3),S("x","y","z",1,-1,e,t,n,r,s,4),S("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ai(d,3)),this.setAttribute("normal",new ai(u,3)),this.setAttribute("uv",new ai(v,2));function S(A,_,f,H,F,I,ie,K,Q,X,U){let D=I/Q,j=ie/X,Ee=I/2,pe=ie/2,Ae=K/2,J=Q+1,Pe=X+1,it=0,Ce=0,ut=new Y;for(let yt=0;yt<Pe;yt++){let We=yt*j-pe;for(let cn=0;cn<J;cn++){let yn=cn*D-Ee;ut[A]=yn*H,ut[_]=We*F,ut[f]=Ae,d.push(ut.x,ut.y,ut.z),ut[A]=0,ut[_]=0,ut[f]=K>0?1:-1,u.push(ut.x,ut.y,ut.z),v.push(cn/Q),v.push(1-yt/X),it+=1}}for(let yt=0;yt<X;yt++)for(let We=0;We<Q;We++){let cn=x+We+J*yt,yn=x+We+J*(yt+1),me=x+(We+1)+J*(yt+1),tt=x+(We+1)+J*yt;c.push(cn,yn,tt),c.push(yn,me,tt),Ce+=6}o.addGroup(y,Ce,U),y+=Ce,x+=it}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ml(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function qr(i){let e={};for(let t=0;t<i.length;t++){let n=ml(i[t]);for(let r in n)e[r]=n[r]}return e}function P_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function K0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:si.workingColorSpace}var $a={clone:ml,merge:qr},I_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends va{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I_,this.fragmentShader=L_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ml(e.uniforms),this.uniformsGroups=P_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},du=class extends wr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vi,this.projectionMatrix=new vi,this.projectionMatrixInverse=new vi,this.coordinateSystem=ga}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_o=new Y,e1=new st,t1=new st,Fr=class extends du{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nf*2*Math.atan(Math.tan(Vp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_o.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_o.x,_o.y).multiplyScalar(-e/_o.z),_o.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_o.x,_o.y).multiplyScalar(-e/_o.z)}getViewSize(e,t){return this.getViewBounds(e,e1,t1),t.subVectors(t1,e1)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vp*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/d,r*=a.width/c,n*=a.height/d}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yl=-90,Kl=1,rc=class extends wr{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Fr(Yl,Kl,e,t);r.layers=this.layers,this.add(r);let s=new Fr(Yl,Kl,e,t);s.layers=this.layers,this.add(s);let a=new Fr(Yl,Kl,e,t);a.layers=this.layers,this.add(a);let o=new Fr(Yl,Kl,e,t);o.layers=this.layers,this.add(o);let c=new Fr(Yl,Kl,e,t);c.layers=this.layers,this.add(c);let d=new Fr(Yl,Kl,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let d of t)this.remove(d);if(e===ga)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===lu)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,d,u]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,d),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(v,x,y),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},pu=class extends ur{constructor(e,t,n,r,s,a,o,c,d,u){e=e!==void 0?e:[],t=t!==void 0?t:hl,super(e,t,n,r,s,a,o,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sc=class extends Zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Er}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xa(5,5,5),s=new Un({name:"CubemapFromEquirect",uniforms:ml(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ki,blending:ia});s.uniforms.tEquirect.value=t;let a=new qn(r,s),o=t.minFilter;return t.minFilter===Io&&(t.minFilter=Er),new rc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var Eo=class extends wr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ac=class extends ur{constructor(e=null,t=1,n=1,r,s,a,o,c,d=Gr,u=Gr,v,x){super(null,a,o,c,d,u,r,s,v,x),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var c0=new Y,D_=new Y,F_=new Wn,Vr=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=c0.subVectors(n,t).cross(D_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(c0),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||F_.getNormalMatrix(e),r=this.coplanarPoint(c0).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$o=new So,Wh=new Y,oc=class{constructor(e=new Vr,t=new Vr,n=new Vr,r=new Vr,s=new Vr,a=new Vr){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ga){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],d=r[4],u=r[5],v=r[6],x=r[7],y=r[8],S=r[9],A=r[10],_=r[11],f=r[12],H=r[13],F=r[14],I=r[15];if(n[0].setComponents(c-s,x-d,_-y,I-f).normalize(),n[1].setComponents(c+s,x+d,_+y,I+f).normalize(),n[2].setComponents(c+a,x+u,_+S,I+H).normalize(),n[3].setComponents(c-a,x-u,_-S,I-H).normalize(),n[4].setComponents(c-o,x-v,_-A,I-F).normalize(),t===ga)n[5].setComponents(c+o,x+v,_+A,I+F).normalize();else if(t===lu)n[5].setComponents(o,v,A,F).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$o.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$o.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($o)}intersectsSprite(e){return $o.center.set(0,0,0),$o.radius=.7071067811865476,$o.applyMatrix4(e.matrixWorld),this.intersectsSphere($o)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Wh.x=r.normal.x>0?e.max.x:e.min.x,Wh.y=r.normal.y>0?e.max.y:e.min.y,Wh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lc=class extends va{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},of=new Y,lf=new Y,n1=new vi,nu=new il,qh=new So,u0=new Y,i1=new Y,cf=class extends wr{constructor(e=new oi,t=new lc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)of.fromBufferAttribute(t,r-1),lf.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=of.distanceTo(lf);e.setAttribute("lineDistance",new ai(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qh.copy(n.boundingSphere),qh.applyMatrix4(r),qh.radius+=s,e.ray.intersectsSphere(qh)===!1)return;n1.copy(r).invert(),nu.copy(e.ray).applyMatrix4(n1);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=this.isLineSegments?2:1,u=n.index,x=n.attributes.position;if(u!==null){let y=Math.max(0,a.start),S=Math.min(u.count,a.start+a.count);for(let A=y,_=S-1;A<_;A+=d){let f=u.getX(A),H=u.getX(A+1),F=Xh(this,e,nu,c,f,H);F&&t.push(F)}if(this.isLineLoop){let A=u.getX(S-1),_=u.getX(y),f=Xh(this,e,nu,c,A,_);f&&t.push(f)}}else{let y=Math.max(0,a.start),S=Math.min(x.count,a.start+a.count);for(let A=y,_=S-1;A<_;A+=d){let f=Xh(this,e,nu,c,A,A+1);f&&t.push(f)}if(this.isLineLoop){let A=Xh(this,e,nu,c,S-1,y);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Xh(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(of.fromBufferAttribute(a,r),lf.fromBufferAttribute(a,s),t.distanceSqToSegment(of,lf,u0,i1)>n)return;u0.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(u0);if(!(c<e.near||c>e.far))return{distance:c,point:i1.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var r1=new Y,s1=new Y,ks=class extends cf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)r1.fromBufferAttribute(t,r),s1.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+r1.distanceTo(s1);e.setAttribute("lineDistance",new ai(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var uf=class extends va{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},a1=new vi,M0=new il,Zh=new So,Yh=new Y,wo=class extends wr{constructor(e=new oi,t=new uf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zh.copy(n.boundingSphere),Zh.applyMatrix4(r),Zh.radius+=s,e.ray.intersectsSphere(Zh)===!1)return;a1.copy(r).invert(),M0.copy(e.ray).applyMatrix4(a1);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=n.index,v=n.attributes.position;if(d!==null){let x=Math.max(0,a.start),y=Math.min(d.count,a.start+a.count);for(let S=x,A=y;S<A;S++){let _=d.getX(S);Yh.fromBufferAttribute(v,_),o1(Yh,_,c,r,e,t,this)}}else{let x=Math.max(0,a.start),y=Math.min(v.count,a.start+a.count);for(let S=x,A=y;S<A;S++)Yh.fromBufferAttribute(v,S),o1(Yh,S,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function o1(i,e,t,n,r,s,a){let o=M0.distanceSqToPoint(i);if(o<t){let c=new Y;M0.closestPointToPoint(i,c),c.applyMatrix4(n);let d=r.ray.origin.distanceTo(c);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var vs=class extends wr{constructor(){super(),this.isGroup=!0,this.type="Group"}},mu=class extends ur{constructor(e,t,n,r,s,a,o,c,d){super(e,t,n,r,s,a,o,c,d),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Er,this.magFilter=s!==void 0?s:Er,this.generateMipmaps=!1;let u=this;function v(){u.needsUpdate=!0,e.requestVideoFrameCallback(v)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(v)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var gu=class extends ur{constructor(e,t,n,r,s,a,o,c,d){super(e,t,n,r,s,a,o,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},vu=class extends ur{constructor(e,t,n,r,s,a,o,c,d,u=Qo){if(u!==Qo&&u!==tl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Qo&&(n=Lo),n===void 0&&u===tl&&(n=dl),super(null,r,s,a,o,c,u,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Gr,this.minFilter=c!==void 0?c:Gr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ls=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,d;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),d=n[r]-a,d<0)o=r+1;else if(d>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let u=n[r],x=n[r+1]-u,y=(a-u)/x;return(r+y)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new st:new Y);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new Y,r=[],s=[],a=[],o=new Y,c=new vi;for(let y=0;y<=e;y++){let S=y/e;r[y]=this.getTangentAt(S,new Y)}s[0]=new Y,a[0]=new Y;let d=Number.MAX_VALUE,u=Math.abs(r[0].x),v=Math.abs(r[0].y),x=Math.abs(r[0].z);u<=d&&(d=u,n.set(1,0,0)),v<=d&&(d=v,n.set(0,1,0)),x<=d&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let y=1;y<=e;y++){if(s[y]=s[y-1].clone(),a[y]=a[y-1].clone(),o.crossVectors(r[y-1],r[y]),o.length()>Number.EPSILON){o.normalize();let S=Math.acos(Jn(r[y-1].dot(r[y]),-1,1));s[y].applyMatrix4(c.makeRotationAxis(o,S))}a[y].crossVectors(r[y],s[y])}if(t===!0){let y=Math.acos(Jn(s[0].dot(s[e]),-1,1));y/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(y=-y);for(let S=1;S<=e;S++)s[S].applyMatrix4(c.makeRotationAxis(r[S],y*S)),a[S].crossVectors(r[S],s[S])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cc=class extends Ls{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new st){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),d=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=c-this.aX,y=d-this.aY;c=x*u-y*v+this.aX,d=x*v+y*u+this.aY}return n.set(c,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hf=class extends cc{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $0(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,d){r(a,o,d*(o-s),d*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,d,u,v){let x=(a-s)/d-(o-s)/(d+u)+(o-a)/u,y=(o-a)/u-(c-a)/(u+v)+(c-o)/v;x*=u,y*=u,r(a,o,x,y)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Kh=new Y,h0=new $0,f0=new $0,d0=new $0,uc=class extends Ls{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Y){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let d,u;this.closed||o>0?d=r[(o-1)%s]:(Kh.subVectors(r[0],r[1]).add(r[0]),d=Kh);let v=r[o%s],x=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Kh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Kh),this.curveType==="centripetal"||this.curveType==="chordal"){let y=this.curveType==="chordal"?.5:.25,S=Math.pow(d.distanceToSquared(v),y),A=Math.pow(v.distanceToSquared(x),y),_=Math.pow(x.distanceToSquared(u),y);A<1e-4&&(A=1),S<1e-4&&(S=A),_<1e-4&&(_=A),h0.initNonuniformCatmullRom(d.x,v.x,x.x,u.x,S,A,_),f0.initNonuniformCatmullRom(d.y,v.y,x.y,u.y,S,A,_),d0.initNonuniformCatmullRom(d.z,v.z,x.z,u.z,S,A,_)}else this.curveType==="catmullrom"&&(h0.initCatmullRom(d.x,v.x,x.x,u.x,this.tension),f0.initCatmullRom(d.y,v.y,x.y,u.y,this.tension),d0.initCatmullRom(d.z,v.z,x.z,u.z,this.tension));return n.set(h0.calc(c),f0.calc(c),d0.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Y().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function l1(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function U_(i,e){let t=1-i;return t*t*e}function N_(i,e){return 2*(1-i)*i*e}function B_(i,e){return i*i*e}function ru(i,e,t,n){return U_(i,e)+N_(i,t)+B_(i,n)}function z_(i,e){let t=1-i;return t*t*t*e}function k_(i,e){let t=1-i;return 3*t*t*i*e}function O_(i,e){return 3*(1-i)*i*i*e}function H_(i,e){return i*i*i*e}function su(i,e,t,n,r){return z_(i,e)+k_(i,t)+O_(i,n)+H_(i,r)}var xu=class extends Ls{constructor(e=new st,t=new st,n=new st,r=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new st){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(su(e,r.x,s.x,a.x,o.x),su(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ff=class extends Ls{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(su(e,r.x,s.x,a.x,o.x),su(e,r.y,s.y,a.y,o.y),su(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_u=class extends Ls{constructor(e=new st,t=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new st){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new st){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},df=class extends Ls{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends Ls{constructor(e=new st,t=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new st){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ru(e,r.x,s.x,a.x),ru(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mu=class extends Ls{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ru(e,r.x,s.x,a.x),ru(e,r.y,s.y,a.y),ru(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends Ls{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new st){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],d=r[a],u=r[a>r.length-2?r.length-1:a+1],v=r[a>r.length-3?r.length-1:a+2];return n.set(l1(o,c.x,d.x,u.x,v.x),l1(o,c.y,d.y,u.y,v.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new st().fromArray(r))}return this}},pf=Object.freeze({__proto__:null,ArcCurve:hf,CatmullRomCurve3:uc,CubicBezierCurve:xu,CubicBezierCurve3:ff,EllipseCurve:cc,LineCurve:_u,LineCurve3:df,QuadraticBezierCurve:yu,QuadraticBezierCurve3:Mu,SplineCurve:bu}),mf=class extends Ls{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),d=c===0?0:1-a/c;return o.getPointAt(d,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let d=0;d<c.length;d++){let u=c[d];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new pf[r.type]().fromJSON(r))}return this}},rl=class extends mf{constructor(e){super(),this.type="Path",this.currentPoint=new st,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _u(this.currentPoint.clone(),new st(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new yu(this.currentPoint.clone(),new st(e,t),new st(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new xu(this.currentPoint.clone(),new st(e,t),new st(n,r),new st(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new bu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let d=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+d,t+u,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let d=new cc(e,t,n,r,s,a,o,c);if(this.curves.length>0){let v=d.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(d);let u=d.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var To=class i extends oi{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let d=this;r=Math.floor(r),s=Math.floor(s);let u=[],v=[],x=[],y=[],S=0,A=[],_=n/2,f=0;H(),a===!1&&(e>0&&F(!0),t>0&&F(!1)),this.setIndex(u),this.setAttribute("position",new ai(v,3)),this.setAttribute("normal",new ai(x,3)),this.setAttribute("uv",new ai(y,2));function H(){let I=new Y,ie=new Y,K=0,Q=(t-e)/n;for(let X=0;X<=s;X++){let U=[],D=X/s,j=D*(t-e)+e;for(let Ee=0;Ee<=r;Ee++){let pe=Ee/r,Ae=pe*c+o,J=Math.sin(Ae),Pe=Math.cos(Ae);ie.x=j*J,ie.y=-D*n+_,ie.z=j*Pe,v.push(ie.x,ie.y,ie.z),I.set(J,Q,Pe).normalize(),x.push(I.x,I.y,I.z),y.push(pe,1-D),U.push(S++)}A.push(U)}for(let X=0;X<r;X++)for(let U=0;U<s;U++){let D=A[U][X],j=A[U+1][X],Ee=A[U+1][X+1],pe=A[U][X+1];(e>0||U!==0)&&(u.push(D,j,pe),K+=3),(t>0||U!==s-1)&&(u.push(j,Ee,pe),K+=3)}d.addGroup(f,K,0),f+=K}function F(I){let ie=S,K=new st,Q=new Y,X=0,U=I===!0?e:t,D=I===!0?1:-1;for(let Ee=1;Ee<=r;Ee++)v.push(0,_*D,0),x.push(0,D,0),y.push(.5,.5),S++;let j=S;for(let Ee=0;Ee<=r;Ee++){let Ae=Ee/r*c+o,J=Math.cos(Ae),Pe=Math.sin(Ae);Q.x=U*Pe,Q.y=_*D,Q.z=U*J,v.push(Q.x,Q.y,Q.z),x.push(0,D,0),K.x=J*.5+.5,K.y=Pe*.5*D+.5,y.push(K.x,K.y),S++}for(let Ee=0;Ee<r;Ee++){let pe=ie+Ee,Ae=j+Ee;I===!0?u.push(Ae,Ae+1,pe):u.push(Ae+1,Ae,pe),X+=3}d.addGroup(f,X,I===!0?1:2),f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ao=class extends rl{constructor(e){super(e),this.uuid=gc(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new rl().fromJSON(r))}return this}},V_={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=tv(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,d,u,v,x,y;if(n&&(s=Z_(i,e,s,t)),i.length>80*t){o=d=i[0],c=u=i[1];for(let S=t;S<r;S+=t)v=i[S],x=i[S+1],v<o&&(o=v),x<c&&(c=x),v>d&&(d=v),x>u&&(u=x);y=Math.max(d-o,u-c),y=y!==0?32767/y:0}return Su(s,a,t,o,c,y,0),a}};function tv(i,e,t,n,r){let s,a;if(r===ry(i,e,t,n)>0)for(s=e;s<t;s+=n)a=c1(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=c1(s,i[s],i[s+1],a);return a&&wd(a,a.next)&&(wu(a),a=a.next),a}function sl(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wd(t,t.next)||zi(t.prev,t,t.next)===0)){if(wu(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Su(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Q_(i,n,r,s);let o=i,c,d;for(;i.prev!==i.next;){if(c=i.prev,d=i.next,s?W_(i,n,r,s):G_(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(d.i/t|0),wu(i),i=d.next,o=d.next;continue}if(i=d,i===o){a?a===1?(i=q_(sl(i),e,t),Su(i,e,t,n,r,s,2)):a===2&&X_(i,e,t,n,r,s):Su(sl(i),e,t,n,r,s,1);break}}}function G_(i){let e=i.prev,t=i,n=i.next;if(zi(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,d=n.y,u=r<s?r<a?r:a:s<a?s:a,v=o<c?o<d?o:d:c<d?c:d,x=r>s?r>a?r:a:s>a?s:a,y=o>c?o>d?o:d:c>d?c:d,S=n.next;for(;S!==e;){if(S.x>=u&&S.x<=x&&S.y>=v&&S.y<=y&&$l(r,o,s,c,a,d,S.x,S.y)&&zi(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function W_(i,e,t,n){let r=i.prev,s=i,a=i.next;if(zi(r,s,a)>=0)return!1;let o=r.x,c=s.x,d=a.x,u=r.y,v=s.y,x=a.y,y=o<c?o<d?o:d:c<d?c:d,S=u<v?u<x?u:x:v<x?v:x,A=o>c?o>d?o:d:c>d?c:d,_=u>v?u>x?u:x:v>x?v:x,f=b0(y,S,e,t,n),H=b0(A,_,e,t,n),F=i.prevZ,I=i.nextZ;for(;F&&F.z>=f&&I&&I.z<=H;){if(F.x>=y&&F.x<=A&&F.y>=S&&F.y<=_&&F!==r&&F!==a&&$l(o,u,c,v,d,x,F.x,F.y)&&zi(F.prev,F,F.next)>=0||(F=F.prevZ,I.x>=y&&I.x<=A&&I.y>=S&&I.y<=_&&I!==r&&I!==a&&$l(o,u,c,v,d,x,I.x,I.y)&&zi(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;F&&F.z>=f;){if(F.x>=y&&F.x<=A&&F.y>=S&&F.y<=_&&F!==r&&F!==a&&$l(o,u,c,v,d,x,F.x,F.y)&&zi(F.prev,F,F.next)>=0)return!1;F=F.prevZ}for(;I&&I.z<=H;){if(I.x>=y&&I.x<=A&&I.y>=S&&I.y<=_&&I!==r&&I!==a&&$l(o,u,c,v,d,x,I.x,I.y)&&zi(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function q_(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!wd(r,s)&&nv(r,n,n.next,s)&&Eu(r,s)&&Eu(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),wu(n),wu(n.next),n=i=s),n=n.next}while(n!==i);return sl(n)}function X_(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ty(a,o)){let c=iv(a,o);a=sl(a,a.next),c=sl(c,c.next),Su(a,e,t,n,r,s,0),Su(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Z_(i,e,t,n){let r=[],s,a,o,c,d;for(s=0,a=e.length;s<a;s++)o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,d=tv(i,o,c,n,!1),d===d.next&&(d.steiner=!0),r.push(ey(d));for(r.sort(Y_),s=0;s<r.length;s++)t=K_(r[s],t);return t}function Y_(i,e){return i.x-e.x}function K_(i,e){let t=$_(i,e);if(!t)return e;let n=iv(t,i);return sl(n,n.next),sl(t,t.next)}function $_(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let x=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(x<=s&&x>n&&(n=x,r=t.x<t.next.x?t:t.next,x===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,c=r.x,d=r.y,u=1/0,v;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&$l(a<d?s:n,a,c,d,a<d?n:s,a,t.x,t.y)&&(v=Math.abs(a-t.y)/(s-t.x),Eu(t,i)&&(v<u||v===u&&(t.x>r.x||t.x===r.x&&J_(r,t)))&&(r=t,u=v)),t=t.next;while(t!==o);return r}function J_(i,e){return zi(i.prev,i,e.prev)<0&&zi(e.next,i,i.next)<0}function Q_(i,e,t,n){let r=i;do r.z===0&&(r.z=b0(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,j_(r)}function j_(i){let e,t,n,r,s,a,o,c,d=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<d&&(o++,n=n.nextZ,!!n);e++);for(c=d;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,d*=2}while(a>1);return i}function b0(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ey(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function $l(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function ty(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ny(i,e)&&(Eu(i,e)&&Eu(e,i)&&iy(i,e)&&(zi(i.prev,i,e.prev)||zi(i,e.prev,e))||wd(i,e)&&zi(i.prev,i,i.next)>0&&zi(e.prev,e,e.next)>0)}function zi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wd(i,e){return i.x===e.x&&i.y===e.y}function nv(i,e,t,n){let r=Jh(zi(i,e,t)),s=Jh(zi(i,e,n)),a=Jh(zi(t,n,i)),o=Jh(zi(t,n,e));return!!(r!==s&&a!==o||r===0&&$h(i,t,e)||s===0&&$h(i,n,e)||a===0&&$h(t,i,n)||o===0&&$h(t,e,n))}function $h(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jh(i){return i>0?1:i<0?-1:0}function ny(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&nv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Eu(i,e){return zi(i.prev,i,i.next)<0?zi(i,e,i.next)>=0&&zi(i,i.prev,e)>=0:zi(i,e,i.prev)<0||zi(i,i.next,e)<0}function iy(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function iv(i,e){let t=new S0(i.i,i.x,i.y),n=new S0(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function c1(i,e,t,n){let r=new S0(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function wu(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function S0(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ry(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Ql=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];u1(e),h1(n,e);let a=e.length;t.forEach(u1);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,h1(n,t[c]);let o=V_.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function u1(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function h1(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var al=class i extends oi{constructor(e=new Ao([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let d=e[o];a(d)}this.setAttribute("position",new ai(r,3)),this.setAttribute("uv",new ai(s,2)),this.computeVertexNormals();function a(o){let c=[],d=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1,x=t.bevelEnabled!==void 0?t.bevelEnabled:!0,y=t.bevelThickness!==void 0?t.bevelThickness:.2,S=t.bevelSize!==void 0?t.bevelSize:y-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,H=t.UVGenerator!==void 0?t.UVGenerator:sy,F,I=!1,ie,K,Q,X;f&&(F=f.getSpacedPoints(u),I=!0,x=!1,ie=f.computeFrenetFrames(u,!1),K=new Y,Q=new Y,X=new Y),x||(_=0,y=0,S=0,A=0);let U=o.extractPoints(d),D=U.shape,j=U.holes;if(!Ql.isClockWise(D)){D=D.reverse();for(let qe=0,ve=j.length;qe<ve;qe++){let V=j[qe];Ql.isClockWise(V)&&(j[qe]=V.reverse())}}let pe=Ql.triangulateShape(D,j),Ae=D;for(let qe=0,ve=j.length;qe<ve;qe++){let V=j[qe];D=D.concat(V)}function J(qe,ve,V){return ve||console.error("THREE.ExtrudeGeometry: vec does not exist"),qe.clone().addScaledVector(ve,V)}let Pe=D.length,it=pe.length;function Ce(qe,ve,V){let Rt,ht,Bt,mt=qe.x-ve.x,Tn=qe.y-ve.y,Dt=V.x-qe.x,z=V.y-qe.y,R=mt*mt+Tn*Tn,he=mt*z-Tn*Dt;if(Math.abs(he)>Number.EPSILON){let Te=Math.sqrt(R),we=Math.sqrt(Dt*Dt+z*z),Le=ve.x-Tn/Te,qt=ve.y+mt/Te,ft=V.x-z/we,kt=V.y+Dt/we,Yt=((ft-Le)*z-(kt-qt)*Dt)/(mt*z-Tn*Dt);Rt=Le+mt*Yt-qe.x,ht=qt+Tn*Yt-qe.y;let Ye=Rt*Rt+ht*ht;if(Ye<=2)return new st(Rt,ht);Bt=Math.sqrt(Ye/2)}else{let Te=!1;mt>Number.EPSILON?Dt>Number.EPSILON&&(Te=!0):mt<-Number.EPSILON?Dt<-Number.EPSILON&&(Te=!0):Math.sign(Tn)===Math.sign(z)&&(Te=!0),Te?(Rt=-Tn,ht=mt,Bt=Math.sqrt(R)):(Rt=mt,ht=Tn,Bt=Math.sqrt(R/2))}return new st(Rt/Bt,ht/Bt)}let ut=[];for(let qe=0,ve=Ae.length,V=ve-1,Rt=qe+1;qe<ve;qe++,V++,Rt++)V===ve&&(V=0),Rt===ve&&(Rt=0),ut[qe]=Ce(Ae[qe],Ae[V],Ae[Rt]);let yt=[],We,cn=ut.concat();for(let qe=0,ve=j.length;qe<ve;qe++){let V=j[qe];We=[];for(let Rt=0,ht=V.length,Bt=ht-1,mt=Rt+1;Rt<ht;Rt++,Bt++,mt++)Bt===ht&&(Bt=0),mt===ht&&(mt=0),We[Rt]=Ce(V[Rt],V[Bt],V[mt]);yt.push(We),cn=cn.concat(We)}for(let qe=0;qe<_;qe++){let ve=qe/_,V=y*Math.cos(ve*Math.PI/2),Rt=S*Math.sin(ve*Math.PI/2)+A;for(let ht=0,Bt=Ae.length;ht<Bt;ht++){let mt=J(Ae[ht],ut[ht],Rt);pt(mt.x,mt.y,-V)}for(let ht=0,Bt=j.length;ht<Bt;ht++){let mt=j[ht];We=yt[ht];for(let Tn=0,Dt=mt.length;Tn<Dt;Tn++){let z=J(mt[Tn],We[Tn],Rt);pt(z.x,z.y,-V)}}}let yn=S+A;for(let qe=0;qe<Pe;qe++){let ve=x?J(D[qe],cn[qe],yn):D[qe];I?(Q.copy(ie.normals[0]).multiplyScalar(ve.x),K.copy(ie.binormals[0]).multiplyScalar(ve.y),X.copy(F[0]).add(Q).add(K),pt(X.x,X.y,X.z)):pt(ve.x,ve.y,0)}for(let qe=1;qe<=u;qe++)for(let ve=0;ve<Pe;ve++){let V=x?J(D[ve],cn[ve],yn):D[ve];I?(Q.copy(ie.normals[qe]).multiplyScalar(V.x),K.copy(ie.binormals[qe]).multiplyScalar(V.y),X.copy(F[qe]).add(Q).add(K),pt(X.x,X.y,X.z)):pt(V.x,V.y,v/u*qe)}for(let qe=_-1;qe>=0;qe--){let ve=qe/_,V=y*Math.cos(ve*Math.PI/2),Rt=S*Math.sin(ve*Math.PI/2)+A;for(let ht=0,Bt=Ae.length;ht<Bt;ht++){let mt=J(Ae[ht],ut[ht],Rt);pt(mt.x,mt.y,v+V)}for(let ht=0,Bt=j.length;ht<Bt;ht++){let mt=j[ht];We=yt[ht];for(let Tn=0,Dt=mt.length;Tn<Dt;Tn++){let z=J(mt[Tn],We[Tn],Rt);I?pt(z.x,z.y+F[u-1].y,F[u-1].x+V):pt(z.x,z.y,v+V)}}}me(),tt();function me(){let qe=r.length/3;if(x){let ve=0,V=Pe*ve;for(let Rt=0;Rt<it;Rt++){let ht=pe[Rt];Zt(ht[2]+V,ht[1]+V,ht[0]+V)}ve=u+_*2,V=Pe*ve;for(let Rt=0;Rt<it;Rt++){let ht=pe[Rt];Zt(ht[0]+V,ht[1]+V,ht[2]+V)}}else{for(let ve=0;ve<it;ve++){let V=pe[ve];Zt(V[2],V[1],V[0])}for(let ve=0;ve<it;ve++){let V=pe[ve];Zt(V[0]+Pe*u,V[1]+Pe*u,V[2]+Pe*u)}}n.addGroup(qe,r.length/3-qe,0)}function tt(){let qe=r.length/3,ve=0;Pt(Ae,ve),ve+=Ae.length;for(let V=0,Rt=j.length;V<Rt;V++){let ht=j[V];Pt(ht,ve),ve+=ht.length}n.addGroup(qe,r.length/3-qe,1)}function Pt(qe,ve){let V=qe.length;for(;--V>=0;){let Rt=V,ht=V-1;ht<0&&(ht=qe.length-1);for(let Bt=0,mt=u+_*2;Bt<mt;Bt++){let Tn=Pe*Bt,Dt=Pe*(Bt+1),z=ve+Rt+Tn,R=ve+ht+Tn,he=ve+ht+Dt,Te=ve+Rt+Dt;Fn(z,R,he,Te)}}}function pt(qe,ve,V){c.push(qe),c.push(ve),c.push(V)}function Zt(qe,ve,V){Mn(qe),Mn(ve),Mn(V);let Rt=r.length/3,ht=H.generateTopUV(n,r,Rt-3,Rt-2,Rt-1);mn(ht[0]),mn(ht[1]),mn(ht[2])}function Fn(qe,ve,V,Rt){Mn(qe),Mn(ve),Mn(Rt),Mn(ve),Mn(V),Mn(Rt);let ht=r.length/3,Bt=H.generateSideWallUV(n,r,ht-6,ht-3,ht-2,ht-1);mn(Bt[0]),mn(Bt[1]),mn(Bt[3]),mn(Bt[1]),mn(Bt[2]),mn(Bt[3])}function Mn(qe){r.push(c[qe*3+0]),r.push(c[qe*3+1]),r.push(c[qe*3+2])}function mn(qe){s.push(qe.x),s.push(qe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ay(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new pf[r.type]().fromJSON(r)),new i(n,e.options)}},sy={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],d=e[r*3],u=e[r*3+1];return[new st(s,a),new st(o,c),new st(d,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],d=e[n*3],u=e[n*3+1],v=e[n*3+2],x=e[r*3],y=e[r*3+1],S=e[r*3+2],A=e[s*3],_=e[s*3+1],f=e[s*3+2];return Math.abs(o-u)<Math.abs(a-d)?[new st(a,1-c),new st(d,1-v),new st(x,1-S),new st(A,1-f)]:[new st(o,1-c),new st(u,1-v),new st(y,1-S),new st(_,1-f)]}};function ay(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Yi=class i extends oi{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),d=o+1,u=c+1,v=e/o,x=t/c,y=[],S=[],A=[],_=[];for(let f=0;f<u;f++){let H=f*x-a;for(let F=0;F<d;F++){let I=F*v-s;S.push(I,-H,0),A.push(0,0,1),_.push(F/o),_.push(1-f/c)}}for(let f=0;f<c;f++)for(let H=0;H<o;H++){let F=H+d*f,I=H+d*(f+1),ie=H+1+d*(f+1),K=H+1+d*f;y.push(F,I,K),y.push(I,ie,K)}this.setIndex(y),this.setAttribute("position",new ai(S,3)),this.setAttribute("normal",new ai(A,3)),this.setAttribute("uv",new ai(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ro=class i extends oi{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),d=0,u=[],v=new Y,x=new Y,y=[],S=[],A=[],_=[];for(let f=0;f<=n;f++){let H=[],F=f/n,I=0;f===0&&a===0?I=.5/t:f===n&&c===Math.PI&&(I=-.5/t);for(let ie=0;ie<=t;ie++){let K=ie/t;v.x=-e*Math.cos(r+K*s)*Math.sin(a+F*o),v.y=e*Math.cos(a+F*o),v.z=e*Math.sin(r+K*s)*Math.sin(a+F*o),S.push(v.x,v.y,v.z),x.copy(v).normalize(),A.push(x.x,x.y,x.z),_.push(K+I,1-F),H.push(d++)}u.push(H)}for(let f=0;f<n;f++)for(let H=0;H<t;H++){let F=u[f][H+1],I=u[f][H],ie=u[f+1][H],K=u[f+1][H+1];(f!==0||a>0)&&y.push(F,I,K),(f!==n-1||c<Math.PI)&&y.push(I,ie,K)}this.setIndex(y),this.setAttribute("position",new ai(S,3)),this.setAttribute("normal",new ai(A,3)),this.setAttribute("uv",new ai(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Tu=class i extends oi{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],d=[],u=new Y,v=new Y,x=new Y;for(let y=0;y<=n;y++)for(let S=0;S<=r;S++){let A=S/r*s,_=y/n*Math.PI*2;v.x=(e+t*Math.cos(_))*Math.cos(A),v.y=(e+t*Math.cos(_))*Math.sin(A),v.z=t*Math.sin(_),o.push(v.x,v.y,v.z),u.x=e*Math.cos(A),u.y=e*Math.sin(A),x.subVectors(v,u).normalize(),c.push(x.x,x.y,x.z),d.push(S/r),d.push(y/n)}for(let y=1;y<=n;y++)for(let S=1;S<=r;S++){let A=(r+1)*y+S-1,_=(r+1)*(y-1)+S-1,f=(r+1)*(y-1)+S,H=(r+1)*y+S;a.push(A,_,H),a.push(_,f,H)}this.setIndex(a),this.setAttribute("position",new ai(o,3)),this.setAttribute("normal",new ai(c,3)),this.setAttribute("uv",new ai(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Au=class i extends oi{constructor(e=new Mu(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Y,c=new Y,d=new st,u=new Y,v=[],x=[],y=[],S=[];A(),this.setIndex(S),this.setAttribute("position",new ai(v,3)),this.setAttribute("normal",new ai(x,3)),this.setAttribute("uv",new ai(y,2));function A(){for(let F=0;F<t;F++)_(F);_(s===!1?t:0),H(),f()}function _(F){u=e.getPointAt(F/t,u);let I=a.normals[F],ie=a.binormals[F];for(let K=0;K<=r;K++){let Q=K/r*Math.PI*2,X=Math.sin(Q),U=-Math.cos(Q);c.x=U*I.x+X*ie.x,c.y=U*I.y+X*ie.y,c.z=U*I.z+X*ie.z,c.normalize(),x.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,v.push(o.x,o.y,o.z)}}function f(){for(let F=1;F<=t;F++)for(let I=1;I<=r;I++){let ie=(r+1)*(F-1)+(I-1),K=(r+1)*F+(I-1),Q=(r+1)*F+I,X=(r+1)*(F-1)+I;S.push(ie,K,X),S.push(K,Q,X)}}function H(){for(let F=0;F<=t;F++)for(let I=0;I<=r;I++)d.x=F/t,d.y=I/r,y.push(d.x,d.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new pf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ru=class extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ya=class extends va{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=q0,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cu=class extends Ya{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pn(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pn(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pn(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gf=class extends va{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vf=class extends va{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qh(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ol=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xf=class extends ol{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:g0,endingEnd:g0}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case v0:s=e,o=2*t-n;break;case x0:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case v0:a=e,c=2*n-t;break;case x0:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let d=(n-t)*.5,u=this.valueSize;this._weightPrev=d/(t-o),this._weightNext=d/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,u=this._offsetPrev,v=this._offsetNext,x=this._weightPrev,y=this._weightNext,S=(n-t)/(r-t),A=S*S,_=A*S,f=-x*_+2*x*A-x*S,H=(1+x)*_+(-1.5-2*x)*A+(-.5+x)*S+1,F=(-1-y)*_+(1.5+y)*A+.5*S,I=y*_-y*A;for(let ie=0;ie!==o;++ie)s[ie]=f*a[u+ie]+H*a[d+ie]+F*a[c+ie]+I*a[v+ie];return s}},_f=class extends ol{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,u=(n-t)/(r-t),v=1-u;for(let x=0;x!==o;++x)s[x]=a[d+x]*v+a[c+x]*u;return s}},yf=class extends ol{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Os=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qh(t,this.TimeBufferType),this.values=Qh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qh(e.times,Array),values:Qh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case au:t=this.InterpolantFactoryMethodDiscrete;break;case tf:t=this.InterpolantFactoryMethodLinear;break;case jh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return au;case this.InterpolantFactoryMethodLinear:return tf;case this.InterpolantFactoryMethodSmooth:return jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&oy(r))for(let o=0,c=r.length;o!==c;++o){let d=r[o];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===jh,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,d=e[o],u=e[o+1];if(d!==u&&(o!==1||d!==e[0]))if(r)c=!0;else{let v=o*n,x=v-n,y=v+n;for(let S=0;S!==n;++S){let A=t[v+S];if(A!==t[x+S]||A!==t[y+S]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let v=o*n,x=a*n;for(let y=0;y!==n;++y)t[x+y]=t[v+y]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,d=0;d!==n;++d)t[c+d]=t[o+d];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Os.prototype.TimeBufferType=Float32Array;Os.prototype.ValueBufferType=Float32Array;Os.prototype.DefaultInterpolation=tf;var Co=class extends Os{constructor(e,t,n){super(e,t,n)}};Co.prototype.ValueTypeName="bool";Co.prototype.ValueBufferType=Array;Co.prototype.DefaultInterpolation=au;Co.prototype.InterpolantFactoryMethodLinear=void 0;Co.prototype.InterpolantFactoryMethodSmooth=void 0;var Mf=class extends Os{};Mf.prototype.ValueTypeName="color";var bf=class extends Os{};bf.prototype.ValueTypeName="number";var Sf=class extends ol{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),d=e*o;for(let u=d+o;d!==u;d+=4)Di.slerpFlat(s,0,a,d-o,a,d,c);return s}},Pu=class extends Os{InterpolantFactoryMethodLinear(e){return new Sf(this.times,this.values,this.getValueSize(),e)}};Pu.prototype.ValueTypeName="quaternion";Pu.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Os{constructor(e,t,n){super(e,t,n)}};Po.prototype.ValueTypeName="string";Po.prototype.ValueBufferType=Array;Po.prototype.DefaultInterpolation=au;Po.prototype.InterpolantFactoryMethodLinear=void 0;Po.prototype.InterpolantFactoryMethodSmooth=void 0;var Ef=class extends Os{};Ef.prototype.ValueTypeName="vector";var E0={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},wf=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,v){return d.push(u,v),this},this.removeHandler=function(u){let v=d.indexOf(u);return v!==-1&&d.splice(v,2),this},this.getHandler=function(u){for(let v=0,x=d.length;v<x;v+=2){let y=d[v],S=d[v+1];if(y.global&&(y.lastIndex=0),y.test(u))return S}return null}}},rv=new wf,hc=class{constructor(e){this.manager=e!==void 0?e:rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tf=class extends hc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=E0.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=nc("img");function c(){u(),E0.add(e,this),t&&t(this),s.manager.itemEnd(e)}function d(v){u(),r&&r(v),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",d,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Iu=class extends hc{constructor(e){super(e)}load(e,t,n,r){let s=new ur,a=new Tf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},fc=class extends wr{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pn(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Lu=class extends fc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},p0=new vi,f1=new Y,d1=new Y,Af=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new vi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oc,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ni(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;f1.setFromMatrixPosition(e.matrixWorld),t.position.copy(f1),d1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(d1),t.updateMatrixWorld(),p0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(p0),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(p0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var p1=new vi,iu=new Y,m0=new Y,w0=class extends Af{constructor(){super(new Fr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new ni(2,1,1,1),new ni(0,1,1,1),new ni(3,1,1,1),new ni(1,1,1,1),new ni(3,0,1,1),new ni(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),iu.setFromMatrixPosition(e.matrixWorld),n.position.copy(iu),m0.copy(n.position),m0.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(m0),n.updateMatrixWorld(),r.makeTranslation(-iu.x,-iu.y,-iu.z),p1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(p1)}},ll=class extends fc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new w0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},cl=class extends du{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},T0=class extends Af{constructor(){super(new cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dc=class extends fc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wr.DEFAULT_UP),this.updateMatrix(),this.target=new wr,this.shadow=new T0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Rf=class extends Fr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ul=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=m1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=m1();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function m1(){return performance.now()}var J0="\\[\\]\\.:\\/",ly=new RegExp("["+J0+"]","g"),Q0="[^"+J0+"]",cy="[^"+J0.replace("\\.","")+"]",uy=/((?:WC+[\/:])*)/.source.replace("WC",Q0),hy=/(WCOD+)?/.source.replace("WCOD",cy),fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Q0),dy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Q0),py=new RegExp("^"+uy+hy+fy+dy+"$"),my=["material","materials","bones","map"],A0=class{constructor(e,t,n){let r=n||Pi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pi=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ly,"")}static parseTrackName(e){let t=py.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);my.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===d){d=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let a=e[r];if(a===void 0){let d=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pi.Composite=A0;Pi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pi.prototype.GetterByBindingType=[Pi.prototype._getValue_direct,Pi.prototype._getValue_array,Pi.prototype._getValue_arrayElement,Pi.prototype._getValue_toArray];Pi.prototype.SetterByBindingTypeAndVersioning=[[Pi.prototype._setValue_direct,Pi.prototype._setValue_direct_setNeedsUpdate,Pi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pi.prototype._setValue_array,Pi.prototype._setValue_array_setNeedsUpdate,Pi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pi.prototype._setValue_arrayElement,Pi.prototype._setValue_arrayElement_setNeedsUpdate,Pi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pi.prototype._setValue_fromArray,Pi.prototype._setValue_fromArray_setNeedsUpdate,Pi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mE=new Float32Array(1);var g1=new vi,Du=class{constructor(e,t,n=0,r=1/0){this.ray=new il(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return g1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(g1),this}intersectObject(e,t=!0,n=[]){return R0(e,this,n,t),n.sort(v1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)R0(e[r],this,n,t);return n.sort(v1),n}};function v1(i,e){return i.distance-e.distance}function R0(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)R0(s[a],e,t,!0)}}function j0(i,e,t,n){let r=gy(n);switch(t){case z0:return i*e;case O0:return i*e;case H0:return i*e*2;case V0:return i*e/r.components*r.byteLength;case $f:return i*e/r.components*r.byteLength;case G0:return i*e*2/r.components*r.byteLength;case Jf:return i*e*2/r.components*r.byteLength;case k0:return i*e*3/r.components*r.byteLength;case _s:return i*e*4/r.components*r.byteLength;case Qf:return i*e*4/r.components*r.byteLength;case Nu:case Bu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zu:case ku:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ed:case nd:return Math.max(i,16)*Math.max(e,8)/4;case jf:case td:return Math.max(i,8)*Math.max(e,8)/2;case id:case rd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ad:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case od:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ld:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ud:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dd:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pd:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case md:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _d:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ou:case yd:case Md:return Math.ceil(i/4)*Math.ceil(e/4)*16;case W0:case bd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sd:case Ed:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gy(i){switch(i){case ya:case U0:return{byteLength:1,components:1};case mc:case N0:case Tr:return{byteLength:2,components:1};case Yf:case Kf:return{byteLength:2,components:4};case Lo:case Zf:case Hs:return{byteLength:4,components:1};case B0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Rv(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Ey(i){let e=new WeakMap;function t(o,c){let d=o.array,u=o.usage,v=d.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,d,u),o.onUploadCallback();let y;if(d instanceof Float32Array)y=i.FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?y=i.HALF_FLOAT:y=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=i.SHORT;else if(d instanceof Uint32Array)y=i.UNSIGNED_INT;else if(d instanceof Int32Array)y=i.INT;else if(d instanceof Int8Array)y=i.BYTE;else if(d instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:v}}function n(o,c,d){let u=c.array,v=c.updateRanges;if(i.bindBuffer(d,o),v.length===0)i.bufferSubData(d,0,u);else{v.sort((y,S)=>y.start-S.start);let x=0;for(let y=1;y<v.length;y++){let S=v[x],A=v[y];A.start<=S.start+S.count+1?S.count=Math.max(S.count,A.start+A.count-S.start):(++x,v[x]=A)}v.length=x+1;for(let y=0,S=v.length;y<S;y++){let A=v[y];i.bufferSubData(d,A.start*u.BYTES_PER_ELEMENT,u,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let d=e.get(o);if(d===void 0)e.set(o,t(o,c));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,c),d.version=o.version}}return{get:r,remove:s,update:a}}var wy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ty=`#ifdef USE_ALPHAHASH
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
#endif`,Ay=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ry=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Py=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iy=`#ifdef USE_AOMAP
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
#endif`,Ly=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dy=`#ifdef USE_BATCHING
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
#endif`,Fy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,By=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zy=`#ifdef USE_IRIDESCENCE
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
#endif`,ky=`#ifdef USE_BUMPMAP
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
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yy=`#define PI 3.141592653589793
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
} // validated`,Ky=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$y=`vec3 transformedNormal = objectNormal;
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
#endif`,Jy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t2="gl_FragColor = linearToOutputTexel( gl_FragColor );",n2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i2=`#ifdef USE_ENVMAP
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
#endif`,r2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s2=`#ifdef USE_ENVMAP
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
#endif`,a2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o2=`#ifdef USE_ENVMAP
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
#endif`,l2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f2=`#ifdef USE_GRADIENTMAP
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
}`,d2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g2=`uniform bool receiveShadow;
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
#endif`,v2=`#ifdef USE_ENVMAP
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
#endif`,x2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b2=`PhysicalMaterial material;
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
#endif`,S2=`struct PhysicalMaterial {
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
}`,E2=`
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
#endif`,w2=`#if defined( RE_IndirectDiffuse )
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
#endif`,T2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F2=`#if defined( USE_POINTS_UV )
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
#endif`,U2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O2=`#ifdef USE_MORPHTARGETS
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
#endif`,H2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z2=`#ifdef USE_NORMALMAP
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
#endif`,Y2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cM=`float getShadowMask() {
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
}`,uM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hM=`#ifdef USE_SKINNING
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
#endif`,fM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dM=`#ifdef USE_SKINNING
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
#endif`,pM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xM=`#ifdef USE_TRANSMISSION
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
#endif`,_M=`#ifdef USE_TRANSMISSION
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
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,EM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wM=`uniform sampler2D t2D;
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PM=`#include <common>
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
}`,IM=`#if DEPTH_PACKING == 3200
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
}`,LM=`#define DISTANCE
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
}`,DM=`#define DISTANCE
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
}`,FM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,UM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NM=`uniform float scale;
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
}`,BM=`uniform vec3 diffuse;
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
}`,zM=`#include <common>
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
}`,kM=`uniform vec3 diffuse;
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
}`,OM=`#define LAMBERT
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
}`,HM=`#define LAMBERT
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
}`,VM=`#define MATCAP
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
}`,GM=`#define MATCAP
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
}`,WM=`#define NORMAL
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
}`,qM=`#define NORMAL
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
}`,XM=`#define PHONG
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
}`,ZM=`#define PHONG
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
}`,YM=`#define STANDARD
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
}`,KM=`#define STANDARD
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
}`,$M=`#define TOON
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
}`,JM=`#define TOON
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
}`,QM=`uniform float size;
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
}`,jM=`uniform vec3 diffuse;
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
}`,eb=`#include <common>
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
}`,tb=`uniform vec3 color;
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
}`,nb=`uniform float rotation;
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
}`,ib=`uniform vec3 diffuse;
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
}`,Zn={alphahash_fragment:wy,alphahash_pars_fragment:Ty,alphamap_fragment:Ay,alphamap_pars_fragment:Ry,alphatest_fragment:Cy,alphatest_pars_fragment:Py,aomap_fragment:Iy,aomap_pars_fragment:Ly,batching_pars_vertex:Dy,batching_vertex:Fy,begin_vertex:Uy,beginnormal_vertex:Ny,bsdfs:By,iridescence_fragment:zy,bumpmap_pars_fragment:ky,clipping_planes_fragment:Oy,clipping_planes_pars_fragment:Hy,clipping_planes_pars_vertex:Vy,clipping_planes_vertex:Gy,color_fragment:Wy,color_pars_fragment:qy,color_pars_vertex:Xy,color_vertex:Zy,common:Yy,cube_uv_reflection_fragment:Ky,defaultnormal_vertex:$y,displacementmap_pars_vertex:Jy,displacementmap_vertex:Qy,emissivemap_fragment:jy,emissivemap_pars_fragment:e2,colorspace_fragment:t2,colorspace_pars_fragment:n2,envmap_fragment:i2,envmap_common_pars_fragment:r2,envmap_pars_fragment:s2,envmap_pars_vertex:a2,envmap_physical_pars_fragment:v2,envmap_vertex:o2,fog_vertex:l2,fog_pars_vertex:c2,fog_fragment:u2,fog_pars_fragment:h2,gradientmap_pars_fragment:f2,lightmap_pars_fragment:d2,lights_lambert_fragment:p2,lights_lambert_pars_fragment:m2,lights_pars_begin:g2,lights_toon_fragment:x2,lights_toon_pars_fragment:_2,lights_phong_fragment:y2,lights_phong_pars_fragment:M2,lights_physical_fragment:b2,lights_physical_pars_fragment:S2,lights_fragment_begin:E2,lights_fragment_maps:w2,lights_fragment_end:T2,logdepthbuf_fragment:A2,logdepthbuf_pars_fragment:R2,logdepthbuf_pars_vertex:C2,logdepthbuf_vertex:P2,map_fragment:I2,map_pars_fragment:L2,map_particle_fragment:D2,map_particle_pars_fragment:F2,metalnessmap_fragment:U2,metalnessmap_pars_fragment:N2,morphinstance_vertex:B2,morphcolor_vertex:z2,morphnormal_vertex:k2,morphtarget_pars_vertex:O2,morphtarget_vertex:H2,normal_fragment_begin:V2,normal_fragment_maps:G2,normal_pars_fragment:W2,normal_pars_vertex:q2,normal_vertex:X2,normalmap_pars_fragment:Z2,clearcoat_normal_fragment_begin:Y2,clearcoat_normal_fragment_maps:K2,clearcoat_pars_fragment:$2,iridescence_pars_fragment:J2,opaque_fragment:Q2,packing:j2,premultiplied_alpha_fragment:eM,project_vertex:tM,dithering_fragment:nM,dithering_pars_fragment:iM,roughnessmap_fragment:rM,roughnessmap_pars_fragment:sM,shadowmap_pars_fragment:aM,shadowmap_pars_vertex:oM,shadowmap_vertex:lM,shadowmask_pars_fragment:cM,skinbase_vertex:uM,skinning_pars_vertex:hM,skinning_vertex:fM,skinnormal_vertex:dM,specularmap_fragment:pM,specularmap_pars_fragment:mM,tonemapping_fragment:gM,tonemapping_pars_fragment:vM,transmission_fragment:xM,transmission_pars_fragment:_M,uv_pars_fragment:yM,uv_pars_vertex:MM,uv_vertex:bM,worldpos_vertex:SM,background_vert:EM,background_frag:wM,backgroundCube_vert:TM,backgroundCube_frag:AM,cube_vert:RM,cube_frag:CM,depth_vert:PM,depth_frag:IM,distanceRGBA_vert:LM,distanceRGBA_frag:DM,equirect_vert:FM,equirect_frag:UM,linedashed_vert:NM,linedashed_frag:BM,meshbasic_vert:zM,meshbasic_frag:kM,meshlambert_vert:OM,meshlambert_frag:HM,meshmatcap_vert:VM,meshmatcap_frag:GM,meshnormal_vert:WM,meshnormal_frag:qM,meshphong_vert:XM,meshphong_frag:ZM,meshphysical_vert:YM,meshphysical_frag:KM,meshtoon_vert:$M,meshtoon_frag:JM,points_vert:QM,points_frag:jM,shadow_vert:eb,shadow_frag:tb,sprite_vert:nb,sprite_frag:ib},Lt={common:{diffuse:{value:new pn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wn},alphaMap:{value:null},alphaMapTransform:{value:new Wn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wn}},envmap:{envMap:{value:null},envMapRotation:{value:new Wn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wn},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wn},alphaTest:{value:0},uvTransform:{value:new Wn}},sprite:{diffuse:{value:new pn(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wn},alphaMap:{value:null},alphaMapTransform:{value:new Wn},alphaTest:{value:0}}},Ma={basic:{uniforms:qr([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:Zn.meshbasic_vert,fragmentShader:Zn.meshbasic_frag},lambert:{uniforms:qr([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new pn(0)}}]),vertexShader:Zn.meshlambert_vert,fragmentShader:Zn.meshlambert_frag},phong:{uniforms:qr([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new pn(0)},specular:{value:new pn(1118481)},shininess:{value:30}}]),vertexShader:Zn.meshphong_vert,fragmentShader:Zn.meshphong_frag},standard:{uniforms:qr([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new pn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zn.meshphysical_vert,fragmentShader:Zn.meshphysical_frag},toon:{uniforms:qr([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new pn(0)}}]),vertexShader:Zn.meshtoon_vert,fragmentShader:Zn.meshtoon_frag},matcap:{uniforms:qr([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:Zn.meshmatcap_vert,fragmentShader:Zn.meshmatcap_frag},points:{uniforms:qr([Lt.points,Lt.fog]),vertexShader:Zn.points_vert,fragmentShader:Zn.points_frag},dashed:{uniforms:qr([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zn.linedashed_vert,fragmentShader:Zn.linedashed_frag},depth:{uniforms:qr([Lt.common,Lt.displacementmap]),vertexShader:Zn.depth_vert,fragmentShader:Zn.depth_frag},normal:{uniforms:qr([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:Zn.meshnormal_vert,fragmentShader:Zn.meshnormal_frag},sprite:{uniforms:qr([Lt.sprite,Lt.fog]),vertexShader:Zn.sprite_vert,fragmentShader:Zn.sprite_frag},background:{uniforms:{uvTransform:{value:new Wn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zn.background_vert,fragmentShader:Zn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wn}},vertexShader:Zn.backgroundCube_vert,fragmentShader:Zn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zn.cube_vert,fragmentShader:Zn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zn.equirect_vert,fragmentShader:Zn.equirect_frag},distanceRGBA:{uniforms:qr([Lt.common,Lt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zn.distanceRGBA_vert,fragmentShader:Zn.distanceRGBA_frag},shadow:{uniforms:qr([Lt.lights,Lt.fog,{color:{value:new pn(0)},opacity:{value:1}}]),vertexShader:Zn.shadow_vert,fragmentShader:Zn.shadow_frag}};Ma.physical={uniforms:qr([Ma.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wn},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wn},sheen:{value:0},sheenColor:{value:new pn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wn},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wn},attenuationDistance:{value:0},attenuationColor:{value:new pn(0)},specularColor:{value:new pn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wn},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wn}}]),vertexShader:Zn.meshphysical_vert,fragmentShader:Zn.meshphysical_frag};var Td={r:0,b:0,g:0},gl=new is,rb=new vi;function sb(i,e,t,n,r,s,a){let o=new pn(0),c=s===!0?0:1,d,u,v=null,x=0,y=null;function S(F){let I=F.isScene===!0?F.background:null;return I&&I.isTexture&&(I=(F.backgroundBlurriness>0?t:e).get(I)),I}function A(F){let I=!1,ie=S(F);ie===null?f(o,c):ie&&ie.isColor&&(f(ie,1),I=!0);let K=i.xr.getEnvironmentBlendMode();K==="additive"?n.buffers.color.setClear(0,0,0,1,a):K==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||I)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(F,I){let ie=S(I);ie&&(ie.isCubeTexture||ie.mapping===Fu)?(u===void 0&&(u=new qn(new xa(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:ml(Ma.backgroundCube.uniforms),vertexShader:Ma.backgroundCube.vertexShader,fragmentShader:Ma.backgroundCube.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(K,Q,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),gl.copy(I.backgroundRotation),gl.x*=-1,gl.y*=-1,gl.z*=-1,ie.isCubeTexture&&ie.isRenderTargetTexture===!1&&(gl.y*=-1,gl.z*=-1),u.material.uniforms.envMap.value=ie,u.material.uniforms.flipEnvMap.value=ie.isCubeTexture&&ie.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rb.makeRotationFromEuler(gl)),u.material.toneMapped=si.getTransfer(ie.colorSpace)!==pi,(v!==ie||x!==ie.version||y!==i.toneMapping)&&(u.material.needsUpdate=!0,v=ie,x=ie.version,y=i.toneMapping),u.layers.enableAll(),F.unshift(u,u.geometry,u.material,0,0,null)):ie&&ie.isTexture&&(d===void 0&&(d=new qn(new Yi(2,2),new Un({name:"BackgroundMaterial",uniforms:ml(Ma.background.uniforms),vertexShader:Ma.background.vertexShader,fragmentShader:Ma.background.fragmentShader,side:na,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=ie,d.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,d.material.toneMapped=si.getTransfer(ie.colorSpace)!==pi,ie.matrixAutoUpdate===!0&&ie.updateMatrix(),d.material.uniforms.uvTransform.value.copy(ie.matrix),(v!==ie||x!==ie.version||y!==i.toneMapping)&&(d.material.needsUpdate=!0,v=ie,x=ie.version,y=i.toneMapping),d.layers.enableAll(),F.unshift(d,d.geometry,d.material,0,0,null))}function f(F,I){F.getRGB(Td,K0(i)),n.buffers.color.setClear(Td.r,Td.g,Td.b,I,a)}function H(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),d!==void 0&&(d.geometry.dispose(),d.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(F,I=1){o.set(F),c=I,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(F){c=F,f(o,c)},render:A,addToRenderList:_,dispose:H}}function ab(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=x(null),s=r,a=!1;function o(D,j,Ee,pe,Ae){let J=!1,Pe=v(pe,Ee,j);s!==Pe&&(s=Pe,d(s.object)),J=y(D,pe,Ee,Ae),J&&S(D,pe,Ee,Ae),Ae!==null&&e.update(Ae,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,I(D,j,Ee,pe),Ae!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Ae).buffer))}function c(){return i.createVertexArray()}function d(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function v(D,j,Ee){let pe=Ee.wireframe===!0,Ae=n[D.id];Ae===void 0&&(Ae={},n[D.id]=Ae);let J=Ae[j.id];J===void 0&&(J={},Ae[j.id]=J);let Pe=J[pe];return Pe===void 0&&(Pe=x(c()),J[pe]=Pe),Pe}function x(D){let j=[],Ee=[],pe=[];for(let Ae=0;Ae<t;Ae++)j[Ae]=0,Ee[Ae]=0,pe[Ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:Ee,attributeDivisors:pe,object:D,attributes:{},index:null}}function y(D,j,Ee,pe){let Ae=s.attributes,J=j.attributes,Pe=0,it=Ee.getAttributes();for(let Ce in it)if(it[Ce].location>=0){let yt=Ae[Ce],We=J[Ce];if(We===void 0&&(Ce==="instanceMatrix"&&D.instanceMatrix&&(We=D.instanceMatrix),Ce==="instanceColor"&&D.instanceColor&&(We=D.instanceColor)),yt===void 0||yt.attribute!==We||We&&yt.data!==We.data)return!0;Pe++}return s.attributesNum!==Pe||s.index!==pe}function S(D,j,Ee,pe){let Ae={},J=j.attributes,Pe=0,it=Ee.getAttributes();for(let Ce in it)if(it[Ce].location>=0){let yt=J[Ce];yt===void 0&&(Ce==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),Ce==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor));let We={};We.attribute=yt,yt&&yt.data&&(We.data=yt.data),Ae[Ce]=We,Pe++}s.attributes=Ae,s.attributesNum=Pe,s.index=pe}function A(){let D=s.newAttributes;for(let j=0,Ee=D.length;j<Ee;j++)D[j]=0}function _(D){f(D,0)}function f(D,j){let Ee=s.newAttributes,pe=s.enabledAttributes,Ae=s.attributeDivisors;Ee[D]=1,pe[D]===0&&(i.enableVertexAttribArray(D),pe[D]=1),Ae[D]!==j&&(i.vertexAttribDivisor(D,j),Ae[D]=j)}function H(){let D=s.newAttributes,j=s.enabledAttributes;for(let Ee=0,pe=j.length;Ee<pe;Ee++)j[Ee]!==D[Ee]&&(i.disableVertexAttribArray(Ee),j[Ee]=0)}function F(D,j,Ee,pe,Ae,J,Pe){Pe===!0?i.vertexAttribIPointer(D,j,Ee,Ae,J):i.vertexAttribPointer(D,j,Ee,pe,Ae,J)}function I(D,j,Ee,pe){A();let Ae=pe.attributes,J=Ee.getAttributes(),Pe=j.defaultAttributeValues;for(let it in J){let Ce=J[it];if(Ce.location>=0){let ut=Ae[it];if(ut===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(ut=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(ut=D.instanceColor)),ut!==void 0){let yt=ut.normalized,We=ut.itemSize,cn=e.get(ut);if(cn===void 0)continue;let yn=cn.buffer,me=cn.type,tt=cn.bytesPerElement,Pt=me===i.INT||me===i.UNSIGNED_INT||ut.gpuType===Zf;if(ut.isInterleavedBufferAttribute){let pt=ut.data,Zt=pt.stride,Fn=ut.offset;if(pt.isInstancedInterleavedBuffer){for(let Mn=0;Mn<Ce.locationSize;Mn++)f(Ce.location+Mn,pt.meshPerAttribute);D.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Mn=0;Mn<Ce.locationSize;Mn++)_(Ce.location+Mn);i.bindBuffer(i.ARRAY_BUFFER,yn);for(let Mn=0;Mn<Ce.locationSize;Mn++)F(Ce.location+Mn,We/Ce.locationSize,me,yt,Zt*tt,(Fn+We/Ce.locationSize*Mn)*tt,Pt)}else{if(ut.isInstancedBufferAttribute){for(let pt=0;pt<Ce.locationSize;pt++)f(Ce.location+pt,ut.meshPerAttribute);D.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let pt=0;pt<Ce.locationSize;pt++)_(Ce.location+pt);i.bindBuffer(i.ARRAY_BUFFER,yn);for(let pt=0;pt<Ce.locationSize;pt++)F(Ce.location+pt,We/Ce.locationSize,me,yt,We*tt,We/Ce.locationSize*pt*tt,Pt)}}else if(Pe!==void 0){let yt=Pe[it];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(Ce.location,yt);break;case 3:i.vertexAttrib3fv(Ce.location,yt);break;case 4:i.vertexAttrib4fv(Ce.location,yt);break;default:i.vertexAttrib1fv(Ce.location,yt)}}}}H()}function ie(){X();for(let D in n){let j=n[D];for(let Ee in j){let pe=j[Ee];for(let Ae in pe)u(pe[Ae].object),delete pe[Ae];delete j[Ee]}delete n[D]}}function K(D){if(n[D.id]===void 0)return;let j=n[D.id];for(let Ee in j){let pe=j[Ee];for(let Ae in pe)u(pe[Ae].object),delete pe[Ae];delete j[Ee]}delete n[D.id]}function Q(D){for(let j in n){let Ee=n[j];if(Ee[D.id]===void 0)continue;let pe=Ee[D.id];for(let Ae in pe)u(pe[Ae].object),delete pe[Ae];delete Ee[D.id]}}function X(){U(),a=!0,s!==r&&(s=r,d(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:X,resetDefaultState:U,dispose:ie,releaseStatesOfGeometry:K,releaseStatesOfProgram:Q,initAttributes:A,enableAttribute:_,disableUnusedAttributes:H}}function ob(i,e,t){let n;function r(d){n=d}function s(d,u){i.drawArrays(n,d,u),t.update(u,n,1)}function a(d,u,v){v!==0&&(i.drawArraysInstanced(n,d,u,v),t.update(u,n,v))}function o(d,u,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,u,0,v);let y=0;for(let S=0;S<v;S++)y+=u[S];t.update(y,n,1)}function c(d,u,v,x){if(v===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<d.length;S++)a(d[S],u[S],x[S]);else{y.multiDrawArraysInstancedWEBGL(n,d,0,u,0,x,0,v);let S=0;for(let A=0;A<v;A++)S+=u[A]*x[A];t.update(S,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function lb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(Q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(Q){return!(Q!==_s&&n.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(Q){let X=Q===Tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(Q!==ya&&n.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&Q!==Hs&&!X)}function c(Q){if(Q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";Q="mediump"}return Q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);let v=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),H=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),ie=S>0,K=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:y,maxVertexTextures:S,maxTextureSize:A,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:H,maxVaryings:F,maxFragmentUniforms:I,vertexTextures:ie,maxSamples:K}}function cb(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Vr,o=new Wn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){let y=v.length!==0||x||n!==0||r;return r=x,n=v.length,y},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(v,x){t=u(v,x,0)},this.setState=function(v,x,y){let S=v.clippingPlanes,A=v.clipIntersection,_=v.clipShadows,f=i.get(v);if(!r||S===null||S.length===0||s&&!_)s?u(null):d();else{let H=s?0:n,F=H*4,I=f.clippingState||null;c.value=I,I=u(S,x,F,y);for(let ie=0;ie!==F;++ie)I[ie]=t[ie];f.clippingState=I,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=H}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(v,x,y,S){let A=v!==null?v.length:0,_=null;if(A!==0){if(_=c.value,S!==!0||_===null){let f=y+A*4,H=x.matrixWorldInverse;o.getNormalMatrix(H),(_===null||_.length<f)&&(_=new Float32Array(f));for(let F=0,I=y;F!==A;++F,I+=4)a.copy(v[F]).applyMatrix4(H,o),a.normal.toArray(_,I),_[I+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,_}}function ub(i){let e=new WeakMap;function t(a,o){return o===Wf?a.mapping=hl:o===qf&&(a.mapping=fl),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wf||o===qf)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let d=new sc(c.height);return d.fromEquirectangularTexture(i,a),e.set(a,d),a.addEventListener("dispose",r),t(d.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var xc=4,sv=[.125,.215,.35,.446,.526,.582],_l=20,em=new cl,av=new pn,tm=null,nm=0,im=0,rm=!1,xl=(1+Math.sqrt(5))/2,vc=1/xl,ov=[new Y(-xl,vc,0),new Y(xl,vc,0),new Y(-vc,0,xl),new Y(vc,0,xl),new Y(0,xl,-vc),new Y(0,xl,vc),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],yc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){tm=this._renderer.getRenderTarget(),nm=this._renderer.getActiveCubeFace(),im=this._renderer.getActiveMipmapLevel(),rm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tm,nm,im),this._renderer.xr.enabled=rm,e.scissorTest=!1,Ad(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hl||e.mapping===fl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tm=this._renderer.getRenderTarget(),nm=this._renderer.getActiveCubeFace(),im=this._renderer.getActiveMipmapLevel(),rm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Er,minFilter:Er,generateMipmaps:!1,type:Tr,format:_s,colorSpace:nl,depthBuffer:!1},r=lv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lv(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hb(s)),this._blurMaterial=fb(s,e,t)}return r}_compileMaterial(e){let t=new qn(this._lodPlanes[0],e);this._renderer.compile(t,em)}_sceneToCubeUV(e,t,n,r){let o=new Fr(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,v=u.autoClear,x=u.toneMapping;u.getClearColor(av),u.toneMapping=ra,u.autoClear=!1;let y=new Wr({name:"PMREM.Background",side:Ki,depthWrite:!1,depthTest:!1}),S=new qn(new xa,y),A=!1,_=e.background;_?_.isColor&&(y.color.copy(_),e.background=null,A=!0):(y.color.copy(av),A=!0);for(let f=0;f<6;f++){let H=f%3;H===0?(o.up.set(0,c[f],0),o.lookAt(d[f],0,0)):H===1?(o.up.set(0,0,c[f]),o.lookAt(0,d[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,d[f]));let F=this._cubeSize;Ad(r,H*F,f>2?F:0,F,F),u.setRenderTarget(r),A&&u.render(S,o),u.render(e,o)}S.geometry.dispose(),S.material.dispose(),u.toneMapping=x,u.autoClear=v,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===hl||e.mapping===fl;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=uv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cv());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new qn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Ad(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,em)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ov[(r-s-1)%ov.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,v=new qn(this._lodPlanes[r],d),x=d.uniforms,y=this._sizeLods[n]-1,S=isFinite(s)?Math.PI/(2*y):2*Math.PI/(2*_l-1),A=s/S,_=isFinite(s)?1+Math.floor(u*A):_l;_>_l&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${_l}`);let f=[],H=0;for(let Q=0;Q<_l;++Q){let X=Q/A,U=Math.exp(-X*X/2);f.push(U),Q===0?H+=U:Q<_&&(H+=2*U)}for(let Q=0;Q<f.length;Q++)f[Q]=f[Q]/H;x.envMap.value=e.texture,x.samples.value=_,x.weights.value=f,x.latitudinal.value=a==="latitudinal",o&&(x.poleAxis.value=o);let{_lodMax:F}=this;x.dTheta.value=S,x.mipInt.value=F-n;let I=this._sizeLods[r],ie=3*I*(r>F-xc?r-F+xc:0),K=4*(this._cubeSize-I);Ad(t,ie,K,3*I,2*I),c.setRenderTarget(t),c.render(v,em)}};function hb(i){let e=[],t=[],n=[],r=i,s=i-xc+1+sv.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-xc?c=sv[a-i+xc-1]:a===0&&(c=0),n.push(c);let d=1/(o-2),u=-d,v=1+d,x=[u,u,v,u,v,v,u,u,v,v,u,v],y=6,S=6,A=3,_=2,f=1,H=new Float32Array(A*S*y),F=new Float32Array(_*S*y),I=new Float32Array(f*S*y);for(let K=0;K<y;K++){let Q=K%3*2/3-1,X=K>2?0:-1,U=[Q,X,0,Q+2/3,X,0,Q+2/3,X+1,0,Q,X,0,Q+2/3,X+1,0,Q,X+1,0];H.set(U,A*S*K),F.set(x,_*S*K);let D=[K,K,K,K,K,K];I.set(D,f*S*K)}let ie=new oi;ie.setAttribute("position",new Qt(H,A)),ie.setAttribute("uv",new Qt(F,_)),ie.setAttribute("faceIndex",new Qt(I,f)),e.push(ie),r>xc&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lv(i,e,t){let n=new Zi(i,e,t);return n.texture.mapping=Fu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ad(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function fb(i,e,t){let n=new Float32Array(_l),r=new Y(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:_l,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:pm(),fragmentShader:`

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
		`,blending:ia,depthTest:!1,depthWrite:!1})}function cv(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pm(),fragmentShader:`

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
		`,blending:ia,depthTest:!1,depthWrite:!1})}function uv(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ia,depthTest:!1,depthWrite:!1})}function pm(){return`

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
	`}function db(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,d=c===Wf||c===qf,u=c===hl||c===fl;if(d||u){let v=e.get(o),x=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==x)return t===null&&(t=new yc(i)),v=d?t.fromEquirectangular(o,v):t.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),v.texture;if(v!==void 0)return v.texture;{let y=o.image;return d&&y&&y.height>0||u&&y&&r(y)?(t===null&&(t=new yc(i)),v=d?t.fromEquirectangular(o):t.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),o.addEventListener("dispose",s),v.texture):null}}}return o}function r(o){let c=0,d=6;for(let u=0;u<d;u++)o[u]!==void 0&&c++;return c===d}function s(o){let c=o.target;c.removeEventListener("dispose",s);let d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function pb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&pl("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function mb(i,e,t,n){let r={},s=new WeakMap;function a(v){let x=v.target;x.index!==null&&e.remove(x.index);for(let S in x.attributes)e.remove(x.attributes[S]);x.removeEventListener("dispose",a),delete r[x.id];let y=s.get(x);y&&(e.remove(y),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function o(v,x){return r[x.id]===!0||(x.addEventListener("dispose",a),r[x.id]=!0,t.memory.geometries++),x}function c(v){let x=v.attributes;for(let y in x)e.update(x[y],i.ARRAY_BUFFER)}function d(v){let x=[],y=v.index,S=v.attributes.position,A=0;if(y!==null){let H=y.array;A=y.version;for(let F=0,I=H.length;F<I;F+=3){let ie=H[F+0],K=H[F+1],Q=H[F+2];x.push(ie,K,K,Q,Q,ie)}}else if(S!==void 0){let H=S.array;A=S.version;for(let F=0,I=H.length/3-1;F<I;F+=3){let ie=F+0,K=F+1,Q=F+2;x.push(ie,K,K,Q,Q,ie)}}else return;let _=new(Y0(x)?fu:hu)(x,1);_.version=A;let f=s.get(v);f&&e.remove(f),s.set(v,_)}function u(v){let x=s.get(v);if(x){let y=v.index;y!==null&&x.version<y.version&&d(v)}else d(v);return s.get(v)}return{get:o,update:c,getWireframeAttribute:u}}function gb(i,e,t){let n;function r(x){n=x}let s,a;function o(x){s=x.type,a=x.bytesPerElement}function c(x,y){i.drawElements(n,y,s,x*a),t.update(y,n,1)}function d(x,y,S){S!==0&&(i.drawElementsInstanced(n,y,s,x*a,S),t.update(y,n,S))}function u(x,y,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,y,0,s,x,0,S);let _=0;for(let f=0;f<S;f++)_+=y[f];t.update(_,n,1)}function v(x,y,S,A){if(S===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let f=0;f<x.length;f++)d(x[f]/a,y[f],A[f]);else{_.multiDrawElementsInstancedWEBGL(n,y,0,s,x,0,A,0,S);let f=0;for(let H=0;H<S;H++)f+=y[H]*A[H];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=v}function vb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function xb(i,e,t){let n=new WeakMap,r=new ni;function s(a,o,c){let d=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=u!==void 0?u.length:0,x=n.get(o);if(x===void 0||x.count!==v){let U=function(){Q.dispose(),n.delete(o),o.removeEventListener("dispose",U)};x!==void 0&&x.texture.dispose();let y=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],H=o.morphAttributes.color||[],F=0;y===!0&&(F=1),S===!0&&(F=2),A===!0&&(F=3);let I=o.attributes.position.count*F,ie=1;I>e.maxTextureSize&&(ie=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let K=new Float32Array(I*ie*4*v),Q=new uu(K,I,ie,v);Q.type=Hs,Q.needsUpdate=!0;let X=F*4;for(let D=0;D<v;D++){let j=_[D],Ee=f[D],pe=H[D],Ae=I*ie*4*D;for(let J=0;J<j.count;J++){let Pe=J*X;y===!0&&(r.fromBufferAttribute(j,J),K[Ae+Pe+0]=r.x,K[Ae+Pe+1]=r.y,K[Ae+Pe+2]=r.z,K[Ae+Pe+3]=0),S===!0&&(r.fromBufferAttribute(Ee,J),K[Ae+Pe+4]=r.x,K[Ae+Pe+5]=r.y,K[Ae+Pe+6]=r.z,K[Ae+Pe+7]=0),A===!0&&(r.fromBufferAttribute(pe,J),K[Ae+Pe+8]=r.x,K[Ae+Pe+9]=r.y,K[Ae+Pe+10]=r.z,K[Ae+Pe+11]=pe.itemSize===4?r.w:1)}}x={count:v,texture:Q,size:new st(I,ie)},n.set(o,x),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let y=0;for(let A=0;A<d.length;A++)y+=d[A];let S=o.morphTargetsRelative?1:1-y;c.getUniforms().setValue(i,"morphTargetBaseInfluence",S),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:s}}function _b(i,e,t,n){let r=new WeakMap;function s(c){let d=n.render.frame,u=c.geometry,v=e.get(c,u);if(r.get(v)!==d&&(e.update(v),r.set(v,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==d&&(x.update(),r.set(x,d))}return v}function a(){r=new WeakMap}function o(c){let d=c.target;d.removeEventListener("dispose",o),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:a}}var Cv=new ur,hv=new vu(1,1),Pv=new uu,Iv=new af,Lv=new pu,fv=[],dv=[],pv=new Float32Array(16),mv=new Float32Array(9),gv=new Float32Array(4);function Mc(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=fv[r];if(s===void 0&&(s=new Float32Array(r),fv[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function hr(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fr(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pd(i,e){let t=dv[e];t===void 0&&(t=new Int32Array(e),dv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hr(t,e))return;i.uniform2fv(this.addr,e),fr(t,e)}}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hr(t,e))return;i.uniform3fv(this.addr,e),fr(t,e)}}function Sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hr(t,e))return;i.uniform4fv(this.addr,e),fr(t,e)}}function Eb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hr(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fr(t,e)}else{if(hr(t,n))return;gv.set(n),i.uniformMatrix2fv(this.addr,!1,gv),fr(t,n)}}function wb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hr(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fr(t,e)}else{if(hr(t,n))return;mv.set(n),i.uniformMatrix3fv(this.addr,!1,mv),fr(t,n)}}function Tb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hr(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fr(t,e)}else{if(hr(t,n))return;pv.set(n),i.uniformMatrix4fv(this.addr,!1,pv),fr(t,n)}}function Ab(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hr(t,e))return;i.uniform2iv(this.addr,e),fr(t,e)}}function Cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hr(t,e))return;i.uniform3iv(this.addr,e),fr(t,e)}}function Pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hr(t,e))return;i.uniform4iv(this.addr,e),fr(t,e)}}function Ib(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hr(t,e))return;i.uniform2uiv(this.addr,e),fr(t,e)}}function Db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hr(t,e))return;i.uniform3uiv(this.addr,e),fr(t,e)}}function Fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hr(t,e))return;i.uniform4uiv(this.addr,e),fr(t,e)}}function Ub(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(hv.compareFunction=X0,s=hv):s=Cv,t.setTexture2D(e||s,r)}function Nb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Iv,r)}function Bb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Lv,r)}function zb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Pv,r)}function kb(i){switch(i){case 5126:return yb;case 35664:return Mb;case 35665:return bb;case 35666:return Sb;case 35674:return Eb;case 35675:return wb;case 35676:return Tb;case 5124:case 35670:return Ab;case 35667:case 35671:return Rb;case 35668:case 35672:return Cb;case 35669:case 35673:return Pb;case 5125:return Ib;case 36294:return Lb;case 36295:return Db;case 36296:return Fb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ub;case 35679:case 36299:case 36307:return Nb;case 35680:case 36300:case 36308:case 36293:return Bb;case 36289:case 36303:case 36311:case 36292:return zb}}function Ob(i,e){i.uniform1fv(this.addr,e)}function Hb(i,e){let t=Mc(e,this.size,2);i.uniform2fv(this.addr,t)}function Vb(i,e){let t=Mc(e,this.size,3);i.uniform3fv(this.addr,t)}function Gb(i,e){let t=Mc(e,this.size,4);i.uniform4fv(this.addr,t)}function Wb(i,e){let t=Mc(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qb(i,e){let t=Mc(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xb(i,e){let t=Mc(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zb(i,e){i.uniform1iv(this.addr,e)}function Yb(i,e){i.uniform2iv(this.addr,e)}function Kb(i,e){i.uniform3iv(this.addr,e)}function $b(i,e){i.uniform4iv(this.addr,e)}function Jb(i,e){i.uniform1uiv(this.addr,e)}function Qb(i,e){i.uniform2uiv(this.addr,e)}function jb(i,e){i.uniform3uiv(this.addr,e)}function eS(i,e){i.uniform4uiv(this.addr,e)}function tS(i,e,t){let n=this.cache,r=e.length,s=Pd(t,r);hr(n,s)||(i.uniform1iv(this.addr,s),fr(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Cv,s[a])}function nS(i,e,t){let n=this.cache,r=e.length,s=Pd(t,r);hr(n,s)||(i.uniform1iv(this.addr,s),fr(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Iv,s[a])}function iS(i,e,t){let n=this.cache,r=e.length,s=Pd(t,r);hr(n,s)||(i.uniform1iv(this.addr,s),fr(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Lv,s[a])}function rS(i,e,t){let n=this.cache,r=e.length,s=Pd(t,r);hr(n,s)||(i.uniform1iv(this.addr,s),fr(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Pv,s[a])}function sS(i){switch(i){case 5126:return Ob;case 35664:return Hb;case 35665:return Vb;case 35666:return Gb;case 35674:return Wb;case 35675:return qb;case 35676:return Xb;case 5124:case 35670:return Zb;case 35667:case 35671:return Yb;case 35668:case 35672:return Kb;case 35669:case 35673:return $b;case 5125:return Jb;case 36294:return Qb;case 36295:return jb;case 36296:return eS;case 35678:case 36198:case 36298:case 36306:case 35682:return tS;case 35679:case 36299:case 36307:return nS;case 35680:case 36300:case 36308:case 36293:return iS;case 36289:case 36303:case 36311:case 36292:return rS}}var am=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kb(t.type)}},om=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sS(t.type)}},lm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},sm=/(\w+)(\])?(\[|\.)?/g;function vv(i,e){i.seq.push(e),i.map[e.id]=e}function aS(i,e,t){let n=i.name,r=n.length;for(sm.lastIndex=0;;){let s=sm.exec(n),a=sm.lastIndex,o=s[1],c=s[2]==="]",d=s[3];if(c&&(o=o|0),d===void 0||d==="["&&a+2===r){vv(t,d===void 0?new am(o,i,e):new om(o,i,e));break}else{let v=t.map[o];v===void 0&&(v=new lm(o),vv(t,v)),t=v}}}var _c=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);aS(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function xv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var oS=37297,lS=0;function cS(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var _v=new Wn;function uS(i){si._getMatrix(_v,si.workingColorSpace,i);let e=`mat3( ${_v.elements.map(t=>t.toFixed(4))} )`;switch(si.getTransfer(i)){case ou:return[e,"LinearTransferOETF"];case pi:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+cS(i.getShaderSource(e),a)}else return r}function hS(i,e){let t=uS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fS(i,e){let t;switch(e){case kf:t="Linear";break;case Of:t="Reinhard";break;case Hf:t="Cineon";break;case Vf:t="ACESFilmic";break;case Gf:t="AgX";break;case pc:t="Neutral";break;case z1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rd=new Y;function dS(){si.getLuminanceCoefficients(Rd);let i=Rd.x.toFixed(4),e=Rd.y.toFixed(4),t=Rd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hu).join(`
`)}function mS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Hu(i){return i!==""}function Mv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vS=/^[ \t]*#include +<([\w\d./]+)>/gm;function cm(i){return i.replace(vS,_S)}var xS=new Map;function _S(i,e){let t=Zn[e];if(t===void 0){let n=xS.get(e);if(n!==void 0)t=Zn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return cm(t)}var yS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sv(i){return i.replace(yS,MS)}function MS(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ev(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function bS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===P0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_a&&(e="SHADOWMAP_TYPE_VSM"),e}function SS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hl:case fl:e="ENVMAP_TYPE_CUBE";break;case Fu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ES(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===fl&&(e="ENVMAP_MODE_REFRACTION"),e}function wS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case D0:e="ENVMAP_BLENDING_MULTIPLY";break;case N1:e="ENVMAP_BLENDING_MIX";break;case B1:e="ENVMAP_BLENDING_ADD";break}return e}function TS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function AS(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=bS(t),d=SS(t),u=ES(t),v=wS(t),x=TS(t),y=pS(t),S=mS(s),A=r.createProgram(),_,f,H=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Hu).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Hu).join(`
`),f.length>0&&(f+=`
`)):(_=[Ev(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hu).join(`
`),f=[Ev(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ra?"#define TONE_MAPPING":"",t.toneMapping!==ra?Zn.tonemapping_pars_fragment:"",t.toneMapping!==ra?fS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Zn.colorspace_pars_fragment,hS("linearToOutputTexel",t.outputColorSpace),dS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hu).join(`
`)),a=cm(a),a=Mv(a,t),a=bv(a,t),o=cm(o),o=Mv(o,t),o=bv(o,t),a=Sv(a),o=Sv(o),t.isRawShaderMaterial!==!0&&(H=`#version 300 es
`,_=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===Z0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Z0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let F=H+_+a,I=H+f+o,ie=xv(r,r.VERTEX_SHADER,F),K=xv(r,r.FRAGMENT_SHADER,I);r.attachShader(A,ie),r.attachShader(A,K),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function Q(j){if(i.debug.checkShaderErrors){let Ee=r.getProgramInfoLog(A).trim(),pe=r.getShaderInfoLog(ie).trim(),Ae=r.getShaderInfoLog(K).trim(),J=!0,Pe=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,A,ie,K);else{let it=yv(r,ie,"vertex"),Ce=yv(r,K,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+Ee+`
`+it+`
`+Ce)}else Ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ee):(pe===""||Ae==="")&&(Pe=!1);Pe&&(j.diagnostics={runnable:J,programLog:Ee,vertexShader:{log:pe,prefix:_},fragmentShader:{log:Ae,prefix:f}})}r.deleteShader(ie),r.deleteShader(K),X=new _c(r,A),U=gS(r,A)}let X;this.getUniforms=function(){return X===void 0&&Q(this),X};let U;this.getAttributes=function(){return U===void 0&&Q(this),U};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(A,oS)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lS++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=ie,this.fragmentShader=K,this}var RS=0,um=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hm(e),t.set(e,n)),n}},hm=class{constructor(e){this.id=RS++,this.code=e,this.usedTimes=0}};function CS(i,e,t,n,r,s,a){let o=new ic,c=new um,d=new Set,u=[],v=r.logarithmicDepthBuffer,x=r.vertexTextures,y=r.precision,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(U){return d.add(U),U===0?"uv":`uv${U}`}function _(U,D,j,Ee,pe){let Ae=Ee.fog,J=pe.geometry,Pe=U.isMeshStandardMaterial?Ee.environment:null,it=(U.isMeshStandardMaterial?t:e).get(U.envMap||Pe),Ce=it&&it.mapping===Fu?it.image.height:null,ut=S[U.type];U.precision!==null&&(y=r.getMaxPrecision(U.precision),y!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",y,"instead."));let yt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,We=yt!==void 0?yt.length:0,cn=0;J.morphAttributes.position!==void 0&&(cn=1),J.morphAttributes.normal!==void 0&&(cn=2),J.morphAttributes.color!==void 0&&(cn=3);let yn,me,tt,Pt;if(ut){let Ft=Ma[ut];yn=Ft.vertexShader,me=Ft.fragmentShader}else yn=U.vertexShader,me=U.fragmentShader,c.update(U),tt=c.getVertexShaderID(U),Pt=c.getFragmentShaderID(U);let pt=i.getRenderTarget(),Zt=i.state.buffers.depth.getReversed(),Fn=pe.isInstancedMesh===!0,Mn=pe.isBatchedMesh===!0,mn=!!U.map,qe=!!U.matcap,ve=!!it,V=!!U.aoMap,Rt=!!U.lightMap,ht=!!U.bumpMap,Bt=!!U.normalMap,mt=!!U.displacementMap,Tn=!!U.emissiveMap,Dt=!!U.metalnessMap,z=!!U.roughnessMap,R=U.anisotropy>0,he=U.clearcoat>0,Te=U.dispersion>0,we=U.iridescence>0,Le=U.sheen>0,qt=U.transmission>0,ft=R&&!!U.anisotropyMap,kt=he&&!!U.clearcoatMap,Yt=he&&!!U.clearcoatNormalMap,Ye=he&&!!U.clearcoatRoughnessMap,St=we&&!!U.iridescenceMap,un=we&&!!U.iridescenceThicknessMap,In=Le&&!!U.sheenColorMap,Ht=Le&&!!U.sheenRoughnessMap,An=!!U.specularMap,Vt=!!U.specularColorMap,bn=!!U.specularIntensityMap,le=qt&&!!U.transmissionMap,Je=qt&&!!U.thicknessMap,Ie=!!U.gradientMap,Ge=!!U.alphaMap,gt=U.alphaTest>0,Tt=!!U.alphaHash,Rn=!!U.extensions,On=ra;U.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(On=i.toneMapping);let ci={shaderID:ut,shaderType:U.type,shaderName:U.name,vertexShader:yn,fragmentShader:me,defines:U.defines,customVertexShaderID:tt,customFragmentShaderID:Pt,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:y,batching:Mn,batchingColor:Mn&&pe._colorsTexture!==null,instancing:Fn,instancingColor:Fn&&pe.instanceColor!==null,instancingMorph:Fn&&pe.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:nl,alphaToCoverage:!!U.alphaToCoverage,map:mn,matcap:qe,envMap:ve,envMapMode:ve&&it.mapping,envMapCubeUVHeight:Ce,aoMap:V,lightMap:Rt,bumpMap:ht,normalMap:Bt,displacementMap:x&&mt,emissiveMap:Tn,normalMapObjectSpace:Bt&&U.normalMapType===V1,normalMapTangentSpace:Bt&&U.normalMapType===q0,metalnessMap:Dt,roughnessMap:z,anisotropy:R,anisotropyMap:ft,clearcoat:he,clearcoatMap:kt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:Ye,dispersion:Te,iridescence:we,iridescenceMap:St,iridescenceThicknessMap:un,sheen:Le,sheenColorMap:In,sheenRoughnessMap:Ht,specularMap:An,specularColorMap:Vt,specularIntensityMap:bn,transmission:qt,transmissionMap:le,thicknessMap:Je,gradientMap:Ie,opaque:U.transparent===!1&&U.blending===jo&&U.alphaToCoverage===!1,alphaMap:Ge,alphaTest:gt,alphaHash:Tt,combine:U.combine,mapUv:mn&&A(U.map.channel),aoMapUv:V&&A(U.aoMap.channel),lightMapUv:Rt&&A(U.lightMap.channel),bumpMapUv:ht&&A(U.bumpMap.channel),normalMapUv:Bt&&A(U.normalMap.channel),displacementMapUv:mt&&A(U.displacementMap.channel),emissiveMapUv:Tn&&A(U.emissiveMap.channel),metalnessMapUv:Dt&&A(U.metalnessMap.channel),roughnessMapUv:z&&A(U.roughnessMap.channel),anisotropyMapUv:ft&&A(U.anisotropyMap.channel),clearcoatMapUv:kt&&A(U.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&A(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ye&&A(U.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&A(U.iridescenceMap.channel),iridescenceThicknessMapUv:un&&A(U.iridescenceThicknessMap.channel),sheenColorMapUv:In&&A(U.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&A(U.sheenRoughnessMap.channel),specularMapUv:An&&A(U.specularMap.channel),specularColorMapUv:Vt&&A(U.specularColorMap.channel),specularIntensityMapUv:bn&&A(U.specularIntensityMap.channel),transmissionMapUv:le&&A(U.transmissionMap.channel),thicknessMapUv:Je&&A(U.thicknessMap.channel),alphaMapUv:Ge&&A(U.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Bt||R),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:pe.isPoints===!0&&!!J.attributes.uv&&(mn||Ge),fog:!!Ae,useFog:U.fog===!0,fogExp2:!!Ae&&Ae.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Zt,skinning:pe.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:We,morphTextureStride:cn,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:U.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:On,decodeVideoTexture:mn&&U.map.isVideoTexture===!0&&si.getTransfer(U.map.colorSpace)===pi,decodeVideoTextureEmissive:Tn&&U.emissiveMap.isVideoTexture===!0&&si.getTransfer(U.emissiveMap.colorSpace)===pi,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===Fi,flipSided:U.side===Ki,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:Rn&&U.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rn&&U.extensions.multiDraw===!0||Mn)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return ci.vertexUv1s=d.has(1),ci.vertexUv2s=d.has(2),ci.vertexUv3s=d.has(3),d.clear(),ci}function f(U){let D=[];if(U.shaderID?D.push(U.shaderID):(D.push(U.customVertexShaderID),D.push(U.customFragmentShaderID)),U.defines!==void 0)for(let j in U.defines)D.push(j),D.push(U.defines[j]);return U.isRawShaderMaterial===!1&&(H(D,U),F(D,U),D.push(i.outputColorSpace)),D.push(U.customProgramCacheKey),D.join()}function H(U,D){U.push(D.precision),U.push(D.outputColorSpace),U.push(D.envMapMode),U.push(D.envMapCubeUVHeight),U.push(D.mapUv),U.push(D.alphaMapUv),U.push(D.lightMapUv),U.push(D.aoMapUv),U.push(D.bumpMapUv),U.push(D.normalMapUv),U.push(D.displacementMapUv),U.push(D.emissiveMapUv),U.push(D.metalnessMapUv),U.push(D.roughnessMapUv),U.push(D.anisotropyMapUv),U.push(D.clearcoatMapUv),U.push(D.clearcoatNormalMapUv),U.push(D.clearcoatRoughnessMapUv),U.push(D.iridescenceMapUv),U.push(D.iridescenceThicknessMapUv),U.push(D.sheenColorMapUv),U.push(D.sheenRoughnessMapUv),U.push(D.specularMapUv),U.push(D.specularColorMapUv),U.push(D.specularIntensityMapUv),U.push(D.transmissionMapUv),U.push(D.thicknessMapUv),U.push(D.combine),U.push(D.fogExp2),U.push(D.sizeAttenuation),U.push(D.morphTargetsCount),U.push(D.morphAttributeCount),U.push(D.numDirLights),U.push(D.numPointLights),U.push(D.numSpotLights),U.push(D.numSpotLightMaps),U.push(D.numHemiLights),U.push(D.numRectAreaLights),U.push(D.numDirLightShadows),U.push(D.numPointLightShadows),U.push(D.numSpotLightShadows),U.push(D.numSpotLightShadowsWithMaps),U.push(D.numLightProbes),U.push(D.shadowMapType),U.push(D.toneMapping),U.push(D.numClippingPlanes),U.push(D.numClipIntersection),U.push(D.depthPacking)}function F(U,D){o.disableAll(),D.supportsVertexTextures&&o.enable(0),D.instancing&&o.enable(1),D.instancingColor&&o.enable(2),D.instancingMorph&&o.enable(3),D.matcap&&o.enable(4),D.envMap&&o.enable(5),D.normalMapObjectSpace&&o.enable(6),D.normalMapTangentSpace&&o.enable(7),D.clearcoat&&o.enable(8),D.iridescence&&o.enable(9),D.alphaTest&&o.enable(10),D.vertexColors&&o.enable(11),D.vertexAlphas&&o.enable(12),D.vertexUv1s&&o.enable(13),D.vertexUv2s&&o.enable(14),D.vertexUv3s&&o.enable(15),D.vertexTangents&&o.enable(16),D.anisotropy&&o.enable(17),D.alphaHash&&o.enable(18),D.batching&&o.enable(19),D.dispersion&&o.enable(20),D.batchingColor&&o.enable(21),U.push(o.mask),o.disableAll(),D.fog&&o.enable(0),D.useFog&&o.enable(1),D.flatShading&&o.enable(2),D.logarithmicDepthBuffer&&o.enable(3),D.reverseDepthBuffer&&o.enable(4),D.skinning&&o.enable(5),D.morphTargets&&o.enable(6),D.morphNormals&&o.enable(7),D.morphColors&&o.enable(8),D.premultipliedAlpha&&o.enable(9),D.shadowMapEnabled&&o.enable(10),D.doubleSided&&o.enable(11),D.flipSided&&o.enable(12),D.useDepthPacking&&o.enable(13),D.dithering&&o.enable(14),D.transmission&&o.enable(15),D.sheen&&o.enable(16),D.opaque&&o.enable(17),D.pointsUvs&&o.enable(18),D.decodeVideoTexture&&o.enable(19),D.decodeVideoTextureEmissive&&o.enable(20),D.alphaToCoverage&&o.enable(21),U.push(o.mask)}function I(U){let D=S[U.type],j;if(D){let Ee=Ma[D];j=$a.clone(Ee.uniforms)}else j=U.uniforms;return j}function ie(U,D){let j;for(let Ee=0,pe=u.length;Ee<pe;Ee++){let Ae=u[Ee];if(Ae.cacheKey===D){j=Ae,++j.usedTimes;break}}return j===void 0&&(j=new AS(i,D,U,s),u.push(j)),j}function K(U){if(--U.usedTimes===0){let D=u.indexOf(U);u[D]=u[u.length-1],u.pop(),U.destroy()}}function Q(U){c.remove(U)}function X(){c.dispose()}return{getParameters:_,getProgramCacheKey:f,getUniforms:I,acquireProgram:ie,releaseProgram:K,releaseShaderCache:Q,programs:u,dispose:X}}function PS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function IS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function wv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tv(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(v,x,y,S,A,_){let f=i[e];return f===void 0?(f={id:v.id,object:v,geometry:x,material:y,groupOrder:S,renderOrder:v.renderOrder,z:A,group:_},i[e]=f):(f.id=v.id,f.object=v,f.geometry=x,f.material=y,f.groupOrder=S,f.renderOrder=v.renderOrder,f.z=A,f.group=_),e++,f}function o(v,x,y,S,A,_){let f=a(v,x,y,S,A,_);y.transmission>0?n.push(f):y.transparent===!0?r.push(f):t.push(f)}function c(v,x,y,S,A,_){let f=a(v,x,y,S,A,_);y.transmission>0?n.unshift(f):y.transparent===!0?r.unshift(f):t.unshift(f)}function d(v,x){t.length>1&&t.sort(v||IS),n.length>1&&n.sort(x||wv),r.length>1&&r.sort(x||wv)}function u(){for(let v=e,x=i.length;v<x;v++){let y=i[v];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:d}}function LS(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Tv,i.set(n,[a])):r>=s.length?(a=new Tv,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function DS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new pn};break;case"SpotLight":t={position:new Y,direction:new Y,color:new pn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new pn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new pn,groundColor:new pn};break;case"RectAreaLight":t={color:new pn,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function FS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var US=0;function NS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function BS(i){let e=new DS,t=FS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new Y);let r=new Y,s=new vi,a=new vi;function o(d){let u=0,v=0,x=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let y=0,S=0,A=0,_=0,f=0,H=0,F=0,I=0,ie=0,K=0,Q=0;d.sort(NS);for(let U=0,D=d.length;U<D;U++){let j=d[U],Ee=j.color,pe=j.intensity,Ae=j.distance,J=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)u+=Ee.r*pe,v+=Ee.g*pe,x+=Ee.b*pe;else if(j.isLightProbe){for(let Pe=0;Pe<9;Pe++)n.probe[Pe].addScaledVector(j.sh.coefficients[Pe],pe);Q++}else if(j.isDirectionalLight){let Pe=e.get(j);if(Pe.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let it=j.shadow,Ce=t.get(j);Ce.shadowIntensity=it.intensity,Ce.shadowBias=it.bias,Ce.shadowNormalBias=it.normalBias,Ce.shadowRadius=it.radius,Ce.shadowMapSize=it.mapSize,n.directionalShadow[y]=Ce,n.directionalShadowMap[y]=J,n.directionalShadowMatrix[y]=j.shadow.matrix,H++}n.directional[y]=Pe,y++}else if(j.isSpotLight){let Pe=e.get(j);Pe.position.setFromMatrixPosition(j.matrixWorld),Pe.color.copy(Ee).multiplyScalar(pe),Pe.distance=Ae,Pe.coneCos=Math.cos(j.angle),Pe.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),Pe.decay=j.decay,n.spot[A]=Pe;let it=j.shadow;if(j.map&&(n.spotLightMap[ie]=j.map,ie++,it.updateMatrices(j),j.castShadow&&K++),n.spotLightMatrix[A]=it.matrix,j.castShadow){let Ce=t.get(j);Ce.shadowIntensity=it.intensity,Ce.shadowBias=it.bias,Ce.shadowNormalBias=it.normalBias,Ce.shadowRadius=it.radius,Ce.shadowMapSize=it.mapSize,n.spotShadow[A]=Ce,n.spotShadowMap[A]=J,I++}A++}else if(j.isRectAreaLight){let Pe=e.get(j);Pe.color.copy(Ee).multiplyScalar(pe),Pe.halfWidth.set(j.width*.5,0,0),Pe.halfHeight.set(0,j.height*.5,0),n.rectArea[_]=Pe,_++}else if(j.isPointLight){let Pe=e.get(j);if(Pe.color.copy(j.color).multiplyScalar(j.intensity),Pe.distance=j.distance,Pe.decay=j.decay,j.castShadow){let it=j.shadow,Ce=t.get(j);Ce.shadowIntensity=it.intensity,Ce.shadowBias=it.bias,Ce.shadowNormalBias=it.normalBias,Ce.shadowRadius=it.radius,Ce.shadowMapSize=it.mapSize,Ce.shadowCameraNear=it.camera.near,Ce.shadowCameraFar=it.camera.far,n.pointShadow[S]=Ce,n.pointShadowMap[S]=J,n.pointShadowMatrix[S]=j.shadow.matrix,F++}n.point[S]=Pe,S++}else if(j.isHemisphereLight){let Pe=e.get(j);Pe.skyColor.copy(j.color).multiplyScalar(pe),Pe.groundColor.copy(j.groundColor).multiplyScalar(pe),n.hemi[f]=Pe,f++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=v,n.ambient[2]=x;let X=n.hash;(X.directionalLength!==y||X.pointLength!==S||X.spotLength!==A||X.rectAreaLength!==_||X.hemiLength!==f||X.numDirectionalShadows!==H||X.numPointShadows!==F||X.numSpotShadows!==I||X.numSpotMaps!==ie||X.numLightProbes!==Q)&&(n.directional.length=y,n.spot.length=A,n.rectArea.length=_,n.point.length=S,n.hemi.length=f,n.directionalShadow.length=H,n.directionalShadowMap.length=H,n.pointShadow.length=F,n.pointShadowMap.length=F,n.spotShadow.length=I,n.spotShadowMap.length=I,n.directionalShadowMatrix.length=H,n.pointShadowMatrix.length=F,n.spotLightMatrix.length=I+ie-K,n.spotLightMap.length=ie,n.numSpotLightShadowsWithMaps=K,n.numLightProbes=Q,X.directionalLength=y,X.pointLength=S,X.spotLength=A,X.rectAreaLength=_,X.hemiLength=f,X.numDirectionalShadows=H,X.numPointShadows=F,X.numSpotShadows=I,X.numSpotMaps=ie,X.numLightProbes=Q,n.version=US++)}function c(d,u){let v=0,x=0,y=0,S=0,A=0,_=u.matrixWorldInverse;for(let f=0,H=d.length;f<H;f++){let F=d[f];if(F.isDirectionalLight){let I=n.directional[v];I.direction.setFromMatrixPosition(F.matrixWorld),r.setFromMatrixPosition(F.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(_),v++}else if(F.isSpotLight){let I=n.spot[y];I.position.setFromMatrixPosition(F.matrixWorld),I.position.applyMatrix4(_),I.direction.setFromMatrixPosition(F.matrixWorld),r.setFromMatrixPosition(F.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(_),y++}else if(F.isRectAreaLight){let I=n.rectArea[S];I.position.setFromMatrixPosition(F.matrixWorld),I.position.applyMatrix4(_),a.identity(),s.copy(F.matrixWorld),s.premultiply(_),a.extractRotation(s),I.halfWidth.set(F.width*.5,0,0),I.halfHeight.set(0,F.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),S++}else if(F.isPointLight){let I=n.point[x];I.position.setFromMatrixPosition(F.matrixWorld),I.position.applyMatrix4(_),x++}else if(F.isHemisphereLight){let I=n.hemi[A];I.direction.setFromMatrixPosition(F.matrixWorld),I.direction.transformDirection(_),A++}}}return{setup:o,setupView:c,state:n}}function Av(i){let e=new BS(i),t=[],n=[];function r(u){d.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function zS(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Av(i),e.set(r,[o])):s>=a.length?(o=new Av(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var kS=`void main() {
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
}`;function HS(i,e,t){let n=new oc,r=new st,s=new st,a=new ni,o=new gf({depthPacking:H1}),c=new vf,d={},u=t.maxTextureSize,v={[na]:Ki,[Ki]:na,[Fi]:Fi},x=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:kS,fragmentShader:OS}),y=x.clone();y.defines.HORIZONTAL_PASS=1;let S=new oi;S.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new qn(S,x),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=P0;let f=this.type;this.render=function(K,Q,X){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||K.length===0)return;let U=i.getRenderTarget(),D=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),Ee=i.state;Ee.setBlending(ia),Ee.buffers.color.setClear(1,1,1,1),Ee.buffers.depth.setTest(!0),Ee.setScissorTest(!1);let pe=f!==_a&&this.type===_a,Ae=f===_a&&this.type!==_a;for(let J=0,Pe=K.length;J<Pe;J++){let it=K[J],Ce=it.shadow;if(Ce===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(Ce.autoUpdate===!1&&Ce.needsUpdate===!1)continue;r.copy(Ce.mapSize);let ut=Ce.getFrameExtents();if(r.multiply(ut),s.copy(Ce.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ut.x),r.x=s.x*ut.x,Ce.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ut.y),r.y=s.y*ut.y,Ce.mapSize.y=s.y)),Ce.map===null||pe===!0||Ae===!0){let We=this.type!==_a?{minFilter:Gr,magFilter:Gr}:{};Ce.map!==null&&Ce.map.dispose(),Ce.map=new Zi(r.x,r.y,We),Ce.map.texture.name=it.name+".shadowMap",Ce.camera.updateProjectionMatrix()}i.setRenderTarget(Ce.map),i.clear();let yt=Ce.getViewportCount();for(let We=0;We<yt;We++){let cn=Ce.getViewport(We);a.set(s.x*cn.x,s.y*cn.y,s.x*cn.z,s.y*cn.w),Ee.viewport(a),Ce.updateMatrices(it,We),n=Ce.getFrustum(),I(Q,X,Ce.camera,it,this.type)}Ce.isPointLightShadow!==!0&&this.type===_a&&H(Ce,X),Ce.needsUpdate=!1}f=this.type,_.needsUpdate=!1,i.setRenderTarget(U,D,j)};function H(K,Q){let X=e.update(A);x.defines.VSM_SAMPLES!==K.blurSamples&&(x.defines.VSM_SAMPLES=K.blurSamples,y.defines.VSM_SAMPLES=K.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),K.mapPass===null&&(K.mapPass=new Zi(r.x,r.y)),x.uniforms.shadow_pass.value=K.map.texture,x.uniforms.resolution.value=K.mapSize,x.uniforms.radius.value=K.radius,i.setRenderTarget(K.mapPass),i.clear(),i.renderBufferDirect(Q,null,X,x,A,null),y.uniforms.shadow_pass.value=K.mapPass.texture,y.uniforms.resolution.value=K.mapSize,y.uniforms.radius.value=K.radius,i.setRenderTarget(K.map),i.clear(),i.renderBufferDirect(Q,null,X,y,A,null)}function F(K,Q,X,U){let D=null,j=X.isPointLight===!0?K.customDistanceMaterial:K.customDepthMaterial;if(j!==void 0)D=j;else if(D=X.isPointLight===!0?c:o,i.localClippingEnabled&&Q.clipShadows===!0&&Array.isArray(Q.clippingPlanes)&&Q.clippingPlanes.length!==0||Q.displacementMap&&Q.displacementScale!==0||Q.alphaMap&&Q.alphaTest>0||Q.map&&Q.alphaTest>0){let Ee=D.uuid,pe=Q.uuid,Ae=d[Ee];Ae===void 0&&(Ae={},d[Ee]=Ae);let J=Ae[pe];J===void 0&&(J=D.clone(),Ae[pe]=J,Q.addEventListener("dispose",ie)),D=J}if(D.visible=Q.visible,D.wireframe=Q.wireframe,U===_a?D.side=Q.shadowSide!==null?Q.shadowSide:Q.side:D.side=Q.shadowSide!==null?Q.shadowSide:v[Q.side],D.alphaMap=Q.alphaMap,D.alphaTest=Q.alphaTest,D.map=Q.map,D.clipShadows=Q.clipShadows,D.clippingPlanes=Q.clippingPlanes,D.clipIntersection=Q.clipIntersection,D.displacementMap=Q.displacementMap,D.displacementScale=Q.displacementScale,D.displacementBias=Q.displacementBias,D.wireframeLinewidth=Q.wireframeLinewidth,D.linewidth=Q.linewidth,X.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Ee=i.properties.get(D);Ee.light=X}return D}function I(K,Q,X,U,D){if(K.visible===!1)return;if(K.layers.test(Q.layers)&&(K.isMesh||K.isLine||K.isPoints)&&(K.castShadow||K.receiveShadow&&D===_a)&&(!K.frustumCulled||n.intersectsObject(K))){K.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,K.matrixWorld);let pe=e.update(K),Ae=K.material;if(Array.isArray(Ae)){let J=pe.groups;for(let Pe=0,it=J.length;Pe<it;Pe++){let Ce=J[Pe],ut=Ae[Ce.materialIndex];if(ut&&ut.visible){let yt=F(K,ut,U,D);K.onBeforeShadow(i,K,Q,X,pe,yt,Ce),i.renderBufferDirect(X,null,pe,yt,K,Ce),K.onAfterShadow(i,K,Q,X,pe,yt,Ce)}}}else if(Ae.visible){let J=F(K,Ae,U,D);K.onBeforeShadow(i,K,Q,X,pe,J,null),i.renderBufferDirect(X,null,pe,J,K,null),K.onAfterShadow(i,K,Q,X,pe,J,null)}}let Ee=K.children;for(let pe=0,Ae=Ee.length;pe<Ae;pe++)I(Ee[pe],Q,X,U,D)}function ie(K){K.target.removeEventListener("dispose",ie);for(let X in d){let U=d[X],D=K.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}var VS={[Lf]:Df,[Ff]:Bf,[Uf]:zf,[el]:Nf,[Df]:Lf,[Bf]:Ff,[zf]:Uf,[Nf]:el};function GS(i,e){function t(){let le=!1,Je=new ni,Ie=null,Ge=new ni(0,0,0,0);return{setMask:function(gt){Ie!==gt&&!le&&(i.colorMask(gt,gt,gt,gt),Ie=gt)},setLocked:function(gt){le=gt},setClear:function(gt,Tt,Rn,On,ci){ci===!0&&(gt*=On,Tt*=On,Rn*=On),Je.set(gt,Tt,Rn,On),Ge.equals(Je)===!1&&(i.clearColor(gt,Tt,Rn,On),Ge.copy(Je))},reset:function(){le=!1,Ie=null,Ge.set(-1,0,0,0)}}}function n(){let le=!1,Je=!1,Ie=null,Ge=null,gt=null;return{setReversed:function(Tt){if(Je!==Tt){let Rn=e.get("EXT_clip_control");Je?Rn.clipControlEXT(Rn.LOWER_LEFT_EXT,Rn.ZERO_TO_ONE_EXT):Rn.clipControlEXT(Rn.LOWER_LEFT_EXT,Rn.NEGATIVE_ONE_TO_ONE_EXT);let On=gt;gt=null,this.setClear(On)}Je=Tt},getReversed:function(){return Je},setTest:function(Tt){Tt?pt(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(Tt){Ie!==Tt&&!le&&(i.depthMask(Tt),Ie=Tt)},setFunc:function(Tt){if(Je&&(Tt=VS[Tt]),Ge!==Tt){switch(Tt){case Lf:i.depthFunc(i.NEVER);break;case Df:i.depthFunc(i.ALWAYS);break;case Ff:i.depthFunc(i.LESS);break;case el:i.depthFunc(i.LEQUAL);break;case Uf:i.depthFunc(i.EQUAL);break;case Nf:i.depthFunc(i.GEQUAL);break;case Bf:i.depthFunc(i.GREATER);break;case zf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ge=Tt}},setLocked:function(Tt){le=Tt},setClear:function(Tt){gt!==Tt&&(Je&&(Tt=1-Tt),i.clearDepth(Tt),gt=Tt)},reset:function(){le=!1,Ie=null,Ge=null,gt=null,Je=!1}}}function r(){let le=!1,Je=null,Ie=null,Ge=null,gt=null,Tt=null,Rn=null,On=null,ci=null;return{setTest:function(Ft){le||(Ft?pt(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(Ft){Je!==Ft&&!le&&(i.stencilMask(Ft),Je=Ft)},setFunc:function(Ft,Ui,ki){(Ie!==Ft||Ge!==Ui||gt!==ki)&&(i.stencilFunc(Ft,Ui,ki),Ie=Ft,Ge=Ui,gt=ki)},setOp:function(Ft,Ui,ki){(Tt!==Ft||Rn!==Ui||On!==ki)&&(i.stencilOp(Ft,Ui,ki),Tt=Ft,Rn=Ui,On=ki)},setLocked:function(Ft){le=Ft},setClear:function(Ft){ci!==Ft&&(i.clearStencil(Ft),ci=Ft)},reset:function(){le=!1,Je=null,Ie=null,Ge=null,gt=null,Tt=null,Rn=null,On=null,ci=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,d=new WeakMap,u={},v={},x=new WeakMap,y=[],S=null,A=!1,_=null,f=null,H=null,F=null,I=null,ie=null,K=null,Q=new pn(0,0,0),X=0,U=!1,D=null,j=null,Ee=null,pe=null,Ae=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Pe=!1,it=0,Ce=i.getParameter(i.VERSION);Ce.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Ce)[1]),Pe=it>=1):Ce.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Ce)[1]),Pe=it>=2);let ut=null,yt={},We=i.getParameter(i.SCISSOR_BOX),cn=i.getParameter(i.VIEWPORT),yn=new ni().fromArray(We),me=new ni().fromArray(cn);function tt(le,Je,Ie,Ge){let gt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(le,Tt),i.texParameteri(le,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(le,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rn=0;Rn<Ie;Rn++)le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?i.texImage3D(Je,0,i.RGBA,1,1,Ge,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(Je+Rn,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return Tt}let Pt={};Pt[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(el),ht(!1),Bt(C0),pt(i.CULL_FACE),V(ia);function pt(le){u[le]!==!0&&(i.enable(le),u[le]=!0)}function Zt(le){u[le]!==!1&&(i.disable(le),u[le]=!1)}function Fn(le,Je){return v[le]!==Je?(i.bindFramebuffer(le,Je),v[le]=Je,le===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=Je),le===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=Je),!0):!1}function Mn(le,Je){let Ie=y,Ge=!1;if(le){Ie=x.get(Je),Ie===void 0&&(Ie=[],x.set(Je,Ie));let gt=le.textures;if(Ie.length!==gt.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Rn=gt.length;Tt<Rn;Tt++)Ie[Tt]=i.COLOR_ATTACHMENT0+Tt;Ie.length=gt.length,Ge=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,Ge=!0);Ge&&i.drawBuffers(Ie)}function mn(le){return S!==le?(i.useProgram(le),S=le,!0):!1}let qe={[Mo]:i.FUNC_ADD,[y1]:i.FUNC_SUBTRACT,[M1]:i.FUNC_REVERSE_SUBTRACT};qe[b1]=i.MIN,qe[S1]=i.MAX;let ve={[E1]:i.ZERO,[If]:i.ONE,[w1]:i.SRC_COLOR,[ef]:i.SRC_ALPHA,[I1]:i.SRC_ALPHA_SATURATE,[C1]:i.DST_COLOR,[A1]:i.DST_ALPHA,[T1]:i.ONE_MINUS_SRC_COLOR,[jl]:i.ONE_MINUS_SRC_ALPHA,[P1]:i.ONE_MINUS_DST_COLOR,[R1]:i.ONE_MINUS_DST_ALPHA,[L1]:i.CONSTANT_COLOR,[D1]:i.ONE_MINUS_CONSTANT_COLOR,[F1]:i.CONSTANT_ALPHA,[U1]:i.ONE_MINUS_CONSTANT_ALPHA};function V(le,Je,Ie,Ge,gt,Tt,Rn,On,ci,Ft){if(le===ia){A===!0&&(Zt(i.BLEND),A=!1);return}if(A===!1&&(pt(i.BLEND),A=!0),le!==Pf){if(le!==_||Ft!==U){if((f!==Mo||I!==Mo)&&(i.blendEquation(i.FUNC_ADD),f=Mo,I=Mo),Ft)switch(le){case jo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.ONE,i.ONE);break;case I0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case L0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",le);break}else switch(le){case jo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case I0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case L0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",le);break}H=null,F=null,ie=null,K=null,Q.set(0,0,0),X=0,_=le,U=Ft}return}gt=gt||Je,Tt=Tt||Ie,Rn=Rn||Ge,(Je!==f||gt!==I)&&(i.blendEquationSeparate(qe[Je],qe[gt]),f=Je,I=gt),(Ie!==H||Ge!==F||Tt!==ie||Rn!==K)&&(i.blendFuncSeparate(ve[Ie],ve[Ge],ve[Tt],ve[Rn]),H=Ie,F=Ge,ie=Tt,K=Rn),(On.equals(Q)===!1||ci!==X)&&(i.blendColor(On.r,On.g,On.b,ci),Q.copy(On),X=ci),_=le,U=!1}function Rt(le,Je){le.side===Fi?Zt(i.CULL_FACE):pt(i.CULL_FACE);let Ie=le.side===Ki;Je&&(Ie=!Ie),ht(Ie),le.blending===jo&&le.transparent===!1?V(ia):V(le.blending,le.blendEquation,le.blendSrc,le.blendDst,le.blendEquationAlpha,le.blendSrcAlpha,le.blendDstAlpha,le.blendColor,le.blendAlpha,le.premultipliedAlpha),a.setFunc(le.depthFunc),a.setTest(le.depthTest),a.setMask(le.depthWrite),s.setMask(le.colorWrite);let Ge=le.stencilWrite;o.setTest(Ge),Ge&&(o.setMask(le.stencilWriteMask),o.setFunc(le.stencilFunc,le.stencilRef,le.stencilFuncMask),o.setOp(le.stencilFail,le.stencilZFail,le.stencilZPass)),Tn(le.polygonOffset,le.polygonOffsetFactor,le.polygonOffsetUnits),le.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(le){D!==le&&(le?i.frontFace(i.CW):i.frontFace(i.CCW),D=le)}function Bt(le){le!==x1?(pt(i.CULL_FACE),le!==j&&(le===C0?i.cullFace(i.BACK):le===_1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),j=le}function mt(le){le!==Ee&&(Pe&&i.lineWidth(le),Ee=le)}function Tn(le,Je,Ie){le?(pt(i.POLYGON_OFFSET_FILL),(pe!==Je||Ae!==Ie)&&(i.polygonOffset(Je,Ie),pe=Je,Ae=Ie)):Zt(i.POLYGON_OFFSET_FILL)}function Dt(le){le?pt(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function z(le){le===void 0&&(le=i.TEXTURE0+J-1),ut!==le&&(i.activeTexture(le),ut=le)}function R(le,Je,Ie){Ie===void 0&&(ut===null?Ie=i.TEXTURE0+J-1:Ie=ut);let Ge=yt[Ie];Ge===void 0&&(Ge={type:void 0,texture:void 0},yt[Ie]=Ge),(Ge.type!==le||Ge.texture!==Je)&&(ut!==Ie&&(i.activeTexture(Ie),ut=Ie),i.bindTexture(le,Je||Pt[le]),Ge.type=le,Ge.texture=Je)}function he(){let le=yt[ut];le!==void 0&&le.type!==void 0&&(i.bindTexture(le.type,null),le.type=void 0,le.texture=void 0)}function Te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function we(){try{i.compressedTexImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Le(){try{i.texSubImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function qt(){try{i.texSubImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function kt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Yt(){try{i.texStorage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Ye(){try{i.texStorage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function un(){try{i.texImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function In(le){yn.equals(le)===!1&&(i.scissor(le.x,le.y,le.z,le.w),yn.copy(le))}function Ht(le){me.equals(le)===!1&&(i.viewport(le.x,le.y,le.z,le.w),me.copy(le))}function An(le,Je){let Ie=d.get(Je);Ie===void 0&&(Ie=new WeakMap,d.set(Je,Ie));let Ge=Ie.get(le);Ge===void 0&&(Ge=i.getUniformBlockIndex(Je,le.name),Ie.set(le,Ge))}function Vt(le,Je){let Ge=d.get(Je).get(le);c.get(Je)!==Ge&&(i.uniformBlockBinding(Je,Ge,le.__bindingPointIndex),c.set(Je,Ge))}function bn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ut=null,yt={},v={},x=new WeakMap,y=[],S=null,A=!1,_=null,f=null,H=null,F=null,I=null,ie=null,K=null,Q=new pn(0,0,0),X=0,U=!1,D=null,j=null,Ee=null,pe=null,Ae=null,yn.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:pt,disable:Zt,bindFramebuffer:Fn,drawBuffers:Mn,useProgram:mn,setBlending:V,setMaterial:Rt,setFlipSided:ht,setCullFace:Bt,setLineWidth:mt,setPolygonOffset:Tn,setScissorTest:Dt,activeTexture:z,bindTexture:R,unbindTexture:he,compressedTexImage2D:Te,compressedTexImage3D:we,texImage2D:St,texImage3D:un,updateUBOMapping:An,uniformBlockBinding:Vt,texStorage2D:Yt,texStorage3D:Ye,texSubImage2D:Le,texSubImage3D:qt,compressedTexSubImage2D:ft,compressedTexSubImage3D:kt,scissor:In,viewport:Ht,reset:bn}}function WS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new st,u=new WeakMap,v,x=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(z,R){return y?new OffscreenCanvas(z,R):nc("canvas")}function A(z,R,he){let Te=1,we=Dt(z);if((we.width>he||we.height>he)&&(Te=he/Math.max(we.width,we.height)),Te<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Le=Math.floor(Te*we.width),qt=Math.floor(Te*we.height);v===void 0&&(v=S(Le,qt));let ft=R?S(Le,qt):v;return ft.width=Le,ft.height=qt,ft.getContext("2d").drawImage(z,0,0,Le,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+Le+"x"+qt+")."),ft}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),z;return z}function _(z){return z.generateMipmaps}function f(z){i.generateMipmap(z)}function H(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function F(z,R,he,Te,we=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Le=R;if(R===i.RED&&(he===i.FLOAT&&(Le=i.R32F),he===i.HALF_FLOAT&&(Le=i.R16F),he===i.UNSIGNED_BYTE&&(Le=i.R8)),R===i.RED_INTEGER&&(he===i.UNSIGNED_BYTE&&(Le=i.R8UI),he===i.UNSIGNED_SHORT&&(Le=i.R16UI),he===i.UNSIGNED_INT&&(Le=i.R32UI),he===i.BYTE&&(Le=i.R8I),he===i.SHORT&&(Le=i.R16I),he===i.INT&&(Le=i.R32I)),R===i.RG&&(he===i.FLOAT&&(Le=i.RG32F),he===i.HALF_FLOAT&&(Le=i.RG16F),he===i.UNSIGNED_BYTE&&(Le=i.RG8)),R===i.RG_INTEGER&&(he===i.UNSIGNED_BYTE&&(Le=i.RG8UI),he===i.UNSIGNED_SHORT&&(Le=i.RG16UI),he===i.UNSIGNED_INT&&(Le=i.RG32UI),he===i.BYTE&&(Le=i.RG8I),he===i.SHORT&&(Le=i.RG16I),he===i.INT&&(Le=i.RG32I)),R===i.RGB_INTEGER&&(he===i.UNSIGNED_BYTE&&(Le=i.RGB8UI),he===i.UNSIGNED_SHORT&&(Le=i.RGB16UI),he===i.UNSIGNED_INT&&(Le=i.RGB32UI),he===i.BYTE&&(Le=i.RGB8I),he===i.SHORT&&(Le=i.RGB16I),he===i.INT&&(Le=i.RGB32I)),R===i.RGBA_INTEGER&&(he===i.UNSIGNED_BYTE&&(Le=i.RGBA8UI),he===i.UNSIGNED_SHORT&&(Le=i.RGBA16UI),he===i.UNSIGNED_INT&&(Le=i.RGBA32UI),he===i.BYTE&&(Le=i.RGBA8I),he===i.SHORT&&(Le=i.RGBA16I),he===i.INT&&(Le=i.RGBA32I)),R===i.RGB&&he===i.UNSIGNED_INT_5_9_9_9_REV&&(Le=i.RGB9_E5),R===i.RGBA){let qt=we?ou:si.getTransfer(Te);he===i.FLOAT&&(Le=i.RGBA32F),he===i.HALF_FLOAT&&(Le=i.RGBA16F),he===i.UNSIGNED_BYTE&&(Le=qt===pi?i.SRGB8_ALPHA8:i.RGBA8),he===i.UNSIGNED_SHORT_4_4_4_4&&(Le=i.RGBA4),he===i.UNSIGNED_SHORT_5_5_5_1&&(Le=i.RGB5_A1)}return(Le===i.R16F||Le===i.R32F||Le===i.RG16F||Le===i.RG32F||Le===i.RGBA16F||Le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Le}function I(z,R){let he;return z?R===null||R===Lo||R===dl?he=i.DEPTH24_STENCIL8:R===Hs?he=i.DEPTH32F_STENCIL8:R===mc&&(he=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Lo||R===dl?he=i.DEPTH_COMPONENT24:R===Hs?he=i.DEPTH_COMPONENT32F:R===mc&&(he=i.DEPTH_COMPONENT16),he}function ie(z,R){return _(z)===!0||z.isFramebufferTexture&&z.minFilter!==Gr&&z.minFilter!==Er?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function K(z){let R=z.target;R.removeEventListener("dispose",K),X(R),R.isVideoTexture&&u.delete(R)}function Q(z){let R=z.target;R.removeEventListener("dispose",Q),D(R)}function X(z){let R=n.get(z);if(R.__webglInit===void 0)return;let he=z.source,Te=x.get(he);if(Te){let we=Te[R.__cacheKey];we.usedTimes--,we.usedTimes===0&&U(z),Object.keys(Te).length===0&&x.delete(he)}n.remove(z)}function U(z){let R=n.get(z);i.deleteTexture(R.__webglTexture);let he=z.source,Te=x.get(he);delete Te[R.__cacheKey],a.memory.textures--}function D(z){let R=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let Te=0;Te<6;Te++){if(Array.isArray(R.__webglFramebuffer[Te]))for(let we=0;we<R.__webglFramebuffer[Te].length;we++)i.deleteFramebuffer(R.__webglFramebuffer[Te][we]);else i.deleteFramebuffer(R.__webglFramebuffer[Te]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Te])}else{if(Array.isArray(R.__webglFramebuffer))for(let Te=0;Te<R.__webglFramebuffer.length;Te++)i.deleteFramebuffer(R.__webglFramebuffer[Te]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Te=0;Te<R.__webglColorRenderbuffer.length;Te++)R.__webglColorRenderbuffer[Te]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Te]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let he=z.textures;for(let Te=0,we=he.length;Te<we;Te++){let Le=n.get(he[Te]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(he[Te])}n.remove(z)}let j=0;function Ee(){j=0}function pe(){let z=j;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),j+=1,z}function Ae(z){let R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function J(z,R){let he=n.get(z);if(z.isVideoTexture&&mt(z),z.isRenderTargetTexture===!1&&z.version>0&&he.__version!==z.version){let Te=z.image;if(Te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{me(he,z,R);return}}t.bindTexture(i.TEXTURE_2D,he.__webglTexture,i.TEXTURE0+R)}function Pe(z,R){let he=n.get(z);if(z.version>0&&he.__version!==z.version){me(he,z,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,he.__webglTexture,i.TEXTURE0+R)}function it(z,R){let he=n.get(z);if(z.version>0&&he.__version!==z.version){me(he,z,R);return}t.bindTexture(i.TEXTURE_3D,he.__webglTexture,i.TEXTURE0+R)}function Ce(z,R){let he=n.get(z);if(z.version>0&&he.__version!==z.version){tt(he,z,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture,i.TEXTURE0+R)}let ut={[ec]:i.REPEAT,[ma]:i.CLAMP_TO_EDGE,[tc]:i.MIRRORED_REPEAT},yt={[Gr]:i.NEAREST,[k1]:i.NEAREST_MIPMAP_NEAREST,[Uu]:i.NEAREST_MIPMAP_LINEAR,[Er]:i.LINEAR,[Xf]:i.LINEAR_MIPMAP_NEAREST,[Io]:i.LINEAR_MIPMAP_LINEAR},We={[G1]:i.NEVER,[K1]:i.ALWAYS,[W1]:i.LESS,[X0]:i.LEQUAL,[q1]:i.EQUAL,[Y1]:i.GEQUAL,[X1]:i.GREATER,[Z1]:i.NOTEQUAL};function cn(z,R){if(R.type===Hs&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Er||R.magFilter===Xf||R.magFilter===Uu||R.magFilter===Io||R.minFilter===Er||R.minFilter===Xf||R.minFilter===Uu||R.minFilter===Io)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,ut[R.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,ut[R.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,ut[R.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,yt[R.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,yt[R.minFilter]),R.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,We[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gr||R.minFilter!==Uu&&R.minFilter!==Io||R.type===Hs&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function yn(z,R){let he=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",K));let Te=R.source,we=x.get(Te);we===void 0&&(we={},x.set(Te,we));let Le=Ae(R);if(Le!==z.__cacheKey){we[Le]===void 0&&(we[Le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,he=!0),we[Le].usedTimes++;let qt=we[z.__cacheKey];qt!==void 0&&(we[z.__cacheKey].usedTimes--,qt.usedTimes===0&&U(R)),z.__cacheKey=Le,z.__webglTexture=we[Le].texture}return he}function me(z,R,he){let Te=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Te=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Te=i.TEXTURE_3D);let we=yn(z,R),Le=R.source;t.bindTexture(Te,z.__webglTexture,i.TEXTURE0+he);let qt=n.get(Le);if(Le.version!==qt.__version||we===!0){t.activeTexture(i.TEXTURE0+he);let ft=si.getPrimaries(si.workingColorSpace),kt=R.colorSpace===Ka?null:si.getPrimaries(R.colorSpace),Yt=R.colorSpace===Ka||ft===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Ye=A(R.image,!1,r.maxTextureSize);Ye=Tn(R,Ye);let St=s.convert(R.format,R.colorSpace),un=s.convert(R.type),In=F(R.internalFormat,St,un,R.colorSpace,R.isVideoTexture);cn(Te,R);let Ht,An=R.mipmaps,Vt=R.isVideoTexture!==!0,bn=qt.__version===void 0||we===!0,le=Le.dataReady,Je=ie(R,Ye);if(R.isDepthTexture)In=I(R.format===tl,R.type),bn&&(Vt?t.texStorage2D(i.TEXTURE_2D,1,In,Ye.width,Ye.height):t.texImage2D(i.TEXTURE_2D,0,In,Ye.width,Ye.height,0,St,un,null));else if(R.isDataTexture)if(An.length>0){Vt&&bn&&t.texStorage2D(i.TEXTURE_2D,Je,In,An[0].width,An[0].height);for(let Ie=0,Ge=An.length;Ie<Ge;Ie++)Ht=An[Ie],Vt?le&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,Ht.width,Ht.height,St,un,Ht.data):t.texImage2D(i.TEXTURE_2D,Ie,In,Ht.width,Ht.height,0,St,un,Ht.data);R.generateMipmaps=!1}else Vt?(bn&&t.texStorage2D(i.TEXTURE_2D,Je,In,Ye.width,Ye.height),le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ye.width,Ye.height,St,un,Ye.data)):t.texImage2D(i.TEXTURE_2D,0,In,Ye.width,Ye.height,0,St,un,Ye.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Vt&&bn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,In,An[0].width,An[0].height,Ye.depth);for(let Ie=0,Ge=An.length;Ie<Ge;Ie++)if(Ht=An[Ie],R.format!==_s)if(St!==null)if(Vt){if(le)if(R.layerUpdates.size>0){let gt=j0(Ht.width,Ht.height,R.format,R.type);for(let Tt of R.layerUpdates){let Rn=Ht.data.subarray(Tt*gt/Ht.data.BYTES_PER_ELEMENT,(Tt+1)*gt/Ht.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,Tt,Ht.width,Ht.height,1,St,Rn)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,Ht.width,Ht.height,Ye.depth,St,Ht.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ie,In,Ht.width,Ht.height,Ye.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,Ht.width,Ht.height,Ye.depth,St,un,Ht.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ie,In,Ht.width,Ht.height,Ye.depth,0,St,un,Ht.data)}else{Vt&&bn&&t.texStorage2D(i.TEXTURE_2D,Je,In,An[0].width,An[0].height);for(let Ie=0,Ge=An.length;Ie<Ge;Ie++)Ht=An[Ie],R.format!==_s?St!==null?Vt?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ie,0,0,Ht.width,Ht.height,St,Ht.data):t.compressedTexImage2D(i.TEXTURE_2D,Ie,In,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?le&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,Ht.width,Ht.height,St,un,Ht.data):t.texImage2D(i.TEXTURE_2D,Ie,In,Ht.width,Ht.height,0,St,un,Ht.data)}else if(R.isDataArrayTexture)if(Vt){if(bn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,In,Ye.width,Ye.height,Ye.depth),le)if(R.layerUpdates.size>0){let Ie=j0(Ye.width,Ye.height,R.format,R.type);for(let Ge of R.layerUpdates){let gt=Ye.data.subarray(Ge*Ie/Ye.data.BYTES_PER_ELEMENT,(Ge+1)*Ie/Ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,Ye.width,Ye.height,1,St,un,gt)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ye.width,Ye.height,Ye.depth,St,un,Ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,In,Ye.width,Ye.height,Ye.depth,0,St,un,Ye.data);else if(R.isData3DTexture)Vt?(bn&&t.texStorage3D(i.TEXTURE_3D,Je,In,Ye.width,Ye.height,Ye.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ye.width,Ye.height,Ye.depth,St,un,Ye.data)):t.texImage3D(i.TEXTURE_3D,0,In,Ye.width,Ye.height,Ye.depth,0,St,un,Ye.data);else if(R.isFramebufferTexture){if(bn)if(Vt)t.texStorage2D(i.TEXTURE_2D,Je,In,Ye.width,Ye.height);else{let Ie=Ye.width,Ge=Ye.height;for(let gt=0;gt<Je;gt++)t.texImage2D(i.TEXTURE_2D,gt,In,Ie,Ge,0,St,un,null),Ie>>=1,Ge>>=1}}else if(An.length>0){if(Vt&&bn){let Ie=Dt(An[0]);t.texStorage2D(i.TEXTURE_2D,Je,In,Ie.width,Ie.height)}for(let Ie=0,Ge=An.length;Ie<Ge;Ie++)Ht=An[Ie],Vt?le&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,St,un,Ht):t.texImage2D(i.TEXTURE_2D,Ie,In,St,un,Ht);R.generateMipmaps=!1}else if(Vt){if(bn){let Ie=Dt(Ye);t.texStorage2D(i.TEXTURE_2D,Je,In,Ie.width,Ie.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,St,un,Ye)}else t.texImage2D(i.TEXTURE_2D,0,In,St,un,Ye);_(R)&&f(Te),qt.__version=Le.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function tt(z,R,he){if(R.image.length!==6)return;let Te=yn(z,R),we=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+he);let Le=n.get(we);if(we.version!==Le.__version||Te===!0){t.activeTexture(i.TEXTURE0+he);let qt=si.getPrimaries(si.workingColorSpace),ft=R.colorSpace===Ka?null:si.getPrimaries(R.colorSpace),kt=R.colorSpace===Ka||qt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Yt=R.isCompressedTexture||R.image[0].isCompressedTexture,Ye=R.image[0]&&R.image[0].isDataTexture,St=[];for(let Ge=0;Ge<6;Ge++)!Yt&&!Ye?St[Ge]=A(R.image[Ge],!0,r.maxCubemapSize):St[Ge]=Ye?R.image[Ge].image:R.image[Ge],St[Ge]=Tn(R,St[Ge]);let un=St[0],In=s.convert(R.format,R.colorSpace),Ht=s.convert(R.type),An=F(R.internalFormat,In,Ht,R.colorSpace),Vt=R.isVideoTexture!==!0,bn=Le.__version===void 0||Te===!0,le=we.dataReady,Je=ie(R,un);cn(i.TEXTURE_CUBE_MAP,R);let Ie;if(Yt){Vt&&bn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,An,un.width,un.height);for(let Ge=0;Ge<6;Ge++){Ie=St[Ge].mipmaps;for(let gt=0;gt<Ie.length;gt++){let Tt=Ie[gt];R.format!==_s?In!==null?Vt?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,gt,0,0,Tt.width,Tt.height,In,Tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,gt,An,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,gt,0,0,Tt.width,Tt.height,In,Ht,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,gt,An,Tt.width,Tt.height,0,In,Ht,Tt.data)}}}else{if(Ie=R.mipmaps,Vt&&bn){Ie.length>0&&Je++;let Ge=Dt(St[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,An,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(Ye){Vt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,St[Ge].width,St[Ge].height,In,Ht,St[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,An,St[Ge].width,St[Ge].height,0,In,Ht,St[Ge].data);for(let gt=0;gt<Ie.length;gt++){let Rn=Ie[gt].image[Ge].image;Vt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,gt+1,0,0,Rn.width,Rn.height,In,Ht,Rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,gt+1,An,Rn.width,Rn.height,0,In,Ht,Rn.data)}}else{Vt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,In,Ht,St[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,An,In,Ht,St[Ge]);for(let gt=0;gt<Ie.length;gt++){let Tt=Ie[gt];Vt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,gt+1,0,0,In,Ht,Tt.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,gt+1,An,In,Ht,Tt.image[Ge])}}}_(R)&&f(i.TEXTURE_CUBE_MAP),Le.__version=we.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function Pt(z,R,he,Te,we,Le){let qt=s.convert(he.format,he.colorSpace),ft=s.convert(he.type),kt=F(he.internalFormat,qt,ft,he.colorSpace),Yt=n.get(R),Ye=n.get(he);if(Ye.__renderTarget=R,!Yt.__hasExternalTextures){let St=Math.max(1,R.width>>Le),un=Math.max(1,R.height>>Le);we===i.TEXTURE_3D||we===i.TEXTURE_2D_ARRAY?t.texImage3D(we,Le,kt,St,un,R.depth,0,qt,ft,null):t.texImage2D(we,Le,kt,St,un,0,qt,ft,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Bt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,we,Ye.__webglTexture,0,ht(R)):(we===i.TEXTURE_2D||we>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Te,we,Ye.__webglTexture,Le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(z,R,he){if(i.bindRenderbuffer(i.RENDERBUFFER,z),R.depthBuffer){let Te=R.depthTexture,we=Te&&Te.isDepthTexture?Te.type:null,Le=I(R.stencilBuffer,we),qt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=ht(R);Bt(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Le,R.width,R.height):he?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Le,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Le,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qt,i.RENDERBUFFER,z)}else{let Te=R.textures;for(let we=0;we<Te.length;we++){let Le=Te[we],qt=s.convert(Le.format,Le.colorSpace),ft=s.convert(Le.type),kt=F(Le.internalFormat,qt,ft,Le.colorSpace),Yt=ht(R);he&&Bt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,kt,R.width,R.height):Bt(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,kt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,kt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(z,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Te=n.get(R.depthTexture);Te.__renderTarget=R,(!Te.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),J(R.depthTexture,0);let we=Te.__webglTexture,Le=ht(R);if(R.depthTexture.format===Qo)Bt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0,Le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0);else if(R.depthTexture.format===tl)Bt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0,Le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function Fn(z){let R=n.get(z),he=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){let Te=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Te){let we=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Te.removeEventListener("dispose",we)};Te.addEventListener("dispose",we),R.__depthDisposeCallback=we}R.__boundDepthTexture=Te}if(z.depthTexture&&!R.__autoAllocateDepthBuffer){if(he)throw new Error("target.depthTexture not supported in Cube render targets");Zt(R.__webglFramebuffer,z)}else if(he){R.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Te]),R.__webglDepthbuffer[Te]===void 0)R.__webglDepthbuffer[Te]=i.createRenderbuffer(),pt(R.__webglDepthbuffer[Te],z,!1);else{let we=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=R.__webglDepthbuffer[Te];i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,Le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),pt(R.__webglDepthbuffer,z,!1);else{let Te=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(z,R,he){let Te=n.get(z);R!==void 0&&Pt(Te.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),he!==void 0&&Fn(z)}function mn(z){let R=z.texture,he=n.get(z),Te=n.get(R);z.addEventListener("dispose",Q);let we=z.textures,Le=z.isWebGLCubeRenderTarget===!0,qt=we.length>1;if(qt||(Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture()),Te.__version=R.version,a.memory.textures++),Le){he.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(R.mipmaps&&R.mipmaps.length>0){he.__webglFramebuffer[ft]=[];for(let kt=0;kt<R.mipmaps.length;kt++)he.__webglFramebuffer[ft][kt]=i.createFramebuffer()}else he.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){he.__webglFramebuffer=[];for(let ft=0;ft<R.mipmaps.length;ft++)he.__webglFramebuffer[ft]=i.createFramebuffer()}else he.__webglFramebuffer=i.createFramebuffer();if(qt)for(let ft=0,kt=we.length;ft<kt;ft++){let Yt=n.get(we[ft]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&Bt(z)===!1){he.__webglMultisampledFramebuffer=i.createFramebuffer(),he.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer);for(let ft=0;ft<we.length;ft++){let kt=we[ft];he.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,he.__webglColorRenderbuffer[ft]);let Yt=s.convert(kt.format,kt.colorSpace),Ye=s.convert(kt.type),St=F(kt.internalFormat,Yt,Ye,kt.colorSpace,z.isXRRenderTarget===!0),un=ht(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,un,St,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,he.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(he.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(he.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Le){t.bindTexture(i.TEXTURE_CUBE_MAP,Te.__webglTexture),cn(i.TEXTURE_CUBE_MAP,R);for(let ft=0;ft<6;ft++)if(R.mipmaps&&R.mipmaps.length>0)for(let kt=0;kt<R.mipmaps.length;kt++)Pt(he.__webglFramebuffer[ft][kt],z,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt);else Pt(he.__webglFramebuffer[ft],z,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);_(R)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qt){for(let ft=0,kt=we.length;ft<kt;ft++){let Yt=we[ft],Ye=n.get(Yt);t.bindTexture(i.TEXTURE_2D,Ye.__webglTexture),cn(i.TEXTURE_2D,Yt),Pt(he.__webglFramebuffer,z,Yt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),_(Yt)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ft=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ft=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ft,Te.__webglTexture),cn(ft,R),R.mipmaps&&R.mipmaps.length>0)for(let kt=0;kt<R.mipmaps.length;kt++)Pt(he.__webglFramebuffer[kt],z,R,i.COLOR_ATTACHMENT0,ft,kt);else Pt(he.__webglFramebuffer,z,R,i.COLOR_ATTACHMENT0,ft,0);_(R)&&f(ft),t.unbindTexture()}z.depthBuffer&&Fn(z)}function qe(z){let R=z.textures;for(let he=0,Te=R.length;he<Te;he++){let we=R[he];if(_(we)){let Le=H(z),qt=n.get(we).__webglTexture;t.bindTexture(Le,qt),f(Le),t.unbindTexture()}}}let ve=[],V=[];function Rt(z){if(z.samples>0){if(Bt(z)===!1){let R=z.textures,he=z.width,Te=z.height,we=i.COLOR_BUFFER_BIT,Le=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qt=n.get(z),ft=R.length>1;if(ft)for(let kt=0;kt<R.length;kt++)t.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let kt=0;kt<R.length;kt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(we|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(we|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qt.__webglColorRenderbuffer[kt]);let Yt=n.get(R[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,he,Te,0,0,he,Te,we,i.NEAREST),c===!0&&(ve.length=0,V.length=0,ve.push(i.COLOR_ATTACHMENT0+kt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(ve.push(Le),V.push(Le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let kt=0;kt<R.length;kt++){t.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,qt.__webglColorRenderbuffer[kt]);let Yt=n.get(R[kt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,Yt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){let R=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ht(z){return Math.min(r.maxSamples,z.samples)}function Bt(z){let R=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function mt(z){let R=a.render.frame;u.get(z)!==R&&(u.set(z,R),z.update())}function Tn(z,R){let he=z.colorSpace,Te=z.format,we=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||he!==nl&&he!==Ka&&(si.getTransfer(he)===pi?(Te!==_s||we!==ya)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",he)),R}function Dt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(d.width=z.naturalWidth||z.width,d.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(d.width=z.displayWidth,d.height=z.displayHeight):(d.width=z.width,d.height=z.height),d}this.allocateTextureUnit=pe,this.resetTextureUnits=Ee,this.setTexture2D=J,this.setTexture2DArray=Pe,this.setTexture3D=it,this.setTextureCube=Ce,this.rebindTextures=Mn,this.setupRenderTarget=mn,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Fn,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=Bt}function qS(i,e){function t(n,r=Ka){let s,a=si.getTransfer(r);if(n===ya)return i.UNSIGNED_BYTE;if(n===Yf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===B0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===U0)return i.BYTE;if(n===N0)return i.SHORT;if(n===mc)return i.UNSIGNED_SHORT;if(n===Zf)return i.INT;if(n===Lo)return i.UNSIGNED_INT;if(n===Hs)return i.FLOAT;if(n===Tr)return i.HALF_FLOAT;if(n===z0)return i.ALPHA;if(n===k0)return i.RGB;if(n===_s)return i.RGBA;if(n===O0)return i.LUMINANCE;if(n===H0)return i.LUMINANCE_ALPHA;if(n===Qo)return i.DEPTH_COMPONENT;if(n===tl)return i.DEPTH_STENCIL;if(n===V0)return i.RED;if(n===$f)return i.RED_INTEGER;if(n===G0)return i.RG;if(n===Jf)return i.RG_INTEGER;if(n===Qf)return i.RGBA_INTEGER;if(n===Nu||n===Bu||n===zu||n===ku)if(a===pi)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Nu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ku)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Nu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ku)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jf||n===ed||n===td||n===nd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===jf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ed)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===td)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===id||n===rd||n===sd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===id||n===rd)return a===pi?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===sd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ad||n===od||n===ld||n===cd||n===ud||n===hd||n===fd||n===dd||n===pd||n===md||n===gd||n===vd||n===xd||n===_d)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ad)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===od)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ld)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ud)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===md)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_d)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ou||n===yd||n===Md)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ou)return a===pi?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Md)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===W0||n===bd||n===Sd||n===Ed)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ou)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ed)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var XS={type:"move"},Vu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(let A of e.hand.values()){let _=t.getJointPose(A,n),f=this._getHandJoint(d,A);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let u=d.joints["index-finger-tip"],v=d.joints["thumb-tip"],x=u.position.distanceTo(v.position),y=.02,S=.005;d.inputState.pinching&&x>y+S?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&x<=y-S&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(XS)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ZS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YS=`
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

}`,fm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new ur,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Un({vertexShader:ZS,fragmentShader:YS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qn(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dm=class extends Za{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,d=null,u=null,v=null,x=null,y=null,S=null,A=new fm,_=t.getContextAttributes(),f=null,H=null,F=[],I=[],ie=new st,K=null,Q=new Fr;Q.viewport=new ni;let X=new Fr;X.viewport=new ni;let U=[Q,X],D=new Rf,j=null,Ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(me){let tt=F[me];return tt===void 0&&(tt=new Vu,F[me]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(me){let tt=F[me];return tt===void 0&&(tt=new Vu,F[me]=tt),tt.getGripSpace()},this.getHand=function(me){let tt=F[me];return tt===void 0&&(tt=new Vu,F[me]=tt),tt.getHandSpace()};function pe(me){let tt=I.indexOf(me.inputSource);if(tt===-1)return;let Pt=F[tt];Pt!==void 0&&(Pt.update(me.inputSource,me.frame,d||a),Pt.dispatchEvent({type:me.type,data:me.inputSource}))}function Ae(){r.removeEventListener("select",pe),r.removeEventListener("selectstart",pe),r.removeEventListener("selectend",pe),r.removeEventListener("squeeze",pe),r.removeEventListener("squeezestart",pe),r.removeEventListener("squeezeend",pe),r.removeEventListener("end",Ae),r.removeEventListener("inputsourceschange",J);for(let me=0;me<F.length;me++){let tt=I[me];tt!==null&&(I[me]=null,F[me].disconnect(tt))}j=null,Ee=null,A.reset(),e.setRenderTarget(f),y=null,x=null,v=null,r=null,H=null,yn.stop(),n.isPresenting=!1,e.setPixelRatio(K),e.setSize(ie.width,ie.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(me){s=me,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(me){o=me,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(me){d=me},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return v},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(me){if(r=me,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",pe),r.addEventListener("selectstart",pe),r.addEventListener("selectend",pe),r.addEventListener("squeeze",pe),r.addEventListener("squeezestart",pe),r.addEventListener("squeezeend",pe),r.addEventListener("end",Ae),r.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),K=e.getPixelRatio(),e.getSize(ie),r.renderState.layers===void 0){let tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};y=new XRWebGLLayer(r,t,tt),r.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),H=new Zi(y.framebufferWidth,y.framebufferHeight,{format:_s,type:ya,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let tt=null,Pt=null,pt=null;_.depth&&(pt=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,tt=_.stencil?tl:Qo,Pt=_.stencil?dl:Lo);let Zt={colorFormat:t.RGBA8,depthFormat:pt,scaleFactor:s};v=new XRWebGLBinding(r,t),x=v.createProjectionLayer(Zt),r.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),H=new Zi(x.textureWidth,x.textureHeight,{format:_s,type:ya,depthTexture:new vu(x.textureWidth,x.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}H.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await r.requestReferenceSpace(o),yn.setContext(r),yn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function J(me){for(let tt=0;tt<me.removed.length;tt++){let Pt=me.removed[tt],pt=I.indexOf(Pt);pt>=0&&(I[pt]=null,F[pt].disconnect(Pt))}for(let tt=0;tt<me.added.length;tt++){let Pt=me.added[tt],pt=I.indexOf(Pt);if(pt===-1){for(let Fn=0;Fn<F.length;Fn++)if(Fn>=I.length){I.push(Pt),pt=Fn;break}else if(I[Fn]===null){I[Fn]=Pt,pt=Fn;break}if(pt===-1)break}let Zt=F[pt];Zt&&Zt.connect(Pt)}}let Pe=new Y,it=new Y;function Ce(me,tt,Pt){Pe.setFromMatrixPosition(tt.matrixWorld),it.setFromMatrixPosition(Pt.matrixWorld);let pt=Pe.distanceTo(it),Zt=tt.projectionMatrix.elements,Fn=Pt.projectionMatrix.elements,Mn=Zt[14]/(Zt[10]-1),mn=Zt[14]/(Zt[10]+1),qe=(Zt[9]+1)/Zt[5],ve=(Zt[9]-1)/Zt[5],V=(Zt[8]-1)/Zt[0],Rt=(Fn[8]+1)/Fn[0],ht=Mn*V,Bt=Mn*Rt,mt=pt/(-V+Rt),Tn=mt*-V;if(tt.matrixWorld.decompose(me.position,me.quaternion,me.scale),me.translateX(Tn),me.translateZ(mt),me.matrixWorld.compose(me.position,me.quaternion,me.scale),me.matrixWorldInverse.copy(me.matrixWorld).invert(),Zt[10]===-1)me.projectionMatrix.copy(tt.projectionMatrix),me.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Dt=Mn+mt,z=mn+mt,R=ht-Tn,he=Bt+(pt-Tn),Te=qe*mn/z*Dt,we=ve*mn/z*Dt;me.projectionMatrix.makePerspective(R,he,Te,we,Dt,z),me.projectionMatrixInverse.copy(me.projectionMatrix).invert()}}function ut(me,tt){tt===null?me.matrixWorld.copy(me.matrix):me.matrixWorld.multiplyMatrices(tt.matrixWorld,me.matrix),me.matrixWorldInverse.copy(me.matrixWorld).invert()}this.updateCamera=function(me){if(r===null)return;let tt=me.near,Pt=me.far;A.texture!==null&&(A.depthNear>0&&(tt=A.depthNear),A.depthFar>0&&(Pt=A.depthFar)),D.near=X.near=Q.near=tt,D.far=X.far=Q.far=Pt,(j!==D.near||Ee!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),j=D.near,Ee=D.far),Q.layers.mask=me.layers.mask|2,X.layers.mask=me.layers.mask|4,D.layers.mask=Q.layers.mask|X.layers.mask;let pt=me.parent,Zt=D.cameras;ut(D,pt);for(let Fn=0;Fn<Zt.length;Fn++)ut(Zt[Fn],pt);Zt.length===2?Ce(D,Q,X):D.projectionMatrix.copy(Q.projectionMatrix),yt(me,D,pt)};function yt(me,tt,Pt){Pt===null?me.matrix.copy(tt.matrixWorld):(me.matrix.copy(Pt.matrixWorld),me.matrix.invert(),me.matrix.multiply(tt.matrixWorld)),me.matrix.decompose(me.position,me.quaternion,me.scale),me.updateMatrixWorld(!0),me.projectionMatrix.copy(tt.projectionMatrix),me.projectionMatrixInverse.copy(tt.projectionMatrixInverse),me.isPerspectiveCamera&&(me.fov=nf*2*Math.atan(1/me.projectionMatrix.elements[5]),me.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(x===null&&y===null))return c},this.setFoveation=function(me){c=me,x!==null&&(x.fixedFoveation=me),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=me)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(D)};let We=null;function cn(me,tt){if(u=tt.getViewerPose(d||a),S=tt,u!==null){let Pt=u.views;y!==null&&(e.setRenderTargetFramebuffer(H,y.framebuffer),e.setRenderTarget(H));let pt=!1;Pt.length!==D.cameras.length&&(D.cameras.length=0,pt=!0);for(let Fn=0;Fn<Pt.length;Fn++){let Mn=Pt[Fn],mn=null;if(y!==null)mn=y.getViewport(Mn);else{let ve=v.getViewSubImage(x,Mn);mn=ve.viewport,Fn===0&&(e.setRenderTargetTextures(H,ve.colorTexture,x.ignoreDepthValues?void 0:ve.depthStencilTexture),e.setRenderTarget(H))}let qe=U[Fn];qe===void 0&&(qe=new Fr,qe.layers.enable(Fn),qe.viewport=new ni,U[Fn]=qe),qe.matrix.fromArray(Mn.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Mn.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(mn.x,mn.y,mn.width,mn.height),Fn===0&&(D.matrix.copy(qe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),pt===!0&&D.cameras.push(qe)}let Zt=r.enabledFeatures;if(Zt&&Zt.includes("depth-sensing")){let Fn=v.getDepthInformation(Pt[0]);Fn&&Fn.isValid&&Fn.texture&&A.init(e,Fn,r.renderState)}}for(let Pt=0;Pt<F.length;Pt++){let pt=I[Pt],Zt=F[Pt];pt!==null&&Zt!==void 0&&Zt.update(pt,tt,d||a)}We&&We(me,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),S=null}let yn=new Rv;yn.setAnimationLoop(cn),this.setAnimationLoop=function(me){We=me},this.dispose=function(){}}},vl=new is,KS=new vi;function $S(i,e){function t(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function n(_,f){f.color.getRGB(_.fogColor.value,K0(i)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function r(_,f,H,F,I){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(_,f):f.isMeshToonMaterial?(s(_,f),v(_,f)):f.isMeshPhongMaterial?(s(_,f),u(_,f)):f.isMeshStandardMaterial?(s(_,f),x(_,f),f.isMeshPhysicalMaterial&&y(_,f,I)):f.isMeshMatcapMaterial?(s(_,f),S(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),A(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(a(_,f),f.isLineDashedMaterial&&o(_,f)):f.isPointsMaterial?c(_,f,H,F):f.isSpriteMaterial?d(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,t(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Ki&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,t(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Ki&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,t(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,t(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);let H=e.get(f),F=H.envMap,I=H.envMapRotation;F&&(_.envMap.value=F,vl.copy(I),vl.x*=-1,vl.y*=-1,vl.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(vl.y*=-1,vl.z*=-1),_.envMapRotation.value.setFromMatrix4(KS.makeRotationFromEuler(vl)),_.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,_.aoMapTransform))}function a(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform))}function o(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function c(_,f,H,F){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*H,_.scale.value=F*.5,f.map&&(_.map.value=f.map,t(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function d(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function u(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function v(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function x(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function y(_,f,H){_.ior.value=f.ior,f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ki&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=H.texture,_.transmissionSamplerSize.value.set(H.width,H.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,_.specularIntensityMapTransform))}function S(_,f){f.matcap&&(_.matcap.value=f.matcap)}function A(_,f){let H=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(H.matrixWorld),_.nearDistance.value=H.shadow.camera.near,_.farDistance.value=H.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function JS(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(H,F){let I=F.program;n.uniformBlockBinding(H,I)}function d(H,F){let I=r[H.id];I===void 0&&(S(H),I=u(H),r[H.id]=I,H.addEventListener("dispose",_));let ie=F.program;n.updateUBOMapping(H,ie);let K=e.render.frame;s[H.id]!==K&&(x(H),s[H.id]=K)}function u(H){let F=v();H.__bindingPointIndex=F;let I=i.createBuffer(),ie=H.__size,K=H.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,ie,K),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,F,I),I}function v(){for(let H=0;H<o;H++)if(a.indexOf(H)===-1)return a.push(H),H;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(H){let F=r[H.id],I=H.uniforms,ie=H.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let K=0,Q=I.length;K<Q;K++){let X=Array.isArray(I[K])?I[K]:[I[K]];for(let U=0,D=X.length;U<D;U++){let j=X[U];if(y(j,K,U,ie)===!0){let Ee=j.__offset,pe=Array.isArray(j.value)?j.value:[j.value],Ae=0;for(let J=0;J<pe.length;J++){let Pe=pe[J],it=A(Pe);typeof Pe=="number"||typeof Pe=="boolean"?(j.__data[0]=Pe,i.bufferSubData(i.UNIFORM_BUFFER,Ee+Ae,j.__data)):Pe.isMatrix3?(j.__data[0]=Pe.elements[0],j.__data[1]=Pe.elements[1],j.__data[2]=Pe.elements[2],j.__data[3]=0,j.__data[4]=Pe.elements[3],j.__data[5]=Pe.elements[4],j.__data[6]=Pe.elements[5],j.__data[7]=0,j.__data[8]=Pe.elements[6],j.__data[9]=Pe.elements[7],j.__data[10]=Pe.elements[8],j.__data[11]=0):(Pe.toArray(j.__data,Ae),Ae+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Ee,j.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function y(H,F,I,ie){let K=H.value,Q=F+"_"+I;if(ie[Q]===void 0)return typeof K=="number"||typeof K=="boolean"?ie[Q]=K:ie[Q]=K.clone(),!0;{let X=ie[Q];if(typeof K=="number"||typeof K=="boolean"){if(X!==K)return ie[Q]=K,!0}else if(X.equals(K)===!1)return X.copy(K),!0}return!1}function S(H){let F=H.uniforms,I=0,ie=16;for(let Q=0,X=F.length;Q<X;Q++){let U=Array.isArray(F[Q])?F[Q]:[F[Q]];for(let D=0,j=U.length;D<j;D++){let Ee=U[D],pe=Array.isArray(Ee.value)?Ee.value:[Ee.value];for(let Ae=0,J=pe.length;Ae<J;Ae++){let Pe=pe[Ae],it=A(Pe),Ce=I%ie,ut=Ce%it.boundary,yt=Ce+ut;I+=ut,yt!==0&&ie-yt<it.storage&&(I+=ie-yt),Ee.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),Ee.__offset=I,I+=it.storage}}}let K=I%ie;return K>0&&(I+=ie-K),H.__size=I,H.__cache={},this}function A(H){let F={boundary:0,storage:0};return typeof H=="number"||typeof H=="boolean"?(F.boundary=4,F.storage=4):H.isVector2?(F.boundary=8,F.storage=8):H.isVector3||H.isColor?(F.boundary=16,F.storage=12):H.isVector4?(F.boundary=16,F.storage=16):H.isMatrix3?(F.boundary=48,F.storage=48):H.isMatrix4?(F.boundary=64,F.storage=64):H.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",H),F}function _(H){let F=H.target;F.removeEventListener("dispose",_);let I=a.indexOf(F.__bindingPointIndex);a.splice(I,1),i.deleteBuffer(r[F.id]),delete r[F.id],delete s[F.id]}function f(){for(let H in r)i.deleteBuffer(r[H]);a=[],r={},s={}}return{bind:c,update:d,dispose:f}}var Cd=class{constructor(e={}){let{canvas:t=$1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let S=new Uint32Array(4),A=new Int32Array(4),_=null,f=null,H=[],F=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bi,this.toneMapping=ra,this.toneMappingExposure=1;let I=this,ie=!1,K=0,Q=0,X=null,U=-1,D=null,j=new ni,Ee=new ni,pe=null,Ae=new pn(0),J=0,Pe=t.width,it=t.height,Ce=1,ut=null,yt=null,We=new ni(0,0,Pe,it),cn=new ni(0,0,Pe,it),yn=!1,me=new oc,tt=!1,Pt=!1,pt=new vi,Zt=new vi,Fn=new Y,Mn=new ni,mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function ve(){return X===null?Ce:1}let V=n;function Rt(L,ce){return t.getContext(L,ce)}try{let L={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",Tt,!1),V===null){let ce="webgl2";if(V=Rt(ce,L),V===null)throw Rt(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ht,Bt,mt,Tn,Dt,z,R,he,Te,we,Le,qt,ft,kt,Yt,Ye,St,un,In,Ht,An,Vt,bn,le;function Je(){ht=new pb(V),ht.init(),Vt=new qS(V,ht),Bt=new lb(V,ht,e,Vt),mt=new GS(V,ht),Bt.reverseDepthBuffer&&x&&mt.buffers.depth.setReversed(!0),Tn=new vb(V),Dt=new PS,z=new WS(V,ht,mt,Dt,Bt,Vt,Tn),R=new ub(I),he=new db(I),Te=new Ey(V),bn=new ab(V,Te),we=new mb(V,Te,Tn,bn),Le=new _b(V,we,Te,Tn),In=new xb(V,Bt,z),Ye=new cb(Dt),qt=new CS(I,R,he,ht,Bt,bn,Ye),ft=new $S(I,Dt),kt=new LS,Yt=new zS(ht),un=new sb(I,R,he,mt,Le,y,c),St=new HS(I,Le,Bt),le=new JS(V,Tn,Bt,mt),Ht=new ob(V,ht,Tn),An=new gb(V,ht,Tn),Tn.programs=qt.programs,I.capabilities=Bt,I.extensions=ht,I.properties=Dt,I.renderLists=kt,I.shadowMap=St,I.state=mt,I.info=Tn}Je();let Ie=new dm(I,V);this.xr=Ie,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let L=ht.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ht.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(L){L!==void 0&&(Ce=L,this.setSize(Pe,it,!1))},this.getSize=function(L){return L.set(Pe,it)},this.setSize=function(L,ce,_e=!0){if(Ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=L,it=ce,t.width=Math.floor(L*Ce),t.height=Math.floor(ce*Ce),_e===!0&&(t.style.width=L+"px",t.style.height=ce+"px"),this.setViewport(0,0,L,ce)},this.getDrawingBufferSize=function(L){return L.set(Pe*Ce,it*Ce).floor()},this.setDrawingBufferSize=function(L,ce,_e){Pe=L,it=ce,Ce=_e,t.width=Math.floor(L*_e),t.height=Math.floor(ce*_e),this.setViewport(0,0,L,ce)},this.getCurrentViewport=function(L){return L.copy(j)},this.getViewport=function(L){return L.copy(We)},this.setViewport=function(L,ce,_e,be){L.isVector4?We.set(L.x,L.y,L.z,L.w):We.set(L,ce,_e,be),mt.viewport(j.copy(We).multiplyScalar(Ce).round())},this.getScissor=function(L){return L.copy(cn)},this.setScissor=function(L,ce,_e,be){L.isVector4?cn.set(L.x,L.y,L.z,L.w):cn.set(L,ce,_e,be),mt.scissor(Ee.copy(cn).multiplyScalar(Ce).round())},this.getScissorTest=function(){return yn},this.setScissorTest=function(L){mt.setScissorTest(yn=L)},this.setOpaqueSort=function(L){ut=L},this.setTransparentSort=function(L){yt=L},this.getClearColor=function(L){return L.copy(un.getClearColor())},this.setClearColor=function(){un.setClearColor.apply(un,arguments)},this.getClearAlpha=function(){return un.getClearAlpha()},this.setClearAlpha=function(){un.setClearAlpha.apply(un,arguments)},this.clear=function(L=!0,ce=!0,_e=!0){let be=0;if(L){let ne=!1;if(X!==null){let rt=X.texture.format;ne=rt===Qf||rt===Jf||rt===$f}if(ne){let rt=X.texture.type,Et=rt===ya||rt===Lo||rt===mc||rt===dl||rt===Yf||rt===Kf,zt=un.getClearColor(),Mt=un.getClearAlpha(),an=zt.r,Sn=zt.g,nn=zt.b;Et?(S[0]=an,S[1]=Sn,S[2]=nn,S[3]=Mt,V.clearBufferuiv(V.COLOR,0,S)):(A[0]=an,A[1]=Sn,A[2]=nn,A[3]=Mt,V.clearBufferiv(V.COLOR,0,A))}else be|=V.COLOR_BUFFER_BIT}ce&&(be|=V.DEPTH_BUFFER_BIT),_e&&(be|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(be)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Tt,!1),un.dispose(),kt.dispose(),Yt.dispose(),Dt.dispose(),R.dispose(),he.dispose(),Le.dispose(),bn.dispose(),le.dispose(),qt.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",Fs),Ie.removeEventListener("sessionend",Xr),dr.stop()};function Ge(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),ie=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),ie=!1;let L=Tn.autoReset,ce=St.enabled,_e=St.autoUpdate,be=St.needsUpdate,ne=St.type;Je(),Tn.autoReset=L,St.enabled=ce,St.autoUpdate=_e,St.needsUpdate=be,St.type=ne}function Tt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Rn(L){let ce=L.target;ce.removeEventListener("dispose",Rn),On(ce)}function On(L){ci(L),Dt.remove(L)}function ci(L){let ce=Dt.get(L).programs;ce!==void 0&&(ce.forEach(function(_e){qt.releaseProgram(_e)}),L.isShaderMaterial&&qt.releaseShaderCache(L))}this.renderBufferDirect=function(L,ce,_e,be,ne,rt){ce===null&&(ce=mn);let Et=ne.isMesh&&ne.matrixWorld.determinant()<0,zt=Ii(L,ce,_e,be,ne);mt.setMaterial(be,Et);let Mt=_e.index,an=1;if(be.wireframe===!0){if(Mt=we.getWireframeAttribute(_e),Mt===void 0)return;an=2}let Sn=_e.drawRange,nn=_e.attributes.position,Gt=Sn.start*an,xt=(Sn.start+Sn.count)*an;rt!==null&&(Gt=Math.max(Gt,rt.start*an),xt=Math.min(xt,(rt.start+rt.count)*an)),Mt!==null?(Gt=Math.max(Gt,0),xt=Math.min(xt,Mt.count)):nn!=null&&(Gt=Math.max(Gt,0),xt=Math.min(xt,nn.count));let ot=xt-Gt;if(ot<0||ot===1/0)return;bn.setup(ne,be,zt,_e,Mt);let Qn,on=Ht;if(Mt!==null&&(Qn=Te.get(Mt),on=An,on.setIndex(Qn)),ne.isMesh)be.wireframe===!0?(mt.setLineWidth(be.wireframeLinewidth*ve()),on.setMode(V.LINES)):on.setMode(V.TRIANGLES);else if(ne.isLine){let Ot=be.linewidth;Ot===void 0&&(Ot=1),mt.setLineWidth(Ot*ve()),ne.isLineSegments?on.setMode(V.LINES):ne.isLineLoop?on.setMode(V.LINE_LOOP):on.setMode(V.LINE_STRIP)}else ne.isPoints?on.setMode(V.POINTS):ne.isSprite&&on.setMode(V.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)on.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))on.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Ot=ne._multiDrawStarts,bi=ne._multiDrawCounts,jn=ne._multiDrawCount,ir=Mt?Te.get(Mt).bytesPerElement:1,ys=Dt.get(be).currentProgram.getUniforms();for(let Oi=0;Oi<jn;Oi++)ys.setValue(V,"_gl_DrawID",Oi),on.render(Ot[Oi]/ir,bi[Oi])}else if(ne.isInstancedMesh)on.renderInstances(Gt,ot,ne.count);else if(_e.isInstancedBufferGeometry){let Ot=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,bi=Math.min(_e.instanceCount,Ot);on.renderInstances(Gt,ot,bi)}else on.render(Gt,ot)};function Ft(L,ce,_e){L.transparent===!0&&L.side===Fi&&L.forceSinglePass===!1?(L.side=Ki,L.needsUpdate=!0,Mi(L,ce,_e),L.side=na,L.needsUpdate=!0,Mi(L,ce,_e),L.side=Fi):Mi(L,ce,_e)}this.compile=function(L,ce,_e=null){_e===null&&(_e=L),f=Yt.get(_e),f.init(ce),F.push(f),_e.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ce.layers)&&(f.pushLight(ne),ne.castShadow&&f.pushShadow(ne))}),L!==_e&&L.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ce.layers)&&(f.pushLight(ne),ne.castShadow&&f.pushShadow(ne))}),f.setupLights();let be=new Set;return L.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let rt=ne.material;if(rt)if(Array.isArray(rt))for(let Et=0;Et<rt.length;Et++){let zt=rt[Et];Ft(zt,_e,ne),be.add(zt)}else Ft(rt,_e,ne),be.add(rt)}),F.pop(),f=null,be},this.compileAsync=function(L,ce,_e=null){let be=this.compile(L,ce,_e);return new Promise(ne=>{function rt(){if(be.forEach(function(Et){Dt.get(Et).currentProgram.isReady()&&be.delete(Et)}),be.size===0){ne(L);return}setTimeout(rt,10)}ht.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Ui=null;function ki(L){Ui&&Ui(L)}function Fs(){dr.stop()}function Xr(){dr.start()}let dr=new Rv;dr.setAnimationLoop(ki),typeof self<"u"&&dr.setContext(self),this.setAnimationLoop=function(L){Ui=L,Ie.setAnimationLoop(L),L===null?dr.stop():dr.start()},Ie.addEventListener("sessionstart",Fs),Ie.addEventListener("sessionend",Xr),this.render=function(L,ce){if(ce!==void 0&&ce.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ie===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(ce),ce=Ie.getCamera()),L.isScene===!0&&L.onBeforeRender(I,L,ce,X),f=Yt.get(L,F.length),f.init(ce),F.push(f),Zt.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),me.setFromProjectionMatrix(Zt),Pt=this.localClippingEnabled,tt=Ye.init(this.clippingPlanes,Pt),_=kt.get(L,H.length),_.init(),H.push(_),Ie.enabled===!0&&Ie.isPresenting===!0){let rt=I.xr.getDepthSensingMesh();rt!==null&&rs(rt,ce,-1/0,I.sortObjects)}rs(L,ce,0,I.sortObjects),_.finish(),I.sortObjects===!0&&_.sort(ut,yt),qe=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,qe&&un.addToRenderList(_,L),this.info.render.frame++,tt===!0&&Ye.beginShadows();let _e=f.state.shadowsArray;St.render(_e,L,ce),tt===!0&&Ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let be=_.opaque,ne=_.transmissive;if(f.setupLights(),ce.isArrayCamera){let rt=ce.cameras;if(ne.length>0)for(let Et=0,zt=rt.length;Et<zt;Et++){let Mt=rt[Et];Sa(be,ne,L,Mt)}qe&&un.render(L);for(let Et=0,zt=rt.length;Et<zt;Et++){let Mt=rt[Et];$i(_,L,Mt,Mt.viewport)}}else ne.length>0&&Sa(be,ne,L,ce),qe&&un.render(L),$i(_,L,ce);X!==null&&(z.updateMultisampleRenderTarget(X),z.updateRenderTargetMipmap(X)),L.isScene===!0&&L.onAfterRender(I,L,ce),bn.resetDefaultState(),U=-1,D=null,F.pop(),F.length>0?(f=F[F.length-1],tt===!0&&Ye.setGlobalState(I.clippingPlanes,f.state.camera)):f=null,H.pop(),H.length>0?_=H[H.length-1]:_=null};function rs(L,ce,_e,be){if(L.visible===!1)return;if(L.layers.test(ce.layers)){if(L.isGroup)_e=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ce);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||me.intersectsSprite(L)){be&&Mn.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Zt);let Et=Le.update(L),zt=L.material;zt.visible&&_.push(L,Et,zt,_e,Mn.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||me.intersectsObject(L))){let Et=Le.update(L),zt=L.material;if(be&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Mn.copy(L.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Mn.copy(Et.boundingSphere.center)),Mn.applyMatrix4(L.matrixWorld).applyMatrix4(Zt)),Array.isArray(zt)){let Mt=Et.groups;for(let an=0,Sn=Mt.length;an<Sn;an++){let nn=Mt[an],Gt=zt[nn.materialIndex];Gt&&Gt.visible&&_.push(L,Et,Gt,_e,Mn.z,nn)}}else zt.visible&&_.push(L,Et,zt,_e,Mn.z,null)}}let rt=L.children;for(let Et=0,zt=rt.length;Et<zt;Et++)rs(rt[Et],ce,_e,be)}function $i(L,ce,_e,be){let ne=L.opaque,rt=L.transmissive,Et=L.transparent;f.setupLightsView(_e),tt===!0&&Ye.setGlobalState(I.clippingPlanes,_e),be&&mt.viewport(j.copy(be)),ne.length>0&&Nn(ne,ce,_e),rt.length>0&&Nn(rt,ce,_e),Et.length>0&&Nn(Et,ce,_e),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Sa(L,ce,_e,be){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[be.id]===void 0&&(f.state.transmissionRenderTarget[be.id]=new Zi(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Tr:ya,minFilter:Io,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:si.workingColorSpace}));let rt=f.state.transmissionRenderTarget[be.id],Et=be.viewport||j;rt.setSize(Et.z,Et.w);let zt=I.getRenderTarget();I.setRenderTarget(rt),I.getClearColor(Ae),J=I.getClearAlpha(),J<1&&I.setClearColor(16777215,.5),I.clear(),qe&&un.render(_e);let Mt=I.toneMapping;I.toneMapping=ra;let an=be.viewport;if(be.viewport!==void 0&&(be.viewport=void 0),f.setupLightsView(be),tt===!0&&Ye.setGlobalState(I.clippingPlanes,be),Nn(L,_e,be),z.updateMultisampleRenderTarget(rt),z.updateRenderTargetMipmap(rt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Sn=!1;for(let nn=0,Gt=ce.length;nn<Gt;nn++){let xt=ce[nn],ot=xt.object,Qn=xt.geometry,on=xt.material,Ot=xt.group;if(on.side===Fi&&ot.layers.test(be.layers)){let bi=on.side;on.side=Ki,on.needsUpdate=!0,qs(ot,_e,be,Qn,on,Ot),on.side=bi,on.needsUpdate=!0,Sn=!0}}Sn===!0&&(z.updateMultisampleRenderTarget(rt),z.updateRenderTargetMipmap(rt))}I.setRenderTarget(zt),I.setClearColor(Ae,J),an!==void 0&&(be.viewport=an),I.toneMapping=Mt}function Nn(L,ce,_e){let be=ce.isScene===!0?ce.overrideMaterial:null;for(let ne=0,rt=L.length;ne<rt;ne++){let Et=L[ne],zt=Et.object,Mt=Et.geometry,an=be===null?Et.material:be,Sn=Et.group;zt.layers.test(_e.layers)&&qs(zt,ce,_e,Mt,an,Sn)}}function qs(L,ce,_e,be,ne,rt){L.onBeforeRender(I,ce,_e,be,ne,rt),L.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ne.onBeforeRender(I,ce,_e,be,L,rt),ne.transparent===!0&&ne.side===Fi&&ne.forceSinglePass===!1?(ne.side=Ki,ne.needsUpdate=!0,I.renderBufferDirect(_e,ce,be,ne,L,rt),ne.side=na,ne.needsUpdate=!0,I.renderBufferDirect(_e,ce,be,ne,L,rt),ne.side=Fi):I.renderBufferDirect(_e,ce,be,ne,L,rt),L.onAfterRender(I,ce,_e,be,ne,rt)}function Mi(L,ce,_e){ce.isScene!==!0&&(ce=mn);let be=Dt.get(L),ne=f.state.lights,rt=f.state.shadowsArray,Et=ne.state.version,zt=qt.getParameters(L,ne.state,rt,ce,_e),Mt=qt.getProgramCacheKey(zt),an=be.programs;be.environment=L.isMeshStandardMaterial?ce.environment:null,be.fog=ce.fog,be.envMap=(L.isMeshStandardMaterial?he:R).get(L.envMap||be.environment),be.envMapRotation=be.environment!==null&&L.envMap===null?ce.environmentRotation:L.envMapRotation,an===void 0&&(L.addEventListener("dispose",Rn),an=new Map,be.programs=an);let Sn=an.get(Mt);if(Sn!==void 0){if(be.currentProgram===Sn&&be.lightsStateVersion===Et)return Vn(L,zt),Sn}else zt.uniforms=qt.getUniforms(L),L.onBeforeCompile(zt,I),Sn=qt.acquireProgram(zt,Mt),an.set(Mt,Sn),be.uniforms=zt.uniforms;let nn=be.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(nn.clippingPlanes=Ye.uniform),Vn(L,zt),be.needsLights=Ja(L),be.lightsStateVersion=Et,be.needsLights&&(nn.ambientLightColor.value=ne.state.ambient,nn.lightProbe.value=ne.state.probe,nn.directionalLights.value=ne.state.directional,nn.directionalLightShadows.value=ne.state.directionalShadow,nn.spotLights.value=ne.state.spot,nn.spotLightShadows.value=ne.state.spotShadow,nn.rectAreaLights.value=ne.state.rectArea,nn.ltc_1.value=ne.state.rectAreaLTC1,nn.ltc_2.value=ne.state.rectAreaLTC2,nn.pointLights.value=ne.state.point,nn.pointLightShadows.value=ne.state.pointShadow,nn.hemisphereLights.value=ne.state.hemi,nn.directionalShadowMap.value=ne.state.directionalShadowMap,nn.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,nn.spotShadowMap.value=ne.state.spotShadowMap,nn.spotLightMatrix.value=ne.state.spotLightMatrix,nn.spotLightMap.value=ne.state.spotLightMap,nn.pointShadowMap.value=ne.state.pointShadowMap,nn.pointShadowMatrix.value=ne.state.pointShadowMatrix),be.currentProgram=Sn,be.uniformsList=null,Sn}function Ur(L){if(L.uniformsList===null){let ce=L.currentProgram.getUniforms();L.uniformsList=_c.seqWithValue(ce.seq,L.uniforms)}return L.uniformsList}function Vn(L,ce){let _e=Dt.get(L);_e.outputColorSpace=ce.outputColorSpace,_e.batching=ce.batching,_e.batchingColor=ce.batchingColor,_e.instancing=ce.instancing,_e.instancingColor=ce.instancingColor,_e.instancingMorph=ce.instancingMorph,_e.skinning=ce.skinning,_e.morphTargets=ce.morphTargets,_e.morphNormals=ce.morphNormals,_e.morphColors=ce.morphColors,_e.morphTargetsCount=ce.morphTargetsCount,_e.numClippingPlanes=ce.numClippingPlanes,_e.numIntersection=ce.numClipIntersection,_e.vertexAlphas=ce.vertexAlphas,_e.vertexTangents=ce.vertexTangents,_e.toneMapping=ce.toneMapping}function Ii(L,ce,_e,be,ne){ce.isScene!==!0&&(ce=mn),z.resetTextureUnits();let rt=ce.fog,Et=be.isMeshStandardMaterial?ce.environment:null,zt=X===null?I.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:nl,Mt=(be.isMeshStandardMaterial?he:R).get(be.envMap||Et),an=be.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,Sn=!!_e.attributes.tangent&&(!!be.normalMap||be.anisotropy>0),nn=!!_e.morphAttributes.position,Gt=!!_e.morphAttributes.normal,xt=!!_e.morphAttributes.color,ot=ra;be.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ot=I.toneMapping);let Qn=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,on=Qn!==void 0?Qn.length:0,Ot=Dt.get(be),bi=f.state.lights;if(tt===!0&&(Pt===!0||L!==D)){let Ai=L===D&&be.id===U;Ye.setState(be,L,Ai)}let jn=!1;be.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==bi.state.version||Ot.outputColorSpace!==zt||ne.isBatchedMesh&&Ot.batching===!1||!ne.isBatchedMesh&&Ot.batching===!0||ne.isBatchedMesh&&Ot.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&Ot.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&Ot.instancing===!1||!ne.isInstancedMesh&&Ot.instancing===!0||ne.isSkinnedMesh&&Ot.skinning===!1||!ne.isSkinnedMesh&&Ot.skinning===!0||ne.isInstancedMesh&&Ot.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ot.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ot.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ot.instancingMorph===!1&&ne.morphTexture!==null||Ot.envMap!==Mt||be.fog===!0&&Ot.fog!==rt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==Ye.numPlanes||Ot.numIntersection!==Ye.numIntersection)||Ot.vertexAlphas!==an||Ot.vertexTangents!==Sn||Ot.morphTargets!==nn||Ot.morphNormals!==Gt||Ot.morphColors!==xt||Ot.toneMapping!==ot||Ot.morphTargetsCount!==on)&&(jn=!0):(jn=!0,Ot.__version=be.version);let ir=Ot.currentProgram;jn===!0&&(ir=Mi(be,ce,ne));let ys=!1,Oi=!1,Rr=!1,fi=ir.getUniforms(),Ji=Ot.uniforms;if(mt.useProgram(ir.program)&&(ys=!0,Oi=!0,Rr=!0),be.id!==U&&(U=be.id,Oi=!0),ys||D!==L){mt.buffers.depth.getReversed()?(pt.copy(L.projectionMatrix),Q1(pt),j1(pt),fi.setValue(V,"projectionMatrix",pt)):fi.setValue(V,"projectionMatrix",L.projectionMatrix),fi.setValue(V,"viewMatrix",L.matrixWorldInverse);let Qi=fi.map.cameraPosition;Qi!==void 0&&Qi.setValue(V,Fn.setFromMatrixPosition(L.matrixWorld)),Bt.logarithmicDepthBuffer&&fi.setValue(V,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(be.isMeshPhongMaterial||be.isMeshToonMaterial||be.isMeshLambertMaterial||be.isMeshBasicMaterial||be.isMeshStandardMaterial||be.isShaderMaterial)&&fi.setValue(V,"isOrthographic",L.isOrthographicCamera===!0),D!==L&&(D=L,Oi=!0,Rr=!0)}if(ne.isSkinnedMesh){fi.setOptional(V,ne,"bindMatrix"),fi.setOptional(V,ne,"bindMatrixInverse");let Ai=ne.skeleton;Ai&&(Ai.boneTexture===null&&Ai.computeBoneTexture(),fi.setValue(V,"boneTexture",Ai.boneTexture,z))}ne.isBatchedMesh&&(fi.setOptional(V,ne,"batchingTexture"),fi.setValue(V,"batchingTexture",ne._matricesTexture,z),fi.setOptional(V,ne,"batchingIdTexture"),fi.setValue(V,"batchingIdTexture",ne._indirectTexture,z),fi.setOptional(V,ne,"batchingColorTexture"),ne._colorsTexture!==null&&fi.setValue(V,"batchingColorTexture",ne._colorsTexture,z));let Cr=_e.morphAttributes;if((Cr.position!==void 0||Cr.normal!==void 0||Cr.color!==void 0)&&In.update(ne,_e,ir),(Oi||Ot.receiveShadow!==ne.receiveShadow)&&(Ot.receiveShadow=ne.receiveShadow,fi.setValue(V,"receiveShadow",ne.receiveShadow)),be.isMeshGouraudMaterial&&be.envMap!==null&&(Ji.envMap.value=Mt,Ji.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),be.isMeshStandardMaterial&&be.envMap===null&&ce.environment!==null&&(Ji.envMapIntensity.value=ce.environmentIntensity),Oi&&(fi.setValue(V,"toneMappingExposure",I.toneMappingExposure),Ot.needsLights&&Ea(Ji,Rr),rt&&be.fog===!0&&ft.refreshFogUniforms(Ji,rt),ft.refreshMaterialUniforms(Ji,be,Ce,it,f.state.transmissionRenderTarget[L.id]),_c.upload(V,Ur(Ot),Ji,z)),be.isShaderMaterial&&be.uniformsNeedUpdate===!0&&(_c.upload(V,Ur(Ot),Ji,z),be.uniformsNeedUpdate=!1),be.isSpriteMaterial&&fi.setValue(V,"center",ne.center),fi.setValue(V,"modelViewMatrix",ne.modelViewMatrix),fi.setValue(V,"normalMatrix",ne.normalMatrix),fi.setValue(V,"modelMatrix",ne.matrixWorld),be.isShaderMaterial||be.isRawShaderMaterial){let Ai=be.uniformsGroups;for(let Qi=0,pr=Ai.length;Qi<pr;Qi++){let ji=Ai[Qi];le.update(ji,ir),le.bind(ji,ir)}}return ir}function Ea(L,ce){L.ambientLightColor.needsUpdate=ce,L.lightProbe.needsUpdate=ce,L.directionalLights.needsUpdate=ce,L.directionalLightShadows.needsUpdate=ce,L.pointLights.needsUpdate=ce,L.pointLightShadows.needsUpdate=ce,L.spotLights.needsUpdate=ce,L.spotLightShadows.needsUpdate=ce,L.rectAreaLights.needsUpdate=ce,L.hemisphereLights.needsUpdate=ce}function Ja(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(L,ce,_e){Dt.get(L.texture).__webglTexture=ce,Dt.get(L.depthTexture).__webglTexture=_e;let be=Dt.get(L);be.__hasExternalTextures=!0,be.__autoAllocateDepthBuffer=_e===void 0,be.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),be.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,ce){let _e=Dt.get(L);_e.__webglFramebuffer=ce,_e.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(L,ce=0,_e=0){X=L,K=ce,Q=_e;let be=!0,ne=null,rt=!1,Et=!1;if(L){let Mt=Dt.get(L);if(Mt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(V.FRAMEBUFFER,null),be=!1;else if(Mt.__webglFramebuffer===void 0)z.setupRenderTarget(L);else if(Mt.__hasExternalTextures)z.rebindTextures(L,Dt.get(L.texture).__webglTexture,Dt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let nn=L.depthTexture;if(Mt.__boundDepthTexture!==nn){if(nn!==null&&Dt.has(nn)&&(L.width!==nn.image.width||L.height!==nn.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(L)}}let an=L.texture;(an.isData3DTexture||an.isDataArrayTexture||an.isCompressedArrayTexture)&&(Et=!0);let Sn=Dt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Sn[ce])?ne=Sn[ce][_e]:ne=Sn[ce],rt=!0):L.samples>0&&z.useMultisampledRTT(L)===!1?ne=Dt.get(L).__webglMultisampledFramebuffer:Array.isArray(Sn)?ne=Sn[_e]:ne=Sn,j.copy(L.viewport),Ee.copy(L.scissor),pe=L.scissorTest}else j.copy(We).multiplyScalar(Ce).floor(),Ee.copy(cn).multiplyScalar(Ce).floor(),pe=yn;if(mt.bindFramebuffer(V.FRAMEBUFFER,ne)&&be&&mt.drawBuffers(L,ne),mt.viewport(j),mt.scissor(Ee),mt.setScissorTest(pe),rt){let Mt=Dt.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Mt.__webglTexture,_e)}else if(Et){let Mt=Dt.get(L.texture),an=ce||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Mt.__webglTexture,_e||0,an)}U=-1},this.readRenderTargetPixels=function(L,ce,_e,be,ne,rt,Et){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Dt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Et!==void 0&&(zt=zt[Et]),zt){mt.bindFramebuffer(V.FRAMEBUFFER,zt);try{let Mt=L.texture,an=Mt.format,Sn=Mt.type;if(!Bt.textureFormatReadable(an)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Sn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=L.width-be&&_e>=0&&_e<=L.height-ne&&V.readPixels(ce,_e,be,ne,Vt.convert(an),Vt.convert(Sn),rt)}finally{let Mt=X!==null?Dt.get(X).__webglFramebuffer:null;mt.bindFramebuffer(V.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(L,ce,_e,be,ne,rt,Et){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Dt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Et!==void 0&&(zt=zt[Et]),zt){let Mt=L.texture,an=Mt.format,Sn=Mt.type;if(!Bt.textureFormatReadable(an))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Sn))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ce>=0&&ce<=L.width-be&&_e>=0&&_e<=L.height-ne){mt.bindFramebuffer(V.FRAMEBUFFER,zt);let nn=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,nn),V.bufferData(V.PIXEL_PACK_BUFFER,rt.byteLength,V.STREAM_READ),V.readPixels(ce,_e,be,ne,Vt.convert(an),Vt.convert(Sn),0);let Gt=X!==null?Dt.get(X).__webglFramebuffer:null;mt.bindFramebuffer(V.FRAMEBUFFER,Gt);let xt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await J1(V,xt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,nn),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,rt),V.deleteBuffer(nn),V.deleteSync(xt),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,ce=null,_e=0){L.isTexture!==!0&&(pl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ce=arguments[0]||null,L=arguments[1]);let be=Math.pow(2,-_e),ne=Math.floor(L.image.width*be),rt=Math.floor(L.image.height*be),Et=ce!==null?ce.x:0,zt=ce!==null?ce.y:0;z.setTexture2D(L,0),V.copyTexSubImage2D(V.TEXTURE_2D,_e,0,0,Et,zt,ne,rt),mt.unbindTexture()};let wa=V.createFramebuffer(),Ta=V.createFramebuffer();this.copyTextureToTexture=function(L,ce,_e=null,be=null,ne=0,rt=null){L.isTexture!==!0&&(pl("WebGLRenderer: copyTextureToTexture function signature has changed."),be=arguments[0]||null,L=arguments[1],ce=arguments[2],rt=arguments[3]||0,_e=null),rt===null&&(ne!==0?(pl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=ne,ne=0):rt=0);let Et,zt,Mt,an,Sn,nn,Gt,xt,ot,Qn=L.isCompressedTexture?L.mipmaps[rt]:L.image;if(_e!==null)Et=_e.max.x-_e.min.x,zt=_e.max.y-_e.min.y,Mt=_e.isBox3?_e.max.z-_e.min.z:1,an=_e.min.x,Sn=_e.min.y,nn=_e.isBox3?_e.min.z:0;else{let Cr=Math.pow(2,-ne);Et=Math.floor(Qn.width*Cr),zt=Math.floor(Qn.height*Cr),L.isDataArrayTexture?Mt=Qn.depth:L.isData3DTexture?Mt=Math.floor(Qn.depth*Cr):Mt=1,an=0,Sn=0,nn=0}be!==null?(Gt=be.x,xt=be.y,ot=be.z):(Gt=0,xt=0,ot=0);let on=Vt.convert(ce.format),Ot=Vt.convert(ce.type),bi;ce.isData3DTexture?(z.setTexture3D(ce,0),bi=V.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(z.setTexture2DArray(ce,0),bi=V.TEXTURE_2D_ARRAY):(z.setTexture2D(ce,0),bi=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,ce.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,ce.unpackAlignment);let jn=V.getParameter(V.UNPACK_ROW_LENGTH),ir=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ys=V.getParameter(V.UNPACK_SKIP_PIXELS),Oi=V.getParameter(V.UNPACK_SKIP_ROWS),Rr=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Qn.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Qn.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,an),V.pixelStorei(V.UNPACK_SKIP_ROWS,Sn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,nn);let fi=L.isDataArrayTexture||L.isData3DTexture,Ji=ce.isDataArrayTexture||ce.isData3DTexture;if(L.isDepthTexture){let Cr=Dt.get(L),Ai=Dt.get(ce),Qi=Dt.get(Cr.__renderTarget),pr=Dt.get(Ai.__renderTarget);mt.bindFramebuffer(V.READ_FRAMEBUFFER,Qi.__webglFramebuffer),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,pr.__webglFramebuffer);for(let ji=0;ji<Mt;ji++)fi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Dt.get(L).__webglTexture,ne,nn+ji),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Dt.get(ce).__webglTexture,rt,ot+ji)),V.blitFramebuffer(an,Sn,Et,zt,Gt,xt,Et,zt,V.DEPTH_BUFFER_BIT,V.NEAREST);mt.bindFramebuffer(V.READ_FRAMEBUFFER,null),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ne!==0||L.isRenderTargetTexture||Dt.has(L)){let Cr=Dt.get(L),Ai=Dt.get(ce);mt.bindFramebuffer(V.READ_FRAMEBUFFER,wa),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ta);for(let Qi=0;Qi<Mt;Qi++)fi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Cr.__webglTexture,ne,nn+Qi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Cr.__webglTexture,ne),Ji?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ai.__webglTexture,rt,ot+Qi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ai.__webglTexture,rt),ne!==0?V.blitFramebuffer(an,Sn,Et,zt,Gt,xt,Et,zt,V.COLOR_BUFFER_BIT,V.NEAREST):Ji?V.copyTexSubImage3D(bi,rt,Gt,xt,ot+Qi,an,Sn,Et,zt):V.copyTexSubImage2D(bi,rt,Gt,xt,an,Sn,Et,zt);mt.bindFramebuffer(V.READ_FRAMEBUFFER,null),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ji?L.isDataTexture||L.isData3DTexture?V.texSubImage3D(bi,rt,Gt,xt,ot,Et,zt,Mt,on,Ot,Qn.data):ce.isCompressedArrayTexture?V.compressedTexSubImage3D(bi,rt,Gt,xt,ot,Et,zt,Mt,on,Qn.data):V.texSubImage3D(bi,rt,Gt,xt,ot,Et,zt,Mt,on,Ot,Qn):L.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,rt,Gt,xt,Et,zt,on,Ot,Qn.data):L.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,rt,Gt,xt,Qn.width,Qn.height,on,Qn.data):V.texSubImage2D(V.TEXTURE_2D,rt,Gt,xt,Et,zt,on,Ot,Qn);V.pixelStorei(V.UNPACK_ROW_LENGTH,jn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ir),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ys),V.pixelStorei(V.UNPACK_SKIP_ROWS,Oi),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Rr),rt===0&&ce.generateMipmaps&&V.generateMipmap(bi),mt.unbindTexture()},this.copyTextureToTexture3D=function(L,ce,_e=null,be=null,ne=0){return L.isTexture!==!0&&(pl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),_e=arguments[0]||null,be=arguments[1]||null,L=arguments[2],ce=arguments[3],ne=arguments[4]||0),pl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,ce,_e,be,ne)},this.initRenderTarget=function(L){Dt.get(L).__webglFramebuffer===void 0&&z.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?z.setTextureCube(L,0):L.isData3DTexture?z.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?z.setTexture2DArray(L,0):z.setTexture2D(L,0),mt.unbindTexture()},this.resetState=function(){K=0,Q=0,X=null,mt.reset(),bn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ga}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=si._getDrawingBufferColorSpace(e),t.unpackColorSpace=si._getUnpackColorSpace()}};var Id={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ds=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},QS=new cl(-1,1,1,-1,0,1),mm=class extends oi{constructor(){super(),this.setAttribute("position",new ai([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ai([0,2,0,0,2,0],2))}},jS=new mm,ba=class{constructor(e){this._mesh=new qn(jS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,QS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var bc=class extends Ds{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Un?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$a.clone(e.uniforms),this.material=new Un({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ba(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Gu=class extends Ds{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Ld=class extends Ds{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Dd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new st);this._width=n.width,this._height=n.height,t=new Zi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bc(Id),this.copyPass.material.blending=ia,this.clock=new ul}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Gu!==void 0&&(a instanceof Gu?n=!0:a instanceof Ld&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Fd=class extends Ds{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pn}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Fv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Sc=class i extends Ds{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new st(e.x,e.y):new st(256,256),this.clearColor=new pn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Zi(s,a,{type:Tr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){let x=new Zi(s,a,{type:Tr});x.texture.name="UnrealBloomPass.h"+v,x.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(x);let y=new Zi(s,a,{type:Tr});y.texture.name="UnrealBloomPass.v"+v,y.texture.generateMipmaps=!1,this.renderTargetsVertical.push(y),s=Math.round(s/2),a=Math.round(a/2)}let o=Fv;this.highPassUniforms=$a.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Un({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new st(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Id;this.copyUniforms=$a.clone(u.uniforms),this.blendMaterial=new Un({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:xs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pn,this.oldClearAlpha=1,this.basic=new Wr,this.fsQuad=new ba(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new st(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Un({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Un({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Sc.BlurDirectionX=new st(1,0);Sc.BlurDirectionY=new st(0,1);var Uv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ud=class extends Ds{constructor(){super();let e=Uv;this.uniforms=$a.clone(e.uniforms),this.material=new Ru({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ba(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},si.getTransfer(this._outputColorSpace)===pi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Of?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ar={name:"Krumme",ort:"Stadtlohn",pfad:"krumme",spektrum:{"1":["#c98a4e",.45]},worte:{funke:"eure neue Website",fest:["Zeigen, was eine Krumme-K\xFCche <em>kann</em>.","Die sch\xF6nsten K\xFCchen <em>ganz oben</em>.","Echte <em>K\xFCchen</em> statt Musterbilder.","Die eigene <em>Schreinerei</em> zeigen.","<em>Material</em>, das man fast anfasst.","Auch in <em>Ahaus</em> und Vreden zu finden.","Zeigen, in welchen <em>H\xE4usern</em> sie stehen.","Schnell zum <em>Termin</em> im Studio.","Einen <em>Monteur</em> f\xFCrs Team finden.","Man soll die <em>Familie</em> dahinter sehen.","Von der Idee bis zur <em>Montage</em>.","Auf dem <em>Handy</em> genauso sch\xF6n."],versteckt:["Griffmulden statt <em>Griffe</em>.","<em>Keramik</em>, die man sp\xFCrt.","Stolz auf <em>Stadtlohn</em>.","Die <em>Ausstellung</em> zeigen.","K\xFCchen seit <em>1969</em>.","Die <em>3D-Planung</em> zeigen.","<em>Sonderma\xDFe</em> sind Alltag.","Nicht wie jedes <em>K\xFCchenstudio</em>.","Kunden kommen <em>wieder</em>.","<em>Landhaus</em> kann auch modern.","Marken, die man <em>kennt</em>.","W\xE4rme durch <em>Holz</em>.","Vom <em>Aufma\xDF</em> bis zur \xDCbergabe.","<em>Bewertungen</em> zeigen.","Anfragen muss <em>ganz einfach</em> sein.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Eure besten K\xFCchen gro\xDF auf der Startseite.","Jede K\xFCche mit Ort, Material und Geschichte.","Die Schreinerei bekommt ihren eigenen Platz.","Keramik, Glas und Nussbaum ganz nah.","Eigene Seiten f\xFCr Ahaus, Vreden und Borken.","Eure K\xFCchen in den H\xE4usern von Engelshove.","Ein Knopf \xFCberall: Beratungstermin.","Bewerben in einer Minute, auch per WhatsApp."],allgemeineDazu:14},konzept:null,station:{breite:3.2,hinweis:"Scrollen: Die K\xFCche entsteht",schild:"F\xFCr Krumme inszeniert",mass:"Breite der Insel",leitText:"eure K\xFCchen, zum Greifen nah"},leit:["der Referenz Engelshove: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"],werkNamen:["Engelshove","Golfclub Euregio"]};var Wu=new Y;function Gs(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;Wu.copy(e),Wu[n]=0,Wu.normalize();let d=.5*a/(a+o),u=1-Wu.angleTo(i)/c;return Math.sign(Wu[t])===1?u*d:o/(a+o)+d+d*(1-u)}var Nd=class extends xa{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new Y,c=new Y,d=new Y(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,v=this.attributes.normal.array,x=this.attributes.uv.array,y=u.length/6,S=new Y,A=.5/r;for(let _=0,f=0;_<u.length;_+=3,f+=2)switch(o.fromArray(u,_),c.copy(o),c.x-=Math.sign(c.x)*A,c.y-=Math.sign(c.y)*A,c.z-=Math.sign(c.z)*A,c.normalize(),u[_+0]=d.x*Math.sign(o.x)+c.x*s,u[_+1]=d.y*Math.sign(o.y)+c.y*s,u[_+2]=d.z*Math.sign(o.z)+c.z*s,v[_+0]=c.x,v[_+1]=c.y,v[_+2]=c.z,Math.floor(_/y)){case 0:S.set(1,0,0),x[f+0]=Gs(S,c,"z","y",s,n),x[f+1]=1-Gs(S,c,"y","z",s,t);break;case 1:S.set(-1,0,0),x[f+0]=1-Gs(S,c,"z","y",s,n),x[f+1]=1-Gs(S,c,"y","z",s,t);break;case 2:S.set(0,1,0),x[f+0]=1-Gs(S,c,"x","z",s,e),x[f+1]=Gs(S,c,"z","x",s,n);break;case 3:S.set(0,-1,0),x[f+0]=1-Gs(S,c,"x","z",s,e),x[f+1]=1-Gs(S,c,"z","x",s,n);break;case 4:S.set(0,0,1),x[f+0]=1-Gs(S,c,"x","y",s,e),x[f+1]=1-Gs(S,c,"y","x",s,t);break;case 5:S.set(0,0,-1),x[f+0]=Gs(S,c,"x","y",s,e),x[f+1]=1-Gs(S,c,"y","x",s,t);break}}};function qu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new oi,d=0;for(let u=0;u<i.length;++u){let v=i[u],x=0;if(t!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let y in v.attributes){if(!n.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+y+'" attribute exists among all geometries, or in none of them.'),null;s[y]===void 0&&(s[y]=[]),s[y].push(v.attributes[y]),x++}if(x!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let y in v.morphAttributes){if(!r.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[y]===void 0&&(a[y]=[]),a[y].push(v.morphAttributes[y])}if(e){let y;if(t)y=v.index.count;else if(v.attributes.position!==void 0)y=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(d,y,u),d+=y}}if(t){let u=0,v=[];for(let x=0;x<i.length;++x){let y=i[x].index;for(let S=0;S<y.count;++S)v.push(y.getX(S)+u);u+=i[x].attributes.position.count}c.setIndex(v)}for(let u in s){let v=Nv(s[u]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,v)}for(let u in a){let v=a[u][0].length;if(v===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let x=0;x<v;++x){let y=[];for(let A=0;A<a[u].length;++A)y.push(a[u][A][x]);let S=Nv(y);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(S)}}return c}function Nv(i){let e,t,n,r=-1,s=0;for(let d=0;d<i.length;++d){let u=i[d];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new Qt(a,t,n),c=0;for(let d=0;d<i.length;++d){let u=i[d];if(u.isInterleavedBufferAttribute){let v=c/t;for(let x=0,y=u.count;x<y;x++)for(let S=0;S<t;S++){let A=u.getComponent(x,S);o.setComponent(x+v,S,A)}}else a.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function Bv(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,r=[new Y,new Y,new Y],s=new Y,a=new Y,o=new Y,c=new Y;function d(A){let _=~~(A.x*n),f=~~(A.y*n),H=~~(A.z*n);return`${_},${f},${H}`}let u=i.index?i.toNonIndexed():i,v=u.attributes.position,x={};for(let A=0,_=v.count/3;A<_;A++){let f=3*A,H=r[0].fromBufferAttribute(v,f+0),F=r[1].fromBufferAttribute(v,f+1),I=r[2].fromBufferAttribute(v,f+2);s.subVectors(I,F),a.subVectors(H,F);let ie=new Y().crossVectors(s,a).normalize();for(let K=0;K<3;K++){let Q=r[K],X=d(Q);X in x||(x[X]=[]),x[X].push(ie)}}let y=new Float32Array(v.count*3),S=new Qt(y,3,!1);for(let A=0,_=v.count/3;A<_;A++){let f=3*A,H=r[0].fromBufferAttribute(v,f+0),F=r[1].fromBufferAttribute(v,f+1),I=r[2].fromBufferAttribute(v,f+2);s.subVectors(I,F),a.subVectors(H,F),o.crossVectors(s,a).normalize();for(let ie=0;ie<3;ie++){let K=r[ie],Q=d(K),X=x[Q];c.set(0,0,0);for(let U=0,D=X.length;U<D;U++){let j=X[U];o.dot(j)>t&&c.add(j)}c.normalize(),S.setXYZ(f+ie,c.x,c.y,c.z)}}return u.setAttribute("normal",S),u}var Do=Math.PI/180,Ws=Math.PI,vm=12.6,Xu=i=>i/vm,Ec=8.5,Zu=.4,sn={l:3.2,t:1.2,h:.93,platte:.012,sockel:.09},zv=21,gm=3.14,xi={an:[.6,1.75],stein:[1.5,2.7],raum:[3.25,3.75],hub:[3.78,4.55],hahn:[4.45,4.8],zug:[4.6,6.4],theke:[5.3,6.15],tisch:[5.5,6.1],dunkel:[9.5,10.15],fort:[10.25,10.65],morph:[10.75,11.6],strom:[11.5,12.6],raus:[11.9,12.6]},Bd=null,tE=[[.6,104,0,8.41,0,Bd,.93],[1.5,100,0,5.8,0,Bd,.93],[2.7,86,0,4.5,0,1.6,.93],[3.5,68,30,5,0,1.6,.8],[4.6,46,82,4.7,.05,1.55,.6],[5.6,30,120,4.6,.2,1.5,.5],[6.5,17,140,3.7,.25,1.45,.45],[7.9,17.5,142,3.55,.25,1.45,.45],[9.35,24,150,5.6,.4,1.5,.4],[10.4,42,235,5.7,.1,1.6,.55],[11.3,72,320,6,0,1.6,.8],[11.9,92,352,6.8,0,1.6,.93],[12.6,104,360,8.41,0,Bd,.93]],zd={weg:vm,laenge:zv,zone:[Ec,Ec+Zu+sn.l+.3],breite:sn.t,leit:2,licht:[[0,0],[Xu(.55),2.6],[Xu(.95),6.6],[Xu(xi.stein[0]),Ec+Zu],[Xu(xi.stein[1]),Ec+Zu+gm],[Xu(xi.strom[0]),Ec+Zu+gm+.005],[1,zv]],baue(i){let{szene:e,kamera:t,renderer:n,weich:r,klemme:s,v3:a,BAHN_X:o,S_ST:c,LEICHT:d,KUNDE:u,spektrum:v,param:x}=i,y=u.station||{},S=x&&x.get("kk")?x.get("kk").split("_").map(Number):null,A=c+Ec+Zu,_=-.045,f=_-sn.h,H=(O,B,te)=>O+(B-O)*te,F=(O,B,te)=>new Y(O,B,te),I=(O,B)=>r(O[0],O[1],B);function ie(O,B){let te=O.length,Se=O.map(Ke=>Ke[0]),Ne=O.map(Ke=>Ke[B]),Qe=[],Re=new Array(te);for(let Ke=0;Ke<te-1;Ke++)Qe.push((Ne[Ke+1]-Ne[Ke])/(Se[Ke+1]-Se[Ke]));Re[0]=0,Re[te-1]=0;for(let Ke=1;Ke<te-1;Ke++)Re[Ke]=Qe[Ke-1]*Qe[Ke]<=0?0:2*Qe[Ke-1]*Qe[Ke]/(Qe[Ke-1]+Qe[Ke]);return Ke=>{if(Ke<=Se[0])return Ne[0];if(Ke>=Se[te-1])return Ne[te-1];let $t=0;for(;Ke>Se[$t+1];)$t++;let Jt=Se[$t+1]-Se[$t],rn=(Ke-Se[$t])/Jt,gn=rn*rn,ii=gn*rn;return(2*ii-3*gn+1)*Ne[$t]+(ii-2*gn+rn)*Jt*Re[$t]+(-2*ii+3*gn)*Ne[$t+1]+(ii-gn)*Jt*Re[$t+1]}}let K=[1,2,3,4,5,6].map(O=>ie(tE.map(B=>B.map(te=>te===Bd?1.6:te)),O)),Q=23,X=()=>(Q=Q*16807%2147483647,Q/2147483647);function U(O,B,te,Se){let Ne=document.createElement("canvas");Ne.width=O,Ne.height=B,te(Ne.getContext("2d"),O,B);let Qe=new gu(Ne);return Se!==!1&&(Qe.colorSpace=Bi),Qe.anisotropy=8,Qe}function D(){let O=new Eo,B=new Ro(60,40,24),te=B.attributes.position,Se=new Float32Array(te.count*3);for(let Ke=0;Ke<te.count;Ke++){let $t=te.getZ(Ke)/60,Jt=r(-.1,.9,$t),rn=Math.exp(-Math.pow($t/.22,2));Se[Ke*3]=.012+Jt*.085+rn*.035,Se[Ke*3+1]=.012+Jt*.075+rn*.034,Se[Ke*3+2]=.014+Jt*.062+rn*.04}B.setAttribute("color",new Qt(Se,3)),O.add(new qn(B,new Wr({vertexColors:!0,side:Ki,toneMapped:!1})));let Ne=(Ke,$t,Jt,rn,gn,ii,ei,mi,Ri)=>{let Ni=new qn(new Yi(Ke,$t),new Wr({color:new pn(Jt,rn,gn),side:Fi,toneMapped:!1}));Ni.position.set(ii,ei,mi),Ni.up.set(0,Ri?1:0,Ri?0:1),Ni.lookAt(0,0,0),O.add(Ni)};Ne(5.2,5,2,1.8,1.5,.9,1.5,16,!0),Ne(5.2,5,2,1.8,1.5,.9,-5,16,!0),[-13,-6.5,0,6.5,13].forEach(Ke=>Ne(5.2,8,.42,.45,.5,22,Ke,5)),Ne(17,9,3.3,3,2.6,-13,-17,5),Ne(11,8,2,1.85,1.6,12,17,5),Ne(10,8,1.9,1.7,1.4,-16,15,9),Ne(9,7,1.5,1.45,1.4,3,-22,6);let Qe=new yc(n),Re=Qe.fromScene(O,.025);return Qe.dispose(),O.traverse(Ke=>{Ke.geometry&&Ke.geometry.dispose(),Ke.material&&Ke.material.dispose()}),Re.texture}let j=D(),Ee=new dc(16771538,0),pe=new dc(13622527,0),Ae=new Lu(12167314,2762274,0),J=new ll(16770760,0,9,1.6),Pe=new ll(16763274,0,6,1.8),it=new ll(16767406,0,3.2,1.6),Ce=F(-.42,.5,.76).normalize();pe.position.set(.8,-.5,.45),Ae.position.set(0,0,1),[Ee,Ee.target,pe,Ae].forEach(O=>e.add(O));let ut=!d;if(ut){n.shadowMap.enabled=!0,n.shadowMap.type=Cf,Ee.castShadow=!0;let O=Ee.shadow;O.mapSize.set(2048,2048),O.bias=-4e-4,O.normalBias=.012,O.radius=3.5,O.autoUpdate=!1;let B=O.camera;B.left=-6,B.right=6,B.top=6,B.bottom=-6,B.near=2,B.far=30,B.updateProjectionMatrix()}n.localClippingEnabled=!0;let yt=new Vr(F(0,-1,0),1e6),We=new Vr(F(0,1,0),0),cn={p:{mats:[],koerper:[],vor:[],wert:-1},r:{mats:[],koerper:[],vor:[],wert:-1},b:{mats:[],koerper:[],vor:[],wert:-1},d:{mats:[],koerper:[],vor:[],wert:-1}},yn=(O,B,te)=>(B.envMap=j,B.envMapIntensity=te??1,B.transparent=!0,cn[O].mats.push(B),B),me=(O,B,te,Se,Ne)=>yn(O,new Ya({color:B,roughness:te,metalness:Se||0}),Ne),tt=(O,B,te,Se,Ne)=>yn(O,d?new Ya({color:B,roughness:te,metalness:0}):new Cu({color:B,roughness:te,metalness:0,clearcoat:Ne??.5,clearcoatRoughness:.12}),Se),Pt=O=>{let B=new Wr({color:0,transparent:!0});return cn[O].mats.push(B),B},pt=new Wr({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),Zt=(function(){let O=d?1024:2048,B=d?256:512,te=(Re,Ke)=>{let $t=Re.createLinearGradient(0,0,0,B);$t.addColorStop(0,Ke?"#7b7b7b":"#674732"),$t.addColorStop(.35,Ke?"#8a8a8a":"#735039"),$t.addColorStop(.7,Ke?"#787878":"#61422d"),$t.addColorStop(1,Ke?"#858585":"#6d4c37"),Re.fillStyle=$t,Re.fillRect(0,0,O,B);for(let Jt=0;Jt<46;Jt++){let rn=X()*B,gn=B*(.02+.09*X()),ii=X()<.6;Re.fillStyle=Ke?ii?"rgba(40,40,40,.16)":"rgba(200,200,200,.12)":ii?"rgba(52,30,16,.13)":"rgba(168,118,74,.10)",Re.beginPath();let ei=-20,mi=rn;Re.moveTo(ei,mi);let Ri=X()*9,Ni=B*(.004+.02*X()),Hi=.002+.004*X();for(;ei<=O+20;ei+=24)Re.lineTo(ei,rn+Math.sin(ei*Hi+Ri)*Ni+Math.sin(ei*Hi*2.7+Ri*2)*Ni*.35);for(ei=O+20;ei>=-20;ei-=24)Re.lineTo(ei,rn+gn*(.6+.4*Math.sin(ei*Hi*.7+Ri))+Math.sin(ei*Hi+Ri+.4)*Ni);Re.closePath(),Re.fill()}for(let Jt=0;Jt<7;Jt++){let rn=X()*O,gn=X()*B,ii=O*(.08+.12*X()),ei=B*(.05+.07*X());for(let mi=1;mi<9;mi++)Re.strokeStyle=Ke?"rgba(30,30,30,"+(.05+.05*X()).toFixed(3)+")":"rgba(44,24,12,"+(.07+.08*X()).toFixed(3)+")",Re.lineWidth=1+X()*2.4,Re.beginPath(),Re.ellipse(rn,gn,ii*mi/8,ei*mi/8,0,Ws*.5,Ws*1.5),Re.stroke()}for(let Jt=0;Jt<(d?900:2400);Jt++){let rn=X()*B,gn=X()*O,ii=O*(.03+.2*X()),ei=X()<.62,mi=(.04+.1*X()).toFixed(3);Re.strokeStyle=Ke?ei?"rgba(20,20,20,"+mi+")":"rgba(235,235,235,"+mi+")":ei?"rgba(38,20,10,"+mi+")":"rgba(196,144,96,"+mi+")",Re.lineWidth=.6+X()*1.3,Re.beginPath(),Re.moveTo(gn,rn),Re.bezierCurveTo(gn+ii*.33,rn+(X()-.5)*5,gn+ii*.66,rn+(X()-.5)*5,gn+ii,rn+(X()-.5)*4),Re.stroke()}for(let Jt=0;Jt<(d?2500:8e3);Jt++){let rn=X()*O,gn=X()*B;Re.fillStyle=Ke?"rgba(10,10,10,.22)":"rgba(30,16,8,.28)",Re.fillRect(rn,gn,2+X()*7,1)}},Se=Q,Ne=U(O,B,Re=>te(Re,!1));Q=Se;let Qe=U(O,B,Re=>te(Re,!0),!1);return[Ne,Qe].forEach(Re=>{Re.wrapS=Re.wrapT=tc}),{farbe:Ne,hoehe:Qe}})(),Fn=O=>yn(O,new Ya({map:Zt.farbe,bumpMap:Zt.hoehe,bumpScale:d?.6:.9,roughness:.62,metalness:0,color:15130070}),.4),Mn=U(d?1024:2048,d?1024:2048,(O,B)=>{let te=B/4;O.fillStyle="#b9b3aa",O.fillRect(0,0,B,B);for(let Se=0;Se<4;Se++)for(let Ne=0;Ne<4;Ne++){let Qe=178+Math.round(X()*7);O.fillStyle="rgb("+(Qe+5)+","+(Qe+1)+","+(Qe-6)+")",O.fillRect(Se*te,Ne*te,te,te)}for(let Se=0;Se<260;Se++){let Ne=X()*B,Qe=X()*B,Re=B*(.08+.2*X()),Ke=O.createRadialGradient(Ne,Qe,0,Ne,Qe,Re),$t=X()<.5;Ke.addColorStop(0,$t?"rgba(214,208,198,.035)":"rgba(120,114,106,.035)"),Ke.addColorStop(1,"rgba(0,0,0,0)"),O.fillStyle=Ke,O.fillRect(Ne-Re,Qe-Re,2*Re,2*Re)}for(let Se=0;Se<9e3;Se++)O.fillStyle=X()<.5?"rgba(90,86,80,.05)":"rgba(235,230,222,.05)",O.fillRect(X()*B,X()*B,1+X()*2,1+X()*2);O.strokeStyle="rgba(112,107,100,.85)",O.lineWidth=Math.max(1.5,B/900);for(let Se=0;Se<=4;Se++)O.beginPath(),O.moveTo(Se*te,0),O.lineTo(Se*te,B),O.stroke(),O.beginPath(),O.moveTo(0,Se*te),O.lineTo(B,Se*te),O.stroke()});Mn.wrapS=Mn.wrapT=ec;let mn=U(128,128,(O,B)=>{let te=O.createRadialGradient(B/2,B/2,0,B/2,B/2,B/2);te.addColorStop(0,"rgba(255,255,255,1)"),te.addColorStop(.25,"rgba(255,255,255,.35)"),te.addColorStop(1,"rgba(255,255,255,0)"),O.fillStyle=te,O.fillRect(0,0,B,B)}),qe=U(128,128,(O,B)=>{let te=O.createRadialGradient(B/2,B/2,B*.12,B/2,B/2,B/2);te.addColorStop(0,"rgba(0,0,0,.9)"),te.addColorStop(.55,"rgba(0,0,0,.5)"),te.addColorStop(1,"rgba(0,0,0,0)"),O.fillStyle=te,O.fillRect(0,0,B,B)}),ve={};ve.p={keramik:me("p","#2b2b2d",.58,0,1),kochfeld:me("p","#050506",.5,0,.25),becken:me("p","#3a3c40",.34,.85,.8),weiss:me("p","#a9a7a2",.5,0,.35),dunkel:me("p","#0b0b0c",.8,0,.3)},ve.r={keramik:me("r","#2b2b2d",.58,0,1),glas:me("r","#313236",.34,0,1.05),korpus:me("r","#0c0c0d",.8,0,.35),mulde:me("r","#050506",.9,0,.2),lippe:me("r","#4a4c50",.4,.2,.9),stahl:me("r","#a3a7ae",.3,1,.6),grafit:me("r","#1b1c1f",.14,.1,1.1),alu:me("r","#1d1e21",.45,.7,.8),scheibe:me("r","#030405",.3,0,.7),kupfer:me("r","#4e3828",.4,.8,.7),birne:Pt("r"),kasten:me("r","#2e2f33",.55,.1,.6),boden:null,innen:me("r","#4b4744",.6,0,.5),led:Pt("r"),feld:Pt("r"),spot:Pt("r"),rahmen:me("r","#b9bcc1",.32,1,.9)};let V=new Vr(F(0,0,1),0);ve.k={glas:me("r","#313236",.34,0,1.05),korpus:me("r","#0c0c0d",.8,0,.35),mulde:me("r","#050506",.9,0,.2),lippe:me("r","#4a4c50",.4,.2,.9),stahl:me("r","#a3a7ae",.3,1,.6),kasten:me("r","#2e2f33",.55,.1,.6)},Object.keys(ve.k).forEach(O=>{ve.k[O].clippingPlanes=[V]}),ve.d={feld:Pt("d"),spot:Pt("d"),rahmen:me("d","#b9bcc1",.32,1,.9),kupfer:me("d","#4e3828",.4,.8,.7),birne:Pt("d"),kabel:me("d","#0c0c0d",.8,0,.35)},ve.b={nuss:Fn("b"),leder:me("b","#1f1612",.7,0,.2),chrom:me("b","#d9dbdf",.12,1,1)},[ve.p.keramik,ve.p.kochfeld,ve.p.becken,ve.p.weiss,ve.p.dunkel].forEach(O=>{O.clippingPlanes=[We,yt]});let Rt={uMorph:{value:-9},uMorphAn:{value:0},uMorphDir:{value:1},uMorphFarben:{value:null}},ht=`uniform float uMorph, uMorphAn, uMorphDir; uniform sampler2D uMorphFarben; varying vec3 vMP;
      float mhash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float mnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mhash(i), mhash(i + vec2(1.0, 0.0)), f.x), mix(mhash(i + vec2(0.0, 1.0)), mhash(i + vec2(1.0, 1.0)), f.x), f.y); }
      float mfeld() { vec2 q = vec2(vMP.x, -vMP.y); return q.y + (mnoise(q * vec2(4.2, 1.9)) - .5) * .62 + (mnoise(q * 15.0 + 7.3) - .5) * .2 + (mnoise(q * 48.0) - .5) * .05 - uMorph; }`;function Bt(O){O.onBeforeCompile=B=>{Object.assign(B.uniforms,Rt),B.vertexShader=`varying vec3 vMP;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMP = position;`),B.fragmentShader=ht+`
`+B.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 float mF = mfeld() * uMorphDir; if (uMorphAn > .5 && mF < 0.0) discard;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
            if (uMorphAn > .5) { vec3 mc = texture2D(uMorphFarben, vec2(clamp((vMP.x + ${(sn.t/2).toFixed(3)}) / ${sn.t.toFixed(3)}, .02, .98), .5)).rgb;
              float rand = 1.0 - smoothstep(0.0, .085, mF), kern = 1.0 - smoothstep(0.0, .018, mF);
              gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * .35, smoothstep(.25, 0.0, mF)) + mc * rand * 3.2 + vec3(1.0, .96, .9) * kern * 4.0; }`)},O.customProgramCacheKey=()=>"krumme-morph"}[ve.p.keramik,ve.p.kochfeld,ve.p.becken,ve.p.weiss,ve.p.dunkel].forEach(Bt);let mt=[],Tn=F(0,0,0),Dt=new Di,z=new is,R=F(1,1,1),he=new vi;function Te(O,B,te,Se,Ne){let Qe=new vs;return Qe.position.set(te||0,-(Se||0),Ne||0),Qe.userData.teile=new Map,Qe.userData.f=B,O.add(Qe),mt.push(Qe),Qe}function we(O,B,te,Se,Ne,Qe,Re,Ke,$t){let Jt=B.index?B.toNonIndexed():B;for(let gn in Jt.attributes)gn!=="position"&&gn!=="normal"&&gn!=="uv"&&Jt.deleteAttribute(gn);Jt.applyMatrix4(he.compose(Tn.set(Se||0,-(Ne||0),Qe||0),Dt.setFromEuler(z.set(Re||0,Ke||0,$t||0)),R));let rn=O.userData.teile.get(te);return rn||O.userData.teile.set(te,rn=[]),rn.push(Jt),Jt}let Le=new Map,qt=O=>{let B=O.clippingPlanes&&O.clippingPlanes[0];if(!B)return pt;let te=Le.get(B);return te||(te=pt.clone(),te.clippingPlanes=O.clippingPlanes,Le.set(B,te)),te};function ft(O,B,te,Se,Ne){let Qe=new qn(B,te);Qe.renderOrder=Ne||40,Qe.castShadow=Qe.receiveShadow=ut,O.add(Qe),cn[Se].koerper.push(Qe);let Re=new qn(B,qt(te));return Re.visible=!1,Re.renderOrder=39,O.add(Re),cn[Se].vor.push(Re),Qe}function kt(){mt.forEach(O=>{O.userData.teile&&(O.userData.teile.forEach((B,te)=>{let Se=B.length>1?qu(B,!1):B[0];B.length>1&&B.forEach(Ne=>Ne.dispose()),ft(O,Se,te,O.userData.f)}),O.userData.teile=null)})}let Yt=(O,B,te,Se,Ne)=>new Nd(O,B,te,Ne??(d?1:2),Se??.002),Ye=(O,B,te)=>new To(O,O,B,te||20).rotateX(Ws/2),St=(O,B,te)=>new To(O,O,B,te||16),un=(O,B,te)=>new To(O,O,B,te||16).rotateZ(Ws/2),In=O=>Bv(O,.6);function Ht(O,B,te,Se,Ne,Qe){let Re=Qe||new Ao;return Re.moveTo(O+Ne,B),Re.lineTo(te-Ne,B),Re.quadraticCurveTo(te,B,te,B+Ne),Re.lineTo(te,Se-Ne),Re.quadraticCurveTo(te,Se,te-Ne,Se),Re.lineTo(O+Ne,Se),Re.quadraticCurveTo(O,Se,O,Se-Ne),Re.lineTo(O,B+Ne),Re.quadraticCurveTo(O,B,O+Ne,B),Re}function An(O,B,te){let Se=O.index?O.toNonIndexed():O,Ne=Se.attributes.position,Qe=Se.attributes.normal,Re=new Float32Array(Ne.count*2),Ke=2.6,$t=.62,Jt=te||0;for(let rn=0;rn<Ne.count;rn++){let gn=Ne.getX(rn),ii=Ne.getY(rn),ei=Ne.getZ(rn),mi=Math.abs(Qe.getX(rn)),Ri=Math.abs(Qe.getY(rn)),Ni=Math.abs(Qe.getZ(rn)),Hi,Pr;B==="z"?(Hi=ei,Pr=mi>=Ri?ii:gn,Ni>mi&&Ni>Ri&&(Hi=gn*.25,Pr=ii)):(Hi=ii,Pr=Ni>=mi?gn:ei+.31,Ri>mi&&Ri>Ni&&(Hi=gn*.22+ei*.5,Pr=ei)),Re[rn*2]=Hi/Ke+Jt,Re[rn*2+1]=Pr/$t+Jt*.7}return Se.setAttribute("uv",new Qt(Re,2)),Se}let Vt=new vs;Vt.position.set(o,-A,f),Vt.visible=!1,e.add(Vt),Vt.add(J,Pe);let bn=Te(Vt,"p",0,0,0),le=sn.t/2,Je={u0:2.14,u1:2.66,x0:-.44,x1:-.04,tief:.2};{let O=Ht(-le-.004,-sn.l-.004,le+.004,.004,.003);O.holes.push(Ht(Je.x0,-Je.u1,Je.x1,-Je.u0,.018,new rl));let B=new al(O,{depth:sn.platte-.002,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:1,curveSegments:6});B.translate(0,0,sn.h-sn.platte+.001),we(bn,In(B),ve.p.keramik,0,0,0);let te=(Je.x0+Je.x1)/2,Se=(Je.u0+Je.u1)/2,Ne=Je.x1-Je.x0,Qe=Je.u1-Je.u0,Re=sn.h-sn.platte,Ke=.012;we(bn,Yt(Ne+.02,Qe+.02,Ke,.002,1),ve.p.becken,te,Se,Re-Je.tief),[[te,Je.u0-Ke/2,Ne+.02,Ke],[te,Je.u1+Ke/2,Ne+.02,Ke]].forEach($t=>we(bn,Yt($t[2],$t[3],Je.tief,.002,1),ve.p.becken,$t[0],$t[1],Re-Je.tief/2)),[[Je.x0-Ke/2,Se],[Je.x1+Ke/2,Se]].forEach($t=>we(bn,Yt(Ke,Qe+.04,Je.tief,.002,1),ve.p.becken,$t[0],$t[1],Re-Je.tief/2)),we(bn,Ye(.045,.004,24),ve.p.dunkel,te,Se,Re-Je.tief+.008),we(bn,Yt(.52,.9,.003,.001,1),ve.p.kochfeld,-.2,.7,sn.h+.0012),we(bn,Ye(.052,.006,28),ve.p.weiss,.3,2.1,sn.h+.002)}let Ie=(function(){let B=[],te=new pn,Se=0;for(let Ne=0;Ne<7;Ne++)B.push(Ne===2?2.4:1),Se+=B[Ne];return U(512,4,(Ne,Qe,Re)=>{let Ke=0;for(let $t=0;$t<7;$t++){v($t/6,te);let Jt=B[$t]/Se*Qe;Ne.fillStyle="#"+te.clone().convertLinearToSRGB().getHexString(),Ne.fillRect(Math.floor(Ke),0,Math.ceil(Jt)+1,Re),Ke+=Jt}})})();Ie.wrapS=Ie.wrapT=ma,Ie.anisotropy=1,Rt.uMorphFarben.value=Ie;let Ge={uVorn:{value:0},uAn:{value:0},uHinten:{value:-9},uAn2:{value:0},uAn3:{value:0},uFarben:{value:Ie}},gt=new qn(new Yi(sn.t+.008,sn.l+.008),new Un({transparent:!0,blending:xs,depthWrite:!1,depthTest:!0,uniforms:Ge,vertexShader:"varying vec2 vUv; varying float vU; void main() { vUv = uv; vU = -position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uVorn, uAn, uHinten, uAn2, uAn3; uniform sampler2D uFarben; varying vec2 vUv; varying float vU;
        void main() { float d = uVorn - vU, e = vU - uHinten; if (d < 0.0 || e < 0.0) discard; vec3 f = texture2D(uFarben, vec2(vUv.x, .5)).rgb;
          vec3 ganz = f * 1.15 * uAn3;      /* beim Hinausfahren leuchtet die ganze Platte gleichm\xE4\xDFig, wie die B\xE4nder darunter: Wird der Stein durchsichtig, bleibt genau dieses Licht */
          float glut = exp(-d / .62) * 1.25 + exp(-d / .09) * 1.1; vec3 c = (f * glut + vec3(1.0, .97, .9) * exp(-d / .03) * 1.6) * uAn;
          c += (f * (exp(-e / .7) * 1.3 + exp(-e / .1) * 1.1) + vec3(1.0, .97, .9) * exp(-e / .03) * 1.6) * uAn2;      /* beim Schmelzen gl\xFCht die Kante, an der der Stein wieder Licht wird */
          gl_FragColor = vec4(clamp(c + ganz, 0.0, 20.0), 1.0); }`}));gt.geometry.translate(0,-sn.l/2,0),gt.position.set(0,0,sn.h+.004),gt.renderOrder=47.5,gt.visible=!1,Vt.add(gt);let Tt=new qn(new Yi(.52,.9),new Wr({transparent:!0,opacity:0,depthWrite:!1,clippingPlanes:[We,yt],map:U(256,512,(O,B,te)=>{O.clearRect(0,0,B,te),O.strokeStyle="rgba(150,152,158,.55)",O.lineWidth=1.5,[[.3,.2,.16],[.3,.56,.16],[.72,.22,.12],[.72,.52,.15]].forEach(Se=>{O.beginPath(),O.arc(Se[0]*B,Se[1]*te,Se[2]*B,0,Ws*2),O.stroke()}),O.fillStyle="rgba(150,152,158,.5)";for(let Se=0;Se<7;Se++)O.fillRect(B*(.2+Se*.09),te*.9,B*.05,2)})}));Tt.geometry.translate(-.2,-.7,sn.h+.0031),Tt.renderOrder=41,Vt.add(Tt),Bt(Tt.material);let Rn=Te(Vt,"r",0,0,0),On=sn.h-sn.platte-sn.sockel,ci=sn.sockel+On/2,Ft=.019,Ui=.003;we(Rn,Yt(sn.t-.12,sn.l-.1,sn.sockel,.002,1),ve.k.korpus,0,sn.l/2,sn.sockel/2),we(Rn,Yt(sn.t-2*Ft-.004,sn.l-2*Ft-.004,On-.004,.002,1),ve.k.korpus,0,sn.l/2,ci),[0+Ft/2,sn.l-Ft/2].forEach(O=>we(Rn,Yt(sn.t,Ft,On,.0025),ve.k.glas,0,O,ci)),we(Rn,Yt(Ft,sn.l-2*Ft-2*Ui,On,.0025),ve.k.glas,le-Ft/2,sn.l/2,ci);let ki=[[Ft+Ui,1.2,3],[1.2,1.8,1],[1.8,2.6,3],[2.6,sn.l-Ft-Ui,3]],Fs=[.135,(On-.135)/2,(On-.135)/2],Xr=[];ki.forEach((O,B)=>{let te=O[0]+(B?Ui/2:0),Se=O[1]-(B<3?Ui/2:0),Ne=Se-te,Qe=(te+Se)/2,Re=sn.sockel+On;(O[2]===1?[On]:Fs).forEach((Ke,$t)=>{let Jt=Ke-Ui,rn=Re-Ke/2;Re-=Ke;let gn=Te(Rn,"r",-le+Ft/2,Qe,rn);if(we(gn,Yt(Ft,Ne,Jt,.0025),ve.k.glas,0,0,0),O[2]===1)we(gn,St(.008,Ne-.08,14),ve.k.stahl,-Ft/2-.034,0,Jt/2-.05),[-1,1].forEach(ii=>we(gn,un(.006,.034,10),ve.k.stahl,-Ft/2-.017,ii*(Ne/2-.09),Jt/2-.05));else{let ii=Jt/2-.034;we(gn,Yt(.004,.15,.024,.0019,2),ve.k.mulde,-Ft/2+.0012,0,ii),we(gn,Yt(.004,.146,.004,.0015,1),ve.k.lippe,-Ft/2+6e-4,0,ii-.0125),we(gn,Yt(.46,Ne-.05,Math.max(.06,Jt-.06),.003,1),ve.k.kasten,Ft/2+.23,0,-.012)}O[2]!==1&&$t===0&&Xr.push({g:gn,x0:-le+Ft/2,nr:Xr.length})})});let dr=(function(){let O=[],B=sn.t+.012,te=sn.l+.012,Se=.008,Ne=(Re,Ke,$t,Jt)=>{let rn=new xa(Re,Ke,Se).toNonIndexed();rn.translate($t,Jt,0),O.push(rn)};Ne(B,.004,0,.006),Ne(B,.004,0,-sn.l-.006),Ne(.004,te,-le-.006,-sn.l/2),Ne(.004,te,le+.006,-sn.l/2);let Qe=new qn(qu(O,!1),new Wr({color:0,transparent:!0,blending:xs,depthWrite:!1,depthTest:!0}));return Qe.renderOrder=46,Qe.visible=!1,Vt.add(Qe),Qe})(),rs=Te(Vt,"r",.06,2.4,sn.h);we(rs,Ye(.027,.035,24),ve.r.stahl,0,0,.0175),we(rs,Ye(.0135,.27,18),ve.r.stahl,0,0,.17);{let O=new uc([F(0,0,.3),F(-.006,0,.355),F(-.05,0,.405),F(-.13,0,.415),F(-.2,0,.385),F(-.225,0,.33)]);we(rs,new Au(O,d?14:28,.0125,d?8:14,!1),ve.r.stahl,0,0,0),we(rs,Ye(.015,.03,16),ve.r.stahl,-.226,0,.318),we(rs,Yt(.012,.07,.012,.004,1),ve.r.stahl,0,-.045,.075)}let $i={x0:.42,x1:.92,u0:-.06,u1:1.95,d:.065},Sa=Te(Vt,"b",0,0,0);we(Sa,An(Yt($i.x1-$i.x0,$i.u1-$i.u0,$i.d,.003),"u"),ve.b.nuss,($i.x0+$i.x1)/2,($i.u0+$i.u1)/2,sn.h+$i.d/2+5e-4);let Nn={x:2.5,u:1.3,l:2.4,b:.98,h:.76,d:.075},qs=Te(Vt,"b",0,0,0);we(qs,An(Yt(Nn.b,Nn.l,Nn.d,.004),"u",.21),ve.b.nuss,Nn.x,Nn.u,Nn.h-Nn.d/2),[-1,1].forEach(O=>we(qs,An(Yt(Nn.b-.2,.075,Nn.h-Nn.d,.004),"z",.5+O*.13),ve.b.nuss,Nn.x,Nn.u+O*(Nn.l/2-.32),(Nn.h-Nn.d)/2));{let B=(Re,Ke,$t,Jt,rn,gn,ii,ei,mi)=>{let Ri=$t.index?$t.toNonIndexed():$t;for(let Ni in Ri.attributes)Ni!=="position"&&Ni!=="normal"&&Ni!=="uv"&&Ri.deleteAttribute(Ni);Ri.applyMatrix4(he.compose(Tn.set(Jt,rn,gn),Dt.setFromEuler(z.set(ii||0,ei||0,mi||0)),R)),Re.push(Ri)},te=[],Se=[];[-1,1].forEach(Re=>{B(te,0,un(.011,.46,10),.01,Re*.215,.011),B(te,0,Ye(.011,.45,10),.235,Re*.215,.235),B(te,0,un(.011,.45,10),.015,Re*.215,.455),B(te,0,Ye(.011,.47,10),-.215,Re*.215,.69,0,-.12,0)}),B(te,0,St(.011,.43,10),-.215,0,.011),B(te,0,St(.011,.43,10),.235,0,.011),B(Se,0,Yt(.44,.43,.05,.015),.01,0,.485),B(Se,0,Yt(.04,.43,.4,.015),-.235,0,.74,0,-.12,0);let Ne=qu(te,!1),Qe=qu(Se,!1);[[-1,-.78],[-1,0],[-1,.78],[1,-.78],[1,0],[1,.78]].forEach(Re=>{let Ke=new vs;Ke.position.set(Nn.x+Re[0]*(Nn.b/2+.13),-(Nn.u+Re[1]),0),Ke.rotation.z=Re[0]<0?0:Ws,qs.add(Ke),ft(Ke,Ne,ve.b.chrom,"b"),ft(Ke,Qe,ve.b.leder,"b")})}let Mi={x:-.05,u:1.05,bx:.78,lu:1.52},Ur=Te(Vt,"r",0,0,0),Vn={x0:-4.6,x1:4.7,u0:-4.2,u1:7.7},Ii=2.62,Ea=[.4,1.6],Ja=O=>r(-4,-.6,O);{let O=new Yi(Vn.x1-Vn.x0+8,20,48,80),B=O.attributes.position,te=new Float32Array(B.count*3),Se=O.attributes.uv;O.translate((Vn.x0+Vn.x1)/2,-1.7,0);for(let Qe=0;Qe<B.count;Qe++){let Re=B.getX(Qe),Ke=B.getY(Qe),$t=-Ke,Jt=Math.hypot((Re-Ea[0])/1.1,($t-Ea[1])*.8),rn=(.16+.84*Math.pow(1-r(1.2,7.5,Jt),1.5))*r(-8.2,-2.2,$t)*(1-r(Vn.x1+.2,Vn.x1+3.5,Re))*(1-r(-Vn.x0+.2,-Vn.x0+3.5,-Re));te[Qe*3]=rn*.8,te[Qe*3+1]=rn*.775,te[Qe*3+2]=rn*.74,Se.setXY(Qe,(Re+.37)/3.2,(Ke+.11)/3.2)}O.setAttribute("color",new Qt(te,3)),ve.r.boden=yn("r",new Ya({map:Mn,vertexColors:!0,roughness:.62,metalness:0}),.1);let Ne=ft(Ur,O,ve.r.boden,"r");Ne.castShadow=Ne.receiveShadow=!1}let wa=(O,B,te,Se,Ne)=>{typeof O!="string"&&(Ne=Se,Se=te,te=B,B=O,O="r");let Qe=U(Math.round(B*Se),Math.round(te*Se),(Ke,$t,Jt)=>Ne(Ke,$t,Jt,Se)),Re=new Wr({map:Qe,transparent:!0,side:Fi});return cn[O].mats.push(Re),[new Yi(B,te),Re]},Ta=(O,B,te,Se,Ne,Qe)=>{O.save(),O.translate(B,te),O.scale(Se,Ne);let Re=O.createRadialGradient(0,0,0,0,0,1);Re.addColorStop(0,"rgba(255,232,198,"+Qe+")"),Re.addColorStop(.5,"rgba(255,232,198,"+(Qe*.42).toFixed(3)+")"),Re.addColorStop(1,"rgba(255,232,198,0)"),O.fillStyle=Re,O.fillRect(-1,-1,2,2),O.restore()},L=(O,B,te,Se,Ne,Qe,Re)=>{let Ke=O.createLinearGradient(B,te,Se,Ne);Ke.addColorStop(0,"rgba(0,0,0,"+Qe+")"),Ke.addColorStop(1,"rgba(0,0,0,"+Re+")"),O.fillStyle=Ke,O.fillRect(0,0,O.canvas.width,O.canvas.height)},ce=Te(Vt,"d",0,0,0),_e=d?64:128,be=Vn.x1-Vn.x0,ne=Vn.u1-Vn.u0;{let[O,B]=wa(be,Ii,_e,(Se,Ne,Qe,Re)=>{Se.fillStyle="#9a9086",Se.fillRect(0,0,Ne,Qe),[1,2.9,4.8,6.7].forEach(Ke=>Ta(Se,Ke*Re,-.1*Re,.95*Re,2.3*Re,.5)),L(Se,0,0,0,Qe,0,.38),L(Se,0,0,.9*Re,0,.42,0),L(Se,Ne,0,Ne-.9*Re,0,.42,0),L(Se,0,Qe,0,Qe-.35*Re,.3,0)});O.rotateX(Ws/2),O.translate((Vn.x0+Vn.x1)/2,-Vn.u1,Ii/2);let te=ft(Ur,O,B,"r");te.castShadow=te.receiveShadow=!1}{let[O,B]=wa(ne,Ii,_e,(Se,Ne,Qe,Re)=>{Se.fillStyle="#8f867c",Se.fillRect(0,0,Ne,Qe),[.9,2.6,4.3,9.6,11].forEach($t=>Ta(Se,Ne-$t*Re,-.1*Re,.9*Re,2.2*Re,.42)),L(Se,0,0,0,Qe,0,.4),L(Se,Ne,0,Ne-.9*Re,0,.42,0),L(Se,0,Qe,0,Qe-.35*Re,.3,0);let Ke=Se.createLinearGradient(0,0,3.6*Re,0);Ke.addColorStop(0,"rgba(0,0,0,1)"),Ke.addColorStop(1,"rgba(0,0,0,0)"),Se.fillStyle=Ke,Se.fillRect(0,0,Ne,Qe)});O.rotateX(Ws/2),O.rotateZ(-Ws/2),O.translate(Vn.x0,-(Vn.u0+Vn.u1)/2,Ii/2);let te=ft(Ur,O,B,"r");te.castShadow=te.receiveShadow=!1}{let[O,B]=wa("d",be,ne,d?32:64,(Se,Ne,Qe,Re)=>{Se.fillStyle="#6f685f",Se.fillRect(0,0,Ne,Qe),Ta(Se,(Mi.x-Vn.x0)*Re,(Mi.u-Vn.u0)*Re,3.2*Re,3.6*Re,.34),Ta(Se,(Nn.x-Vn.x0)*Re,(Nn.u-Vn.u0)*Re,1.8*Re,1.8*Re,.22),L(Se,0,0,1.1*Re,0,.3,0),L(Se,Ne,0,Ne-1.1*Re,0,.3,0),L(Se,0,Qe,0,Qe-1.1*Re,.3,0);let Ke=Se.createLinearGradient(0,0,0,4*Re);Ke.addColorStop(0,"rgba(0,0,0,1)"),Ke.addColorStop(1,"rgba(0,0,0,0)"),Se.fillStyle=Ke,Se.fillRect(0,0,Ne,Qe)});O.rotateX(Ws),O.rotateZ(Ws),O.scale(-1,1,1),O.translate((Vn.x0+Vn.x1)/2,-(Vn.u0+Vn.u1)/2,Ii);let te=ft(ce,O,B,"d");te.material.side=Fi,te.castShadow=te.receiveShadow=!1}[-1.75,.15,2.05,3.95,5.85,Vn.u1-.04].forEach(te=>we(Ur,Yt(.09,.075,Ii,.003,1),ve.r.alu,Vn.x1-.045,te,Ii/2)),[.04,Ii-.04].forEach(te=>we(Ur,Yt(.09,Vn.u1- -1.75,.08,.003,1),ve.r.alu,Vn.x1-.045,(-1.75+Vn.u1)/2,te)),we(Ur,Yt(.012,Vn.u1- -1.75,Ii,.001,1),ve.r.scheibe,Vn.x1-.03,(-1.75+Vn.u1)/2,Ii/2);{let O=Ii-.02;[[-1,0],[1,0]].forEach(B=>we(ce,Yt(.035,Mi.lu,.045,.003,1),ve.d.rahmen,Mi.x+B[0]*(Mi.bx/2-.0175),Mi.u,O)),[-1,0,1].forEach(B=>we(ce,Yt(Mi.bx-.07,.035,.045,.003,1),ve.d.rahmen,Mi.x,Mi.u+B*(Mi.lu/2-.0175),O)),[-1,1].forEach(B=>we(ce,Yt(Mi.bx-.075,Mi.lu/2-.058,.006,.001,1),ve.d.feld,Mi.x,Mi.u+B*(Mi.lu/4-.0045),O+.012)),J.position.set(Mi.x,-Mi.u,Ii-.35)}[[-1.6,-.4],[-1.6,1.1],[-1.6,2.6],[-1.6,4.1],[-1.6,5.6],[1.45,-.7],[1.45,.6],[1.45,1.9],[1.45,3.2],[1.45,4.5],[3.75,-.4],[3.75,1.3],[3.75,3],[3.75,4.7],[-2.4,7.1],[-.5,7.1],[1.4,7.1],[3.3,7.1],[-.05,3.6],[-.05,5.2]].forEach(O=>{we(ce,Ye(.04,.004,20),ve.d.spot,O[0],O[1],Ii-.004),we(ce,new Tu(.046,.006,6,24),ve.d.rahmen,O[0],O[1],Ii-.004)}),we(ce,Ye(.004,Ii-1.62-.3,6),ve.d.kabel,Nn.x,Nn.u,(Ii+1.62+.3)/2),we(ce,Ye(.05,.03,16),ve.d.kupfer,Nn.x,Nn.u,Ii-.015),[[.07,.17,.3],[.12,.235,.21],[.15,.255,.12],[.14,.225,.03],[.1,.17,-.05]].forEach(B=>{let te=new To(B[0],B[1],.12,d?18:30,1,!0).rotateX(Ws/2);we(ce,te,ve.d.kupfer,Nn.x,Nn.u,1.62+B[2])}),we(ce,new Ro(.06,16,10),ve.d.birne,Nn.x,Nn.u,1.62+.08),ve.d.kupfer.side=Fi,Pe.position.set(Nn.x,-Nn.u,1.62-.12),kt(),bn.traverse(O=>{O.isMesh&&(O.material===ve.p.becken||O.material===ve.p.dunkel)&&(O.renderOrder=47)});let Et=ve.p.keramik.clone();Et.clippingPlanes=[],Et.opacity=0,Et.transparent=!0,Bt(Et);let zt=new qn(Yt(Je.x1-Je.x0+.004,Je.u1-Je.u0+.004,sn.platte,.001,1).translate((Je.x0+Je.x1)/2,-(Je.u0+Je.u1)/2,sn.h-sn.platte/2+6e-4),Et);zt.renderOrder=46.5,zt.visible=!1,Vt.add(zt),Vt.traverse(O=>{let B=O;for(;B&&B!==Ur&&B!==ce;)B=B.parent;B&&O.isMesh&&(O.castShadow=!1)});let Mt=[[0,1.6,2.5,4.9,"k"],[($i.x0+$i.x1)/2+.15,.95,.9,2.6,"t"],[Nn.x,Nn.u,2.6,3.9,"ti"]].map(O=>{let B=new qn(new Yi(O[2],O[3]),new Wr({map:qe,transparent:!0,depthWrite:!1,color:0,opacity:0}));return B.position.set(O[0],-O[1],.004),B.renderOrder=41,B.userData.art=O[4],Vt.add(B),B}),an=d?700:2200,Sn=new Float32Array(an*6),nn=new Float32Array(an*2*4);for(let O=0;O<an;O++){let B=(X()-.5)*(sn.t-.03),te=X()*sn.l,Se=.6+X()*1.6,Ne=.06+X()*.3,Qe=X();Sn.set([B,-te,0,B,-te,0],O*6),nn.set([0,Se,Ne,Qe,1,Se,Ne,Qe],O*8)}let Gt=new oi;Gt.setAttribute("position",new Qt(Sn,3)),Gt.setAttribute("aF",new Qt(nn,4));let xt={uMorph:Rt.uMorph,uAn:{value:0},uFarben:{value:Ie},uZ:{value:sn.h}},ot=new ks(Gt,new Un({transparent:!0,blending:xs,depthWrite:!1,depthTest:!0,uniforms:xt,vertexShader:`attribute vec4 aF; uniform float uMorph, uAn, uZ; uniform sampler2D uFarben; varying vec3 vC;
        float h1(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n1(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), f.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), f.x), f.y); }
        void main() { vec2 q = vec2(position.x, -position.y); float feld = q.y + (n1(q * vec2(4.2, 1.9)) - .5) * .62 + (n1(q * 15.0 + 7.3) - .5) * .2;
          float d = uMorph - feld, an = smoothstep(0.0, .04, d) * exp(-d / (.45 + .5 * aF.w)) * uAn;
          float weg = d * aF.y + d * d * .9, kopf = q.y + weg, laenge = aF.z * (.3 + 1.6 * min(d, 1.0)), u = kopf - (1.0 - aF.x) * laenge;
          vec3 p = vec3(position.x, -u, uZ + .006 + .05 * aF.w * smoothstep(0.0, .8, d) * (1.0 - aF.x));
          vC = texture2D(uFarben, vec2(clamp((position.x + ${(sn.t/2).toFixed(3)}) / ${sn.t.toFixed(3)}, .02, .98), .5)).rgb * mix(1.0, .25, 1.0 - aF.x) * an * 2.4 + vec3(.9, .85, .8) * aF.x * an * .9;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(d > 0.0 ? p : vec3(0.0), 1.0); }`,fragmentShader:"varying vec3 vC; void main() { gl_FragColor = vec4(clamp(vC, 0.0, 20.0), 1.0); }"}));ot.renderOrder=47,ot.frustumCulled=!1,ot.visible=!1,Vt.add(ot);let Qn=new oi;Qn.setAttribute("position",new Qt(new Float32Array(18),3));let on=new ks(Qn,new lc({color:16777215,transparent:!0,opacity:0,blending:xs,depthWrite:!1,depthTest:!1}));on.renderOrder=48,on.frustumCulled=!1,Vt.add(on);let Ot=document.querySelector("main.lw"),bi=(O,B,te)=>{let Se=document.createElement(O);return Se.className=B,Se.setAttribute("aria-hidden","true"),Se.innerHTML=te,Ot&&Ot.appendChild(Se),Se},jn=bi("p","kr-schild","<i></i>"+(y.schild||"F\xFCr "+(u.name||"euch")+" inszeniert")),ir=bi("p","kr-hinweis","<i></i>"+(y.hinweis||"Scrollen: Die K\xFCche entsteht")),ys=bi("p","kr-mass","<b>0,00 m</b><span>"+(y.mass||"Breite der Insel")+"</span>"),Oi=ys.querySelector("b"),Rr="",fi=a(),Ji=a(),Cr=a(),Ai=a(),Qi=new Di,pr=new Di,ji=new vi,Us=1.78,Ns={zu:"aus",wirbel:-1},Ms=-1,Xs=-1,Yu=-1;["r","b"].forEach(O=>cn[O].mats.forEach(B=>{B.userData.env0=B.envMapIntensity,B.userData.gemalt=!!(B.isMeshBasicMaterial&&B.map)}));let yl=a(),wc=a(),bs=a(),Qa=a(),xm=a();function Fo(O,B){let te=cn[O];if(B===te.wert)return;te.wert=B,te.mats.forEach(Ne=>{Ne.opacity=B});let Se=B>.001&&B<.999;te.vor.forEach(Ne=>{Ne.visible=Se}),te.koerper.forEach(Ne=>{Ne.visible=B>.001})}let ss=O=>O*O*(3-2*O);return{groesse(O){Us=O},bild(O){let B=O.t,te=B*vm,Se=te>.45&&B<.9995;Vt.visible=Se;let Ne=ss(I(xi.an,te)),Qe=Ne*(1-ss(I(xi.raus,te))),Re=1-I(xi.fort,te),Ke=1;if(O.ton&&O.ton.ereignis){let rr=te<=.13||te>xi.dunkel[1]?"aus":te<5.4?"ruhe":te<6.3?"wirbel":te<6.48?"stopp":"finale",wi=Math.round(s((te-5.4)/.9,0,1)*16)/16;wi!==Ns.wirbel&&(Ns.wirbel=wi,O.ton.ereignis("station-wirbel",wi)),rr!==Ns.zu&&(Ns.zu=rr,O.ton.ereignis("station",rr))}if(jn.style.opacity=(r(2,2.4,te)*(1-r(9.3,9.6,te))).toFixed(3),!Se){ys.style.opacity=0,ir.style.opacity=0;return}let $t=O.front-A,Jt=I(xi.morph,te),rn=Jt>=1?1:0;We.constant=1e6,yt.constant=1e6;let gn=te<xi.stein[1]+.4;Rt.uMorphAn.value=gn||Jt>0?1:0,Rt.uMorphDir.value=gn?-1:1,Rt.uMorph.value=gn?$t-.75+1.5*r(xi.stein[1]-.1,xi.stein[1]+.38,te):H(-.6,sn.l+.75,Jt),xt.uAn.value=Jt>0?1-r(.85,1,Jt):0,ot.visible=Jt>0&&Jt<1,Fo("p",1-rn),Ge.uVorn.value=$t,Ge.uAn.value=1-r(2.7,3.3,te),Ge.uHinten.value=-9,Ge.uAn2.value=0,Ge.uAn3.value=0,gt.visible=!1;let ii=I(xi.raum,te)*Re;Fo("r",ii);let ei=1-.985*I(xi.dunkel,te);ei!==Yu&&(Yu=ei,["r","b","d"].forEach(rr=>cn[rr].mats.forEach(wi=>{wi.userData.gemalt?wi.color.setScalar(ei):wi.userData.env0!=null&&wi.envMap&&(wi.envMapIntensity=wi.userData.env0*ei)}))),Tt.material.opacity=.8*(1-rn);let mi=r(9.95,10.2,te)*(1-rn);zt.visible=mi>.001,Et.opacity=mi;let Ri=I(xi.hub,te),Ni=O.dt>.25||Ms<0?1:1-Math.exp(-O.dt*6);Ms=Ms<0?Ri:Ms+(Ri-Ms)*Ni;let Hi=(sn.h-sn.platte)*(1-Ms)-.004*Ms;V.constant=-(f+Hi),Rn.visible=ii>.001&&Ms>.002&&te<xi.fort[0];let Pr=r(0,.06,Ms)*(1-r(.93,.995,Ms))*ii;dr.visible=Pr>.001,dr.position.z=Hi,dr.material.color.setRGB(2.4*Pr,2.1*Pr,1.6*Pr);let Aa=ss(I(xi.hahn,te));rs.scale.z=Math.max(.001,Aa),rs.visible=Aa>.002&&ii>.001&&te<xi.fort[0],Xr.forEach(rr=>{let wi=(te-xi.zug[0])/(xi.zug[1]-xi.zug[0])*1.75-rr.nr*.25,zo=ss(s(wi/.38,0,1))*(1-ss(s((wi-.62)/.38,0,1)));rr.g.position.x=rr.x0-.3*zo});let as=I(xi.raum,te)*(1-I(xi.dunkel,te)),Ml=(d?1.25:1.7)*as;ve.d.feld.color.setRGB(Ml,Ml*.93,Ml*.8),ve.d.spot.color.setRGB(2*as,1.75*as,1.35*as),J.intensity=14*as*r(2.45,2.15,t.position.z-f),Ee.intensity=2.3*(.25+.75*as)*(.35+.65*ei),pe.intensity=.7*ei,Ae.intensity=.75*as+.12*Ke,ve.d.birne.color.setRGB(3*as,2.2*as,1.3*as);let bl=I(xi.theke,te),Ra=O.dt>.25||Xs<0?1:1-Math.exp(-O.dt*6);Xs=Xs<0?bl:Xs+(bl-Xs)*Ra;let Sl=ss(Xs),Ca=I(xi.tisch,te);Sa.position.x=(1-Sl)*1.5,Sa.visible=Xs>.002&&te<xi.fort[0],qs.visible=Ca>.002&&te<xi.fort[0],qs.position.z=-(1-ss(Ca))*0,Fo("b",Math.min(r(0,.35,Xs),1)*Re),Pe.intensity=4*as,Mt.forEach(rr=>{let wi=rr.userData.art;rr.material.opacity=(wi==="k"?ss(Ms)*.62:wi==="t"?Sl*.32:ss(Ca)*.5)*ii,wi==="t"&&(rr.position.x=($i.x0+$i.x1)/2+.15+(1-Sl)*1.5)}),Ee.target.position.set(o,-A-1.6,f+.6),Ee.position.copy(Ee.target.position).addScaledVector(Ce,14),ut&&(Ee.shadow.needsUpdate=!0);let ja=s($t*sn.l/gm,0,sn.l),Uo=Qn.attributes.position.array,Ss=-le-.012,sa=sn.h+.004;Uo.set([Ss,0,sa,Ss,-ja,sa,Ss-.1,0,sa,Ss+.1,0,sa,Ss-.1,-ja,sa,Ss+.1,-ja,sa]),Qn.attributes.position.needsUpdate=!0;let El=r(xi.stein[0]+.1,xi.stein[0]+.3,te)*(1-r(3.3,3.6,te));on.material.opacity=El*.8;let No=(ja/sn.l*(y.breite||3.2)).toFixed(2).replace(".",",")+" m";No!==Rr&&(Rr=No,Oi.textContent=No),ys.style.opacity=El.toFixed(3),ir.style.opacity=(r(3.3,3.6,te)*(1-r(5,5.4,te))).toFixed(3);let Bo=Us<1,Zr=K[0](te)*Do,Tc=K[1](te)*Do,aa=1-r(1.5,2.7,te)+r(11.85,12.4,te),Es=K[2](te)*(Bo?1.08:1),ws=-Math.sin(Tc),Ac=Math.cos(Tc);Ji.set(o+K[3](te),-A-H(K[4](te),$t+.16,s(aa,0,1)),f+K[5](te)-(Bo?.14*r(80*Do,55*Do,Zr):0)),fi.set(Ji.x+Es*ws*Math.cos(Zr)+O.zx*.22*(1-r(80*Do,95*Do,Zr)),Ji.y-Es*Ac*Math.cos(Zr),Ji.z+Es*Math.sin(Zr)-O.zy*.1*(1-r(80*Do,95*Do,Zr))),Cr.set(-ws*Math.sin(Zr),Ac*Math.sin(Zr),Math.cos(Zr)),S&&(fi.set(o+S[0],-A-S[1],f+S[2]),Ji.set(o+S[3],-A-S[4],f+S[5]),Cr.set(0,0,1));let kd=r(2.45,2.15,fi.z-f)*Re;if(Fo("d",I(xi.raum,te)*kd),Qe>0&&(ji.lookAt(fi,Ji,Cr),pr.setFromRotationMatrix(ji),Ai.copy(t.position),Qi.copy(t.quaternion),t.position.copy(Ai).lerp(fi,Qe),t.quaternion.copy(Qi).slerp(pr,Qe),x&&x.has("kdebug"))){let rr=F(0,0,-1).applyQuaternion(t.quaternion),wi=F(0,1,0).applyQuaternion(t.quaternion),zo=t.position;window.__kern={h:+te.toFixed(3),p:[zo.x-o,-zo.y-A,zo.z-f].map(oa=>+oa.toFixed(3)),f:[rr.x,-rr.y,rr.z].map(oa=>+oa.toFixed(3)),u:[wi.x,-wi.y,wi.z].map(oa=>+oa.toFixed(3)),an:+Qe.toFixed(3)}}}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),r=e.getAttribute("data-lw-konzept")||"",s=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(s);function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let c=null;try{c=document.createElement("canvas").getContext("webgl2")}catch{}if(!c){o("kein-webgl2");return}i.classList.add("lw-3d");let d="";try{let l=c.getExtension("WEBGL_debug_renderer_info");l&&(d=String(c.getParameter(l.UNMASKED_RENDERER_WEBGL)||""));let M=c.getExtension("WEBGL_lose_context");M&&M.loseContext()}catch{}c=null,n.has("grafik")&&(d=n.get("grafik"));let u=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),v=!n.has("alt"),x=(n.get("aus")||"").split(","),y=Y,S=(l,M,w)=>new y(l,M,w),A=Math.PI*2,_=(l,M,w)=>Math.min(w,Math.max(M,l)),f=(l,M,w)=>{let p=_((w-l)/(M-l),0,1);return p*p*(3-2*p)},H=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),F=()=>{let l=0;for(let M=0;M<4;M++)l+=H();return(l-2)*.87},I=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new pn().setRGB(l[0],l[1],l[2],Bi));function ie(l,M){l=_(l,0,1)*6;let w=Math.min(5,Math.floor(l));return(M||new pn).copy(I[w]).lerp(I[w+1],l-w)}Object.keys(Ar.spektrum||{}).forEach(function(l){let M=Ar.spektrum[l],w=new pn().setStyle(M[0],Bi),p={};w.getRGB(p,Bi);let P=Math.max(p.r,p.g,p.b,.001);w.setRGB(p.r/P,p.g/P,p.b/P,Bi),I[+l]&&I[+l].lerp(w,_(+M[1],0,1))});let K=new pn(1,.97,.92),Q=l=>1.47+.15*l,X=1.05,U={x:0,z:.34};function D(l){let M=[];for(let w=0;w<3;w++){let p=l+w*A/3;M.push([U.x+X*Math.cos(p),U.z+X*Math.sin(p)])}return M}function j(l,M,w,p,P,q){let Z=-(l*w+M*p),ue=P/q,ee=1-ue*ue*(1-Z*Z);if(ee<0)return null;let xe=ue*Z-Math.sqrt(ee);return[ue*l+xe*w,ue*M+xe*p]}function Ee(l,M){let w=D(l),p=-50,P=0,q=1,Z=0,ue=!1,ee=[];for(let xe=0;xe<6;xe++){let fe=null;for(let ge=0;ge<3;ge++){let Oe=w[ge],He=w[(ge+1)%3],je=He[0]-Oe[0],$e=He[1]-Oe[1],de=q*$e-Z*je;if(Math.abs(de)<1e-9)continue;let lt=((Oe[0]-p)*$e-(Oe[1]-P)*je)/de,vn=((Oe[0]-p)*Z-(Oe[1]-P)*q)/de;if(lt>1e-6&&vn>=0&&vn<=1&&(!fe||lt<fe.t)){let Ct=$e,nt=-je,dt=Math.hypot(Ct,nt);Ct/=dt,nt/=dt;let Nt=(Oe[0]+He[0])/2-U.x,bt=(Oe[1]+He[1])/2-U.z;Ct*Nt+nt*bt<0&&(Ct=-Ct,nt=-nt),fe={t:lt,nx:Ct,nz:nt,s:vn,k:ge}}}if(!fe)return null;if(p+=q*fe.t,P+=Z*fe.t,ee.push([p,P,fe.s,fe.k]),ue){let ge=j(q,Z,-fe.nx,-fe.nz,M,1);if(ge)return{ein:ee[0],aus:[p,P],d:ge};let Oe=q*fe.nx+Z*fe.nz;q-=2*Oe*fe.nx,Z-=2*Oe*fe.nz}else{let ge=j(q,Z,fe.nx,fe.nz,1,M);if(!ge)return null;q=ge[0],Z=ge[1],ue=!0}}return null}let pe=0,Ae=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let M=Ee(l,Q(.5));if(!M)continue;let w=Math.atan2(M.d[1],M.d[0]);w>.2&&w<Ae&&M.ein[2]>.3&&M.ein[2]<.7&&(Ae=w,pe=l)}let J={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:Ar.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},Pe=l=>_((l-J.geburt[0])/(J.geburt[1]-J.geburt[0]),0,1),it=J.bruch,Ce=J.ideen[1]+8e-4,ut={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(Ar.worte){let l=Ar.worte;l.funke&&(ut.funke=l.funke),l.fest&&l.fest.length&&(ut.fest=l.fest),l.linie&&l.linie.length===8&&(ut.linie=l.linie),l.versteckt&&l.versteckt.length&&(ut.versteckt=l.versteckt.concat(ut.versteckt.slice(0,l.allgemeineDazu||0)))}let yt=Ar.konzept&&Ar.konzept.length===7?Ar.konzept:null,We=7,cn=u?.4:.25,yn=zd&&zd.baue?zd:null,me=.875,tt=yn?yn.weg*100/1400:0,Pt=1+tt,pt=l=>l>me?l+tt:l,Zt=l=>l<=me?l:l<=me+tt?me:l-tt,Fn=l=>tt?_((l-me)/tt,0,1):0,Mn=l=>/^s3:/.test(l)?me+parseFloat(l.slice(3))*tt:pt(+l),mn=-22,qe=[28,45],ve=60,V=yn?yn.laenge:0,Rt=ve+V,ht=-18.5,Bt=-4.6,mt=-8.6,Tn=3.6,Dt=1.1,z=l=>Tn*(1-.93*f(mt,Bt,l)),R=mn+.8,he=ht-.75,Te=he+.3,we=2.6,Le=8,qt=1.26,ft=u?1.4:1.9,kt=.55,Yt=Te+we+2.45,Ye=l=>Yt+l*qt,St=8.6,un=1,In=.35,Ht=1.5,An=9.4,Vt=1,bn=An+(We-1)*Vt,le=l=>St+(l-3)*un,Je=l=>Ht*(l-3)*(l-3)/9,Ie=l=>2*Ht*(l-3)/(9*un),Ge=l=>An+l*Vt,gt=Math.ceil(Rt/cn)+1,Tt=Math.ceil((bn+2)/cn)+1,Rn=l=>l/(We-1),On=[];for(let l=0;l<We;l++)On.push(Ee(pe,Q(Rn(l))));let ci=On[0].ein[0],Ft=[{s:qe[0],b:5.2,h:3.25,u:.05,leit:0,leitText:Ar.leit&&Ar.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:Ar.werkNamen&&Ar.werkNamen[0]||"Engelshove Bau",url:"https://www.engelshove.de/"},{s:qe[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:Ar.leit&&Ar.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Ft.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=ie(l.u)});let Ui=Ft[1].unten_s+5,ki=Ft.slice(),Fs=yn?{s:Ui+(yn.zone[0]+yn.zone[1])/2,b:yn.breite,h:yn.zone[1]-yn.zone[0],oben_s:Ui+yn.zone[0],unten_s:Ui+yn.zone[1],leit:yn.leit,leitText:Ar.station&&Ar.station.leitText||""}:null;Fs&&ki.push(Fs);let Xr=new Float32Array(We),dr=u?bn+1.05:bn+(yt?2.3:.15);function rs(l,M,w){let p=ki[l];return M!==p.leit?0:l===ki.length-1?1-f(p.unten_s+.6,p.unten_s+3,w):1}let $i=S(),Sa=S(),Nn=[0,0,0,0];function qs(l,M,w){let p=M.d[1]/M.d[0],P=M.aus[1],q=M.aus[0],Z=le(l),ue=Ge(l),ee=2*(q+(Z-P)/p)-ue,xe=Math.max(ue-ee,.5),fe=_((w-ee)/xe,0,1);return w<=ee?(Nn[0]=P+p*(w-q),Nn[1]=p):w>=ue?(Nn[0]=Z,Nn[1]=0):(Nn[0]=P+p*(ee-q)+p*(w-ee-xe*fe*fe*fe*(1-.5*fe)),Nn[1]=p*(1-fe*fe*(3-2*fe))),Nn[2]=fe,Nn[3]=Je(l)*f(ee,ue+1.5,w),Nn}function Mi(l,M,w,p,P){let q=w[l],Z=f(1.5,6,M),ue=(q.aus[0]+q.d[0]*M)*(1-Z)+M*Z,ee=qs(l,q,ue),xe=ee[0],fe=ee[1],ge=ee[2],Oe=ee[3],He=l===3?0:Oe/Je(l);p.set(xe,-ue,Oe),P.set(1,fe,Ie(l)*He+.42*Math.sin(Math.PI*ge)).normalize();let je=l<We-1?l+1:l-1;ee=qs(je,w[je],ue);let $e=Math.max(.012,Math.hypot(ee[0]-xe,ee[3]-Oe)/Math.sqrt(1+fe*fe)*.52),de=Math.min($e,In)*(1+(l===Ft[0].leit?.78:.55)*Xr[l]*f(An-1.2,An-.2,M)),lt=1-f(.8,1.15,$e/In);for(let nt=0;nt<ki.length;nt++){let dt=ki[nt],Nt=nt===ki.length-1;if(M<dt.oben_s-7||!Nt&&M>dt.unten_s+6.4)continue;let bt=f(dt.oben_s-7,dt.oben_s-.8,M)*(Nt?1:1-f(dt.unten_s+.8,dt.unten_s+6.4,M)),ye=0,xn=0;for(let Gn=0;Gn<We;Gn++){let Ze=1+1.4*rs(nt,Gn,M);ye+=Ze,Gn<l&&(xn+=Ze)}let At=1+1.4*rs(nt,l,M);$i.set(St+((xn+At/2)/ye-.5)*dt.b,-M,-.06),p.lerp($i,bt),Sa.set(1,0,0),P.lerp(Sa,bt).normalize(),de+=(At/ye*dt.b/2*1.02-de)*bt,lt=Math.max(lt,bt)}let vn=ki[ki.length-1].unten_s+.8,Ct=_((M-vn)/(Rt-.15-vn),0,1);return Ct>0&&(p.x+=(St-p.x)*Ct,p.z*=1-Ct,de=Math.max(.012,de*(1-Ct)*(1+1.8*Ct))),[de,lt]}let Ur=new Float32Array(gt*We*4),Vn=new Float32Array(gt*We*4),Ii=S(),Ea=S(),Ja=On;function wa(l,M){Ja=l;for(let w=0;w<We;w++)for(let p=0;p<M;p++){let P=Mi(w,p*cn,l,Ii,Ea),q=(w*gt+p)*4;Ur[q]=Ii.x,Ur[q+1]=Ii.y,Ur[q+2]=Ii.z,Ur[q+3]=P[0],Vn[q]=Ea.x,Vn[q+1]=Ea.y,Vn[q+2]=Ea.z,Vn[q+3]=P[1]}}wa(On,gt);function Ta(l){let M=new ac(l,gt,We,_s,Hs);return M.minFilter=M.magFilter=Gr,M.needsUpdate=!0,M}let L=Ta(Ur),ce=Ta(Vn),_e=!1;function be(l,M){let[w,p]=Ft,P=Fs,q=1-Math.exp(-M*7),Z=[f(dr,dr+.6,l)*(1-f(w.unten_s+2,w.unten_s+4,l)),f(w.unten_s+5.15,w.unten_s+5.75,l)*(1-f(p.unten_s+2,p.unten_s+4,l))];P&&Z.push(f(p.unten_s+5.15,p.unten_s+5.75,l)*(1-f(P.unten_s+2,P.unten_s+4,l)));let ue=!1,ee=new Float32Array(We);ki.forEach((xe,fe)=>{ee[xe.leit]=Math.max(ee[xe.leit],Z[fe])}),ki.map(xe=>xe.leit).filter((xe,fe,ge)=>ge.indexOf(xe)===fe).forEach(xe=>{let fe=Xr[xe]+(ee[xe]-Xr[xe])*q;Math.abs(ee[xe]-fe)<.002&&(fe=ee[xe]),fe!==Xr[xe]&&(Xr[xe]=fe,ue=!0)}),ot.uLeitA.value=Xr[w.leit],ot.uLeitB.value=Xr[p.leit],ot.uLeitC.value=P&&P.leit!==w.leit&&P.leit!==p.leit?Xr[P.leit]:0,(ue||!_e)&&(_e=!0,wa(Ja,gt),L.needsUpdate=!0,ce.needsUpdate=!0)}let ne=new Cd({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),rt=window.devicePixelRatio||1,Et=Math.min(rt,u?1.5:2),zt=Math.min(rt,u?1:1.25),Mt=v?(function(){let l=(p,P,q)=>({pr:Math.min(rt,p),schein:1,menge:P,ms:q});if(u){let p=[1.5,1.25,1].filter(P=>P<=rt+.01);return p.length||p.push(rt),p.map(P=>l(P,1,0)).concat([l(.85,.55,0),l(.7,.4,0)])}let M=Math.min(rt,2),w=[M];return[1.5,1.25,1].forEach(p=>{p<w[w.length-1]-.01&&w.push(p)}),w.map(p=>l(p,1,4)).concat([l(1,1,0),l(.8,.8,0),l(.65,.55,0),l(.5,.4,0)])})():(function(){let l=[Et];[1.5,1.25,1].forEach(p=>{p<l[l.length-1]-.01&&p>=zt-.01&&l.push(p)});let M=l.map(p=>({pr:p,schein:1,menge:1})),w=l[l.length-1];return M.push({pr:w,schein:.62,menge:1},{pr:w,schein:.62,menge:.55}),M})(),an=1,Sn=!v||u?0:/swiftshader|basic render|llvmpipe|softpipe/i.test(d)?Mt.length-1:/intel(?!.*arc)|radeon(\(tm\)|™)? (vega \d+ )?graphics|mali|adreno|videocore/i.test(d)?Mt.findIndex(l=>!l.ms):0,nn=u||v&&!Mt[Sn].ms?.5:.75;v&&!u&&i.toggleAttribute("data-lw-spar",!Mt[Sn].ms),ne.setPixelRatio(Mt[Sn].pr),ne.setClearColor(0,1);let Gt=new Eo,xt=new Fr(45,1,.05,300),ot={uFront:{value:mn},uZeit:{value:0},uMaus:{value:new st(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:I},tC:{value:L},tB:{value:ce},uWelle0:{value:new ni(0,0,0,-99)},uWelle1:{value:new ni(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new ni(0,22,0,0)},uStrahlL:{value:new ni(0,0,0,0)},uRingL:{value:new ni(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},Qn=(l,M)=>{let w={};return l.forEach(p=>{w[p]=ot[p]}),Object.assign(w,M||{})},on={blending:xs,depthWrite:!1,depthTest:!1,transparent:!0},Ot=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,bi=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,jn=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,ir=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,ys=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${gt}.0; const float NB = ${We}.0; const float DS = ${cn.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Ft[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Ft[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${Fs?Fs.leit:99}.0))) * uLeitC) * smoothstep(${(An-1.2).toFixed(2)}, ${(An-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(An-1.2).toFixed(2)}, ${(An-.2).toFixed(2)}, s); }`;(function(){let l=We*gt*2,M=new Float32Array(l),w=new Float32Array(l),p=new Float32Array(l),P=[];for(let Ct=0,nt=0;Ct<We;Ct++)for(let dt=0;dt<gt;dt++)for(let Nt=0;Nt<2;Nt++,nt++)M[nt]=dt*cn,w[nt]=Nt?1:-1,p[nt]=Ct;for(let Ct=0;Ct<We;Ct++)for(let nt=0;nt<gt-1;nt++){let dt=(Ct*gt+nt)*2;P.push(dt,dt+1,dt+2,dt+1,dt+3,dt+2)}let q=new oi;q.setAttribute("position",new Qt(new Float32Array(l*3),3)),q.setAttribute("aS",new Qt(M,1)),q.setAttribute("aU",new Qt(w,1)),q.setAttribute("aI",new Qt(p,1)),q.setIndex(P);let Z=new qn(q,new Un(Object.assign({side:Fi,uniforms:Qn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:Ot+bi+ys+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Ot+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},on)));Z.frustumCulled=!1,Z.renderOrder=3,Gt.add(Z),ot.bandHell=Z.material.uniforms.uHell;let ue=u?900:2600,ee=ue*2,xe=new Float32Array(ee),fe=new Float32Array(ee),ge=new Float32Array(ee),Oe=new Float32Array(ee),He=new Float32Array(ee),je=new Float32Array(ee);for(let Ct=0;Ct<ue;Ct++){let nt=Math.floor(H()*We),dt=H()*Rt,Nt=(H()*2-1)*.95,bt=1.6+H()*3.4,ye=H()*100;for(let xn=0;xn<2;xn++){let At=Ct*2+xn;xe[At]=nt,fe[At]=dt,ge[At]=Nt,Oe[At]=bt,He[At]=ye,je[At]=xn}}let $e=new oi;$e.setAttribute("position",new Qt(new Float32Array(ee*3),3)),[["aI",xe],["aS0",fe],["aU",ge],["aV",Oe],["aK",He],["aEnde",je]].forEach(Ct=>$e.setAttribute(Ct[0],new Qt(Ct[1],1)));let de=Ct=>new Un(Object.assign({uniforms:Qn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Ot+bi+ys+jn+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Rt.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Ct?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ct?ir+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},on)),lt=new ks($e,de(!1)),vn=new wo($e,de(!0));lt.frustumCulled=vn.frustumCulled=!1,lt.renderOrder=vn.renderOrder=4,Gt.add(lt,vn),ot.flussGroesse=vn.material.uniforms.uGroesse})();let Oi=(function(){let l=u?240:420,M=l*2,w=new Float32Array(M),p=new Float32Array(M),P=[],q=Te-.3,Z=ci+.02;for(let fe=0;fe<l;fe++)for(let ge=0;ge<2;ge++)w[fe*2+ge]=q+(Z-q)*fe/(l-1),p[fe*2+ge]=ge?1:-1;for(let fe=0;fe<l-1;fe++){let ge=fe*2;P.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let ue=new oi;ue.setAttribute("position",new Qt(new Float32Array(M*3),3)),ue.setAttribute("aS",new Qt(w,1)),ue.setAttribute("aSeite",new Qt(p,1)),ue.setIndex(P);let ee=[];for(let fe=0;fe<Le;fe++)ee.push(new ni(99,0,99,0));let xe=new qn(ue,new Un(Object.assign({side:Fi,uniforms:Qn(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:ee}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Ot+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Le}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Le}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(Te-.06).toFixed(3)}, ${(Te+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},on)));return xe.frustumCulled=!1,xe.renderOrder=6,xe.visible=!1,Gt.add(xe),xe})(),Rr=.46,fi=S(1,0,0),Ji=S(0,Math.sin(Rr),-Math.cos(Rr)),Cr=S(0,Math.cos(Rr),Math.sin(Rr)),Ai=u?.7:1.02,Qi=.085,pr=new qn(new Yi(2*Ai+1.8,2*Ai+1.8),new Un(Object.assign({side:Fi,uniforms:{uZeit:ot.uZeit,uR:{value:Ai},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Ai+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ot+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},on)));pr.rotation.x=-Math.PI/2+Rr,pr.renderOrder=5,pr.frustumCulled=!1,pr.visible=!1,Gt.add(pr);let ji=new qn(new Yi(1,1),new Un(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},on)));ji.renderOrder=11,ji.frustumCulled=!1,ji.visible=!1,Gt.add(ji);let Us=new qn(new Yi(16,16),new Un(Object.assign({side:Fi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},on)));Us.rotation.x=-Math.PI/2+Rr,Us.renderOrder=8,Us.frustumCulled=!1,Us.visible=!1,Gt.add(Us);let Ns=ut.linie.map((l,M)=>({text:l,j:M,seite:M%2?-1:1,p:[S(),S(),S(),S()],z:new ni,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Ms=(function(){let l=u?56:90,M=Le*l*2,w=new Float32Array(M),p=new Float32Array(M),P=new Float32Array(M),q=[];for(let xe=0,fe=0;xe<Le;xe++)for(let ge=0;ge<l;ge++)for(let Oe=0;Oe<2;Oe++,fe++)w[fe]=xe,p[fe]=ge/(l-1),P[fe]=Oe?1:-1;for(let xe=0;xe<Le;xe++)for(let fe=0;fe<l-1;fe++){let ge=(xe*l+fe)*2;q.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let Z=new oi;Z.setAttribute("position",new Qt(new Float32Array(M*3),3)),Z.setAttribute("aJ",new Qt(w,1)),Z.setAttribute("aT",new Qt(p,1)),Z.setAttribute("aSeite",new Qt(P,1)),Z.setIndex(q);let ue=xe=>Ns.map(fe=>fe.p[xe]),ee=new qn(Z,new Un(Object.assign({side:Fi,uniforms:Qn(["uFront","uZeit"],{uP0:{value:ue(0)},uP1:{value:ue(1)},uP2:{value:ue(2)},uP3:{value:ue(3)},uZ:{value:Ns.map(xe=>xe.z)},uBreite:{value:u?.034:.03}}),vertexShader:`uniform vec3 uP0[${Le}]; uniform vec3 uP1[${Le}]; uniform vec3 uP2[${Le}]; uniform vec3 uP3[${Le}]; uniform vec4 uZ[${Le}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Ot+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},on)));return ee.frustumCulled=!1,ee.renderOrder=6,ee.visible=!1,Gt.add(ee),ee})();function Xs(l,M,w){let p=1-M,[P,q,Z,ue]=l.p;return w.set(p*p*p*P.x+3*p*p*M*q.x+3*p*M*M*Z.x+M*M*M*ue.x,p*p*p*P.y+3*p*p*M*q.y+3*p*M*M*Z.y+M*M*M*ue.y,p*p*p*P.z+3*p*p*M*q.z+3*p*M*M*Z.z+M*M*M*ue.z)}function Yu(l){Ns.forEach(function(M,w){let p=Ye(w),P=(l?.98:1.5)+(l?.1:.2)*(w*7%3)/2,q=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][w]*(l?.45:1),Z=(l?1.75:2.05)+.14*(w*5%3),[ue,ee,xe,fe]=M.p;if(fe.set(0,-(p-kt),0),ue.set(M.seite*P,fe.y+Z,q),ee.set(ue.x*.42,ue.y-.22,ue.z*.42),xe.copy(fe),xe.y+=.95,a){let ge=new Y,Oe=0,He=1;for(let de=0;de<22;de++){let lt=(Oe+He)/2;Xs(M,lt,ge),Math.hypot(ge.x,ge.z)>.09?Oe=lt:He=lt}Xs(M,He,ge),M.pT=(M.pT||new Y).copy(ge);let je=0,$e=1;for(let de=0;de<22;de++){let lt=(je+$e)/2;lt*lt*(3-2*lt)*.55+lt*.45<He?je=lt:$e=lt}M.vor=(1-$e)*ft}})}let yl=ii();yl.visible=!1;let wc=u?8:16,bs=14,Qa=(function(){let l=wc*(bs+1)*2,M=new Float32Array(l*3),w=new Float32Array(l*3),p=new Float32Array(l),P=new Float32Array(l),q=new Float32Array(l),Z=new Float32Array(l),ue=[];for(let ge=0;ge<wc;ge++)for(let Oe=0;Oe<=bs;Oe++)for(let He=0;He<2;He++){let je=(ge*(bs+1)+Oe)*2+He;p[je]=He?1:-1,P[je]=Oe/bs}for(let ge=0;ge<wc;ge++)for(let Oe=0;Oe<bs;Oe++){let He=(ge*(bs+1)+Oe)*2;ue.push(He,He+1,He+2,He+1,He+3,He+2)}let ee=new oi;ee.setAttribute("position",new Qt(M,3).setUsage(Vs)),ee.setAttribute("aTan",new Qt(w,3).setUsage(Vs)),ee.setAttribute("aSeite",new Qt(p,1)),ee.setAttribute("aK",new Qt(P,1)),ee.setAttribute("aA",new Qt(q,1).setUsage(Vs)),ee.setAttribute("aB",new Qt(Z,1).setUsage(Vs)),ee.setIndex(ue);let xe=new qn(ee,new Un(Object.assign({side:Fi,uniforms:Qn(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},on)));xe.frustumCulled=!1,xe.renderOrder=7,xe.visible=!1,Gt.add(xe);let fe=[];for(let ge=wc-1;ge>=0;ge--)fe.push(ge);return{m:xe,g:ee,pos:M,tan:w,aa:q,bb:Z,frei:fe}})();function xm(){return Qa.frei.length?Qa.frei.pop():-1}function Fo(l){l.schweif>=0&&(Qa.frei.push(l.schweif),l.schweif=-1)}let ss=[-1,-.9,1.5,1.6],O=u?88:156,B=[],te=new oi,Se=new Float32Array(O*6),Ne=new Float32Array(O*2),Qe=new Float32Array(O*2),Re=new Float32Array(O*2),Ke=new Float32Array(O*2);(function(){let l=ut.ideen,M=u?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],w=[.24,.36,.48,.9],p=0,P=0;for(let Z=0;Z<O;Z++){let ue=(Z+H()*.8)/O,ee=!1,xe=ue<.55?.26+.58*ue/.55:.84+.145*(ue-.55)/.45,fe,ge,Oe;if(ee)fe=M[Z][0],ge=M[Z][1],Oe=M[Z][2];else{let xn=H()*A,At=(.55+.45*H())*(.85+.75*xe);fe=Math.cos(xn)*At*(u?1:1.3),ge=Math.sin(xn)*At*(u?1.5:1),ge<.12&&(ge=.12+(.12-ge)*.7),Oe=F()*1}let He=xe-.25*H()*H(),je=H()*A,$e=Math.acos(H()*2-1),de=(u?1.3:1.75)+Math.pow(H(),.8)*(u?1.25:2.15),lt=S(Math.sin($e)*Math.cos(je)*de*(u?.85:1.25),Math.cos($e)*de,Math.sin($e)*Math.sin(je)*de);lt.y<0?lt.y*=.4:u&&(lt.y*=1.4);let vn="",Ct=xe>.84?.1+.04*H():.14+.04*H(),nt=H()*100,dt=H(),Nt=Math.pow(H(),2.6),bt=.62+.45*dt+1*Nt,ye=.42+1.9*Nt;B.push({g:xe,auf:Math.max(0,xe-He),reise:Ct,ab:S(fe,ge,Oe),heim:S(),weit:lt,k:nt,gr:bt,hell:ye,text:vn,versteckt:!ee,sicht:0,ort:S(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Re[Z*2+1]=1}B.forEach(function(Z){let ue=Z.k*.6180339%1;Z.geb=_(Math.min(.74*ue,.06+1.5*(Z.g-Z.reise)-.1),0,.74)}),te.setAttribute("position",new Qt(Se,3).setUsage(Vs)),te.setAttribute("aA",new Qt(Ne,1).setUsage(Vs)),te.setAttribute("aG",new Qt(Qe,1)),te.setAttribute("aEnde",new Qt(Re,1)),te.setAttribute("aS",new Qt(Ke,1).setUsage(Vs));for(let Z=0;Z<O;Z++)Qe[Z*2]=Qe[Z*2+1]=B[Z].gr;let q=new Float32Array(O*2);for(let Z=0;Z<O;Z++)q[Z*2]=q[Z*2+1]=B[Z].k;te.setAttribute("aK",new Qt(q,1))})();let $t=(function(){let l=p=>new Un(Object.assign({uniforms:Qn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Ot+bi+jn+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${p?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${p?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:p?ir+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},on)),M=new wo(te,l(!0)),w=new ks(te,l(!1));return M.frustumCulled=w.frustumCulled=!1,M.renderOrder=w.renderOrder=7,Gt.add(M,w),ot.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:w}})(),Jt=(function(){let l=u?3200:8200,M=new Float32Array(l*3),w=new Float32Array(l),p=new Float32Array(l),P=new Float32Array(l);for(let fe=0;fe<l;fe++){let ge=mn-12+H()*(Rt-mn+26),Oe=ge<3,He=(Oe?5.2:5)+Math.pow(H(),.65)*17,je=H()*A;Oe&&Math.sin(je)*He>1.2&&(je=-je),M.set([Math.cos(je)*He+St*f(1,9,ge),-ge,Math.sin(je)*He],fe*3),w[fe]=H()*100,p[fe]=(.2+H()*.42)*(1+1.6*f(0,Rt,ge)),P[fe]=ge<0?0:f(0,20,ge)*(H()<.55?1:0)}let q=new oi;q.setAttribute("position",new Qt(M,3)),q.setAttribute("aK",new Qt(w,1)),q.setAttribute("aH",new Qt(p,1)),q.setAttribute("aF",new Qt(P,1));let Z={value:1},ue=()=>{let fe=new wo(q,new Un(Object.assign({uniforms:Qn(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:Z,uDa:{value:1}}),vertexShader:Ot+bi+jn+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:ir+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},on)));return fe.frustumCulled=!1,fe.renderOrder=1,Gt.add(fe),fe},ee=ue(),xe=ue();return xe.visible=!1,ot.leereGroesse=Z,{a:ee,b:xe}})(),rn=(function(){let l=u?1300:3400,M=u?8:20,w=u?260:620,p=l+M+w,P=new Float32Array(p*3),q=new Float32Array(p),Z=new Float32Array(p),ue=new Float32Array(p);for(let He=0;He<l;He++){let je=H()<.2,$e=je?mn-5+H()*(Te+5-mn+5):mn-3+H()*(ci+.5-mn+3),de=je?3.8+H()*5.4:.3+3.3*H(),lt=H()*A,vn=Math.cos(lt)*de,Ct=Math.sin(lt)*de;Ct>.8&&Math.abs(vn)<2.4&&(Ct=-Ct),P.set([vn,-$e,Ct],He*3),q[He]=H()*100,Z[He]=.35+.9*Math.pow(H(),2.2)}{let He=($e,de)=>{let lt=Math.sin($e*12.9898+de*78.233)*43758.5453;return lt-Math.floor(lt)},je=(R+he)/2;for(let $e=0;$e<M;$e++){let de=l+$e,lt=He($e,1)*2-1,vn=He($e,2)*A,Ct=Math.sqrt(1-lt*lt),nt=4.3+1.2*He($e,3),dt=Ct*Math.cos(vn),Nt=Ct*Math.sin(vn)*.8,bt=lt;bt>.55&&(bt=-bt),P.set([dt*nt,-je+Nt*nt,bt*nt],de*3),q[de]=He($e,4)*100,Z[de]=4+3*He($e,5)}for(let $e=0;$e<w;$e++){let de=l+M+$e,lt=He($e,6)*A,vn=(He($e,7)<.7?.17:.5)*Math.sqrt(He($e,8)),Ct=Te+.2+He($e,9)*(ci+.1-Te-.2);P.set([Math.cos(lt)*vn,-Ct,Math.sin(lt)*vn],de*3),q[de]=He($e,10)*100,Z[de]=1,ue[de]=1}}let ee=new oi;ee.setAttribute("position",new Qt(P,3)),ee.setAttribute("aK",new Qt(q,1)),ee.setAttribute("aH",new Qt(Z,1)),ee.setAttribute("aT",new Qt(ue,1));let xe={value:1},fe=()=>{let He=new wo(ee,new Un(Object.assign({uniforms:Qn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:xe,uHell:{value:1}}),vertexShader:Ot+bi+jn+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(Rr).toFixed(4)}, ${Math.sin(Rr).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:ir+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},on)));return He.frustumCulled=!1,He.renderOrder=2,Gt.add(He),He},ge=fe(),Oe=fe();return Oe.visible=!1,ot.staubGroesse=xe,{a:ge,b:Oe}})(),gn=new qn(new Ro(150,40,20),new Un({side:Ki,depthWrite:!1,depthTest:!1,blending:xs,transparent:!0,uniforms:Qn(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ot+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));if(gn.renderOrder=0,gn.frustumCulled=!1,Gt.add(gn),v&&x.indexOf("nebelbild")<0)try{let l=new sc(u?256:512,{type:Tr,generateMipmaps:!1,minFilter:Er,magFilter:Er}),M=new Eo,w=gn.material;M.add(gn),new rc(1,400,l).update(ne,M),Gt.add(gn),gn.material=new Un({side:Ki,depthWrite:!1,depthTest:!1,blending:xs,transparent:!0,uniforms:{tN:{value:l.texture},uNebel:ot.uNebel},vertexShader:w.vertexShader,fragmentShader:"uniform samplerCube tN; uniform float uNebel; varying vec3 vR; void main() { gl_FragColor = vec4(textureCube(tN, vR).rgb * uNebel, 1.0); }"}),w.dispose()}catch{gn.parent!==Gt&&Gt.add(gn)}function ii(){let l=new qn(new Yi(1,1),new Un(Object.assign({uniforms:{uZeit:ot.uZeit,uSp:ot.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new st(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Ot+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},on)));return l.frustumCulled=!1,l.renderOrder=9,Gt.add(l),l}function ei(l,M,w,p,P){let q=l.material.uniforms,Z=2*(p*3.2+36);q.uKern.value=w,q.uHof.value=p,q.uPx.value=Z,l.position.copy(M),l.scale.setScalar(Z*P)}let mi=ii(),Ri=ii(),Ni=S(St,-Rt,0),Hi=1,Pr=new vs;Pr.position.set(U.z,-U.x,0);let Aa=D(pe).map(l=>new st(l[1]-U.z,-(l[0]-U.x))),as=(function(){let l=new Ao(Aa),M=new al(l,{depth:2*Hi-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-Hi+.07),M.computeVertexNormals(),M})(),Ml=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,bl=new Zi(4,4,{type:Tr,depthBuffer:!1}),Ra=new Un({transparent:!0,depthWrite:!1,depthTest:!1,side:na,uniforms:{tHinter:{value:bl.texture},uAufl:{value:new st(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new Y},uZeit:ot.uZeit,uSp:ot.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ot+Ml+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Sl=new Un(Object.assign({side:Ki,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Ml+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},on)),Ca=new qn(as,Ra),ja=new qn(as,Sl);Ca.renderOrder=12,ja.renderOrder=8;let Uo=(function(){let l=[],M=[],w=[];for(let ue=0;ue<3;ue++){let ee=Aa[ue],xe=Aa[(ue+1)%3];w.push([ee.x,ee.y,Hi,xe.x,xe.y,Hi])}for(let ue=0;ue<3;ue++){let ee=Aa[ue];w.push([ee.x,ee.y,Hi,ee.x,ee.y,-Hi])}for(let ue=0;ue<3;ue++){let ee=Aa[ue],xe=Aa[(ue+1)%3];w.push([ee.x,ee.y,-Hi,xe.x,xe.y,-Hi])}let p=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],P=[.18,.36,.54,.7,.7,.7,.82,.91,1];w.forEach((ue,ee)=>{let xe=ee<3?p[ee]:ee<6?.54:[.7,.8,.9][ee-6],fe=ee<3?P[ee]:ee<6?.7:[.8,.9,1][ee-6];l.push(...ue),M.push(xe,fe)});let q=new oi;q.setAttribute("position",new ai(l,3)),q.setAttribute("aL",new ai(M,1));let Z=new ks(q,new Un(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},on)));return Z.renderOrder=13,Z})();Pr.add(ja,Ca,Uo),Gt.add(Pr);let Ss=new oi,sa=new Float32Array((We+1)*2*3),El=new Float32Array((We+1)*2*3),No=new Float32Array((We+1)*2),Bo=new pn;{let l=[];for(let M=0;M<We;M++){let w=M*2;l.push(w,w+1,w+2,w+1,w+3,w+2)}Ss.setIndex(l);for(let M=0;M<=We;M++)ie((M-.5)/(We-1),Bo).lerp(K,.35),El.set([1,.97,.92],M*6),El.set([Bo.r,Bo.g,Bo.b],M*6+3),No[M*2]=0,No[M*2+1]=1}Ss.setAttribute("position",new Qt(sa,3).setUsage(Vs)),Ss.setAttribute("color",new Qt(El,3)),Ss.setAttribute("aD",new Qt(No,1));let Zr=new qn(Ss,new Un(Object.assign({side:Fi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:ot.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},on)));Zr.frustumCulled=!1,Zr.renderOrder=10,Gt.add(Zr);function Tc(l){for(let w=0;w<=We;w++){let p=l[Math.min(w,We-1)],P=l[Math.max(w-1,0)],q=(w/We-.5)*2*.07;sa.set([p.ein[1]+q,-p.ein[0],0],w*6);let Z=(p.aus[1]+P.aus[1])/2,ue=-(p.aus[0]+P.aus[0])/2,ee=w===0?p.aus[1]-(l[1].aus[1]-p.aus[1])*.5:w===We?P.aus[1]+(P.aus[1]-l[We-2].aus[1])*.5:Z,xe=w===0?-p.aus[0]+(l[1].aus[0]-p.aus[0])*.5:w===We?-P.aus[0]-(P.aus[0]-l[We-2].aus[0])*.5:ue;sa.set([ee,xe,0],w*6+3)}Ss.attributes.position.needsUpdate=!0}Tc(On),Ra.uniforms.uEin.value.set(On[0].ein[1],-On[0].ein[0],0);let aa=S((On[0].aus[1]+On[We-1].aus[1])/2,-(On[0].aus[0]+On[We-1].aus[0])/2,0),Es=new qn(new Yi(15,15),new Un(Object.assign({uniforms:{uZeit:ot.uZeit,uSp:ot.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Ot+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},on)));Es.position.copy(aa),Es.frustumCulled=!1,Es.renderOrder=14,Gt.add(Es);let ws=new qn(new Yi(56,56),new Un(Object.assign({side:Fi,uniforms:{uSp:ot.uSp,uZeit:ot.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ot+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},on)));ws.position.copy(aa),ws.frustumCulled=!1,ws.renderOrder=14,Gt.add(ws);let Ac=[Ca,Es,ws];function kd(l){let M=[];for(let w=0;w<We;w++)M.push(Ee(l,Q(Rn(w)))||On[w]);wa(M,Tt),L.needsUpdate=!0,ce.needsUpdate=!0,Tc(M)}let rr=new Iu,wi=null;function zo(){return wi||(wi=new Promise(function(l){try{let M=navigator.userAgent,w=/^((?!chrome|android).)*safari/i.test(M),p=w?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||w&&p<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(P){let q=document.createElement("canvas");q.width=1,q.height=2;let Z=q.getContext("2d");Z.drawImage(P,0,0);let ue=Z.getImageData(0,0,1,1).data;l(ue[2]>200&&ue[0]<50)},function(){l(!1)})}catch{l(!1)}}),wi)}function oa(l,M){let w=new ur;w.colorSpace=Bi,w.anisotropy=4;let p=function(){let Z=function(){try{ne.initTexture(w)}catch{}};window.requestIdleCallback?requestIdleCallback(Z,{timeout:1500}):setTimeout(Z,60)},P=function(){rr.load(l,function(Z){w.image=Z.image,w.flipY=!0,w.needsUpdate=!0,p()})},q=function(){zo().then(function(Z){if(!Z){P();return}fetch(l).then(function(ue){if(!ue.ok)throw new Error(ue.status);return ue.blob()}).then(function(ue){return createImageBitmap(ue,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(ue){w.image=ue,w.flipY=!1,w.needsUpdate=!0,p()}).catch(P)})};return M>0?setTimeout(q,M):q(),w}let Ku=new ac(new Uint8Array([6,7,10,255]),1,1);Ku.needsUpdate=!0,Ft.forEach(function(l){let M=new vs;M.position.set(St,-l.s,0),Gt.add(M);let w=new qn(new Yi(l.b,l.h),new Un({transparent:!0,depthWrite:!1,depthTest:!1,blending:Pf,blendSrc:If,blendDst:jl,uniforms:{uBild:{value:Ku},uBild2:{value:Ku},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:ot.uZeit,uSp:ot.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ot+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));w.renderOrder=15,w.frustumCulled=!1;let p=new qn(new Yi(l.b+5,l.h+5),new Un(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new st(l.b/(l.b+5),l.h/(l.h+5))},uZeit:ot.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},on)));p.position.z=-.08,p.renderOrder=2,p.frustumCulled=!1,M.add(p,w);let P=new qn(ws.geometry,ws.material.clone());P.position.z=-.12,P.renderOrder=14,P.frustumCulled=!1,P.visible=!1,M.add(P),l.ring=P,l.moment=-99,l.gruppe=M,l.flaeche=w.material.uniforms,l.schein=p.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let Od=["hero",1,2,4,5].map(l=>"/assets/img/ref-eh-"+l+".webp"),eo=[],$u=0,Ju=0,kv=oa(Od[0]);Ft[0].flaeche.uBild.value=kv;let Ov=oa("/assets/img/ref-golf-film.webp");Ft[1].flaeche.uBild.value=Ov;let Yr=null,Rc=null;function Hv(){Yr||(Yr=document.createElement("video"),Yr.muted=!0,Yr.loop=!0,Yr.playsInline=!0,Yr.setAttribute("playsinline",""),Yr.preload="auto",Yr.src="/assets/img/ref-golf-film.mp4",Yr.addEventListener("playing",function(){Rc||(Rc=new mu(Yr),Rc.colorSpace=Bi,Ft[1].flaeche.uBild2.value=Rc)}))}let Kr,mr,ko;if(v){ne.toneMapping=ra;let l=new ba,M="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",w=(de,lt)=>new Un({uniforms:de,vertexShader:M,fragmentShader:lt,depthTest:!1,depthWrite:!1,toneMapped:!1}),p=de=>new Zi(4,4,{type:Tr,depthBuffer:de,minFilter:Er,magFilter:Er,generateMipmaps:!1}),P=p(!0);P.samples=Mt[Sn].ms||0;let q=7,Z=[.33,.8,.56,.32,.35,.11,.21],ue=1.04,ee=[],xe=[],fe=Mt[Sn].ms?0:1;for(let de=0;de<q;de++)ee.push(p(!1)),de<q-1&&xe.push(p(!1));let ge=w({tBild:{value:P.texture},uSchwelle:{value:.6},uWeich:{value:.38},uT:{value:new st}},`uniform sampler2D tBild; uniform float uSchwelle; uniform float uWeich; uniform vec2 uT; varying vec2 vUv;
      vec3 hell(vec2 o) { vec3 c = texture2D(tBild, vUv + o).rgb; return c * smoothstep(uSchwelle, uSchwelle + uWeich, dot(c, vec3(.2126729, .7151522, .072175))); }
      void main() { gl_FragColor = vec4((hell(-uT) + hell(uT) + hell(vec2(uT.x, -uT.y)) + hell(vec2(-uT.x, uT.y))) * .25, 1.0); }`),Oe=w({tBild:{value:null},uT:{value:new st}},`uniform sampler2D tBild; uniform vec2 uT; varying vec2 vUv;
      void main() { vec3 s = texture2D(tBild, vUv).rgb * 4.0 + texture2D(tBild, vUv - uT).rgb + texture2D(tBild, vUv + uT).rgb
        + texture2D(tBild, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tBild, vUv + vec2(-uT.x, uT.y)).rgb; gl_FragColor = vec4(s * .125, 1.0); }`),He=w({tKlein:{value:null},tEbene:{value:null},uT:{value:new st},uGew:{value:1},uGewKlein:{value:1}},`uniform sampler2D tKlein; uniform sampler2D tEbene; uniform vec2 uT; uniform float uGew; uniform float uGewKlein; varying vec2 vUv;
      void main() { vec3 s = texture2D(tKlein, vUv + vec2(uT.x * 2.0, 0.0)).rgb + texture2D(tKlein, vUv - vec2(uT.x * 2.0, 0.0)).rgb
        + texture2D(tKlein, vUv + vec2(0.0, uT.y * 2.0)).rgb + texture2D(tKlein, vUv - vec2(0.0, uT.y * 2.0)).rgb
        + 2.0 * (texture2D(tKlein, vUv + uT).rgb + texture2D(tKlein, vUv - uT).rgb + texture2D(tKlein, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tKlein, vUv + vec2(-uT.x, uT.y)).rgb);
        gl_FragColor = vec4(s * (uGewKlein / 12.0) + uGew * texture2D(tEbene, vUv).rgb, 1.0); }`),je=w({tBild:{value:P.texture},tSchein:{value:xe[fe].texture},uTS:{value:new st(1,1)},uStaerke:{value:.5},uZeit:{value:0},uSaum:{value:7e-4}},`uniform sampler2D tBild; uniform sampler2D tSchein; uniform vec2 uTS; uniform float uStaerke; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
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
        c = max(neutral(c + uStaerke * bik(tSchein, vUv, uTS)), 0.0);
        c = mix(pow(c, vec3(.41666)) * 1.055 - .055, c * 12.92, vec3(lessThanEqual(c, vec3(.0031308))));
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`);mr={strength:.5},ko={uniforms:je.uniforms};let $e=1;Kr={setPixelRatio(de){$e=de},glaettung(de){P.samples!==de&&(P.samples=de,P.dispose()),fe=de?0:1},setSize(de,lt){let vn=Math.max(2,Math.round(de*$e)),Ct=Math.max(2,Math.round(lt*$e));P.setSize(vn,Ct),ge.uniforms.uT.value.set(1/vn,1/Ct),Kr.w=vn,Kr.h=Ct;for(let nt=0;nt<q;nt++){let dt=Math.max(2,Math.round(vn*an/(2<<nt))),Nt=Math.max(2,Math.round(Ct*an/(2<<nt)));ee[nt].setSize(dt,Nt),xe[nt]&&xe[nt].setSize(dt,Nt)}},render(){if(ne.setRenderTarget(P),ne.render(Gt,xt),x.indexOf("schein")<0){l.material=ge,ge.uniforms.uT.value.set(fe/Kr.w,fe/Kr.h),ne.setRenderTarget(ee[fe]),l.render(ne),l.material=Oe;for(let de=fe+1;de<q;de++)Oe.uniforms.tBild.value=ee[de-1].texture,Oe.uniforms.uT.value.set(1/ee[de-1].width,1/ee[de-1].height),ne.setRenderTarget(ee[de]),l.render(ne);l.material=He;for(let de=q-2;de>=fe;de--){let lt=de===q-2?ee[q-1]:xe[de+1],vn=He.uniforms;vn.tKlein.value=lt.texture,vn.tEbene.value=ee[de].texture,vn.uT.value.set(.5/lt.width,.5/lt.height),vn.uGew.value=fe&&de===1?ue:Z[de],vn.uGewKlein.value=de===q-2?Z[q-1]:1,ne.setRenderTarget(xe[de]),l.render(ne)}je.uniforms.uStaerke.value=mr.strength,je.uniforms.tSchein.value=xe[fe].texture,je.uniforms.uTS.value.set(1/xe[fe].width,1/xe[fe].height)}else je.uniforms.uStaerke.value=0;l.material=je,ne.setRenderTarget(null),l.render(ne)}}}else{let l=new Zi(4,4,{type:Tr,samples:u?0:4});Kr=new Dd(ne,l),Kr.addPass(new Fd(Gt,xt)),mr=new Sc(new st(256,256),.5,.6,.78),Kr.addPass(mr),(function(){let M=[1.36,2.45,3.53,4.6,5.7];mr.separableBlurMaterials.forEach(w=>w.dispose()),mr.separableBlurMaterials=M.map(function(w){let p=Math.ceil(w*3)+1,P=mr.getSeperableBlurMaterial(p),q=[];for(let Z=0;Z<p;Z++)q.push(Math.exp(-.5*Z*Z/(w*w)));return P.uniforms.gaussianCoefficients.value=q,P}),mr.threshold=.6,mr.highPassUniforms.smoothWidth.value=.38})(),(function(){let M=mr.compositeMaterial;mr.radius=0,M.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],M.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new st(1,1))};let w=(q,Z)=>`bik(blurTexture${q}, vUv, uTexel[${Z}])`,p=q=>`texture2D(blurTexture${q}, vUv)`;M.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${p(1)} + bloomFactors[1] * ${u?p(2):w(2,1)} + bloomFactors[2] * ${w(3,2)}
        + bloomFactors[3] * ${w(4,3)} + bloomFactors[4] * ${w(5,4)}); }`,M.needsUpdate=!0;let P=mr.setSize.bind(mr);mr.setSize=function(q,Z){P(Math.max(8,Math.round(q*an)),Math.max(8,Math.round(Z*an))),mr.renderTargetsVertical.forEach((ue,ee)=>{M.uniforms.uTexel.value[ee].set(1/ue.width,1/ue.height)})}})(),ne.toneMapping=pc,ne.toneMappingExposure=1,Kr.addPass(new Ud),ko=new bc({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`}),Kr.addPass(ko),x.indexOf("schein")>=0&&(mr.enabled=!1),x.indexOf("korn")>=0&&(ko.enabled=!1)}function Vv(l){let M=l==="p",w=M?4:8,p=null,P,q,Z,ue,ee,xe,fe,ge,Oe,He,je,$e=[],de=!1,lt=!1,vn=!1,Ct=0,nt=0;try{de=sessionStorage.getItem("lw-ton")==="aus"}catch{}let dt=M?.8:.5,Nt=()=>de||vn?0:dt*(1-.8*Ct)*(1-.85*nt),bt=Ve=>440*Math.pow(2,(Ve-69)/12),ye=0,xn=0,At=0,Gn=0,Ze=0,Ln=0,Cn=0,gi=0,Pn=0;function Dn(Ve,Xe){let ke=Math.floor(p.sampleRate*Ve),at=p.createBuffer(2,ke,p.sampleRate);for(let wt=0;wt<2;wt++){let ct=at.getChannelData(wt);for(let re=0;re<ke;re++)ct[re]=(Math.random()*2-1)*(Xe?Math.pow(1-re/ke,Xe):1)}return at}let _i={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Wi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Qr=["F","C","Dm","Bb"],jr={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},yi=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],cs=60/76/4,xr=0,ln=0,us="Dm",Rs=!0,or=0,Js=0,er=0,pa=[],en=[38,45,50,52,57,62,64,69],hn=[38,45,50,54,57,62,64,69],fn=[38,45,50,54,57,62,66,69],Hn=[33,45,52,57,61,64,69,73],Kt=[fn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Hn],$n=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],ze=0,N=0,De=0,et=2.5,Yn=-1,_n=0,ui=0,Wt=0,Ti=0,tr=0,Xi=0,Xn=M?_i.Dm.pad:en;function Si(){let Ve=window.AudioContext||window.webkitAudioContext;if(!Ve)return!1;p=(function(){try{return new Ve(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new Ve}})(),P=p.createGain(),P.gain.value=0;let Xe=p.createDynamicsCompressor();Xe.threshold.value=-16,Xe.ratio.value=4,Xe.attack.value=.01,Xe.release.value=.3,Z=p.createAnalyser(),Z.fftSize=1024,P.connect(Xe),Xe.connect(Z),Z.connect(p.destination),q=p.createConvolver(),q.buffer=Dn(4.2,2.4);let ke=p.createGain();ke.gain.value=.55,q.connect(ke),ke.connect(P),ee=p.createBiquadFilter(),ee.type="lowpass",ee.frequency.value=220,ee.Q.value=.4,ee.connect(P),ee.connect(q),ue=p.createGain(),ue.gain.value=1,ue.connect(ee),xe=p.createOscillator(),xe.frequency.value=5,fe=p.createGain(),fe.gain.value=0,xe.connect(fe),fe.connect(ue.gain),xe.start();for(let ct=0;ct<w;ct++){let re=p.createGain();re.gain.value=0,re.connect(ue);let zn=[-6,7].map(function(Lr){let Li=p.createOscillator();return Li.type="sawtooth",Li.frequency.value=bt(Xn[ct]),Li.detune.value=Lr+(ct-w/2)*1.3,Li.connect(re),Li.start(),Li}),es=p.createOscillator(),Ci=p.createGain();es.frequency.value=.05+ct*.021,Ci.gain.value=.008,es.connect(Ci),Ci.connect(re.gain),es.start(),$e.push({g:re,os:zn})}je=Dn(2,0);let at=p.createBufferSource();at.buffer=je,at.loop=!0,Oe=p.createBiquadFilter(),Oe.type="bandpass",Oe.frequency.value=500,Oe.Q.value=.7,ge=p.createGain(),ge.gain.value=0,at.connect(Oe),Oe.connect(ge),ge.connect(P),ge.connect(q);let wt=p.createBiquadFilter();return wt.type="highpass",wt.frequency.value=4200,He=p.createGain(),He.gain.value=0,at.connect(wt),wt.connect(He),He.connect(P),He.connect(q),at.start(),!0}function dn(Ve,Xe,ke){Xn=Ve,$e.forEach((at,wt)=>at.os.forEach(ct=>ct.frequency.setTargetAtTime(bt(Ve[wt]),ke,Xe)))}function Me(Ve,Xe,ke){$e.forEach((at,wt)=>at.g.gain.setTargetAtTime(Ve[wt]||0,ke,Xe))}function Fe(Ve,Xe,ke,at,wt,ct,re){if(!lt||de||!(Xe>0))return;let zn=Math.max(p.currentTime,ke||0),es=bt(Ve),Ci=at||1.6,Lr=wt||.006,Li=p.createGain();Li.gain.setValueAtTime(1e-4,zn),Li.gain.exponentialRampToValueAtTime(Xe,zn+Lr),Li.gain.exponentialRampToValueAtTime(1e-4,zn+Lr+Ci);let yr=p.createBiquadFilter();yr.type="lowpass",yr.frequency.value=Math.min(9e3,es*(ct||4)),yr.Q.value=.3,yr.connect(Li);let li=p.createOscillator();li.type=re||"triangle",li.frequency.value=es,li.connect(yr);let Na=p.createOscillator(),ae=p.createGain();Na.type="sine",Na.frequency.value=es*2,ae.gain.value=.16,Na.connect(ae),ae.connect(yr);let _t=Li;if(p.createStereoPanner){let Cs=p.createStereoPanner();Cs.pan.value=Math.random()-.5,Li.connect(Cs),_t=Cs}let ri=p.createGain();ri.gain.value=.55,_t.connect(ri),ri.connect(P),_t.connect(q),li.start(zn),Na.start(zn),li.stop(zn+Lr+Ci+.1),Na.stop(zn+Lr+Ci+.1)}function Ue(Ve,Xe,ke,at){if(!lt||de||!(Xe>0))return;let wt=Math.max(p.currentTime,ke||0),ct=p.createOscillator(),re=p.createGain();ct.type="sine",ct.frequency.value=bt(Ve),re.gain.setValueAtTime(1e-4,wt),re.gain.exponentialRampToValueAtTime(Xe,wt+.012),re.gain.exponentialRampToValueAtTime(1e-4,wt+at),ct.connect(re),re.connect(P),ct.start(wt),ct.stop(wt+at+.1)}function Bn(Ve,Xe,ke,at,wt,ct,re){if(!lt||de||!(Ve>0))return;let zn=Math.max(p.currentTime,Xe||0),es=re||.01,Ci=p.createBufferSource(),Lr=p.createBiquadFilter(),Li=p.createGain();Ci.buffer=je,Ci.loop=!0,Lr.type=at,Lr.frequency.value=wt,Lr.Q.value=ct||.7,Li.gain.setValueAtTime(1e-4,zn),Li.gain.exponentialRampToValueAtTime(Ve,zn+es),Li.gain.exponentialRampToValueAtTime(1e-4,zn+es+ke),Ci.connect(Lr),Lr.connect(Li),Li.connect(P),Li.connect(q),Ci.start(zn),Ci.stop(zn+es+ke+.1)}function hi(){if(de||!p&&!Si())return!1;if(p.state==="suspended"&&p.resume(),!lt){lt=!0,P.gain.setTargetAtTime(Nt(),p.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function _r(){return ye<=1?"Dm":ye===2?"As":ye===3?Wi[At]:ye===4?"Cs":Qr[Math.floor(Math.max(0,er-1)/2)%4]}function wn(Ve){let Xe=ln%16;Xe===0&&ye===5&&er++;let ke=_r();(ke!==us||Rs)&&(us=ke,Rs=!1,dn(_i[us].pad,.012,Ve));let at=_i[us],wt=1-Ln;if(pa.length){let ct=pa.shift();Fe(ct[0],ct[1],Ve,ct[2]),ct[3]&&Fe(ct[3],ct[1]*.5,Ve+cs,ct[2])}else if(or>0&&ye<=2){or--;let ct=_(Math.floor(xn*yi.length)+[0,1,0,2][Js++%4]-1,0,yi.length-1);Fe(yi[ct],.05+.04*xn,Ve,1.1)}if(ye===0)Xe%8===0&&Math.random()<.5&&Fe(at.toene[Math.floor(Math.random()*4)],.04,Ve,2.6);else if(ye===1)Xe%8===0&&!or&&Math.random()<.5&&Fe(at.toene[Math.floor(Math.random()*3)]-12,.04,Ve,2.4);else if(ye===2)Xe%4===0&&Fe(Xe%8?69:57,.03+.05*Ze,Ve,.9),Xe%8===0&&Ue(33,.08+.1*Ze,Ve,.8);else if(ye===3||ye===4){(Xe===0||Xe===8)&&Ue(at.pad[0]<34?at.pad[0]+12:at.pad[0],.12+.012*At,Ve,1.4);let ct=ye===4&&Gn>.5&&Cn>.2;if(Cn>.06?ct||Xe%2===0:Xe%4===0&&Math.random()<.6){let re=Js++;Fe(at.toene[[0,1,2,3,2,1][re%6]]+(ye===4&&re%12>5?12:0),(.028+.03*Cn)*(1+.5*Gn),Ve,1)}ye===4&&Xe%4===0&&Ue(36,.05+.12*Gn,Ve,.5)}else{(Xe===0||Xe===8||Xe===14)&&Ue(at.pad[0]+12,(Xe===14?.1:.16)*(.4+.6*wt),Ve,1.3),(Xe===0||Xe===8)&&Cn>.05&&Ue(31,.16*Math.min(1,Cn*2)*wt,Ve,.22);let ct=Js++;if((Cn>.06?Xe%2===0:Xe%4===0)&&Fe(at.toene[[0,2,1,3,2,1,3,2][ct%8]]+(ct%16>7?12:0),(.022+.03*Cn)*(.3+.7*wt),Ve,1.1),Xe===0||Xe===8){let re=jr[us];re&&Fe(re[Math.max(0,er-1)%2*2+(Xe?1:0)],.05*(.5+.5*wt),Ve,2.6,.03,3)}}ln++}function It(Ve,Xe){if(gi+=Ve,gi>.15){gi=0;let ke=ye===0?240:ye===1?240+420*xn:ye===2?700+500*Ze:ye===3?900+150*At:ye===4?2100+1500*Gn:500+2900*(1-.75*Ln),at=ye<=1?.6+.3*xn:ye===2?.95:ye===3?.8+.04*At:ye===4?1.1+.2*Gn:1.15-.45*Ln;ee.frequency.setTargetAtTime(ke+2400*Pn,Xe,.4),Me([.1,.085,.075,.065].map(wt=>wt*at),.6,Xe)}for(xr<Xe-.5&&(xr=Xe+.02);xr<Xe+.14;)wn(xr),xr+=cs}function jt(Ve,Xe){let ke=ye===4?f(.93,1,Gn):0;if(Xi-=Ve,ye===5){if(Wt+=ui,Wt>1e3&&Xi<=0){Wt=0,ze=(ze+1)%Kt.length;let wt=1-.7*Ln;Ue(Kt[ze][0]+12,.12*wt,Xe,1.8),Fe(Kt[ze][7]+12,.04*wt,Xe,3,.08,3),Pn=Math.max(Pn,.25*wt)}}else Wt=0;ye===5||ye===3?(Ti+=ui,Ti>130&&(Ti=0,Fe(Xn[2+[0,2,1,3,2,4,3,5][tr++%8]]+12,(.018+.03*Cn)*(1-.6*Ln)*(ye===3?.7:1),Xe,1.8,.02,3))):Ti=0;let at=ye<=2?en:ye===3?At>=5?fn:At>=2?hn:en:ye===4?Hn:Kt[ze];if(at!==Xn&&dn(at,.015,Xe),gi+=Ve,gi>.12){gi=0;let wt=ye===2||ye===4?1:.72+.6*Cn,ct=[.085,.075,.07,.06,.055,.05,.045,.04],re=ct.map(function(es,Ci){let Lr=ye===0?Ci<2?.5:0:ye===1?Ci<2?.5+.3*xn:_(xn*7-(Ci-2),0,1)*.9:ye===2?1+.15*Ze:ye===3?1+.05*At:ye===4?(1.25+.35*Gn)*(1-.75*ke):(1.2-.6*Ln)*(Ci>5?.8:1);return es*Lr*wt});Me(re,ye===4?.25:.4,Xe);let zn=ye===0?200:ye===1?200+700*xn:ye===2?950+400*Ze:ye===3?1100+170*At:ye===4?(2400+2200*Gn)*(1-.6*ke):600+2200*(1-.7*Ln);ee.frequency.setTargetAtTime(zn*.6*(.8+.55*Cn)+1300*Pn,Xe,ye===4?.2:.35),fe.gain.setTargetAtTime(ye===4?.3*Gn*(1-ke):0,Xe,.2),xe.frequency.setTargetAtTime(5+5*Gn,Xe,.3),He.gain.setTargetAtTime(ye===4?.02*Gn*(1-ke):ye===5?.005*(1-Ln):0,Xe,.3)}ye===4&&(De-=Ve,De<=0&&(De=.62-.36*Gn,Ue(33,(.06+.16*Gn)*(1-ke),Xe,.28))),et-=Ve,et<=0&&ye!==4&&ye!==2&&(et=ye===5?2+Math.random()*3:3.5+Math.random()*4,Fe(Xn[3+Math.floor(Math.random()*5)]+12,(ye===5?.028:.018)*(1-.5*Ln),Xe,3.2,.12,3))}return{start:hi,laeuft:()=>lt&&!de,aus:()=>de,schalte(){de=!de;try{sessionStorage.setItem("lw-ton",de?"aus":"an")}catch{}return de?(p&&P.gain.setTargetAtTime(0,p.currentTime,.15),lt=!1):hi(),!de},takt(Ve,Xe,ke,at,wt){if(!lt||de)return;let ct=p.currentTime;Math.abs((wt||0)-Ct)>.02&&(Ct=wt||0,vn||P.gain.setTargetAtTime(Nt(),ct,2.2)),ye=at?5:Xe<J.ideen[0]?0:Xe<J.ring[0]?1:Xe<J.zuend?2:Xe<J.linie?3:4,Xe<J.loesungen-.02?At=0:Xe>=J.linie&&(At=8),Xe<J.ideen[0]?xn=0:Xe>=J.ring[0]&&(xn=1),Gn=f(J.linie,it,Xe),Ze=f(J.ring[0],J.zuend,Xe),Ln=f(.84,.97,Xe);let re=Math.min(1,Math.abs(ke)*9);if(Cn+=(re-Cn)*(1-Math.exp(-Ve*4)),Pn*=Math.exp(-Ve*.55),ge.gain.setTargetAtTime(re*(M?.06:.1),ct,.12),Oe.frequency.setTargetAtTime(350+re*1500,ct,.2),!_n){let zn=document.querySelector(".lw-weg");_n=Math.max(4e3,(zn?zn.offsetHeight:0)-innerHeight)}ui=Yn<0?0:Math.abs(Xe-Yn)*_n,Yn=Xe,M?It(Ve,ct):jt(Ve,ct)},ereignis(Ve,Xe){if(!lt||de)return;let ke=p.currentTime;if(M)if(Ve==="idee")xn=_(Xe,0,1);else if(Ve==="wunsch"){let at=_(Math.floor(xn*yi.length),0,yi.length-1);Bn(.05,ke,.035,"bandpass",2600,1,.003),Fe(yi[at],.095,ke,2.2,.004),Fe(yi[at]+7,.045,ke+.09,2.2)}else if(Ve==="ring")Rs=!0,Fe(69,.07,ke,3,.05),Fe(76,.04,ke+.1,2.8,.05);else if(Ve==="enger")Bn(.035,ke,1,"bandpass",1400,.8,2.2);else if(Ve==="zuenden2")ye=3,At=0,ln=0,xr=ke+.03,Rs=!0,Ue(34,.42,ke,2.4),Ue(46,.2,ke,2),Bn(.1,ke,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((at,wt)=>Fe(at,.07,ke+.035*wt,3.4)),Pn=.4;else if(Ve==="muendung"){At=Math.max(At,Math.min(8,Xe+1)),Rs=!0;let at=_i[Wi[At]];Fe(at.toene[3]+12,.055,ke,2.6,.02),Ue(at.pad[0]<34?at.pad[0]+12:at.pad[0],.14,ke,1.6)}else if(Ve==="bruch")ye=5,er=0,ln=0,xr=ke+.03,Rs=!0,Js=0,Ue(29,.5,ke,3.2),Ue(41,.3,ke,2.8),Bn(.12,ke,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((at,wt)=>Fe(at,.075,ke+.03*wt,4.2)),Pn=1;else if(Ve==="bahn")pa.length<4&&pa.push([[65,67,69,72,74,77,81][Xe%7],.06,2.2]);else if(Ve==="werk"){let at=_i[us];Ue(at.pad[0]+12,.25,ke,2.2),Bn(.05,ke,2,"highpass",2500,.5,.25),at.toene.concat([at.toene[0]+12,at.toene[2]+12]).forEach((wt,ct)=>Fe(wt+12,.055,ke+.04*ct,3.6)),Pn=.5}else Ve==="welle"?pa.length<3&&pa.push([_i[us].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Ve==="zuenden"?(Fe(74,.09,ke,2.6),Fe(81,.05,ke+.12,2.4)):Ve==="funke"?(Fe(62,.08,ke,2.6),Fe(69,.06,ke+.14,2.6),Fe(74,.05,ke+.28,2.8)):Ve==="feld"?(Fe(77,.04,ke,2.4),Fe(81,.03,ke+.12,2.4)):Ve==="tipp"&&Fe([72,74,77,79,81,84][Xe%6],.018,ke,.7);else if(Ve==="idee")xn=_(Xe,0,1);else if(Ve==="wunsch"){let at=$n[_(Math.floor(xn*$n.length),0,$n.length-1)];Bn(.05,ke,.035,"bandpass",2600,1,.003),Fe(at,.09,ke,2.6,.006,3),Fe(at+7,.04,ke+.08,2.4,.01,3),ue.gain.setTargetAtTime(1.18,ke,.03),ue.gain.setTargetAtTime(1,ke+.09,.22)}else Ve==="ring"?(Fe(69,.05,ke,3.6,.45,2.5),Fe(76,.03,ke+.1,3.4,.5,2.5)):Ve==="enger"?Bn(.05,ke,1,"bandpass",1400,.8,2.2):Ve==="zuenden2"?(Ue(26,.5,ke,2.6),Ue(38,.3,ke,2.2),Bn(.14,ke,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((at,wt)=>Fe(at,.05,ke+.02*wt,4,.15,2.5)),Pn=.5):Ve==="muendung"?(At=Math.max(At,Math.min(8,Xe+1)),Fe([62,64,66,69,71,74,76,78][Xe%8],.055,ke,3.2,.18,2.5),Ue(38,.1,ke,1.6)):Ve==="bruch"?(ye=5,ze=0,N=0,Ue(26,.6,ke,3.6),Ue(38,.35,ke,3.2),Bn(.07,ke,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((at,wt)=>Fe(at,.05,ke+.015*wt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(at=>Fe(at[0],.075,ke+at[1],at[2],.07,3.5)),Pn=1):Ve==="bahn"?(ze=[0,2,1,3,0,2,3][Xe%7],Xi=2.5,Wt=0,Ue(Kt[ze][0]+12,.16,ke,2),Bn(.03,ke,1.2,"highpass",2200,.5,.15),Fe([62,66,69,74,78,81,86][Xe%7],.06,ke,2.8,.05,3),Fe(Kt[ze][5]+12,.035,ke+.12,2.6,.05,3),Pn=Math.max(Pn,.4)):Ve==="werk"?(ze=0,Xi=4,Wt=0,Ue(26,.42,ke,3),Ue(38,.3,ke,2.6),Bn(.05,ke,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((at,wt)=>Fe(at,.045,ke+.015*wt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(at=>Fe(at[0],.06,ke+at[1],at[2],.07,3.5)),Pn=.8):Ve==="welle"?Fe(Xn[4+Math.floor(Math.random()*4)]+12,.035,ke,2.6,.06,2.5):Ve==="zuenden"?(Fe(74,.06,ke,2.8,.02,3),Fe(81,.03,ke+.1,2.6,.02,3)):Ve==="funke"?(Fe(62,.05,ke,3,.05,3),Fe(69,.04,ke+.15,3,.05,3),Fe(74,.035,ke+.3,3,.05,3)):Ve==="feld"?(Fe(74,.03,ke,2.4,.03,3),Fe(81,.02,ke+.12,2.4,.03,3)):Ve==="tipp"&&Fe([74,76,78,81,83,86][Xe%6],.014,ke,.7,.02,2.5)},ducke(Ve){vn=Ve,p&&lt&&P.gain.setTargetAtTime(Nt(),p.currentTime,Ve?.25:.8)},pegel(){if(!Z)return 0;let Ve=new Float32Array(Z.fftSize);Z.getFloatTimeDomainData(Ve);let Xe=0;for(let ke=0;ke<Ve.length;ke++)Xe+=Ve[ke]*Ve[ke];return Math.sqrt(Xe/Ve.length)},zustand(){return p?p.state:"keiner"},leiser(){return Ct},stille(Ve){Math.abs(Ve-nt)<.01||(nt=Ve,p&&lt&&!vn&&P.gain.setTargetAtTime(Nt(),p.currentTime,.6))},stilleWert(){return nt}}}let En=s==="p"||s==="q"?Vv(s):(function(l){let M=/^s[2-5]$/.test(l)?+l[1]:0,w=M>=2;w&&(l="s");let p=null,P,q,Z,ue,ee=[],xe,fe,ge=!1,Oe=!1,He=!1,je=0,$e=0,de=0,lt=0,vn=1.5;try{ge=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Ct=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],nt=l==="x"||l==="y",dt=l==="v"||l==="w"||nt,Nt=l==="z"||l==="zz",bt=l==="zz",ye=/^z[1-4]$/.test(l),xn=ye?+l[1]:0,At=l==="x"||Nt?"t":l==="y"?"w":ye?["t","u","w","v"][xn-1]:l,Gn=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:At==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:At==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:At==="t"?[Ct[2],Ct[3],Ct[0],Ct[1]]:At==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:Ct,Ze=At==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:At==="u"||At==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Ln=At==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:At==="u"||At==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],Cn=At==="t"?41:At==="w"?40:38,gi=At==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:At==="u"||At==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Pn=1,Dn=0,_i=null,Wi=-1,Qr=null,jr=null,yi=0,cs=l==="s"||l==="t"||l==="u"||dt||Nt||ye,xr=l==="r"||cs,ln=1,us=.55,Rs=0,or=()=>ge||He?0:us*(1-.8*je)*(1-.85*Rs)*(1-.75*yi),Js={};function er(h,g){let m=h+"/"+(g||0);if(Js[m])return Js[m];let b=Math.floor(p.sampleRate*h),E=Js[m]=p.createBuffer(2,b,p.sampleRate);for(let T=0;T<2;T++){let C=E.getChannelData(T);for(let k=0;k<b;k++)C[k]=(Math.random()*2-1)*(g?Math.pow(1-k/b,g):1)}return E}function pa(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;p=(function(){try{return new h(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new h}})(),P=p.createGain(),P.gain.value=0;let g=p.createDynamicsCompressor();g.threshold.value=-16,g.ratio.value=4,g.attack.value=.01,g.release.value=.3,ue=p.createAnalyser(),ue.fftSize=1024,P.connect(g),g.connect(ue),ue.connect(p.destination),Z=p.createConvolver(),Z.buffer=er(u?2.4:3.8,2.6);let m=p.createGain();m.gain.value=.6,Z.connect(m),m.connect(P),q=p.createBiquadFilter(),q.type="lowpass",q.frequency.value=230,q.Q.value=.5,q.connect(P),q.connect(Z),Gn[0].forEach(function(E,T){let C=p.createGain();C.gain.value=0,C.connect(q);let k=[-7,6].map(function(se){let oe=p.createOscillator();return oe.type="sawtooth",oe.frequency.value=E,oe.detune.value=se+(T-2)*1.5,oe.connect(C),oe.start(),oe}),W=p.createOscillator(),$=p.createGain();W.frequency.value=.05+T*.023,$.gain.value=.012,W.connect($),$.connect(C.gain),W.start(),ee.push({g:C,os:k})});let b=p.createBufferSource();return b.buffer=er(2,0),b.loop=!0,fe=p.createBiquadFilter(),fe.type="bandpass",fe.frequency.value=500,fe.Q.value=.7,xe=p.createGain(),xe.gain.value=0,b.connect(fe),fe.connect(xe),xe.connect(P),xe.connect(Z),b.start(),_i=er(.05,1.5),xr&&(Qr=er(.3,2),jr=er(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(E=>er(E[0],E[1])),!0}function en(h,g,m,b,E){if(!Oe||ge)return;let T=p.currentTime+(m||0),C=b||2.4;h*=ln;let k=p.createGain();k.gain.setValueAtTime(0,T),k.gain.linearRampToValueAtTime(g,T+.008),k.gain.exponentialRampToValueAtTime(1e-4,T+C);let W=p.createOscillator();W.type="sine",W.frequency.value=h,W.connect(k);let $=p.createOscillator(),se=p.createGain();$.type="sine",$.frequency.value=h*2.76,se.gain.value=.22,$.connect(se),se.connect(k);let oe=k;E&&(oe=p.createGain(),k.connect(oe),E.push({g:oe,von:T,bis:T+C}));let G=oe;if(p.createStereoPanner){let vt=p.createStereoPanner();vt.pan.value=Math.random()*1.4-.7,oe.connect(vt),G=vt}let Be=p.createGain();Be.gain.value=.45,G.connect(Be),Be.connect(P),G.connect(Z),W.start(T),$.start(T),W.stop(T+C+.1),$.stop(T+C+.1)}function hn(h,g){if(!Oe||ge)return;let m=p.currentTime;en(h,g,0,1.1),h<900&&en(h*2,g*.5,0,.8);let b=p.createBufferSource(),E=p.createBiquadFilter(),T=p.createGain();b.buffer=_i,E.type="bandpass",E.frequency.value=2600,E.Q.value=1,T.gain.setValueAtTime(g*1.1,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.04),b.connect(E),E.connect(T),T.connect(P),b.start(m)}let fn=h=>440*Math.pow(2,(h-69)/12)*ln,Hn=h=>Math.max(p.currentTime,h||0),Kt=ye?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][xn-1]:At==="v"?[43,40,36,38]:At==="w"?[45,49,50,52]:At==="t"?[41,36,38,34]:At==="u"?[38,36,43,45]:[38,34,41,36],$n=[38,41,43,45],ze=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],N=60/(ye?[92,100,112,76][xn-1]:At==="u"?104:At==="w"?80:92)/2,De=0,et=0,Yn=0,_n=0,ui=0,Wt=0,Ti=0,tr=-1,Xi=0,Xn=0,Si=0,dn=0,Me=0,Fe=-1,Ue=-1,Bn=0,hi=0,_r=0,wn=0,It=0,jt=0,Ve=0,Xe=0,ke=0,at=[],wt=!1;function ct(h,g){de=h;let m=Hn(g);ee.forEach((b,E)=>b.os.forEach(function(T){T.frequency.cancelScheduledValues(m),T.frequency.setTargetAtTime(Gn[h][E]*ln,m,.04)}))}function re(h,g,m,b,E,T){if(at.length>40){let vt=p?p.currentTime:0;at=at.filter(tn=>tn.bis>vt)}if(!Oe||ge||!(g>0))return;g*=2.8;let C=Hn(m),k=fn(h),W=E||.07,$=Math.max(.2,b||1.2),se=p.createGain();se.gain.setValueAtTime(1e-4,C),se.gain.linearRampToValueAtTime(g,C+W),se.gain.setTargetAtTime(g*.7,C+W,.35),se.gain.setTargetAtTime(1e-4,C+$,.18);let oe=p.createBiquadFilter();oe.type="lowpass",oe.Q.value=.4,oe.frequency.value=Math.min(T?3200:2400,k*(T||3.2)),oe.connect(se),[[k,"sawtooth",.5],[k,"triangle",.6],[k/2,"triangle",.45]].forEach(function(vt){let tn=p.createOscillator(),kn=p.createGain();tn.type=vt[1],tn.frequency.value=vt[0],kn.gain.value=vt[2],tn.connect(kn),kn.connect(oe),tn.start(C),tn.stop(C+$+1.3)});let G=p.createGain();se.connect(G),at.push({g:G,von:C,bis:C+$+1.4});let Be=p.createGain();Be.gain.value=.5,G.connect(Be),Be.connect(P),G.connect(Z)}function zn(h){at.forEach(g=>{g.bis>h&&g.g.gain.setTargetAtTime(0,h,.045)}),at=[]}let es=u?.45:.25,Ci=[],Lr=0,Li=-9;function yr(h,g,m){if(!(g<p.currentTime+.03)&&(Ci.push({g:h,von:g,bis:m}),Ci.length>120)){let b=p.currentTime;Ci=Ci.filter(E=>E.von>b)}}function li(h){Ci.forEach(function(g){g.von>h+.012&&(g.g.gain.cancelScheduledValues(h),g.g.gain.setValueAtTime(0,h))}),Ci=[],at=at.filter(function(g){return g.von>h+.012?(g.g.gain.cancelScheduledValues(h),g.g.gain.setValueAtTime(0,h),!1):!0})}function Na(h){for(wn<h-.5&&(wn=h+.02);wn<h-.06;)It%8===0&&(It>>3)%4===0&&jt++,It++,wn+=N;for(;wn<h+es;)(ye?t_:Nt?Zx:nt?Wx:dt?Hx:l==="t"?Nx:l==="u"?zx:w?l_:Dx)(wn),wn+=N}function ae(h,g,m){if(!Oe||ge||!(g>0))return;g*=1.3;let b=Hn(m),E=fn(h),T=p.createOscillator(),C=p.createOscillator(),k=p.createGain(),W=p.createGain();T.type="sine",T.frequency.value=E,C.type="sine",C.frequency.value=E*2,k.gain.value=.5,C.connect(k),k.connect(W),T.connect(W),W.gain.setValueAtTime(1e-4,b),W.gain.exponentialRampToValueAtTime(g,b+.005),W.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let $=p.createGain();$.gain.value=.4,W.connect(P),W.connect($),$.connect(Z),T.start(b),C.start(b),T.stop(b+1.2),C.stop(b+1.2);let se=p.createBufferSource(),oe=p.createBiquadFilter(),G=p.createGain();se.buffer=Qr,oe.type="lowpass",oe.frequency.value=260,oe.Q.value=.7,G.gain.setValueAtTime(g*1.2,b),G.gain.exponentialRampToValueAtTime(1e-4,b+.22),se.connect(oe),oe.connect(G),G.connect(P),se.start(b),yr(W,b,b+1.2),yr(G,b,b+.3)}function _t(h,g,m){if(!Oe||ge||!(g>0))return;g*=2.6;let b=Hn(m),E=fn(h),T=p.createGain(),C=p.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(g,b+.01),T.gain.exponentialRampToValueAtTime(1e-4,b+.24),C.type="lowpass",C.frequency.value=1e3,C.Q.value=.5,C.connect(T),[[E,.6],[E*2,.3]].forEach(function(W){let $=p.createOscillator(),se=p.createGain();$.type="sawtooth",$.frequency.value=W[0],se.gain.value=W[1],$.connect(se),se.connect(C),$.start(b),$.stop(b+.3)});let k=p.createGain();k.gain.value=.6,T.connect(k),k.connect(P),T.connect(Z),yr(T,b,b+.3)}function ri(h,g){if(!Oe||ge||!(h>0))return;let m=Hn(g),b=p.createBufferSource(),E=p.createBiquadFilter(),T=p.createGain();b.buffer=_i,E.type="bandpass",E.frequency.value=1500,E.Q.value=.6,T.gain.setValueAtTime(h,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.045),b.connect(E),E.connect(T),T.connect(P),T.connect(Z),b.start(m),yr(T,m,m+.1)}function Cs(h,g,m){if(!Oe||ge)return;let b=Hn(g),E=p.createBufferSource(),T=p.createBiquadFilter(),C=p.createGain();E.buffer=jr,E.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(h,b+m),C.gain.exponentialRampToValueAtTime(1e-4,b+m+.08),E.connect(T),T.connect(C),C.connect(P),C.connect(Z),E.start(b),E.stop(b+m+.2)}function Dr(h,g,m,b,E,T,C){(C||ze)[h].forEach(function(k){re(k[0],b,g+k[1]*m,k[2]*m*.95),T&&re(k[0]-12,b*.55,g+k[1]*m,k[2]*m*.95,.06,4.2),E&&en(fn(k[0]+12)/ln,b*.5,Math.max(0,g+k[1]*m-p.currentTime),2.2,at)})}function Rx(h,g,m,b,E,T){if(!Xi){let oe=document.querySelector(".lw-weg");Xi=Math.max(4e3,(oe?oe.offsetHeight:0)-innerHeight)}let C=tr<0?0:g-tr,k=Math.abs(C)*Xi,W=C>0;tr=g,Ti=g,De=b?5:g<J.ideen[0]?0:g<J.ring[0]?1:g<J.zuend?2:g<J.linie?3:4,g<J.loesungen-.02?et=0:g>=J.linie&&(et=8),g<J.ideen[0]?Dn=0:g>=J.ring[0]&&(Dn=1),Yn=De===4?_((g-J.linie)/(it-J.linie),0,1):0,_n=f(.84,.97,g),ui+=(T-ui)*(1-Math.exp(-h*4));let $=Math.min(1,ui*1.6);Wt+=($-Wt)*(1-Math.exp(-h*($>Wt?5:.7))),cs&&E<Ve&&(Wt=Math.max(Wt,.7));let se=De===4&&!cs?f(.93,.985,Yn):0;(Math.abs(se-yi)>.03||se===0!=(yi===0))&&(yi=se,He||P.gain.setTargetAtTime(or(),E,.08)),w&&a_(h,E,T),l==="r"?Cx(k,W,E):Na(E)}function Cx(h,g,m){if(De===0||De===2)de!==0&&m>hi&&ct(0),Bn=0;else if(De===1){let E=Math.min(3,Math.floor(Dn*4));E!==Bn&&(Bn=E,ct(E),g&&(re(Kt[E]+12,.05,0,2.8,.25),ae(Kt[E],.12)))}let b=-1;if(De===4&&Yn<.93&&(b=Math.min(31,Math.floor(Yn/.93*32))),b!==Fe){if(b>=0&&g&&m-Me>.05){Me=m;let E=b>>3;E!==Ue&&(Ue=E,ct([0,2,1,0][E]),re([69,72,74,76][E],.06+.012*E,0,2.4,.12),ae($n[E],.22+.06*E)),_t($n[E]+(b%2?12:0),(.05+.05*Yn)*(b%4===0?1.3:1)),b%4===2&&ae($n[E],.08+.12*Yn),b===26&&Cs(.05,0,1.2)}Fe=b}if(De!==4&&(Ue=-1),(De===3||De===5)&&m>hi){Xn+=h;let E=De===3?115:95*(1+1.5*_n);if(Xn>=E&&(Xn=0,m-Me>.07)){Me=m;let T=Si%16,C=1-.65*_n;De===5&&T===0&&Si>0&&(dn=(dn+1)%4,ct(dn),ae(Kt[dn],.2*C),_n<.3&&m-_r>1.7&&(_r=m,Dr(dn,m+.02,.36,.06,!1))),_t(Kt[de]+[0,12,7,12][T%4],De===3?.03+.03*ui:(.035+.045*ui)*C),Si++}}else Xn=0}let Ba="aus",Rp=0,Cp=1;function Px(h){if(!Oe||ge)return;let g=Hn(h),m=p.createBufferSource(),b=p.createBiquadFilter(),E=p.createGain();m.buffer=_i,b.type="bandpass",b.frequency.value=2300,b.Q.value=2.5,E.gain.setValueAtTime(.42,g),E.gain.exponentialRampToValueAtTime(1e-4,g+.06),m.connect(b),b.connect(E),E.connect(P),m.start(g),[[820,.08,.05],[1730,.04,.035]].forEach(function(T){let C=p.createOscillator(),k=p.createGain();C.type="triangle",C.frequency.value=T[0],k.gain.setValueAtTime(T[1],g),k.gain.exponentialRampToValueAtTime(1e-4,g+T[2]),C.connect(k),k.connect(P),C.start(g),C.stop(g+.1)})}function Ix(h){let g=0;for(let m=wn-N;m>h+.012;m-=N)g++;for(let m=1;m<=g;m++)(It-m)%32===0&&jt--;It=Math.max(0,It-g),wn-=g*N}function Ag(h,g,m){if(Ba==="ruhe")return g===0&&de!==0&&ct(0,h),(g===0||g===4)&&ae(38,g?.035:.06,h),g===0&&m%2===0&&(re(57,.02,h,N*11,.5),re(62,.014,h,N*11,.5)),!0;if(Ba==="wirbel"){let b=Rp;g===0&&de!==3&&ct(3,h),g===0||g===4||b>.5&&(g===3||g===6)?ae(36,(g===0?.18:.11)+.14*b,h):b>.7&&ae(36,.05+.5*(b-.7),h),b>.84&&ae(36,.04+.42*(b-.7),h+N/2),_t(36+(g%2?12:0),.04+.05*b,h),b>.25&&(ri(.012+.035*b,h),ri(.008+.025*b,h+N/2));let E=Math.min(3,Math.floor(b*4));if(E!==Ue||g===0&&h-ke>N*3.5){let T=E!==Ue;Ue=E,ke=h,re([67,69,70,72][E],.055+.04*b,h,N*(T&&g?5:7.5),.1),E===3&&(re(60,.045,h,N*7.5,.12),re(55,.045,h,N*7.5,.12))}return!0}if(Ba==="stopp")return g===0&&ae(36,.035,h),!0;if(Ba==="finale"){let b=[2,3,0,1][m],E=Kt[b],T=1.2,C=[.42,0,0,.18,.3,0,.22,.12][g];return g===0&&b!==de&&ct(b,h),C&&Math.abs(h-Li)>.05&&ae(E,C*T,h),g===0&&ae(E-12,.16*T,h),_t(E+(g%2?12:0),.075*T,h),g===0&&(Dr(b,h,N*2,.1,!0,!0),[E+12,E+19,E+24].forEach(function(k){re(k,.04,h,N*7.6,.08,4)})),!0}return!1}function Lx(h,g){let m=Ba;if(h!==m){Ba=h,Ue=-1;{let b=h==="aus"?1:.16;b!==Cp&&(Cp=b,kr())}if(h==="finale"&&(m==="stopp"||m==="wirbel")){let b=N*2,E=g+2*b;li(g),zn(g),It=0,jt=0,wt=!1,wn=E,Wt=Math.max(Wt,.8),Ve=E+8*b,ct(2,g),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(T){re(T[0],T[1],g+.015,b*2.3,.045,T[2])}),ae(41,.42,g+.015),ae(29,.22,g+.015),Px(g+.015),ae(41,.15,g+b),_t(41,.07,g+b),ae(36,.2,g+1.5*b),_t(36,.08,g+1.5*b),ae(36,.25,g+1.75*b),_t(48,.09,g+1.75*b)}else li(g),(h!=="aus"||m!=="finale")&&zn(g),Ix(g)}}function Dx(h){let g=It%8,m=(It>>3)%4;if(g===0&&m===0&&jt++,Ba!=="aus"&&De===5&&Ag(h,g,m)){It++;return}let b=De===0||De===2||De===4&&Yn>.55,E=b?0:m,T=Kt[E],C=Wt,k=1-.7*_n;if(g===0&&E!==de&&ct(E,h),De===0)g===0&&ae(38,.04,h);else if(De===1)g===0&&(ae(T,.07+.1*C,h),re(T+12,.023+.016*Dn,h,N*7,.3)),C>.12&&_t(T+(g%2?12:0),.02+.035*C,h);else if(De===2){let W=f(J.ring[0],J.zuend,Ti);g%2===0&&ae(g%4?45:38,.06+.2*W,h),_t(38+(g%2?12:0),.03+.05*W,h),g===0&&re(57,.04+.03*W,h,N*7,.2)}else if(De===3)g===0?ae(T,.16+.1*C,h):g===4&&ae(T,.07+.06*C,h),_t(T+(g%2?12:0),.03+.04*C,h),g===0&&et>=[1,3,5,7][m]&&Dr(m,h,N*2,.05+.03*C+.004*et,et>=7);else if(De===4){let W=Yn;if(yi<.5){g===0||g===4||W>.5&&(g===3||g===6)?ae(T,(g===0?.2:.12)+.14*W,h):W>.72&&ae(38,.05+.5*(W-.72),h),W>.84&&ae(38,.04+.45*(W-.72),h+N/2),_t(T+(g%2?12:0),.045+.05*W,h),W>.3&&(ri(.012+.035*W,h),ri(.008+.025*W,h+N/2));let $=Math.min(3,Math.floor(W*4));if($!==Ue||g===0&&h-ke>N*3.5){let se=$!==Ue;Ue=$,ke=h,re([69,72,74,76][$],.06+.04*W,h,N*(se&&g?5:7.5),.1),$===3&&(re(64,.05,h,N*7.5,.12),re(57,.05,h,N*7.5,.12))}}}else{let W=(.25+.75*C)*k,$=[.4,0,0,.16,.28,0,.2,0][g],se=jt===1&&wt,oe=Math.abs(h-Li)>.05;$&&oe&&(_n<.6||g===0)&&ae(T,$*W,h),se&&g===0&&ae(T-12,.19*W,h),_n<.6&&oe&&_t(T+(g%2?12:0),(.03+.05*C)*k,h),g===0&&(jt%2===1&&_n<.5?Dr(m,h,N*2,(.05+.05*C)*k,!0,se):re(T+24,(.035+.02*C)*k,h,N*7.5,.25)),jt%2===0&&(g===2||g===5)&&_n<.6&&en(Ze[4+It*3%6],.03*W,Math.max(0,h-p.currentTime),2)}De!==4&&(Ue=-1),It++}let za=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Nl=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],Fx=[69,67,74,76],Ux=[[66,67,71,74],[69,72,74,76]],Sh=[0,7,12,0,7,12,0,7],Pp=[1.4,.8,.85,1.25,.8,.85,1.25,.8],Eh=0;function Ip(h){let g=Math.max(h,wn);for(;g-N>h+.01;)g-=N;if(g-Xe>N*.9){Xe=g;let m=Kt[de]||Kt[0];ae(m>46?m-12:m,.14,g),_t(m+12,.07,g)}}function hs(h,g){let m=p.createBufferSource(),b=p.createBiquadFilter(),E=p.createGain();m.buffer=er(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,E.gain.setValueAtTime(1e-4,h),E.gain.exponentialRampToValueAtTime(g,h+.03),E.gain.exponentialRampToValueAtTime(1e-4,h+1.25),m.connect(b),b.connect(E),E.connect(P),E.connect(Z),m.start(h)}function Nx(h){let g=It%8,m=(It>>3)%4;g===0&&m===0&&jt++,ln!==1&&De!==5&&g===0&&(ln=1,de=-1);let b=De===0||De===2?0:De===4&&Yn>.55?1:m,E=Kt[b],T=Wt,C=1-.7*_n;if(g===0&&b!==de&&ct(b,h),De===0)g===0&&ae(41,.04,h);else if(De===1)g===0&&(ae(E,.07+.1*T,h),re(E+12,.023+.016*Dn,h,N*7,.3),re(E+19,.011+.01*Dn,h,N*7,.4)),T>.12&&_t(E+(g%2?12:0),.02+.035*T,h);else if(De===2){let k=f(J.ring[0],J.zuend,Ti);g%2===0&&ae(g%4?36:41,.06+.2*k,h),_t(41+(g%2?12:0),.03+.05*k,h),g===0&&re(60,.04+.03*k,h,N*7,.2)}else if(De===3)g===0?ae(E,.16+.1*T,h):g===4&&ae(E,.07+.06*T,h),_t(E+[0,12,7,12][g%4],.03+.04*T,h),g===0&&et>=[1,3,5,7][m]&&Dr(m,h,N*2,.05+.03*T+.004*et,et>=7,!1,za);else if(De===4){let k=Yn;g===0||g===4||k>.5&&(g===3||g===6)?ae(E,(g===0?.2:.12)+.14*k,h):k>.72&&ae(36,.05+.5*(k-.72),h),k>.84&&ae(36,.04+.45*(k-.72),h+N/2),_t(E+(g%2?12:0),.045+.05*k,h),k>.3&&(ri(.012+.035*k,h),ri(.008+.025*k,h+N/2));let W=Math.min(3,Math.floor(k*4));if(W!==Ue||g===0&&h-ke>N*3.5){let $=W!==Ue;Ue=W,ke=h,re([67,72,74,76][W],.06+.04*k,h,N*($&&g?5:7.5),.1),W===3&&(re(72,.042,h,N*7.5,.12),re(67,.042,h,N*7.5,.12),re(60,.036,h,N*7.5,.12))}}else{let k=(.25+.75*T)*C,W=[.42,0,0,.14,.28,0,.2,.1][g],$=jt===1&&wt,se=jt%2===1;W&&(_n<.6||g===0)&&ae(E,W*k,h),$&&g===0&&ae(E-12,.19*k,h),_n<.6&&_t(E+[0,12,7,12][g%4],(.03+.05*T)*C,h),g===0&&(_n<.5?(re(E+12,(.026+.02*T)*C,h,N*7.5,.2,4.5),Dr(m,h,N*2,(.05+.05*T)*C,se||$,!se||$,se?za:Nl)):re(E+24,(.035+.02*T)*C,h,N*7.5,.25))}De!==4&&(Ue=-1),It++}function Bx(h,g,m){let b=N*2;if(h==="ring")re(48,.05,0,3.2,.3),re(55,.04,0,3.2,.3),ae(48,.22);else if(h==="muendung")et=Math.max(et,Math.min(8,g+1)),Ip(m);else if(h==="zuenden2")ln=1,li(m),et=0,De=3,It=0,wn=m+.03,ae(29,.28),Dr(0,m+.04,b,.08,!0,!1,za);else if(h==="bruch"){let E=m+2*b;ln=1,li(m),zn(m),De=5,It=0,jt=0,wt=!0,wn=E,Wt=Math.max(Wt,.8),Ve=E+8*b,Ue=-1,yi=0,He||P.gain.setTargetAtTime(or(),m,.015),ct(0,m),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>re(T[0],T[1],m+.015,b*2.3,.045,T[2])),ae(41,.3,m+.015),ae(41,.15,m+b),_t(41,.07,m+b),ae(48,.2,m+1.5*b),_t(48,.08,m+1.5*b),ae(48,.25,m+1.75*b),_t(53,.09,m+1.75*b),Cs(.035,m+.9*b,1.05*b)}else if(h==="werk"){let E=m+2*b;li(m),zn(m),ln=g?Math.pow(2,2/12):1,It=0,jt=0,wt=!0,wn=E,Wt=Math.max(Wt,.7),Ve=E+8*b,ct(0,m),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>re(T[0],T[1],m+.012,b*2.2,.04,T[2])),ae(41,.4,m+.012),ae(29,.2,m+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>en(fn(T[0])/ln,T[1],.015,4.5)),hs(m,.06),ae(36,.14,m+b),ae(36,.19,m+1.5*b),_t(48,.07,m+1.5*b),ae(36,.25,m+1.75*b),_t(48,.09,m+1.75*b),Cs(.03,m+.9*b,1.05*b)}}function zx(h){let g=It%8,m=(It>>3)%4;g===0&&m===0&&jt++;let b=De===0||De===2||De===4&&Yn>.55,E=b?0:m,T=Kt[E],C=Wt,k=1-.7*_n,W=g===0||g===3||g===6;if(g===0&&E!==de&&ct(E,h),De===0)g===0&&ae(38,.04,h);else if(De===1)g===0&&(ae(T,.07+.1*C,h),re(T+12,.022+.015*Dn,h,N*7,.3),re(T+19,.013+.012*Dn,h,N*7,.4)),C>.12&&ho(T,.018+.03*C,h,g);else if(De===2){let $=f(J.ring[0],J.zuend,Ti);W&&ae(38,.06+.2*$,h),ho(38,.03+.045*$,h,g),g===0&&(re(57,.04+.03*$,h,N*7,.2),re(50,.03+.02*$,h,N*7,.2))}else if(De===3){if(g===0?ae(T,.16+.1*C,h):W&&ae(T,.06+.06*C,h),ho(T,.028+.038*C,h,g,et>=5),g===0&&et>=[1,3,5,7][m]){let $=Fx[m];re($,.045+.03*C+.004*et,h,N*7.5,.2,4),re($-12,.03+.015*C,h,N*7.5,.25,4),et>=7&&en(fn($+12)/ln,.03,Math.max(0,h-p.currentTime),2.6,at)}}else if(De===4){let $=Yn;W?ae(T,(g===0?.2:.11)+.14*$,h):$>.72&&ae(38,.05+.5*($-.72),h),$>.84&&ae(38,.04+.45*($-.72),h+N/2),ho(T,.04+.045*$,h,g,$>.4),$>.3&&(ri(.012+.035*$,h),ri(.008+.025*$,h+N/2));let se=Math.min(3,Math.floor($*4));if(se!==Ue||g===0&&h-ke>N*3.5){let oe=se!==Ue;Ue=se,ke=h,re([69,71,74,76][se],.06+.04*$,h,N*(oe&&g?5:7.5),.1),se===3&&(re(69,.05,h,N*7.5,.12),re(62,.05,h,N*7.5,.12))}}else{let $=(.25+.75*C)*k,se=[.44,0,0,.24,0,0,.3,0][g],oe=jt===1&&wt,G=oe||Eh>0;if(se&&(_n<.6||g===0)&&ae(T,se*$,h),g===0&&(oe||C>.5)&&ae(T-12,.17*$,h),_n<.6&&(ho(T,(.03+.045*C)*k,h,g,G||C>.35),C>.3&&g%2&&ri(.008+.02*C,h)),g===0){let Be=Ux[(jt+1)%2][m],vt=(.05+.045*C)*k;_n<.5?(re(Be,vt,h,N*7.6,.16,4),re(Be-12,vt*.6,h,N*7.6,.2,4.2),re(T+12,vt*.5,h,N*7.6,.25,4.5),(G||jt%2===0)&&en(fn(Be+12)/ln,vt*.5,Math.max(0,h-p.currentTime),3,at)):re(T+24,(.035+.02*C)*k,h,N*7.5,.25)}}De!==4&&(Ue=-1),It++}function kx(h,g,m){let b=N*2;if(h==="ring")re(45,.05,0,3.2,.3),re(52,.04,0,3.2,.3),ae(45,.22);else if(h==="muendung")et=Math.max(et,Math.min(8,g+1)),Ip(m);else if(h==="zuenden2")li(m),et=0,De=3,It=0,wn=m+.03,Eh=0,ae(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(E=>re(E[0],E[1],m+.04,b*3.4,.08,4));else if(h==="bruch"){let E=m+2*b;li(m),zn(m),De=5,It=0,jt=0,wt=!0,Eh=0,wn=E,Wt=Math.max(Wt,.8),Ve=E+8*b,Ue=-1,yi=0,He||P.gain.setTargetAtTime(or(),m,.015),ct(0,m),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>re(T[0],T[1],m+.015,b*2.3,.045,T[2])),ae(38,.3,m+.015),_t(50,.06,m+b),_t(57,.075,m+1.5*b),_t(62,.09,m+1.75*b),ri(.03,m+1.5*b),ri(.04,m+1.75*b),Cs(.035,m+.9*b,1.05*b)}else if(h==="werk"){let E=m+2*b;li(m),zn(m),It=0,jt=0,wt=!0,Eh=g?1:0,wn=E,Wt=Math.max(Wt,.7),Ve=E+8*b,ct(0,m),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>re(T[0],T[1],m+.012,b*2.6,.03,T[2])),ae(38,.42,m+.012),ae(26,.24,m+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>en(fn(T[0])/ln,T[1],.015,5)),hs(m,.055),ri(.025,m+1.5*b),ri(.035,m+1.75*b),Cs(.03,m+.8*b,1.15*b)}}let Ei=dt?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;Ei&&!Ei.episch&&(Ei.episch=Ei.sanft);let Lp=J.werk1[0]+.68*(J.werk1[1]-J.werk1[0]),Dp=J.werk2[0]+.68*(J.werk2[1]-J.werk2[0]),ti=0,lr=h=>h>46?h-12:h,Ox=h=>h.map(g=>[g[0]-12,g[1],g[2]]);function Fp(){let h=Ti;if(h<J.werk1[0]-.01?ti=0:h>J.werk2[1]+.012?ti=2:h>J.werk1[1]+.012?ti=h<J.werk2[0]-.01?1:Math.max(1,ti):ti=Math.min(1,ti),De<2)return{m:De,e:0};if(De<4)return{m:2,e:0};if(De===4)return{m:3,e:Yn,halt:Yn>.86};if(ti===0){let g=_((h-it)/(Lp-it),0,1);return{m:4,e:.4+.6*g,halt:g>.9}}if(ti===1){let g=_((h-J.werk1[2])/(Dp-J.werk1[2]),0,1);return g>.08?{m:4,e:.4+.56*g,halt:g>.82}:{m:5,e:0}}return{m:5,e:0}}function ts(h,g,m,b){if(at.length>60){let oe=p?p.currentTime:0;at=at.filter(G=>G.bis>oe)}if(!Oe||ge||!(g>0))return;g*=2.2;let E=Hn(m),T=fn(h),C=Math.max(.3,b||1.2),k=p.createGain(),W=p.createBiquadFilter();k.gain.setValueAtTime(1e-4,E),k.gain.linearRampToValueAtTime(g,E+.014),k.gain.setTargetAtTime(g*.28,E+.014,.32),k.gain.setTargetAtTime(1e-4,E+C,.22),W.type="lowpass",W.Q.value=.3,W.frequency.value=Math.min(1900,T*3.6),W.connect(k),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(oe){let G=p.createOscillator(),Be=p.createGain();G.type=oe[1],G.frequency.value=oe[0],Be.gain.value=oe[2],G.connect(Be),Be.connect(W),G.start(E),G.stop(E+C+1.4)});let $=p.createGain();k.connect($),at.push({g:$,von:E,bis:E+C+1.4});let se=p.createGain();se.gain.value=.55,$.connect(se),se.connect(P),$.connect(Z)}function fs(h,g,m,b,E,T,C){let k=N*2;h.forEach(function(W){let $=g+W[1]*k,se=W[2]*k*.95;b===1?ts(W[0],m,$,se+.4):re(W[0],m,$,se,.07,C),E&&re(W[0]-12,m*E,$,se,.06,4.2),T&&en(fn(W[0]+12)/ln,m*T,Math.max(0,$-p.currentTime),2.2,at)})}function Hx(h){let g=It%8,m=(It>>3)%8,b=m%4;g===0&&m===0&&jt++;let E=Fp(),T=Wt,C=1-.7*_n,k=l==="v",W=De===5?Ei.hub:1;ln!==W&&g===0&&(ln=W,de=-1);let $=E.m<2?0:E.halt?Ei.dom:(E.m===4||E.m===3&&E.e>.6?Ei.epischF:Ei.sanftF)[b],se=Kt[$],oe=lr(se);if(g===0&&$!==de&&ct($,h),g===0){let G=E.m<2?1:E.m===2?.85:E.m===3?.9+.25*E.e:E.m===4?.6+.55*E.e:.42;Math.abs(G-Pn)>.04&&(Pn=G,kr(E.m===5?.5:1.1))}if(E.m===0)g===0&&ae(oe,.04,h);else if(E.m===1)g===0&&(ae(oe,.06+.08*T,h),re(se+12,.02+.014*Dn,h,N*7,.3),re(se+19,.01+.01*Dn,h,N*7,.4));else if(E.m===2||E.m===5){let G=E.m===2&&De===3,Be=E.m===5?.5*C:De===2?1.1:.74+.035*et,vt=(.5+.5*T)*Be;g===0&&(re(se+12,.022*vt,h,N*7.6,.3,3.6),G&&ae(oe,(.05+.07*T)*Be,h),k?fs(Ei.sanft[m],h,(.044+.03*T)*Be,0,0,G&&et>=4?.4:0,3.2):fs(Ei.sanft[m],h,(.052+.03*T)*Be,1,0,0)),k?(T>.1||G)&&_t(se+[0,7,12,7,12,7,12,7][g],(.012+.028*T)*Be,h):(g%2===0&&Ei.tasten[$].forEach(tn=>ts(tn,(.014+.012*T)*Be*(g===0?1.2:.85),h,N*1.8)),G&&et>=4&&T>.1&&_t(se+(g%2?12:0),(.008+.02*T)*Be,h))}else if(E.m===3){let G=E.e,Be=(.5+.5*T)*(1.15+.5*G),vt=1-f(.15,.55,G);g===0||g===4||G>.6&&(g===3||g===6)?ae(oe,((g===0?.1:.06)+.16*G)*Be,h):E.halt&&ae(oe,(.05+.5*(G-.72))*Be,h),G>.93&&ae(oe,(.04+.45*(G-.72))*Be,h+N/2),_t(se+(g%2?12:0),(.028+.06*G)*Be,h),G>.5&&(ri((.008+.03*G)*Be,h),G>.8&&ri((.006+.02*G)*Be,h+N/2)),!k&&g%2===0&&!E.halt&&Ei.tasten[$].forEach(tn=>ts(tn,.02*Be*(g===0?1.2:.85),h,N*1.8)),g===0&&(re(se+12,(.03+.03*G)*Be,h,N*7.6,.25,4),E.halt?Ei.halt.forEach((tn,kn)=>re(tn,(.045+.04*G)*Be*(kn===2?1:.8),h,N*7.6,.1)):k?(vt>.05&&fs(Ei.sanft[m],h,(.04+.025*T)*vt,0,0,0,3.2),G>.6?fs(Ei.episch[b],h,(.03+.05*G)*Be,0,.5,0):G>.3?fs(Ox(Ei.episch[b%2]),h,(.036+.04*G)*Be,0,0,0,4):b%2===0&&fs([[50,0,1],[55,1,3]],h,(.034+.03*G)*Be,0,0,0,4)):(fs(Ei.sanft[m],h,.056*Be,1,0,0),G>.45?fs(Ei.sanft[m],h,(.02+.05*G)*Be,0,G>.7?.5:0,0):G>.12&&fs([[Ei.sanft[m][0][0]-12,0,2]],h,(.03+.03*G)*Be,0,0,0,4)))}else{let G=E.e,Be=jt===1&&wt,vt=(.3+.7*T)*(.6+G),tn=[1,0,0,G>.45?.45:0,.6,0,G>.45?.5:0,G>.7?.3:0][g];E.halt?(ae(oe,(g===0?.2:.06+.3*(G-.5))*vt,h),G>.93&&ae(oe,(.05+.3*(G-.5))*vt,h+N/2)):tn&&ae(oe,.34*tn*vt,h),g===0&&(Be||G>.7)&&oe-12>=28&&ae(oe-12,.16*vt,h),_t(se+(g%2?12:0),(.03+.05*G)*vt,h),G>.55&&_t(se+12+[0,7,12,7][g%4],(.018+.03*G)*vt,h),G>.8&&_t(se+(g%2?0:12),(.02+.03*G)*vt,h+N/2),G>.6&&(g%2&&ri((.01+.03*G)*vt,h),G>.85&&ri((.008+.02*G)*vt,h+N/2)),!k&&g%2===0&&Ei.tasten[$].forEach(kn=>ts(kn,.02*vt,h,N*1.8)),g===0&&(re(se+12,(.026+.02*G)*vt,h,N*7.6,.2,4.5),E.halt?Ei.halt.forEach((kn,cr)=>{re(kn,(.045+.035*G)*vt,h,N*7.6,.1),cr===2&&re(kn+12,(.03+.03*G)*vt,h,N*7.6,.1)}):fs(Ei.episch[m],h,(.05+.05*G)*vt,0,Be||G>.5?.55:0,Be||G>.66?.5:0))}It++}function Vx(h,g,m){let b=N*2,E=Ei.klang,T=lr(Kt[0]);h==="ring"?(li(m),zn(m),It=0,jt=0,wn=m+.03,ct(0,m),Ei.tasten&&E.slice(0,6).forEach((C,k)=>ts(C,.034,m+.03+k*.09,3)),E.slice(0,6).forEach((C,k)=>re(C,(.06-.004*k)*(Ei.tasten?.6:1),m+.02+k*.06,b*4.5,.35,3.8)),ae(T,.28,m+.02)):h==="muendung"?(et=Math.max(et,Math.min(8,g+1)),Ip(m)):h==="zuenden2"?(ln=1,li(m),zn(m),et=0,De=3,It=0,jt=0,wn=m+.03,ct(0,m),ae(T,.24,m+.02),re(E[0],.042,m+.02,b*4,.12,4),re(E[1],.03,m+.02,b*4,.12,4)):h==="bruch"?(li(m),zn(m),ln=Ei.hub,De=5,ti=0,It=0,jt=0,wt=!0,wn=m+.02,Wt=Math.max(Wt,.8),Ve=m+8*b,Ue=-1,yi=0,He||P.gain.setTargetAtTime(or(),m,.015),ct(0,m),[[E[0],.034,5.5],[E[1],.024,5],[E[2],.032,5],[E[3],.026,4.5],[E[4],.024,4]].forEach(C=>re(C[0],C[1],m+.015,b*3.2,.045,C[2])),T-12>=28&&ae(T-12,.2,m+.015),hs(m,.04)):h==="werk"&&(li(m),zn(m),ti=g+1,It=0,jt=0,wt=!1,wn=m+4*b,Ve=0,Pn=.42,kr(.45),ct(0,m),E.forEach((C,k)=>re(C,[.042,.03,.042,.034,.034,.04,.034,.03,.034][k],m+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][k])),ae(T,.46,m+.012),T-12>=28&&ae(T-12,.26,m+.012),Ei.glocken.forEach((C,k)=>en(fn(C)/ln,[.09,.075,.065,.05][k],.015,5)),hs(m,.065))}let di=!nt&&!Nt?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:za.concat(Nl)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},Up=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],uo=-99;function Np(h,g,m,b,E){let T=di.tasten[h],C=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][g],k=m*(g===0?1.25:g===4?1.1:.8);ts(C,k,b,N*2.4),E>0&&ts(C+12,k*E*.7,b,N*2)}function Rg(h,g,m,b,E){let T=Up[g%4][m];if(T<0||!(b>0))return;let C=di.tasten[h],k=[C[0]+24,C[1]+24,C[2]+24,C[0]+36,C[1]+36][T];en(fn(k)/ln,b,Math.max(0,E-p.currentTime),2.6,at),ts(k-12,b*(m%4===0?.55:.4),E,N*3)}function Gx(h,g){let m=Math.max(g,wn);for(;m-N>g+.01;)m-=N;if(m<Xe+N*.9&&(m=Xe+N),m>g+N*6)return;Xe=m;let b=di.lsg[Math.max(0,Math.min(7,h))],E=Math.max(0,m-p.currentTime);ts(b,.09,m,1.7),ts(b-12,.04,m,1.5),en(fn(b+12)/ln,.075,E,3.2),en(fn(b+19)/ln,.028,E+N,2.4),h>=7&&en(fn(b+24)/ln,.03,E+2*N,3.2),ae(lr(Kt[de]||Kt[0]),.06,m)}function Wx(h){let g=It%8,m=(It>>3)%8,b=m%4;g===0&&m===0&&jt++;let E=Fp(),T=Wt,C=1-.7*_n,k=De===5?di.hub:1;ln!==k&&g===0&&(ln=k,de=-1);let W=E.m===3&&E.e>.55,$=E.m<2?0:E.halt||W?di.dom:di.folge[b],se=Kt[$],oe=lr(se);if(g===0&&$!==de&&ct($,h),g===0){let G=E.m<2?.5:E.m===2?.3:E.m===3?.3+.25*E.e:E.m===4?.32+.28*E.e:.1;Math.abs(G-Pn)>.03&&(Pn=G,kr(E.m===5?.5:1.1))}if(E.m===0)g===0&&ae(oe,.04,h);else if(E.m===1)g===0&&(ae(oe,.05+.07*T,h),re(se+12,.018+.012*Dn,h,N*7,.3,3.4)),g%2===0&&Dn>.3&&ts(di.tasten[0][(g>>1)%3],.01+.014*Dn,h,N*2.4);else if(E.m===2){let G=De===3,Be=G?.82+.04*et:.9,vt=(.6+.4*T)*Be;Np($,g,(.02+.012*T)*Be,h,0),g===0&&(re(se+12,.02*vt,h,N*7.6,.3,3.4),G&&ae(oe,(.05+.06*T)*Be,h),fs(di.mel[m],h,(.056+.028*T)*Be,di.wie,di.wie?G&&et>=4?.35:0:G&&et>=6?.4:0,di.wie||G&&et>=3?.4:.22,3.2)),G&&et>=2&&_t(se+(g%2?12:0),(.006+.004*et+.016*T)*Be,h),G&&et>=5&&g===4&&ae(oe,.045*Be,h)}else if(E.m===3){let G=E.e,Be=(.55+.45*T)*(1.15+.75*G)*(di.wie?1.35:1);if(g===0||g===4||G>.5&&(g===3||g===6)?ae(oe,((g===0?.12:.07)+.16*G)*Be,h):G>.72&&ae(oe,(.04+.5*(G-.72))*Be,h),G>.86&&ae(oe,(.04+.45*(G-.72))*Be,h+N/2),_t(se+(g%2?12:0),(.03+.06*G)*Be,h),G>.4&&_t(se+12+[0,7,12,7][g%4],(.012+.035*G)*Be,h),G>.82&&_t(se+(g%2?0:12),(.02+.03*G)*Be,h+N/2),G>.3&&(ri((.01+.03*G)*Be,h),G>.6&&ri((.006+.022*G)*Be,h+N/2)),Np($,g,(.022+.014*G)*Be,h,G>.3?G:0),!W)g===0&&(re(se+12,(.03+.03*G)*Be,h,N*7.6,.25,3.8),fs(di.mel[m],h,(.06+.04*G)*Be,di.wie,di.wie?0:.3+.5*G,.4,3.4),di.wie&&G>.15&&fs(di.mel[m],h,(.02+.07*G)*Be,0,G>.35?.5:0,0,3.4));else{let vt=Math.min(3,Math.floor((G-.55)/.45*4));if(vt!==Ue||g===0&&h-ke>N*3.5){let tn=vt!==Ue,kn=N*(tn&&g?5:7.5),cr=di.steig[vt];Ue=vt,ke=h,re(cr,(.065+.045*G)*Be,h,kn,.1),re(cr-12,(.04+.03*G)*Be,h,kn,.1,4.2),tn&&en(fn(cr+12)/ln,.04,Math.max(0,h-p.currentTime),2.4,at),vt>=2&&re(di.halt[0]-12,.04*Be,h,kn,.12,4),vt===3&&di.halt.forEach(m_=>re(m_,.044*Be,h,kn,.12))}}}else if(E.m===4){let G=E.e,Be=jt===1&&wt,vt=(.3+.7*T)*(.75+1.25*G),tn=[1,0,0,G>.45?.45:0,.6,0,G>.45?.5:0,G>.7?.3:0][g];E.halt?(ae(oe,(g===0?.2:.06+.3*(G-.5))*vt,h),G>.93&&ae(oe,(.05+.3*(G-.5))*vt,h+N/2)):tn&&ae(oe,.34*tn*vt,h),g===0&&(Be||G>.7)&&oe-12>=28&&ae(oe-12,.16*vt,h),_t(se+(g%2?12:0),(.03+.05*G)*vt,h),G>.55&&_t(se+12+[0,7,12,7][g%4],(.018+.03*G)*vt,h),G>.8&&_t(se+(g%2?0:12),(.02+.03*G)*vt,h+N/2),G>.6&&(g%2&&ri((.01+.03*G)*vt,h),G>.85&&ri((.008+.02*G)*vt,h+N/2)),E.halt||Np($,g,.026*vt,h,.7),g===0&&(re(se+12,(.02+.014*G)*vt,h,N*7.6,.2,3.6),E.halt?di.halt.forEach((kn,cr)=>{re(kn,(.045+.035*G)*vt,h,N*7.6,.1),cr===2&&re(kn+12,(.03+.03*G)*vt,h,N*7.6,.1)}):fs(di.mel[m],h,(.052+.05*G)*vt,0,Be||G>.5?.55:.25,Be||G>.66?.5:.28))}else{let G=f(0,8*N,h-uo),Be=(.62+.38*T)*C*(.4+.6*G);Rg($,m,g,.085*Be,h),g===0&&(re(se+12,.019*Be,h,N*7.6,.4,3.2),ts(di.tasten[$][0],.032*Be,h,N*6),ts(di.tasten[$][2],.022*Be,h,N*6))}W||(Ue=-1),It++}function qx(h,g,m){let b=N*2,E=di.klang,T=lr(Kt[0]);h==="ring"?(li(m),zn(m),It=0,jt=0,wn=m+2*b,ct(0,m),E.slice(1,8).forEach((C,k)=>ts(C,(di.wie?.05:.04)+.003*k,m+.03+k*.085,3.2)),en(fn(E[8])/ln,.055,.03+7*.085,3.4),E.slice(0,5).forEach((C,k)=>re(C,.034-.003*k,m+.02+k*.06,b*4,.35,3.6)),ae(T,.26,m+.02)):h==="muendung"?(et=Math.max(et,Math.min(8,g+1)),Gx(g,m)):h==="zuenden2"?(ln=1,li(m),zn(m),et=0,De=3,It=0,jt=0,wn=m+.03,ct(0,m),ae(T,.22,m+.02),re(E[0],.036,m+.02,b*4,.12,3.8),re(E[1],.026,m+.02,b*4,.12,3.8)):h==="bruch"?(li(m),zn(m),ln=di.hub,De=5,ti=0,It=0,jt=0,wt=!0,wn=m+.02,Wt=Math.max(Wt,.8),Ve=m+8*b,Ue=-1,yi=0,He||P.gain.setTargetAtTime(or(),m,.015),ct(0,m),[[E[0],.034,5],[E[1],.024,4.6],[E[2],.032,4.6],[E[3],.026,4.2],[E[4],.024,4]].forEach(C=>re(C[0],C[1],m+.015,b*3.2,.045,C[2])),T-12>=28&&ae(T-12,.2,m+.015),hs(m,.04)):h==="werk"&&(li(m),zn(m),ti=g+1,It=0,jt=0,wt=!1,wn=m+2*b,Ve=0,uo=m,Pn=.1,kr(.45),ct(0,m),E.forEach((C,k)=>re(C,[.04,.028,.04,.034,.034,.04,.034,.03,.034][k],m+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][k])),ae(T,.46,m+.012),T-12>=28&&ae(T-12,.26,m+.012),di.glocken.forEach((C,k)=>en(fn(C)/ln,[.09,.075,.065,.05][k],.015,5)),hs(m,.065))}let Cg=Math.pow(2,2/12);function Xx(h,g){let m=Math.max(g,wn);for(;m-N>g+.01;)m-=N;if(m<Xe+N*.9&&(m=Xe+N),m>g+N*6)return;Xe=m;let b=di.lsg[Math.max(0,Math.min(7,h))],E=Math.max(0,m-p.currentTime);re(b,.062,m,.9,.025,5),re(b-12,.03,m,.8,.03,4.4),en(fn(b+12)/ln,.07,E,2.8),h>=7&&en(fn(b+19)/ln,.03,E+N,2.6),ae(lr(Kt[de]||Kt[0]),.09,m)}function Zx(h){let g=It%8,m=(It>>3)%8,b=m%4;g===0&&m===0&&jt++;let E=Fp(),T=Wt,C=1-.7*_n,k=De===5&&ti>=2?Cg:1;ln!==k&&g===0&&(ln=k,de=-1);let W=De===4&&Yn>.55,$=De===5&&E.m===4&&E.halt,se=De===0||De===2?0:W||$?1:b,oe=Kt[se];if(g===0&&se!==de&&ct(se,h),g===0){let G=De<4?.45:De===4?.4+.22*Yn:E.m===4?.34+(bt?.32:.22)*E.e:.12;Math.abs(G-Pn)>.03&&(Pn=G,kr(E.m===5?.5:1.1))}if(De===0)g===0&&ae(41,.04,h);else if(De===1)g===0&&(ae(oe,.07+.1*T,h),re(oe+12,.023+.016*Dn,h,N*7,.3),re(oe+19,.011+.01*Dn,h,N*7,.4)),T>.12&&_t(oe+(g%2?12:0),.02+.035*T,h);else if(De===2){let G=f(J.ring[0],J.zuend,Ti);g%2===0&&ae(g%4?36:41,.06+.2*G,h),_t(41+(g%2?12:0),.03+.05*G,h),g===0&&re(60,.04+.03*G,h,N*7,.2)}else if(De===3){let G=.86+.035*et;g===0?ae(oe,(.14+.1*T)*G,h):g===4&&ae(oe,(.06+.06*T)*G,h),_t(oe+[0,12,7,12][g%4],(.028+.04*T)*G,h),g===0&&(re(oe+12,.02*G,h,N*7.5,.25,3.6),Dr(b,h,N*2,(.056+.03*T)*G,m===0||et>=3,bt&&et>=6,za))}else if(De===4){let G=Yn,Be=bt?1.08+.32*G:1;g===0||g===4||G>.5&&(g===3||g===6)?ae(oe,((g===0?.2:.12)+.14*G)*Be,h):G>.72&&ae(36,(.05+.5*(G-.72))*Be,h),G>.84&&ae(36,(.04+.45*(G-.72))*Be,h+N/2),_t(oe+(g%2?12:0),(.045+.05*G)*Be,h),G>.3&&(ri(.012+.035*G,h),ri(.008+.025*G,h+N/2)),bt&&G>.4&&_t(oe+12+[0,7,12,7][g%4],(.018+.04*G)*Be,h+N/2);let vt=Math.min(3,Math.floor(G*4));if(vt!==Ue||g===0&&h-ke>N*3.5){let tn=vt!==Ue,kn=N*(tn&&g?5:7.5),cr=[67,72,74,76][vt];Ue=vt,ke=h,re(cr,(.06+.04*G)*Be,h,kn,.1),bt&&(re(cr-12,(.04+.03*G)*Be,h,kn,.1,4.4),vt>=1&&re(48,.04*Be,h,kn,.12,4.6),tn&&ae(36,.3*Be,h)),vt===3&&(re(72,.042*Be,h,kn,.12),re(67,.042*Be,h,kn,.12),re(60,.036*Be,h,kn,.12),bt&&re(79,.03*Be,h,kn,.12))}}else if(E.m===4){let G=E.e,Be=jt===1&&wt&&m<4,vt=m<4,tn=(.3+.7*T)*C*(bt?.82+.78*G:.72+.62*G),kn=[.42,0,0,G>.5?.22:.14,.28,0,.2,G>.7?.24:.1][g];$?(ae(36,(g===0?.22:.06+.34*(G-.5))*tn,h),(G>.93||bt)&&ae(36,(.04+.3*(G-.5))*tn,h+N/2)):kn&&ae(oe,kn*1.1*tn,h),g===0&&!$&&(Be||G>.7||bt)&&ae(oe-12,.17*tn,h),_t(oe+[0,12,7,12][g%4],(.03+.05*G)*tn,h),G>(bt?.5:.62)&&_t(oe+12+[0,7,12,7][g%4],(.016+.03*G)*tn,h+N/2),G>.6&&(g%2&&ri((.01+.03*G)*tn,h),G>.85&&ri((.008+.02*G)*tn,h+N/2)),g===0&&(re(oe+12,(.026+.02*G)*tn,h,N*7.5,.2,4.5),bt&&re(oe+19,(.014+.014*G)*tn,h,N*7.5,.25,4.2),$?([60,64,67].forEach(cr=>re(cr,(.045+.035*G)*tn,h,N*7.5,.1)),re(76,(.03+.03*G)*tn,h,N*7.5,.1),bt&&re(79,(.024+.02*G)*tn,h,N*7.5,.1)):Dr(b,h,N*2,(.05+.042*G)*tn,vt||Be,!vt||Be||bt&&G>.5,vt?za:Nl))}else{let G=f(0,8*N,h-uo),Be=(.62+.38*T)*C*(.4+.6*G);Rg(se,m,g,(bt?.078:.068)*Be,h),g===0&&(re(oe+12,.021*Be,h,N*7.6,.4,3.2),re(oe+24,.011*Be,h,N*7.6,.5,3.2))}De!==4&&(Ue=-1),It++}function Yx(h,g,m){let b=N*2;if(h==="ring")di.klang.slice(0,6).forEach((E,T)=>ts(E,.034,m+.03+T*.09,3)),di.klang.slice(0,6).forEach((E,T)=>re(E,(.05-.004*T)*.7,m+.02+T*.06,b*4,.35,3.8)),ae(41,.26,m+.02);else if(h==="muendung")et=Math.max(et,Math.min(8,g+1)),Xx(g,m);else if(h==="zuenden2")ln=1,li(m),zn(m),et=0,De=3,It=0,jt=0,wn=m+.03,Wt=Math.max(Wt,.7),Ve=m+4*b,ae(29,.28,m+.02);else if(h==="bruch"){let E=m+(bt?4:2)*b;if(ln=1,li(m),zn(m),De=5,ti=0,It=0,jt=0,wt=!0,wn=E,Wt=Math.max(Wt,bt?.85:.8),Ve=E+8*b,Ue=-1,yi=0,He||P.gain.setTargetAtTime(or(),m,.015),ct(0,m),!bt)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>re(T[0],T[1],m+.015,b*2.3,.045,T[2])),ae(41,.3,m+.015),ae(41,.15,m+b),_t(41,.07,m+b),ae(48,.2,m+1.5*b),_t(48,.08,m+1.5*b),ae(48,.25,m+1.75*b),_t(53,.09,m+1.75*b),Cs(.035,m+.9*b,1.05*b);else{Pn=.66,kr(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(C=>re(C[0],C[1],m+.015,b*1.8,.045,C[2])),ae(41,.34,m+.015),ae(29,.22,m+.015),hs(m,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(C){let k=m+C[1]*b;re(C[0],C[3],k,C[2]*b*.95,.04,4.6),re(C[0]-12,C[3]*.6,k,C[2]*b*.95,.05,4.6),ae(C[0]===60?36:41,.2+.06*C[1],k),_t(C[0]-24,.07,k)}),re(53,.04,m+2*b,b*.95,.05,5),re(41,.04,m+2*b,b*.95,.05,5.5);let T=m+3*b;ct(1,T),re(72,.09,T,b*.98,.04,4.4),re(60,.05,T,b*.98,.05,4.6),[36,48,55,64].forEach(C=>re(C,.04,T,b*.98,.05,5));for(let C=0;C<4;C++)ae(36,.14+.07*C,T+C*N/2),_t(36+(C%2?12:0),.06+.012*C,T+C*N/2);Cs(.04,T+.05,b*.9)}}else h==="werk"&&(li(m),zn(m),ti=g+1,ln=g?Cg:1,It=0,jt=0,wt=!1,wn=m+2*b,Ve=0,uo=m,Pn=.12,kr(.45),ct(0,m),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(E=>re(E[0],E[1]*(bt?1.12:1),m+.012,b*2.6,.04,E[2])),ae(41,.42,m+.012),ae(29,.22,m+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(E=>en(fn(E[0])/ln,E[1],.015,4.5)),hs(m,.06))}let Mr=ye?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:za.concat(Nl)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][xn-1]:null;function zr(h,g,m){let b=Mr.pc[h],E=[];for(let T=g;T<=m;T++)b.indexOf((T%12+12)%12)>=0&&E.push(T);return E}function Pg(h,g,m,b){let E=Mr.pc[h];return zr(h,g,m).filter(T=>T>=50||(T%12+12)%12===E[0]||(T%12+12)%12===E[2]).slice(0,b)}function ds(h,g,m,b,E){if(at.length>80){let tn=p?p.currentTime:0;at=at.filter(kn=>kn.bis>tn)}if(!Oe||ge||!(g>0))return;g*=1.5;let T=Hn(m),C=fn(h),k=E||.25,W=Math.max(.4,b||2),$=p.createGain();$.gain.setValueAtTime(1e-4,T),$.gain.linearRampToValueAtTime(g,T+k),$.gain.setTargetAtTime(1e-4,T+W,.4);let se=p.createBiquadFilter();se.type="lowpass",se.frequency.value=Math.min(2800,C*5),se.Q.value=.3;let oe=p.createBiquadFilter();oe.type="peaking",oe.frequency.value=780,oe.Q.value=1.4,oe.gain.value=7;let G=p.createBiquadFilter();G.type="peaking",G.frequency.value=1180,G.Q.value=1.8,G.gain.value=5,se.connect(oe),oe.connect(G),G.connect($),(u?[-7,7]:[-10,0,10]).forEach(function(tn){let kn=p.createOscillator(),cr=p.createGain();kn.type="sawtooth",kn.frequency.value=C,kn.detune.value=tn,cr.gain.value=u?.5:.36,kn.connect(cr),cr.connect(se),kn.start(T),kn.stop(T+W+1.8)});let Be=p.createGain();$.connect(Be),at.push({g:Be,von:T,bis:T+W+1.8});let vt=p.createGain();vt.gain.value=.45,Be.connect(vt),vt.connect(P),Be.connect(Z)}function br(h,g){if(!Oe||ge||!(h>0))return;h*=1.5;let m=Hn(g),b=p.createOscillator(),E=p.createGain();b.type="sine",b.frequency.value=fn(Mr?Mr.tr:29),E.gain.setValueAtTime(1e-4,m),E.gain.exponentialRampToValueAtTime(h,m+.006),E.gain.exponentialRampToValueAtTime(1e-4,m+.95);let T=p.createGain();T.gain.value=.3,b.connect(E),E.connect(P),E.connect(T),T.connect(Z),b.start(m),b.stop(m+1);let C=p.createBufferSource(),k=p.createBiquadFilter(),W=p.createGain();C.buffer=Qr,k.type="lowpass",k.frequency.value=520,k.Q.value=.6,W.gain.setValueAtTime(h*.9,m),W.gain.exponentialRampToValueAtTime(1e-4,m+.28),C.connect(k),k.connect(W),W.connect(P),W.connect(T),C.start(m),yr(E,m,m+1),yr(W,m,m+.3)}function ns(h,g,m,b){if(!Oe||ge||!(h>0))return;let E=Hn(g),T=m||2.6,C=p.createBufferSource(),k=p.createBiquadFilter(),W=p.createBiquadFilter(),$=p.createGain();C.buffer=jr,C.loop=!0,k.type="highpass",k.frequency.value=3e3,W.type="lowpass",W.frequency.value=8e3,$.gain.setValueAtTime(1e-4,E),b?($.gain.exponentialRampToValueAtTime(h,E+b),$.gain.exponentialRampToValueAtTime(1e-4,E+b+.08)):($.gain.exponentialRampToValueAtTime(h,E+.012),$.gain.exponentialRampToValueAtTime(1e-4,E+T)),C.connect(k),k.connect(W),W.connect($),$.connect(P),$.connect(Z),C.start(E),C.stop(E+(b?b+.2:T+.1)),yr($,E,E+(b||T))}function ka(h,g,m,b){if(!Oe||ge||!(g>0))return;g*=2;let E=Hn(m),T=fn(h),C=p.createGain(),k=p.createBiquadFilter();C.gain.setValueAtTime(1e-4,E),C.gain.exponentialRampToValueAtTime(g,E+.006),C.gain.exponentialRampToValueAtTime(g*.25,E+.11),C.gain.exponentialRampToValueAtTime(1e-4,E+N*.9),k.type="lowpass",k.Q.value=2,k.frequency.value=Math.min(3e3,500+2400*(b||.3)),k.connect(C),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(se){let oe=p.createOscillator(),G=p.createGain();oe.type=se[0],oe.frequency.value=T,oe.detune.value=se[1],G.gain.value=se[2],oe.connect(G),G.connect(k),oe.start(E),oe.stop(E+N+.1)});let W=p.createGain();W.gain.value=.5,C.connect(W),W.connect(P);let $=p.createGain();$.gain.value=.5,C.connect($),$.connect(Z),yr(C,E,E+N)}function Ig(h,g,m){let b=p.createBufferSource(),E=p.createBiquadFilter(),T=p.createGain();b.buffer=jr,b.loop=!0,E.type="bandpass",E.frequency.value=1500,E.Q.value=.5,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(m,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.06),b.connect(E),E.connect(T),T.connect(P),T.connect(Z),b.start(h),b.stop(g+.15)}function Kx(h,g){let m=wn;for(;m-N>g+.14;)m-=N;for(;m<g+.14;)m+=N;if(m<Xe+2*N&&(m=Xe+2*N),m>g+6*N)return;Xe=m;let b=Math.max(0,It+Math.round((m-wn)/N)),E=De===3?(b>>3)%4:de>=0&&de<4?de:0,T=zr(E,55,86),C=T[Math.min(T.length-1,h)],k=Kt[E],W=Mr.stil;Ig(g,m,.028+.004*h),ae(lr(k),.1+.01*h,m),W!=="weite"&&br(.08+.012*h,m),ds(C,.05+.004*h,m,N*6,.03),ds(C-12,.024,m,N*6,.05),re(C,.03+.003*h,m,N*3,.05,3),W==="trailer"&&re(lr(k)+12,.05,m,N*2.5,.03,3.4),W==="puls"&&(ka(C,.05,m,.6),ka(C-12,.035,m+N,.4)),hs(m,.012+.002*h)}function ho(h,g,m,b,E,T){let C=Mr.stil;if(C==="trailer")_t(b+12+Sh[g],E*Pp[g],h),T&&_t(b+12+Sh[g],E*.5,h+N/2);else if(C==="puls"){let k=zr(m,57,76),W=.25+Math.min(.45,E*8);ka(k[[0,1,2,1,3,2,1,2][g]%k.length],E*(g%4===0?1.25:1),h,W),T&&ka(k[[2,3,1,3,4,3,2,0][g]%k.length],E*.7,h+N/2,W)}else C==="weite"?(_t(b+[12,19,24,19][g%4],E*.9,h),T&&g%2===0&&_t(b+24,E*.4,h+N/2)):(_t(b+[0,12,7,12][g%4],E,h),T&&_t(b+12+[0,7,12,7][g%4],E*.55,h+N/2))}function Lg(h,g,m,b,E){let T=N*2;Mr.mel[h%8].forEach(function(C){let k=g+C[1]*T,W=C[2]*T*.95,$=C[0]+Mr.okt;re($,m,k,W,.06,Mr.hf),b&&re($-12,m*b,k,W,.06,4.2),E&&re($+12,m*E,k,W,.08,3),Mr.stil==="puls"&&E&&ka(C[0],m*.5,k,.5)})}function $x(h,g,m,b,E,T){let C=.8+.03*et,k=lr(E);if(g===0?ae(k,(.12+.08*T)*C,h):g===4&&et>=2&&ae(k,(.05+.05*T)*C,h),et>=4&&g===0&&br(.08*C,h),et>=6&&g===4&&br(.05*C,h),ho(h,g,b,E,(.012+.0035*et+.014*T)*C,et>=5),et>=6&&g%2&&ri(.008+.002*et,h),g===0){let W=zr(b,55,86),$=Math.min(et,u?3:6);for(let se=Math.max(0,et-$);se<et;se++)ds(W[Math.min(W.length-1,se)],.012+.0015*et,h,N*7.6,.2);re(E+12,.018*C,h,N*7.5,.25,3.4),Lg(m,h,(.042+.022*T)*C,et>=7?.4:0,0)}}function Jx(h,g,m){let b=Mr.dom,E=Kt[b],T=lr(E),C=1+.7*m,k=Mr.stil;if((g%2===0||m>.35)&&ae(T,((g===0?.16:g%2?.05:.09)+.14*m)*C,h),m>.62&&ae(T,(.03+.3*(m-.62))*C,h+N/2),m>.86&&(ae(T,(.03+.3*(m-.62))*C,h+N/4),ae(T,(.03+.3*(m-.62))*C,h+3*N/4)),(g===0||m>.3&&g===4||m>.7&&g%2===0)&&br((.1+.14*m)*C,h),_t(E+(g%2?12:0),(.03+.05*m)*C,h),m>.3&&_t(E+12+[0,7,12,7][g%4],(.014+.035*m)*C,h+N/2),k==="puls"){let $=zr(b,57,76);ka($[g%$.length],(.02+.04*m)*C,h,.3+.6*m),m>.4&&ka($[(g+2)%$.length],(.015+.03*m)*C,h+N/2,.3+.6*m)}m>.25&&(ri((.008+.03*m)*C,h),m>.55&&ri((.006+.022*m)*C,h+N/2));let W=Math.min(3,Math.floor(m*4));if(W!==Ue||g===0&&h-ke>N*3.5){let $=W!==Ue,se=N*($&&g?5:7.5),oe=Mr.steig[W];Ue=W,ke=h,re(oe,(.055+.04*m)*C,h,se,.08,3.6),re(oe-12,(.035+.03*m)*C,h,se,.08,4),$&&(ae(T,.22*C,h),br(.16*C,h))}g===0&&(zr(b,55,84).slice(0,u?3:6).forEach(($,se)=>ds($,(.014+.03*m)*(1-.06*se),h,N*7.8,.15)),re(E,(.03+.03*m)*C,h,N*7.6,.1,4.2),m>.5&&ns(.008+.045*(m-.5),h,0,N*7.9))}function Qx(h,g,m,b,E,T){let C=Kt[b],k=lr(C),W=Mr.stil,$=(.6+.4*Wt)*(1.05+.6*E)*(T?1.2:1),se=W==="puls"?[1,0,.75,0,1,0,.75,0]:W==="trailer"?[1,0,0,.6,0,0,.8,0]:W==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];se[g]&&br(.16*se[g]*$,h),W==="trailer"&&E>.7&&g===7&&(br(.07*$,h),br(.1*$,h+N/2));let oe=[.32,0,0,.12,.22,0,.16,.1][g];W==="puls"?g%4===2&&ae(k,.12*$,h):oe&&ae(k,oe*$,h),g===0&&k-12>=28&&ae(k-12,(T?.2:.12)*$,h),ho(h,g,b,C,(.03+.03*E)*$,!0),(W==="puls"||E>.6)&&g%2&&ri((.01+.02*E)*$,h),g===0&&(zr(b,55,84).slice(0,u?3:6).forEach((G,Be)=>ds(G,(.018+.022*E)*$*(1-.06*Be),h,N*7.8,.12)),re(C,(.035+.02*E)*$,h,N*7.6,.1,4.4),re(C+7,(.02+.012*E)*$,h,N*7.6,.12,4),W==="trailer"&&m%2===0&&re(k,.05*$,h,N*3,.03,3.2),Lg(m,h,(.055+.035*E)*$,.55,E>.55||T?.3:0),m%4===0&&ns((T&&m===0?.045:.02)*$,h,2.4)),g===6&&m%4===3&&ns(.012+.02*E,h,0,N*1.9)}function jx(h,g,m,b,E){let T=f(0,8*N,h-uo),C=(.62+.38*Wt)*(1-.7*_n)*(.4+.6*T),k=Up[m%4][g];if(k>=0){let W=zr(b,74,92);en(fn(W[k%W.length])/ln,.055*C,Math.max(0,h-p.currentTime),2.6,at)}g===0&&(re(E+12,.018*C,h,N*7.6,.4,3.2),zr(b,60,72).slice(0,3).forEach(W=>ds(W,.011*C,h,N*7.6,.5))),Mr.stil==="puls"&&g%2===0&&ka(zr(b,57,70)[(g>>1)%3],.012*C,h,.2)}function e_(){let h=Ti;if(h<J.werk1[0]-.01?ti=0:h>J.werk2[1]+.012?ti=2:h>J.werk1[1]+.012?ti=h<J.werk2[0]-.01?1:Math.max(1,ti):ti=Math.min(1,ti),De<4)return{m:De,e:0,bau:-1};if(De===4)return{m:3,e:Yn,bau:Yn};if(ti===0){let g=_((h-it)/(Lp-it),0,1);return{m:4,e:.6+.4*Math.min(1,g/.7),bau:g>.7?(g-.7)/.3:-1}}if(ti===1&&h>J.werk1[2]){let g=_((h-J.werk1[2])/(Dp-J.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,g/.45),bau:g>.45?(g-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let Bp=-1;function t_(h){let g=e_();It%8===0&&g.m===6&&Bp===5&&(It=0,jt=0,br(.2,h),ae(lr(Kt[0]),.2,h),ns(.03,h,2.4)),Bp=g.m;let m=It%8,b=(It>>3)%8,E=b%4,T=Wt;m===0&&b===0&&jt++,ln!==1&&m===0&&(ln=1,de=-1);let C=De===0||De===2?0:g.bau>=0?Mr.dom:E,k=Kt[C];if(m===0){let W=De<3?.4:De===3?.3:g.m===3?.3+.25*g.e:g.m===4||g.m===6?.3+.2*g.e:.1;Math.abs(W-Pn)>.03&&(Pn=W,kr(g.m===5?.5:1.1))}if(m===0&&C!==de&&ct(C,h),De===0)m===0&&ae(lr(Kt[0]),.04,h);else if(De===1)m===0&&(ae(lr(k),.06+.08*T,h),re(k+12,.02+.014*Dn,h,N*7,.3,3.2),ds(k+24,.008+.01*Dn,h,N*7.6,.5)),T>.12&&m%2===0&&_t(k+12,.015+.025*T,h);else if(De===2){let W=f(J.ring[0],J.zuend,Ti),$=Kt[Mr.dom];m%2===0&&ae(lr(m%4?$:k),.06+.18*W,h),_t(k+(m%2?12:0),.025+.045*W,h),m===0&&(re(k+19,.035+.03*W,h,N*7,.2,3.2),ds(k+24,.012+.015*W,h,N*7.6,.4))}else De===3?$x(h,m,b,C,k,T):g.bau>=0?Jx(h,m,g.bau):g.m===4||g.m===6?Qx(h,m,b,C,g.e,jt===1&&wt&&b<4):jx(h,m,b,C,k);g.bau<0&&(Ue=-1),It++}function n_(h,g,m){let b=N*2,E=Mr.stil,T=Kt[0],C=lr(T),k=C-12>=28?C-12:C;if(h==="ring")zr(0,T+12,T+36).slice(0,6).forEach((W,$)=>{re(W,.032-.003*$,m+.02+$*.07,b*3.5,.3,3.4),ds(W+12,.022,m+.05+$*.09,b*3.5,.4)}),ae(C,.24,m+.02),hs(m+.02,.02);else if(h==="muendung")et=Math.max(et,Math.min(8,g+1)),Kx(Math.min(7,g),m);else if(h==="zuenden2")ln=1,li(m),zn(m),et=0,De=3,It=0,jt=0,wn=m+.03,Wt=Math.max(Wt,.7),Ve=m+4*b,ae(k,.28,m+.02),br(.16,m+.02);else if(h==="bruch"){let W=E==="puls"?1:E==="trailer"?2:4,$=m+W*b,se=m+.015;if(ln=1,li(m),zn(m),De=5,ti=0,It=0,jt=0,wt=!0,wn=$,Wt=Math.max(Wt,.85),Ve=$+8*b,Ue=-1,yi=0,He||P.gain.setTargetAtTime(or(),m,.015),ct(0,m),Pn=.6,kr(.25),Pg(0,k,T+40,u?7:10).forEach((oe,G)=>re(oe,G<2?.042:.03,se,b*Math.max(1.6,W*.95),.04,oe<50?5:4)),zr(0,T+12,T+40).slice(0,u?4:7).forEach(oe=>ds(oe,.03,se,b*Math.max(1.5,W*.95),.04)),br(.5,se),ae(C,.36,se),k!==C&&ae(k,.24,se),ns(.07,se,3.4),hs(m,.05),E==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(G){let Be=m+G[1]*b;re(G[0],G[3],Be,G[2]*b*.95,.04,4.6),re(G[0]-12,G[3]*.6,Be,G[2]*b*.95,.05,4.6),ae(G[0]===60?36:41,.2+.06*G[1],Be),br(.12+.04*G[1],Be)});let oe=m+3*b;ct(1,oe),re(72,.09,oe,b*.98,.04,4.4),re(60,.05,oe,b*.98,.05,4.6),[36,48,55,64].forEach(G=>re(G,.04,oe,b*.98,.05,5)),zr(1,55,79).forEach(G=>ds(G,.022,oe,b*.98,.06));for(let G=0;G<4;G++)ae(36,.14+.07*G,oe+G*N/2),_t(36+(G%2?12:0),.06+.012*G,oe+G*N/2);ns(.05,oe+.02,0,b*.95)}else if(E==="trailer"){[C,C+7,C+12].forEach(oe=>re(oe,.06,se,b*1.9,.05,3));for(let oe=0;oe<4;oe++)br(.1+.05*oe,m+b+oe*N/2),ae(C,.1+.05*oe,m+b+oe*N/2);ns(.05,m+b,0,b*.97)}else if(E==="puls")zr(0,57,76).slice(0,2).forEach((oe,G)=>ka(oe,.05,m+b/2+G*N/2,.7)),br(.14,m+b/2),ns(.035,m+.1,0,b*.85);else{for(let oe=0;oe<18;oe++)ae(C,.05+.016*oe,m+b+oe*N/3);re(T+12,.05,m+b,b*3,.3,4),re(T+19,.04,m+b,b*3,.3,4),ns(.06,m+b,0,b*2.97)}}else if(h==="werk"){li(m),zn(m),ti=g+1,ln=1,It=0,jt=0,wt=!1,wn=m+2*b,Ve=0,uo=m,Pn=.12,kr(.45),Ue=-1,Bp=5,ct(0,m);let W=m+.012;Pg(0,T,T+40,u?7:10).forEach($=>re($,.03,W,b*2.6,.04,$<50?5:3.8)),zr(0,T+12,T+36).slice(0,u?3:5).forEach($=>ds($,.022,W,b*2.2,.04)),br(.42,W),ae(C,.36,W),k!==C&&ae(k,.2,W),ns(.05,W,3),zr(0,76,92).slice(0,4).forEach(($,se)=>en(fn($)/ln,[.08,.066,.056,.045][se],.015,4.5)),hs(m,.06)}}let ps=1,$c=0,Qs=null,zp=0,wh=null,Th=null,kp=0,Op=0,Dg=0,ms=0,fo=0,qo=-1,Xo=0,i_=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],Fg=.585,r_=2,Ug=.5,Ah=.65;function Hp(h,g,m){let b=i_[h],E=[];for(let T=g;T<=m;T++)b.indexOf(T%12)>=0&&E.push(T);return E}function s_(){let h=p.createBufferSource(),g=p.createBiquadFilter(),m=p.createBiquadFilter(),b=p.createGain();Qs=p.createGain(),Qs.gain.value=0,h.buffer=jr,h.loop=!0,g.type="lowpass",g.frequency.value=260,g.Q.value=.8,m.type="lowpass",m.frequency.value=420,h.connect(g),g.connect(m),m.connect(Qs);let E=p.createBiquadFilter(),T=p.createGain();E.type="bandpass",E.frequency.value=520,E.Q.value=.5,T.gain.value=.22,h.connect(E),E.connect(T),T.connect(Qs),b.gain.value=.3,Qs.connect(P),Qs.connect(b),b.connect(Z),h.start();let C=k=>{let W=p.createGain(),$=p.createBiquadFilter(),se=p.createGain();return W.gain.value=0,$.type="lowpass",$.frequency.value=420,$.Q.value=.4,$.connect(W),k.forEach((oe,G)=>(u?[0]:[-6,6]).forEach(Be=>{let vt=p.createOscillator(),tn=p.createGain();vt.type="sawtooth",vt.frequency.value=oe,vt.detune.value=Be,tn.gain.value=[.5,.42,.3][G]*(u?1.6:1),vt.connect(tn),tn.connect($),vt.start()})),se.gain.value=.5,W.connect(se),se.connect(P),W.connect(Z),W.tp=$,W};wh=C([73.42,110,146.83]),Th=C([65.41,98,130.81])}function a_(h,g,m){m>.03?$c=0:$c+=h;let b=$c<.7||g<Ve?1:0;ps+=(b-ps)*(1-Math.exp(-h*(b>ps?14:2.2))),!b&&ps<.02&&(ps=0);let E=Ti;E<J.werk1[0]-.01?ti=0:E>J.werk2[1]+.012?ti=2:E>J.werk1[1]+.012?ti=E<J.werk2[0]-.01?1:Math.max(1,ti):ti=Math.min(1,ti);let T=0;if(ms=0,fo=0,De===3?T=et>=6?.1*(et-5):0:De===4?T=.3+.7*Yn:De===5&&(ti===0?(fo=_((E-Fg)/(Lp-Fg),0,1),fo>0&&(ms=1)):ti===1?E<=J.werk1[2]?ms=2:(ms=1,fo=_((E-J.werk1[2])/(Dp-J.werk1[2]),0,1)):ms=2,ms===1&&(T=.8*fo)),Dg=T,!Qs&&jr&&s_(),Qs){let k=Math.pow(T,1.4)*ps;Math.abs(k-zp)>.006&&(zp=k,Qs.gain.setTargetAtTime(r_*k*(M>=3?.35:1),g,.1));let W=M>=3?0:1,$=De===4?Math.pow(_((Yn-.15)/.85,0,1),1.2)*ps*W:0,se=ms===1?Math.pow(fo,1.3)*ps*W:0;Math.abs($-kp)>.006&&(kp=$,wh.gain.setTargetAtTime(Ug*$,g,.09),wh.tp.frequency.setTargetAtTime(420+830*$,g,.09)),Math.abs(se-Op)>.006&&(Op=se,Th.gain.setTargetAtTime(Ug*.85*se,g,.09),Th.tp.frequency.setTargetAtTime(420+700*se,g,.09))}let C=ms===2?.5:.4+.6*ps;Math.abs(C-Pn)>.04&&(Pn=C,kr(.8))}function o_(h,g,m){let b=N/2;wn<m-.5&&Na(m);let E=wn+Math.round((m+g-wn)/b)*b;for(;E<m+.004;)E+=b;E<Xe+N&&(E=Xe+N),Xe=E,et=Math.max(et,Math.min(8,h+1));let T=Math.max(0,It+Math.round((E-wn)/N)),C=De===3?(T>>3)%4:de>=0&&de<4?de:0,k=Hp(C,55,86),W=k[Math.min(k.length-1,h)],$=Kt[C];return E-m>.07&&Ig(m,E,.02+.003*h),ae(lr($),.1+.01*h,E),br(.08+.012*h,E),ds(W,.05+.004*h,E,N*6,.03),ds(W-12,.024,E,N*6,.05),re(W,.03+.003*h,E,N*3,.05,3),hs(E,.012+.002*h),E-m}function l_(h){let g=It%8,m=(It>>3)%4;g===0&&m===0&&jt++;let b=h<Ve?1:ps;if(Ba!=="aus"&&De===5&&(b<=.08||Ag(h,g,m))){It++;return}if(De===5&&ms){c_(h,g,b),It++;return}qo=-1,Xo=0;let E=Yn,T=De===0||De===2||De===4&&E>.2,C=T?0:m,k=Kt[C],W=Wt,$=1-.7*_n;if(b<.03){De!==4&&(Ue=-1),It++;return}if(g===0&&C!==de&&ct(C,h),De===0)g===0&&ae(38,.04*b,h);else if(De===1)g===0&&(ae(k,(.07+.1*W)*b,h),re(k+12,(.023+.016*Dn)*b,h,N*7,.3)),W>.12&&_t(k+(g%2?12:0),(.02+.035*W)*b,h);else if(De===2){let se=f(J.ring[0],J.zuend,Ti);g%2===0&&ae(g%4?45:38,(.06+.2*se)*b,h),_t(38+(g%2?12:0),(.03+.05*se)*b,h),g===0&&re(57,(.04+.03*se)*b,h,N*7,.2)}else if(De===3)g===0?ae(k,(.16+.1*W)*b,h):g===4?ae(k,(.07+.06*W)*b,h):(et>=6&&g===6||et>=7&&g===3||et>=8&&(g===2||g===7))&&ae(k,(.045+.012*(et-5)+.04*W)*b,h),_t(k+(g%2?12:0),(.03+.04*W)*b,h),g===0&&et>=3&&re(k+12,(.01+.002*et)*b,h,N*7.5,.3),g===0&&et>=[1,3,5,7][m]&&Dr(m,h,N*2,(.05+.03*W+.004*et)*b,et>=7);else if(De===4){let se=(.9+.7*E)*b;g===0||g===4||E>.15&&(g===3||g===6)?ae(k,((g===0?.2:.12)+.14*E)*se,h):E>.3&&ae(38,Ah*(.05+.3*(E-.3))*se,h),E>.55&&ae(38,Ah*(.04+.4*(E-.55))*se,h+N/2),_t(k+(g%2?12:0),(.045+.05*E)*se,h),E>.45&&_t(k+12+(g%2?0:7),(.012+.03*E)*se,h+N/2),M>=3&&(Bg(E>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(E,1.2))*b,h),M===5&&E>.45&&Oa(50,(.03+.3*(E-.45))*b,h+N/2)),E>.3&&(ri((.008+.02*E)*b,h),ri((.005+.015*E)*b,h+N/2));let oe=Math.min(3,Math.floor(E*4));if(oe!==Ue||g===0&&h-ke>N*3.5){let G=oe!==Ue;Ue=oe,ke=h,re([69,72,74,76][oe],(.06+.04*E)*se,h,N*(G&&g?5:7.5),.1),re([57,60,62,64][oe],(.03+.025*E)*se,h,N*(G&&g?5:7.5),.1,4),oe===3&&(re(64,.05*se,h,N*7.5,.12),re(57,.05*se,h,N*7.5,.12))}}else if(M>=3)d_(h,g,m,b);else{let se=(.25+.75*W)*$*b,oe=[.4,0,0,.16,.28,0,.2,0][g],G=jt===1&&wt;oe&&(_n<.6||g===0)&&ae(k,oe*se,h),G&&g===0&&ae(k-12,.19*se,h),_n<.6&&_t(k+(g%2?12:0),(.03+.05*W)*$*b,h),g===0&&(jt%2===1&&_n<.5?Dr(m,h,N*2,(.05+.05*W)*$*b,!0,G):re(k+24,(.035+.02*W)*$*b,h,N*7.5,.25)),jt%2===0&&(g===2||g===5)&&_n<.6&&en(Ze[4+It*3%6],.03*se,Math.max(0,h-p.currentTime),2)}De!==4&&(Ue=-1),It++}function c_(h,g,m){let b=It>>3,E=Wt;if(ms===1){if(Xo=0,m<.03)return;let oe=fo;m*=.85+.75*oe,qo<0&&(zn(h),ct(3,h)),g%4===0?ae(36,((g===0?.15:.09)+.13*oe)*m,h):(g%2===0?oe>.15:oe>.4)&&ae(36,Ah*(.035+.15*oe)*m,h),oe>.55&&ae(36,Ah*(.035+.4*(oe-.55))*m,h+N/2),_t(36+(g%2?12:0),(.035+.05*oe)*m,h),oe>.35&&_t(48+(g%2?0:7),(.012+.03*oe)*m,h+N/2),M>=3&&(Bg(oe>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(oe,1.2))*m,h),M===5&&oe>.45&&Oa(50,(.03+.25*(oe-.45))*m,h+N/2));let G=ti?[67,69,70,72]:[62,64,65,67],Be=Math.min(3,Math.floor(oe*4));if(Be!==qo||g===0&&h-ke>N*3.5){let vt=Be!==qo,tn=N*(vt&&g?5:7.5);qo=Be,ke=h,re(G[Be],(.05+.035*oe)*m,h,tn,.1),re(G[Be]-12,(.03+.02*oe)*m,h,tn,.1,4),re(48,(.03+.02*oe)*m,h,tn,.15,4)}return}qo=-1,g===0&&(ps<.5&&h>=Ve?Xo++:Xo=0);let T=Math.max(m,1-f(8,16,Xo)),C=f(0,8*N,h-uo),k=1.35*(.7+.3*E)*(1-.6*_n)*(.45+.55*C)*T;if(k<.02)return;let W=[2,3,0,1][b%4],$=Kt[W],se=(b>>2)%4;if(g===0&&(W!==de&&ct(W,h),re($+12,.02*k,h,N*7.6,.4,3.2),re($+19,.011*k,h,N*7.6,.5,3),b%2===0&&ae(lr($),.045*k,h)),se%2===0){let oe=Up[(b+se)%4][g];if(oe>=0){let G=Hp(W,74,92);en(fn(G[oe%G.length])/ln,.05*k,Math.max(0,h-p.currentTime),2.6,at)}}else g===0&&(se===1?za:Nl)[b%4].forEach(oe=>en(fn(oe[0]+12)/ln,.055*k,Math.max(0,h+oe[1]*N*2-p.currentTime),3,at))}function u_(h,g,m){if((h==="bruch"||h==="werk")&&(Qs&&([Qs,wh,Th].forEach(C=>{C.gain.cancelScheduledValues(m),C.gain.setTargetAtTime(0,m,.025)}),zp=kp=Op=0),qo=-1,$c=0),h==="muendung")return et=Math.max(et,Math.min(8,g+1)),!0;if(h==="bruch"&&M>=3){let C=N*2,k=m+2*C,W=m+.015,$=M===4;if(li(m),zn(m),De=5,It=0,jt=0,wt=!0,wn=k,Wt=Math.max(Wt,.8),Ve=k+8*C,Ue=-1,yi=0,He||P.gain.setTargetAtTime(or(),m,.015),ct($?2:0,m),($?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((se,oe)=>re(se,.052-.003*oe,W,C*1.3,.03,3.6)),ae($?41:38,.34,W),br(.4,W),ns(.05,W,3),M===3)[62,64,65,67,69,70,72,74].forEach((se,oe)=>_t(se,.045+.006*oe,m+C+oe*N/4)),ae(45,.2,m+1.5*C),ae(45,.25,m+1.75*C);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach(se=>{re(se[0],.06,m+se[1]*C,N*.9,.03,3.4),Oa(48,.12+.05*se[1],m+se[1]*C)});else for(let se=0;se<8;se++)Oa(se<4?43:50,.07+.025*se,m+C+se*N/4);return Cs(.03,m+.9*C,1.05*C),!0}if(h!=="werk")return!1;let b=N*2,E=m+.012,T=g?.95:.87;return li(m),zn(m),ti=g+1,ms=2,It=0,jt=0,wt=!1,wn=m+2*b,Wt=Math.max(Wt,.6),Ve=m+6*b,uo=m,Xo=0,ct(2,m),Pn=.5,kr(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(g?[[77,.04,3]]:[]).forEach(C=>re(C[0],C[1]*T,E,b*(M>=3?1.5:2.6),.04,C[2])),ae(41,.4*T,E),M<3&&ae(29,.22*T,E),br(.4*T,E),M>=3&&ns(.04*T,E,2.6),[77,81,84,89].forEach((C,k)=>en(fn(C)/ln,[.085,.07,.06,.045][k]*T,.015,4.5)),hs(m,.055),!0}function Oa(h,g,m){if(!Oe||ge||!(g>0))return;g*=1.4;let b=Hn(m),E=fn(h),T=p.createOscillator(),C=p.createGain();T.type="sine",T.frequency.value=E,C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(g,b+.004),C.gain.exponentialRampToValueAtTime(1e-4,b+.42);let k=p.createGain();k.gain.value=.35,T.connect(C),C.connect(P),C.connect(k),k.connect(Z),T.start(b),T.stop(b+.45);let W=p.createBufferSource(),$=p.createBiquadFilter(),se=p.createGain();W.buffer=Qr,$.type="bandpass",$.frequency.value=Math.min(1400,E*4),$.Q.value=.8,se.gain.setValueAtTime(g*.8,b),se.gain.exponentialRampToValueAtTime(1e-4,b+.12),W.connect($),$.connect(se),se.connect(P),se.connect(k),W.start(b),yr(C,b,b+.45),yr(se,b,b+.15)}function Bl(h,g,m){if(!Oe||ge||!(g>0))return;g*=3;let b=Hn(m),E=fn(h),T=p.createGain(),C=p.createBiquadFilter(),k=p.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(g,b+.006),T.gain.exponentialRampToValueAtTime(1e-4,b+.19),C.type="lowpass",C.frequency.value=Math.min(3e3,E*9),C.Q.value=.7,k.type="highpass",k.frequency.value=140,C.connect(k),k.connect(T),[[E,.55,-4],[E,.4,5],[E*2,.25,0]].forEach(function(se){let oe=p.createOscillator(),G=p.createGain();oe.type="sawtooth",oe.frequency.value=se[0],oe.detune.value=se[2],G.gain.value=se[1],oe.connect(G),G.connect(C),oe.start(b),oe.stop(b+.22)});let W=p.createGain();W.gain.value=.6,T.connect(W),W.connect(P);let $=p.createGain();$.gain.value=.5,T.connect($),$.connect(Z),yr(T,b,b+.22)}function Ng(h,g,m){h.forEach((b,E)=>re(b,g*(1-.08*E),m,N*.9,.02,3.4))}function Bg(h,g,m){g>.002&&h.forEach(b=>{Bl(b,g,m),Bl(b,g*.85,m+N/2)})}let h_=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],f_={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function d_(h,g,m,b){let E=Wt,T=1.25*(1-.7*_n),C=1.4*(.4+.6*E)*T*b,k=jt===1&&wt,W=k?1.2:1;if(C<.02)return;let $=M===4?[2,3,0,1][m]:m,se=Kt[$],oe=lr(se),G=Hp($,se+12,se+26);if(g===0&&$!==de&&ct($,h),M===3){let Be=[se+12,se+12,se+24,se+12,se+19,se+12,se+24,se+19];_n<.7&&(Bl(Be[2*g%8],(.03+.03*E)*T*b*(g%4===0?1.3:1),h),Bl(Be[(2*g+1)%8],(.022+.024*E)*T*b,h+N/2)),(g===0||g===3||g===6)&&Oa(g===0?oe+7:oe+12,(g===0?.2:.13)*C*W,h),g===0?ae(oe,.28*C*W,h):g===4&&ae(oe,.12*C,h),jt%2===1&&_n<.5?g===0&&Dr(m,h,N*2,(.05+.045*E)*T*b*W,!0):((g===0||g===3)&&_n<.6&&Ng(G.slice(0,3),(.04+.03*E)*C,h),g===0&&re(se+24,(.03+.02*E)*T*b,h,N*7.5,.25)),m===3&&g===4&&_n<.6&&ns(.012+.02*E,h,0,N*3.9)}else if(M===4){if(_n<.7&&(_t(se+12+(g%2?12:0),(.028+.03*E)*T*b,h),Bl(se+24+(g%2?7:0),(.014+.022*E)*T*b,h+N/2)),g===0?ae(oe,.26*C*W,h):g===4?ae(oe,.14*C,h):(g===2||g===6)&&Oa(43,.07*C,h),m%2===1&&g>=6&&_n<.6&&(Oa(g===6?43:47,.12*C,h),Oa(g===6?45:50,.14*C,h+N/2)),g===0&&m===0&&ns((k?.035:.02)*C,h,2.4),g===0){let Be=jt%2?za:Nl,vt=(.05+.04*E)*T*b*W;Be[m].forEach(tn=>{let kn=h+tn[1]*N*2,cr=tn[2]*N*2*.95;re(tn[0],vt,kn,cr,.05,3.4),re(tn[0]+12,vt*.3,kn,cr,.07,2.6),jt%2&&en(fn(tn[0]+12)/ln,vt*.4,Math.max(0,kn-p.currentTime),2,at)}),re(se+19,(.016+.01*E)*T*b,h,N*7.5,.3,3)}}else{let Be=h_[m];[Be[2*g],Be[2*g+1]].forEach((vt,tn)=>{let kn=f_[vt];kn&&(_n<.6||vt==="X")&&Oa(kn[0],kn[1]*C*W,h+tn*N/2)}),g===0&&ae(oe,.2*C*W,h),_n<.7&&(_t(se+12+(g%2?7:0),(.03+.03*E)*T*b,h),Bl(se+24,(.014+.02*E)*T*b,h+N/2)),jt%2===1&&_n<.5?g===0&&Dr(m,h,N*2,(.05+.04*E)*T*b*W,!0):_n<.6&&m%2===0&&g<2&&Ng([se+(g?31:24),se+(g?24:19)],(.05+.03*E)*C,h),g===0&&m===0&&jt%2===1&&ns(.025*C,h,2.4)}}function p_(h,g,m){if(h==="station-wirbel"){Rp=+g||0;return}if(h==="station"){l==="s"&&(Lx(g,m),w&&g!=="aus"&&(ms=0));return}if(ye){n_(h,g,m);return}if(Nt){Yx(h,g,m);return}if(nt){qx(h,g,m);return}if(dt){Vx(h,g,m);return}if(l==="t"){Bx(h,g,m);return}if(l==="u"){kx(h,g,m);return}if(!(w&&u_(h,g,m))){if(h==="ring"?(re(45,.05,0,3.2,.3),re(52,.04,0,3.2,.3),ae(45,.22)):h==="muendung"&&(et=Math.max(et,Math.min(8,g+1))),h==="werk"&&l==="r"&&(ae(38,.45),ae(26,.25),g===0?(ct(3),[48,55,64].forEach(b=>re(b,.06,0,3,.1))):(ct(0),[50,57,62].forEach(b=>re(b,.06,0,3,.1))),dn=de,Si=1,_r=m),l==="r"){if(h==="zuenden2")et=0,ct(0),ae(38,.45),ae(26,.28),Dr(0,m+.06,.3,.085,!0),_r=m;else if(h==="muendung"){let b=g%4;ct(b),ae(Kt[b],g>=4?.3:.16),Dr(b,m+.03,.27,g>=4?.08:.06,g>=4),_r=m,Si=0}else if(h==="bruch"){De=5,Si=0,dn=0,Xn=0;let b=.7,E=4*b,T=m+.3;hi=T+4*E+2.5;for(let k=0;k<4;k++){let W=T+k*E;ct(k,W),Dr(k,W,b,.1,!0),ae(Kt[k],.42,W),ae(Kt[k],.2,W+2*b),ae(Kt[k],.14,W+3.5*b);for(let $=0;$<8;$++)_t(Kt[k]+($%2?12:0),.05,W+$*b/2)}let C=T+4*E;ct(0,C),re(74,.11,C,3.2),re(62,.08,C,3.2),ae(38,.5,C),ae(26,.3,C),en(fn(86),.06,C-p.currentTime,4)}}else if(h==="zuenden2")li(m),et=0,De=3,It=0,wn=m+.03,ae(26,.28),Dr(0,m+.04,N*2,.08,!0);else if(h==="muendung"){let b=Math.max(m,wn);for(;b-N>m+.01;)b-=N;b-Xe>N*.9&&(Xe=b,ae(Kt[de],.14,b),_t(Kt[de]+12,.07,b))}else if(h==="bruch"){let b=N*2,E=m+2*b;li(m),De=5,It=0,jt=0,wt=!0,wn=E,Wt=Math.max(Wt,.8),Ve=E+8*b,Ue=-1,zn(m),yi=0,He||P.gain.setTargetAtTime(or(),m,.015),ct(0,m),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>re(T[0],T[1],m+.015,b*2.3,.045,T[2])),ae(38,.3,m+.015),ae(38,.15,m+b),_t(38,.07,m+b),ae(45,.2,m+1.5*b),_t(45,.08,m+1.5*b),ae(45,.25,m+1.75*b),_t(50,.09,m+1.75*b),Cs(.035,m+.9*b,1.05*b)}else if(h==="werk"){let b=N*2,E=Kt[de]||38,T=0;for(let C=wn-N;C>m+.012;C-=N)T++;li(m),zn(m);for(let C=1;C<=T;C++)(It-C)%32===0&&jt--;It=Math.max(0,It-T),wn=m+.012,Li=wn,wt=!1,Wt=Math.max(Wt,.6),Ve=m+4*b,[[E,.05,5.5],[E+12,.06,5],[E+19,.05,5],[E+24,.06,4],[E+31,.045,3.4],[E+36,.05,3.2]].forEach(C=>re(C[0],C[1],m+.012,b*2.1,.04,C[2])),ae(E,.4,m+.012),ae(E-12,.2,m+.012),[[E+36,.085],[E+43,.07],[E+48,.055]].forEach((C,k)=>en(fn(C[0]),C[1],.015+k*.012,4.2));{let C=p.createBufferSource(),k=p.createBiquadFilter(),W=p.createGain();C.buffer=er(1.3,1.8),k.type="highpass",k.frequency.value=2600,k.Q.value=.5,W.gain.setValueAtTime(1e-4,m),W.gain.exponentialRampToValueAtTime(.055,m+.03),W.gain.exponentialRampToValueAtTime(1e-4,m+1.2),C.connect(k),k.connect(W),W.connect(P),W.connect(Z),C.start(m)}}}}function kr(h){if(!p)return;let g=p.currentTime,m=M>=3?1-.5*_($e/.5,0,1):1,b=[.17*m,.13*m,.1*$e,.085*$e,.07*$e];ee.forEach((E,T)=>{E.g.gain.setTargetAtTime(b[T]*Pn*Cp,g,h||1.4)}),q.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow($e,1.4),g,1)}function zg(){if(ge||!p&&!pa())return!1;if(p.state==="suspended"&&p.resume(),!Oe){Oe=!0,P.gain.setTargetAtTime(or(),p.currentTime,.9),kr();try{sessionStorage.setItem("lw-ton","an")}catch{}}return cs&&!Lr&&(Lr=setInterval(function(){Oe&&!ge&&!He&&!document.hidden&&p.state==="running"&&tr>=0&&Na(p.currentTime)},90)),!0}return{start:zg,laeuft:()=>Oe&&!ge,aus:()=>ge,voraus:()=>p&&cs?+(wn-p.currentTime).toFixed(3):null,schalte(){ge=!ge;try{sessionStorage.setItem("lw-ton",ge?"aus":"an")}catch{}return ge?(p&&P.gain.setTargetAtTime(0,p.currentTime,.15),Oe=!1):zg(),!ge},takt(h,g,m,b,E){if(!Oe||ge)return;let T=p.currentTime;Math.abs((E||0)-je)>.02&&(je=E||0,He||P.gain.setTargetAtTime(or(),T,2.2));let C=(nt?.55:Nt||ye?.62:1)*(b?(.35+.65*f(it+.005,.62,g))*(1-.72*f(.84,.97,g))*((dt||Nt||ye)&&ti?.5:1):dt&&g>=J.ring[0]?.2+.12*f(J.linie,it,g):0);Math.abs(C-$e)>.02&&($e=C,kr());let k=Math.min(1,Math.abs(m)*9);xe.gain.setTargetAtTime(k*.16,T,.12),fe.frequency.setTargetAtTime(350+k*1500,T,.2),xr&&Rx(h,g,m,b,T,k);{let W=g>=J.eng[0]&&g<J.zuend?Math.floor((g-J.eng[0])/(J.zuend-J.eng[0])*6):-1;W>Wi&&W>=0&&m>0&&(en(Ln[W],.03+.006*W,0,1.3),xr&&ae(W%2?Cn+7:Cn,.1+.035*W)),Wi=W}if(lt+=h,!xr&&lt>13&&(lt=0,de=(de+1)%Gn.length,ee.forEach((W,$)=>W.os.forEach(se=>se.frequency.setTargetAtTime(Gn[de][$],T,1.3)))),vn-=h*(1+k*2)*(w?.35+.65*ps:1),vn<=0){vn=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*je);let W=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((dt||Nt||ye)&&g>=J.ring[0])&&!(w&&ms===2)&&en(Ze[W]*(de===1&&!xr?.943874:1),(b?.05:.035)*(1-.5*je)*(w?.6+.4*ps:1),0,3)}},ereignis(h,g){if(!Oe||ge)return;let m=p.currentTime;if(xr&&p_(h,g,m),h==="bruch"){let b=p.createOscillator(),E=p.createGain();b.type="sine",b.frequency.setValueAtTime(96,m),b.frequency.exponentialRampToValueAtTime(30,m+1.5);let T=dt||ye?.36:cs?M>=3?.42:.6:1;E.gain.setValueAtTime(.9*T,m),E.gain.exponentialRampToValueAtTime(1e-4,m+2),b.connect(E),E.connect(P),b.start(m),b.stop(m+2.1);let C=p.createBufferSource(),k=p.createBiquadFilter(),W=p.createGain();C.buffer=er(1.6,1.5),k.type="lowpass",k.frequency.setValueAtTime(8e3,m),k.frequency.exponentialRampToValueAtTime(160,m+1.4),W.gain.value=.4*T,C.connect(k),k.connect(W),W.connect(P),W.connect(Z),C.start(m),(At==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:At==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach(($,se)=>en($,(dt?.07:.11)*(T<1?.7:1),.03+se*.07,4.5)),$e=.5,kr()}else if(h==="werk"&&!cs){let b=p.createOscillator(),E=p.createGain();b.type="sine",b.frequency.setValueAtTime(110,m),b.frequency.exponentialRampToValueAtTime(41,m+1.2),E.gain.setValueAtTime(.55,m),E.gain.exponentialRampToValueAtTime(1e-4,m+1.6),b.connect(E),E.connect(P),b.start(m),b.stop(m+1.7);let T=p.createBufferSource(),C=p.createBiquadFilter(),k=p.createGain();T.buffer=er(1.3,1.8),C.type="lowpass",C.frequency.setValueAtTime(400,m),C.frequency.exponentialRampToValueAtTime(5200,m+.5),k.gain.value=.16,T.connect(C),C.connect(k),k.connect(P),k.connect(Z),T.start(m),(l==="s"?g?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:g?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((W,$)=>en(W,.1-$*.012,.04+$*.09,4.2))}else if(h==="ring"){At==="w"?(en(1318.51,.075,0,3.6),en(2637.02,.03,.02,3),en(1760,.035,.09,3.2)):(en(1174.66,.075,0,3.6),en(2349.32,.04,.02,3),en(1760,.035,.09,3.2));let b=p.createBufferSource(),E=p.createBiquadFilter(),T=p.createGain();b.buffer=er(1.1,1.6),E.type="bandpass",E.Q.value=1.1,E.frequency.value=1500,T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.04,m+.12),T.gain.exponentialRampToValueAtTime(1e-4,m+1),b.connect(E),E.connect(T),T.connect(P),T.connect(Z),b.start(m)}else if(h==="enger")en(At==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let b=p.createOscillator(),E=p.createOscillator(),T=p.createGain();b.type="sine",E.type="sine",b.frequency.value=At==="v"?98:At==="w"?110:l==="z2"?73.42:65.41,E.frequency.value=b.frequency.value*2;let C=p.createGain();C.gain.value=.3,E.connect(C),C.connect(T),T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.4,m+.02),T.gain.exponentialRampToValueAtTime(1e-4,m+1.4),b.connect(T),T.connect(P),T.connect(Z),b.start(m),E.start(m),b.stop(m+1.5),E.stop(m+1.5);let k=p.createBufferSource(),W=p.createBiquadFilter(),$=p.createGain();k.buffer=er(.7,3),W.type="lowpass",W.frequency.value=1500,W.Q.value=.5,$.gain.value=.13,k.connect(W),W.connect($),$.connect(P),$.connect(Z),k.start(m),(At==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((se,oe)=>en(se[0],se[1],.02+oe*.045,4.2))}else if(h==="muendung"&&!nt&&!Nt&&!ye&&!w){let b=Ze[2+g%8];en(b,.05,0,3.4),en(b*1.5,.018,.06,2.6);let E=p.createOscillator(),T=p.createGain();E.type="sine",E.frequency.value=b/4,T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.07,m+.12),T.gain.exponentialRampToValueAtTime(1e-4,m+1.6),E.connect(T),T.connect(P),E.start(m),E.stop(m+1.7)}else if(h==="zuenden")en(1174.66,.11,0,3.6),en(2349.32,.035,.015,2.2),en(1760,.045,.11,3.2);else if(h==="welle")en(Ze[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")en(Ze[4+g%9],.016,0,.8);else if(h==="funke")en(1174.66,.09,0,3),en(1760,.06,.12,3.4);else if(h==="feld")en(1174.66,.045,0,2.6),en(1760,.03,.12,2.8);else if(h==="bahn")en(Ze[2+g%7],.04,0,2.2);else if(h==="idee")Dn=_(g,0,1);else if(h==="wunsch"){let b=gi[Math.min(gi.length-1,Math.floor(Dn*gi.length))];hn(b,.13),en(b*1.5,.04,.07,2.2)}},ducke(h){He=h,p&&Oe&&P.gain.setTargetAtTime(or(),p.currentTime,h?cs?.7:.25:.8)},pegel(){if(!ue)return 0;let h=new Float32Array(ue.fftSize);ue.getFloatTimeDomainData(h);let g=0;for(let m=0;m<h.length;m++)g+=h[m]*h[m];return Math.sqrt(g/h.length)},muendung(h,g){return w&&Oe&&!ge&&p?o_(h,g,p.currentTime):null},s2(){return w?{wach:+ps.toFixed(2),mod:ms,bau:+fo.toFixed(2),spann:+Dg.toFixed(2),zu:et,teil:De,nachWerk:ti,steh:+$c.toFixed(1),ruhTakte:Xo,st:Ba,stAn:+Rp.toFixed(2)}:null},zustand(){return p?p.state:"keiner"},rate(){return p?Math.round(p.sampleRate/1e3)+" kHz":"aus"},messer(){return ue},leiser(){return je},stille(h){Math.abs(h-Rs)<.01||(Rs=h,p&&Oe&&!He&&P.gain.setTargetAtTime(or(),p.currentTime,.6))},stilleWert(){return Rs}}})(s);function Zs(l){let M=l.length,w=[];for(let p=0;p<M;p++){let P=l[Math.max(0,p-1)],q=l[Math.min(M-1,p+1)],Z=(q[1]-P[1])/(q[0]-P[0]);if(p>0&&p<M-1){let ue=(l[p][1]-P[1])/(l[p][0]-P[0]),ee=(q[1]-l[p][1])/(q[0]-l[p][0]);Z=ue*ee<=0?0:Math.sign(ue)*Math.min(Math.abs(Z),3*Math.abs(ue),3*Math.abs(ee))}w.push(Z)}return function(p){let P=0;for(;P<M-2&&p>l[P+1][0];)P++;let q=l[P],Z=l[P+1],ue=Z[0]-q[0],ee=_((p-q[0])/ue,0,1),xe=ee*ee,fe=xe*ee;return(2*fe-3*xe+1)*q[1]+(fe-2*xe+ee)*ue*w[P]+(-2*fe+3*xe)*Z[1]+(fe-xe)*ue*w[P+1]}}let Gv=1.35,_m=.25,Hd=[5,5],Vd=null,Cc=null,ym=null,Mm=null,bm=null,Sm=null,Em=null,wm=null,Tm=null,wl=45,Wv=112;function qv(){let l=xt.aspect,M=Math.tan(wl*Math.PI/360),w=l<.8;Hd=Ft.map($e=>Math.max($e.b/((w?.94:.7)*2*M*l),$e.h/(.62*2*M)));let[p,P]=Ft,q=Hd,Z=Rt,ue=ve,ee=J,xe=w?1.25:1;Cc=Zs([[0,mn],[ee.auftakt,mn+.1],[ee.ideen[0],R],[.106,R+(he-R)*.205],[.13,R+(he-R)*.494],[.152,R+(he-R)*.759],[ee.ideen[1],he],[ee.zuend,Te],[ee.schuss,Te+we],[ee.loesungen,Te+we+.55],[ee.linie,Ye(Le-1)+.35],[.32,-2.3],[.347,-1.15],[ee.eintritt,ci-.05],[ee.bruch,0],[.378,3.4],[.392,5.2],[ee.faecher,7.6],[ee.lenken[0],An],[ee.lenken[1],bn],[ee.bahnen,bn+2.2],[.62,p.oben_s-2.8],[ee.werk1[0],p.oben_s],[ee.werk1[1],p.unten_s+.4],[ee.werk1[2],p.unten_s+1.3],[ee.andere,p.unten_s+4.8],[.762,P.oben_s-3.85],[ee.werk2[0],P.oben_s],[ee.werk2[1],P.unten_s+.4],[ee.werk2[2],P.unten_s+1.3],[.875,P.unten_s+5],[.915,ue-2.5],[ee.schluss,ue],[.945,ue+1.5],[1,ue+3]]);let fe=w?.74:1,ge=[[0,.05,4.4],[ee.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[ee.ideen[1],.03,6.4],[.1815,-.02,5.95],[ee.zuend,-.06,5],[ee.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map($e=>[$e[0],Cc($e[0])-$e[1]*2*$e[2]*fe*M,$e[2]*fe]),Oe=$e=>[$e,Cc($e)-Gv];Vd=Zs(ge.map($e=>[$e[0],$e[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],Oe(.408),Oe(ee.faecher),Oe(ee.lenken[0]),Oe(ee.lenken[1]),Oe(ee.bahnen),Oe(.62),[.638,p.s-2.9],[ee.werk1[1],p.s-.12],[ee.werk1[2],p.s+.45],Oe(ee.andere),Oe(.762),[.779,P.s-3],[ee.werk2[1],P.s-.12],[ee.werk2[2],P.s+.45],Oe(.875),[.915,ue-3.2],[.935,ue-.1],[1,ue]]));let He=w?(6*un+1.6)/(2*M*l):Math.max(_(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*l)),je=6.2;Wv=w?0:112,ym=Zs(ge.map($e=>[$e[1],$e[2]]).concat([[-3.3,6.3*fe],[-1.6,(w?5.3:6)*xe],[-.4,(w?5.35:5.45)*xe],[1.5,5.6*xe],[4.2,He*.94],[6.5,He],[p.s-6.2,He],[p.s-1.6,q[0]],[p.s+.8,q[0]],[p.s+5.5,He],[P.s-6.5,He],[P.s-1.6,q[1]],[P.s+.8,q[1]]].concat(yn?[[P.s+5.5,He],[Z-14,He]]:[]).concat([[Z-2,je],[Z,je]]))),Mm=Zs([[mn-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[Z,0]]),bm=Zs([[mn-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[p.s-5.5,.5],[p.s-1.2,0],[p.s+.8,0],[p.s+4.5,.5],[P.s-5.5,.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,.5],[Z-6,.5],[Z-1,0],[Z,0]]),Sm=Zs([[mn-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[p.s-5.5,1.5],[p.s-1.2,0],[p.s+.8,0],[p.s+4.5,1.5],[P.s-5.5,1.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,1.5],[Z-6,1.5],[Z-1,0],[Z,0]]),vh=Sg(),Em=Zs([[mn-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,St],[Z,St]]),wm=Zs([[mn-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,St],[Z,St]]),Tm=Zs([[mn-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[p.s-4,.42],[p.s-1.2,.24],[p.s+.8,.24],[p.s+5,.42],[P.s-4,.42],[P.s-1.2,.24],[P.s+.8,.24],[P.s+5,.42],[Z-3,.4],[Z-.5,.17],[Z,.17]]),_m=.04*2*4.5*fe*M*l,ot.uRadK.value=w?.85:1,Yu(w),sx()}let Nr=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(l=>{let M=l.hasAttribute("data-lw-st3"),w=l.getAttribute(M?"data-lw-st3":"data-lw-st").split(","),p=P=>M?me+P*tt:pt(P);return{el:l,von:p(+w[0]),bis:p(+w[1]),vonP:+w[0],d3:M,ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(P=>({el:P,ab:p(+P.getAttribute("data-lw-ab"))})),bleibt:l.querySelector(".lw-bleibt")}}),Am=Nr.find(l=>l.ort==="anfrage"),Qu=Am?Am.vonP:.935;function Rm(l){let M=Nr.length?Nr[0].ort:"";return Nr.forEach(w=>{w.ort&&l>=w.von-.004&&(M=w.ort)}),M}u&&Nr.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let Cm=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),ju=e.querySelector(".lw-weg"),Tl=0;function Pm(){return Tl||(Tl=Math.max(1,(ju?ju.offsetHeight:i.scrollHeight)-innerHeight)),Tl}window.addEventListener("resize",function(){Tl=0}),window.addEventListener("load",function(){Tl=0});let Pc=1,Xv=0;function Zv(){if(Pc>Nr.length||Xv++%3)return;let l=Pc>1?Nr[Pc-1]:null,M=Nr[Pc]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",u&&(l.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),Pc++}let Im=-9,Lm=-9,Dm=0;function Yv(l,M){let w=innerHeight;Math.abs(l-Im)<1e-6&&Math.abs(M-Lm)<.004&&w===Dm||(Im=l,Lm=M,Dm=w,Nr.forEach((p,P)=>{let q=p.dv||(p.dv=1/$d(Zt(p.von))),Z=p.db||(p.db=1/$d(Zt(p.bis))),ue=p.von<=0?1:f(p.von-.004*q,p.von+.012*q,l),ee=p.bis>=Pt-1e-6?1:1-f(p.bis-.012*Z,p.bis+.004*Z,l),xe=Math.min(ue,ee);if(xe<=0&&p.sicht===0&&!(p.bleibt&&l>p.bis&&l<p.bis+.06))return;let fe=xe;if(p.bleibt){let Oe=1-f(p.bis+.03*Z,p.bis+.044*Z,l),He=Math.min(ue,Oe);fe=Math.max(xe,He);let je=fe>.001?xe/fe:0;p.el.style.setProperty("--lw-rest",je.toFixed(3)),p.el.style.setProperty("--lw-glanz",_((He-xe)*1.4,0,1).toFixed(3))}if(p.sicht=fe,p.el.style.opacity=fe.toFixed(3),u){let Oe=fe>.001;Oe!==p.daV&&(p.daV=Oe,p.el.style.visibility=Oe?"":"hidden")}let ge=P===0?-f(0,J.auftakt*1.12,l)*.12*w:(ee-ue)*.07*w+((p.von+p.bis)/2-l)*60;p.el.style.transform="translate3d("+(p.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+ge.toFixed(1)+"px,0)",p.el.classList.toggle("lw-da",xe>.6),p.spaet.forEach(Oe=>{Oe.el.style.opacity=(f(Oe.ab,Oe.ab+.014/$d(Zt(Oe.ab)),l)*(p.bleibt&&fe>.001?xe/fe:1)).toFixed(3)})}),Cm.forEach(p=>{let P=Mn(p.getAttribute("data-lw-sprung"));p.setAttribute("aria-current",Math.abs(l-P)<.06?"true":"false")}))}function eh(l,M){window.scrollTo({top:Gm(l)*Pm(),behavior:M?"auto":"smooth"})}Nr.forEach((l,M)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||eh(M===0?0:(l.von+l.bis)/2,!0)})}),Cm.forEach(l=>{l.addEventListener("click",function(){eh(Mn(l.getAttribute("data-lw-sprung")))})});let Fm=document.querySelector("#menue [data-kontakt]");Fm&&Fm.addEventListener("click",function(l){l.preventDefault(),eh(Pt)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let M=Rm(Math.max(0,Br));M==="loesungen"&&!/\/[opqrs]\/?$/.test(l.getAttribute("href").split("#")[0])&&(M="linie"),l.href=l.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let Ic=e.querySelector(".lw-weiter"),Gd=Ic?Ic.querySelector("span"):null,Um=performance.now(),Wd=!1,qd=0,nE=e.querySelector(".lw-start"),la=null;function Pa(){let l=En.laeuft();i.classList.toggle("lw-ton-an",l),la&&(la.setAttribute("aria-pressed",l?"true":"false"),la.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),la.title=l?"Musik aus":"Musik an")}function th(){i.classList.add("lw-gewaehlt"),qd=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(la=document.createElement("button"),la.type="button",la.className="rund lw-ton",la.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(la,l.firstChild),la.addEventListener("click",function(){En.laeuft()||En.aus()?En.schalte():En.start(),Pa(),th()}));let M=e.querySelector("[data-lw-los]"),w=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){En.aus()?En.schalte():En.start(),Pa(),th(),En.ereignis("funke"),ot.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),w&&w.addEventListener("click",function(){En.aus()||En.schalte(),Pa(),th()});let p="";try{p=sessionStorage.getItem("lw-ton")||""}catch{}if(p&&i.classList.add("lw-gewaehlt"),p==="an"){En.start();let Z=function(){En.start(),Pa(),window.removeEventListener("pointerdown",Z,!0),window.removeEventListener("keydown",Z,!0)};window.addEventListener("pointerdown",Z,!0),window.addEventListener("keydown",Z,!0)}let P=["pointerdown","pointerup","touchend","keydown","click"],q=function(){if(En.aus())return;let Z=En.laeuft();En.start(),Pa(),!Z&&En.laeuft()&&th(),En.zustand()==="running"&&P.forEach(ue=>window.removeEventListener(ue,q,!0))};P.forEach(Z=>window.addEventListener(Z,q,!0)),Pa()})();let Xd=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),sr=e.querySelector(".lw-live"),Zd=sr?sr.querySelector("iframe"):null,Kv=sr?sr.querySelector("[data-lw-live-name]"):null,$v=sr?sr.querySelector("[data-lw-live-neu]"):null,Ts=!1;function Nm(l){let M=Ft[l],w=Xd[l];if(!sr||Ts)return;let p=w.getBoundingClientRect();sr.style.setProperty("--x",p.left+"px"),sr.style.setProperty("--y",p.top+"px"),sr.style.setProperty("--w",p.width+"px"),sr.style.setProperty("--h",p.height+"px"),Kv.textContent=M.name,$v.href=M.url.split("?")[0],Zd.title="Website "+M.name,Zd.src=M.url,sr.hidden=!1,sr.offsetWidth,sr.classList.add("lw-auf"),i.classList.add("lw-fest"),Ts=!0,En.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let P=sr.querySelector("[data-lw-live-zu]");P&&P.focus()}function nh(l){if(Ts){if(Ts=!1,sr.classList.remove("lw-auf"),i.classList.remove("lw-fest"),En.ducke(!1),setTimeout(function(){Ts||(sr.hidden=!0,Zd.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}xp.getDelta(),qd=performance.now()+7e3}}if(Xd.forEach((l,M)=>{l.addEventListener("click",function(){En.start(),Pa(),Nm(M)})}),sr){let l=sr.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){nh(!1)})}window.addEventListener("popstate",function(){nh(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&Ts&&nh(!1)});let to=e.querySelector("form"),Al=0,Jv=0;function Qv(){if(!to)return;let l=w=>{let p=to.querySelector('[name="'+w+'"]');return p&&p.value.trim()?1:0},M=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");M>Al&&En.ereignis("feld"),Al=M,to.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}to&&(to.addEventListener("input",function(){ot.uPuls.value=Math.min(1,ot.uPuls.value+.5),En.ereignis("tipp",Jv++),Qv()}),to.addEventListener("focusin",function(){ot.uPuls.value=Math.max(ot.uPuls.value,.6),En.start(),Pa()}));let Yd=!1,no=0,Br=0,ih=0,Lc=0,Kn=-1,Dc=0,qi=0,io=0,ro=0,ca=0,Ia=0,so=!1,Bs=null,Bm=0,Oo=0,ao=0,Fc=0;window.addEventListener("wheel",function(l){!Ts&&l.deltaX&&(ao=_(ao+l.deltaX*.0018,-1,1)),!Ts&&Kn>.985&&l.deltaY&&(ua=_(ua+l.deltaY*.0011,0,1))},{passive:!0});let ua=0,rh=null;window.addEventListener("touchstart",function(l){rh=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(rh===null||!l.touches[0]||Kn<.985)return;let M=l.touches[0].clientY;ua=_(ua+(rh-M)*.0025,0,1),rh=M},{passive:!0}),document.addEventListener("keydown",function(l){Kn<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?ua=_(ua+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(ua=_(ua-.15,0,1)))}),document.addEventListener("keydown",function(l){Ts||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?ao=_(ao-.55,-1,1):l.key==="ArrowRight"&&(ao=_(ao+.55,-1,1)))});let zm=1960,km=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],jv=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Om=l=>M=>{let w=0;for(;w<l.length-2&&M>l[w+1][0];)w++;let p=l[w],P=l[w+1];return p[1]+(P[1]-p[1])*f(p[0],P[0],M)},sh=yt?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],Kd=Om((l=>{if(!sh)return l;let M=l.findIndex(w=>w[0]>=sh[0][0]);return l.slice(0,M).concat(sh,l.slice(M)).map(w=>a&&(w[0]===.736||w[0]===.766)?[w[0],.9]:w)})(u?jv:km)),Ys={r:zm/1400},La=4e3,ha=new Float64Array(La+1);{let l=1/La,M=P=>{let q=0,Z=P(0);for(let ue=1;ue<=La;ue++){let ee=P(ue*l);q+=(Z+ee)*l/2,Z=ee}return q};Ys.f=1+(Ys.r-1)/M(Om(km));let w=0,p=Kd(0);for(let P=1;P<=La;P++){let q=Kd(P*l);w+=(p+q)*l/2,p=q,ha[P]=w}if(u||sh||tt){Ys.r=1+(Ys.f-1)*w;let P=(Ys.r+tt)*1400-zm;if(ju&&P>.5){let q=document.createElement("div");q.style.height=P.toFixed(1)+"vh",ju.appendChild(q),Tl=0}}for(let P=0;P<=La;P++)ha[P]=P*l+(Ys.f-1)*ha[P]}function $d(l){return 1+(Ys.f-1)*Kd(l)}function Hm(l){let M=_(l,0,1)*La,w=Math.min(La-1,Math.floor(M));return ha[w]+(ha[w+1]-ha[w])*(M-w)}function Vm(l){l=_(l,0,Ys.r);let M=0,w=La;for(;w-M>1;){let p=M+w>>1;ha[p]<=l?M=p:w=p}return _((M+(l-ha[M])/Math.max(1e-12,ha[w]-ha[M]))/La,0,1)}function Gm(l){return l=_(l,0,Pt),_((Hm(Zt(l))+(l>me?Math.min(l-me,tt):0))/(Ys.r+tt),0,1)}function ex(l){let M=_(l,0,1)*(Ys.r+tt),w=Hm(me);return M<=w?Vm(M):M<=w+tt?me+(M-w):Vm(M-tt)+tt}function Wm(l){return Gm(pt(l))}function ah(){no=Bs!==null?Bs:ex(_((window.scrollY||i.scrollTop)/Pm(),0,1)),Lc=Zt(no)}window.addEventListener("scroll",function(){ah(),Um=performance.now(),(window.scrollY||0)>30&&(Wd=!0,Lc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Da=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let M=l.clientX/innerWidth*2-1,w=l.clientY/innerHeight*2-1;if(Bm+=Math.hypot(M-io,w-ro),io=M,ro=w,so=!0,Yd=l.pointerType==="mouse",Da&&l.pointerType==="mouse"){Da.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",Da.classList.add("lw-an");let p=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Da.classList.toggle("lw-tauchen",!!(p&&p.hasAttribute("data-lw-tauch"))),Da.classList.toggle("lw-klick",!!(p&&!p.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){so=!1,Da&&Da.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(so=!1)});let oh=new Du,rE=S(),Ks=S(),qm=new Vr,Rl=S();function tx(l,M,w){return oh.setFromCamera({x:l,y:-M},xt),xt.getWorldDirection(Ks),qm.setFromNormalAndCoplanarPoint(Ks,Rl),oh.ray.intersectPlane(qm,w)}window.addEventListener("pointerdown",function(l){if(Ts)return;let M=l.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let w=tx(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,S());w&&(ot.uWelle1.value.set(w.x,w.y,w.z,ot.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!En.aus()&&(En.start(),Pa()),En.ereignis("welle"))});let Xm=e.querySelector(".lw-buehne"),os={w:0,h:0,pr:0,sch:0};function Jd(){let l=Xm.clientWidth||innerWidth,M=Xm.clientHeight||innerHeight,w=l/M,p=ne.getPixelRatio(),P=M;u&&os.w===l&&os.pr===p&&os.sch===an&&Math.abs(M-os.h)<os.h*.22&&(P=os.h),(os.w!==l||os.h!==P||os.pr!==p||os.sch!==an)&&(os.w=l,os.h=P,os.pr=p,os.sch=an,ne.setSize(l,P,!1),Kr.setPixelRatio(p),Kr.setSize(l,P),bl.setSize(Math.max(2,Math.round(l*p*nn)),Math.max(2,Math.round(P*p*nn)))),Ra.uniforms.uAufl.value.set(l*p,P*p),xt.aspect=w,wl=w>=1.25?45:_(2*Math.atan(Math.tan(27*Math.PI/180)/w)*180/Math.PI,45,92),xt.fov=wl,xt.updateProjectionMatrix();let q=P*p;ot.uSeit.value=w,ot.uTanH.value=Math.tan(wl*Math.PI/360),ot.uBildPx.value=q,ot.leereGroesse.value=q*.012,ot.staubGroesse.value=q*.014,ot.ideenGroesse.value=q*.028,ot.flussGroesse.value=q*.01,qv(),Kn=-1,Cl.forEach(Z=>{Z.breit=0}),typeof Ul<"u"&&Ul&&Ul.groesse&&Ul.groesse(w)}let Zm=e.querySelector(".lw-schilder"),Cl=[],Uc=S();function Nc(l,M){let w=document.createElement("span");w.className="lw-schild"+(M?" "+M:""),w.innerHTML=l,Zm&&Zm.appendChild(w);let p={el:w,ort:S(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(P,q,Z){let ue=_(P||0,0,1),ee=1;if(p.k=1,ue>.004){Uc.copy(p.ort).applyMatrix4(xt.matrixWorldInverse);let xe=-Uc.z;if(xe<.3)ue=0;else{ue*=f(p.nah*.5,p.nah,xe)*(1-f(p.fern*.7,p.fern,xe)),ee=p.fest?1:_(5.5/xe,p.kMin||.55,p.kMax||1.3),p.zug&&(ee*=1-.3*p.zug),p.k=ee,Uc.applyMatrix4(xt.projectionMatrix),p.breit||(p.breit=Math.max(w.offsetWidth,p.platz?p.platz.offsetWidth:0)||1);let fe=p.breit*ee/2;p.x=p.randX?p.randX>0?innerWidth-16-fe:16+fe:_((Uc.x*.5+.5)*innerWidth+(q||0)+p.seite*(fe+p.luft),fe+10,innerWidth-fe-10),p.y=(-Uc.y*.5+.5)*innerHeight+(Z||0)+p.hoch,ue*=f(u?112:64,u?150:104,p.y)}}if(ue<=.004){p.da&&(p.da=!1,w.style.opacity="0",w.style.visibility="hidden");return}p.da||(p.da=!0,w.style.visibility="visible"),w.style.opacity=ue.toFixed(3),w.style.transform="translate3d("+p.x.toFixed(1)+"px,"+p.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+ee.toFixed(3)+")"}};return Cl.push(p),p}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Cl.forEach(l=>{l.breit=0})});let lh=e.querySelector(".lw-satzpunkt"),Pl=Nr.length?Nr[0].el:null,Vi=S(),Bc=S(),sE=S(),gr=S(),Ho=0,aE=0,oE=0,lE=0,nx=-1,Vo=0,cE=0,Ym=0,Km=0,$m=0,oo=S(),Jm=S(),uE=S(),ls=S(),Qm=S(),Il=new Di,jm=new Di;function hE(l,M){if(Ho<.3)return-1;let w=-1,p=u?38:26;for(let P=0;P<O;P++){let q=B[P];if(q.sx<-900)continue;let Z=Math.hypot(q.sx-l,q.sy-M);Z<p&&(p=Z,w=P)}return w}let ix=null,fE=6,ch=-9,Qd=.5,jd=2.2,uh=-1,eg=0,ep=!1,tg=0,ng=0,dE=null,Ll=-9,tp=-99,np=0,ig=.8,rx=.02,rg=.095,vr=0,$s=0,Go=0,hh=Ai,Wo=null,fa=-99,ip=-99,lo=null,rp=0,sg=new Di,ag=new Di,sp=S(),og=new Di,zc=0,Dl=0,ap=-9,lg=!1,kc=S(0,-Te,0),Oc=0,Hc=0;function cg(l,M){let w=f(mn+.05,mn+.7,l)*(1-f(R+.9,he-.45,l));return M.set(Math.sin((l-mn)*1.9)*_m*w,-l,0)}function pE(l,M,w){oh.setFromCamera({x:l/innerWidth*2-1,y:-(M/innerHeight*2-1)},xt);let p=oh.ray;return Math.abs(p.direction.z)<1e-5?null:w.copy(p.direction).multiplyScalar(-p.origin.z/p.direction.z).add(p.origin)}function sx(){B.forEach(function(l){cg(R+(he-R)*l.g,l.heim).add(l.ab)})}let Vc=Nc(ut.funke,u?"lw-marke lw-mittig":"lw-marke");u?Vc.hoch=30:(Vc.seite=1,Vc.luft=20),Vc.wo=function(){return Vc.ort.copy(Vi),f(J.funke[0]+.001,J.funke[0]+.012,Kn)*(1-f(J.funke[1]-.01,J.funke[1]+.001,Kn))};function fh(l,M){let w=Nc(l,"lw-wunsch");return w.kMin=.98,u?(w.seite=M?1:-1,w.luft=-22,w.hoch=-19,w.kMax=1):(w.seite=M?1:-1,w.luft=13,w.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),w}let ug=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',ax=ut.fest.slice(),dh=[];function ox(){let l=ax.shift();if(!l){let M=ut.versteckt.filter(w=>dh.indexOf(w)<0);l=M[Math.floor(Math.random()*M.length)]||ut.versteckt[0]}return dh.push(l),dh.length>10&&dh.shift(),l}let lx=[];for(let l=0;l<6;l++){let M=fh("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let w=B[M.pt];M.ort.copy(w.ort);let p=w.sx>=innerWidth/2;return p!==M.rechts&&(M.rechts=p,M.seite=p?1:-1,M.breit=0,u||(M.el.classList.toggle("lw-nach-rechts",p),M.el.classList.toggle("lw-nach-links",!p))),M.a},lx.push(M)}let ar=B.map((l,M)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,M)),op=(function(){let l=ut.versteckt.slice();for(let M=l.length-1;M>0;M--){let w=Math.floor(H()*(M+1)),p=l[M];l[M]=l[w],l[w]=p}return ut.fest.concat(l).map(function(M){let w=fh(ug(M),!0);w.el.classList.add("lw-versteckt"),w.text=M,w.id=null,w.hoch0=w.hoch;let p=null;return w.wo=function(){let P=w.id;return!P||P.lbl<.004?(p=null,w.zug=0,0):(w.ort.copy(P.ort),p===null&&(p=P.sx>=$r||P.sx<-900,w.seite=u?0:p?1:-1,w.breit=0,u||(w.el.classList.toggle("lw-nach-rechts",p),w.el.classList.toggle("lw-nach-links",!p)),w.el.classList.remove("lw-plopp"),w.el.offsetWidth,w.el.classList.add("lw-plopp")),w.hoch=w.hoch0+(P.schieb||0),w.zug=P.zug||0,P.lbl*(P.dimm===void 0?1:P.dimm)*f(As-8,As-34,P.sy+w.hoch+12))},w})})(),ph=()=>op.find(l=>!l.id)||op.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||op.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,M)=>(l.id.seit||0)-(M.id.seit||0))[0];function cx(l){if(l.schild)return!0;let M=ph();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=l,l.schild=M,l.spruch=M.text,!0):!1}B.forEach(function(l){if(!l.text)return;let M=fh(l.text,l.ab.x>0);if(!l.versteckt){M.wo=function(){return M.ort.copy(l.ort),l.sicht};return}M.el.classList.add("lw-versteckt");let w=null,p=!1;M.wo=function(){if(l.sicht<.004)return p=!1,0;p||(p=!0,M.el.innerHTML=ug(ox()),M.breit=0),M.ort.copy(l.ort);let P=l.sx>=innerWidth/2;return P!==w&&(w=P,M.seite=P?1:-1,M.breit=0,u||(M.el.classList.toggle("lw-nach-rechts",P),M.el.classList.toggle("lw-nach-links",!P))),l.sicht}});let $r=0,Fa=0,lp=Nr.find(l=>l.ort==="ideen")||null,hg=lp?lp.el.querySelector("h2"):null,As=600,ux=["funke","linie","loesungen"].map(l=>Nr.find(M=>M.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function hx(){let l=hg?hg.getBoundingClientRect().top-(lp.sicht<.5?innerHeight*.075:0):innerHeight*.74;ux.forEach(M=>{M.s.sicht>.03&&(l=Math.min(l,M.h2.getBoundingClientRect().top))}),As=l}function cp(l,M){let w=innerWidth,p=innerHeight;if(l.sx<-900)return!1;let P=l.schild||ph(),q=(P&&(P.breit||P.el.offsetWidth)||230)*_(5.5/Math.max(.5,ot.uFokus.value-l.nah),.98,1.3);if(u)return(M?l.vz<.3||l.nah<.35||l.sy<172||l.sy>As-60:l.vz<.1||l.sy<120||l.sy>As-26)?!1:!(Math.abs(l.sy-19-Fa)<32&&Math.abs(_(l.sx,q/2+10,w-q/2-10)-$r)<q/2+22);if(M){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(p*.69,As-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>As-30||l.sx<8||l.sx>w-8)return!1;let Z=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=$r;if((Z?w-l.sx:l.sx)<13+q+(M?18:0))return!1;let ue=Z?l.sx:l.sx-13-q,ee=Z?l.sx+13+q:l.sx;return!(Math.abs(l.sy-Fa)<34&&$r>ue-26&&$r<ee+26)}function fx(l){let M=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(u)return l.sy>=110&&l.sy<=As-26&&l.sx>20&&l.sx<M-20;if(l.sy<80||l.sy>As-30||l.sx<8||l.sx>M-8)return!1;let w=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?M-l.sx:l.sx)>=13+w*.9}let fg=new Di,up=S(),dg=S(),Gc=S();function dx(l){let M=Vo;if(M<.05)return 1.5;dg.set(ls.x/M,ls.y/M,0),up.copy(l.weit).applyQuaternion(Il);let w=innerHeight/(2*Math.tan(xt.fov*Math.PI/360)),p=ot.uFokus.value,P=Math.max(.01,up.length()),q=0;for(let Z=1;Z<=6;Z++){let ue=Z*.25;fg.setFromAxisAngle(dg,M*ue),Gc.copy(up).applyQuaternion(fg);let ee=w/Math.max(1,p-Gc.z),xe=$r+Gc.x*ee,fe=Fa-Gc.y*ee;if(Gc.z/P<.06||fe<96||fe>As-36||xe<40||xe>innerWidth-40)break;q=ue}return q}function px(l){let M=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>As-56)return!1;if(u)return!0;let w=l.schild||ph(),p=(w&&(w.breit||w.el.offsetWidth)||230)*1.06,P=l.sx>=$r;if((P?M-l.sx:l.sx)<13+p+10)return!1;let q=P?l.sx:l.sx-13-p,Z=P?l.sx+13+p:l.sx;return!(Math.abs(l.sy-Fa)<34&&$r>q-26&&$r<Z+26)}function mx(l){let M=l.schild||ph(),w=(M&&M.breit||230)*1.1,p=l.sx>=$r,P=u?_(l.sx,w/2+10,innerWidth-w/2-10)-w/2:p?l.sx:l.sx-15-w,q=P+w+(u?0:15),Z=l.sy+(u?-19:0);for(let ue=0;ue<ar.length;ue++){let ee=B[ar[ue]];if(ee===l||!(ee.zeigen&&ee.t===0||ee.lbl>.02)||ee.sx<-900)continue;if(Math.abs(ee.sy-l.sy)<26&&Math.abs(ee.sx-l.sx)<70)return!1;let xe=ee.schild;if(!xe)continue;let fe=(xe.breit||230)*(xe.k||1)/2,ge=xe.da?xe.x:ee.sx+(xe.seite||0)*(fe+13),Oe=xe.da?xe.y:ee.sy;if(Math.abs(Oe-Z)<42&&P<ge+fe+16&&q>ge-fe-16)return!1}return!0}function pg(l){let M=l.schild;if(!M||l.sx<-900)return 0;let w=(M.breit||230)*(M.k||1)/2,p=(M.seite||0)*(w+(M.luft||13));for(let P=0;P<ar.length;P++){let q=B[ar[P]];if(q===l||!(q.lbl>.03)||!q.schild||!q.schild.da)continue;let Z=q.schild,ue=Z.breit*(Z.k||1)/2;for(let ee=1;ee<=5;ee++){let xe=ee/6,fe=l.sx+($r-l.sx)*xe+p,ge=l.sy+(Fa-l.sy)*xe+(M.hoch||0);if(Math.abs(fe-Z.x)<w+ue+10&&Math.abs(ge-Z.y)<30)return 0}}return 1}Ns.forEach(function(l,M){let w=fh(l.text,l.seite>0),p=Ye(M),P=M===0,q=M===Le-1;w.el.classList.add("lw-antwort","lw-zufluss"),l.schild=w,u?(w.randX=l.seite,w.hoch=-34,w.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(w.luft=6,w.hoch=2),w.wo=function(){let Z=ot.uFront.value,ue=Z-p;return!(Kn>J.zuend)||ue<-ft-qt||ue>1.6?0:(w.ort.copy(l.p[0]),u?(P?f(-ft+.05,-ft+.3,ue):f(-qt-.02,-qt+.08,ue))*(1-(q?f(.25,.5,ue):f(-.08,.02,ue))):f(-ft,-ft+.28,ue)*(1-f(.9,1.3,ue)))}});let gx=1.9,mg=.14,vx=.96,xx=2.2,gg=.995,hp=l=>gg-rg-l*rx,vg=-9,xg=0;function _x(l,M,w){let p=Math.tan(xt.fov*Math.PI/360),P=_(w,mn,ci);cg(P,Bc),xt.getWorldDirection(Ks);let q=2*Math.max(.5,gr.copy(Bc).sub(xt.position).dot(Ks))*p/innerHeight,Z=1-f(R+.9,he-.45,P);Bc.x+=ca*20*q*Z*Oo,Bc.y-=Ia*12*q*Z*Oo,Vi.copy(Bc),Gi.copy(Vi).project(xt),$r=(Gi.x*.5+.5)*innerWidth,Fa=(-Gi.y*.5+.5)*innerHeight;let ue=mi.material.uniforms,ee=1,xe=0,fe=2.4,ge=M*.045/J.auftakt,Oe=Math.exp(-Math.pow((ge-.036)/.0055,2));ng<.034&&ge>=.034&&ge<.05&&qi>0&&(En.ereignis("zuenden"),ch=Xt,Qd=Xt*7.31%1),ng=ge,ge<.05?(ee=f(.031,.037,ge),xe=0,fe=2.4,lh&&(lh.style.opacity=(1-f(.016,.025,ge)).toFixed(3)),Pl&&(Pl.style.setProperty("--lw-weg",f(.004,.026,ge).toFixed(3)),Pl.style.setProperty("--lw-fort",f(.002,.012,ge).toFixed(3))),ep=!1):ep||(ep=!0,lh&&(lh.style.opacity="0"),Pl&&(Pl.style.setProperty("--lw-weg","1"),Pl.style.setProperty("--lw-fort","1")));let He=(w-R)/(he-R),je=Pe(M),$e=je>0&&M<Ce;np=He;let de=!$e&&M>=Ce?O:0,lt=0,vn=0,Ct=0,nt=!1;{let hn=_((M-J.ring[0])/(J.ring[1]-J.ring[0]),0,1);Go=1-(1-hn)*(1-hn)*(1-hn)}{let hn=_((M-J.eng[0])/(J.zuend-J.eng[0]),0,1);vr=hn*hn*(.55+.45*hn)}if($s=f(J.zuend-.003,J.zuend+.0015,M),hh=(Qi+(Ai-Qi)*Math.pow(1-vr,1.25))*(.1+.9*Go),$e){let hn=ot.uZug.value*.18/(he-R),fn=f(.03,.4,Math.abs(ot.uZug.value)),Hn=f(.3,1,je)*(1-f(Ce-.0035,Ce-4e-4,M));Ho=f(ss[0],ss[1],He)*(1-f(ss[2],ss[3],He));{let $n=so?io-Ym:0,ze=so?ro-Km:0;Ym=io,Km=ro;let N=Math.abs($n)<.4&&Math.abs(ze)<.4?1:0,De=1-Math.exp(-l*5),et=Math.max(l,.008),Yn=1-Math.exp(-l*9);Oc+=(io-Oc)*Yn,Hc+=(ro-Hc)*Yn;let _n=Math.max(Math.abs(Oc),Math.abs(Hc)),ui=Math.hypot(Oc,Hc)||1,Wt=gx*Math.pow(_((_n-mg)/(vx-mg),0,1),xx)*Oo*(Yd?1:0),Ti=(-($n/et)*1.35*N-Oc/ui*Wt-Fc*1+(u?.3:.03))*Hn,tr=(-(ze/et)*1.35*N-Hc/ui*Wt-_(qi*22,-.5,.5)*Hn*(1-f(.45,.62,He)))*Hn;ls.x+=(tr-ls.x)*De,ls.y+=(Ti-ls.y)*De;{let Xn=Math.hypot(ls.x,ls.y);Xn>3.4&&ls.multiplyScalar(3.4/Xn)}let Xi=Math.hypot(ls.x,ls.y);Xi>1e-5&&(Qm.set(ls.x/Xi,ls.y/Xi,0),jm.setFromAxisAngle(Qm,Xi*l),Il.premultiply(jm).normalize(),$m+=Xi*l),Vo=Xi}xt.getWorldDirection(Ks),Jm.copy(xt.position).sub(Vi).normalize(),sp.set(0,-w,0),sg.copy(og).invert().premultiply(co),og.copy(co);let Kt=Qa;for(let $n=0;$n<O;$n++){let ze=B[$n],N=_((He-(ze.g-ze.reise))/ze.reise,0,1);N>0&&!ze.los&&(ze.flugMit=!!(ze.zeigen&&ze.schild));let De=N>0&&ze.flugMit,et=De?N*(.55+.45*N):N*N*(.3+.7*N);if(ze.eFlug=et,N>0&&N<1){(ze.eAlt===null||ze.eAlt===void 0)&&(ze.eAlt=et,ze.ev=0,ze.bew=0);let Xn=(et-ze.eAlt)/Math.max(l,.001),Si=Math.sign(ze.ev)*f(.05,.25,Math.abs(ze.ev));ze.eAlt=et,ze.ev+=(Xn-ze.ev)*(1-Math.exp(-l*6)),ze.bew+=(Si-ze.bew)*(1-Math.exp(-l*(Si*ze.bew>=0&&Math.abs(Si)>Math.abs(ze.bew)?7:4.5)))}else ze.eAlt=null,ze.ev=0,ze.bew=0;let Yn=f(ze.geb,ze.geb+.26,je);ze.eb=Yn;let _n=.8+.2*Math.sin(Xt*(.45+ze.k%.9)+ze.k)+.55*Math.pow(Math.max(0,Math.sin(Xt*(.11+ze.k*7.7%.09)+ze.k*3.1)),60),ui=Yn*(1-f(.88,1,N)),Wt=.024*(1-et);if(oo.copy(ze.heim),!ze.text||ze.versteckt){Gi.copy(Vi).addScaledVector(ze.weit,1+.6*(1-Yn)*(1-Yn)),oo.lerp(Gi,Ho);let Xn=ze.weit.dot(Jm),Si=Xn/Math.max(.01,ze.weit.length());ze.dvz=(ze.dvz||0)+((Si-(ze.vz||0))/Math.max(l,.001)-(ze.dvz||0))*(1-Math.exp(-l*4)),ze.vz=Si,ze.nah=Xn}if(N>0){if(ze.los||(ze.los=S().copy(oo),ze.tVor=N,ze.tBew=Xt,N<.7&&(ze.flugMit||ze.hell>1.2)&&(ze.schweif=xm())),N>ze.tVor+1e-6&&(ze.tBew=Xt),De){let Xn=f(0,.4,N)*_((N-ze.tVor)/Math.max(l,.001)/.25,0,1);Xn>.001&&(ag.identity().slerp(sg,Xn),ze.los.sub(sp).applyQuaternion(ag).add(sp))}ze.tVor=N,oo.copy(ze.los)}else ze.los=null,ze.flugMit=!1;if((N<=0||N>=1)&&ze.schweif>=0){let Xn=ze.schweif*(bs+1)*2;for(let Si=0;Si<(bs+1)*2;Si++)Kt.aa[Xn+Si]=0;Fo(ze)}ze.t=N;let Ti=Math.exp(-Math.max(0,Xt-ze.klick)*1.6),tr=_(N-hn/ze.reise,0,1);ze.ort.set(oo.x+Math.sin(Xt*.33+ze.k)*Wt,oo.y+Math.sin(Xt*.29+ze.k*1.7)*Wt,oo.z).lerp(Vi,et);{let Xn=De?tr*(.55+.45*tr):tr*tr*(.3+.7*tr);gr.copy(oo).lerp(Vi,Xn)}if(ze.schweif>=0&&ze.los){let Xn=Math.abs(ze.bew||0),Si=(ze.bew||0)<0,dn=(De?.24:.17)*f(0,.7,Xn),Me=ui*f(0,.09,N)*(1-f(.8,.97,N))*(De?.62:.2*Math.min(1.5,ze.hell))*f(0,.45,Xn),Fe=(De?7.5:4.2)*(u?.8:1);Ua.copy(Vi).sub(ze.los).normalize();for(let Ue=0;Ue<=bs;Ue++){let Bn=(ze.schweif*(bs+1)+Ue)*2,hi=Ue*dn/bs,_r=Si?Math.min(1,et+hi):Math.max(0,et-hi);Gi.copy(ze.los).lerp(Vi,_r),Kt.pos.set([Gi.x,Gi.y,Gi.z,Gi.x,Gi.y,Gi.z],Bn*3),Kt.tan.set([Ua.x,Ua.y,Ua.z,Ua.x,Ua.y,Ua.z],Bn*3),Kt.aa[Bn]=Kt.aa[Bn+1]=(Si?et+hi<1:et>hi)?Me:0,Kt.bb[Bn]=Kt.bb[Bn+1]=Fe*(1-.82*Ue/bs)}nt=!0}ui>.05?(Gi.copy(ze.ort).project(xt),ze.sx=(Gi.x*.5+.5)*innerWidth,ze.sy=(-Gi.y*.5+.5)*innerHeight):ze.sx=-999,ze.hov=ze.lbl,Se.set([ze.ort.x,ze.ort.y,ze.ort.z,gr.x,gr.y,gr.z],$n*6);let Xi=ze.schweif>=0&&N>0?f(0,.12,N)*f(0,.5,Math.abs(ze.bew||0)):0;Ne[$n*2]=ui*ze.hell*(_n+1.3*et)*(1+1.4*ze.hov+2.2*Ti+(De?.9:.5)*Xi),Ne[$n*2+1]=ui*ze.hell*(N>0&&N<1?1:0)*fn*(ze.schweif>=0?.35:1),Qe[$n*2]=ze.gr*(1+.6*ze.hov+.9*Ti+(De?.35:.15)*Xi),Ke[$n*2]=Ke[$n*2+1]=Math.min(1,ze.hov*1.6+(De?1:0)),ze.sicht=ze.versteckt?ze.hov*ui:f(ze.auf,ze.auf+.07,He)*(1-f(.55,.92,N)),de+=f(0,.028,He-ze.g);{let Xn=(He-ze.g)/.06;Xn>0&&Xn<1&&(lt+=Math.sin(Xn*Math.PI)*(1-Xn))}He>=ze.g&&vn++,N>=.94&&Ct++}lt=Math.min(lt,1.1),Dl+=(lt-Dl)*(1-Math.exp(-l*5)),lt=Dl;{let $n=u?2:6,ze=1-Math.exp(-l*7),N=He>ig,De=innerWidth,et=Vo<.5,Yn=et?1.5:.7;hx(),He<ig-.02&&B.forEach(dn=>{dn.fin=!1}),ar.forEach(dn=>{let Me=B[dn];Me.t>=.985?Me.zeigen&&(Me.zeigen=!1,Me.sperre=Xt+2):Me.t>0&&Me.t<.9&&qi<0&&Me.flugMit&&!Me.zeigen&&Me.schild&&Me.schild.id===Me?(Me.zeigen=!0,Me.seit=Xt,Me.dimm=1):Me.zeigen&&Me.t===0&&!(N&&Me.fin?Me.sx>0&&Me.sx<De&&Me.sy>60&&Me.sy<As-24&&Me.vz>-.3:Xt-Me.seit<Yn?fx(Me):cp(Me,!1))&&(Me.zeigen=!1,Me.fin=!1,Me.sperre=Xt+1.2)}),He<Ll-.02&&(Ll=-9);let _n=-1,ui=9;for(let dn=0;dn<O;dn++){let Me=B[dn],Fe=Me.g-Me.reise;Me.t===0&&Fe>He&&Fe<ui&&(ui=Fe,_n=dn)}let Wt=(dn,Me)=>pg(B[Me])-pg(B[dn])||B[dn].seit-B[Me].seit,Ti=dn=>!ar.some(Me=>B[Me].fin&&B[Me].finPlatz===dn&&(B[Me].zeigen||B[Me].t>0&&B[Me].t<1));if(N){let dn=ar.filter(Me=>{let Fe=B[Me];return Fe.zeigen&&Fe.t===0&&!Fe.fin}).sort(Wt);for(let Me=dn.length-1;Me>=0;Me--){let Fe=B[dn[Me]],Ue=0;for(;Ue<$n&&!(Ti(Ue)&&hp(Ue)>=He+.003);)Ue++;let Bn=Ue<$n?hp(Ue):He+.003,hi=Math.min(rg,gg-Bn);if(hi<.03){Fe.zeigen=!1;continue}Fe.g=Bn+hi,Fe.reise=hi,Fe.fin=!0,Fe.finPlatz=Ue<$n?Ue:-1}}else if(_n>=0&&!B[_n].zeigen&&ui-He<.03&&qi>0&&ui-Ll>.055){let dn=ar.filter(Fe=>B[Fe].t>0&&B[Fe].t<.985&&B[Fe].flugMit&&B[Fe].schild).map(Fe=>B[Fe].schild.seite),Me=ar.filter(Fe=>{let Ue=B[Fe];return Ue.zeigen&&Ue.t===0&&Ue.lbl>.5&&Xt-Ue.seit>.9&&(u?!dn.length:dn.indexOf(Ue.schild.seite)<0)}).sort(Wt)[0];if(Me!==void 0){let Fe=B[_n],Ue=B[Me];[Fe.g,Ue.g]=[Ue.g,Fe.g],[Fe.reise,Ue.reise]=[Ue.reise,Fe.reise],Ue.reise=.17,Ue.g=ui+.17,Ll=ui}}let tr=ar.filter(dn=>{let Me=B[dn];return Me.zeigen&&Me.t===0||Me.lbl>.02&&(!u||Me.t===0)}).length,Xi=et?je<.95?.4:.22:.14,Xn=!N;if(N)for(let dn=0;dn<$n;dn++)Ti(dn)&&hp(dn)>=He+.03&&(Xn=!0);let Si=N&&!Xn&&tr<2;if(Si&&(Xn=!0),tr<$n&&Xn&&je>.2&&Xt-ap>Xi){let dn=ar.filter(Me=>{let Fe=B[Me];return!Fe.zeigen&&Fe.t===0&&Fe.eb>.55&&!(Fe.sperre>Xt)&&(N&&!Si||Fe.g-Fe.reise-He>(Si?.015:.035))&&(et?cp(Fe,!0):px(Fe)&&(Fe.dauer=dx(Fe))>=(tr<2?.5:.75))}).sort((Me,Fe)=>et?B[Fe].nah-B[Me].nah:B[Fe].dauer-B[Me].dauer||B[Fe].nah-B[Me].nah);for(let Me=0;Me<dn.length&&tr<$n&&Xt-ap>Xi;Me++){let Fe=B[dn[Me]];if(mx(Fe)&&cx(Fe)&&(Fe.zeigen=!0,Fe.seit=Xt,Fe.schieb=0,Fe.dimm=1,Fe.fin=Si,Fe.finPlatz=-1,Fe.vzMin=et?.1:-.02,tr++,ap=Xt,Vo>.2&&Xt-vg>.28&&(vg=Xt,En.ereignis("tipp",dn[Me])),!N)){let Ue=null;for(let Bn=0;Bn<O;Bn++){let hi=B[Bn];!hi.zeigen&&hi.t===0&&(!Ue||hi.g-hi.reise>Ue.g-Ue.reise)&&(Ue=hi)}Ue&&Ue.g-Ue.reise>Fe.g-Fe.reise&&([Fe.g,Ue.g]=[Ue.g,Fe.g],[Fe.reise,Ue.reise]=[Ue.reise,Fe.reise])}}}B.forEach(dn=>{dn.vorn=0}),ar.forEach(dn=>{let Me=B[dn];Me.dimmZ=1,Me.schiebZ=0});{let dn=ar.filter(Me=>B[Me].lbl>.03&&B[Me].schild&&B[Me].schild.da);dn.forEach(Me=>{let Fe=B[Me],Ue=Fe.schild,Bn=Ue.breit*(Ue.k||1)/2+14,hi=11*(Ue.k||1)+14;Math.abs($r-Ue.x)<Bn&&Math.abs(Fa-Ue.y)<hi&&(Fe.dimmZ=0,Fe.t>0&&(Fe.wegF=!0))});for(let Me=0;Me<dn.length;Me++)for(let Fe=Me+1;Fe<dn.length;Fe++){let Ue=B[dn[Me]],Bn=B[dn[Fe]],hi=Ue.schild,_r=Bn.schild,wn=hi.y-(Ue.schieb||0),It=_r.y-(Bn.schieb||0),jt=Ue.t>0&&Xt-(Ue.tBew||-9)<.4,Ve=Bn.t>0&&Xt-(Bn.tBew||-9)<.4,Xe=jt||Ve;if(Math.abs(hi.x-_r.x)>(hi.breit*(hi.k||1)+_r.breit*(_r.k||1))/2+(Xe?34:12)||Math.abs(wn-It)>=(Xe?62:44))continue;if(Xe){(jt&&Ve?Ue.t>Bn.t?Ue:Bn:jt?Bn:Ue).dimmZ=0;continue}let ke=(44-Math.abs(wn-It))/2,at=wn<=It?Ue:Bn,wt=at===Ue?Bn:Ue;if(at.schiebZ-=ke,wt.schiebZ+=ke,Math.abs(hi.y-_r.y)<(et?21:34)&&Math.abs(hi.x-_r.x)<(hi.breit*(hi.k||1)+_r.breit*(_r.k||1))/2+(et?-4:10)){let ct=Ue.seit>Bn.seit?Ue:Bn;ct.dimmZ=0,et||(ct.dimm=Math.min(ct.dimm===void 0?1:ct.dimm,.5))}}ar.forEach(Me=>{let Fe=B[Me];Fe.t>0&&Fe.wegF?Fe.dimmZ=0:Fe.t===0&&(Fe.wegF=!1)})}zc=0,ar.forEach(dn=>{let Me=B[dn];Me.dimm=(Me.dimm===void 0?1:Me.dimm)+(Me.dimmZ-(Me.dimm===void 0?1:Me.dimm))*(1-Math.exp(-l*(Me.dimmZ<Me.dimm?15:9))),Me.schieb=(Me.schieb||0)+(Me.schiebZ-(Me.schieb||0))*(1-Math.exp(-l*5));let Fe=Me.zeigen?(Me.t>0?1:Me.fin?f(-.35,-.05,Me.vz):f(Me.vzMin===void 0?.1:Me.vzMin,(Me.vzMin===void 0?.1:Me.vzMin)+.2,Me.vz))*f(.3,.7,Ho):0;if(Me.lbl+=(Fe-Me.lbl)*ze,Me.t>0){let Ue=Me.sx>-900?Math.hypot(Me.sx-$r,Me.sy-Fa):0;(Me.d0===null||Me.d0===void 0)&&(Me.d0=Math.max(Ue,40));let Bn=Math.min(f(.08,.26,Ue/Me.d0),f(22,58,Ue))*(1-f(.9,.975,Me.t));Bn*=1-f(.15,.5,gr.copy(Me.ort).distanceTo(xt.position)-Vi.distanceTo(xt.position)),Me.lbl=Math.min(Me.lbl,Bn),Me.zug=1-Bn}else Me.d0=null,Me.zug=0;Me.vorn=Me.lbl,Me.zeigen&&Me.t>0&&(Me.mit=!0),Me.mit&&Me.t<.985&&(zc=Math.max(zc,f(.8,.985,Me.t))),Me.mit&&Me.t>=.95?(Me.mit=!1,qi>0&&!Me.wTon&&(Me.wTon=!0,tp=Xt,En.ereignis("wunsch",dn))):Me.t===0&&(Me.mit=!1,Me.wTon=!1)})}te.attributes.position.needsUpdate=!0,te.attributes.aA.needsUpdate=!0,te.attributes.aG.needsUpdate=!0,te.attributes.aS.needsUpdate=!0,$t.striche.material.uniforms.uStrich.value=fn,(nt||Kt.m.visible)&&["position","aTan","aA","aB"].forEach($n=>{Kt.g.attributes[$n].needsUpdate=!0}),Kt.m.visible=nt,Ct>uh&&uh>=0&&qi>0&&Xt-eg>.075&&(eg=Xt,En.ereignis("idee",Ct/O)),uh=Ct}else uh=He<=-.02?0:O,Ho=0,nx=-1,Ll=-9,zc=0,Vo=0,ls.set(0,0,0),Dl*=Math.exp(-l*1.6),M<Ce&&(Dl=0),lt=Dl,Qa.m.visible&&(Qa.m.visible=!1,Qa.aa.fill(0),B.forEach(Fo)),ar.forEach(hn=>{let fn=B[hn];fn.zeigen=!1,fn.lbl=0,fn.mit=!1,fn.zug=0});$t.punkte.visible=$t.striche.visible=$e;{let hn=$e&&Ho>.5&&!u;hn!==lg&&(lg=hn,i.classList.toggle("lw-o-wolke",hn))}Wo!==null&&Wo<J.ring[0]&&M>=J.ring[0]&&M<J.eng[0]&&qi>0&&(ip=Xt,En.ereignis("ring")),Wo!==null&&Wo<J.eng[0]+.003&&M>=J.eng[0]+.003&&qi>0&&En.ereignis("enger"),Wo!==null&&Wo<J.zuend&&M>=J.zuend&&qi>0&&(fa=Xt,ot.uWelle0.value.set(kc.x,kc.y,kc.z,Xt),En.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Wo=M;let dt=Xt-fa,Nt=fa>0&&dt>=0&&dt<4,bt=Nt?(1-Math.exp(-dt*30))*Math.exp(-dt*3):0,ye=Xt-ip,xn=ip>0&&ye>=0&&ye<3&&M<J.zuend?(1-Math.exp(-ye*20))*Math.exp(-ye*2.4):0,At=pr.material.uniforms;pr.visible=Go>.002&&$s<1&&M<J.zuend+.004,pr.visible&&(pr.position.copy(Vi),At.uR.value=hh,At.uB.value=(u?.019:.0165)*(1-.4*vr)+.005,At.uA.value=f(0,.22,Go)*(.8+2*vr*vr+.55*xn)*(1-$s),At.uEng.value=vr,At.uInnen.value=.1*Go+1.25*Math.pow(vr,1.5));let Gn=ji.material.uniforms;if(ji.visible=Nt||vr>.02&&$s<1,ji.visible){let hn=Nt?kc:Vi,fn=2*Math.max(.5,gr.copy(hn).sub(xt.position).dot(Ks))*p/innerHeight;ji.position.copy(hn),Gn.uPx.value=u?620:900,ji.scale.setScalar(Gn.uPx.value*fn),Gn.uA.value=Nt?dt:-1,Gn.uEng.value=vr*vr*(1-$s)}if(Us.visible=Nt&&dt<1,Us.visible){let hn=Us.material.uniforms;Us.position.copy(kc),hn.uR.value=.1+(u?2.4:3.2)*(1-Math.exp(-dt*4.5)),hn.uB.value=.012+.03*dt,hn.uA.value=Math.exp(-dt*5.5)*.55*(1-Math.exp(-dt*40))}let Ze=Oi.material.uniforms,Ln=M>J.zuend,Cn=0,gi=-1,Pn=0,Dn=0;if(a&&(rp+=((lo===null?0:(w-lo)/Math.max(l,.004))-rp)*(1-Math.exp(-l*9))),Ns.forEach(function(hn,fn){let Hn=Ye(fn),Kt=Ln?_((w-(Hn-ft))/ft,0,1):0;hn.z.set(Kt*Kt*(3-2*Kt)*.55+Kt*.45,f(Hn+.05,Hn+1.05,w),f(Hn-ft+.3,Hn-.2,w)*(1-f(Hn+.9,Hn+2.7,w)),Ln?f(Hn-ft,Hn-ft+.32,w):0);let $n=a?Hn-(hn.vor||0):Hn,ze=Ln?f($n,$n+.32,w):0;if(Cn+=ze,a){if(w<$n-.3||!Ln)hn.tonDa=!1,hn.blitzZeit=-99,hn.tAn=-99;else if(!hn.tonDa)if(lo!==null&&lo<$n&&qi>0){let ui=Math.min(rp,(w-lo)/Math.max(l,.004)*1.5),Wt=w>=$n?0:ui>1e-4?($n-w)/ui:9;if(Wt<.11){let Ti=En.muendung?En.muendung(fn,Wt):null;(Ti!==null||Wt===0)&&(hn.tonDa=!0,hn.blitzZeit=Xt+(Ti||0),hn.tAn=-99)}}else w>=$n&&(hn.tonDa=!0)}else lo!==null&&lo<Hn&&w>=Hn&&qi>0&&Ln?(hn.blitzZeit=Xt,hn.tAn=-99,En.ereignis("muendung",fn)):w<Hn-.05&&(hn.blitzZeit=-99,hn.tAn=-99);let N=Xt-hn.blitzZeit,De=hn.blitzZeit>0&&N>=0&&N<4,et=De?Math.exp(-N*2.1)*(1-Math.exp(-N*16)):0,Yn=a&&hn.pT?-hn.pT.y:Hn-kt,_n=De?Yn+N*2.6:99;if(hn.blitz=Ln?.45*Math.exp(-Math.pow((w-$n)/.38,2))+.9*et:0,De&&_n>=w-.05&&hn.tAn<0&&(hn.tAn=Xt),Ze.uKom.value[fn].set(Yn,ze,_n,De?Math.exp(-N*.9)*(1-Math.exp(-N*25))*(1-f(w-.1,w+.3,_n))*1.1:0),hn.tAn>0){let ui=Xt-hn.tAn;ui<2.5&&(Dn=Math.max(Dn,(1-Math.exp(-ui*14))*Math.exp(-ui*2.4)))}hn.blitz>Pn&&(Pn=hn.blitz,gi=fn)}),lo=w,Ms.visible=Ln&&w>Ye(0)-ft-.05&&w<Ye(Le-1)+2.8,yl.visible=Pn>.01,yl.visible){let hn=Ns[gi],fn=a&&hn.pT?hn.pT:hn.p[3],Hn=yl.material.uniforms,Kt=2*Math.max(.5,gr.copy(fn).sub(xt.position).dot(Ks))*p/innerHeight;Hn.uStark.value=Math.min(.9,.75*Pn),Hn.uUnruhe.value=.15,Hn.uGlimm.value=0,Hn.uSplit.value.set(9,0),Hn.uBunt.value=0,Hn.uWeich.value=1,ei(yl,fn,1.4+1.4*Pn,(15+26*Pn)*(u?.7:1),Kt)}let _i=2*Math.max(.5,Math.hypot(xt.position.x,xt.position.z))*p/innerHeight;Oi.visible=M>=J.zuend-.001&&w>Te+.005&&w<30,Oi.visible&&(Ze.uKern.value=(u?1.3:1.55)*_i,Ze.uEnde.value=w,Ze.uAn.value=1,Ze.uZuend.value=Nt?Math.exp(-dt*5)*.6:0,Ze.uBreit.value=Math.min(1.8,((Ze.uKern.value*(1+Le*Ze.uSchritt.value)*2.7+2*_i)*2+4*_i)*2.8*3.4));let Wi=de/O,Qr=f(Te,Bt,w),jr=1-f(.5,.9,Wi),yi=Math.abs(qi);jd-=l,(jd<=0||yi>.02&&tg<=.02&&Xt-ch>.7)&&jr>0&&ee>.9&&(ch=Xt,Qd=Xt*7.31%1,jd=3+Xt*3.7%1*1.4),tg=yi;let cs=Xt-ch;ue.uSplit.value.set(jr>0?cs:9,Qd);let xr=Xt-tp,ln=Math.max(zc,xr>=0&&xr<3.5?Math.exp(-xr*2.3):0)*1.45;ue.uGlimm.value=(Math.exp(-cs*5)*.55+Math.min(.6,yi*7))*(.35+.65*jr)+lt*.7+ot.uPuls.value*.5+Oe*1.4+ln*1.05+xn*.9+vr*vr*(1-$s)*.8+bt*1.2+Dn*.9,ue.uGlimm.value+=.7*f(.92,1,Wi)*(1-$s),ue.uUnruhe.value=(1-.62*Wi)*(1-.5*Qr)+vr*(1-$s)*.5,ue.uFlach.value=xe,ue.uStark.value=ee*(1-f(-.2,4,w)*.85);let us=f(J.zuend-.0015,J.zuend+.0025,M),Rs=1-.5*Math.pow(vr,1.4),or=f(.92,1,Wi)*(1-us),Js=(ge<.05?fe:2.4+4.6*Wi+.6*Qr+lt*.9)*(1+.9*Oe+.36*ln+.3*xn+.25*Dn),er=(13+37*Wi+14*Qr)*(1+lt*.12+1.5*Oe+.42*ln+.3*xn+.18*Dn)*(u?.65:1)*Rs*(1+.3*or),pa=(2.2+.22*Cn)*(1+.35*Dn)*(u?.85:1),en=(13+1.6*Cn)*(1+.45*Dn+.35*bt)*(u?.75:1);ei(mi,Vi,Js+(pa-Js)*us,er+(en-er)*us,q),mi.visible=ue.uStark.value>.002,ue.uWarm.value=f(0,.3,Wi)*(1-us)*(1-.6*vr),ot.uFunkeL.value.set(Vi.x,Vi.y,Vi.z,ue.uStark.value*(.6+.9*Wi+.5*xn+.5*vr*(1-$s)+1.6*bt+.6*Dn)),ot.uRingL.value.set(Vi.x,Vi.y,Vi.z,hh),ot.uRingHell.value=pr.visible?f(0,.5,Go)*(.35+2*vr)*(1-$s):0,ot.uStrahlL.value.set(Te,w,Oi.visible?(.42+.085*Cn)*(1+1.5*bt):0,Ze.uKern.value*(1+Ze.uSchritt.value*Cn)*2.7+2*_i),xg=Cn}Ft.forEach(function(l){let M=l.b/2+.04,w=l.h/2+.04,p=[],P=[];[[0,w,M,w,0,.25],[M,w,M,-w,.25,.7],[M,-w,0,-w,.7,1]].forEach(ue=>{[1,-1].forEach(ee=>{p.push(ue[0]*ee,ue[1],0,ue[2]*ee,ue[3],0),P.push(ue[4],ue[5])})});let q=new oi;q.setAttribute("position",new ai(p,3)),q.setAttribute("aL",new ai(P,1));let Z=new ks(q,Uo.material.clone());Z.renderOrder=16,Z.frustumCulled=!1,l.gruppe.add(Z),l.rahmen=Z.material.uniforms});let _g=ut.farben.map(function(l,M){let w=Nc("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");w.fest=!0,w.platz=w.el.querySelector("i"),w.platzA=-1,w.sicht=0;let p={};return ie(Rn(M)).getRGB(p,Bi),w.el.style.setProperty("--lw-f","rgb("+[p.r,p.g,p.b].map(P=>Math.round((P*.42+.58)*255)).join(",")+")"),w.wo=function(){return w.sicht},w}),Fl=[],fp=[],yg=new Float32Array(We),dp=new Float32Array(We),pp=S(),mh=S(),Gi=S(),Ua=S();for(let l=0;l<We;l++)Fl.push(S()),fp.push({x:0,y:0,w:0});let Wc=new oi,Mg=new Float32Array(We*6),mp=new Float32Array(We*2);Wc.setAttribute("position",new Qt(Mg,3).setUsage(Vs)),Wc.setAttribute("aA",new Qt(mp,1).setUsage(Vs));let gh=new ks(Wc,new Un(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},on)));gh.frustumCulled=!1,gh.renderOrder=5,Gt.add(gh);let gp=-1,bg=0,vh=1.4,xh=null;function Sg(){let l=Math.tan(wl*Math.PI/360),M=xt.aspect<.8;!xh&&to&&(xh=to.closest(".lw-text"));let w=xh?xh.offsetTop:0;return(w>20?1-2*Math.max(M?120:96,w-(M?26:58))/innerHeight:M?.7:.53)*6.2*l}function yx(l,M){let w=Math.tan(xt.fov*Math.PI/360),[p,P]=Ft,q=Fs,Z=M>4.7&&M<P.oben_s-3||!!q&&M>P.unten_s+4.6&&M<q.oben_s-2.4,ue=yt&&!u?f(bn+.62,bn+.9,M)*(1-f(bn+1.9,bn+2.3,M)):0;if(Z){xt.getWorldDirection(Ks),pp.setFromMatrixColumn(xt.matrixWorld,0),mh.setFromMatrixColumn(xt.matrixWorld,1);let ge=0;for(let je=0;je<We;je++){let $e=fp[je];Mi(je,M,Ja,Fl[je],Ua),$e.w=2*Math.max(.5,gr.copy(Fl[je]).sub(xt.position).dot(Ks))*w/innerHeight,gr.copy(Fl[je]).project(xt),$e.x=(gr.x*.5+.5)*innerWidth,$e.y=(-gr.y*.5+.5)*innerHeight,ge=Math.max(ge,$e.y),Mi(je,M+.85,Ja,Gi,Ua),Gi.project(xt),yg[je]=(Gi.x*.5+.5)*innerWidth}let Oe=ge+(u?46:70);for(let je=0;je<We;je++)dp[je]=_(yg[je],70,innerWidth-70);let He=1-f(bn+2.6,bn+4.2,M);for(let je=0;je<We;je++){let $e=_g[je],de=fp[je],lt=Ge(je),vn=u?4.9+.5*je:5+.29*je,Ct,nt;if(u)Ct=f(lt-.83,lt-.63,M)*(je<We-1?1-f(lt-.05,lt+.13,M):1-f(lt+.35,lt+.7,M)),nt=f(lt-.83,lt-.63,M);else{Ct=f(lt-.95,lt-.45,M)*He,nt=f(lt-.4,lt-.15,M)*(je<We-1?1-f(lt+Vt-.65,lt+Vt-.42,M):yt?1-f(bn+.3,bn+.5,M):1)*(1-f(bn+1.6,bn+2.6,M)),nt=Math.max(nt,ue);let ye=_(Math.round((M-An)/Vt),0,We-1),xn=f(An-1.2,An-.7,M)*(1-f(bn+(yt?.3:.4),bn+(yt?.7:1.2),M));je!==ye&&(Ct*=1-.55*xn)}let dt=je===p.leit?p:P,Nt=je===p.leit?f(dr+.05,dr+1.05,M)*(1-f(p.oben_s-3.9,p.oben_s-2.7,M)):je===P.leit?f(p.unten_s+5.2,p.unten_s+6.2,M)*(1-f(P.oben_s-3.9,P.oben_s-2.7,M)):0;if(q&&je===q.leit){let ye=f(P.unten_s+5.2,P.unten_s+6.2,M)*(1-f(q.oben_s-3.9,q.oben_s-2.7,M));ye>Nt&&(Nt=ye,dt=q)}Ct=Math.max(Ct,Nt),nt=Math.max(nt,f(.5,1,Nt));{let ye=Nt>.02?dt.leitText:yt&&(u||M>bn+.56)?yt[je]:ut.farben[je][1];$e.platz.textContent!==ye&&($e.el.classList.toggle("lw-leit",Nt>.02),$e.el.classList.toggle("lw-konz",!!yt&&ye===yt[je]),$e.platz.textContent=ye,$e.breit=Math.max($e.el.offsetWidth,$e.platz.offsetWidth)+8||0)}$e.sicht=Ct,$e.ort.copy(Fl[je]).addScaledVector(pp,(dp[je]-de.x)*de.w).addScaledVector(mh,(de.y-Oe)*de.w),Math.abs(nt-$e.platzA)>.004&&($e.platzA=nt,$e.platz.style.opacity=nt.toFixed(3));let bt=(Oe-15-de.y-10)/Math.max(1,Oe-de.y);gr.copy(Fl[je]).addScaledVector(mh,-10*de.w),Gi.copy(gr).addScaledVector(pp,(dp[je]-de.x)*de.w*bt).addScaledVector(mh,-(Oe-15-de.y-10)*de.w),Mg.set([gr.x,gr.y,gr.z,Gi.x,Gi.y,Gi.z],je*6),mp[je*2]=Ct*.22,mp[je*2+1]=Ct*.8}Wc.attributes.position.needsUpdate=!0,Wc.attributes.aA.needsUpdate=!0}else for(let ge=0;ge<We;ge++)_g[ge].sicht=0;gh.visible=!1;let ee=_(Math.floor((M-An)/Vt)+1,0,We);ee>gp&&gp>=0&&qi>0&&Xt-bg>.09&&(bg=Xt,En.ereignis("bahn",ee-1)),gp=ee;let xe=f(Rt-1.5,Rt+1.2,M),fe=Ri.material.uniforms;if(Ri.visible=xe>.001,Ri.visible){xt.getWorldDirection(Ks);let ge=2*Math.max(.5,gr.copy(Ni).sub(xt.position).dot(Ks))*w/innerHeight;vh+=(Sg()-vh)*(1-Math.exp(-l*5)),fe.uStark.value=xe,fe.uGlimm.value=ot.uPuls.value*.7,fe.uUnruhe.value=.8-.1*Al,fe.uBunt.value=.6+.1*Al,ei(Ri,Ni,3.2+Al*1.5+ot.uPuls.value*1.2,(24+Al*13)*(u?.7:1),ge)}}let Eg=yn?Zs(yn.licht):null,Jr={t:0},Ul=yn?yn.baue({szene:Gt,kamera:xt,renderer:ne,U:ot,KUNDE:Ar,LEICHT:u,ADD:on,weich:f,klemme:_,tafel:Zs,v3:S,spektrum:ie,zuf:H,BAHN_X:St,S_ST:Ui,ZONE:Fs,L3:V,wurzel:e,html:i,Klang:En,schild:Nc,leuchten:mr,korn:ko,param:n,bandOrt:(l,M,w,p)=>Mi(l,M,Ja,w,p)}):null;window.addEventListener("resize",Jd),Jd(),ah();let qc=s==="z"||s==="z1"||s==="z3"?1:s==="zz"||s==="z2"||s==="z4"||a?2:0,Xc=null,_h=-1,vp=qc?(function(){let l=document.createElement("canvas"),M=l.getContext("2d");if(!M)return null;let w=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(w==="auto"?"":"z-index:"+w),t.insertAdjacentElement("afterend",l);let p=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],P=p.map(function(nt){let dt=document.createElement("canvas"),Nt=96,bt=Nt/2,ye=dt.getContext("2d");dt.width=dt.height=Nt;let xn=function(At,Gn,Ze,Ln,Cn){let gi=ye.createRadialGradient(0,0,0,0,0,Ze);gi.addColorStop(0,Ln),gi.addColorStop(.3,Cn),gi.addColorStop(1,"rgba(0,0,0,0)"),ye.save(),ye.translate(bt,bt),ye.scale(At,Gn),ye.fillStyle=gi,ye.beginPath(),ye.arc(0,0,Ze,0,6.2832),ye.fill(),ye.restore()};return ye.globalCompositeOperation="lighter",xn(1,1,bt*.5,"#ffffff",nt),xn(1,.085,bt,"#ffffff",nt),xn(.085,1,bt,"#ffffff",nt),dt}),q=[],Z=1,ue=0,ee=0,xe=!0,fe=0,ge=Math.random(),Oe=0,He=0,je=0,$e=function(){Z=Math.min(u?1.25:1.5,window.devicePixelRatio||1),ue=innerWidth,ee=innerHeight,l.width=Math.round(ue*Z),l.height=Math.round(ee*Z),xe=!0};$e(),window.addEventListener("resize",$e);let de=(nt,dt)=>nt+(dt-nt)*Math.random(),lt=(qc===2?120:64)*(u?.6:1),vn=qc===2?1.3:1;function Ct(nt,dt){let Nt=nt[2]-nt[0],bt=nt[3]-nt[1],ye=dt%1*2*(Nt+bt);return ye<Nt?[ye-Nt/2,-bt/2]:ye<Nt+bt?[Nt/2,ye-Nt-bt/2]:ye<2*Nt+bt?[Nt/2-(ye-Nt-bt),bt/2]:[-Nt/2,bt/2-(ye-2*Nt-bt)]}return{stoss(nt){let dt=nt[2]-nt[0],Nt=nt[3]-nt[1],bt=Math.hypot(dt,Nt)/2;He=(nt[0]+nt[2])/2,je=(nt[1]+nt[3])/2;for(let ye=0;ye<lt;ye++){let xn=Math.random()*6.2832,At=de(.42,1.12)*bt*(Math.random()<.2?1.2:1),Gn=de(1.7,2.6);q.push({x:Math.cos(xn)*dt*.04,y:Math.sin(xn)*Nt*.04,vx:Math.cos(xn)*At*Gn,vy:Math.sin(xn)*At*Gn*.8-de(0,30),zug:Gn,fall:de(18,46)*vn,r:de(8,17)*(Math.random()<.14?1.6:1)*vn*(u?.8:1),alt:-de(0,.12),leben:de(1.3,2.5),f:ye%p.length,ph:Math.random()*6.28,fl:de(7,15),a:de(.65,1)})}},bild(nt,dt,Nt){if(dt&&(He=(dt[0]+dt[2])/2,je=(dt[1]+dt[3])/2),dt&&Nt){if(fe-=nt,fe<=0){fe=(qc===2?.1:.2)*de(.5,1.5);let bt;if(Math.random()<.45){let ye=Math.random()*6.2832,xn=u?12.5:14.4,At=Math.min(dt[2]-dt[0],xn*22)/2+de(6,22),Gn=xn*1.25+de(6,16);bt=[Math.cos(ye)*At,(dt[3]-dt[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-xn*1.25+Math.sin(ye)*Gn]}else bt=Ct(dt,Math.random());q.push({x:bt[0],y:bt[1],vx:bt[0]*.012,vy:bt[1]*.012-4,zug:1,fall:0,r:de(8,15)*vn*(u?.8:1),alt:0,leben:de(1,1.7),f:Math.floor(Math.random()*p.length),ph:Math.random()*6.28,fl:de(5,9),a:de(.6,.95)})}if(qc===2&&(ge=(ge+nt/4.4)%1,Oe-=nt,Oe<=0)){Oe=.014;let bt=Ct(dt,ge);q.push({x:bt[0],y:bt[1],vx:0,vy:0,zug:1,fall:0,r:de(9,15),alt:0,leben:de(.4,.7),f:Math.random()<.5?7:Math.floor(ge*7),ph:0,fl:0,a:.85})}}if(!q.length){xe||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,l.width,l.height),xe=!0);return}xe=!1,M.setTransform(Z,0,0,Z,0,0),M.clearRect(0,0,ue,ee),M.globalCompositeOperation="lighter",q.length>320&&q.splice(0,q.length-320);for(let bt=q.length-1;bt>=0;bt--){let ye=q[bt];if(ye.alt+=nt,ye.alt>=ye.leben){q.splice(bt,1);continue}if(ye.alt<0)continue;let xn=Math.exp(-nt*ye.zug);ye.vx*=xn,ye.vy=ye.vy*xn+ye.fall*nt,ye.x+=ye.vx*nt,ye.y+=ye.vy*nt;let At=ye.alt/ye.leben,Gn=ye.a*Math.min(1,ye.alt*14)*(At>.55?1-(At-.55)/.45:1)*(ye.fl?.62+.38*Math.sin(ye.ph+ye.alt*ye.fl):1),Ze=ye.r*(1-.35*At);Gn<=.01||(M.globalAlpha=Gn,M.drawImage(P[ye.f],He+ye.x-Ze,je+ye.y-Ze,Ze*2,Ze*2))}M.globalAlpha=1}}})():null,xp=new ul,Zc=pe,_p=!0,yp=!document.hidden,Xt=0,Yc=null,yh=-99,Mp=null,Mh=0,wg=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){yp=!document.hidden,yp&&(xp.getDelta(),bh(1500),Ut.letzt=0,requestAnimationFrame(wp))}),window.addEventListener("resize",function(){bh(1500)});let bp=S(),da=S(),Kc=S(),Sp=S(),co=new Di,Mx=new Di,bx=new Di,Sx=new is,Ep=S(),Ex=new Di;function wx(l,M){let w=1-f(-1.5,1.5,l),p=M&&Kn<J.zuend?1-f(Ce+.0015,J.zuend-.005,Kn):0,P=M?1-p:1;Jt.a.material.uniforms.uDa.value=P,Jt.b.visible=p>.002,Jt.b.material.uniforms.uDa.value=p,rn.a.visible=w*P>.001,rn.a.material.uniforms.uHell.value=w*P,rn.b.visible=w*p>.002,rn.b.material.uniforms.uHell.value=w*p,p>.002&&(Ep.set(0,-l,0),[Jt.b,rn.b].forEach(function(q){q.quaternion.copy(Il),q.position.copy(Ep).applyQuaternion(Il).negate().add(Ep)})),gn.quaternion.copy(M?Il:Ex)}function wp(){if(!yp)return;requestAnimationFrame(wp);let l=Math.min(xp.getDelta(),.05);if(Ts)return;Xt+=l,Kn<0?(Br=no,Dc=Br):Br+=(no-Br)*(1-Math.exp(-l*6.5)),Math.abs(no-Br)<2e-5&&(Br=no),Kn=Zt(Br),ih=Fn(Br),qi+=((Br-Dc)/Math.max(l,.001)-qi)*(1-Math.exp(-l*8)),Dc=Br;let M=Eg?Eg(ih):0,w=Vd(Kn)+M,p=Cc(Kn)+M;be(p,_p?9:l),Mh+=((p-(Mp===null?p:Mp))/Math.max(l,.001)-Mh)*(1-Math.exp(-l*10)),Mp=p,ot.uZug.value=_(Mh*.11,-1.3,1.3),ot.uFront.value=p,ot.uZeit.value=Xt,ko.uniforms.uZeit.value=Xt%10,ot.uPuls.value*=Math.exp(-l*2.2),ot.uFluss.value+=l*(.85+1.25*Math.max(0,Mh)),ot.uNebel.value=1-f(-3,2,p),gn.visible=ot.uNebel.value>.001&&x.indexOf("nebel")<0,ca+=(io-ca)*(1-Math.exp(-l*3.5)),Ia+=(ro-Ia)*(1-Math.exp(-l*3.5)),Oo+=((so?1:0)-Oo)*(1-Math.exp(-l*5)),ot.uMausAn.value=Oo,so&&ot.uMaus.value.set(io,-ro),ao*=Math.exp(-l*1.4),Fc+=(ao-Fc)*(1-Math.exp(-l*5));let P=_(ca+Fc,-1.4,1.4);Yv(Br,P),Zv(),Yc===null?p>=0&&i.classList.add("lw-gebrochen"):Yc<0&&p>=0?(yh=Xt,i.classList.add("lw-gebrochen"),ot.uWelle0.value.set(aa.x,aa.y,aa.z,Xt),En.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):p<-.3&&Yc>=-.3&&i.classList.remove("lw-gebrochen"),Yc=p,wg!==null&&(yh=Xt-wg,ot.uWelle0.value.set(aa.x,aa.y,aa.z,yh));let q=Xt-yh,Z=q<6?Math.exp(-q*1.7):0,ue=q<2?Math.exp(-q*11):0,ee=q<3?Math.exp(-q*2.4)*(1-Math.exp(-q*22)):0,xe=f(-2,-1.3,p),fe=f(-1.5,-1,p)*(1-f(14,22,p)),ge=.44*(1-f(-1.6,-.9,p)),Oe=Math.exp(-Math.pow((p+.86)/.1,2));Uo.material.uniforms.uZeichne.value=xe,Uo.material.uniforms.uAn.value=1-f(12,20,p)*.9+Oe*1.5,Uo.visible=xe>0&&p<24,Ra.uniforms.uLicht.value=fe,Sl.uniforms.uLicht.value=fe,Ra.uniforms.uBruch.value=Z,Ra.uniforms.uGlut.value=f(ci-2.5,ci+.1,p)*(1-f(10,20,p)*.7)+Z*1.2,Ra.uniforms.uFarbig.value=f(-.1,.3,p),Ca.visible=ja.visible=fe>.002,Zr.material.uniforms.uInnen.value=_((p-ci)/-ci,0,1)*1.15,Zr.visible=p>ci&&p<26;let He=f(-2,-1.3,p)*(1-f(.6,3.5,p)),je=pe+(Math.sin(Xt*.5)*.012+ca*.13)*He;Math.abs(je-Zc)>1e-5&&(Zc+=(je-Zc)*(1-Math.exp(-l*7)),kd(Zc)),Pr.rotation.z=Zc-pe+ge,Pr.rotation.x=Ia*.1*He,Pr.rotation.y=Math.sin(Xt*.3)*.03+ca*.06*He,Es.material.uniforms.uBruch.value=Z,Es.material.uniforms.uGrell.value=ue,Es.material.uniforms.uRest.value=f(-.05,.4,p)*(1-f(3,7,p)),Es.visible=p>-.1&&p<8,ws.material.uniforms.uR.value=q*.16,ws.material.uniforms.uA.value=q<5?Math.exp(-q*1.1)*1.4:0,ws.visible=q<5,ot.bandHell.value=1+Z*.9;let $e=-1,de=-1,lt=0,vn=0;if(Ft.forEach((Ze,Ln)=>{let Cn=_((p-Ze.oben_s)/(Ze.unten_s+.4-Ze.oben_s),0,1),gi=f(Ze.s+1,Ze.s+2.6,w),Pn=f(Ze.oben_s-2.2,Ze.oben_s-.3,p);Ze.auf=Cn,Ze.fern=gi,Ze.flaeche.uAuf.value=Cn,Ze.schein.uAn.value=f(.1,1,Cn),Ze.rahmen.uZeichne.value=Pn,Ze.rahmen.uAn.value=1-.8*f(.05,.9,Cn),Ze.gruppe.visible=Pn>0&&w<Ze.s+9,Cn>.985&&gi<.03&&($e=Ln),Cn>.3&&gi<.6&&(de=Ln),Cn>.805&&!Ze.fertig?(Ze.fertig=!0,Yc!==null&&qi>1e-5&&(Ze.moment=Xt,ot.uWelle0.value.set(St,-Ze.s,0,Xt),ot.uWelle1.value.set(St,-Ze.s,0,Xt),En.ereignis("werk",Ln),_h=Ln)):Cn<.5&&(Ze.fertig=!1);let Dn=Xt-Ze.moment,_i=Dn<3?Math.exp(-Dn*3.2)*(1-Math.exp(-Dn*30)):0;Ze.flaeche.uBlitz.value=_i,Ze.schein.uAn.value*=1+2.6*_i,Ze.ring.visible=Dn<4.5,Ze.ring.visible&&(Ze.ring.material.uniforms.uR.value=Dn*.2+.12,Ze.ring.material.uniforms.uA.value=Math.exp(-Dn*1.2)*1.1),lt=Math.max(lt,_i),vn=Math.max(vn,Dn<3?Math.exp(-Dn*2.6)*(1-Math.exp(-Dn*22)):0);let Wi=$e===Ln?1:0;Ze.gruppe.rotation.y+=(ca*.09*Wi-Ze.gruppe.rotation.y)*(1-Math.exp(-l*4)),Ze.gruppe.rotation.x+=(Ia*.06*Wi-Ze.gruppe.rotation.x)*(1-Math.exp(-l*4))}),p>qe[0]-9&&!eo.length&&(eo=Od.map(Ze=>oa(Ze,0))),$e===0&&eo.length){Ju+=l;let Ze=Ft[0].flaeche;Ju>4.2?(Ze.uBild.value=eo[$u],$u=($u+1)%eo.length,Ze.uBild2.value=eo[$u],Ze.uMisch.value=0,Ju=0):Ze.uBild2.value!==Ku&&(Ze.uMisch.value=f(3,4.2,Ju))}if(p>qe[1]-12&&Hv(),Yr){let Ze=Ft[1].auf>.5&&Ft[1].fern<.6;if(Ze&&Yr.paused){let Cn=Yr.play();Cn&&Cn.catch&&Cn.catch(function(){})}else!Ze&&!Yr.paused&&Yr.pause();let Ln=Ft[1].flaeche;Ln.uMisch.value+=((Rc&&Ze?1:0)-Ln.uMisch.value)*(1-Math.exp(-l*3))}let Ct=fa>0&&Xt-fa>=0&&Xt-fa<2?Math.exp(-(Xt-fa)*9)*.6:0;mr.strength=.5+.22*f(.3,1,Kn)+ue*.9+Z*.2+lt*.45+Ct*.5,ko.uniforms.uSaum.value=7e-4*f(-.5,.5,p)+Z*.012+Math.min(.004,Math.abs(qi)*.02)*f(-.6,.4,p);let nt=Tm(w),dt=Xt-fa,Nt=fa>0&&dt>=0&&dt<3?Math.exp(-dt*2.6)*(1-Math.exp(-dt*22)):0,bt=ym(w)+ee*1.3+vn*.55+Nt*.45,ye=Mm(w)+P*.3*nt+Math.sin(Xt*.17)*.015*nt,xn=bm(w)-Ia*.5*nt+Math.sin(Xt*.23)*.03*nt;if(da.set(wm(w)+Math.sin(ye)*bt,-w+xn,Math.cos(ye)*bt),Rl.set(Em(w)+P*.42*nt,-w-Sm(w)-f(Rt-6,Rt-1,w)*vh-Ia*.2*nt,0),ee>.001&&(da.x+=Math.sin(q*41)*.05*ee,da.y+=Math.cos(q*53)*.05*ee),Nt>.001&&(da.x+=Math.sin(dt*37)*.025*Nt,da.y+=Math.cos(dt*47)*.03*Nt),u){let Ze=Ft[0],Ln=f(dr-.2,dr+1.3,p)*(1-f(Ze.oben_s-7,Ze.oben_s-3.2,p))*1.05;da.x-=Ln,Rl.x-=Ln}{let Ze=f(.15,.85,Pe(Kn)),Ln=Kn>=Ce,Cn=Ze*Oo*(1-f(J.eng[0],J.zuend-.002,Kn));co.identity(),Sp.set(0,1,0),Ze>.001&&Kn<J.zuend&&(Kc.set(0,-p,0),Ln||co.slerp(Mx.copy(Il).invert(),Ze),co.multiply(bx.setFromEuler(Sx.set(Ia*.05*Cn,ca*.07*Cn,0))),da.sub(Kc).applyQuaternion(co).add(Kc),Rl.sub(Kc).applyQuaternion(co).add(Kc),Sp.applyQuaternion(co)),wx(p,Ln)}xt.position.copy(da),xt.up.copy(Sp),xt.lookAt(Rl),gn.position.copy(da),ot.uFokus.value=da.distanceTo(Rl);let At=f(J.zuend-.004,J.zuend+.004,Kn)*(1-f(it-.01,it+.02,Kn));xt.rotateZ(_(qi*1.4,-.07,.07)*(1-.7*f(1,6,w))*(1-At)-P*.055*nt*(1-.6*At));let Gn=wl+_(Math.abs(qi)*70,0,7)+ee*6+vn*3.5+Nt*2.5;Math.abs(xt.fov-Gn)>.01&&(xt.fov+=(Gn-xt.fov)*(1-Math.exp(-l*6)),xt.updateProjectionMatrix()),Ul&&(Jr.t=ih,Jr.dt=l,Jr.zeit=Xt,Jr.front=p,Jr.tau=w,Jr.neig=P,Jr.zx=ca,Jr.zy=Ia,Jr.tempo=qi,Jr.pp=Br,Jr.p=Kn,Jr.hoch=xt.aspect<.8,Jr.seit=xt.aspect,Jr.ton=En,Ul.bild(Jr)),xt.updateMatrixWorld(),_x(l,Kn,p),yx(l,p);for(let Ze=0;Ze<Cl.length;Ze++){let Ln=Cl[Ze];Ln.wo&&Ln.zeige(Ln.wo())}if(Xc=null,Xd.forEach((Ze,Ln)=>{let Cn=Ft[Ln],gi=de===Ln;if(gi){Cn.gruppe.updateMatrixWorld();let Pn=1e9,Dn=1e9,_i=-1e9,Wi=-1e9;for(let Qr=0;Qr<4;Qr++){bp.set((Qr%2?.5:-.5)*Cn.b,(Qr<2?.5:-.5)*Cn.h,0).applyMatrix4(Cn.gruppe.matrixWorld).project(xt);let jr=(bp.x*.5+.5)*innerWidth,yi=(-bp.y*.5+.5)*innerHeight;Pn=Math.min(Pn,jr),Dn=Math.min(Dn,yi),_i=Math.max(_i,jr),Wi=Math.max(Wi,yi)}Ze.style.left=Pn+"px",Ze.style.top=Dn+"px",Ze.style.width=_i-Pn+"px",Ze.style.height=Wi-Dn+"px",Xc=[Pn,Dn,_i,Wi]}Ze.hidden===gi&&(Ze.hidden=!gi,!gi&&Da&&Da.classList.remove("lw-tauchen"))}),vp&&(_h>=0&&(Xc&&de===_h&&vp.stoss(Xc),_h=-1),vp.bild(l,Xc,de>=0&&Ft[de].fertig&&!Ts)),Ic){let Ze=performance.now(),Ln=Ze-Um,Cn=!Wd&&Kn<.02,gi=Ze<qd&&Ln>250,Pn=Ho>.5&&Kn<Ce,Dn=(Cn||gi||Ln>(Pn?900:1800)&&Kn<Qu-.04)&&!Ts&&Kn<Qu-.005;if(Ic.classList.toggle("lw-an",Dn),Ic.classList.toggle("lw-gross",Cn||gi||Pn&&Ln>2600),Gd){let _i=Cn?"Nach unten scrollen":de>=0?u?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Gd.textContent!==_i&&(Gd.textContent=_i)}}Kn<Qu-.01&&(ua*=Math.exp(-l*.8)),En.stille(ua),En.takt(l,Kn,qi,p>=0,f(.86,Qu+.02,Kn)),Ca.visible&&(Ac.forEach(Ze=>{Ze.userData.s=Ze.visible,Ze.visible=!1}),ne.setRenderTarget(bl),ne.clear(),ne.render(Gt,xt),ne.setRenderTarget(null),Ac.forEach(Ze=>{Ze.visible=Ze.userData.s})),x.indexOf("komp")>=0&&!v?ne.render(Gt,xt):Kr.render(l),_p&&(_p=!1,i.classList.add("lw-bereit"),v?(ot.uMenge.value=Mt[Ut.stufe].menge,Ut.ruhBis=performance.now()+900,Ut.einmessBis=performance.now()+13e3,Ut.t=0,Ut.n=0):bh(u?5e3:3500),setTimeout(function(){eo.length||(eo=Od.map((Ln,Cn)=>oa(Ln,Cn*450)))},3200)),Tx()}let Ut={einmessBis:0,stufe:Sn,liste:[],gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function bh(l){Ut.ruhBis=Math.max(Ut.ruhBis,performance.now()+l),Ut.t=0,Ut.n=0}function Tp(l){let M=Ut.stufe,w=Mt[M],p=Mt[l],P=performance.now();if(l>M&&P-Ut.hochZeit<2e4&&(Ut.gesperrt[M]=!0),l<M&&(Ut.hochZeit=P),Ut.stufe=l,Ut.gut=0,Ut.schlecht=0,Ut.wechsel++,i.setAttribute("data-lw-stufe",l),ot.uMenge.value=p.menge,Kr.glaettung&&Kr.glaettung(p.ms||0),v&&!u&&(nn=p.ms?.75:.5,i.toggleAttribute("data-lw-spar",!p.ms)),p.pr!==w.pr||p.schein!==w.schein){an=p.schein,ne.setPixelRatio(p.pr);let q=Kn;Jd(),Kn=q,Dc=q}v&&P<Ut.einmessBis?(Ut.ruhBis=P+450,Ut.t=0,Ut.n=0):bh(1500)}let Tg=n.has("mess")?(function(){let l=document.createElement("div");return l.style.cssText="position:fixed;left:6px;bottom:6px;z-index:2147483647;font:600 11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#b6ffb0;background:rgba(0,0,0,.66);padding:4px 7px;border-radius:5px;pointer-events:none;white-space:pre",document.body.appendChild(l),l})():null,Ir={t:0,n:0,mx:0,tief:999,hg:0};function Tx(){let l=performance.now(),M=Ut.letzt?(l-Ut.letzt)/1e3:0;if(Ut.letzt=l,Tg&&M&&(Ir.t+=M,Ir.n++,M>Ir.mx&&(Ir.mx=M),M>.1&&Ir.hg++,Ir.t>=.5)){let P=Ir.n/Ir.t,q=Mt[Ut.stufe];l>Ut.ruhBis+2e3&&P<Ir.tief&&(Ir.tief=P),Tg.textContent=Math.round(P)+" Bilder/s \xB7 l\xE4ngstes "+Math.round(Ir.mx*1e3)+` ms
Stufe `+(Ut.stufe+1)+"/"+Mt.length+" \xB7 Dichte "+q.pr+" von "+Math.round(rt*100)/100+(v?" \xB7 schlank":" \xB7 alt")+`
tiefster Wert `+(Ir.tief<999?Math.round(Ir.tief):"\u2013")+" \xB7 H\xE4nger "+Ir.hg+" \xB7 Ton "+(En.rate?En.rate():"\u2013")+`
`+d.replace(/^ANGLE \(|\)$/g,"").slice(0,44),Ir.t=0,Ir.n=0,Ir.mx=0}if(!M||l<Ut.ruhBis){Ut.t=0,Ut.n=0;return}if(v?M>1.5:M>.2){Ut.t=0,Ut.n=0;return}Ut.t+=M,Ut.n||(Ut.liste.length=0),Ut.n++,Ut.liste.push(M);let w=v&&l<Ut.einmessBis;if(Ut.t<(v?w?.6:1:2)||v&&Ut.n<3)return;let p=v?1/Ut.liste.sort((P,q)=>P-q)[Ut.liste.length>>1]:Ut.n/Ut.t;if(Ut.bps=p,Ut.t=0,Ut.n=0,Ut.pruef&&(p<Ut.pruef*1.1&&!(v&&p<26)&&(Ut.fest=!0),Ut.pruef=0),p<(w?48:u||v?42:30)){if(Ut.gut=0,++Ut.schlecht>=(w||v&&p<22?1:u||v?2:3)&&Ut.stufe<Mt.length-1&&!Ut.fest){let P=v?p<12?3:p<24?2:1:1;Tp(Math.min(Mt.length-1,Ut.stufe+P)),Ut.pruef=p}}else p>50?(Ut.schlecht=0,++Ut.gut>=(u?8:5)&&Ut.stufe>0&&!Ut.gesperrt[Ut.stufe-1]&&(Ut.fest=!1,Tp(Ut.stufe-1))):(Ut.schlecht=0,Ut.gut=0)}n.has("p")&&(Bs=_(parseFloat(n.get("p"))||0,0,Pt),no=Bs,Lc=Zt(Bs));let Ap=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Ax={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Ap&&Bs===null){let l=Nr.find(M=>M.ort===Ap[1])||Nr.find(M=>M.ort===Ax[Ap[1]]);l&&l.von>0&&(eh((l.von+l.bis)/2,!0),ah(),Wd=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:r,p:Kn,pp:Br,t3:ih,ppMax:Pt,pS:me,ort:Rm(Math.max(0,Br)),tau:Vd(Math.max(0,Kn)),front:ot.uFront.value,leicht:u,abstand:Hd,ton:En.zustand(),pegel:En.pegel(),voraus:En.voraus?En.voraus():null,tonAn:En.laeuft(),leiser:En.leiser(),neigung:ca+Fc,sEin:ci,funke:[Vi.x,Vi.y,Vi.z],punktOk:ix}},wolke:function(){return B.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return ar.map(l=>[+B[l].vz.toFixed(2),+(B[l].g-B[l].reise).toFixed(3),+B[l].t.toFixed(2),Math.round(B[l].sx),Math.round(B[l].sy),B[l].zeigen?1:0,+B[l].lbl.toFixed(2),+(B[l].nah||0).toFixed(2),(B[l].spruch||"").replace(/<[^>]+>/g,""),+(B[l].bew||0).toFixed(2),B[l].schweif])},wolkeStand:function(){return{g:(Cc(Math.max(0,Kn))-R)/(he-R),geburt:Pe(Math.max(0,Kn)),wunschLetzt:Ll,wunschAb:tp,zeit:Xt,roh:Wm(Math.max(0,Kn)),dehnF:Ys.f}},roh:function(l){return Wm(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Vo.toFixed(2)};return ar.forEach(M=>{let w=B[M];if(w.zeigen){l.zeigen++;return}if(w.t>0){l.fliegt++;return}if(w.sperre>Xt){l.sperre++;return}if(!(w.g-w.reise-np>.035)){l.baldLos++;return}if(!cp(w,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return ar.forEach(M=>{let w=B[M],p=w.schild;if(!p||!p.da)return;let P=+p.el.style.opacity;if(!(P>.05))return;let q=p.el.getBoundingClientRect();l.push({text:(w.spruch||"").replace(/<[^>]+>/g,""),a:+P.toFixed(2),x0:Math.round(q.left),y0:Math.round(q.top),x1:Math.round(q.right),y1:Math.round(q.bottom),t:+w.t.toFixed(2),vz:+w.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(As),funke:[Math.round($r),Math.round(Fa)],tempo:+Vo.toFixed(3),g:+np.toFixed(3),winkel:+$m.toFixed(3),punkte:B.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+Go.toFixed(3),kEng:+vr.toFixed(3),koll:+$s.toFixed(3),rRing:+hh.toFixed(3),ring:pr.visible,front:+ot.uFront.value.toFixed(3),sZuend:Te,zuendZeit:fa,strahl:Oi.visible,eingemuendet:+xg.toFixed(2),funke:[mi.visible,+mi.material.uniforms.uStark.value.toFixed(3),+mi.scale.x.toFixed(4)],zufluesse:Ns.map(l=>[+Ye(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:Oi.material.uniforms.uKom.value.map(l=>l.toArray().map(M=>+M.toFixed(2))),hand:Kn>=Ce,umweltGedreht:Jt.b.visible?+Jt.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=Mt[Ut.stufe];return{stufe:Ut.stufe,von:Mt.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(Ut.bps),wechsel:Ut.wechsel,gesperrt:Object.keys(Ut.gesperrt).join(",")}},stufe:function(l){return Tp(_(l|0,0,Mt.length-1)),Mt[Ut.stufe]},szene:Gt,oeffne:Nm,zu:nh,klang:En,schild:Nc,schilder:Cl,kamera:xt,zeiger:function(l,M){io=l,ro=M,so=!0,Yd=!0,Bm+=.05},setze:function(l,M){if(l===null){Bs=null,ah();return}Bs=_(+l||0,0,Pt),no=Bs,Lc=Zt(Bs),M&&(Br=Bs,Kn=Lc,Dc=Bs)}},(function(){let M=[],w=[],p=null;try{Gt.traverse(function(P){P.visible||(M.push(P),P.visible=!0),P.frustumCulled&&(w.push(P),P.frustumCulled=!1)}),p=new Zi(32,32,{type:Tr}),ne.setRenderTarget(p),ne.render(Gt,xt)}catch(P){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",P)}finally{try{ne.setRenderTarget(null),p&&p.dispose()}catch{}M.forEach(function(P){P.visible=!1}),w.forEach(function(P){P.frustumCulled=!0})}})(),requestAnimationFrame(wp)})();
