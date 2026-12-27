/* Lichtwerk by Leon Oßendorf, persönliche Fassung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
var q1=0,em=1,X1=2;var tm=1,rd=2,Ea=3,la=0,rr=1,ji=2,ha=0,pl=1,ks=2,nm=3,im=4,sd=5,No=100,Z1=101,Y1=102,K1=103,$1=104,J1=200,ad=201,Q1=202,j1=203,Rf=204,_c=205,ev=206,tv=207,nv=208,iv=209,rv=210,sv=211,av=212,ov=213,lv=214,od=0,ld=1,cd=2,ml=3,ud=4,hd=5,fd=6,dd=7,rm=0,cv=1,uv=2,fa=0,pd=1,md=2,gd=3,vd=4,hv=5,xd=6,Fc=7;var sm=300,El=301,wl=302,_d=303,yd=304,oh=306,Cf=1e3,Fo=1001,yc=1002,es=1003,fv=1004;var lh=1005;var Lr=1006,Md=1007;var Wo=1008;var wa=1009,am=1010,om=1011,Nc=1012,bd=1013,qo=1014,Zs=1015,Dr=1016,Sd=1017,Ed=1018,Tl=1020,lm=35902,cm=1021,um=1022,ws=1023,hm=1024,fm=1025,dl=1026,gl=1027,dm=1028,wd=1029,pm=1030,Td=1031;var Ad=1033,ch=33776,uh=33777,hh=33778,fh=33779,Rd=35840,Cd=35841,Pd=35842,Id=35843,Ld=36196,Dd=37492,Ud=37496,Fd=37808,Nd=37809,Bd=37810,zd=37811,kd=37812,Od=37813,Hd=37814,Vd=37815,Gd=37816,Wd=37817,qd=37818,Xd=37819,Zd=37820,Yd=37821,dh=36492,Kd=36494,$d=36495,mm=36283,Jd=36284,Qd=36285,jd=36286;var Pu=2300,Pf=2301,Af=2302,V0=2400,G0=2401,W0=2402;var dv=3200,pv=3201;var gm=0,mv=1,io="",Gi="srgb",vl="srgb-linear",Iu="linear",_i="srgb";var fl=7680;var q0=519,gv=512,vv=513,xv=514,vm=515,_v=516,yv=517,Mv=518,bv=519,If=35044,Ys=35048;var xm="300 es",ba=2e3,Lu=2001,Qa=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Qr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var d0=Math.PI/180,Lf=180/Math.PI;function $a(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qr[i&255]+Qr[i>>8&255]+Qr[i>>16&255]+Qr[i>>24&255]+"-"+Qr[e&255]+Qr[e>>8&255]+"-"+Qr[e>>16&15|64]+Qr[e>>24&255]+"-"+Qr[t&63|128]+Qr[t>>8&255]+"-"+Qr[t>>16&255]+Qr[t>>24&255]+Qr[n&255]+Qr[n>>8&255]+Qr[n>>16&255]+Qr[n>>24&255]).toLowerCase()}function jn(i,e,t){return Math.max(e,Math.min(t,i))}function z_(i,e){return(i%e+e)%e}function p0(i,e,t){return(1-t)*i+t*e}function Ma(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=jn(this.x,e.x,t.x),this.y=jn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=jn(this.x,e,t),this.y=jn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class i{constructor(e,t,n,r,s,a,o,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,h)}set(e,t,n,r,s,a,o,c,h){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],u=n[4],v=n[7],x=n[2],y=n[5],S=n[8],A=r[0],_=r[3],f=r[6],z=r[1],U=r[4],L=r[7],ee=r[2],W=r[5],Q=r[8];return s[0]=a*A+o*z+c*ee,s[3]=a*_+o*U+c*W,s[6]=a*f+o*L+c*Q,s[1]=h*A+u*z+v*ee,s[4]=h*_+u*U+v*W,s[7]=h*f+u*L+v*Q,s[2]=x*A+y*z+S*ee,s[5]=x*_+y*U+S*W,s[8]=x*f+y*L+S*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-n*s*u+n*o*c+r*s*h-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],v=u*a-o*h,x=o*c-u*s,y=h*s-a*c,S=t*v+n*x+r*y;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=v*A,e[1]=(r*h-u*n)*A,e[2]=(o*n-r*a)*A,e[3]=x*A,e[4]=(u*t-r*c)*A,e[5]=(r*s-o*t)*A,e[6]=y*A,e[7]=(n*c-h*t)*A,e[8]=(a*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),h=Math.sin(s);return this.set(n*c,n*h,-n*(c*a+h*o)+a+e,-r*h,r*c,-r*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(m0.makeScale(e,t)),this}rotate(e){return this.premultiply(m0.makeRotation(-e)),this}translate(e,t){return this.premultiply(m0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},m0=new qn;function _m(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sv(){let i=Mc("canvas");return i.style.display="block",i}var u1={};function Al(i){i in u1||(u1[i]=!0,console.warn(i))}function Ev(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function wv(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Tv(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var h1=new qn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),f1=new qn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k_(){let i={enabled:!0,workingColorSpace:vl,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===_i&&(r.r=Ja(r.r),r.g=Ja(r.g),r.b=Ja(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_i&&(r.r=vc(r.r),r.g=vc(r.g),r.b=vc(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===io?Iu:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vl]:{primaries:e,whitePoint:n,transfer:Iu,toXYZ:h1,fromXYZ:f1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gi},outputColorSpaceConfig:{drawingBufferColorSpace:Gi}},[Gi]:{primaries:e,whitePoint:n,transfer:_i,toXYZ:h1,fromXYZ:f1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gi}}}),i}var ci=k_();function Ja(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ec,Df=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ec===void 0&&(ec=Mc("canvas")),ec.width=e.width,ec.height=e.height;let n=ec.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ec}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ja(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ja(t[n]/255)*255):t[n]=Ja(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},O_=0,Du=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:O_++}),this.uuid=$a(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(g0(r[a].image)):s.push(g0(r[a]))}else s=g0(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function g0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Df.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var H_=0,xr=class i extends Qa{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fo,r=Fo,s=Lr,a=Wo,o=ws,c=wa,h=i.DEFAULT_ANISOTROPY,u=io){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=$a(),this.name="",this.source=new Du(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cf:e.x=e.x-Math.floor(e.x);break;case Fo:e.x=e.x<0?0:1;break;case yc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cf:e.y=e.y-Math.floor(e.y);break;case Fo:e.y=e.y<0?0:1;break;case yc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xr.DEFAULT_IMAGE=null;xr.DEFAULT_MAPPING=sm;xr.DEFAULT_ANISOTROPY=1;var ei=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,h=c[0],u=c[4],v=c[8],x=c[1],y=c[5],S=c[9],A=c[2],_=c[6],f=c[10];if(Math.abs(u-x)<.01&&Math.abs(v-A)<.01&&Math.abs(S-_)<.01){if(Math.abs(u+x)<.1&&Math.abs(v+A)<.1&&Math.abs(S+_)<.1&&Math.abs(h+y+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let U=(h+1)/2,L=(y+1)/2,ee=(f+1)/2,W=(u+x)/4,Q=(v+A)/4,ne=(S+_)/4;return U>L&&U>ee?U<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(U),r=W/n,s=Q/n):L>ee?L<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(L),n=W/r,s=ne/r):ee<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(ee),n=Q/s,r=ne/s),this.set(n,r,s,t),this}let z=Math.sqrt((_-S)*(_-S)+(v-A)*(v-A)+(x-u)*(x-u));return Math.abs(z)<.001&&(z=1),this.x=(_-S)/z,this.y=(v-A)/z,this.z=(x-u)/z,this.w=Math.acos((h+y+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=jn(this.x,e.x,t.x),this.y=jn(this.y,e.y,t.y),this.z=jn(this.z,e.z,t.z),this.w=jn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=jn(this.x,e,t),this.y=jn(this.y,e,t),this.z=jn(this.z,e,t),this.w=jn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uf=class extends Qa{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ei(0,0,e,t),this.scissorTest=!1,this.viewport=new ei(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new xr(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Du(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ir=class extends Uf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Uu=class extends xr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=es,this.minFilter=es,this.wrapR=Fo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ff=class extends xr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=es,this.minFilter=es,this.wrapR=Fo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],h=n[r+1],u=n[r+2],v=n[r+3],x=s[a+0],y=s[a+1],S=s[a+2],A=s[a+3];if(o===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=v;return}if(o===1){e[t+0]=x,e[t+1]=y,e[t+2]=S,e[t+3]=A;return}if(v!==A||c!==x||h!==y||u!==S){let _=1-o,f=c*x+h*y+u*S+v*A,z=f>=0?1:-1,U=1-f*f;if(U>Number.EPSILON){let ee=Math.sqrt(U),W=Math.atan2(ee,f*z);_=Math.sin(_*W)/ee,o=Math.sin(o*W)/ee}let L=o*z;if(c=c*_+x*L,h=h*_+y*L,u=u*_+S*L,v=v*_+A*L,_===1-o){let ee=1/Math.sqrt(c*c+h*h+u*u+v*v);c*=ee,h*=ee,u*=ee,v*=ee}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],h=n[r+2],u=n[r+3],v=s[a],x=s[a+1],y=s[a+2],S=s[a+3];return e[t]=o*S+u*v+c*y-h*x,e[t+1]=c*S+u*x+h*v-o*y,e[t+2]=h*S+u*y+o*x-c*v,e[t+3]=u*S-o*v-c*x-h*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(n/2),u=o(r/2),v=o(s/2),x=c(n/2),y=c(r/2),S=c(s/2);switch(a){case"XYZ":this._x=x*u*v+h*y*S,this._y=h*y*v-x*u*S,this._z=h*u*S+x*y*v,this._w=h*u*v-x*y*S;break;case"YXZ":this._x=x*u*v+h*y*S,this._y=h*y*v-x*u*S,this._z=h*u*S-x*y*v,this._w=h*u*v+x*y*S;break;case"ZXY":this._x=x*u*v-h*y*S,this._y=h*y*v+x*u*S,this._z=h*u*S+x*y*v,this._w=h*u*v-x*y*S;break;case"ZYX":this._x=x*u*v-h*y*S,this._y=h*y*v+x*u*S,this._z=h*u*S-x*y*v,this._w=h*u*v+x*y*S;break;case"YZX":this._x=x*u*v+h*y*S,this._y=h*y*v+x*u*S,this._z=h*u*S-x*y*v,this._w=h*u*v-x*y*S;break;case"XZY":this._x=x*u*v-h*y*S,this._y=h*y*v-x*u*S,this._z=h*u*S+x*y*v,this._w=h*u*v+x*y*S;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],h=t[2],u=t[6],v=t[10],x=n+o+v;if(x>0){let y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(u-c)*y,this._y=(s-h)*y,this._z=(a-r)*y}else if(n>o&&n>v){let y=2*Math.sqrt(1+n-o-v);this._w=(u-c)/y,this._x=.25*y,this._y=(r+a)/y,this._z=(s+h)/y}else if(o>v){let y=2*Math.sqrt(1+o-n-v);this._w=(s-h)/y,this._x=(r+a)/y,this._y=.25*y,this._z=(c+u)/y}else{let y=2*Math.sqrt(1+v-n-o);this._w=(a-r)/y,this._x=(s+h)/y,this._y=(c+u)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,h=t._z,u=t._w;return this._x=n*u+a*o+r*h-s*c,this._y=r*u+a*c+s*o-n*h,this._z=s*u+a*h+n*c-r*o,this._w=a*u-n*o-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let y=1-t;return this._w=y*a+t*this._w,this._x=y*n+t*this._x,this._y=y*r+t*this._y,this._z=y*s+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,o),v=Math.sin((1-t)*u)/h,x=Math.sin(t*u)/h;return this._w=a*v+this._w*x,this._x=n*v+this._x*x,this._y=r*v+this._y*x,this._z=s*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(d1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(d1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*r-o*n),u=2*(o*t-s*r),v=2*(s*n-a*t);return this.x=t+c*h+a*v-o*u,this.y=n+c*u+o*h-s*v,this.z=r+c*v+s*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=jn(this.x,e.x,t.x),this.y=jn(this.y,e.y,t.y),this.z=jn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=jn(this.x,e,t),this.y=jn(this.y,e,t),this.z=jn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return v0.copy(this).projectOnVector(e),this.sub(v0)}reflect(e){return this.sub(v0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},v0=new X,d1=new Wi,Bo=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,sa):sa.fromBufferAttribute(s,a),sa.applyMatrix4(e.matrixWorld),this.expandByPoint(sa);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qh.copy(n.boundingBox)),Qh.applyMatrix4(e.matrixWorld),this.union(Qh)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sa),sa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_u),jh.subVectors(this.max,_u),tc.subVectors(e.a,_u),nc.subVectors(e.b,_u),ic.subVectors(e.c,_u),Co.subVectors(nc,tc),Po.subVectors(ic,nc),ll.subVectors(tc,ic);let t=[0,-Co.z,Co.y,0,-Po.z,Po.y,0,-ll.z,ll.y,Co.z,0,-Co.x,Po.z,0,-Po.x,ll.z,0,-ll.x,-Co.y,Co.x,0,-Po.y,Po.x,0,-ll.y,ll.x,0];return!x0(t,tc,nc,ic,jh)||(t=[1,0,0,0,1,0,0,0,1],!x0(t,tc,nc,ic,jh))?!1:(ef.crossVectors(Co,Po),t=[ef.x,ef.y,ef.z],x0(t,tc,nc,ic,jh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wa=[new X,new X,new X,new X,new X,new X,new X,new X],sa=new X,Qh=new Bo,tc=new X,nc=new X,ic=new X,Co=new X,Po=new X,ll=new X,_u=new X,jh=new X,ef=new X,cl=new X;function x0(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){cl.fromArray(i,s);let o=r.x*Math.abs(cl.x)+r.y*Math.abs(cl.y)+r.z*Math.abs(cl.z),c=e.dot(cl),h=t.dot(cl),u=n.dot(cl);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var V_=new Bo,yu=new X,_0=new X,zo=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):V_.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yu.subVectors(e,this.center);let t=yu.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(yu,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yu.copy(e.center).add(_0)),this.expandByPoint(yu.copy(e.center).sub(_0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qa=new X,y0=new X,tf=new X,Io=new X,M0=new X,nf=new X,b0=new X,xl=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qa.copy(this.origin).addScaledVector(this.direction,t),qa.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){y0.copy(e).add(t).multiplyScalar(.5),tf.copy(t).sub(e).normalize(),Io.copy(this.origin).sub(y0);let s=e.distanceTo(t)*.5,a=-this.direction.dot(tf),o=Io.dot(this.direction),c=-Io.dot(tf),h=Io.lengthSq(),u=Math.abs(1-a*a),v,x,y,S;if(u>0)if(v=a*c-o,x=a*o-c,S=s*u,v>=0)if(x>=-S)if(x<=S){let A=1/u;v*=A,x*=A,y=v*(v+a*x+2*o)+x*(a*v+x+2*c)+h}else x=s,v=Math.max(0,-(a*x+o)),y=-v*v+x*(x+2*c)+h;else x=-s,v=Math.max(0,-(a*x+o)),y=-v*v+x*(x+2*c)+h;else x<=-S?(v=Math.max(0,-(-a*s+o)),x=v>0?-s:Math.min(Math.max(-s,-c),s),y=-v*v+x*(x+2*c)+h):x<=S?(v=0,x=Math.min(Math.max(-s,-c),s),y=x*(x+2*c)+h):(v=Math.max(0,-(a*s+o)),x=v>0?s:Math.min(Math.max(-s,-c),s),y=-v*v+x*(x+2*c)+h);else x=a>0?-s:s,v=Math.max(0,-(a*x+o)),y=-v*v+x*(x+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,v),r&&r.copy(y0).addScaledVector(tf,x),y}intersectSphere(e,t){qa.subVectors(e.center,this.origin);let n=qa.dot(this.direction),r=qa.dot(qa)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,h=1/this.direction.x,u=1/this.direction.y,v=1/this.direction.z,x=this.origin;return h>=0?(n=(e.min.x-x.x)*h,r=(e.max.x-x.x)*h):(n=(e.max.x-x.x)*h,r=(e.min.x-x.x)*h),u>=0?(s=(e.min.y-x.y)*u,a=(e.max.y-x.y)*u):(s=(e.max.y-x.y)*u,a=(e.min.y-x.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),v>=0?(o=(e.min.z-x.z)*v,c=(e.max.z-x.z)*v):(o=(e.max.z-x.z)*v,c=(e.min.z-x.z)*v),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,qa)!==null}intersectTriangle(e,t,n,r,s){M0.subVectors(t,e),nf.subVectors(n,e),b0.crossVectors(M0,nf);let a=this.direction.dot(b0),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Io.subVectors(this.origin,e);let c=o*this.direction.dot(nf.crossVectors(Io,nf));if(c<0)return null;let h=o*this.direction.dot(M0.cross(Io));if(h<0||c+h>a)return null;let u=-o*Io.dot(b0);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ui=class i{constructor(e,t,n,r,s,a,o,c,h,u,v,x,y,S,A,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,h,u,v,x,y,S,A,_)}set(e,t,n,r,s,a,o,c,h,u,v,x,y,S,A,_){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=h,f[6]=u,f[10]=v,f[14]=x,f[3]=y,f[7]=S,f[11]=A,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/rc.setFromMatrixColumn(e,0).length(),s=1/rc.setFromMatrixColumn(e,1).length(),a=1/rc.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),h=Math.sin(r),u=Math.cos(s),v=Math.sin(s);if(e.order==="XYZ"){let x=a*u,y=a*v,S=o*u,A=o*v;t[0]=c*u,t[4]=-c*v,t[8]=h,t[1]=y+S*h,t[5]=x-A*h,t[9]=-o*c,t[2]=A-x*h,t[6]=S+y*h,t[10]=a*c}else if(e.order==="YXZ"){let x=c*u,y=c*v,S=h*u,A=h*v;t[0]=x+A*o,t[4]=S*o-y,t[8]=a*h,t[1]=a*v,t[5]=a*u,t[9]=-o,t[2]=y*o-S,t[6]=A+x*o,t[10]=a*c}else if(e.order==="ZXY"){let x=c*u,y=c*v,S=h*u,A=h*v;t[0]=x-A*o,t[4]=-a*v,t[8]=S+y*o,t[1]=y+S*o,t[5]=a*u,t[9]=A-x*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let x=a*u,y=a*v,S=o*u,A=o*v;t[0]=c*u,t[4]=S*h-y,t[8]=x*h+A,t[1]=c*v,t[5]=A*h+x,t[9]=y*h-S,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let x=a*c,y=a*h,S=o*c,A=o*h;t[0]=c*u,t[4]=A-x*v,t[8]=S*v+y,t[1]=v,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=y*v+S,t[10]=x-A*v}else if(e.order==="XZY"){let x=a*c,y=a*h,S=o*c,A=o*h;t[0]=c*u,t[4]=-v,t[8]=h*u,t[1]=x*v+A,t[5]=a*u,t[9]=y*v-S,t[2]=S*v-y,t[6]=o*u,t[10]=A*v+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(G_,e,W_)}lookAt(e,t,n){let r=this.elements;return Fs.subVectors(e,t),Fs.lengthSq()===0&&(Fs.z=1),Fs.normalize(),Lo.crossVectors(n,Fs),Lo.lengthSq()===0&&(Math.abs(n.z)===1?Fs.x+=1e-4:Fs.z+=1e-4,Fs.normalize(),Lo.crossVectors(n,Fs)),Lo.normalize(),rf.crossVectors(Fs,Lo),r[0]=Lo.x,r[4]=rf.x,r[8]=Fs.x,r[1]=Lo.y,r[5]=rf.y,r[9]=Fs.y,r[2]=Lo.z,r[6]=rf.z,r[10]=Fs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],u=n[1],v=n[5],x=n[9],y=n[13],S=n[2],A=n[6],_=n[10],f=n[14],z=n[3],U=n[7],L=n[11],ee=n[15],W=r[0],Q=r[4],ne=r[8],B=r[12],I=r[1],Z=r[5],Ae=r[9],me=r[13],be=r[2],J=r[6],Te=r[10],it=r[14],Ee=r[3],ht=r[7],Et=r[11],Ge=r[15];return s[0]=a*W+o*I+c*be+h*Ee,s[4]=a*Q+o*Z+c*J+h*ht,s[8]=a*ne+o*Ae+c*Te+h*Et,s[12]=a*B+o*me+c*it+h*Ge,s[1]=u*W+v*I+x*be+y*Ee,s[5]=u*Q+v*Z+x*J+y*ht,s[9]=u*ne+v*Ae+x*Te+y*Et,s[13]=u*B+v*me+x*it+y*Ge,s[2]=S*W+A*I+_*be+f*Ee,s[6]=S*Q+A*Z+_*J+f*ht,s[10]=S*ne+A*Ae+_*Te+f*Et,s[14]=S*B+A*me+_*it+f*Ge,s[3]=z*W+U*I+L*be+ee*Ee,s[7]=z*Q+U*Z+L*J+ee*ht,s[11]=z*ne+U*Ae+L*Te+ee*Et,s[15]=z*B+U*me+L*it+ee*Ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],h=e[13],u=e[2],v=e[6],x=e[10],y=e[14],S=e[3],A=e[7],_=e[11],f=e[15];return S*(+s*c*v-r*h*v-s*o*x+n*h*x+r*o*y-n*c*y)+A*(+t*c*y-t*h*x+s*a*x-r*a*y+r*h*u-s*c*u)+_*(+t*h*v-t*o*y-s*a*v+n*a*y+s*o*u-n*h*u)+f*(-r*o*u-t*c*v+t*o*x+r*a*v-n*a*x+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],v=e[9],x=e[10],y=e[11],S=e[12],A=e[13],_=e[14],f=e[15],z=v*_*h-A*x*h+A*c*y-o*_*y-v*c*f+o*x*f,U=S*x*h-u*_*h-S*c*y+a*_*y+u*c*f-a*x*f,L=u*A*h-S*v*h+S*o*y-a*A*y-u*o*f+a*v*f,ee=S*v*c-u*A*c-S*o*x+a*A*x+u*o*_-a*v*_,W=t*z+n*U+r*L+s*ee;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/W;return e[0]=z*Q,e[1]=(A*x*s-v*_*s-A*r*y+n*_*y+v*r*f-n*x*f)*Q,e[2]=(o*_*s-A*c*s+A*r*h-n*_*h-o*r*f+n*c*f)*Q,e[3]=(v*c*s-o*x*s-v*r*h+n*x*h+o*r*y-n*c*y)*Q,e[4]=U*Q,e[5]=(u*_*s-S*x*s+S*r*y-t*_*y-u*r*f+t*x*f)*Q,e[6]=(S*c*s-a*_*s-S*r*h+t*_*h+a*r*f-t*c*f)*Q,e[7]=(a*x*s-u*c*s+u*r*h-t*x*h-a*r*y+t*c*y)*Q,e[8]=L*Q,e[9]=(S*v*s-u*A*s-S*n*y+t*A*y+u*n*f-t*v*f)*Q,e[10]=(a*A*s-S*o*s+S*n*h-t*A*h-a*n*f+t*o*f)*Q,e[11]=(u*o*s-a*v*s-u*n*h+t*v*h+a*n*y-t*o*y)*Q,e[12]=ee*Q,e[13]=(u*A*r-S*v*r+S*n*x-t*A*x-u*n*_+t*v*_)*Q,e[14]=(S*o*r-a*A*r-S*n*c+t*A*c+a*n*_-t*o*_)*Q,e[15]=(a*v*r-u*o*r+u*n*c-t*v*c-a*n*x+t*o*x)*Q,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,h=s*a,u=s*o;return this.set(h*a+n,h*o-r*c,h*c+r*o,0,h*o+r*c,u*o+n,u*c-r*a,0,h*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,h=s+s,u=a+a,v=o+o,x=s*h,y=s*u,S=s*v,A=a*u,_=a*v,f=o*v,z=c*h,U=c*u,L=c*v,ee=n.x,W=n.y,Q=n.z;return r[0]=(1-(A+f))*ee,r[1]=(y+L)*ee,r[2]=(S-U)*ee,r[3]=0,r[4]=(y-L)*W,r[5]=(1-(x+f))*W,r[6]=(_+z)*W,r[7]=0,r[8]=(S+U)*Q,r[9]=(_-z)*Q,r[10]=(1-(x+A))*Q,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=rc.set(r[0],r[1],r[2]).length(),a=rc.set(r[4],r[5],r[6]).length(),o=rc.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],aa.copy(this);let h=1/s,u=1/a,v=1/o;return aa.elements[0]*=h,aa.elements[1]*=h,aa.elements[2]*=h,aa.elements[4]*=u,aa.elements[5]*=u,aa.elements[6]*=u,aa.elements[8]*=v,aa.elements[9]*=v,aa.elements[10]*=v,t.setFromRotationMatrix(aa),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=ba){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),v=(t+e)/(t-e),x=(n+r)/(n-r),y,S;if(o===ba)y=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===Lu)y=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=v,c[12]=0,c[1]=0,c[5]=u,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ba){let c=this.elements,h=1/(t-e),u=1/(n-r),v=1/(a-s),x=(t+e)*h,y=(n+r)*u,S,A;if(o===ba)S=(a+s)*v,A=-2*v;else if(o===Lu)S=s*v,A=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-x,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-y,c[2]=0,c[6]=0,c[10]=A,c[14]=-S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rc=new X,aa=new ui,G_=new X(0,0,0),W_=new X(1,1,1),Lo=new X,rf=new X,Fs=new X,p1=new ui,m1=new Wi,fs=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],h=r[5],u=r[9],v=r[2],x=r[6],y=r[10];switch(t){case"XYZ":this._y=Math.asin(jn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,y),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(x,h),this._z=0);break;case"YXZ":this._x=Math.asin(-jn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,y),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-v,s),this._z=0);break;case"ZXY":this._x=Math.asin(jn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,y),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-jn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(jn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-v,s)):(this._x=0,this._y=Math.atan2(o,y));break;case"XZY":this._z=Math.asin(-jn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return p1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(p1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return m1.setFromEuler(this),this.setFromQuaternion(m1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fs.DEFAULT_ORDER="XYZ";var bc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},q_=0,g1=new X,sc=new Wi,Xa=new ui,sf=new X,Mu=new X,X_=new X,Z_=new Wi,v1=new X(1,0,0),x1=new X(0,1,0),_1=new X(0,0,1),y1={type:"added"},Y_={type:"removed"},ac={type:"childadded",child:null},S0={type:"childremoved",child:null},_r=class i extends Qa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=$a(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new fs,n=new Wi,r=new X(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ui},normalMatrix:{value:new qn}}),this.matrix=new ui,this.matrixWorld=new ui,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sc.setFromAxisAngle(e,t),this.quaternion.multiply(sc),this}rotateOnWorldAxis(e,t){return sc.setFromAxisAngle(e,t),this.quaternion.premultiply(sc),this}rotateX(e){return this.rotateOnAxis(v1,e)}rotateY(e){return this.rotateOnAxis(x1,e)}rotateZ(e){return this.rotateOnAxis(_1,e)}translateOnAxis(e,t){return g1.copy(e).applyQuaternion(this.quaternion),this.position.add(g1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(v1,e)}translateY(e){return this.translateOnAxis(x1,e)}translateZ(e){return this.translateOnAxis(_1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sf.copy(e):sf.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Mu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xa.lookAt(Mu,sf,this.up):Xa.lookAt(sf,Mu,this.up),this.quaternion.setFromRotationMatrix(Xa),r&&(Xa.extractRotation(r.matrixWorld),sc.setFromRotationMatrix(Xa),this.quaternion.premultiply(sc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(y1),ac.child=e,this.dispatchEvent(ac),ac.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Y_),S0.child=e,this.dispatchEvent(S0),S0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(y1),ac.child=e,this.dispatchEvent(ac),ac.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mu,e,X_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mu,Z_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let v=c[h];s(e.shapes,v)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),u=a(e.images),v=a(e.shapes),x=a(e.skeletons),y=a(e.animations),S=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),v.length>0&&(n.shapes=v),x.length>0&&(n.skeletons=x),y.length>0&&(n.animations=y),S.length>0&&(n.nodes=S)}return n.object=r,n;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};_r.DEFAULT_UP=new X(0,1,0);_r.DEFAULT_MATRIX_AUTO_UPDATE=!0;_r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oa=new X,Za=new X,E0=new X,Ya=new X,oc=new X,lc=new X,M1=new X,w0=new X,T0=new X,A0=new X,R0=new ei,C0=new ei,P0=new ei,Ka=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),oa.subVectors(e,t),r.cross(oa);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){oa.subVectors(r,t),Za.subVectors(n,t),E0.subVectors(e,t);let a=oa.dot(oa),o=oa.dot(Za),c=oa.dot(E0),h=Za.dot(Za),u=Za.dot(E0),v=a*h-o*o;if(v===0)return s.set(0,0,0),null;let x=1/v,y=(h*c-o*u)*x,S=(a*u-o*c)*x;return s.set(1-y-S,S,y)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ya)===null?!1:Ya.x>=0&&Ya.y>=0&&Ya.x+Ya.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Ya)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ya.x),c.addScaledVector(a,Ya.y),c.addScaledVector(o,Ya.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return R0.setScalar(0),C0.setScalar(0),P0.setScalar(0),R0.fromBufferAttribute(e,t),C0.fromBufferAttribute(e,n),P0.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(R0,s.x),a.addScaledVector(C0,s.y),a.addScaledVector(P0,s.z),a}static isFrontFacing(e,t,n,r){return oa.subVectors(n,t),Za.subVectors(e,t),oa.cross(Za).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oa.subVectors(this.c,this.b),Za.subVectors(this.a,this.b),oa.cross(Za).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;oc.subVectors(r,n),lc.subVectors(s,n),w0.subVectors(e,n);let c=oc.dot(w0),h=lc.dot(w0);if(c<=0&&h<=0)return t.copy(n);T0.subVectors(e,r);let u=oc.dot(T0),v=lc.dot(T0);if(u>=0&&v<=u)return t.copy(r);let x=c*v-u*h;if(x<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(oc,a);A0.subVectors(e,s);let y=oc.dot(A0),S=lc.dot(A0);if(S>=0&&y<=S)return t.copy(s);let A=y*h-c*S;if(A<=0&&h>=0&&S<=0)return o=h/(h-S),t.copy(n).addScaledVector(lc,o);let _=u*S-y*v;if(_<=0&&v-u>=0&&y-S>=0)return M1.subVectors(s,r),o=(v-u)/(v-u+(y-S)),t.copy(r).addScaledVector(M1,o);let f=1/(_+A+x);return a=A*f,o=x*f,t.copy(n).addScaledVector(oc,a).addScaledVector(lc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Av={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Do={h:0,s:0,l:0},af={h:0,s:0,l:0};function I0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ln=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ci.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ci.workingColorSpace){return this.r=e,this.g=t,this.b=n,ci.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ci.workingColorSpace){if(e=z_(e,1),t=jn(t,0,1),n=jn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=I0(a,s,e+1/3),this.g=I0(a,s,e),this.b=I0(a,s,e-1/3)}return ci.toWorkingColorSpace(this,r),this}setStyle(e,t=Gi){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gi){let n=Av[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ja(e.r),this.g=Ja(e.g),this.b=Ja(e.b),this}copyLinearToSRGB(e){return this.r=vc(e.r),this.g=vc(e.g),this.b=vc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gi){return ci.fromWorkingColorSpace(jr.copy(this),e),Math.round(jn(jr.r*255,0,255))*65536+Math.round(jn(jr.g*255,0,255))*256+Math.round(jn(jr.b*255,0,255))}getHexString(e=Gi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ci.workingColorSpace){ci.fromWorkingColorSpace(jr.copy(this),t);let n=jr.r,r=jr.g,s=jr.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let v=a-o;switch(h=u<=.5?v/(a+o):v/(2-a-o),a){case n:c=(r-s)/v+(r<s?6:0);break;case r:c=(s-n)/v+2;break;case s:c=(n-r)/v+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=ci.workingColorSpace){return ci.fromWorkingColorSpace(jr.copy(this),t),e.r=jr.r,e.g=jr.g,e.b=jr.b,e}getStyle(e=Gi){ci.fromWorkingColorSpace(jr.copy(this),e);let t=jr.r,n=jr.g,r=jr.b;return e!==Gi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Do),this.setHSL(Do.h+e,Do.s+t,Do.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Do),e.getHSL(af);let n=p0(Do.h,af.h,t),r=p0(Do.s,af.s,t),s=p0(Do.l,af.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jr=new ln;ln.NAMES=Av;var K_=0,ca=class extends Qa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K_++}),this.uuid=$a(),this.name="",this.type="Material",this.blending=pl,this.side=la,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rf,this.blendDst=_c,this.blendEquation=No,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ln(0,0,0),this.blendAlpha=0,this.depthFunc=ml,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=q0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pl&&(n.blending=this.blending),this.side!==la&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rf&&(n.blendSrc=this.blendSrc),this.blendDst!==_c&&(n.blendDst=this.blendDst),this.blendEquation!==No&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ml&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==q0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fl&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fl&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fl&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ss=class extends ca{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ln(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=rm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var cr=new X,of=new Ze,jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=If,this.updateRanges=[],this.gpuType=Zs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)of.fromBufferAttribute(this,t),of.applyMatrix3(e),this.setXY(t,of.x,of.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix4(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyNormalMatrix(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.transformDirection(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ma(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ci(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ma(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ci(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ma(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ci(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ma(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ci(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ma(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ci(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ci(t,this.array),n=Ci(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ci(t,this.array),n=Ci(n,this.array),r=Ci(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ci(t,this.array),n=Ci(n,this.array),r=Ci(r,this.array),s=Ci(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==If&&(e.usage=this.usage),e}};var Fu=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Nu=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wn=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$_=0,Ws=new ui,L0=new _r,cc=new X,Ns=new Bo,bu=new Bo,Ir=new X,ti=class i extends Qa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=$a(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_m(e)?Nu:Fu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new qn().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ws.makeRotationFromQuaternion(e),this.applyMatrix4(Ws),this}rotateX(e){return Ws.makeRotationX(e),this.applyMatrix4(Ws),this}rotateY(e){return Ws.makeRotationY(e),this.applyMatrix4(Ws),this}rotateZ(e){return Ws.makeRotationZ(e),this.applyMatrix4(Ws),this}translate(e,t,n){return Ws.makeTranslation(e,t,n),this.applyMatrix4(Ws),this}scale(e,t,n){return Ws.makeScale(e,t,n),this.applyMatrix4(Ws),this}lookAt(e){return L0.lookAt(e),L0.updateMatrix(),this.applyMatrix4(L0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cc).negate(),this.translate(cc.x,cc.y,cc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wn(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Ns.setFromBufferAttribute(s),this.morphTargetsRelative?(Ir.addVectors(this.boundingBox.min,Ns.min),this.boundingBox.expandByPoint(Ir),Ir.addVectors(this.boundingBox.max,Ns.max),this.boundingBox.expandByPoint(Ir)):(this.boundingBox.expandByPoint(Ns.min),this.boundingBox.expandByPoint(Ns.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Ns.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];bu.setFromBufferAttribute(o),this.morphTargetsRelative?(Ir.addVectors(Ns.min,bu.min),Ns.expandByPoint(Ir),Ir.addVectors(Ns.max,bu.max),Ns.expandByPoint(Ir)):(Ns.expandByPoint(bu.min),Ns.expandByPoint(bu.max))}Ns.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Ir.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ir));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Ir.fromBufferAttribute(o,h),c&&(cc.fromBufferAttribute(e,h),Ir.add(cc)),r=Math.max(r,n.distanceToSquared(Ir))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let ne=0;ne<n.count;ne++)o[ne]=new X,c[ne]=new X;let h=new X,u=new X,v=new X,x=new Ze,y=new Ze,S=new Ze,A=new X,_=new X;function f(ne,B,I){h.fromBufferAttribute(n,ne),u.fromBufferAttribute(n,B),v.fromBufferAttribute(n,I),x.fromBufferAttribute(s,ne),y.fromBufferAttribute(s,B),S.fromBufferAttribute(s,I),u.sub(h),v.sub(h),y.sub(x),S.sub(x);let Z=1/(y.x*S.y-S.x*y.y);isFinite(Z)&&(A.copy(u).multiplyScalar(S.y).addScaledVector(v,-y.y).multiplyScalar(Z),_.copy(v).multiplyScalar(y.x).addScaledVector(u,-S.x).multiplyScalar(Z),o[ne].add(A),o[B].add(A),o[I].add(A),c[ne].add(_),c[B].add(_),c[I].add(_))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let ne=0,B=z.length;ne<B;++ne){let I=z[ne],Z=I.start,Ae=I.count;for(let me=Z,be=Z+Ae;me<be;me+=3)f(e.getX(me+0),e.getX(me+1),e.getX(me+2))}let U=new X,L=new X,ee=new X,W=new X;function Q(ne){ee.fromBufferAttribute(r,ne),W.copy(ee);let B=o[ne];U.copy(B),U.sub(ee.multiplyScalar(ee.dot(B))).normalize(),L.crossVectors(W,B);let Z=L.dot(c[ne])<0?-1:1;a.setXYZW(ne,U.x,U.y,U.z,Z)}for(let ne=0,B=z.length;ne<B;++ne){let I=z[ne],Z=I.start,Ae=I.count;for(let me=Z,be=Z+Ae;me<be;me+=3)Q(e.getX(me+0)),Q(e.getX(me+1)),Q(e.getX(me+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let x=0,y=n.count;x<y;x++)n.setXYZ(x,0,0,0);let r=new X,s=new X,a=new X,o=new X,c=new X,h=new X,u=new X,v=new X;if(e)for(let x=0,y=e.count;x<y;x+=3){let S=e.getX(x+0),A=e.getX(x+1),_=e.getX(x+2);r.fromBufferAttribute(t,S),s.fromBufferAttribute(t,A),a.fromBufferAttribute(t,_),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),o.fromBufferAttribute(n,S),c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,_),o.add(u),c.add(u),h.add(u),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let x=0,y=t.count;x<y;x+=3)r.fromBufferAttribute(t,x+0),s.fromBufferAttribute(t,x+1),a.fromBufferAttribute(t,x+2),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),n.setXYZ(x+0,u.x,u.y,u.z),n.setXYZ(x+1,u.x,u.y,u.z),n.setXYZ(x+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ir.fromBufferAttribute(e,t),Ir.normalize(),e.setXYZ(t,Ir.x,Ir.y,Ir.z)}toNonIndexed(){function e(o,c){let h=o.array,u=o.itemSize,v=o.normalized,x=new h.constructor(c.length*u),y=0,S=0;for(let A=0,_=c.length;A<_;A++){o.isInterleavedBufferAttribute?y=c[A]*o.data.stride+o.offset:y=c[A]*u;for(let f=0;f<u;f++)x[S++]=h[y++]}return new jt(x,u,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],h=e(c,n);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let c=[],h=s[o];for(let u=0,v=h.length;u<v;u++){let x=h[u],y=e(x,n);c.push(y)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let v=0,x=h.length;v<x;v++){let y=h[v];u.push(y.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let h in r){let u=r[h];this.setAttribute(h,u.clone(t))}let s=e.morphAttributes;for(let h in s){let u=[],v=s[h];for(let x=0,y=v.length;x<y;x++)u.push(v[x].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let v=a[h];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},b1=new ui,ul=new xl,lf=new zo,S1=new X,cf=new X,uf=new X,hf=new X,D0=new X,ff=new X,E1=new X,df=new X,kn=class extends _r{constructor(e=new ti,t=new Ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ff.set(0,0,0);for(let c=0,h=s.length;c<h;c++){let u=o[c],v=s[c];u!==0&&(D0.fromBufferAttribute(v,e),a?ff.addScaledVector(D0,u):ff.addScaledVector(D0.sub(t),u))}t.add(ff)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lf.copy(n.boundingSphere),lf.applyMatrix4(s),ul.copy(e.ray).recast(e.near),!(lf.containsPoint(ul.origin)===!1&&(ul.intersectSphere(lf,S1)===null||ul.origin.distanceToSquared(S1)>(e.far-e.near)**2))&&(b1.copy(s).invert(),ul.copy(e.ray).applyMatrix4(b1),!(n.boundingBox!==null&&ul.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ul)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,v=s.attributes.normal,x=s.groups,y=s.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,A=x.length;S<A;S++){let _=x[S],f=a[_.materialIndex],z=Math.max(_.start,y.start),U=Math.min(o.count,Math.min(_.start+_.count,y.start+y.count));for(let L=z,ee=U;L<ee;L+=3){let W=o.getX(L),Q=o.getX(L+1),ne=o.getX(L+2);r=pf(this,f,e,n,h,u,v,W,Q,ne),r&&(r.faceIndex=Math.floor(L/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let S=Math.max(0,y.start),A=Math.min(o.count,y.start+y.count);for(let _=S,f=A;_<f;_+=3){let z=o.getX(_),U=o.getX(_+1),L=o.getX(_+2);r=pf(this,a,e,n,h,u,v,z,U,L),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let S=0,A=x.length;S<A;S++){let _=x[S],f=a[_.materialIndex],z=Math.max(_.start,y.start),U=Math.min(c.count,Math.min(_.start+_.count,y.start+y.count));for(let L=z,ee=U;L<ee;L+=3){let W=L,Q=L+1,ne=L+2;r=pf(this,f,e,n,h,u,v,W,Q,ne),r&&(r.faceIndex=Math.floor(L/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let S=Math.max(0,y.start),A=Math.min(c.count,y.start+y.count);for(let _=S,f=A;_<f;_+=3){let z=_,U=_+1,L=_+2;r=pf(this,a,e,n,h,u,v,z,U,L),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function J_(i,e,t,n,r,s,a,o){let c;if(e.side===rr?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===la,o),c===null)return null;df.copy(o),df.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(df);return h<t.near||h>t.far?null:{distance:h,point:df.clone(),object:i}}function pf(i,e,t,n,r,s,a,o,c,h){i.getVertexPosition(o,cf),i.getVertexPosition(c,uf),i.getVertexPosition(h,hf);let u=J_(i,e,t,n,cf,uf,hf,E1);if(u){let v=new X;Ka.getBarycoord(E1,cf,uf,hf,v),r&&(u.uv=Ka.getInterpolatedAttribute(r,o,c,h,v,new Ze)),s&&(u.uv1=Ka.getInterpolatedAttribute(s,o,c,h,v,new Ze)),a&&(u.normal=Ka.getInterpolatedAttribute(a,o,c,h,v,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let x={a:o,b:c,c:h,normal:new X,materialIndex:0};Ka.getNormal(cf,uf,hf,x.normal),u.face=x,u.barycoord=v}return u}var Sa=class i extends ti{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],h=[],u=[],v=[],x=0,y=0;S("z","y","x",-1,-1,n,t,e,a,s,0),S("z","y","x",1,-1,n,t,-e,a,s,1),S("x","z","y",1,1,e,n,t,r,a,2),S("x","z","y",1,-1,e,n,-t,r,a,3),S("x","y","z",1,-1,e,t,n,r,s,4),S("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Wn(h,3)),this.setAttribute("normal",new Wn(u,3)),this.setAttribute("uv",new Wn(v,2));function S(A,_,f,z,U,L,ee,W,Q,ne,B){let I=L/Q,Z=ee/ne,Ae=L/2,me=ee/2,be=W/2,J=Q+1,Te=ne+1,it=0,Ee=0,ht=new X;for(let Et=0;Et<Te;Et++){let Ge=Et*Z-me;for(let Rn=0;Rn<J;Rn++){let Sn=Rn*I-Ae;ht[A]=Sn*z,ht[_]=Ge*U,ht[f]=be,h.push(ht.x,ht.y,ht.z),ht[A]=0,ht[_]=0,ht[f]=W>0?1:-1,u.push(ht.x,ht.y,ht.z),v.push(Rn/Q),v.push(1-Et/ne),it+=1}}for(let Et=0;Et<ne;Et++)for(let Ge=0;Ge<Q;Ge++){let Rn=x+Ge+J*Et,Sn=x+Ge+J*(Et+1),Ue=x+(Ge+1)+J*(Et+1),Ye=x+(Ge+1)+J*Et;c.push(Rn,Sn,Ye),c.push(Sn,Ue,Ye),Ee+=6}o.addGroup(y,Ee,B),y+=Ee,x+=it}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rl(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function ts(i){let e={};for(let t=0;t<i.length;t++){let n=Rl(i[t]);for(let r in n)e[r]=n[r]}return e}function Q_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ym(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ci.workingColorSpace}var ro={clone:Rl,merge:ts},j_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends ca{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j_,this.fragmentShader=e2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rl(e.uniforms),this.uniformsGroups=Q_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Bu=class extends _r{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ui,this.projectionMatrix=new ui,this.projectionMatrixInverse=new ui,this.coordinateSystem=ba}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Uo=new X,w1=new Ze,T1=new Ze,Wr=class extends Bu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(d0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lf*2*Math.atan(Math.tan(d0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Uo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Uo.x,Uo.y).multiplyScalar(-e/Uo.z),Uo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Uo.x,Uo.y).multiplyScalar(-e/Uo.z)}getViewSize(e,t){return this.getViewBounds(e,w1,T1),t.subVectors(T1,w1)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(d0*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/h,r*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uc=-90,hc=1,Sc=class extends _r{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wr(uc,hc,e,t);r.layers=this.layers,this.add(r);let s=new Wr(uc,hc,e,t);s.layers=this.layers,this.add(s);let a=new Wr(uc,hc,e,t);a.layers=this.layers,this.add(a);let o=new Wr(uc,hc,e,t);o.layers=this.layers,this.add(o);let c=new Wr(uc,hc,e,t);c.layers=this.layers,this.add(c);let h=new Wr(uc,hc,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let h of t)this.remove(h);if(e===ba)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Lu)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,h,u]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,h),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(v,x,y),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},zu=class extends xr{constructor(e,t,n,r,s,a,o,c,h,u){e=e!==void 0?e:[],t=t!==void 0?t:El,super(e,t,n,r,s,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ec=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new zu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Lr}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sa(5,5,5),s=new Fn({name:"CubemapFromEquirect",uniforms:Rl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rr,blending:ha});s.uniforms.tEquirect.value=t;let a=new kn(r,s),o=t.minFilter;return t.minFilter===Wo&&(t.minFilter=Lr),new Sc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var ko=class extends _r{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fs,this.environmentIntensity=1,this.environmentRotation=new fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ku=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=If,this.updateRanges=[],this.version=0,this.uuid=$a()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$a()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$a()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hs=new X,wc=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hs.fromBufferAttribute(this,t),hs.applyMatrix4(e),this.setXYZ(t,hs.x,hs.y,hs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hs.fromBufferAttribute(this,t),hs.applyNormalMatrix(e),this.setXYZ(t,hs.x,hs.y,hs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hs.fromBufferAttribute(this,t),hs.transformDirection(e),this.setXYZ(t,hs.x,hs.y,hs.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ma(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ci(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ci(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ci(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ci(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ci(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ma(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ma(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ma(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ma(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ci(t,this.array),n=Ci(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ci(t,this.array),n=Ci(n,this.array),r=Ci(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ci(t,this.array),n=Ci(n,this.array),r=Ci(r,this.array),s=Ci(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Tc=class extends ca{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ln(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fc,Su=new X,dc=new X,pc=new X,mc=new Ze,Eu=new Ze,Rv=new ui,mf=new X,wu=new X,gf=new X,A1=new Ze,U0=new Ze,R1=new Ze,Ou=class extends _r{constructor(e=new Tc){if(super(),this.isSprite=!0,this.type="Sprite",fc===void 0){fc=new ti;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ku(t,5);fc.setIndex([0,1,2,0,2,3]),fc.setAttribute("position",new wc(n,3,0,!1)),fc.setAttribute("uv",new wc(n,2,3,!1))}this.geometry=fc,this.material=e,this.center=new Ze(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dc.setFromMatrixScale(this.matrixWorld),Rv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dc.multiplyScalar(-pc.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;vf(mf.set(-.5,-.5,0),pc,a,dc,r,s),vf(wu.set(.5,-.5,0),pc,a,dc,r,s),vf(gf.set(.5,.5,0),pc,a,dc,r,s),A1.set(0,0),U0.set(1,0),R1.set(1,1);let o=e.ray.intersectTriangle(mf,wu,gf,!1,Su);if(o===null&&(vf(wu.set(-.5,.5,0),pc,a,dc,r,s),U0.set(0,1),o=e.ray.intersectTriangle(mf,gf,wu,!1,Su),o===null))return;let c=e.ray.origin.distanceTo(Su);c<e.near||c>e.far||t.push({distance:c,point:Su.clone(),uv:Ka.getInterpolation(Su,mf,wu,gf,A1,U0,R1,new Ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function vf(i,e,t,n,r,s){mc.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Eu.x=s*mc.x-r*mc.y,Eu.y=r*mc.x+s*mc.y):Eu.copy(mc),i.copy(e),i.x+=Eu.x,i.y+=Eu.y,i.applyMatrix4(Rv)}var Ac=class extends xr{constructor(e=null,t=1,n=1,r,s,a,o,c,h=es,u=es,v,x){super(null,a,o,c,h,u,r,s,v,x),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var F0=new X,t2=new X,n2=new qn,qs=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=F0.subVectors(n,t).cross(t2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(F0),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||n2.getNormalMatrix(e),r=this.coplanarPoint(F0).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hl=new zo,xf=new X,Rc=class{constructor(e=new qs,t=new qs,n=new qs,r=new qs,s=new qs,a=new qs){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ba){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],h=r[4],u=r[5],v=r[6],x=r[7],y=r[8],S=r[9],A=r[10],_=r[11],f=r[12],z=r[13],U=r[14],L=r[15];if(n[0].setComponents(c-s,x-h,_-y,L-f).normalize(),n[1].setComponents(c+s,x+h,_+y,L+f).normalize(),n[2].setComponents(c+a,x+u,_+S,L+z).normalize(),n[3].setComponents(c-a,x-u,_-S,L-z).normalize(),n[4].setComponents(c-o,x-v,_-A,L-U).normalize(),t===ba)n[5].setComponents(c+o,x+v,_+A,L+U).normalize();else if(t===Lu)n[5].setComponents(o,v,A,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hl)}intersectsSprite(e){return hl.center.set(0,0,0),hl.radius=.7071067811865476,hl.applyMatrix4(e.matrixWorld),this.intersectsSphere(hl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(xf.x=r.normal.x>0?e.max.x:e.min.x,xf.y=r.normal.y>0?e.max.y:e.min.y,xf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _l=class extends ca{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ln(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nf=new X,Bf=new X,C1=new ui,Tu=new xl,_f=new zo,N0=new X,P1=new X,zf=class extends _r{constructor(e=new ti,t=new _l){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Nf.fromBufferAttribute(t,r-1),Bf.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Nf.distanceTo(Bf);e.setAttribute("lineDistance",new Wn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_f.copy(n.boundingSphere),_f.applyMatrix4(r),_f.radius+=s,e.ray.intersectsSphere(_f)===!1)return;C1.copy(r).invert(),Tu.copy(e.ray).applyMatrix4(C1);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=this.isLineSegments?2:1,u=n.index,x=n.attributes.position;if(u!==null){let y=Math.max(0,a.start),S=Math.min(u.count,a.start+a.count);for(let A=y,_=S-1;A<_;A+=h){let f=u.getX(A),z=u.getX(A+1),U=yf(this,e,Tu,c,f,z);U&&t.push(U)}if(this.isLineLoop){let A=u.getX(S-1),_=u.getX(y),f=yf(this,e,Tu,c,A,_);f&&t.push(f)}}else{let y=Math.max(0,a.start),S=Math.min(x.count,a.start+a.count);for(let A=y,_=S-1;A<_;A+=h){let f=yf(this,e,Tu,c,A,A+1);f&&t.push(f)}if(this.isLineLoop){let A=yf(this,e,Tu,c,S-1,y);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function yf(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(Nf.fromBufferAttribute(a,r),Bf.fromBufferAttribute(a,s),t.distanceSqToSegment(Nf,Bf,N0,P1)>n)return;N0.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(N0);if(!(c<e.near||c>e.far))return{distance:c,point:P1.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var I1=new X,L1=new X,Bs=class extends zf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)I1.fromBufferAttribute(t,r),L1.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+I1.distanceTo(L1);e.setAttribute("lineDistance",new Wn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var kf=class extends ca{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ln(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},D1=new ui,X0=new xl,Mf=new zo,bf=new X,Oo=class extends _r{constructor(e=new ti,t=new kf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mf.copy(n.boundingSphere),Mf.applyMatrix4(r),Mf.radius+=s,e.ray.intersectsSphere(Mf)===!1)return;D1.copy(r).invert(),X0.copy(e.ray).applyMatrix4(D1);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=n.index,v=n.attributes.position;if(h!==null){let x=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let S=x,A=y;S<A;S++){let _=h.getX(S);bf.fromBufferAttribute(v,_),U1(bf,_,c,r,e,t,this)}}else{let x=Math.max(0,a.start),y=Math.min(v.count,a.start+a.count);for(let S=x,A=y;S<A;S++)bf.fromBufferAttribute(v,S),U1(bf,S,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function U1(i,e,t,n,r,s,a){let o=X0.distanceSqToPoint(i);if(o<t){let c=new X;X0.closestPointToPoint(i,c),c.applyMatrix4(n);let h=r.ray.origin.distanceTo(c);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Es=class extends _r{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hu=class extends xr{constructor(e,t,n,r,s,a,o,c,h){super(e,t,n,r,s,a,o,c,h),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Lr,this.magFilter=s!==void 0?s:Lr,this.generateMipmaps=!1;let u=this;function v(){u.needsUpdate=!0,e.requestVideoFrameCallback(v)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(v)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Cc=class extends xr{constructor(e,t,n,r,s,a,o,c,h){super(e,t,n,r,s,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vu=class extends xr{constructor(e,t,n,r,s,a,o,c,h,u=dl){if(u!==dl&&u!==gl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===dl&&(n=qo),n===void 0&&u===gl&&(n=Tl),super(null,r,s,a,o,c,u,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:es,this.minFilter=c!==void 0?c:es,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,h;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),h=n[r]-a,h<0)o=r+1;else if(h>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let u=n[r],x=n[r+1]-u,y=(a-u)/x;return(r+y)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new Ze:new X);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new X,r=[],s=[],a=[],o=new X,c=new ui;for(let y=0;y<=e;y++){let S=y/e;r[y]=this.getTangentAt(S,new X)}s[0]=new X,a[0]=new X;let h=Number.MAX_VALUE,u=Math.abs(r[0].x),v=Math.abs(r[0].y),x=Math.abs(r[0].z);u<=h&&(h=u,n.set(1,0,0)),v<=h&&(h=v,n.set(0,1,0)),x<=h&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let y=1;y<=e;y++){if(s[y]=s[y-1].clone(),a[y]=a[y-1].clone(),o.crossVectors(r[y-1],r[y]),o.length()>Number.EPSILON){o.normalize();let S=Math.acos(jn(r[y-1].dot(r[y]),-1,1));s[y].applyMatrix4(c.makeRotationAxis(o,S))}a[y].crossVectors(r[y],s[y])}if(t===!0){let y=Math.acos(jn(s[0].dot(s[e]),-1,1));y/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(y=-y);for(let S=1;S<=e;S++)s[S].applyMatrix4(c.makeRotationAxis(r[S],y*S)),a[S].crossVectors(r[S],s[S])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Pc=class extends zs{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ze){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=c-this.aX,y=h-this.aY;c=x*u-y*v+this.aX,h=x*v+y*u+this.aY}return n.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Of=class extends Pc{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mm(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,h){r(a,o,h*(o-s),h*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,h,u,v){let x=(a-s)/h-(o-s)/(h+u)+(o-a)/u,y=(o-a)/u-(c-a)/(u+v)+(c-o)/v;x*=u,y*=u,r(a,o,x,y)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Sf=new X,B0=new Mm,z0=new Mm,k0=new Mm,Ic=class extends zs{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new X){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let h,u;this.closed||o>0?h=r[(o-1)%s]:(Sf.subVectors(r[0],r[1]).add(r[0]),h=Sf);let v=r[o%s],x=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Sf.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Sf),this.curveType==="centripetal"||this.curveType==="chordal"){let y=this.curveType==="chordal"?.5:.25,S=Math.pow(h.distanceToSquared(v),y),A=Math.pow(v.distanceToSquared(x),y),_=Math.pow(x.distanceToSquared(u),y);A<1e-4&&(A=1),S<1e-4&&(S=A),_<1e-4&&(_=A),B0.initNonuniformCatmullRom(h.x,v.x,x.x,u.x,S,A,_),z0.initNonuniformCatmullRom(h.y,v.y,x.y,u.y,S,A,_),k0.initNonuniformCatmullRom(h.z,v.z,x.z,u.z,S,A,_)}else this.curveType==="catmullrom"&&(B0.initCatmullRom(h.x,v.x,x.x,u.x,this.tension),z0.initCatmullRom(h.y,v.y,x.y,u.y,this.tension),k0.initCatmullRom(h.z,v.z,x.z,u.z,this.tension));return n.set(B0.calc(c),z0.calc(c),k0.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function F1(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function i2(i,e){let t=1-i;return t*t*e}function r2(i,e){return 2*(1-i)*i*e}function s2(i,e){return i*i*e}function Ru(i,e,t,n){return i2(i,e)+r2(i,t)+s2(i,n)}function a2(i,e){let t=1-i;return t*t*t*e}function o2(i,e){let t=1-i;return 3*t*t*i*e}function l2(i,e){return 3*(1-i)*i*i*e}function c2(i,e){return i*i*i*e}function Cu(i,e,t,n,r){return a2(i,e)+o2(i,t)+l2(i,n)+c2(i,r)}var Gu=class extends zs{constructor(e=new Ze,t=new Ze,n=new Ze,r=new Ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ze){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Cu(e,r.x,s.x,a.x,o.x),Cu(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hf=class extends zs{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Cu(e,r.x,s.x,a.x,o.x),Cu(e,r.y,s.y,a.y,o.y),Cu(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wu=class extends zs{constructor(e=new Ze,t=new Ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ze){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vf=class extends zs{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qu=class extends zs{constructor(e=new Ze,t=new Ze,n=new Ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ze){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ru(e,r.x,s.x,a.x),Ru(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xu=class extends zs{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ru(e,r.x,s.x,a.x),Ru(e,r.y,s.y,a.y),Ru(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zu=class extends zs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ze){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],h=r[a],u=r[a>r.length-2?r.length-1:a+1],v=r[a>r.length-3?r.length-1:a+2];return n.set(F1(o,c.x,h.x,u.x,v.x),F1(o,c.y,h.y,u.y,v.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ze().fromArray(r))}return this}},Gf=Object.freeze({__proto__:null,ArcCurve:Of,CatmullRomCurve3:Ic,CubicBezierCurve:Gu,CubicBezierCurve3:Hf,EllipseCurve:Pc,LineCurve:Wu,LineCurve3:Vf,QuadraticBezierCurve:qu,QuadraticBezierCurve3:Xu,SplineCurve:Zu}),Wf=class extends zs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Gf[r.type]().fromJSON(r))}return this}},Yu=class extends Wf{constructor(e){super(),this.type="Path",this.currentPoint=new Ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wu(this.currentPoint.clone(),new Ze(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new qu(this.currentPoint.clone(),new Ze(e,t),new Ze(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Gu(this.currentPoint.clone(),new Ze(e,t),new Ze(n,r),new Ze(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let h=new Pc(e,t,n,r,s,a,o,c);if(this.curves.length>0){let v=h.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lc=class i extends ti{constructor(e=[new Ze(0,-.5),new Ze(.5,0),new Ze(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=jn(r,0,Math.PI*2);let s=[],a=[],o=[],c=[],h=[],u=1/t,v=new X,x=new Ze,y=new X,S=new X,A=new X,_=0,f=0;for(let z=0;z<=e.length-1;z++)switch(z){case 0:_=e[z+1].x-e[z].x,f=e[z+1].y-e[z].y,y.x=f*1,y.y=-_,y.z=f*0,A.copy(y),y.normalize(),c.push(y.x,y.y,y.z);break;case e.length-1:c.push(A.x,A.y,A.z);break;default:_=e[z+1].x-e[z].x,f=e[z+1].y-e[z].y,y.x=f*1,y.y=-_,y.z=f*0,S.copy(y),y.x+=A.x,y.y+=A.y,y.z+=A.z,y.normalize(),c.push(y.x,y.y,y.z),A.copy(S)}for(let z=0;z<=t;z++){let U=n+z*u*r,L=Math.sin(U),ee=Math.cos(U);for(let W=0;W<=e.length-1;W++){v.x=e[W].x*L,v.y=e[W].y,v.z=e[W].x*ee,a.push(v.x,v.y,v.z),x.x=z/t,x.y=W/(e.length-1),o.push(x.x,x.y);let Q=c[3*W+0]*L,ne=c[3*W+1],B=c[3*W+0]*ee;h.push(Q,ne,B)}}for(let z=0;z<t;z++)for(let U=0;U<e.length-1;U++){let L=U+z*e.length,ee=L,W=L+e.length,Q=L+e.length+1,ne=L+1;s.push(ee,W,ne),s.push(Q,ne,W)}this.setIndex(s),this.setAttribute("position",new Wn(a,3)),this.setAttribute("uv",new Wn(o,2)),this.setAttribute("normal",new Wn(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ho=class i extends ti{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let h=this;r=Math.floor(r),s=Math.floor(s);let u=[],v=[],x=[],y=[],S=0,A=[],_=n/2,f=0;z(),a===!1&&(e>0&&U(!0),t>0&&U(!1)),this.setIndex(u),this.setAttribute("position",new Wn(v,3)),this.setAttribute("normal",new Wn(x,3)),this.setAttribute("uv",new Wn(y,2));function z(){let L=new X,ee=new X,W=0,Q=(t-e)/n;for(let ne=0;ne<=s;ne++){let B=[],I=ne/s,Z=I*(t-e)+e;for(let Ae=0;Ae<=r;Ae++){let me=Ae/r,be=me*c+o,J=Math.sin(be),Te=Math.cos(be);ee.x=Z*J,ee.y=-I*n+_,ee.z=Z*Te,v.push(ee.x,ee.y,ee.z),L.set(J,Q,Te).normalize(),x.push(L.x,L.y,L.z),y.push(me,1-I),B.push(S++)}A.push(B)}for(let ne=0;ne<r;ne++)for(let B=0;B<s;B++){let I=A[B][ne],Z=A[B+1][ne],Ae=A[B+1][ne+1],me=A[B][ne+1];(e>0||B!==0)&&(u.push(I,Z,me),W+=3),(t>0||B!==s-1)&&(u.push(Z,Ae,me),W+=3)}h.addGroup(f,W,0),f+=W}function U(L){let ee=S,W=new Ze,Q=new X,ne=0,B=L===!0?e:t,I=L===!0?1:-1;for(let Ae=1;Ae<=r;Ae++)v.push(0,_*I,0),x.push(0,I,0),y.push(.5,.5),S++;let Z=S;for(let Ae=0;Ae<=r;Ae++){let be=Ae/r*c+o,J=Math.cos(be),Te=Math.sin(be);Q.x=B*Te,Q.y=_*I,Q.z=B*J,v.push(Q.x,Q.y,Q.z),x.push(0,I,0),W.x=J*.5+.5,W.y=Te*.5*I+.5,y.push(W.x,W.y),S++}for(let Ae=0;Ae<r;Ae++){let me=ee+Ae,be=Z+Ae;L===!0?u.push(be,be+1,me):u.push(be+1,be,me),ne+=3}h.addGroup(f,ne,L===!0?1:2),f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ua=class extends Yu{constructor(e){super(e),this.uuid=$a(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Yu().fromJSON(r))}return this}},u2={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Cv(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,h,u,v,x,y;if(n&&(s=m2(i,e,s,t)),i.length>80*t){o=h=i[0],c=u=i[1];for(let S=t;S<r;S+=t)v=i[S],x=i[S+1],v<o&&(o=v),x<c&&(c=x),v>h&&(h=v),x>u&&(u=x);y=Math.max(h-o,u-c),y=y!==0?32767/y:0}return Ku(s,a,t,o,c,y,0),a}};function Cv(i,e,t,n,r){let s,a;if(r===T2(i,e,t,n)>0)for(s=e;s<t;s+=n)a=N1(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=N1(s,i[s],i[s+1],a);return a&&ep(a,a.next)&&(Ju(a),a=a.next),a}function yl(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ep(t,t.next)||Ki(t.prev,t,t.next)===0)){if(Ju(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ku(i,e,t,n,r,s,a){if(!i)return;!a&&s&&y2(i,n,r,s);let o=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,s?f2(i,n,r,s):h2(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(h.i/t|0),Ju(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=d2(yl(i),e,t),Ku(i,e,t,n,r,s,2)):a===2&&p2(i,e,t,n,r,s):Ku(yl(i),e,t,n,r,s,1);break}}}function h2(i){let e=i.prev,t=i,n=i.next;if(Ki(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,h=n.y,u=r<s?r<a?r:a:s<a?s:a,v=o<c?o<h?o:h:c<h?c:h,x=r>s?r>a?r:a:s>a?s:a,y=o>c?o>h?o:h:c>h?c:h,S=n.next;for(;S!==e;){if(S.x>=u&&S.x<=x&&S.y>=v&&S.y<=y&&gc(r,o,s,c,a,h,S.x,S.y)&&Ki(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function f2(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Ki(r,s,a)>=0)return!1;let o=r.x,c=s.x,h=a.x,u=r.y,v=s.y,x=a.y,y=o<c?o<h?o:h:c<h?c:h,S=u<v?u<x?u:x:v<x?v:x,A=o>c?o>h?o:h:c>h?c:h,_=u>v?u>x?u:x:v>x?v:x,f=Z0(y,S,e,t,n),z=Z0(A,_,e,t,n),U=i.prevZ,L=i.nextZ;for(;U&&U.z>=f&&L&&L.z<=z;){if(U.x>=y&&U.x<=A&&U.y>=S&&U.y<=_&&U!==r&&U!==a&&gc(o,u,c,v,h,x,U.x,U.y)&&Ki(U.prev,U,U.next)>=0||(U=U.prevZ,L.x>=y&&L.x<=A&&L.y>=S&&L.y<=_&&L!==r&&L!==a&&gc(o,u,c,v,h,x,L.x,L.y)&&Ki(L.prev,L,L.next)>=0))return!1;L=L.nextZ}for(;U&&U.z>=f;){if(U.x>=y&&U.x<=A&&U.y>=S&&U.y<=_&&U!==r&&U!==a&&gc(o,u,c,v,h,x,U.x,U.y)&&Ki(U.prev,U,U.next)>=0)return!1;U=U.prevZ}for(;L&&L.z<=z;){if(L.x>=y&&L.x<=A&&L.y>=S&&L.y<=_&&L!==r&&L!==a&&gc(o,u,c,v,h,x,L.x,L.y)&&Ki(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function d2(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!ep(r,s)&&Pv(r,n,n.next,s)&&$u(r,s)&&$u(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ju(n),Ju(n.next),n=i=s),n=n.next}while(n!==i);return yl(n)}function p2(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&S2(a,o)){let c=Iv(a,o);a=yl(a,a.next),c=yl(c,c.next),Ku(a,e,t,n,r,s,0),Ku(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function m2(i,e,t,n){let r=[],s,a,o,c,h;for(s=0,a=e.length;s<a;s++)o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,h=Cv(i,o,c,n,!1),h===h.next&&(h.steiner=!0),r.push(b2(h));for(r.sort(g2),s=0;s<r.length;s++)t=v2(r[s],t);return t}function g2(i,e){return i.x-e.x}function v2(i,e){let t=x2(i,e);if(!t)return e;let n=Iv(t,i);return yl(n,n.next),yl(t,t.next)}function x2(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let x=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(x<=s&&x>n&&(n=x,r=t.x<t.next.x?t:t.next,x===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,c=r.x,h=r.y,u=1/0,v;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&gc(a<h?s:n,a,c,h,a<h?n:s,a,t.x,t.y)&&(v=Math.abs(a-t.y)/(s-t.x),$u(t,i)&&(v<u||v===u&&(t.x>r.x||t.x===r.x&&_2(r,t)))&&(r=t,u=v)),t=t.next;while(t!==o);return r}function _2(i,e){return Ki(i.prev,i,e.prev)<0&&Ki(e.next,i,i.next)<0}function y2(i,e,t,n){let r=i;do r.z===0&&(r.z=Z0(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,M2(r)}function M2(i){let e,t,n,r,s,a,o,c,h=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<h&&(o++,n=n.nextZ,!!n);e++);for(c=h;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,h*=2}while(a>1);return i}function Z0(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function b2(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gc(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function S2(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!E2(i,e)&&($u(i,e)&&$u(e,i)&&w2(i,e)&&(Ki(i.prev,i,e.prev)||Ki(i,e.prev,e))||ep(i,e)&&Ki(i.prev,i,i.next)>0&&Ki(e.prev,e,e.next)>0)}function Ki(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ep(i,e){return i.x===e.x&&i.y===e.y}function Pv(i,e,t,n){let r=wf(Ki(i,e,t)),s=wf(Ki(i,e,n)),a=wf(Ki(t,n,i)),o=wf(Ki(t,n,e));return!!(r!==s&&a!==o||r===0&&Ef(i,t,e)||s===0&&Ef(i,n,e)||a===0&&Ef(t,i,n)||o===0&&Ef(t,e,n))}function Ef(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wf(i){return i>0?1:i<0?-1:0}function E2(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Pv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $u(i,e){return Ki(i.prev,i,i.next)<0?Ki(i,e,i.next)>=0&&Ki(i,i.prev,e)>=0:Ki(i,e,i.prev)<0||Ki(i,i.next,e)<0}function w2(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Iv(i,e){let t=new Y0(i.i,i.x,i.y),n=new Y0(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function N1(i,e,t,n){let r=new Y0(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ju(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Y0(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function T2(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var xc=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];B1(e),z1(n,e);let a=e.length;t.forEach(B1);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,z1(n,t[c]);let o=u2.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function B1(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function z1(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ja=class i extends ti{constructor(e=new ua([new Ze(.5,.5),new Ze(-.5,.5),new Ze(-.5,-.5),new Ze(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let h=e[o];a(h)}this.setAttribute("position",new Wn(r,3)),this.setAttribute("uv",new Wn(s,2)),this.computeVertexNormals();function a(o){let c=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1,x=t.bevelEnabled!==void 0?t.bevelEnabled:!0,y=t.bevelThickness!==void 0?t.bevelThickness:.2,S=t.bevelSize!==void 0?t.bevelSize:y-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,z=t.UVGenerator!==void 0?t.UVGenerator:A2,U,L=!1,ee,W,Q,ne;f&&(U=f.getSpacedPoints(u),L=!0,x=!1,ee=f.computeFrenetFrames(u,!1),W=new X,Q=new X,ne=new X),x||(_=0,y=0,S=0,A=0);let B=o.extractPoints(h),I=B.shape,Z=B.holes;if(!xc.isClockWise(I)){I=I.reverse();for(let Pe=0,ot=Z.length;Pe<ot;Pe++){let H=Z[Pe];xc.isClockWise(H)&&(Z[Pe]=H.reverse())}}let me=xc.triangulateShape(I,Z),be=I;for(let Pe=0,ot=Z.length;Pe<ot;Pe++){let H=Z[Pe];I=I.concat(H)}function J(Pe,ot,H){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),Pe.clone().addScaledVector(ot,H)}let Te=I.length,it=me.length;function Ee(Pe,ot,H){let Nt,lt,Dt,mt=Pe.x-ot.x,wn=Pe.y-ot.y,Bt=H.x-Pe.x,k=H.y-Pe.y,R=mt*mt+wn*wn,he=mt*k-wn*Bt;if(Math.abs(he)>Number.EPSILON){let we=Math.sqrt(R),$e=Math.sqrt(Bt*Bt+k*k),Ce=ot.x-wn/we,$t=ot.y+mt/we,gt=H.x-k/$e,Ht=H.y+Bt/$e,Xn=((gt-Ce)*k-(Ht-$t)*Bt)/(mt*k-wn*Bt);Nt=Ce+mt*Xn-Pe.x,lt=$t+wn*Xn-Pe.y;let et=Nt*Nt+lt*lt;if(et<=2)return new Ze(Nt,lt);Dt=Math.sqrt(et/2)}else{let we=!1;mt>Number.EPSILON?Bt>Number.EPSILON&&(we=!0):mt<-Number.EPSILON?Bt<-Number.EPSILON&&(we=!0):Math.sign(wn)===Math.sign(k)&&(we=!0),we?(Nt=-wn,lt=mt,Dt=Math.sqrt(R)):(Nt=mt,lt=wn,Dt=Math.sqrt(R/2))}return new Ze(Nt/Dt,lt/Dt)}let ht=[];for(let Pe=0,ot=be.length,H=ot-1,Nt=Pe+1;Pe<ot;Pe++,H++,Nt++)H===ot&&(H=0),Nt===ot&&(Nt=0),ht[Pe]=Ee(be[Pe],be[H],be[Nt]);let Et=[],Ge,Rn=ht.concat();for(let Pe=0,ot=Z.length;Pe<ot;Pe++){let H=Z[Pe];Ge=[];for(let Nt=0,lt=H.length,Dt=lt-1,mt=Nt+1;Nt<lt;Nt++,Dt++,mt++)Dt===lt&&(Dt=0),mt===lt&&(mt=0),Ge[Nt]=Ee(H[Nt],H[Dt],H[mt]);Et.push(Ge),Rn=Rn.concat(Ge)}for(let Pe=0;Pe<_;Pe++){let ot=Pe/_,H=y*Math.cos(ot*Math.PI/2),Nt=S*Math.sin(ot*Math.PI/2)+A;for(let lt=0,Dt=be.length;lt<Dt;lt++){let mt=J(be[lt],ht[lt],Nt);We(mt.x,mt.y,-H)}for(let lt=0,Dt=Z.length;lt<Dt;lt++){let mt=Z[lt];Ge=Et[lt];for(let wn=0,Bt=mt.length;wn<Bt;wn++){let k=J(mt[wn],Ge[wn],Nt);We(k.x,k.y,-H)}}}let Sn=S+A;for(let Pe=0;Pe<Te;Pe++){let ot=x?J(I[Pe],Rn[Pe],Sn):I[Pe];L?(Q.copy(ee.normals[0]).multiplyScalar(ot.x),W.copy(ee.binormals[0]).multiplyScalar(ot.y),ne.copy(U[0]).add(Q).add(W),We(ne.x,ne.y,ne.z)):We(ot.x,ot.y,0)}for(let Pe=1;Pe<=u;Pe++)for(let ot=0;ot<Te;ot++){let H=x?J(I[ot],Rn[ot],Sn):I[ot];L?(Q.copy(ee.normals[Pe]).multiplyScalar(H.x),W.copy(ee.binormals[Pe]).multiplyScalar(H.y),ne.copy(U[Pe]).add(Q).add(W),We(ne.x,ne.y,ne.z)):We(H.x,H.y,v/u*Pe)}for(let Pe=_-1;Pe>=0;Pe--){let ot=Pe/_,H=y*Math.cos(ot*Math.PI/2),Nt=S*Math.sin(ot*Math.PI/2)+A;for(let lt=0,Dt=be.length;lt<Dt;lt++){let mt=J(be[lt],ht[lt],Nt);We(mt.x,mt.y,v+H)}for(let lt=0,Dt=Z.length;lt<Dt;lt++){let mt=Z[lt];Ge=Et[lt];for(let wn=0,Bt=mt.length;wn<Bt;wn++){let k=J(mt[wn],Ge[wn],Nt);L?We(k.x,k.y+U[u-1].y,U[u-1].x+H):We(k.x,k.y,v+H)}}}Ue(),Ye();function Ue(){let Pe=r.length/3;if(x){let ot=0,H=Te*ot;for(let Nt=0;Nt<it;Nt++){let lt=me[Nt];en(lt[2]+H,lt[1]+H,lt[0]+H)}ot=u+_*2,H=Te*ot;for(let Nt=0;Nt<it;Nt++){let lt=me[Nt];en(lt[0]+H,lt[1]+H,lt[2]+H)}}else{for(let ot=0;ot<it;ot++){let H=me[ot];en(H[2],H[1],H[0])}for(let ot=0;ot<it;ot++){let H=me[ot];en(H[0]+Te*u,H[1]+Te*u,H[2]+Te*u)}}n.addGroup(Pe,r.length/3-Pe,0)}function Ye(){let Pe=r.length/3,ot=0;zt(be,ot),ot+=be.length;for(let H=0,Nt=Z.length;H<Nt;H++){let lt=Z[H];zt(lt,ot),ot+=lt.length}n.addGroup(Pe,r.length/3-Pe,1)}function zt(Pe,ot){let H=Pe.length;for(;--H>=0;){let Nt=H,lt=H-1;lt<0&&(lt=Pe.length-1);for(let Dt=0,mt=u+_*2;Dt<mt;Dt++){let wn=Te*Dt,Bt=Te*(Dt+1),k=ot+Nt+wn,R=ot+lt+wn,he=ot+lt+Bt,we=ot+Nt+Bt;In(k,R,he,we)}}}function We(Pe,ot,H){c.push(Pe),c.push(ot),c.push(H)}function en(Pe,ot,H){Pt(Pe),Pt(ot),Pt(H);let Nt=r.length/3,lt=z.generateTopUV(n,r,Nt-3,Nt-2,Nt-1);cn(lt[0]),cn(lt[1]),cn(lt[2])}function In(Pe,ot,H,Nt){Pt(Pe),Pt(ot),Pt(Nt),Pt(ot),Pt(H),Pt(Nt);let lt=r.length/3,Dt=z.generateSideWallUV(n,r,lt-6,lt-3,lt-2,lt-1);cn(Dt[0]),cn(Dt[1]),cn(Dt[3]),cn(Dt[1]),cn(Dt[2]),cn(Dt[3])}function Pt(Pe){r.push(c[Pe*3+0]),r.push(c[Pe*3+1]),r.push(c[Pe*3+2])}function cn(Pe){s.push(Pe.x),s.push(Pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return R2(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Gf[r.type]().fromJSON(r)),new i(n,e.options)}},A2={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],h=e[r*3],u=e[r*3+1];return[new Ze(s,a),new Ze(o,c),new Ze(h,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],h=e[n*3],u=e[n*3+1],v=e[n*3+2],x=e[r*3],y=e[r*3+1],S=e[r*3+2],A=e[s*3],_=e[s*3+1],f=e[s*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new Ze(a,1-c),new Ze(h,1-v),new Ze(x,1-S),new Ze(A,1-f)]:[new Ze(o,1-c),new Ze(u,1-v),new Ze(y,1-S),new Ze(_,1-f)]}};function R2(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ur=class i extends ti{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),h=o+1,u=c+1,v=e/o,x=t/c,y=[],S=[],A=[],_=[];for(let f=0;f<u;f++){let z=f*x-a;for(let U=0;U<h;U++){let L=U*v-s;S.push(L,-z,0),A.push(0,0,1),_.push(U/o),_.push(1-f/c)}}for(let f=0;f<c;f++)for(let z=0;z<o;z++){let U=z+h*f,L=z+h*(f+1),ee=z+1+h*(f+1),W=z+1+h*f;y.push(U,L,W),y.push(L,ee,W)}this.setIndex(y),this.setAttribute("position",new Wn(S,3)),this.setAttribute("normal",new Wn(A,3)),this.setAttribute("uv",new Wn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var eo=class i extends ti{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,u=[],v=new X,x=new X,y=[],S=[],A=[],_=[];for(let f=0;f<=n;f++){let z=[],U=f/n,L=0;f===0&&a===0?L=.5/t:f===n&&c===Math.PI&&(L=-.5/t);for(let ee=0;ee<=t;ee++){let W=ee/t;v.x=-e*Math.cos(r+W*s)*Math.sin(a+U*o),v.y=e*Math.cos(a+U*o),v.z=e*Math.sin(r+W*s)*Math.sin(a+U*o),S.push(v.x,v.y,v.z),x.copy(v).normalize(),A.push(x.x,x.y,x.z),_.push(W+L,1-U),z.push(h++)}u.push(z)}for(let f=0;f<n;f++)for(let z=0;z<t;z++){let U=u[f][z+1],L=u[f][z],ee=u[f+1][z],W=u[f+1][z+1];(f!==0||a>0)&&y.push(U,L,W),(f!==n-1||c<Math.PI)&&y.push(L,ee,W)}this.setIndex(y),this.setAttribute("position",new Wn(S,3)),this.setAttribute("normal",new Wn(A,3)),this.setAttribute("uv",new Wn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qu=class i extends ti{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],h=[],u=new X,v=new X,x=new X;for(let y=0;y<=n;y++)for(let S=0;S<=r;S++){let A=S/r*s,_=y/n*Math.PI*2;v.x=(e+t*Math.cos(_))*Math.cos(A),v.y=(e+t*Math.cos(_))*Math.sin(A),v.z=t*Math.sin(_),o.push(v.x,v.y,v.z),u.x=e*Math.cos(A),u.y=e*Math.sin(A),x.subVectors(v,u).normalize(),c.push(x.x,x.y,x.z),h.push(S/r),h.push(y/n)}for(let y=1;y<=n;y++)for(let S=1;S<=r;S++){let A=(r+1)*y+S-1,_=(r+1)*(y-1)+S-1,f=(r+1)*(y-1)+S,z=(r+1)*y+S;a.push(A,_,z),a.push(_,f,z)}this.setIndex(a),this.setAttribute("position",new Wn(o,3)),this.setAttribute("normal",new Wn(c,3)),this.setAttribute("uv",new Wn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ju=class i extends ti{constructor(e=new Xu(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new X,c=new X,h=new Ze,u=new X,v=[],x=[],y=[],S=[];A(),this.setIndex(S),this.setAttribute("position",new Wn(v,3)),this.setAttribute("normal",new Wn(x,3)),this.setAttribute("uv",new Wn(y,2));function A(){for(let U=0;U<t;U++)_(U);_(s===!1?t:0),z(),f()}function _(U){u=e.getPointAt(U/t,u);let L=a.normals[U],ee=a.binormals[U];for(let W=0;W<=r;W++){let Q=W/r*Math.PI*2,ne=Math.sin(Q),B=-Math.cos(Q);c.x=B*L.x+ne*ee.x,c.y=B*L.y+ne*ee.y,c.z=B*L.z+ne*ee.z,c.normalize(),x.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,v.push(o.x,o.y,o.z)}}function f(){for(let U=1;U<=t;U++)for(let L=1;L<=r;L++){let ee=(r+1)*(U-1)+(L-1),W=(r+1)*U+(L-1),Q=(r+1)*U+L,ne=(r+1)*(U-1)+L;S.push(ee,W,ne),S.push(W,Q,ne)}}function z(){for(let U=0;U<=t;U++)for(let L=0;L<=r;L++)h.x=U/t,h.y=L/r,y.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Gf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var eh=class extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},to=class extends ca{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ln(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ln(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gm,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},th=class extends to{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ln(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ln(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ln(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qf=class extends ca{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xf=class extends ca{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tf(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function C2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ml=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zf=class extends Ml{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:V0,endingEnd:V0}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case G0:s=e,o=2*t-n;break;case W0:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case G0:a=e,c=2*n-t;break;case W0:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,u=this._offsetPrev,v=this._offsetNext,x=this._weightPrev,y=this._weightNext,S=(n-t)/(r-t),A=S*S,_=A*S,f=-x*_+2*x*A-x*S,z=(1+x)*_+(-1.5-2*x)*A+(-.5+x)*S+1,U=(-1-y)*_+(1.5+y)*A+.5*S,L=y*_-y*A;for(let ee=0;ee!==o;++ee)s[ee]=f*a[u+ee]+z*a[h+ee]+U*a[c+ee]+L*a[v+ee];return s}},Yf=class extends Ml{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,u=(n-t)/(r-t),v=1-u;for(let x=0;x!==o;++x)s[x]=a[h+x]*v+a[c+x]*u;return s}},Kf=class extends Ml{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Xs=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tf(t,this.TimeBufferType),this.values=Tf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tf(e.times,Array),values:Tf(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Kf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pu:t=this.InterpolantFactoryMethodDiscrete;break;case Pf:t=this.InterpolantFactoryMethodLinear;break;case Af:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pu;case this.InterpolantFactoryMethodLinear:return Pf;case this.InterpolantFactoryMethodSmooth:return Af}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&C2(r))for(let o=0,c=r.length;o!==c;++o){let h=r[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Af,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(r)c=!0;else{let v=o*n,x=v-n,y=v+n;for(let S=0;S!==n;++S){let A=t[v+S];if(A!==t[x+S]||A!==t[y+S]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let v=o*n,x=a*n;for(let y=0;y!==n;++y)t[x+y]=t[v+y]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,h=0;h!==n;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Xs.prototype.TimeBufferType=Float32Array;Xs.prototype.ValueBufferType=Float32Array;Xs.prototype.DefaultInterpolation=Pf;var Vo=class extends Xs{constructor(e,t,n){super(e,t,n)}};Vo.prototype.ValueTypeName="bool";Vo.prototype.ValueBufferType=Array;Vo.prototype.DefaultInterpolation=Pu;Vo.prototype.InterpolantFactoryMethodLinear=void 0;Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var $f=class extends Xs{};$f.prototype.ValueTypeName="color";var Jf=class extends Xs{};Jf.prototype.ValueTypeName="number";var Qf=class extends Ml{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),h=e*o;for(let u=h+o;h!==u;h+=4)Wi.slerpFlat(s,0,a,h-o,a,h,c);return s}},nh=class extends Xs{InterpolantFactoryMethodLinear(e){return new Qf(this.times,this.values,this.getValueSize(),e)}};nh.prototype.ValueTypeName="quaternion";nh.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Xs{constructor(e,t,n){super(e,t,n)}};Go.prototype.ValueTypeName="string";Go.prototype.ValueBufferType=Array;Go.prototype.DefaultInterpolation=Pu;Go.prototype.InterpolantFactoryMethodLinear=void 0;Go.prototype.InterpolantFactoryMethodSmooth=void 0;var jf=class extends Xs{};jf.prototype.ValueTypeName="vector";var K0={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ed=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,v){return h.push(u,v),this},this.removeHandler=function(u){let v=h.indexOf(u);return v!==-1&&h.splice(v,2),this},this.getHandler=function(u){for(let v=0,x=h.length;v<x;v+=2){let y=h[v],S=h[v+1];if(y.global&&(y.lastIndex=0),y.test(u))return S}return null}}},Lv=new ed,Dc=class{constructor(e){this.manager=e!==void 0?e:Lv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var td=class extends Dc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=K0.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Mc("img");function c(){u(),K0.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(v){u(),r&&r(v),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var ih=class extends Dc{constructor(e){super(e)}load(e,t,n,r){let s=new xr,a=new td(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Uc=class extends _r{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ln(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},rh=class extends Uc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_r.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ln(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},O0=new ui,k1=new X,O1=new X,nd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new ui,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rc,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new ei(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;k1.setFromMatrixPosition(e.matrixWorld),t.position.copy(k1),O1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(O1),t.updateMatrixWorld(),O0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(O0),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(O0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var H1=new ui,Au=new X,H0=new X,$0=class extends nd{constructor(){super(new Wr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new ei(2,1,1,1),new ei(0,1,1,1),new ei(3,1,1,1),new ei(1,1,1,1),new ei(3,0,1,1),new ei(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Au.setFromMatrixPosition(e.matrixWorld),n.position.copy(Au),H0.copy(n.position),H0.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(H0),n.updateMatrixWorld(),r.makeTranslation(-Au.x,-Au.y,-Au.z),H1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(H1)}},sh=class extends Uc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new $0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},bl=class extends Bu{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},J0=class extends nd{constructor(){super(new bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends Uc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_r.DEFAULT_UP),this.updateMatrix(),this.target=new _r,this.shadow=new J0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var id=class extends Wr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Sl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=V1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=V1();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function V1(){return performance.now()}var bm="\\[\\]\\.:\\/",P2=new RegExp("["+bm+"]","g"),Sm="[^"+bm+"]",I2="[^"+bm.replace("\\.","")+"]",L2=/((?:WC+[\/:])*)/.source.replace("WC",Sm),D2=/(WCOD+)?/.source.replace("WCOD",I2),U2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sm),F2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sm),N2=new RegExp("^"+L2+D2+U2+F2+"$"),B2=["material","materials","bones","map"],Q0=class{constructor(e,t,n){let r=n||zi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zi=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(P2,"")}static parseTrackName(e){let t=N2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);B2.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zi.Composite=Q0;zi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zi.prototype.GetterByBindingType=[zi.prototype._getValue_direct,zi.prototype._getValue_array,zi.prototype._getValue_arrayElement,zi.prototype._getValue_toArray];zi.prototype.SetterByBindingTypeAndVersioning=[[zi.prototype._setValue_direct,zi.prototype._setValue_direct_setNeedsUpdate,zi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zi.prototype._setValue_array,zi.prototype._setValue_array_setNeedsUpdate,zi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zi.prototype._setValue_arrayElement,zi.prototype._setValue_arrayElement_setNeedsUpdate,zi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zi.prototype._setValue_fromArray,zi.prototype._setValue_fromArray_setNeedsUpdate,zi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UE=new Float32Array(1);var G1=new ui,ah=class{constructor(e,t,n=0,r=1/0){this.ray=new xl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new bc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return G1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(G1),this}intersectObject(e,t=!0,n=[]){return j0(e,this,n,t),n.sort(W1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)j0(e[r],this,n,t);return n.sort(W1),n}};function W1(i,e){return i.distance-e.distance}function j0(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)j0(s[a],e,t,!0)}}function Em(i,e,t,n){let r=z2(n);switch(t){case cm:return i*e;case hm:return i*e;case fm:return i*e*2;case dm:return i*e/r.components*r.byteLength;case wd:return i*e/r.components*r.byteLength;case pm:return i*e*2/r.components*r.byteLength;case Td:return i*e*2/r.components*r.byteLength;case um:return i*e*3/r.components*r.byteLength;case ws:return i*e*4/r.components*r.byteLength;case Ad:return i*e*4/r.components*r.byteLength;case ch:case uh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hh:case fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cd:case Id:return Math.max(i,16)*Math.max(e,8)/4;case Rd:case Pd:return Math.max(i,8)*Math.max(e,8)/2;case Ld:case Dd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ud:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bd:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case kd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Od:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gd:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dh:case Kd:case $d:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mm:case Jd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qd:case jd:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function z2(i){switch(i){case wa:case am:return{byteLength:1,components:1};case Nc:case om:case Dr:return{byteLength:2,components:1};case Sd:case Ed:return{byteLength:2,components:4};case qo:case bd:case Zs:return{byteLength:4,components:1};case lm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function nx(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function W2(i){let e=new WeakMap;function t(o,c){let h=o.array,u=o.usage,v=h.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,h,u),o.onUploadCallback();let y;if(h instanceof Float32Array)y=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?y=i.HALF_FLOAT:y=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=i.SHORT;else if(h instanceof Uint32Array)y=i.UNSIGNED_INT;else if(h instanceof Int32Array)y=i.INT;else if(h instanceof Int8Array)y=i.BYTE;else if(h instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:v}}function n(o,c,h){let u=c.array,v=c.updateRanges;if(i.bindBuffer(h,o),v.length===0)i.bufferSubData(h,0,u);else{v.sort((y,S)=>y.start-S.start);let x=0;for(let y=1;y<v.length;y++){let S=v[x],A=v[y];A.start<=S.start+S.count+1?S.count=Math.max(S.count,A.start+A.count-S.start):(++x,v[x]=A)}v.length=x+1;for(let y=0,S=v.length;y<S;y++){let A=v[y];i.bufferSubData(h,A.start*u.BYTES_PER_ELEMENT,u,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:s,update:a}}var q2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X2=`#ifdef USE_ALPHAHASH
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
#endif`,Z2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J2=`#ifdef USE_AOMAP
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
#endif`,Q2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j2=`#ifdef USE_BATCHING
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
#endif`,ey=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ty=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ry=`#ifdef USE_IRIDESCENCE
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
#endif`,sy=`#ifdef USE_BUMPMAP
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
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,py=`#define PI 3.141592653589793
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
} // validated`,my=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gy=`vec3 transformedNormal = objectNormal;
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
#endif`,vy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_y=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,My="gl_FragColor = linearToOutputTexel( gl_FragColor );",by=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sy=`#ifdef USE_ENVMAP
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
#endif`,Ey=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ty=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Py=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ly=`#ifdef USE_GRADIENTMAP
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
}`,Dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ny=`uniform bool receiveShadow;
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
#endif`,By=`#ifdef USE_ENVMAP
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
#endif`,zy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Oy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vy=`PhysicalMaterial material;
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
#endif`,Gy=`struct PhysicalMaterial {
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
}`,Wy=`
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
#endif`,qy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ky=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$y=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eM=`#if defined( USE_POINTS_UV )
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
#endif`,tM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aM=`#ifdef USE_MORPHTARGETS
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
#endif`,oM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dM=`#ifdef USE_NORMALMAP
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
#endif`,pM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_M=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,SM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,EM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CM=`float getShadowMask() {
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
}`,PM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IM=`#ifdef USE_SKINNING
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
#endif`,LM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DM=`#ifdef USE_SKINNING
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
#endif`,UM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,NM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zM=`#ifdef USE_TRANSMISSION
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
#endif`,kM=`#ifdef USE_TRANSMISSION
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
#endif`,OM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qM=`uniform sampler2D t2D;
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
}`,XM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,YM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$M=`#include <common>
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
}`,JM=`#if DEPTH_PACKING == 3200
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
}`,QM=`#define DISTANCE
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
}`,jM=`#define DISTANCE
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
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nb=`uniform float scale;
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
}`,ib=`uniform vec3 diffuse;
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
}`,rb=`#include <common>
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
}`,sb=`uniform vec3 diffuse;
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
}`,ab=`#define LAMBERT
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
}`,ob=`#define LAMBERT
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
}`,lb=`#define MATCAP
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
}`,cb=`#define MATCAP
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
}`,ub=`#define NORMAL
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
}`,hb=`#define NORMAL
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
}`,fb=`#define PHONG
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
}`,db=`#define PHONG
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
}`,pb=`#define STANDARD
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
}`,mb=`#define STANDARD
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
}`,gb=`#define TOON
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
}`,vb=`#define TOON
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
}`,xb=`uniform float size;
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
}`,_b=`uniform vec3 diffuse;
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
}`,yb=`#include <common>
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
}`,Mb=`uniform vec3 color;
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
}`,bb=`uniform float rotation;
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
}`,Sb=`uniform vec3 diffuse;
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
}`,Jn={alphahash_fragment:q2,alphahash_pars_fragment:X2,alphamap_fragment:Z2,alphamap_pars_fragment:Y2,alphatest_fragment:K2,alphatest_pars_fragment:$2,aomap_fragment:J2,aomap_pars_fragment:Q2,batching_pars_vertex:j2,batching_vertex:ey,begin_vertex:ty,beginnormal_vertex:ny,bsdfs:iy,iridescence_fragment:ry,bumpmap_pars_fragment:sy,clipping_planes_fragment:ay,clipping_planes_pars_fragment:oy,clipping_planes_pars_vertex:ly,clipping_planes_vertex:cy,color_fragment:uy,color_pars_fragment:hy,color_pars_vertex:fy,color_vertex:dy,common:py,cube_uv_reflection_fragment:my,defaultnormal_vertex:gy,displacementmap_pars_vertex:vy,displacementmap_vertex:xy,emissivemap_fragment:_y,emissivemap_pars_fragment:yy,colorspace_fragment:My,colorspace_pars_fragment:by,envmap_fragment:Sy,envmap_common_pars_fragment:Ey,envmap_pars_fragment:wy,envmap_pars_vertex:Ty,envmap_physical_pars_fragment:By,envmap_vertex:Ay,fog_vertex:Ry,fog_pars_vertex:Cy,fog_fragment:Py,fog_pars_fragment:Iy,gradientmap_pars_fragment:Ly,lightmap_pars_fragment:Dy,lights_lambert_fragment:Uy,lights_lambert_pars_fragment:Fy,lights_pars_begin:Ny,lights_toon_fragment:zy,lights_toon_pars_fragment:ky,lights_phong_fragment:Oy,lights_phong_pars_fragment:Hy,lights_physical_fragment:Vy,lights_physical_pars_fragment:Gy,lights_fragment_begin:Wy,lights_fragment_maps:qy,lights_fragment_end:Xy,logdepthbuf_fragment:Zy,logdepthbuf_pars_fragment:Yy,logdepthbuf_pars_vertex:Ky,logdepthbuf_vertex:$y,map_fragment:Jy,map_pars_fragment:Qy,map_particle_fragment:jy,map_particle_pars_fragment:eM,metalnessmap_fragment:tM,metalnessmap_pars_fragment:nM,morphinstance_vertex:iM,morphcolor_vertex:rM,morphnormal_vertex:sM,morphtarget_pars_vertex:aM,morphtarget_vertex:oM,normal_fragment_begin:lM,normal_fragment_maps:cM,normal_pars_fragment:uM,normal_pars_vertex:hM,normal_vertex:fM,normalmap_pars_fragment:dM,clearcoat_normal_fragment_begin:pM,clearcoat_normal_fragment_maps:mM,clearcoat_pars_fragment:gM,iridescence_pars_fragment:vM,opaque_fragment:xM,packing:_M,premultiplied_alpha_fragment:yM,project_vertex:MM,dithering_fragment:bM,dithering_pars_fragment:SM,roughnessmap_fragment:EM,roughnessmap_pars_fragment:wM,shadowmap_pars_fragment:TM,shadowmap_pars_vertex:AM,shadowmap_vertex:RM,shadowmask_pars_fragment:CM,skinbase_vertex:PM,skinning_pars_vertex:IM,skinning_vertex:LM,skinnormal_vertex:DM,specularmap_fragment:UM,specularmap_pars_fragment:FM,tonemapping_fragment:NM,tonemapping_pars_fragment:BM,transmission_fragment:zM,transmission_pars_fragment:kM,uv_pars_fragment:OM,uv_pars_vertex:HM,uv_vertex:VM,worldpos_vertex:GM,background_vert:WM,background_frag:qM,backgroundCube_vert:XM,backgroundCube_frag:ZM,cube_vert:YM,cube_frag:KM,depth_vert:$M,depth_frag:JM,distanceRGBA_vert:QM,distanceRGBA_frag:jM,equirect_vert:eb,equirect_frag:tb,linedashed_vert:nb,linedashed_frag:ib,meshbasic_vert:rb,meshbasic_frag:sb,meshlambert_vert:ab,meshlambert_frag:ob,meshmatcap_vert:lb,meshmatcap_frag:cb,meshnormal_vert:ub,meshnormal_frag:hb,meshphong_vert:fb,meshphong_frag:db,meshphysical_vert:pb,meshphysical_frag:mb,meshtoon_vert:gb,meshtoon_frag:vb,points_vert:xb,points_frag:_b,shadow_vert:yb,shadow_frag:Mb,sprite_vert:bb,sprite_frag:Sb},Ft={common:{diffuse:{value:new ln(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qn},alphaMap:{value:null},alphaMapTransform:{value:new qn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qn}},envmap:{envMap:{value:null},envMapRotation:{value:new qn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qn},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ln(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ln(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qn},alphaTest:{value:0},uvTransform:{value:new qn}},sprite:{diffuse:{value:new ln(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qn},alphaMap:{value:null},alphaMapTransform:{value:new qn},alphaTest:{value:0}}},Ta={basic:{uniforms:ts([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Jn.meshbasic_vert,fragmentShader:Jn.meshbasic_frag},lambert:{uniforms:ts([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ln(0)}}]),vertexShader:Jn.meshlambert_vert,fragmentShader:Jn.meshlambert_frag},phong:{uniforms:ts([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ln(0)},specular:{value:new ln(1118481)},shininess:{value:30}}]),vertexShader:Jn.meshphong_vert,fragmentShader:Jn.meshphong_frag},standard:{uniforms:ts([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ln(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jn.meshphysical_vert,fragmentShader:Jn.meshphysical_frag},toon:{uniforms:ts([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ln(0)}}]),vertexShader:Jn.meshtoon_vert,fragmentShader:Jn.meshtoon_frag},matcap:{uniforms:ts([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Jn.meshmatcap_vert,fragmentShader:Jn.meshmatcap_frag},points:{uniforms:ts([Ft.points,Ft.fog]),vertexShader:Jn.points_vert,fragmentShader:Jn.points_frag},dashed:{uniforms:ts([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jn.linedashed_vert,fragmentShader:Jn.linedashed_frag},depth:{uniforms:ts([Ft.common,Ft.displacementmap]),vertexShader:Jn.depth_vert,fragmentShader:Jn.depth_frag},normal:{uniforms:ts([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Jn.meshnormal_vert,fragmentShader:Jn.meshnormal_frag},sprite:{uniforms:ts([Ft.sprite,Ft.fog]),vertexShader:Jn.sprite_vert,fragmentShader:Jn.sprite_frag},background:{uniforms:{uvTransform:{value:new qn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jn.background_vert,fragmentShader:Jn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qn}},vertexShader:Jn.backgroundCube_vert,fragmentShader:Jn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jn.cube_vert,fragmentShader:Jn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jn.equirect_vert,fragmentShader:Jn.equirect_frag},distanceRGBA:{uniforms:ts([Ft.common,Ft.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jn.distanceRGBA_vert,fragmentShader:Jn.distanceRGBA_frag},shadow:{uniforms:ts([Ft.lights,Ft.fog,{color:{value:new ln(0)},opacity:{value:1}}]),vertexShader:Jn.shadow_vert,fragmentShader:Jn.shadow_frag}};Ta.physical={uniforms:ts([Ta.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qn},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qn},sheen:{value:0},sheenColor:{value:new ln(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qn},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qn},attenuationDistance:{value:0},attenuationColor:{value:new ln(0)},specularColor:{value:new ln(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qn},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qn}}]),vertexShader:Jn.meshphysical_vert,fragmentShader:Jn.meshphysical_frag};var tp={r:0,b:0,g:0},Cl=new fs,Eb=new ui;function wb(i,e,t,n,r,s,a){let o=new ln(0),c=s===!0?0:1,h,u,v=null,x=0,y=null;function S(U){let L=U.isScene===!0?U.background:null;return L&&L.isTexture&&(L=(U.backgroundBlurriness>0?t:e).get(L)),L}function A(U){let L=!1,ee=S(U);ee===null?f(o,c):ee&&ee.isColor&&(f(ee,1),L=!0);let W=i.xr.getEnvironmentBlendMode();W==="additive"?n.buffers.color.setClear(0,0,0,1,a):W==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||L)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(U,L){let ee=S(L);ee&&(ee.isCubeTexture||ee.mapping===oh)?(u===void 0&&(u=new kn(new Sa(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Rl(Ta.backgroundCube.uniforms),vertexShader:Ta.backgroundCube.vertexShader,fragmentShader:Ta.backgroundCube.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(W,Q,ne){this.matrixWorld.copyPosition(ne.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Cl.copy(L.backgroundRotation),Cl.x*=-1,Cl.y*=-1,Cl.z*=-1,ee.isCubeTexture&&ee.isRenderTargetTexture===!1&&(Cl.y*=-1,Cl.z*=-1),u.material.uniforms.envMap.value=ee,u.material.uniforms.flipEnvMap.value=ee.isCubeTexture&&ee.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Eb.makeRotationFromEuler(Cl)),u.material.toneMapped=ci.getTransfer(ee.colorSpace)!==_i,(v!==ee||x!==ee.version||y!==i.toneMapping)&&(u.material.needsUpdate=!0,v=ee,x=ee.version,y=i.toneMapping),u.layers.enableAll(),U.unshift(u,u.geometry,u.material,0,0,null)):ee&&ee.isTexture&&(h===void 0&&(h=new kn(new ur(2,2),new Fn({name:"BackgroundMaterial",uniforms:Rl(Ta.background.uniforms),vertexShader:Ta.background.vertexShader,fragmentShader:Ta.background.fragmentShader,side:la,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=ee,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.toneMapped=ci.getTransfer(ee.colorSpace)!==_i,ee.matrixAutoUpdate===!0&&ee.updateMatrix(),h.material.uniforms.uvTransform.value.copy(ee.matrix),(v!==ee||x!==ee.version||y!==i.toneMapping)&&(h.material.needsUpdate=!0,v=ee,x=ee.version,y=i.toneMapping),h.layers.enableAll(),U.unshift(h,h.geometry,h.material,0,0,null))}function f(U,L){U.getRGB(tp,ym(i)),n.buffers.color.setClear(tp.r,tp.g,tp.b,L,a)}function z(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(U,L=1){o.set(U),c=L,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(U){c=U,f(o,c)},render:A,addToRenderList:_,dispose:z}}function Tb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=x(null),s=r,a=!1;function o(I,Z,Ae,me,be){let J=!1,Te=v(me,Ae,Z);s!==Te&&(s=Te,h(s.object)),J=y(I,me,Ae,be),J&&S(I,me,Ae,be),be!==null&&e.update(be,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,L(I,Z,Ae,me),be!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(be).buffer))}function c(){return i.createVertexArray()}function h(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function v(I,Z,Ae){let me=Ae.wireframe===!0,be=n[I.id];be===void 0&&(be={},n[I.id]=be);let J=be[Z.id];J===void 0&&(J={},be[Z.id]=J);let Te=J[me];return Te===void 0&&(Te=x(c()),J[me]=Te),Te}function x(I){let Z=[],Ae=[],me=[];for(let be=0;be<t;be++)Z[be]=0,Ae[be]=0,me[be]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:Ae,attributeDivisors:me,object:I,attributes:{},index:null}}function y(I,Z,Ae,me){let be=s.attributes,J=Z.attributes,Te=0,it=Ae.getAttributes();for(let Ee in it)if(it[Ee].location>=0){let Et=be[Ee],Ge=J[Ee];if(Ge===void 0&&(Ee==="instanceMatrix"&&I.instanceMatrix&&(Ge=I.instanceMatrix),Ee==="instanceColor"&&I.instanceColor&&(Ge=I.instanceColor)),Et===void 0||Et.attribute!==Ge||Ge&&Et.data!==Ge.data)return!0;Te++}return s.attributesNum!==Te||s.index!==me}function S(I,Z,Ae,me){let be={},J=Z.attributes,Te=0,it=Ae.getAttributes();for(let Ee in it)if(it[Ee].location>=0){let Et=J[Ee];Et===void 0&&(Ee==="instanceMatrix"&&I.instanceMatrix&&(Et=I.instanceMatrix),Ee==="instanceColor"&&I.instanceColor&&(Et=I.instanceColor));let Ge={};Ge.attribute=Et,Et&&Et.data&&(Ge.data=Et.data),be[Ee]=Ge,Te++}s.attributes=be,s.attributesNum=Te,s.index=me}function A(){let I=s.newAttributes;for(let Z=0,Ae=I.length;Z<Ae;Z++)I[Z]=0}function _(I){f(I,0)}function f(I,Z){let Ae=s.newAttributes,me=s.enabledAttributes,be=s.attributeDivisors;Ae[I]=1,me[I]===0&&(i.enableVertexAttribArray(I),me[I]=1),be[I]!==Z&&(i.vertexAttribDivisor(I,Z),be[I]=Z)}function z(){let I=s.newAttributes,Z=s.enabledAttributes;for(let Ae=0,me=Z.length;Ae<me;Ae++)Z[Ae]!==I[Ae]&&(i.disableVertexAttribArray(Ae),Z[Ae]=0)}function U(I,Z,Ae,me,be,J,Te){Te===!0?i.vertexAttribIPointer(I,Z,Ae,be,J):i.vertexAttribPointer(I,Z,Ae,me,be,J)}function L(I,Z,Ae,me){A();let be=me.attributes,J=Ae.getAttributes(),Te=Z.defaultAttributeValues;for(let it in J){let Ee=J[it];if(Ee.location>=0){let ht=be[it];if(ht===void 0&&(it==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),it==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),ht!==void 0){let Et=ht.normalized,Ge=ht.itemSize,Rn=e.get(ht);if(Rn===void 0)continue;let Sn=Rn.buffer,Ue=Rn.type,Ye=Rn.bytesPerElement,zt=Ue===i.INT||Ue===i.UNSIGNED_INT||ht.gpuType===bd;if(ht.isInterleavedBufferAttribute){let We=ht.data,en=We.stride,In=ht.offset;if(We.isInstancedInterleavedBuffer){for(let Pt=0;Pt<Ee.locationSize;Pt++)f(Ee.location+Pt,We.meshPerAttribute);I.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=We.meshPerAttribute*We.count)}else for(let Pt=0;Pt<Ee.locationSize;Pt++)_(Ee.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Sn);for(let Pt=0;Pt<Ee.locationSize;Pt++)U(Ee.location+Pt,Ge/Ee.locationSize,Ue,Et,en*Ye,(In+Ge/Ee.locationSize*Pt)*Ye,zt)}else{if(ht.isInstancedBufferAttribute){for(let We=0;We<Ee.locationSize;We++)f(Ee.location+We,ht.meshPerAttribute);I.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let We=0;We<Ee.locationSize;We++)_(Ee.location+We);i.bindBuffer(i.ARRAY_BUFFER,Sn);for(let We=0;We<Ee.locationSize;We++)U(Ee.location+We,Ge/Ee.locationSize,Ue,Et,Ge*Ye,Ge/Ee.locationSize*We*Ye,zt)}}else if(Te!==void 0){let Et=Te[it];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(Ee.location,Et);break;case 3:i.vertexAttrib3fv(Ee.location,Et);break;case 4:i.vertexAttrib4fv(Ee.location,Et);break;default:i.vertexAttrib1fv(Ee.location,Et)}}}}z()}function ee(){ne();for(let I in n){let Z=n[I];for(let Ae in Z){let me=Z[Ae];for(let be in me)u(me[be].object),delete me[be];delete Z[Ae]}delete n[I]}}function W(I){if(n[I.id]===void 0)return;let Z=n[I.id];for(let Ae in Z){let me=Z[Ae];for(let be in me)u(me[be].object),delete me[be];delete Z[Ae]}delete n[I.id]}function Q(I){for(let Z in n){let Ae=n[Z];if(Ae[I.id]===void 0)continue;let me=Ae[I.id];for(let be in me)u(me[be].object),delete me[be];delete Ae[I.id]}}function ne(){B(),a=!0,s!==r&&(s=r,h(s.object))}function B(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:ne,resetDefaultState:B,dispose:ee,releaseStatesOfGeometry:W,releaseStatesOfProgram:Q,initAttributes:A,enableAttribute:_,disableUnusedAttributes:z}}function Ab(i,e,t){let n;function r(h){n=h}function s(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function a(h,u,v){v!==0&&(i.drawArraysInstanced(n,h,u,v),t.update(u,n,v))}function o(h,u,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,v);let y=0;for(let S=0;S<v;S++)y+=u[S];t.update(y,n,1)}function c(h,u,v,x){if(v===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<h.length;S++)a(h[S],u[S],x[S]);else{y.multiDrawArraysInstancedWEBGL(n,h,0,u,0,x,0,v);let S=0;for(let A=0;A<v;A++)S+=u[A]*x[A];t.update(S,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Rb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(Q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(Q){return!(Q!==ws&&n.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(Q){let ne=Q===Dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(Q!==wa&&n.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&Q!==Zs&&!ne)}function c(Q){if(Q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";Q="mediump"}return Q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let v=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),z=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),L=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),ee=S>0,W=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:y,maxVertexTextures:S,maxTextureSize:A,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:z,maxVaryings:U,maxFragmentUniforms:L,vertexTextures:ee,maxSamples:W}}function Cb(i){let e=this,t=null,n=0,r=!1,s=!1,a=new qs,o=new qn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){let y=v.length!==0||x||n!==0||r;return r=x,n=v.length,y},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(v,x){t=u(v,x,0)},this.setState=function(v,x,y){let S=v.clippingPlanes,A=v.clipIntersection,_=v.clipShadows,f=i.get(v);if(!r||S===null||S.length===0||s&&!_)s?u(null):h();else{let z=s?0:n,U=z*4,L=f.clippingState||null;c.value=L,L=u(S,x,U,y);for(let ee=0;ee!==U;++ee)L[ee]=t[ee];f.clippingState=L,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=z}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(v,x,y,S){let A=v!==null?v.length:0,_=null;if(A!==0){if(_=c.value,S!==!0||_===null){let f=y+A*4,z=x.matrixWorldInverse;o.getNormalMatrix(z),(_===null||_.length<f)&&(_=new Float32Array(f));for(let U=0,L=y;U!==A;++U,L+=4)a.copy(v[U]).applyMatrix4(z,o),a.normal.toArray(_,L),_[L+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,_}}function Pb(i){let e=new WeakMap;function t(a,o){return o===_d?a.mapping=El:o===yd&&(a.mapping=wl),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===_d||o===yd)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new Ec(c.height);return h.fromEquirectangularTexture(i,a),e.set(a,h),a.addEventListener("dispose",r),t(h.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var zc=4,Dv=[.125,.215,.35,.446,.526,.582],Ll=20,wm=new bl,Uv=new ln,Tm=null,Am=0,Rm=0,Cm=!1,Il=(1+Math.sqrt(5))/2,Bc=1/Il,Fv=[new X(-Il,Bc,0),new X(Il,Bc,0),new X(-Bc,0,Il),new X(Bc,0,Il),new X(0,Il,-Bc),new X(0,Il,Bc),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Oc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Tm=this._renderer.getRenderTarget(),Am=this._renderer.getActiveCubeFace(),Rm=this._renderer.getActiveMipmapLevel(),Cm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tm,Am,Rm),this._renderer.xr.enabled=Cm,e.scissorTest=!1,np(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===El||e.mapping===wl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tm=this._renderer.getRenderTarget(),Am=this._renderer.getActiveCubeFace(),Rm=this._renderer.getActiveMipmapLevel(),Cm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lr,minFilter:Lr,generateMipmaps:!1,type:Dr,format:ws,colorSpace:vl,depthBuffer:!1},r=Nv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nv(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ib(s)),this._blurMaterial=Lb(s,e,t)}return r}_compileMaterial(e){let t=new kn(this._lodPlanes[0],e);this._renderer.compile(t,wm)}_sceneToCubeUV(e,t,n,r){let o=new Wr(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,v=u.autoClear,x=u.toneMapping;u.getClearColor(Uv),u.toneMapping=fa,u.autoClear=!1;let y=new Ss({name:"PMREM.Background",side:rr,depthWrite:!1,depthTest:!1}),S=new kn(new Sa,y),A=!1,_=e.background;_?_.isColor&&(y.color.copy(_),e.background=null,A=!0):(y.color.copy(Uv),A=!0);for(let f=0;f<6;f++){let z=f%3;z===0?(o.up.set(0,c[f],0),o.lookAt(h[f],0,0)):z===1?(o.up.set(0,0,c[f]),o.lookAt(0,h[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,h[f]));let U=this._cubeSize;np(r,z*U,f>2?U:0,U,U),u.setRenderTarget(r),A&&u.render(S,o),u.render(e,o)}S.geometry.dispose(),S.material.dispose(),u.toneMapping=x,u.autoClear=v,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===El||e.mapping===wl;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bv());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new kn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;np(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,wm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Fv[(r-s-1)%Fv.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,v=new kn(this._lodPlanes[r],h),x=h.uniforms,y=this._sizeLods[n]-1,S=isFinite(s)?Math.PI/(2*y):2*Math.PI/(2*Ll-1),A=s/S,_=isFinite(s)?1+Math.floor(u*A):Ll;_>Ll&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Ll}`);let f=[],z=0;for(let Q=0;Q<Ll;++Q){let ne=Q/A,B=Math.exp(-ne*ne/2);f.push(B),Q===0?z+=B:Q<_&&(z+=2*B)}for(let Q=0;Q<f.length;Q++)f[Q]=f[Q]/z;x.envMap.value=e.texture,x.samples.value=_,x.weights.value=f,x.latitudinal.value=a==="latitudinal",o&&(x.poleAxis.value=o);let{_lodMax:U}=this;x.dTheta.value=S,x.mipInt.value=U-n;let L=this._sizeLods[r],ee=3*L*(r>U-zc?r-U+zc:0),W=4*(this._cubeSize-L);np(t,ee,W,3*L,2*L),c.setRenderTarget(t),c.render(v,wm)}};function Ib(i){let e=[],t=[],n=[],r=i,s=i-zc+1+Dv.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-zc?c=Dv[a-i+zc-1]:a===0&&(c=0),n.push(c);let h=1/(o-2),u=-h,v=1+h,x=[u,u,v,u,v,v,u,u,v,v,u,v],y=6,S=6,A=3,_=2,f=1,z=new Float32Array(A*S*y),U=new Float32Array(_*S*y),L=new Float32Array(f*S*y);for(let W=0;W<y;W++){let Q=W%3*2/3-1,ne=W>2?0:-1,B=[Q,ne,0,Q+2/3,ne,0,Q+2/3,ne+1,0,Q,ne,0,Q+2/3,ne+1,0,Q,ne+1,0];z.set(B,A*S*W),U.set(x,_*S*W);let I=[W,W,W,W,W,W];L.set(I,f*S*W)}let ee=new ti;ee.setAttribute("position",new jt(z,A)),ee.setAttribute("uv",new jt(U,_)),ee.setAttribute("faceIndex",new jt(L,f)),e.push(ee),r>zc&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nv(i,e,t){let n=new ir(i,e,t);return n.texture.mapping=oh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function np(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Lb(i,e,t){let n=new Float32Array(Ll),r=new X(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Ll,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:km(),fragmentShader:`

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
		`,blending:ha,depthTest:!1,depthWrite:!1})}function Bv(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:km(),fragmentShader:`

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
		`,blending:ha,depthTest:!1,depthWrite:!1})}function zv(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:km(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ha,depthTest:!1,depthWrite:!1})}function km(){return`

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
	`}function Db(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,h=c===_d||c===yd,u=c===El||c===wl;if(h||u){let v=e.get(o),x=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==x)return t===null&&(t=new Oc(i)),v=h?t.fromEquirectangular(o,v):t.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),v.texture;if(v!==void 0)return v.texture;{let y=o.image;return h&&y&&y.height>0||u&&y&&r(y)?(t===null&&(t=new Oc(i)),v=h?t.fromEquirectangular(o):t.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),o.addEventListener("dispose",s),v.texture):null}}}return o}function r(o){let c=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&c++;return c===h}function s(o){let c=o.target;c.removeEventListener("dispose",s);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Ub(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Al("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Fb(i,e,t,n){let r={},s=new WeakMap;function a(v){let x=v.target;x.index!==null&&e.remove(x.index);for(let S in x.attributes)e.remove(x.attributes[S]);x.removeEventListener("dispose",a),delete r[x.id];let y=s.get(x);y&&(e.remove(y),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function o(v,x){return r[x.id]===!0||(x.addEventListener("dispose",a),r[x.id]=!0,t.memory.geometries++),x}function c(v){let x=v.attributes;for(let y in x)e.update(x[y],i.ARRAY_BUFFER)}function h(v){let x=[],y=v.index,S=v.attributes.position,A=0;if(y!==null){let z=y.array;A=y.version;for(let U=0,L=z.length;U<L;U+=3){let ee=z[U+0],W=z[U+1],Q=z[U+2];x.push(ee,W,W,Q,Q,ee)}}else if(S!==void 0){let z=S.array;A=S.version;for(let U=0,L=z.length/3-1;U<L;U+=3){let ee=U+0,W=U+1,Q=U+2;x.push(ee,W,W,Q,Q,ee)}}else return;let _=new(_m(x)?Nu:Fu)(x,1);_.version=A;let f=s.get(v);f&&e.remove(f),s.set(v,_)}function u(v){let x=s.get(v);if(x){let y=v.index;y!==null&&x.version<y.version&&h(v)}else h(v);return s.get(v)}return{get:o,update:c,getWireframeAttribute:u}}function Nb(i,e,t){let n;function r(x){n=x}let s,a;function o(x){s=x.type,a=x.bytesPerElement}function c(x,y){i.drawElements(n,y,s,x*a),t.update(y,n,1)}function h(x,y,S){S!==0&&(i.drawElementsInstanced(n,y,s,x*a,S),t.update(y,n,S))}function u(x,y,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,y,0,s,x,0,S);let _=0;for(let f=0;f<S;f++)_+=y[f];t.update(_,n,1)}function v(x,y,S,A){if(S===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let f=0;f<x.length;f++)h(x[f]/a,y[f],A[f]);else{_.multiDrawElementsInstancedWEBGL(n,y,0,s,x,0,A,0,S);let f=0;for(let z=0;z<S;z++)f+=y[z]*A[z];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=v}function Bb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function zb(i,e,t){let n=new WeakMap,r=new ei;function s(a,o,c){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=u!==void 0?u.length:0,x=n.get(o);if(x===void 0||x.count!==v){let B=function(){Q.dispose(),n.delete(o),o.removeEventListener("dispose",B)};x!==void 0&&x.texture.dispose();let y=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],z=o.morphAttributes.color||[],U=0;y===!0&&(U=1),S===!0&&(U=2),A===!0&&(U=3);let L=o.attributes.position.count*U,ee=1;L>e.maxTextureSize&&(ee=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let W=new Float32Array(L*ee*4*v),Q=new Uu(W,L,ee,v);Q.type=Zs,Q.needsUpdate=!0;let ne=U*4;for(let I=0;I<v;I++){let Z=_[I],Ae=f[I],me=z[I],be=L*ee*4*I;for(let J=0;J<Z.count;J++){let Te=J*ne;y===!0&&(r.fromBufferAttribute(Z,J),W[be+Te+0]=r.x,W[be+Te+1]=r.y,W[be+Te+2]=r.z,W[be+Te+3]=0),S===!0&&(r.fromBufferAttribute(Ae,J),W[be+Te+4]=r.x,W[be+Te+5]=r.y,W[be+Te+6]=r.z,W[be+Te+7]=0),A===!0&&(r.fromBufferAttribute(me,J),W[be+Te+8]=r.x,W[be+Te+9]=r.y,W[be+Te+10]=r.z,W[be+Te+11]=me.itemSize===4?r.w:1)}}x={count:v,texture:Q,size:new Ze(L,ee)},n.set(o,x),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let y=0;for(let A=0;A<h.length;A++)y+=h[A];let S=o.morphTargetsRelative?1:1-y;c.getUniforms().setValue(i,"morphTargetBaseInfluence",S),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:s}}function kb(i,e,t,n){let r=new WeakMap;function s(c){let h=n.render.frame,u=c.geometry,v=e.get(c,u);if(r.get(v)!==h&&(e.update(v),r.set(v,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return v}function a(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}var ix=new xr,kv=new Vu(1,1),rx=new Uu,sx=new Ff,ax=new zu,Ov=[],Hv=[],Vv=new Float32Array(16),Gv=new Float32Array(9),Wv=new Float32Array(4);function Hc(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Ov[r];if(s===void 0&&(s=new Float32Array(r),Ov[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function yr(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mr(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sp(i,e){let t=Hv[e];t===void 0&&(t=new Int32Array(e),Hv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ob(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yr(t,e))return;i.uniform2fv(this.addr,e),Mr(t,e)}}function Vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yr(t,e))return;i.uniform3fv(this.addr,e),Mr(t,e)}}function Gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yr(t,e))return;i.uniform4fv(this.addr,e),Mr(t,e)}}function Wb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yr(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mr(t,e)}else{if(yr(t,n))return;Wv.set(n),i.uniformMatrix2fv(this.addr,!1,Wv),Mr(t,n)}}function qb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yr(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mr(t,e)}else{if(yr(t,n))return;Gv.set(n),i.uniformMatrix3fv(this.addr,!1,Gv),Mr(t,n)}}function Xb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yr(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mr(t,e)}else{if(yr(t,n))return;Vv.set(n),i.uniformMatrix4fv(this.addr,!1,Vv),Mr(t,n)}}function Zb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yr(t,e))return;i.uniform2iv(this.addr,e),Mr(t,e)}}function Kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yr(t,e))return;i.uniform3iv(this.addr,e),Mr(t,e)}}function $b(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yr(t,e))return;i.uniform4iv(this.addr,e),Mr(t,e)}}function Jb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yr(t,e))return;i.uniform2uiv(this.addr,e),Mr(t,e)}}function jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yr(t,e))return;i.uniform3uiv(this.addr,e),Mr(t,e)}}function eS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yr(t,e))return;i.uniform4uiv(this.addr,e),Mr(t,e)}}function tS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(kv.compareFunction=vm,s=kv):s=ix,t.setTexture2D(e||s,r)}function nS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||sx,r)}function iS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ax,r)}function rS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||rx,r)}function sS(i){switch(i){case 5126:return Ob;case 35664:return Hb;case 35665:return Vb;case 35666:return Gb;case 35674:return Wb;case 35675:return qb;case 35676:return Xb;case 5124:case 35670:return Zb;case 35667:case 35671:return Yb;case 35668:case 35672:return Kb;case 35669:case 35673:return $b;case 5125:return Jb;case 36294:return Qb;case 36295:return jb;case 36296:return eS;case 35678:case 36198:case 36298:case 36306:case 35682:return tS;case 35679:case 36299:case 36307:return nS;case 35680:case 36300:case 36308:case 36293:return iS;case 36289:case 36303:case 36311:case 36292:return rS}}function aS(i,e){i.uniform1fv(this.addr,e)}function oS(i,e){let t=Hc(e,this.size,2);i.uniform2fv(this.addr,t)}function lS(i,e){let t=Hc(e,this.size,3);i.uniform3fv(this.addr,t)}function cS(i,e){let t=Hc(e,this.size,4);i.uniform4fv(this.addr,t)}function uS(i,e){let t=Hc(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hS(i,e){let t=Hc(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fS(i,e){let t=Hc(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dS(i,e){i.uniform1iv(this.addr,e)}function pS(i,e){i.uniform2iv(this.addr,e)}function mS(i,e){i.uniform3iv(this.addr,e)}function gS(i,e){i.uniform4iv(this.addr,e)}function vS(i,e){i.uniform1uiv(this.addr,e)}function xS(i,e){i.uniform2uiv(this.addr,e)}function _S(i,e){i.uniform3uiv(this.addr,e)}function yS(i,e){i.uniform4uiv(this.addr,e)}function MS(i,e,t){let n=this.cache,r=e.length,s=sp(t,r);yr(n,s)||(i.uniform1iv(this.addr,s),Mr(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ix,s[a])}function bS(i,e,t){let n=this.cache,r=e.length,s=sp(t,r);yr(n,s)||(i.uniform1iv(this.addr,s),Mr(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||sx,s[a])}function SS(i,e,t){let n=this.cache,r=e.length,s=sp(t,r);yr(n,s)||(i.uniform1iv(this.addr,s),Mr(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ax,s[a])}function ES(i,e,t){let n=this.cache,r=e.length,s=sp(t,r);yr(n,s)||(i.uniform1iv(this.addr,s),Mr(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||rx,s[a])}function wS(i){switch(i){case 5126:return aS;case 35664:return oS;case 35665:return lS;case 35666:return cS;case 35674:return uS;case 35675:return hS;case 35676:return fS;case 5124:case 35670:return dS;case 35667:case 35671:return pS;case 35668:case 35672:return mS;case 35669:case 35673:return gS;case 5125:return vS;case 36294:return xS;case 36295:return _S;case 36296:return yS;case 35678:case 36198:case 36298:case 36306:case 35682:return MS;case 35679:case 36299:case 36307:return bS;case 35680:case 36300:case 36308:case 36293:return SS;case 36289:case 36303:case 36311:case 36292:return ES}}var Im=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sS(t.type)}},Lm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wS(t.type)}},Dm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Pm=/(\w+)(\])?(\[|\.)?/g;function qv(i,e){i.seq.push(e),i.map[e.id]=e}function TS(i,e,t){let n=i.name,r=n.length;for(Pm.lastIndex=0;;){let s=Pm.exec(n),a=Pm.lastIndex,o=s[1],c=s[2]==="]",h=s[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===r){qv(t,h===void 0?new Im(o,i,e):new Lm(o,i,e));break}else{let v=t.map[o];v===void 0&&(v=new Dm(o),qv(t,v)),t=v}}}var kc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);TS(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Xv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var AS=37297,RS=0;function CS(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zv=new qn;function PS(i){ci._getMatrix(Zv,ci.workingColorSpace,i);let e=`mat3( ${Zv.elements.map(t=>t.toFixed(4))} )`;switch(ci.getTransfer(i)){case Iu:return[e,"LinearTransferOETF"];case _i:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+CS(i.getShaderSource(e),a)}else return r}function IS(i,e){let t=PS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function LS(i,e){let t;switch(e){case pd:t="Linear";break;case md:t="Reinhard";break;case gd:t="Cineon";break;case vd:t="ACESFilmic";break;case xd:t="AgX";break;case Fc:t="Neutral";break;case hv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ip=new X;function DS(){ci.getLuminanceCoefficients(ip);let i=ip.x.toFixed(4),e=ip.y.toFixed(4),t=ip.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function US(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ph).join(`
`)}function FS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function NS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ph(i){return i!==""}function Kv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $v(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var BS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Um(i){return i.replace(BS,kS)}var zS=new Map;function kS(i,e){let t=Jn[e];if(t===void 0){let n=zS.get(e);if(n!==void 0)t=Jn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Um(t)}var OS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jv(i){return i.replace(OS,HS)}function HS(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function VS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===rd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ea&&(e="SHADOWMAP_TYPE_VSM"),e}function GS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case El:case wl:e="ENVMAP_TYPE_CUBE";break;case oh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function WS(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===wl&&(e="ENVMAP_MODE_REFRACTION"),e}function qS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rm:e="ENVMAP_BLENDING_MULTIPLY";break;case cv:e="ENVMAP_BLENDING_MIX";break;case uv:e="ENVMAP_BLENDING_ADD";break}return e}function XS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ZS(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=VS(t),h=GS(t),u=WS(t),v=qS(t),x=XS(t),y=US(t),S=FS(s),A=r.createProgram(),_,f,z=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(ph).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(ph).join(`
`),f.length>0&&(f+=`
`)):(_=[Qv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ph).join(`
`),f=[Qv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fa?"#define TONE_MAPPING":"",t.toneMapping!==fa?Jn.tonemapping_pars_fragment:"",t.toneMapping!==fa?LS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Jn.colorspace_pars_fragment,IS("linearToOutputTexel",t.outputColorSpace),DS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ph).join(`
`)),a=Um(a),a=Kv(a,t),a=$v(a,t),o=Um(o),o=Kv(o,t),o=$v(o,t),a=Jv(a),o=Jv(o),t.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,_=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===xm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let U=z+_+a,L=z+f+o,ee=Xv(r,r.VERTEX_SHADER,U),W=Xv(r,r.FRAGMENT_SHADER,L);r.attachShader(A,ee),r.attachShader(A,W),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function Q(Z){if(i.debug.checkShaderErrors){let Ae=r.getProgramInfoLog(A).trim(),me=r.getShaderInfoLog(ee).trim(),be=r.getShaderInfoLog(W).trim(),J=!0,Te=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,A,ee,W);else{let it=Yv(r,ee,"vertex"),Ee=Yv(r,W,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+Z.name+`
Material Type: `+Z.type+`

Program Info Log: `+Ae+`
`+it+`
`+Ee)}else Ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ae):(me===""||be==="")&&(Te=!1);Te&&(Z.diagnostics={runnable:J,programLog:Ae,vertexShader:{log:me,prefix:_},fragmentShader:{log:be,prefix:f}})}r.deleteShader(ee),r.deleteShader(W),ne=new kc(r,A),B=NS(r,A)}let ne;this.getUniforms=function(){return ne===void 0&&Q(this),ne};let B;this.getAttributes=function(){return B===void 0&&Q(this),B};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(A,AS)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=RS++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=ee,this.fragmentShader=W,this}var YS=0,Fm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nm(e),t.set(e,n)),n}},Nm=class{constructor(e){this.id=YS++,this.code=e,this.usedTimes=0}};function KS(i,e,t,n,r,s,a){let o=new bc,c=new Fm,h=new Set,u=[],v=r.logarithmicDepthBuffer,x=r.vertexTextures,y=r.precision,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(B){return h.add(B),B===0?"uv":`uv${B}`}function _(B,I,Z,Ae,me){let be=Ae.fog,J=me.geometry,Te=B.isMeshStandardMaterial?Ae.environment:null,it=(B.isMeshStandardMaterial?t:e).get(B.envMap||Te),Ee=it&&it.mapping===oh?it.image.height:null,ht=S[B.type];B.precision!==null&&(y=r.getMaxPrecision(B.precision),y!==B.precision&&console.warn("THREE.WebGLProgram.getParameters:",B.precision,"not supported, using",y,"instead."));let Et=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ge=Et!==void 0?Et.length:0,Rn=0;J.morphAttributes.position!==void 0&&(Rn=1),J.morphAttributes.normal!==void 0&&(Rn=2),J.morphAttributes.color!==void 0&&(Rn=3);let Sn,Ue,Ye,zt;if(ht){let rn=Ta[ht];Sn=rn.vertexShader,Ue=rn.fragmentShader}else Sn=B.vertexShader,Ue=B.fragmentShader,c.update(B),Ye=c.getVertexShaderID(B),zt=c.getFragmentShaderID(B);let We=i.getRenderTarget(),en=i.state.buffers.depth.getReversed(),In=me.isInstancedMesh===!0,Pt=me.isBatchedMesh===!0,cn=!!B.map,Pe=!!B.matcap,ot=!!it,H=!!B.aoMap,Nt=!!B.lightMap,lt=!!B.bumpMap,Dt=!!B.normalMap,mt=!!B.displacementMap,wn=!!B.emissiveMap,Bt=!!B.metalnessMap,k=!!B.roughnessMap,R=B.anisotropy>0,he=B.clearcoat>0,we=B.dispersion>0,$e=B.iridescence>0,Ce=B.sheen>0,$t=B.transmission>0,gt=R&&!!B.anisotropyMap,Ht=he&&!!B.clearcoatMap,Xn=he&&!!B.clearcoatNormalMap,et=he&&!!B.clearcoatRoughnessMap,ce=$e&&!!B.iridescenceMap,_n=$e&&!!B.iridescenceThicknessMap,Tn=Ce&&!!B.sheenColorMap,He=Ce&&!!B.sheenRoughnessMap,qt=!!B.specularMap,un=!!B.specularColorMap,An=!!B.specularIntensityMap,le=$t&&!!B.transmissionMap,At=$t&&!!B.thicknessMap,Ie=!!B.gradientMap,qe=!!B.alphaMap,xt=B.alphaTest>0,It=!!B.alphaHash,Un=!!B.extensions,Zn=fa;B.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(Zn=i.toneMapping);let hi={shaderID:ht,shaderType:B.type,shaderName:B.name,vertexShader:Sn,fragmentShader:Ue,defines:B.defines,customVertexShaderID:Ye,customFragmentShaderID:zt,isRawShaderMaterial:B.isRawShaderMaterial===!0,glslVersion:B.glslVersion,precision:y,batching:Pt,batchingColor:Pt&&me._colorsTexture!==null,instancing:In,instancingColor:In&&me.instanceColor!==null,instancingMorph:In&&me.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:We===null?i.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:vl,alphaToCoverage:!!B.alphaToCoverage,map:cn,matcap:Pe,envMap:ot,envMapMode:ot&&it.mapping,envMapCubeUVHeight:Ee,aoMap:H,lightMap:Nt,bumpMap:lt,normalMap:Dt,displacementMap:x&&mt,emissiveMap:wn,normalMapObjectSpace:Dt&&B.normalMapType===mv,normalMapTangentSpace:Dt&&B.normalMapType===gm,metalnessMap:Bt,roughnessMap:k,anisotropy:R,anisotropyMap:gt,clearcoat:he,clearcoatMap:Ht,clearcoatNormalMap:Xn,clearcoatRoughnessMap:et,dispersion:we,iridescence:$e,iridescenceMap:ce,iridescenceThicknessMap:_n,sheen:Ce,sheenColorMap:Tn,sheenRoughnessMap:He,specularMap:qt,specularColorMap:un,specularIntensityMap:An,transmission:$t,transmissionMap:le,thicknessMap:At,gradientMap:Ie,opaque:B.transparent===!1&&B.blending===pl&&B.alphaToCoverage===!1,alphaMap:qe,alphaTest:xt,alphaHash:It,combine:B.combine,mapUv:cn&&A(B.map.channel),aoMapUv:H&&A(B.aoMap.channel),lightMapUv:Nt&&A(B.lightMap.channel),bumpMapUv:lt&&A(B.bumpMap.channel),normalMapUv:Dt&&A(B.normalMap.channel),displacementMapUv:mt&&A(B.displacementMap.channel),emissiveMapUv:wn&&A(B.emissiveMap.channel),metalnessMapUv:Bt&&A(B.metalnessMap.channel),roughnessMapUv:k&&A(B.roughnessMap.channel),anisotropyMapUv:gt&&A(B.anisotropyMap.channel),clearcoatMapUv:Ht&&A(B.clearcoatMap.channel),clearcoatNormalMapUv:Xn&&A(B.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&A(B.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&A(B.iridescenceMap.channel),iridescenceThicknessMapUv:_n&&A(B.iridescenceThicknessMap.channel),sheenColorMapUv:Tn&&A(B.sheenColorMap.channel),sheenRoughnessMapUv:He&&A(B.sheenRoughnessMap.channel),specularMapUv:qt&&A(B.specularMap.channel),specularColorMapUv:un&&A(B.specularColorMap.channel),specularIntensityMapUv:An&&A(B.specularIntensityMap.channel),transmissionMapUv:le&&A(B.transmissionMap.channel),thicknessMapUv:At&&A(B.thicknessMap.channel),alphaMapUv:qe&&A(B.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Dt||R),vertexColors:B.vertexColors,vertexAlphas:B.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:me.isPoints===!0&&!!J.attributes.uv&&(cn||qe),fog:!!be,useFog:B.fog===!0,fogExp2:!!be&&be.isFogExp2,flatShading:B.flatShading===!0,sizeAttenuation:B.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:en,skinning:me.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Ge,morphTextureStride:Rn,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:B.dithering,shadowMapEnabled:i.shadowMap.enabled&&Z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zn,decodeVideoTexture:cn&&B.map.isVideoTexture===!0&&ci.getTransfer(B.map.colorSpace)===_i,decodeVideoTextureEmissive:wn&&B.emissiveMap.isVideoTexture===!0&&ci.getTransfer(B.emissiveMap.colorSpace)===_i,premultipliedAlpha:B.premultipliedAlpha,doubleSided:B.side===ji,flipSided:B.side===rr,useDepthPacking:B.depthPacking>=0,depthPacking:B.depthPacking||0,index0AttributeName:B.index0AttributeName,extensionClipCullDistance:Un&&B.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Un&&B.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:B.customProgramCacheKey()};return hi.vertexUv1s=h.has(1),hi.vertexUv2s=h.has(2),hi.vertexUv3s=h.has(3),h.clear(),hi}function f(B){let I=[];if(B.shaderID?I.push(B.shaderID):(I.push(B.customVertexShaderID),I.push(B.customFragmentShaderID)),B.defines!==void 0)for(let Z in B.defines)I.push(Z),I.push(B.defines[Z]);return B.isRawShaderMaterial===!1&&(z(I,B),U(I,B),I.push(i.outputColorSpace)),I.push(B.customProgramCacheKey),I.join()}function z(B,I){B.push(I.precision),B.push(I.outputColorSpace),B.push(I.envMapMode),B.push(I.envMapCubeUVHeight),B.push(I.mapUv),B.push(I.alphaMapUv),B.push(I.lightMapUv),B.push(I.aoMapUv),B.push(I.bumpMapUv),B.push(I.normalMapUv),B.push(I.displacementMapUv),B.push(I.emissiveMapUv),B.push(I.metalnessMapUv),B.push(I.roughnessMapUv),B.push(I.anisotropyMapUv),B.push(I.clearcoatMapUv),B.push(I.clearcoatNormalMapUv),B.push(I.clearcoatRoughnessMapUv),B.push(I.iridescenceMapUv),B.push(I.iridescenceThicknessMapUv),B.push(I.sheenColorMapUv),B.push(I.sheenRoughnessMapUv),B.push(I.specularMapUv),B.push(I.specularColorMapUv),B.push(I.specularIntensityMapUv),B.push(I.transmissionMapUv),B.push(I.thicknessMapUv),B.push(I.combine),B.push(I.fogExp2),B.push(I.sizeAttenuation),B.push(I.morphTargetsCount),B.push(I.morphAttributeCount),B.push(I.numDirLights),B.push(I.numPointLights),B.push(I.numSpotLights),B.push(I.numSpotLightMaps),B.push(I.numHemiLights),B.push(I.numRectAreaLights),B.push(I.numDirLightShadows),B.push(I.numPointLightShadows),B.push(I.numSpotLightShadows),B.push(I.numSpotLightShadowsWithMaps),B.push(I.numLightProbes),B.push(I.shadowMapType),B.push(I.toneMapping),B.push(I.numClippingPlanes),B.push(I.numClipIntersection),B.push(I.depthPacking)}function U(B,I){o.disableAll(),I.supportsVertexTextures&&o.enable(0),I.instancing&&o.enable(1),I.instancingColor&&o.enable(2),I.instancingMorph&&o.enable(3),I.matcap&&o.enable(4),I.envMap&&o.enable(5),I.normalMapObjectSpace&&o.enable(6),I.normalMapTangentSpace&&o.enable(7),I.clearcoat&&o.enable(8),I.iridescence&&o.enable(9),I.alphaTest&&o.enable(10),I.vertexColors&&o.enable(11),I.vertexAlphas&&o.enable(12),I.vertexUv1s&&o.enable(13),I.vertexUv2s&&o.enable(14),I.vertexUv3s&&o.enable(15),I.vertexTangents&&o.enable(16),I.anisotropy&&o.enable(17),I.alphaHash&&o.enable(18),I.batching&&o.enable(19),I.dispersion&&o.enable(20),I.batchingColor&&o.enable(21),B.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reverseDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),B.push(o.mask)}function L(B){let I=S[B.type],Z;if(I){let Ae=Ta[I];Z=ro.clone(Ae.uniforms)}else Z=B.uniforms;return Z}function ee(B,I){let Z;for(let Ae=0,me=u.length;Ae<me;Ae++){let be=u[Ae];if(be.cacheKey===I){Z=be,++Z.usedTimes;break}}return Z===void 0&&(Z=new ZS(i,I,B,s),u.push(Z)),Z}function W(B){if(--B.usedTimes===0){let I=u.indexOf(B);u[I]=u[u.length-1],u.pop(),B.destroy()}}function Q(B){c.remove(B)}function ne(){c.dispose()}return{getParameters:_,getProgramCacheKey:f,getUniforms:L,acquireProgram:ee,releaseProgram:W,releaseShaderCache:Q,programs:u,dispose:ne}}function $S(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function JS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function jv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ex(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(v,x,y,S,A,_){let f=i[e];return f===void 0?(f={id:v.id,object:v,geometry:x,material:y,groupOrder:S,renderOrder:v.renderOrder,z:A,group:_},i[e]=f):(f.id=v.id,f.object=v,f.geometry=x,f.material=y,f.groupOrder=S,f.renderOrder=v.renderOrder,f.z=A,f.group=_),e++,f}function o(v,x,y,S,A,_){let f=a(v,x,y,S,A,_);y.transmission>0?n.push(f):y.transparent===!0?r.push(f):t.push(f)}function c(v,x,y,S,A,_){let f=a(v,x,y,S,A,_);y.transmission>0?n.unshift(f):y.transparent===!0?r.unshift(f):t.unshift(f)}function h(v,x){t.length>1&&t.sort(v||JS),n.length>1&&n.sort(x||jv),r.length>1&&r.sort(x||jv)}function u(){for(let v=e,x=i.length;v<x;v++){let y=i[v];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:h}}function QS(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new ex,i.set(n,[a])):r>=s.length?(a=new ex,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new ln};break;case"SpotLight":t={position:new X,direction:new X,color:new ln,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ln,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ln,groundColor:new ln};break;case"RectAreaLight":t={color:new ln,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function eE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tE=0;function nE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iE(i){let e=new jS,t=eE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new X);let r=new X,s=new ui,a=new ui;function o(h){let u=0,v=0,x=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let y=0,S=0,A=0,_=0,f=0,z=0,U=0,L=0,ee=0,W=0,Q=0;h.sort(nE);for(let B=0,I=h.length;B<I;B++){let Z=h[B],Ae=Z.color,me=Z.intensity,be=Z.distance,J=Z.shadow&&Z.shadow.map?Z.shadow.map.texture:null;if(Z.isAmbientLight)u+=Ae.r*me,v+=Ae.g*me,x+=Ae.b*me;else if(Z.isLightProbe){for(let Te=0;Te<9;Te++)n.probe[Te].addScaledVector(Z.sh.coefficients[Te],me);Q++}else if(Z.isDirectionalLight){let Te=e.get(Z);if(Te.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){let it=Z.shadow,Ee=t.get(Z);Ee.shadowIntensity=it.intensity,Ee.shadowBias=it.bias,Ee.shadowNormalBias=it.normalBias,Ee.shadowRadius=it.radius,Ee.shadowMapSize=it.mapSize,n.directionalShadow[y]=Ee,n.directionalShadowMap[y]=J,n.directionalShadowMatrix[y]=Z.shadow.matrix,z++}n.directional[y]=Te,y++}else if(Z.isSpotLight){let Te=e.get(Z);Te.position.setFromMatrixPosition(Z.matrixWorld),Te.color.copy(Ae).multiplyScalar(me),Te.distance=be,Te.coneCos=Math.cos(Z.angle),Te.penumbraCos=Math.cos(Z.angle*(1-Z.penumbra)),Te.decay=Z.decay,n.spot[A]=Te;let it=Z.shadow;if(Z.map&&(n.spotLightMap[ee]=Z.map,ee++,it.updateMatrices(Z),Z.castShadow&&W++),n.spotLightMatrix[A]=it.matrix,Z.castShadow){let Ee=t.get(Z);Ee.shadowIntensity=it.intensity,Ee.shadowBias=it.bias,Ee.shadowNormalBias=it.normalBias,Ee.shadowRadius=it.radius,Ee.shadowMapSize=it.mapSize,n.spotShadow[A]=Ee,n.spotShadowMap[A]=J,L++}A++}else if(Z.isRectAreaLight){let Te=e.get(Z);Te.color.copy(Ae).multiplyScalar(me),Te.halfWidth.set(Z.width*.5,0,0),Te.halfHeight.set(0,Z.height*.5,0),n.rectArea[_]=Te,_++}else if(Z.isPointLight){let Te=e.get(Z);if(Te.color.copy(Z.color).multiplyScalar(Z.intensity),Te.distance=Z.distance,Te.decay=Z.decay,Z.castShadow){let it=Z.shadow,Ee=t.get(Z);Ee.shadowIntensity=it.intensity,Ee.shadowBias=it.bias,Ee.shadowNormalBias=it.normalBias,Ee.shadowRadius=it.radius,Ee.shadowMapSize=it.mapSize,Ee.shadowCameraNear=it.camera.near,Ee.shadowCameraFar=it.camera.far,n.pointShadow[S]=Ee,n.pointShadowMap[S]=J,n.pointShadowMatrix[S]=Z.shadow.matrix,U++}n.point[S]=Te,S++}else if(Z.isHemisphereLight){let Te=e.get(Z);Te.skyColor.copy(Z.color).multiplyScalar(me),Te.groundColor.copy(Z.groundColor).multiplyScalar(me),n.hemi[f]=Te,f++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=v,n.ambient[2]=x;let ne=n.hash;(ne.directionalLength!==y||ne.pointLength!==S||ne.spotLength!==A||ne.rectAreaLength!==_||ne.hemiLength!==f||ne.numDirectionalShadows!==z||ne.numPointShadows!==U||ne.numSpotShadows!==L||ne.numSpotMaps!==ee||ne.numLightProbes!==Q)&&(n.directional.length=y,n.spot.length=A,n.rectArea.length=_,n.point.length=S,n.hemi.length=f,n.directionalShadow.length=z,n.directionalShadowMap.length=z,n.pointShadow.length=U,n.pointShadowMap.length=U,n.spotShadow.length=L,n.spotShadowMap.length=L,n.directionalShadowMatrix.length=z,n.pointShadowMatrix.length=U,n.spotLightMatrix.length=L+ee-W,n.spotLightMap.length=ee,n.numSpotLightShadowsWithMaps=W,n.numLightProbes=Q,ne.directionalLength=y,ne.pointLength=S,ne.spotLength=A,ne.rectAreaLength=_,ne.hemiLength=f,ne.numDirectionalShadows=z,ne.numPointShadows=U,ne.numSpotShadows=L,ne.numSpotMaps=ee,ne.numLightProbes=Q,n.version=tE++)}function c(h,u){let v=0,x=0,y=0,S=0,A=0,_=u.matrixWorldInverse;for(let f=0,z=h.length;f<z;f++){let U=h[f];if(U.isDirectionalLight){let L=n.directional[v];L.direction.setFromMatrixPosition(U.matrixWorld),r.setFromMatrixPosition(U.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(_),v++}else if(U.isSpotLight){let L=n.spot[y];L.position.setFromMatrixPosition(U.matrixWorld),L.position.applyMatrix4(_),L.direction.setFromMatrixPosition(U.matrixWorld),r.setFromMatrixPosition(U.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(_),y++}else if(U.isRectAreaLight){let L=n.rectArea[S];L.position.setFromMatrixPosition(U.matrixWorld),L.position.applyMatrix4(_),a.identity(),s.copy(U.matrixWorld),s.premultiply(_),a.extractRotation(s),L.halfWidth.set(U.width*.5,0,0),L.halfHeight.set(0,U.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),S++}else if(U.isPointLight){let L=n.point[x];L.position.setFromMatrixPosition(U.matrixWorld),L.position.applyMatrix4(_),x++}else if(U.isHemisphereLight){let L=n.hemi[A];L.direction.setFromMatrixPosition(U.matrixWorld),L.direction.transformDirection(_),A++}}}return{setup:o,setupView:c,state:n}}function tx(i){let e=new iE(i),t=[],n=[];function r(u){h.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function rE(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new tx(i),e.set(r,[o])):s>=a.length?(o=new tx(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var sE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aE=`uniform sampler2D shadow_pass;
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
}`;function oE(i,e,t){let n=new Rc,r=new Ze,s=new Ze,a=new ei,o=new qf({depthPacking:pv}),c=new Xf,h={},u=t.maxTextureSize,v={[la]:rr,[rr]:la,[ji]:ji},x=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:sE,fragmentShader:aE}),y=x.clone();y.defines.HORIZONTAL_PASS=1;let S=new ti;S.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new kn(S,x),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tm;let f=this.type;this.render=function(W,Q,ne){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||W.length===0)return;let B=i.getRenderTarget(),I=i.getActiveCubeFace(),Z=i.getActiveMipmapLevel(),Ae=i.state;Ae.setBlending(ha),Ae.buffers.color.setClear(1,1,1,1),Ae.buffers.depth.setTest(!0),Ae.setScissorTest(!1);let me=f!==Ea&&this.type===Ea,be=f===Ea&&this.type!==Ea;for(let J=0,Te=W.length;J<Te;J++){let it=W[J],Ee=it.shadow;if(Ee===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(Ee.autoUpdate===!1&&Ee.needsUpdate===!1)continue;r.copy(Ee.mapSize);let ht=Ee.getFrameExtents();if(r.multiply(ht),s.copy(Ee.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ht.x),r.x=s.x*ht.x,Ee.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ht.y),r.y=s.y*ht.y,Ee.mapSize.y=s.y)),Ee.map===null||me===!0||be===!0){let Ge=this.type!==Ea?{minFilter:es,magFilter:es}:{};Ee.map!==null&&Ee.map.dispose(),Ee.map=new ir(r.x,r.y,Ge),Ee.map.texture.name=it.name+".shadowMap",Ee.camera.updateProjectionMatrix()}i.setRenderTarget(Ee.map),i.clear();let Et=Ee.getViewportCount();for(let Ge=0;Ge<Et;Ge++){let Rn=Ee.getViewport(Ge);a.set(s.x*Rn.x,s.y*Rn.y,s.x*Rn.z,s.y*Rn.w),Ae.viewport(a),Ee.updateMatrices(it,Ge),n=Ee.getFrustum(),L(Q,ne,Ee.camera,it,this.type)}Ee.isPointLightShadow!==!0&&this.type===Ea&&z(Ee,ne),Ee.needsUpdate=!1}f=this.type,_.needsUpdate=!1,i.setRenderTarget(B,I,Z)};function z(W,Q){let ne=e.update(A);x.defines.VSM_SAMPLES!==W.blurSamples&&(x.defines.VSM_SAMPLES=W.blurSamples,y.defines.VSM_SAMPLES=W.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),W.mapPass===null&&(W.mapPass=new ir(r.x,r.y)),x.uniforms.shadow_pass.value=W.map.texture,x.uniforms.resolution.value=W.mapSize,x.uniforms.radius.value=W.radius,i.setRenderTarget(W.mapPass),i.clear(),i.renderBufferDirect(Q,null,ne,x,A,null),y.uniforms.shadow_pass.value=W.mapPass.texture,y.uniforms.resolution.value=W.mapSize,y.uniforms.radius.value=W.radius,i.setRenderTarget(W.map),i.clear(),i.renderBufferDirect(Q,null,ne,y,A,null)}function U(W,Q,ne,B){let I=null,Z=ne.isPointLight===!0?W.customDistanceMaterial:W.customDepthMaterial;if(Z!==void 0)I=Z;else if(I=ne.isPointLight===!0?c:o,i.localClippingEnabled&&Q.clipShadows===!0&&Array.isArray(Q.clippingPlanes)&&Q.clippingPlanes.length!==0||Q.displacementMap&&Q.displacementScale!==0||Q.alphaMap&&Q.alphaTest>0||Q.map&&Q.alphaTest>0){let Ae=I.uuid,me=Q.uuid,be=h[Ae];be===void 0&&(be={},h[Ae]=be);let J=be[me];J===void 0&&(J=I.clone(),be[me]=J,Q.addEventListener("dispose",ee)),I=J}if(I.visible=Q.visible,I.wireframe=Q.wireframe,B===Ea?I.side=Q.shadowSide!==null?Q.shadowSide:Q.side:I.side=Q.shadowSide!==null?Q.shadowSide:v[Q.side],I.alphaMap=Q.alphaMap,I.alphaTest=Q.alphaTest,I.map=Q.map,I.clipShadows=Q.clipShadows,I.clippingPlanes=Q.clippingPlanes,I.clipIntersection=Q.clipIntersection,I.displacementMap=Q.displacementMap,I.displacementScale=Q.displacementScale,I.displacementBias=Q.displacementBias,I.wireframeLinewidth=Q.wireframeLinewidth,I.linewidth=Q.linewidth,ne.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let Ae=i.properties.get(I);Ae.light=ne}return I}function L(W,Q,ne,B,I){if(W.visible===!1)return;if(W.layers.test(Q.layers)&&(W.isMesh||W.isLine||W.isPoints)&&(W.castShadow||W.receiveShadow&&I===Ea)&&(!W.frustumCulled||n.intersectsObject(W))){W.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,W.matrixWorld);let me=e.update(W),be=W.material;if(Array.isArray(be)){let J=me.groups;for(let Te=0,it=J.length;Te<it;Te++){let Ee=J[Te],ht=be[Ee.materialIndex];if(ht&&ht.visible){let Et=U(W,ht,B,I);W.onBeforeShadow(i,W,Q,ne,me,Et,Ee),i.renderBufferDirect(ne,null,me,Et,W,Ee),W.onAfterShadow(i,W,Q,ne,me,Et,Ee)}}}else if(be.visible){let J=U(W,be,B,I);W.onBeforeShadow(i,W,Q,ne,me,J,null),i.renderBufferDirect(ne,null,me,J,W,null),W.onAfterShadow(i,W,Q,ne,me,J,null)}}let Ae=W.children;for(let me=0,be=Ae.length;me<be;me++)L(Ae[me],Q,ne,B,I)}function ee(W){W.target.removeEventListener("dispose",ee);for(let ne in h){let B=h[ne],I=W.target.uuid;I in B&&(B[I].dispose(),delete B[I])}}}var lE={[od]:ld,[cd]:fd,[ud]:dd,[ml]:hd,[ld]:od,[fd]:cd,[dd]:ud,[hd]:ml};function cE(i,e){function t(){let le=!1,At=new ei,Ie=null,qe=new ei(0,0,0,0);return{setMask:function(xt){Ie!==xt&&!le&&(i.colorMask(xt,xt,xt,xt),Ie=xt)},setLocked:function(xt){le=xt},setClear:function(xt,It,Un,Zn,hi){hi===!0&&(xt*=Zn,It*=Zn,Un*=Zn),At.set(xt,It,Un,Zn),qe.equals(At)===!1&&(i.clearColor(xt,It,Un,Zn),qe.copy(At))},reset:function(){le=!1,Ie=null,qe.set(-1,0,0,0)}}}function n(){let le=!1,At=!1,Ie=null,qe=null,xt=null;return{setReversed:function(It){if(At!==It){let Un=e.get("EXT_clip_control");At?Un.clipControlEXT(Un.LOWER_LEFT_EXT,Un.ZERO_TO_ONE_EXT):Un.clipControlEXT(Un.LOWER_LEFT_EXT,Un.NEGATIVE_ONE_TO_ONE_EXT);let Zn=xt;xt=null,this.setClear(Zn)}At=It},getReversed:function(){return At},setTest:function(It){It?We(i.DEPTH_TEST):en(i.DEPTH_TEST)},setMask:function(It){Ie!==It&&!le&&(i.depthMask(It),Ie=It)},setFunc:function(It){if(At&&(It=lE[It]),qe!==It){switch(It){case od:i.depthFunc(i.NEVER);break;case ld:i.depthFunc(i.ALWAYS);break;case cd:i.depthFunc(i.LESS);break;case ml:i.depthFunc(i.LEQUAL);break;case ud:i.depthFunc(i.EQUAL);break;case hd:i.depthFunc(i.GEQUAL);break;case fd:i.depthFunc(i.GREATER);break;case dd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qe=It}},setLocked:function(It){le=It},setClear:function(It){xt!==It&&(At&&(It=1-It),i.clearDepth(It),xt=It)},reset:function(){le=!1,Ie=null,qe=null,xt=null,At=!1}}}function r(){let le=!1,At=null,Ie=null,qe=null,xt=null,It=null,Un=null,Zn=null,hi=null;return{setTest:function(rn){le||(rn?We(i.STENCIL_TEST):en(i.STENCIL_TEST))},setMask:function(rn){At!==rn&&!le&&(i.stencilMask(rn),At=rn)},setFunc:function(rn,Di,ki){(Ie!==rn||qe!==Di||xt!==ki)&&(i.stencilFunc(rn,Di,ki),Ie=rn,qe=Di,xt=ki)},setOp:function(rn,Di,ki){(It!==rn||Un!==Di||Zn!==ki)&&(i.stencilOp(rn,Di,ki),It=rn,Un=Di,Zn=ki)},setLocked:function(rn){le=rn},setClear:function(rn){hi!==rn&&(i.clearStencil(rn),hi=rn)},reset:function(){le=!1,At=null,Ie=null,qe=null,xt=null,It=null,Un=null,Zn=null,hi=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,h=new WeakMap,u={},v={},x=new WeakMap,y=[],S=null,A=!1,_=null,f=null,z=null,U=null,L=null,ee=null,W=null,Q=new ln(0,0,0),ne=0,B=!1,I=null,Z=null,Ae=null,me=null,be=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Te=!1,it=0,Ee=i.getParameter(i.VERSION);Ee.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Ee)[1]),Te=it>=1):Ee.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Ee)[1]),Te=it>=2);let ht=null,Et={},Ge=i.getParameter(i.SCISSOR_BOX),Rn=i.getParameter(i.VIEWPORT),Sn=new ei().fromArray(Ge),Ue=new ei().fromArray(Rn);function Ye(le,At,Ie,qe){let xt=new Uint8Array(4),It=i.createTexture();i.bindTexture(le,It),i.texParameteri(le,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(le,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Un=0;Un<Ie;Un++)le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,qe,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(At+Un,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return It}let zt={};zt[i.TEXTURE_2D]=Ye(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),We(i.DEPTH_TEST),a.setFunc(ml),lt(!1),Dt(em),We(i.CULL_FACE),H(ha);function We(le){u[le]!==!0&&(i.enable(le),u[le]=!0)}function en(le){u[le]!==!1&&(i.disable(le),u[le]=!1)}function In(le,At){return v[le]!==At?(i.bindFramebuffer(le,At),v[le]=At,le===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=At),le===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=At),!0):!1}function Pt(le,At){let Ie=y,qe=!1;if(le){Ie=x.get(At),Ie===void 0&&(Ie=[],x.set(At,Ie));let xt=le.textures;if(Ie.length!==xt.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Un=xt.length;It<Un;It++)Ie[It]=i.COLOR_ATTACHMENT0+It;Ie.length=xt.length,qe=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,qe=!0);qe&&i.drawBuffers(Ie)}function cn(le){return S!==le?(i.useProgram(le),S=le,!0):!1}let Pe={[No]:i.FUNC_ADD,[Z1]:i.FUNC_SUBTRACT,[Y1]:i.FUNC_REVERSE_SUBTRACT};Pe[K1]=i.MIN,Pe[$1]=i.MAX;let ot={[J1]:i.ZERO,[ad]:i.ONE,[Q1]:i.SRC_COLOR,[Rf]:i.SRC_ALPHA,[rv]:i.SRC_ALPHA_SATURATE,[nv]:i.DST_COLOR,[ev]:i.DST_ALPHA,[j1]:i.ONE_MINUS_SRC_COLOR,[_c]:i.ONE_MINUS_SRC_ALPHA,[iv]:i.ONE_MINUS_DST_COLOR,[tv]:i.ONE_MINUS_DST_ALPHA,[sv]:i.CONSTANT_COLOR,[av]:i.ONE_MINUS_CONSTANT_COLOR,[ov]:i.CONSTANT_ALPHA,[lv]:i.ONE_MINUS_CONSTANT_ALPHA};function H(le,At,Ie,qe,xt,It,Un,Zn,hi,rn){if(le===ha){A===!0&&(en(i.BLEND),A=!1);return}if(A===!1&&(We(i.BLEND),A=!0),le!==sd){if(le!==_||rn!==B){if((f!==No||L!==No)&&(i.blendEquation(i.FUNC_ADD),f=No,L=No),rn)switch(le){case pl:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ks:i.blendFunc(i.ONE,i.ONE);break;case nm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case im:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",le);break}else switch(le){case pl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ks:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case im:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",le);break}z=null,U=null,ee=null,W=null,Q.set(0,0,0),ne=0,_=le,B=rn}return}xt=xt||At,It=It||Ie,Un=Un||qe,(At!==f||xt!==L)&&(i.blendEquationSeparate(Pe[At],Pe[xt]),f=At,L=xt),(Ie!==z||qe!==U||It!==ee||Un!==W)&&(i.blendFuncSeparate(ot[Ie],ot[qe],ot[It],ot[Un]),z=Ie,U=qe,ee=It,W=Un),(Zn.equals(Q)===!1||hi!==ne)&&(i.blendColor(Zn.r,Zn.g,Zn.b,hi),Q.copy(Zn),ne=hi),_=le,B=!1}function Nt(le,At){le.side===ji?en(i.CULL_FACE):We(i.CULL_FACE);let Ie=le.side===rr;At&&(Ie=!Ie),lt(Ie),le.blending===pl&&le.transparent===!1?H(ha):H(le.blending,le.blendEquation,le.blendSrc,le.blendDst,le.blendEquationAlpha,le.blendSrcAlpha,le.blendDstAlpha,le.blendColor,le.blendAlpha,le.premultipliedAlpha),a.setFunc(le.depthFunc),a.setTest(le.depthTest),a.setMask(le.depthWrite),s.setMask(le.colorWrite);let qe=le.stencilWrite;o.setTest(qe),qe&&(o.setMask(le.stencilWriteMask),o.setFunc(le.stencilFunc,le.stencilRef,le.stencilFuncMask),o.setOp(le.stencilFail,le.stencilZFail,le.stencilZPass)),wn(le.polygonOffset,le.polygonOffsetFactor,le.polygonOffsetUnits),le.alphaToCoverage===!0?We(i.SAMPLE_ALPHA_TO_COVERAGE):en(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(le){I!==le&&(le?i.frontFace(i.CW):i.frontFace(i.CCW),I=le)}function Dt(le){le!==q1?(We(i.CULL_FACE),le!==Z&&(le===em?i.cullFace(i.BACK):le===X1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):en(i.CULL_FACE),Z=le}function mt(le){le!==Ae&&(Te&&i.lineWidth(le),Ae=le)}function wn(le,At,Ie){le?(We(i.POLYGON_OFFSET_FILL),(me!==At||be!==Ie)&&(i.polygonOffset(At,Ie),me=At,be=Ie)):en(i.POLYGON_OFFSET_FILL)}function Bt(le){le?We(i.SCISSOR_TEST):en(i.SCISSOR_TEST)}function k(le){le===void 0&&(le=i.TEXTURE0+J-1),ht!==le&&(i.activeTexture(le),ht=le)}function R(le,At,Ie){Ie===void 0&&(ht===null?Ie=i.TEXTURE0+J-1:Ie=ht);let qe=Et[Ie];qe===void 0&&(qe={type:void 0,texture:void 0},Et[Ie]=qe),(qe.type!==le||qe.texture!==At)&&(ht!==Ie&&(i.activeTexture(Ie),ht=Ie),i.bindTexture(le,At||zt[le]),qe.type=le,qe.texture=At)}function he(){let le=Et[ht];le!==void 0&&le.type!==void 0&&(i.bindTexture(le.type,null),le.type=void 0,le.texture=void 0)}function we(){try{i.compressedTexImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function $e(){try{i.compressedTexImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Ce(){try{i.texSubImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function $t(){try{i.texSubImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Xn(){try{i.texStorage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function ce(){try{i.texImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function _n(){try{i.texImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Tn(le){Sn.equals(le)===!1&&(i.scissor(le.x,le.y,le.z,le.w),Sn.copy(le))}function He(le){Ue.equals(le)===!1&&(i.viewport(le.x,le.y,le.z,le.w),Ue.copy(le))}function qt(le,At){let Ie=h.get(At);Ie===void 0&&(Ie=new WeakMap,h.set(At,Ie));let qe=Ie.get(le);qe===void 0&&(qe=i.getUniformBlockIndex(At,le.name),Ie.set(le,qe))}function un(le,At){let qe=h.get(At).get(le);c.get(At)!==qe&&(i.uniformBlockBinding(At,qe,le.__bindingPointIndex),c.set(At,qe))}function An(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ht=null,Et={},v={},x=new WeakMap,y=[],S=null,A=!1,_=null,f=null,z=null,U=null,L=null,ee=null,W=null,Q=new ln(0,0,0),ne=0,B=!1,I=null,Z=null,Ae=null,me=null,be=null,Sn.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:We,disable:en,bindFramebuffer:In,drawBuffers:Pt,useProgram:cn,setBlending:H,setMaterial:Nt,setFlipSided:lt,setCullFace:Dt,setLineWidth:mt,setPolygonOffset:wn,setScissorTest:Bt,activeTexture:k,bindTexture:R,unbindTexture:he,compressedTexImage2D:we,compressedTexImage3D:$e,texImage2D:ce,texImage3D:_n,updateUBOMapping:qt,uniformBlockBinding:un,texStorage2D:Xn,texStorage3D:et,texSubImage2D:Ce,texSubImage3D:$t,compressedTexSubImage2D:gt,compressedTexSubImage3D:Ht,scissor:Tn,viewport:He,reset:An}}function uE(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ze,u=new WeakMap,v,x=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(k,R){return y?new OffscreenCanvas(k,R):Mc("canvas")}function A(k,R,he){let we=1,$e=Bt(k);if(($e.width>he||$e.height>he)&&(we=he/Math.max($e.width,$e.height)),we<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Ce=Math.floor(we*$e.width),$t=Math.floor(we*$e.height);v===void 0&&(v=S(Ce,$t));let gt=R?S(Ce,$t):v;return gt.width=Ce,gt.height=$t,gt.getContext("2d").drawImage(k,0,0,Ce,$t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$e.width+"x"+$e.height+") to ("+Ce+"x"+$t+")."),gt}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$e.width+"x"+$e.height+")."),k;return k}function _(k){return k.generateMipmaps}function f(k){i.generateMipmap(k)}function z(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function U(k,R,he,we,$e=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ce=R;if(R===i.RED&&(he===i.FLOAT&&(Ce=i.R32F),he===i.HALF_FLOAT&&(Ce=i.R16F),he===i.UNSIGNED_BYTE&&(Ce=i.R8)),R===i.RED_INTEGER&&(he===i.UNSIGNED_BYTE&&(Ce=i.R8UI),he===i.UNSIGNED_SHORT&&(Ce=i.R16UI),he===i.UNSIGNED_INT&&(Ce=i.R32UI),he===i.BYTE&&(Ce=i.R8I),he===i.SHORT&&(Ce=i.R16I),he===i.INT&&(Ce=i.R32I)),R===i.RG&&(he===i.FLOAT&&(Ce=i.RG32F),he===i.HALF_FLOAT&&(Ce=i.RG16F),he===i.UNSIGNED_BYTE&&(Ce=i.RG8)),R===i.RG_INTEGER&&(he===i.UNSIGNED_BYTE&&(Ce=i.RG8UI),he===i.UNSIGNED_SHORT&&(Ce=i.RG16UI),he===i.UNSIGNED_INT&&(Ce=i.RG32UI),he===i.BYTE&&(Ce=i.RG8I),he===i.SHORT&&(Ce=i.RG16I),he===i.INT&&(Ce=i.RG32I)),R===i.RGB_INTEGER&&(he===i.UNSIGNED_BYTE&&(Ce=i.RGB8UI),he===i.UNSIGNED_SHORT&&(Ce=i.RGB16UI),he===i.UNSIGNED_INT&&(Ce=i.RGB32UI),he===i.BYTE&&(Ce=i.RGB8I),he===i.SHORT&&(Ce=i.RGB16I),he===i.INT&&(Ce=i.RGB32I)),R===i.RGBA_INTEGER&&(he===i.UNSIGNED_BYTE&&(Ce=i.RGBA8UI),he===i.UNSIGNED_SHORT&&(Ce=i.RGBA16UI),he===i.UNSIGNED_INT&&(Ce=i.RGBA32UI),he===i.BYTE&&(Ce=i.RGBA8I),he===i.SHORT&&(Ce=i.RGBA16I),he===i.INT&&(Ce=i.RGBA32I)),R===i.RGB&&he===i.UNSIGNED_INT_5_9_9_9_REV&&(Ce=i.RGB9_E5),R===i.RGBA){let $t=$e?Iu:ci.getTransfer(we);he===i.FLOAT&&(Ce=i.RGBA32F),he===i.HALF_FLOAT&&(Ce=i.RGBA16F),he===i.UNSIGNED_BYTE&&(Ce=$t===_i?i.SRGB8_ALPHA8:i.RGBA8),he===i.UNSIGNED_SHORT_4_4_4_4&&(Ce=i.RGBA4),he===i.UNSIGNED_SHORT_5_5_5_1&&(Ce=i.RGB5_A1)}return(Ce===i.R16F||Ce===i.R32F||Ce===i.RG16F||Ce===i.RG32F||Ce===i.RGBA16F||Ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Ce}function L(k,R){let he;return k?R===null||R===qo||R===Tl?he=i.DEPTH24_STENCIL8:R===Zs?he=i.DEPTH32F_STENCIL8:R===Nc&&(he=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===qo||R===Tl?he=i.DEPTH_COMPONENT24:R===Zs?he=i.DEPTH_COMPONENT32F:R===Nc&&(he=i.DEPTH_COMPONENT16),he}function ee(k,R){return _(k)===!0||k.isFramebufferTexture&&k.minFilter!==es&&k.minFilter!==Lr?Math.log2(Math.max(R.width,R.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?R.mipmaps.length:1}function W(k){let R=k.target;R.removeEventListener("dispose",W),ne(R),R.isVideoTexture&&u.delete(R)}function Q(k){let R=k.target;R.removeEventListener("dispose",Q),I(R)}function ne(k){let R=n.get(k);if(R.__webglInit===void 0)return;let he=k.source,we=x.get(he);if(we){let $e=we[R.__cacheKey];$e.usedTimes--,$e.usedTimes===0&&B(k),Object.keys(we).length===0&&x.delete(he)}n.remove(k)}function B(k){let R=n.get(k);i.deleteTexture(R.__webglTexture);let he=k.source,we=x.get(he);delete we[R.__cacheKey],a.memory.textures--}function I(k){let R=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let we=0;we<6;we++){if(Array.isArray(R.__webglFramebuffer[we]))for(let $e=0;$e<R.__webglFramebuffer[we].length;$e++)i.deleteFramebuffer(R.__webglFramebuffer[we][$e]);else i.deleteFramebuffer(R.__webglFramebuffer[we]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[we])}else{if(Array.isArray(R.__webglFramebuffer))for(let we=0;we<R.__webglFramebuffer.length;we++)i.deleteFramebuffer(R.__webglFramebuffer[we]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let we=0;we<R.__webglColorRenderbuffer.length;we++)R.__webglColorRenderbuffer[we]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[we]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let he=k.textures;for(let we=0,$e=he.length;we<$e;we++){let Ce=n.get(he[we]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(he[we])}n.remove(k)}let Z=0;function Ae(){Z=0}function me(){let k=Z;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),Z+=1,k}function be(k){let R=[];return R.push(k.wrapS),R.push(k.wrapT),R.push(k.wrapR||0),R.push(k.magFilter),R.push(k.minFilter),R.push(k.anisotropy),R.push(k.internalFormat),R.push(k.format),R.push(k.type),R.push(k.generateMipmaps),R.push(k.premultiplyAlpha),R.push(k.flipY),R.push(k.unpackAlignment),R.push(k.colorSpace),R.join()}function J(k,R){let he=n.get(k);if(k.isVideoTexture&&mt(k),k.isRenderTargetTexture===!1&&k.version>0&&he.__version!==k.version){let we=k.image;if(we===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(he,k,R);return}}t.bindTexture(i.TEXTURE_2D,he.__webglTexture,i.TEXTURE0+R)}function Te(k,R){let he=n.get(k);if(k.version>0&&he.__version!==k.version){Ue(he,k,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,he.__webglTexture,i.TEXTURE0+R)}function it(k,R){let he=n.get(k);if(k.version>0&&he.__version!==k.version){Ue(he,k,R);return}t.bindTexture(i.TEXTURE_3D,he.__webglTexture,i.TEXTURE0+R)}function Ee(k,R){let he=n.get(k);if(k.version>0&&he.__version!==k.version){Ye(he,k,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture,i.TEXTURE0+R)}let ht={[Cf]:i.REPEAT,[Fo]:i.CLAMP_TO_EDGE,[yc]:i.MIRRORED_REPEAT},Et={[es]:i.NEAREST,[fv]:i.NEAREST_MIPMAP_NEAREST,[lh]:i.NEAREST_MIPMAP_LINEAR,[Lr]:i.LINEAR,[Md]:i.LINEAR_MIPMAP_NEAREST,[Wo]:i.LINEAR_MIPMAP_LINEAR},Ge={[gv]:i.NEVER,[bv]:i.ALWAYS,[vv]:i.LESS,[vm]:i.LEQUAL,[xv]:i.EQUAL,[Mv]:i.GEQUAL,[_v]:i.GREATER,[yv]:i.NOTEQUAL};function Rn(k,R){if(R.type===Zs&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Lr||R.magFilter===Md||R.magFilter===lh||R.magFilter===Wo||R.minFilter===Lr||R.minFilter===Md||R.minFilter===lh||R.minFilter===Wo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,ht[R.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ht[R.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ht[R.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Et[R.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Et[R.minFilter]),R.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Ge[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===es||R.minFilter!==lh&&R.minFilter!==Wo||R.type===Zs&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Sn(k,R){let he=!1;k.__webglInit===void 0&&(k.__webglInit=!0,R.addEventListener("dispose",W));let we=R.source,$e=x.get(we);$e===void 0&&($e={},x.set(we,$e));let Ce=be(R);if(Ce!==k.__cacheKey){$e[Ce]===void 0&&($e[Ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,he=!0),$e[Ce].usedTimes++;let $t=$e[k.__cacheKey];$t!==void 0&&($e[k.__cacheKey].usedTimes--,$t.usedTimes===0&&B(R)),k.__cacheKey=Ce,k.__webglTexture=$e[Ce].texture}return he}function Ue(k,R,he){let we=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(we=i.TEXTURE_3D);let $e=Sn(k,R),Ce=R.source;t.bindTexture(we,k.__webglTexture,i.TEXTURE0+he);let $t=n.get(Ce);if(Ce.version!==$t.__version||$e===!0){t.activeTexture(i.TEXTURE0+he);let gt=ci.getPrimaries(ci.workingColorSpace),Ht=R.colorSpace===io?null:ci.getPrimaries(R.colorSpace),Xn=R.colorSpace===io||gt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xn);let et=A(R.image,!1,r.maxTextureSize);et=wn(R,et);let ce=s.convert(R.format,R.colorSpace),_n=s.convert(R.type),Tn=U(R.internalFormat,ce,_n,R.colorSpace,R.isVideoTexture);Rn(we,R);let He,qt=R.mipmaps,un=R.isVideoTexture!==!0,An=$t.__version===void 0||$e===!0,le=Ce.dataReady,At=ee(R,et);if(R.isDepthTexture)Tn=L(R.format===gl,R.type),An&&(un?t.texStorage2D(i.TEXTURE_2D,1,Tn,et.width,et.height):t.texImage2D(i.TEXTURE_2D,0,Tn,et.width,et.height,0,ce,_n,null));else if(R.isDataTexture)if(qt.length>0){un&&An&&t.texStorage2D(i.TEXTURE_2D,At,Tn,qt[0].width,qt[0].height);for(let Ie=0,qe=qt.length;Ie<qe;Ie++)He=qt[Ie],un?le&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,He.width,He.height,ce,_n,He.data):t.texImage2D(i.TEXTURE_2D,Ie,Tn,He.width,He.height,0,ce,_n,He.data);R.generateMipmaps=!1}else un?(An&&t.texStorage2D(i.TEXTURE_2D,At,Tn,et.width,et.height),le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,ce,_n,et.data)):t.texImage2D(i.TEXTURE_2D,0,Tn,et.width,et.height,0,ce,_n,et.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){un&&An&&t.texStorage3D(i.TEXTURE_2D_ARRAY,At,Tn,qt[0].width,qt[0].height,et.depth);for(let Ie=0,qe=qt.length;Ie<qe;Ie++)if(He=qt[Ie],R.format!==ws)if(ce!==null)if(un){if(le)if(R.layerUpdates.size>0){let xt=Em(He.width,He.height,R.format,R.type);for(let It of R.layerUpdates){let Un=He.data.subarray(It*xt/He.data.BYTES_PER_ELEMENT,(It+1)*xt/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,It,He.width,He.height,1,ce,Un)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,He.width,He.height,et.depth,ce,He.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ie,Tn,He.width,He.height,et.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else un?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,He.width,He.height,et.depth,ce,_n,He.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ie,Tn,He.width,He.height,et.depth,0,ce,_n,He.data)}else{un&&An&&t.texStorage2D(i.TEXTURE_2D,At,Tn,qt[0].width,qt[0].height);for(let Ie=0,qe=qt.length;Ie<qe;Ie++)He=qt[Ie],R.format!==ws?ce!==null?un?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ie,0,0,He.width,He.height,ce,He.data):t.compressedTexImage2D(i.TEXTURE_2D,Ie,Tn,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):un?le&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,He.width,He.height,ce,_n,He.data):t.texImage2D(i.TEXTURE_2D,Ie,Tn,He.width,He.height,0,ce,_n,He.data)}else if(R.isDataArrayTexture)if(un){if(An&&t.texStorage3D(i.TEXTURE_2D_ARRAY,At,Tn,et.width,et.height,et.depth),le)if(R.layerUpdates.size>0){let Ie=Em(et.width,et.height,R.format,R.type);for(let qe of R.layerUpdates){let xt=et.data.subarray(qe*Ie/et.data.BYTES_PER_ELEMENT,(qe+1)*Ie/et.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,et.width,et.height,1,ce,_n,xt)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ce,_n,et.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Tn,et.width,et.height,et.depth,0,ce,_n,et.data);else if(R.isData3DTexture)un?(An&&t.texStorage3D(i.TEXTURE_3D,At,Tn,et.width,et.height,et.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ce,_n,et.data)):t.texImage3D(i.TEXTURE_3D,0,Tn,et.width,et.height,et.depth,0,ce,_n,et.data);else if(R.isFramebufferTexture){if(An)if(un)t.texStorage2D(i.TEXTURE_2D,At,Tn,et.width,et.height);else{let Ie=et.width,qe=et.height;for(let xt=0;xt<At;xt++)t.texImage2D(i.TEXTURE_2D,xt,Tn,Ie,qe,0,ce,_n,null),Ie>>=1,qe>>=1}}else if(qt.length>0){if(un&&An){let Ie=Bt(qt[0]);t.texStorage2D(i.TEXTURE_2D,At,Tn,Ie.width,Ie.height)}for(let Ie=0,qe=qt.length;Ie<qe;Ie++)He=qt[Ie],un?le&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,ce,_n,He):t.texImage2D(i.TEXTURE_2D,Ie,Tn,ce,_n,He);R.generateMipmaps=!1}else if(un){if(An){let Ie=Bt(et);t.texStorage2D(i.TEXTURE_2D,At,Tn,Ie.width,Ie.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,_n,et)}else t.texImage2D(i.TEXTURE_2D,0,Tn,ce,_n,et);_(R)&&f(we),$t.__version=Ce.version,R.onUpdate&&R.onUpdate(R)}k.__version=R.version}function Ye(k,R,he){if(R.image.length!==6)return;let we=Sn(k,R),$e=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+he);let Ce=n.get($e);if($e.version!==Ce.__version||we===!0){t.activeTexture(i.TEXTURE0+he);let $t=ci.getPrimaries(ci.workingColorSpace),gt=R.colorSpace===io?null:ci.getPrimaries(R.colorSpace),Ht=R.colorSpace===io||$t===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let Xn=R.isCompressedTexture||R.image[0].isCompressedTexture,et=R.image[0]&&R.image[0].isDataTexture,ce=[];for(let qe=0;qe<6;qe++)!Xn&&!et?ce[qe]=A(R.image[qe],!0,r.maxCubemapSize):ce[qe]=et?R.image[qe].image:R.image[qe],ce[qe]=wn(R,ce[qe]);let _n=ce[0],Tn=s.convert(R.format,R.colorSpace),He=s.convert(R.type),qt=U(R.internalFormat,Tn,He,R.colorSpace),un=R.isVideoTexture!==!0,An=Ce.__version===void 0||we===!0,le=$e.dataReady,At=ee(R,_n);Rn(i.TEXTURE_CUBE_MAP,R);let Ie;if(Xn){un&&An&&t.texStorage2D(i.TEXTURE_CUBE_MAP,At,qt,_n.width,_n.height);for(let qe=0;qe<6;qe++){Ie=ce[qe].mipmaps;for(let xt=0;xt<Ie.length;xt++){let It=Ie[xt];R.format!==ws?Tn!==null?un?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,xt,0,0,It.width,It.height,Tn,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,xt,qt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):un?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,xt,0,0,It.width,It.height,Tn,He,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,xt,qt,It.width,It.height,0,Tn,He,It.data)}}}else{if(Ie=R.mipmaps,un&&An){Ie.length>0&&At++;let qe=Bt(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,At,qt,qe.width,qe.height)}for(let qe=0;qe<6;qe++)if(et){un?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,ce[qe].width,ce[qe].height,Tn,He,ce[qe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,qt,ce[qe].width,ce[qe].height,0,Tn,He,ce[qe].data);for(let xt=0;xt<Ie.length;xt++){let Un=Ie[xt].image[qe].image;un?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,xt+1,0,0,Un.width,Un.height,Tn,He,Un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,xt+1,qt,Un.width,Un.height,0,Tn,He,Un.data)}}else{un?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,Tn,He,ce[qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,qt,Tn,He,ce[qe]);for(let xt=0;xt<Ie.length;xt++){let It=Ie[xt];un?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,xt+1,0,0,Tn,He,It.image[qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,xt+1,qt,Tn,He,It.image[qe])}}}_(R)&&f(i.TEXTURE_CUBE_MAP),Ce.__version=$e.version,R.onUpdate&&R.onUpdate(R)}k.__version=R.version}function zt(k,R,he,we,$e,Ce){let $t=s.convert(he.format,he.colorSpace),gt=s.convert(he.type),Ht=U(he.internalFormat,$t,gt,he.colorSpace),Xn=n.get(R),et=n.get(he);if(et.__renderTarget=R,!Xn.__hasExternalTextures){let ce=Math.max(1,R.width>>Ce),_n=Math.max(1,R.height>>Ce);$e===i.TEXTURE_3D||$e===i.TEXTURE_2D_ARRAY?t.texImage3D($e,Ce,Ht,ce,_n,R.depth,0,$t,gt,null):t.texImage2D($e,Ce,Ht,ce,_n,0,$t,gt,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),Dt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,$e,et.__webglTexture,0,lt(R)):($e===i.TEXTURE_2D||$e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,$e,et.__webglTexture,Ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(k,R,he){if(i.bindRenderbuffer(i.RENDERBUFFER,k),R.depthBuffer){let we=R.depthTexture,$e=we&&we.isDepthTexture?we.type:null,Ce=L(R.stencilBuffer,$e),$t=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=lt(R);Dt(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,Ce,R.width,R.height):he?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Ce,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$t,i.RENDERBUFFER,k)}else{let we=R.textures;for(let $e=0;$e<we.length;$e++){let Ce=we[$e],$t=s.convert(Ce.format,Ce.colorSpace),gt=s.convert(Ce.type),Ht=U(Ce.internalFormat,$t,gt,Ce.colorSpace),Xn=lt(R);he&&Dt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xn,Ht,R.width,R.height):Dt(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xn,Ht,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ht,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function en(k,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let we=n.get(R.depthTexture);we.__renderTarget=R,(!we.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),J(R.depthTexture,0);let $e=we.__webglTexture,Ce=lt(R);if(R.depthTexture.format===dl)Dt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$e,0,Ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$e,0);else if(R.depthTexture.format===gl)Dt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$e,0,Ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$e,0);else throw new Error("Unknown depthTexture format")}function In(k){let R=n.get(k),he=k.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==k.depthTexture){let we=k.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),we){let $e=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,we.removeEventListener("dispose",$e)};we.addEventListener("dispose",$e),R.__depthDisposeCallback=$e}R.__boundDepthTexture=we}if(k.depthTexture&&!R.__autoAllocateDepthBuffer){if(he)throw new Error("target.depthTexture not supported in Cube render targets");en(R.__webglFramebuffer,k)}else if(he){R.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[we]),R.__webglDepthbuffer[we]===void 0)R.__webglDepthbuffer[we]=i.createRenderbuffer(),We(R.__webglDepthbuffer[we],k,!1);else{let $e=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=R.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,$e,i.RENDERBUFFER,Ce)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),We(R.__webglDepthbuffer,k,!1);else{let we=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$e=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$e),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,$e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(k,R,he){let we=n.get(k);R!==void 0&&zt(we.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),he!==void 0&&In(k)}function cn(k){let R=k.texture,he=n.get(k),we=n.get(R);k.addEventListener("dispose",Q);let $e=k.textures,Ce=k.isWebGLCubeRenderTarget===!0,$t=$e.length>1;if($t||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=R.version,a.memory.textures++),Ce){he.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(R.mipmaps&&R.mipmaps.length>0){he.__webglFramebuffer[gt]=[];for(let Ht=0;Ht<R.mipmaps.length;Ht++)he.__webglFramebuffer[gt][Ht]=i.createFramebuffer()}else he.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){he.__webglFramebuffer=[];for(let gt=0;gt<R.mipmaps.length;gt++)he.__webglFramebuffer[gt]=i.createFramebuffer()}else he.__webglFramebuffer=i.createFramebuffer();if($t)for(let gt=0,Ht=$e.length;gt<Ht;gt++){let Xn=n.get($e[gt]);Xn.__webglTexture===void 0&&(Xn.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&Dt(k)===!1){he.__webglMultisampledFramebuffer=i.createFramebuffer(),he.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer);for(let gt=0;gt<$e.length;gt++){let Ht=$e[gt];he.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,he.__webglColorRenderbuffer[gt]);let Xn=s.convert(Ht.format,Ht.colorSpace),et=s.convert(Ht.type),ce=U(Ht.internalFormat,Xn,et,Ht.colorSpace,k.isXRRenderTarget===!0),_n=lt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,_n,ce,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,he.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(he.__webglDepthRenderbuffer=i.createRenderbuffer(),We(he.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),Rn(i.TEXTURE_CUBE_MAP,R);for(let gt=0;gt<6;gt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ht=0;Ht<R.mipmaps.length;Ht++)zt(he.__webglFramebuffer[gt][Ht],k,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht);else zt(he.__webglFramebuffer[gt],k,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);_(R)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($t){for(let gt=0,Ht=$e.length;gt<Ht;gt++){let Xn=$e[gt],et=n.get(Xn);t.bindTexture(i.TEXTURE_2D,et.__webglTexture),Rn(i.TEXTURE_2D,Xn),zt(he.__webglFramebuffer,k,Xn,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),_(Xn)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let gt=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(gt=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(gt,we.__webglTexture),Rn(gt,R),R.mipmaps&&R.mipmaps.length>0)for(let Ht=0;Ht<R.mipmaps.length;Ht++)zt(he.__webglFramebuffer[Ht],k,R,i.COLOR_ATTACHMENT0,gt,Ht);else zt(he.__webglFramebuffer,k,R,i.COLOR_ATTACHMENT0,gt,0);_(R)&&f(gt),t.unbindTexture()}k.depthBuffer&&In(k)}function Pe(k){let R=k.textures;for(let he=0,we=R.length;he<we;he++){let $e=R[he];if(_($e)){let Ce=z(k),$t=n.get($e).__webglTexture;t.bindTexture(Ce,$t),f(Ce),t.unbindTexture()}}}let ot=[],H=[];function Nt(k){if(k.samples>0){if(Dt(k)===!1){let R=k.textures,he=k.width,we=k.height,$e=i.COLOR_BUFFER_BIT,Ce=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$t=n.get(k),gt=R.length>1;if(gt)for(let Ht=0;Ht<R.length;Ht++)t.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Ht=0;Ht<R.length;Ht++){if(k.resolveDepthBuffer&&(k.depthBuffer&&($e|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&($e|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$t.__webglColorRenderbuffer[Ht]);let Xn=n.get(R[Ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xn,0)}i.blitFramebuffer(0,0,he,we,0,0,he,we,$e,i.NEAREST),c===!0&&(ot.length=0,H.length=0,ot.push(i.COLOR_ATTACHMENT0+Ht),k.depthBuffer&&k.resolveDepthBuffer===!1&&(ot.push(Ce),H.push(Ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Ht=0;Ht<R.length;Ht++){t.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,$t.__webglColorRenderbuffer[Ht]);let Xn=n.get(R[Ht]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,Xn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){let R=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function lt(k){return Math.min(r.maxSamples,k.samples)}function Dt(k){let R=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function mt(k){let R=a.render.frame;u.get(k)!==R&&(u.set(k,R),k.update())}function wn(k,R){let he=k.colorSpace,we=k.format,$e=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||he!==vl&&he!==io&&(ci.getTransfer(he)===_i?(we!==ws||$e!==wa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",he)),R}function Bt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(h.width=k.naturalWidth||k.width,h.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(h.width=k.displayWidth,h.height=k.displayHeight):(h.width=k.width,h.height=k.height),h}this.allocateTextureUnit=me,this.resetTextureUnits=Ae,this.setTexture2D=J,this.setTexture2DArray=Te,this.setTexture3D=it,this.setTextureCube=Ee,this.rebindTextures=Pt,this.setupRenderTarget=cn,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=In,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Dt}function hE(i,e){function t(n,r=io){let s,a=ci.getTransfer(r);if(n===wa)return i.UNSIGNED_BYTE;if(n===Sd)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ed)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===am)return i.BYTE;if(n===om)return i.SHORT;if(n===Nc)return i.UNSIGNED_SHORT;if(n===bd)return i.INT;if(n===qo)return i.UNSIGNED_INT;if(n===Zs)return i.FLOAT;if(n===Dr)return i.HALF_FLOAT;if(n===cm)return i.ALPHA;if(n===um)return i.RGB;if(n===ws)return i.RGBA;if(n===hm)return i.LUMINANCE;if(n===fm)return i.LUMINANCE_ALPHA;if(n===dl)return i.DEPTH_COMPONENT;if(n===gl)return i.DEPTH_STENCIL;if(n===dm)return i.RED;if(n===wd)return i.RED_INTEGER;if(n===pm)return i.RG;if(n===Td)return i.RG_INTEGER;if(n===Ad)return i.RGBA_INTEGER;if(n===ch||n===uh||n===hh||n===fh)if(a===_i)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ch)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ch)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uh)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hh)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fh)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rd||n===Cd||n===Pd||n===Id)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Rd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Id)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ld||n===Dd||n===Ud)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ld||n===Dd)return a===_i?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ud)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fd||n===Nd||n===Bd||n===zd||n===kd||n===Od||n===Hd||n===Vd||n===Gd||n===Wd||n===qd||n===Xd||n===Zd||n===Yd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Fd)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nd)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bd)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zd)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kd)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Od)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hd)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vd)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gd)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wd)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qd)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xd)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zd)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yd)return a===_i?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dh||n===Kd||n===$d)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===dh)return a===_i?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$d)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mm||n===Jd||n===Qd||n===jd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===dh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Jd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fE={type:"move"},mh=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let A of e.hand.values()){let _=t.getJointPose(A,n),f=this._getHandJoint(h,A);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let u=h.joints["index-finger-tip"],v=h.joints["thumb-tip"],x=u.position.distanceTo(v.position),y=.02,S=.005;h.inputState.pinching&&x>y+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&x<=y-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fE)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Es;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pE=`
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

}`,Bm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new xr,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fn({vertexShader:dE,fragmentShader:pE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kn(new ur(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zm=class extends Qa{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,h=null,u=null,v=null,x=null,y=null,S=null,A=new Bm,_=t.getContextAttributes(),f=null,z=null,U=[],L=[],ee=new Ze,W=null,Q=new Wr;Q.viewport=new ei;let ne=new Wr;ne.viewport=new ei;let B=[Q,ne],I=new id,Z=null,Ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ue){let Ye=U[Ue];return Ye===void 0&&(Ye=new mh,U[Ue]=Ye),Ye.getTargetRaySpace()},this.getControllerGrip=function(Ue){let Ye=U[Ue];return Ye===void 0&&(Ye=new mh,U[Ue]=Ye),Ye.getGripSpace()},this.getHand=function(Ue){let Ye=U[Ue];return Ye===void 0&&(Ye=new mh,U[Ue]=Ye),Ye.getHandSpace()};function me(Ue){let Ye=L.indexOf(Ue.inputSource);if(Ye===-1)return;let zt=U[Ye];zt!==void 0&&(zt.update(Ue.inputSource,Ue.frame,h||a),zt.dispatchEvent({type:Ue.type,data:Ue.inputSource}))}function be(){r.removeEventListener("select",me),r.removeEventListener("selectstart",me),r.removeEventListener("selectend",me),r.removeEventListener("squeeze",me),r.removeEventListener("squeezestart",me),r.removeEventListener("squeezeend",me),r.removeEventListener("end",be),r.removeEventListener("inputsourceschange",J);for(let Ue=0;Ue<U.length;Ue++){let Ye=L[Ue];Ye!==null&&(L[Ue]=null,U[Ue].disconnect(Ye))}Z=null,Ae=null,A.reset(),e.setRenderTarget(f),y=null,x=null,v=null,r=null,z=null,Sn.stop(),n.isPresenting=!1,e.setPixelRatio(W),e.setSize(ee.width,ee.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ue){s=Ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ue){o=Ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Ue){h=Ue},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return v},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(Ue){if(r=Ue,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",me),r.addEventListener("selectstart",me),r.addEventListener("selectend",me),r.addEventListener("squeeze",me),r.addEventListener("squeezestart",me),r.addEventListener("squeezeend",me),r.addEventListener("end",be),r.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(ee),r.renderState.layers===void 0){let Ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};y=new XRWebGLLayer(r,t,Ye),r.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),z=new ir(y.framebufferWidth,y.framebufferHeight,{format:ws,type:wa,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let Ye=null,zt=null,We=null;_.depth&&(We=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ye=_.stencil?gl:dl,zt=_.stencil?Tl:qo);let en={colorFormat:t.RGBA8,depthFormat:We,scaleFactor:s};v=new XRWebGLBinding(r,t),x=v.createProjectionLayer(en),r.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),z=new ir(x.textureWidth,x.textureHeight,{format:ws,type:wa,depthTexture:new Vu(x.textureWidth,x.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(o),Sn.setContext(r),Sn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function J(Ue){for(let Ye=0;Ye<Ue.removed.length;Ye++){let zt=Ue.removed[Ye],We=L.indexOf(zt);We>=0&&(L[We]=null,U[We].disconnect(zt))}for(let Ye=0;Ye<Ue.added.length;Ye++){let zt=Ue.added[Ye],We=L.indexOf(zt);if(We===-1){for(let In=0;In<U.length;In++)if(In>=L.length){L.push(zt),We=In;break}else if(L[In]===null){L[In]=zt,We=In;break}if(We===-1)break}let en=U[We];en&&en.connect(zt)}}let Te=new X,it=new X;function Ee(Ue,Ye,zt){Te.setFromMatrixPosition(Ye.matrixWorld),it.setFromMatrixPosition(zt.matrixWorld);let We=Te.distanceTo(it),en=Ye.projectionMatrix.elements,In=zt.projectionMatrix.elements,Pt=en[14]/(en[10]-1),cn=en[14]/(en[10]+1),Pe=(en[9]+1)/en[5],ot=(en[9]-1)/en[5],H=(en[8]-1)/en[0],Nt=(In[8]+1)/In[0],lt=Pt*H,Dt=Pt*Nt,mt=We/(-H+Nt),wn=mt*-H;if(Ye.matrixWorld.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.translateX(wn),Ue.translateZ(mt),Ue.matrixWorld.compose(Ue.position,Ue.quaternion,Ue.scale),Ue.matrixWorldInverse.copy(Ue.matrixWorld).invert(),en[10]===-1)Ue.projectionMatrix.copy(Ye.projectionMatrix),Ue.projectionMatrixInverse.copy(Ye.projectionMatrixInverse);else{let Bt=Pt+mt,k=cn+mt,R=lt-wn,he=Dt+(We-wn),we=Pe*cn/k*Bt,$e=ot*cn/k*Bt;Ue.projectionMatrix.makePerspective(R,he,we,$e,Bt,k),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert()}}function ht(Ue,Ye){Ye===null?Ue.matrixWorld.copy(Ue.matrix):Ue.matrixWorld.multiplyMatrices(Ye.matrixWorld,Ue.matrix),Ue.matrixWorldInverse.copy(Ue.matrixWorld).invert()}this.updateCamera=function(Ue){if(r===null)return;let Ye=Ue.near,zt=Ue.far;A.texture!==null&&(A.depthNear>0&&(Ye=A.depthNear),A.depthFar>0&&(zt=A.depthFar)),I.near=ne.near=Q.near=Ye,I.far=ne.far=Q.far=zt,(Z!==I.near||Ae!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),Z=I.near,Ae=I.far),Q.layers.mask=Ue.layers.mask|2,ne.layers.mask=Ue.layers.mask|4,I.layers.mask=Q.layers.mask|ne.layers.mask;let We=Ue.parent,en=I.cameras;ht(I,We);for(let In=0;In<en.length;In++)ht(en[In],We);en.length===2?Ee(I,Q,ne):I.projectionMatrix.copy(Q.projectionMatrix),Et(Ue,I,We)};function Et(Ue,Ye,zt){zt===null?Ue.matrix.copy(Ye.matrixWorld):(Ue.matrix.copy(zt.matrixWorld),Ue.matrix.invert(),Ue.matrix.multiply(Ye.matrixWorld)),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.updateMatrixWorld(!0),Ue.projectionMatrix.copy(Ye.projectionMatrix),Ue.projectionMatrixInverse.copy(Ye.projectionMatrixInverse),Ue.isPerspectiveCamera&&(Ue.fov=Lf*2*Math.atan(1/Ue.projectionMatrix.elements[5]),Ue.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(x===null&&y===null))return c},this.setFoveation=function(Ue){c=Ue,x!==null&&(x.fixedFoveation=Ue),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=Ue)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(I)};let Ge=null;function Rn(Ue,Ye){if(u=Ye.getViewerPose(h||a),S=Ye,u!==null){let zt=u.views;y!==null&&(e.setRenderTargetFramebuffer(z,y.framebuffer),e.setRenderTarget(z));let We=!1;zt.length!==I.cameras.length&&(I.cameras.length=0,We=!0);for(let In=0;In<zt.length;In++){let Pt=zt[In],cn=null;if(y!==null)cn=y.getViewport(Pt);else{let ot=v.getViewSubImage(x,Pt);cn=ot.viewport,In===0&&(e.setRenderTargetTextures(z,ot.colorTexture,x.ignoreDepthValues?void 0:ot.depthStencilTexture),e.setRenderTarget(z))}let Pe=B[In];Pe===void 0&&(Pe=new Wr,Pe.layers.enable(In),Pe.viewport=new ei,B[In]=Pe),Pe.matrix.fromArray(Pt.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Pt.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(cn.x,cn.y,cn.width,cn.height),In===0&&(I.matrix.copy(Pe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),We===!0&&I.cameras.push(Pe)}let en=r.enabledFeatures;if(en&&en.includes("depth-sensing")){let In=v.getDepthInformation(zt[0]);In&&In.isValid&&In.texture&&A.init(e,In,r.renderState)}}for(let zt=0;zt<U.length;zt++){let We=L[zt],en=U[zt];We!==null&&en!==void 0&&en.update(We,Ye,h||a)}Ge&&Ge(Ue,Ye),Ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ye}),S=null}let Sn=new nx;Sn.setAnimationLoop(Rn),this.setAnimationLoop=function(Ue){Ge=Ue},this.dispose=function(){}}},Pl=new fs,mE=new ui;function gE(i,e){function t(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function n(_,f){f.color.getRGB(_.fogColor.value,ym(i)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function r(_,f,z,U,L){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(_,f):f.isMeshToonMaterial?(s(_,f),v(_,f)):f.isMeshPhongMaterial?(s(_,f),u(_,f)):f.isMeshStandardMaterial?(s(_,f),x(_,f),f.isMeshPhysicalMaterial&&y(_,f,L)):f.isMeshMatcapMaterial?(s(_,f),S(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),A(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(a(_,f),f.isLineDashedMaterial&&o(_,f)):f.isPointsMaterial?c(_,f,z,U):f.isSpriteMaterial?h(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,t(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===rr&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,t(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===rr&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,t(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,t(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);let z=e.get(f),U=z.envMap,L=z.envMapRotation;U&&(_.envMap.value=U,Pl.copy(L),Pl.x*=-1,Pl.y*=-1,Pl.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Pl.y*=-1,Pl.z*=-1),_.envMapRotation.value.setFromMatrix4(mE.makeRotationFromEuler(Pl)),_.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,_.aoMapTransform))}function a(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform))}function o(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function c(_,f,z,U){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*z,_.scale.value=U*.5,f.map&&(_.map.value=f.map,t(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function h(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function u(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function v(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function x(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function y(_,f,z){_.ior.value=f.ior,f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===rr&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=z.texture,_.transmissionSamplerSize.value.set(z.width,z.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,_.specularIntensityMapTransform))}function S(_,f){f.matcap&&(_.matcap.value=f.matcap)}function A(_,f){let z=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(z.matrixWorld),_.nearDistance.value=z.shadow.camera.near,_.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function vE(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(z,U){let L=U.program;n.uniformBlockBinding(z,L)}function h(z,U){let L=r[z.id];L===void 0&&(S(z),L=u(z),r[z.id]=L,z.addEventListener("dispose",_));let ee=U.program;n.updateUBOMapping(z,ee);let W=e.render.frame;s[z.id]!==W&&(x(z),s[z.id]=W)}function u(z){let U=v();z.__bindingPointIndex=U;let L=i.createBuffer(),ee=z.__size,W=z.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,ee,W),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,U,L),L}function v(){for(let z=0;z<o;z++)if(a.indexOf(z)===-1)return a.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(z){let U=r[z.id],L=z.uniforms,ee=z.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let W=0,Q=L.length;W<Q;W++){let ne=Array.isArray(L[W])?L[W]:[L[W]];for(let B=0,I=ne.length;B<I;B++){let Z=ne[B];if(y(Z,W,B,ee)===!0){let Ae=Z.__offset,me=Array.isArray(Z.value)?Z.value:[Z.value],be=0;for(let J=0;J<me.length;J++){let Te=me[J],it=A(Te);typeof Te=="number"||typeof Te=="boolean"?(Z.__data[0]=Te,i.bufferSubData(i.UNIFORM_BUFFER,Ae+be,Z.__data)):Te.isMatrix3?(Z.__data[0]=Te.elements[0],Z.__data[1]=Te.elements[1],Z.__data[2]=Te.elements[2],Z.__data[3]=0,Z.__data[4]=Te.elements[3],Z.__data[5]=Te.elements[4],Z.__data[6]=Te.elements[5],Z.__data[7]=0,Z.__data[8]=Te.elements[6],Z.__data[9]=Te.elements[7],Z.__data[10]=Te.elements[8],Z.__data[11]=0):(Te.toArray(Z.__data,be),be+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Ae,Z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function y(z,U,L,ee){let W=z.value,Q=U+"_"+L;if(ee[Q]===void 0)return typeof W=="number"||typeof W=="boolean"?ee[Q]=W:ee[Q]=W.clone(),!0;{let ne=ee[Q];if(typeof W=="number"||typeof W=="boolean"){if(ne!==W)return ee[Q]=W,!0}else if(ne.equals(W)===!1)return ne.copy(W),!0}return!1}function S(z){let U=z.uniforms,L=0,ee=16;for(let Q=0,ne=U.length;Q<ne;Q++){let B=Array.isArray(U[Q])?U[Q]:[U[Q]];for(let I=0,Z=B.length;I<Z;I++){let Ae=B[I],me=Array.isArray(Ae.value)?Ae.value:[Ae.value];for(let be=0,J=me.length;be<J;be++){let Te=me[be],it=A(Te),Ee=L%ee,ht=Ee%it.boundary,Et=Ee+ht;L+=ht,Et!==0&&ee-Et<it.storage&&(L+=ee-Et),Ae.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),Ae.__offset=L,L+=it.storage}}}let W=L%ee;return W>0&&(L+=ee-W),z.__size=L,z.__cache={},this}function A(z){let U={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(U.boundary=4,U.storage=4):z.isVector2?(U.boundary=8,U.storage=8):z.isVector3||z.isColor?(U.boundary=16,U.storage=12):z.isVector4?(U.boundary=16,U.storage=16):z.isMatrix3?(U.boundary=48,U.storage=48):z.isMatrix4?(U.boundary=64,U.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),U}function _(z){let U=z.target;U.removeEventListener("dispose",_);let L=a.indexOf(U.__bindingPointIndex);a.splice(L,1),i.deleteBuffer(r[U.id]),delete r[U.id],delete s[U.id]}function f(){for(let z in r)i.deleteBuffer(r[z]);a=[],r={},s={}}return{bind:c,update:h,dispose:f}}var rp=class{constructor(e={}){let{canvas:t=Sv(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let S=new Uint32Array(4),A=new Int32Array(4),_=null,f=null,z=[],U=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gi,this.toneMapping=fa,this.toneMappingExposure=1;let L=this,ee=!1,W=0,Q=0,ne=null,B=-1,I=null,Z=new ei,Ae=new ei,me=null,be=new ln(0),J=0,Te=t.width,it=t.height,Ee=1,ht=null,Et=null,Ge=new ei(0,0,Te,it),Rn=new ei(0,0,Te,it),Sn=!1,Ue=new Rc,Ye=!1,zt=!1,We=new ui,en=new ui,In=new X,Pt=new ei,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function ot(){return ne===null?Ee:1}let H=n;function Nt(D,ue){return t.getContext(D,ue)}try{let D={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",xt,!1),t.addEventListener("webglcontextcreationerror",It,!1),H===null){let ue="webgl2";if(H=Nt(ue,D),H===null)throw Nt(ue)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let lt,Dt,mt,wn,Bt,k,R,he,we,$e,Ce,$t,gt,Ht,Xn,et,ce,_n,Tn,He,qt,un,An,le;function At(){lt=new Ub(H),lt.init(),un=new hE(H,lt),Dt=new Rb(H,lt,e,un),mt=new cE(H,lt),Dt.reverseDepthBuffer&&x&&mt.buffers.depth.setReversed(!0),wn=new Bb(H),Bt=new $S,k=new uE(H,lt,mt,Bt,Dt,un,wn),R=new Pb(L),he=new Db(L),we=new W2(H),An=new Tb(H,we),$e=new Fb(H,we,wn,An),Ce=new kb(H,$e,we,wn),Tn=new zb(H,Dt,k),et=new Cb(Bt),$t=new KS(L,R,he,lt,Dt,An,et),gt=new gE(L,Bt),Ht=new QS,Xn=new rE(lt),_n=new wb(L,R,he,mt,Ce,y,c),ce=new oE(L,Ce,Dt),le=new vE(H,wn,Dt,mt),He=new Ab(H,lt,wn),qt=new Nb(H,lt,wn),wn.programs=$t.programs,L.capabilities=Dt,L.extensions=lt,L.properties=Bt,L.renderLists=Ht,L.shadowMap=ce,L.state=mt,L.info=wn}At();let Ie=new zm(L,H);this.xr=Ie,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let D=lt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=lt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(D){D!==void 0&&(Ee=D,this.setSize(Te,it,!1))},this.getSize=function(D){return D.set(Te,it)},this.setSize=function(D,ue,xe=!0){if(Ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Te=D,it=ue,t.width=Math.floor(D*Ee),t.height=Math.floor(ue*Ee),xe===!0&&(t.style.width=D+"px",t.style.height=ue+"px"),this.setViewport(0,0,D,ue)},this.getDrawingBufferSize=function(D){return D.set(Te*Ee,it*Ee).floor()},this.setDrawingBufferSize=function(D,ue,xe){Te=D,it=ue,Ee=xe,t.width=Math.floor(D*xe),t.height=Math.floor(ue*xe),this.setViewport(0,0,D,ue)},this.getCurrentViewport=function(D){return D.copy(Z)},this.getViewport=function(D){return D.copy(Ge)},this.setViewport=function(D,ue,xe,ve){D.isVector4?Ge.set(D.x,D.y,D.z,D.w):Ge.set(D,ue,xe,ve),mt.viewport(Z.copy(Ge).multiplyScalar(Ee).round())},this.getScissor=function(D){return D.copy(Rn)},this.setScissor=function(D,ue,xe,ve){D.isVector4?Rn.set(D.x,D.y,D.z,D.w):Rn.set(D,ue,xe,ve),mt.scissor(Ae.copy(Rn).multiplyScalar(Ee).round())},this.getScissorTest=function(){return Sn},this.setScissorTest=function(D){mt.setScissorTest(Sn=D)},this.setOpaqueSort=function(D){ht=D},this.setTransparentSort=function(D){Et=D},this.getClearColor=function(D){return D.copy(_n.getClearColor())},this.setClearColor=function(){_n.setClearColor.apply(_n,arguments)},this.getClearAlpha=function(){return _n.getClearAlpha()},this.setClearAlpha=function(){_n.setClearAlpha.apply(_n,arguments)},this.clear=function(D=!0,ue=!0,xe=!0){let ve=0;if(D){let j=!1;if(ne!==null){let Qe=ne.texture.format;j=Qe===Ad||Qe===Td||Qe===wd}if(j){let Qe=ne.texture.type,Rt=Qe===wa||Qe===qo||Qe===Nc||Qe===Tl||Qe===Sd||Qe===Ed,Gt=_n.getClearColor(),_t=_n.getClearAlpha(),Zt=Gt.r,sn=Gt.g,Wt=Gt.b;Rt?(S[0]=Zt,S[1]=sn,S[2]=Wt,S[3]=_t,H.clearBufferuiv(H.COLOR,0,S)):(A[0]=Zt,A[1]=sn,A[2]=Wt,A[3]=_t,H.clearBufferiv(H.COLOR,0,A))}else ve|=H.COLOR_BUFFER_BIT}ue&&(ve|=H.DEPTH_BUFFER_BIT),xe&&(ve|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",It,!1),_n.dispose(),Ht.dispose(),Xn.dispose(),Bt.dispose(),R.dispose(),he.dispose(),Ce.dispose(),An.dispose(),le.dispose(),$t.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",Hs),Ie.removeEventListener("sessionend",Ts),hr.stop()};function qe(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),ee=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),ee=!1;let D=wn.autoReset,ue=ce.enabled,xe=ce.autoUpdate,ve=ce.needsUpdate,j=ce.type;At(),wn.autoReset=D,ce.enabled=ue,ce.autoUpdate=xe,ce.needsUpdate=ve,ce.type=j}function It(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Un(D){let ue=D.target;ue.removeEventListener("dispose",Un),Zn(ue)}function Zn(D){hi(D),Bt.remove(D)}function hi(D){let ue=Bt.get(D).programs;ue!==void 0&&(ue.forEach(function(xe){$t.releaseProgram(xe)}),D.isShaderMaterial&&$t.releaseShaderCache(D))}this.renderBufferDirect=function(D,ue,xe,ve,j,Qe){ue===null&&(ue=cn);let Rt=j.isMesh&&j.matrixWorld.determinant()<0,Gt=lo(D,ue,xe,ve,j);mt.setMaterial(ve,Rt);let _t=xe.index,Zt=1;if(ve.wireframe===!0){if(_t=$e.getWireframeAttribute(xe),_t===void 0)return;Zt=2}let sn=xe.drawRange,Wt=xe.attributes.position,Xt=sn.start*Zt,dt=(sn.start+sn.count)*Zt;Qe!==null&&(Xt=Math.max(Xt,Qe.start*Zt),dt=Math.min(dt,(Qe.start+Qe.count)*Zt)),_t!==null?(Xt=Math.max(Xt,0),dt=Math.min(dt,_t.count)):Wt!=null&&(Xt=Math.max(Xt,0),dt=Math.min(dt,Wt.count));let st=dt-Xt;if(st<0||st===1/0)return;An.setup(j,ve,Gt,xe,_t);let On,pn=He;if(_t!==null&&(On=we.get(_t),pn=qt,pn.setIndex(On)),j.isMesh)ve.wireframe===!0?(mt.setLineWidth(ve.wireframeLinewidth*ot()),pn.setMode(H.LINES)):pn.setMode(H.TRIANGLES);else if(j.isLine){let Vt=ve.linewidth;Vt===void 0&&(Vt=1),mt.setLineWidth(Vt*ot()),j.isLineSegments?pn.setMode(H.LINES):j.isLineLoop?pn.setMode(H.LINE_LOOP):pn.setMode(H.LINE_STRIP)}else j.isPoints?pn.setMode(H.POINTS):j.isSprite&&pn.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)pn.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))pn.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Vt=j._multiDrawStarts,wi=j._multiDrawCounts,Yn=j._multiDrawCount,qi=_t?we.get(_t).bytesPerElement:1,ns=Bt.get(ve).currentProgram.getUniforms();for(let Xi=0;Xi<Yn;Xi++)ns.setValue(H,"_gl_DrawID",Xi),pn.render(Vt[Xi]/qi,wi[Xi])}else if(j.isInstancedMesh)pn.renderInstances(Xt,st,j.count);else if(xe.isInstancedBufferGeometry){let Vt=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,wi=Math.min(xe.instanceCount,Vt);pn.renderInstances(Xt,st,wi)}else pn.render(Xt,st)};function rn(D,ue,xe){D.transparent===!0&&D.side===ji&&D.forceSinglePass===!1?(D.side=rr,D.needsUpdate=!0,As(D,ue,xe),D.side=la,D.needsUpdate=!0,As(D,ue,xe),D.side=ji):As(D,ue,xe)}this.compile=function(D,ue,xe=null){xe===null&&(xe=D),f=Xn.get(xe),f.init(ue),U.push(f),xe.traverseVisible(function(j){j.isLight&&j.layers.test(ue.layers)&&(f.pushLight(j),j.castShadow&&f.pushShadow(j))}),D!==xe&&D.traverseVisible(function(j){j.isLight&&j.layers.test(ue.layers)&&(f.pushLight(j),j.castShadow&&f.pushShadow(j))}),f.setupLights();let ve=new Set;return D.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Qe=j.material;if(Qe)if(Array.isArray(Qe))for(let Rt=0;Rt<Qe.length;Rt++){let Gt=Qe[Rt];rn(Gt,xe,j),ve.add(Gt)}else rn(Qe,xe,j),ve.add(Qe)}),U.pop(),f=null,ve},this.compileAsync=function(D,ue,xe=null){let ve=this.compile(D,ue,xe);return new Promise(j=>{function Qe(){if(ve.forEach(function(Rt){Bt.get(Rt).currentProgram.isReady()&&ve.delete(Rt)}),ve.size===0){j(D);return}setTimeout(Qe,10)}lt.get("KHR_parallel_shader_compile")!==null?Qe():setTimeout(Qe,10)})};let Di=null;function ki(D){Di&&Di(D)}function Hs(){hr.stop()}function Ts(){hr.start()}let hr=new nx;hr.setAnimationLoop(ki),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(D){Di=D,Ie.setAnimationLoop(D),D===null?hr.stop():hr.start()},Ie.addEventListener("sessionstart",Hs),Ie.addEventListener("sessionend",Ts),this.render=function(D,ue){if(ue!==void 0&&ue.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ee===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ue.parent===null&&ue.matrixWorldAutoUpdate===!0&&ue.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(ue),ue=Ie.getCamera()),D.isScene===!0&&D.onBeforeRender(L,D,ue,ne),f=Xn.get(D,U.length),f.init(ue),U.push(f),en.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),Ue.setFromProjectionMatrix(en),zt=this.localClippingEnabled,Ye=et.init(this.clippingPlanes,zt),_=Ht.get(D,z.length),_.init(),z.push(_),Ie.enabled===!0&&Ie.isPresenting===!0){let Qe=L.xr.getDepthSensingMesh();Qe!==null&&ao(Qe,ue,-1/0,L.sortObjects)}ao(D,ue,0,L.sortObjects),_.finish(),L.sortObjects===!0&&_.sort(ht,Et),Pe=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Pe&&_n.addToRenderList(_,D),this.info.render.frame++,Ye===!0&&et.beginShadows();let xe=f.state.shadowsArray;ce.render(xe,D,ue),Ye===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let ve=_.opaque,j=_.transmissive;if(f.setupLights(),ue.isArrayCamera){let Qe=ue.cameras;if(j.length>0)for(let Rt=0,Gt=Qe.length;Rt<Gt;Rt++){let _t=Qe[Rt];Xo(ve,j,D,_t)}Pe&&_n.render(D);for(let Rt=0,Gt=Qe.length;Rt<Gt;Rt++){let _t=Qe[Rt];Ra(_,D,_t,_t.viewport)}}else j.length>0&&Xo(ve,j,D,ue),Pe&&_n.render(D),Ra(_,D,ue);ne!==null&&(k.updateMultisampleRenderTarget(ne),k.updateRenderTargetMipmap(ne)),D.isScene===!0&&D.onAfterRender(L,D,ue),An.resetDefaultState(),B=-1,I=null,U.pop(),U.length>0?(f=U[U.length-1],Ye===!0&&et.setGlobalState(L.clippingPlanes,f.state.camera)):f=null,z.pop(),z.length>0?_=z[z.length-1]:_=null};function ao(D,ue,xe,ve){if(D.visible===!1)return;if(D.layers.test(ue.layers)){if(D.isGroup)xe=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ue);else if(D.isLight)f.pushLight(D),D.castShadow&&f.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Ue.intersectsSprite(D)){ve&&Pt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(en);let Rt=Ce.update(D),Gt=D.material;Gt.visible&&_.push(D,Rt,Gt,xe,Pt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Ue.intersectsObject(D))){let Rt=Ce.update(D),Gt=D.material;if(ve&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Pt.copy(D.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Pt.copy(Rt.boundingSphere.center)),Pt.applyMatrix4(D.matrixWorld).applyMatrix4(en)),Array.isArray(Gt)){let _t=Rt.groups;for(let Zt=0,sn=_t.length;Zt<sn;Zt++){let Wt=_t[Zt],Xt=Gt[Wt.materialIndex];Xt&&Xt.visible&&_.push(D,Rt,Xt,xe,Pt.z,Wt)}}else Gt.visible&&_.push(D,Rt,Gt,xe,Pt.z,null)}}let Qe=D.children;for(let Rt=0,Gt=Qe.length;Rt<Gt;Rt++)ao(Qe[Rt],ue,xe,ve)}function Ra(D,ue,xe,ve){let j=D.opaque,Qe=D.transmissive,Rt=D.transparent;f.setupLightsView(xe),Ye===!0&&et.setGlobalState(L.clippingPlanes,xe),ve&&mt.viewport(Z.copy(ve)),j.length>0&&ft(j,ue,xe),Qe.length>0&&ft(Qe,ue,xe),Rt.length>0&&ft(Rt,ue,xe),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Xo(D,ue,xe,ve){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ve.id]===void 0&&(f.state.transmissionRenderTarget[ve.id]=new ir(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Dr:wa,minFilter:Wo,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ci.workingColorSpace}));let Qe=f.state.transmissionRenderTarget[ve.id],Rt=ve.viewport||Z;Qe.setSize(Rt.z,Rt.w);let Gt=L.getRenderTarget();L.setRenderTarget(Qe),L.getClearColor(be),J=L.getClearAlpha(),J<1&&L.setClearColor(16777215,.5),L.clear(),Pe&&_n.render(xe);let _t=L.toneMapping;L.toneMapping=fa;let Zt=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),f.setupLightsView(ve),Ye===!0&&et.setGlobalState(L.clippingPlanes,ve),ft(D,xe,ve),k.updateMultisampleRenderTarget(Qe),k.updateRenderTargetMipmap(Qe),lt.has("WEBGL_multisampled_render_to_texture")===!1){let sn=!1;for(let Wt=0,Xt=ue.length;Wt<Xt;Wt++){let dt=ue[Wt],st=dt.object,On=dt.geometry,pn=dt.material,Vt=dt.group;if(pn.side===ji&&st.layers.test(ve.layers)){let wi=pn.side;pn.side=rr,pn.needsUpdate=!0,oo(st,xe,ve,On,pn,Vt),pn.side=wi,pn.needsUpdate=!0,sn=!0}}sn===!0&&(k.updateMultisampleRenderTarget(Qe),k.updateRenderTargetMipmap(Qe))}L.setRenderTarget(Gt),L.setClearColor(be,J),Zt!==void 0&&(ve.viewport=Zt),L.toneMapping=_t}function ft(D,ue,xe){let ve=ue.isScene===!0?ue.overrideMaterial:null;for(let j=0,Qe=D.length;j<Qe;j++){let Rt=D[j],Gt=Rt.object,_t=Rt.geometry,Zt=ve===null?Rt.material:ve,sn=Rt.group;Gt.layers.test(xe.layers)&&oo(Gt,ue,xe,_t,Zt,sn)}}function oo(D,ue,xe,ve,j,Qe){D.onBeforeRender(L,ue,xe,ve,j,Qe),D.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),j.onBeforeRender(L,ue,xe,ve,D,Qe),j.transparent===!0&&j.side===ji&&j.forceSinglePass===!1?(j.side=rr,j.needsUpdate=!0,L.renderBufferDirect(xe,ue,ve,j,D,Qe),j.side=la,j.needsUpdate=!0,L.renderBufferDirect(xe,ue,ve,j,D,Qe),j.side=ji):L.renderBufferDirect(xe,ue,ve,j,D,Qe),D.onAfterRender(L,ue,xe,ve,j,Qe)}function As(D,ue,xe){ue.isScene!==!0&&(ue=cn);let ve=Bt.get(D),j=f.state.lights,Qe=f.state.shadowsArray,Rt=j.state.version,Gt=$t.getParameters(D,j.state,Qe,ue,xe),_t=$t.getProgramCacheKey(Gt),Zt=ve.programs;ve.environment=D.isMeshStandardMaterial?ue.environment:null,ve.fog=ue.fog,ve.envMap=(D.isMeshStandardMaterial?he:R).get(D.envMap||ve.environment),ve.envMapRotation=ve.environment!==null&&D.envMap===null?ue.environmentRotation:D.envMapRotation,Zt===void 0&&(D.addEventListener("dispose",Un),Zt=new Map,ve.programs=Zt);let sn=Zt.get(_t);if(sn!==void 0){if(ve.currentProgram===sn&&ve.lightsStateVersion===Rt)return Js(D,Gt),sn}else Gt.uniforms=$t.getUniforms(D),D.onBeforeCompile(Gt,L),sn=$t.acquireProgram(Gt,_t),Zt.set(_t,sn),ve.uniforms=Gt.uniforms;let Wt=ve.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Wt.clippingPlanes=et.uniform),Js(D,Gt),ve.needsLights=Ca(D),ve.lightsStateVersion=Rt,ve.needsLights&&(Wt.ambientLightColor.value=j.state.ambient,Wt.lightProbe.value=j.state.probe,Wt.directionalLights.value=j.state.directional,Wt.directionalLightShadows.value=j.state.directionalShadow,Wt.spotLights.value=j.state.spot,Wt.spotLightShadows.value=j.state.spotShadow,Wt.rectAreaLights.value=j.state.rectArea,Wt.ltc_1.value=j.state.rectAreaLTC1,Wt.ltc_2.value=j.state.rectAreaLTC2,Wt.pointLights.value=j.state.point,Wt.pointLightShadows.value=j.state.pointShadow,Wt.hemisphereLights.value=j.state.hemi,Wt.directionalShadowMap.value=j.state.directionalShadowMap,Wt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Wt.spotShadowMap.value=j.state.spotShadowMap,Wt.spotLightMatrix.value=j.state.spotLightMatrix,Wt.spotLightMap.value=j.state.spotLightMap,Wt.pointShadowMap.value=j.state.pointShadowMap,Wt.pointShadowMatrix.value=j.state.pointShadowMatrix),ve.currentProgram=sn,ve.uniformsList=null,sn}function $s(D){if(D.uniformsList===null){let ue=D.currentProgram.getUniforms();D.uniformsList=kc.seqWithValue(ue.seq,D.uniforms)}return D.uniformsList}function Js(D,ue){let xe=Bt.get(D);xe.outputColorSpace=ue.outputColorSpace,xe.batching=ue.batching,xe.batchingColor=ue.batchingColor,xe.instancing=ue.instancing,xe.instancingColor=ue.instancingColor,xe.instancingMorph=ue.instancingMorph,xe.skinning=ue.skinning,xe.morphTargets=ue.morphTargets,xe.morphNormals=ue.morphNormals,xe.morphColors=ue.morphColors,xe.morphTargetsCount=ue.morphTargetsCount,xe.numClippingPlanes=ue.numClippingPlanes,xe.numIntersection=ue.numClipIntersection,xe.vertexAlphas=ue.vertexAlphas,xe.vertexTangents=ue.vertexTangents,xe.toneMapping=ue.toneMapping}function lo(D,ue,xe,ve,j){ue.isScene!==!0&&(ue=cn),k.resetTextureUnits();let Qe=ue.fog,Rt=ve.isMeshStandardMaterial?ue.environment:null,Gt=ne===null?L.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:vl,_t=(ve.isMeshStandardMaterial?he:R).get(ve.envMap||Rt),Zt=ve.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,sn=!!xe.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),Wt=!!xe.morphAttributes.position,Xt=!!xe.morphAttributes.normal,dt=!!xe.morphAttributes.color,st=fa;ve.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(st=L.toneMapping);let On=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,pn=On!==void 0?On.length:0,Vt=Bt.get(ve),wi=f.state.lights;if(Ye===!0&&(zt===!0||D!==I)){let pi=D===I&&ve.id===B;et.setState(ve,D,pi)}let Yn=!1;ve.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==wi.state.version||Vt.outputColorSpace!==Gt||j.isBatchedMesh&&Vt.batching===!1||!j.isBatchedMesh&&Vt.batching===!0||j.isBatchedMesh&&Vt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Vt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Vt.instancing===!1||!j.isInstancedMesh&&Vt.instancing===!0||j.isSkinnedMesh&&Vt.skinning===!1||!j.isSkinnedMesh&&Vt.skinning===!0||j.isInstancedMesh&&Vt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Vt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Vt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Vt.instancingMorph===!1&&j.morphTexture!==null||Vt.envMap!==_t||ve.fog===!0&&Vt.fog!==Qe||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==et.numPlanes||Vt.numIntersection!==et.numIntersection)||Vt.vertexAlphas!==Zt||Vt.vertexTangents!==sn||Vt.morphTargets!==Wt||Vt.morphNormals!==Xt||Vt.morphColors!==dt||Vt.toneMapping!==st||Vt.morphTargetsCount!==pn)&&(Yn=!0):(Yn=!0,Vt.__version=ve.version);let qi=Vt.currentProgram;Yn===!0&&(qi=As(ve,ue,j));let ns=!1,Xi=!1,Fr=!1,Si=qi.getUniforms(),Nr=Vt.uniforms;if(mt.useProgram(qi.program)&&(ns=!0,Xi=!0,Fr=!0),ve.id!==B&&(B=ve.id,Xi=!0),ns||I!==D){mt.buffers.depth.getReversed()?(We.copy(D.projectionMatrix),wv(We),Tv(We),Si.setValue(H,"projectionMatrix",We)):Si.setValue(H,"projectionMatrix",D.projectionMatrix),Si.setValue(H,"viewMatrix",D.matrixWorldInverse);let Zi=Si.map.cameraPosition;Zi!==void 0&&Zi.setValue(H,In.setFromMatrixPosition(D.matrixWorld)),Dt.logarithmicDepthBuffer&&Si.setValue(H,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&Si.setValue(H,"isOrthographic",D.isOrthographicCamera===!0),I!==D&&(I=D,Xi=!0,Fr=!0)}if(j.isSkinnedMesh){Si.setOptional(H,j,"bindMatrix"),Si.setOptional(H,j,"bindMatrixInverse");let pi=j.skeleton;pi&&(pi.boneTexture===null&&pi.computeBoneTexture(),Si.setValue(H,"boneTexture",pi.boneTexture,k))}j.isBatchedMesh&&(Si.setOptional(H,j,"batchingTexture"),Si.setValue(H,"batchingTexture",j._matricesTexture,k),Si.setOptional(H,j,"batchingIdTexture"),Si.setValue(H,"batchingIdTexture",j._indirectTexture,k),Si.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&Si.setValue(H,"batchingColorTexture",j._colorsTexture,k));let Br=xe.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&Tn.update(j,xe,qi),(Xi||Vt.receiveShadow!==j.receiveShadow)&&(Vt.receiveShadow=j.receiveShadow,Si.setValue(H,"receiveShadow",j.receiveShadow)),ve.isMeshGouraudMaterial&&ve.envMap!==null&&(Nr.envMap.value=_t,Nr.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),ve.isMeshStandardMaterial&&ve.envMap===null&&ue.environment!==null&&(Nr.envMapIntensity.value=ue.environmentIntensity),Xi&&(Si.setValue(H,"toneMappingExposure",L.toneMappingExposure),Vt.needsLights&&co(Nr,Fr),Qe&&ve.fog===!0&&gt.refreshFogUniforms(Nr,Qe),gt.refreshMaterialUniforms(Nr,ve,Ee,it,f.state.transmissionRenderTarget[D.id]),kc.upload(H,$s(Vt),Nr,k)),ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(kc.upload(H,$s(Vt),Nr,k),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&Si.setValue(H,"center",j.center),Si.setValue(H,"modelViewMatrix",j.modelViewMatrix),Si.setValue(H,"normalMatrix",j.normalMatrix),Si.setValue(H,"modelMatrix",j.matrixWorld),ve.isShaderMaterial||ve.isRawShaderMaterial){let pi=ve.uniformsGroups;for(let Zi=0,Ui=pi.length;Zi<Ui;Zi++){let Yi=pi[Zi];le.update(Yi,qi),le.bind(Yi,qi)}}return qi}function co(D,ue){D.ambientLightColor.needsUpdate=ue,D.lightProbe.needsUpdate=ue,D.directionalLights.needsUpdate=ue,D.directionalLightShadows.needsUpdate=ue,D.pointLights.needsUpdate=ue,D.pointLightShadows.needsUpdate=ue,D.spotLights.needsUpdate=ue,D.spotLightShadows.needsUpdate=ue,D.rectAreaLights.needsUpdate=ue,D.hemisphereLights.needsUpdate=ue}function Ca(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(D,ue,xe){Bt.get(D.texture).__webglTexture=ue,Bt.get(D.depthTexture).__webglTexture=xe;let ve=Bt.get(D);ve.__hasExternalTextures=!0,ve.__autoAllocateDepthBuffer=xe===void 0,ve.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ve.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,ue){let xe=Bt.get(D);xe.__webglFramebuffer=ue,xe.__useDefaultFramebuffer=ue===void 0},this.setRenderTarget=function(D,ue=0,xe=0){ne=D,W=ue,Q=xe;let ve=!0,j=null,Qe=!1,Rt=!1;if(D){let _t=Bt.get(D);if(_t.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(H.FRAMEBUFFER,null),ve=!1;else if(_t.__webglFramebuffer===void 0)k.setupRenderTarget(D);else if(_t.__hasExternalTextures)k.rebindTextures(D,Bt.get(D.texture).__webglTexture,Bt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Wt=D.depthTexture;if(_t.__boundDepthTexture!==Wt){if(Wt!==null&&Bt.has(Wt)&&(D.width!==Wt.image.width||D.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(D)}}let Zt=D.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Rt=!0);let sn=Bt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(sn[ue])?j=sn[ue][xe]:j=sn[ue],Qe=!0):D.samples>0&&k.useMultisampledRTT(D)===!1?j=Bt.get(D).__webglMultisampledFramebuffer:Array.isArray(sn)?j=sn[xe]:j=sn,Z.copy(D.viewport),Ae.copy(D.scissor),me=D.scissorTest}else Z.copy(Ge).multiplyScalar(Ee).floor(),Ae.copy(Rn).multiplyScalar(Ee).floor(),me=Sn;if(mt.bindFramebuffer(H.FRAMEBUFFER,j)&&ve&&mt.drawBuffers(D,j),mt.viewport(Z),mt.scissor(Ae),mt.setScissorTest(me),Qe){let _t=Bt.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_t.__webglTexture,xe)}else if(Rt){let _t=Bt.get(D.texture),Zt=ue||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,_t.__webglTexture,xe||0,Zt)}B=-1},this.readRenderTargetPixels=function(D,ue,xe,ve,j,Qe,Rt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Bt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Rt!==void 0&&(Gt=Gt[Rt]),Gt){mt.bindFramebuffer(H.FRAMEBUFFER,Gt);try{let _t=D.texture,Zt=_t.format,sn=_t.type;if(!Dt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(sn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ue>=0&&ue<=D.width-ve&&xe>=0&&xe<=D.height-j&&H.readPixels(ue,xe,ve,j,un.convert(Zt),un.convert(sn),Qe)}finally{let _t=ne!==null?Bt.get(ne).__webglFramebuffer:null;mt.bindFramebuffer(H.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(D,ue,xe,ve,j,Qe,Rt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Bt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Rt!==void 0&&(Gt=Gt[Rt]),Gt){let _t=D.texture,Zt=_t.format,sn=_t.type;if(!Dt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(sn))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ue>=0&&ue<=D.width-ve&&xe>=0&&xe<=D.height-j){mt.bindFramebuffer(H.FRAMEBUFFER,Gt);let Wt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Wt),H.bufferData(H.PIXEL_PACK_BUFFER,Qe.byteLength,H.STREAM_READ),H.readPixels(ue,xe,ve,j,un.convert(Zt),un.convert(sn),0);let Xt=ne!==null?Bt.get(ne).__webglFramebuffer:null;mt.bindFramebuffer(H.FRAMEBUFFER,Xt);let dt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ev(H,dt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Wt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Qe),H.deleteBuffer(Wt),H.deleteSync(dt),Qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,ue=null,xe=0){D.isTexture!==!0&&(Al("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ue=arguments[0]||null,D=arguments[1]);let ve=Math.pow(2,-xe),j=Math.floor(D.image.width*ve),Qe=Math.floor(D.image.height*ve),Rt=ue!==null?ue.x:0,Gt=ue!==null?ue.y:0;k.setTexture2D(D,0),H.copyTexSubImage2D(H.TEXTURE_2D,xe,0,0,Rt,Gt,j,Qe),mt.unbindTexture()};let Zo=H.createFramebuffer(),Pa=H.createFramebuffer();this.copyTextureToTexture=function(D,ue,xe=null,ve=null,j=0,Qe=null){D.isTexture!==!0&&(Al("WebGLRenderer: copyTextureToTexture function signature has changed."),ve=arguments[0]||null,D=arguments[1],ue=arguments[2],Qe=arguments[3]||0,xe=null),Qe===null&&(j!==0?(Al("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Qe=j,j=0):Qe=0);let Rt,Gt,_t,Zt,sn,Wt,Xt,dt,st,On=D.isCompressedTexture?D.mipmaps[Qe]:D.image;if(xe!==null)Rt=xe.max.x-xe.min.x,Gt=xe.max.y-xe.min.y,_t=xe.isBox3?xe.max.z-xe.min.z:1,Zt=xe.min.x,sn=xe.min.y,Wt=xe.isBox3?xe.min.z:0;else{let Br=Math.pow(2,-j);Rt=Math.floor(On.width*Br),Gt=Math.floor(On.height*Br),D.isDataArrayTexture?_t=On.depth:D.isData3DTexture?_t=Math.floor(On.depth*Br):_t=1,Zt=0,sn=0,Wt=0}ve!==null?(Xt=ve.x,dt=ve.y,st=ve.z):(Xt=0,dt=0,st=0);let pn=un.convert(ue.format),Vt=un.convert(ue.type),wi;ue.isData3DTexture?(k.setTexture3D(ue,0),wi=H.TEXTURE_3D):ue.isDataArrayTexture||ue.isCompressedArrayTexture?(k.setTexture2DArray(ue,0),wi=H.TEXTURE_2D_ARRAY):(k.setTexture2D(ue,0),wi=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,ue.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,ue.unpackAlignment);let Yn=H.getParameter(H.UNPACK_ROW_LENGTH),qi=H.getParameter(H.UNPACK_IMAGE_HEIGHT),ns=H.getParameter(H.UNPACK_SKIP_PIXELS),Xi=H.getParameter(H.UNPACK_SKIP_ROWS),Fr=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,On.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,On.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Zt),H.pixelStorei(H.UNPACK_SKIP_ROWS,sn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Wt);let Si=D.isDataArrayTexture||D.isData3DTexture,Nr=ue.isDataArrayTexture||ue.isData3DTexture;if(D.isDepthTexture){let Br=Bt.get(D),pi=Bt.get(ue),Zi=Bt.get(Br.__renderTarget),Ui=Bt.get(pi.__renderTarget);mt.bindFramebuffer(H.READ_FRAMEBUFFER,Zi.__webglFramebuffer),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ui.__webglFramebuffer);for(let Yi=0;Yi<_t;Yi++)Si&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(D).__webglTexture,j,Wt+Yi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(ue).__webglTexture,Qe,st+Yi)),H.blitFramebuffer(Zt,sn,Rt,Gt,Xt,dt,Rt,Gt,H.DEPTH_BUFFER_BIT,H.NEAREST);mt.bindFramebuffer(H.READ_FRAMEBUFFER,null),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||D.isRenderTargetTexture||Bt.has(D)){let Br=Bt.get(D),pi=Bt.get(ue);mt.bindFramebuffer(H.READ_FRAMEBUFFER,Zo),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Pa);for(let Zi=0;Zi<_t;Zi++)Si?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Br.__webglTexture,j,Wt+Zi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Br.__webglTexture,j),Nr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pi.__webglTexture,Qe,st+Zi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pi.__webglTexture,Qe),j!==0?H.blitFramebuffer(Zt,sn,Rt,Gt,Xt,dt,Rt,Gt,H.COLOR_BUFFER_BIT,H.NEAREST):Nr?H.copyTexSubImage3D(wi,Qe,Xt,dt,st+Zi,Zt,sn,Rt,Gt):H.copyTexSubImage2D(wi,Qe,Xt,dt,Zt,sn,Rt,Gt);mt.bindFramebuffer(H.READ_FRAMEBUFFER,null),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Nr?D.isDataTexture||D.isData3DTexture?H.texSubImage3D(wi,Qe,Xt,dt,st,Rt,Gt,_t,pn,Vt,On.data):ue.isCompressedArrayTexture?H.compressedTexSubImage3D(wi,Qe,Xt,dt,st,Rt,Gt,_t,pn,On.data):H.texSubImage3D(wi,Qe,Xt,dt,st,Rt,Gt,_t,pn,Vt,On):D.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Qe,Xt,dt,Rt,Gt,pn,Vt,On.data):D.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Qe,Xt,dt,On.width,On.height,pn,On.data):H.texSubImage2D(H.TEXTURE_2D,Qe,Xt,dt,Rt,Gt,pn,Vt,On);H.pixelStorei(H.UNPACK_ROW_LENGTH,Yn),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,qi),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ns),H.pixelStorei(H.UNPACK_SKIP_ROWS,Xi),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Fr),Qe===0&&ue.generateMipmaps&&H.generateMipmap(wi),mt.unbindTexture()},this.copyTextureToTexture3D=function(D,ue,xe=null,ve=null,j=0){return D.isTexture!==!0&&(Al("WebGLRenderer: copyTextureToTexture3D function signature has changed."),xe=arguments[0]||null,ve=arguments[1]||null,D=arguments[2],ue=arguments[3],j=arguments[4]||0),Al('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,ue,xe,ve,j)},this.initRenderTarget=function(D){Bt.get(D).__webglFramebuffer===void 0&&k.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?k.setTextureCube(D,0):D.isData3DTexture?k.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?k.setTexture2DArray(D,0):k.setTexture2D(D,0),mt.unbindTexture()},this.resetState=function(){W=0,Q=0,ne=null,mt.reset(),An.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ba}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ci._getDrawingBufferColorSpace(e),t.unpackColorSpace=ci._getUnpackColorSpace()}};var ap={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Os=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},xE=new bl(-1,1,1,-1,0,1),Om=class extends ti{constructor(){super(),this.setAttribute("position",new Wn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wn([0,2,0,0,2,0],2))}},_E=new Om,Aa=class{constructor(e){this._mesh=new kn(_E,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,xE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Vc=class extends Os{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Fn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ro.clone(e.uniforms),this.material=new Fn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Aa(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var gh=class extends Os{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},op=class extends Os{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var lp=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ze);this._width=n.width,this._height=n.height,t=new ir(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vc(ap),this.copyPass.material.blending=ha,this.clock=new Sl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}gh!==void 0&&(a instanceof gh?n=!0:a instanceof op&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var cp=class extends Os{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ln}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var lx={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ln(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Gc=class i extends Os{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new Ze(e.x,e.y):new Ze(256,256),this.clearColor=new ln(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ir(s,a,{type:Dr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){let x=new ir(s,a,{type:Dr});x.texture.name="UnrealBloomPass.h"+v,x.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(x);let y=new ir(s,a,{type:Dr});y.texture.name="UnrealBloomPass.v"+v,y.texture.generateMipmaps=!1,this.renderTargetsVertical.push(y),s=Math.round(s/2),a=Math.round(a/2)}let o=lx;this.highPassUniforms=ro.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new Ze(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=ap;this.copyUniforms=ro.clone(u.uniforms),this.blendMaterial=new Fn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:ks,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ln,this.oldClearAlpha=1,this.basic=new Ss,this.fsQuad=new Aa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ze(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Fn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ze(.5,.5)},direction:{value:new Ze(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Fn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Gc.BlurDirectionX=new Ze(1,0);Gc.BlurDirectionY=new Ze(0,1);var cx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var up=class extends Os{constructor(){super();let e=cx;this.uniforms=ro.clone(e.uniforms),this.material=new eh({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Aa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ci.getTransfer(this._outputColorSpace)===_i&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===md?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vd?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ur={name:"D\xFCcker",ort:"Stadtlohn",pfad:"duecker",spektrum:{"0":["#c92a15",.7],"3":["#6ab023",.65]},worte:{funke:"eure neue Website",fest:["Zeigen, was ein D\xFCcker <em>aush\xE4lt</em>.","Der neue <em>Film</em> ganz oben.","Die Maschine von <em>allen Seiten</em> zeigen.","Die <em>Reichweite</em> zeigen.","<em>Technik</em> einfach erkl\xE4ren.","Schnell sehen, was ans Fahrzeug <em>passt</em>.","120 Jahre, die man <em>sp\xFCrt</em>.","Messen und <em>Termine</em> finden.","Eine Vorf\xFChrung <em>anfragen</em> k\xF6nnen.","Man soll die <em>Familie</em> dahinter sehen.","Auch im <em>Ausland</em> verstanden werden.","Neue <em>Leute</em> f\xFCrs Werk finden."],versteckt:["Drei Arme <em>gleichzeitig</em> zeigen.","Eigene <em>Entwicklungen</em> zeigen.","<em>Service</em>, der erreichbar ist.","<em>Vertrauen</em> bei Kommunen.","<em>Neuheiten</em> zuerst sehen.","An <em>Insekten</em> denken.","Ersatzteile <em>schnell</em> finden.","Das <em>Rot</em> soll leuchten.","Stolz auf <em>Stadtlohn</em>.","H\xE4ndler zeigen sie <em>gern</em>.","Stark wie die <em>Maschinen</em>.","Nicht wie jeder <em>Katalog</em>.","Man soll die Maschinen <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Euer Film 2026 l\xE4uft ganz oben.","Euer M\xE4harm in 3D zum Drehen.","Der Arm f\xE4hrt aus: 7,80 m quer durchs Bild.","Punkte am Arm erkl\xE4ren die Technik.","Fahrzeug w\xE4hlen, passenden Arm sehen.","Eure Geschichte als Stra\xDFe: 1904 bis heute.","H\xE4ndler und Vorf\xFChrungen auf einer Karte.","Ein Knopf \xFCberall: Vorf\xFChrung anfragen."],allgemeineDazu:14},konzept:null,station:{weite:7.8,hinweis:"Scrollen: den Arm selbst ausfahren",schild:"F\xFCr D\xFCcker inszeniert",rot:"#c92a15",gruen:"#6ab023",leitText:"eure Maschinen in Bewegung, zum Anfassen"},leit:["der Referenz Engelshove Bau: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"],werkNamen:["Engelshove Bau","Golfclub Euregio"]};var vh=new X;function Ks(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;vh.copy(e),vh[n]=0,vh.normalize();let h=.5*a/(a+o),u=1-vh.angleTo(i)/c;return Math.sign(vh[t])===1?u*h:o/(a+o)+h+h*(1-u)}var hp=class extends Sa{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new X,c=new X,h=new X(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,v=this.attributes.normal.array,x=this.attributes.uv.array,y=u.length/6,S=new X,A=.5/r;for(let _=0,f=0;_<u.length;_+=3,f+=2)switch(o.fromArray(u,_),c.copy(o),c.x-=Math.sign(c.x)*A,c.y-=Math.sign(c.y)*A,c.z-=Math.sign(c.z)*A,c.normalize(),u[_+0]=h.x*Math.sign(o.x)+c.x*s,u[_+1]=h.y*Math.sign(o.y)+c.y*s,u[_+2]=h.z*Math.sign(o.z)+c.z*s,v[_+0]=c.x,v[_+1]=c.y,v[_+2]=c.z,Math.floor(_/y)){case 0:S.set(1,0,0),x[f+0]=Ks(S,c,"z","y",s,n),x[f+1]=1-Ks(S,c,"y","z",s,t);break;case 1:S.set(-1,0,0),x[f+0]=1-Ks(S,c,"z","y",s,n),x[f+1]=1-Ks(S,c,"y","z",s,t);break;case 2:S.set(0,1,0),x[f+0]=1-Ks(S,c,"x","z",s,e),x[f+1]=Ks(S,c,"z","x",s,n);break;case 3:S.set(0,-1,0),x[f+0]=1-Ks(S,c,"x","z",s,e),x[f+1]=1-Ks(S,c,"z","x",s,n);break;case 4:S.set(0,0,1),x[f+0]=1-Ks(S,c,"x","y",s,e),x[f+1]=1-Ks(S,c,"y","x",s,t);break;case 5:S.set(0,0,-1),x[f+0]=Ks(S,c,"x","y",s,e),x[f+1]=1-Ks(S,c,"y","x",s,t);break}}};function xh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new ti,h=0;for(let u=0;u<i.length;++u){let v=i[u],x=0;if(t!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let y in v.attributes){if(!n.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+y+'" attribute exists among all geometries, or in none of them.'),null;s[y]===void 0&&(s[y]=[]),s[y].push(v.attributes[y]),x++}if(x!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let y in v.morphAttributes){if(!r.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[y]===void 0&&(a[y]=[]),a[y].push(v.morphAttributes[y])}if(e){let y;if(t)y=v.index.count;else if(v.attributes.position!==void 0)y=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,y,u),h+=y}}if(t){let u=0,v=[];for(let x=0;x<i.length;++x){let y=i[x].index;for(let S=0;S<y.count;++S)v.push(y.getX(S)+u);u+=i[x].attributes.position.count}c.setIndex(v)}for(let u in s){let v=ux(s[u]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,v)}for(let u in a){let v=a[u][0].length;if(v===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let x=0;x<v;++x){let y=[];for(let A=0;A<a[u].length;++A)y.push(a[u][A][x]);let S=ux(y);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(S)}}return c}function ux(i){let e,t,n,r=-1,s=0;for(let h=0;h<i.length;++h){let u=i[h];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new jt(a,t,n),c=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let v=c/t;for(let x=0,y=u.count;x<y;x++)for(let S=0;S<t;S++){let A=u.getComponent(x,S);o.setComponent(x+v,S,A)}}else a.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function hx(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,r=[new X,new X,new X],s=new X,a=new X,o=new X,c=new X;function h(A){let _=~~(A.x*n),f=~~(A.y*n),z=~~(A.z*n);return`${_},${f},${z}`}let u=i.index?i.toNonIndexed():i,v=u.attributes.position,x={};for(let A=0,_=v.count/3;A<_;A++){let f=3*A,z=r[0].fromBufferAttribute(v,f+0),U=r[1].fromBufferAttribute(v,f+1),L=r[2].fromBufferAttribute(v,f+2);s.subVectors(L,U),a.subVectors(z,U);let ee=new X().crossVectors(s,a).normalize();for(let W=0;W<3;W++){let Q=r[W],ne=h(Q);ne in x||(x[ne]=[]),x[ne].push(ee)}}let y=new Float32Array(v.count*3),S=new jt(y,3,!1);for(let A=0,_=v.count/3;A<_;A++){let f=3*A,z=r[0].fromBufferAttribute(v,f+0),U=r[1].fromBufferAttribute(v,f+1),L=r[2].fromBufferAttribute(v,f+2);s.subVectors(L,U),a.subVectors(z,U),o.crossVectors(s,a).normalize();for(let ee=0;ee<3;ee++){let W=r[ee],Q=h(W),ne=x[Q];c.set(0,0,0);for(let B=0,I=ne.length;B<I;B++){let Z=ne[B];o.dot(Z)>t&&c.add(Z)}c.normalize(),S.setXYZ(f+ee,c.x,c.y,c.z)}}return u.setAttribute("normal",S),u}var Sr=Math.PI/180,sr=Math.PI,St={sx:.55,sy:1.05,sz:1.6,l1:2.2,l2:2.3,l3:1,tele:1.78,kopf:1.2,dy:.26},_h=[[0,104,-100,-52,0],[.3,62,-96,-30,0],[.6,38,-30,-40,0],[.76,24,-11,-48,0],[1,24,-11,-48,1]],Hm=[20,-15.2,-50,1],Wm=10.2,mn=i=>i/Wm,Ei={an:[mn(.672),mn(1.6)],lampe:[mn(1.184),mn(1.376)],da:[mn(1.216),mn(1.504)],nah:[mn(1.728),mn(2.464)],arm:[mn(2.56),mn(4.16)],senken:[mn(4.19),mn(4.48)],weg:[mn(9.6),mn(9.88)],raus:[mn(9.78),mn(10.15)]},Vm=[[4.45,0],[4.75,.4],[5.25,4.5],[6.7,10.3],[9.2,18.6],[10.2,19.5]],so={bei:7.6,ein:2.6,voll:1.05,aus:2.3},Gm=[9.92,-15.2,-50,.2],br={hub:{fuss:[.2,-.82],arm:[.95,-.2],rohr:1.05},knick:{a:1.2,alpha:170.4*Sr,b:.32,beta:199.9*Sr,rohr:.8,y:-.19},kopf:{fuss:[-.34,.14],arm:[.3,.13],rohr:.36}},Wc=8.5,fp={weg:Wm,laenge:71,zone:[Wc,66],breite:5.2,leit:3,licht:[[0,0],[mn(.544),2.6],[mn(.755),7],[mn(1.536),44],[mn(1.984),50],[mn(3),64],[mn(9.4),66],[1,71]],baue(i){let{szene:e,kamera:t,renderer:n,weich:r,klemme:s,v3:a,BAHN_X:o,S_ST:c,LEICHT:h,ADD:u,KUNDE:v,spektrum:x,param:y}=i,S=v.station||{},A=y&&y.get("dkk")?y.get("dkk").split("_").map(Number):null,_=c+20.5,f=o-1.3,z=o-2.6,U=S.weite||7.8,L=new ln(S.gruen||"#6ab023"),ee=f-(U-St.kopf/2),W=-_-St.sy-St.dy-so.bei,Q=(1-Gm[3])*St.tele*Math.cos(Hm[1]*Sr)-St.l1*(Math.cos(Gm[0]*Sr)-Math.cos(Hm[0]*Sr)),ne=F=>(1-r(so.voll,so.ein,F))*r(-so.aus,-so.voll,F),B=(function(){let F=Vm.length,$=Vm.map(ze=>ze[0]),Se=Vm.map(ze=>ze[1]),_e=[],Xe=new Array(F);for(let ze=0;ze<F-1;ze++)_e.push((Se[ze+1]-Se[ze])/($[ze+1]-$[ze]));Xe[0]=0,Xe[F-1]=_e[F-2];for(let ze=1;ze<F-1;ze++)Xe[ze]=_e[ze-1]*_e[ze]<=0?0:2*_e[ze-1]*_e[ze]/(_e[ze-1]+_e[ze]);return ze=>{if(ze<=$[0])return Se[0];if(ze>=$[F-1])return Se[F-1];let Mt=0;for(;ze>$[Mt+1];)Mt++;let Vn=$[Mt+1]-$[Mt],tn=(ze-$[Mt])/Vn,Yt=tn*tn,fn=Yt*tn;return(2*fn-3*Yt+1)*Se[Mt]+(fn-2*Yt+tn)*Vn*Xe[Mt]+(-2*fn+3*Yt)*Se[Mt+1]+(fn-Yt)*Vn*Xe[Mt+1]}})(),I=(F,$,Se)=>F+($-F)*Se,Z=(F,$,Se)=>new X(F,$,Se);function Ae(){let F=new ko,$=new eo(70,40,24),Se=$.attributes.position,_e=new Float32Array(Se.count*3),Xe=new ln,ze=new ln;for(let Yt=0;Yt<Se.count;Yt++){let fn=Se.getX(Yt)/70,yi=Se.getY(Yt)/70,fi=Se.getZ(Yt)/70,ni=Math.exp(-Math.pow(fi/.2,2)),ii=.5+.5*yi;Xe.setRGB(.01+ni*I(.03,.05,ii),.013+ni*I(.022,.04,ii),.028+ni*I(.02,.11,ii)),fi<-.05&&(x(s(.5+fn*.9,0,1),ze),Xe.lerp(ze.multiplyScalar(.55),r(-.05,-.5,fi))),_e[Yt*3]=Xe.r,_e[Yt*3+1]=Xe.g,_e[Yt*3+2]=Xe.b}$.setAttribute("color",new jt(_e,3)),F.add(new kn($,new Ss({vertexColors:!0,side:rr,toneMapped:!1})));let Mt=(Yt,fn,yi,fi,ni,ii,Oi,Fi,Ni)=>{let mi=new kn(new ur(Yt,fn),new Ss({color:new ln(yi,fi,ni),side:ji,toneMapped:!1}));mi.position.set(ii,Oi,Fi),mi.up.set(0,Ni?1:0,Ni?0:1),mi.lookAt(0,0,0),F.add(mi)};Mt(8,5,10,9.2,8,-11,-13,11),Mt(2.4,26,5,5.4,6,0,9,22,!0),Mt(13,7,1.5,1.8,2.3,0,-13,20,!0),Mt(3,12,3.6,4.2,5.4,15,16,7),Mt(3,12,3.2,3.8,5,-16,14,6),Mt(5,4,1.6,1,.6,17,-9,4);let Vn=new Oc(n),tn=Vn.fromScene(F,.02);return Vn.dispose(),F.traverse(Yt=>{Yt.geometry&&Yt.geometry.dispose(),Yt.material&&Yt.material.dispose()}),tn.texture}let me=Ae(),be=new no(16773342,2.3),J=new no(13819647,1.2),Te=new no(13819647,.8),it=new no(16738850,0),Ee=new no(5824650,0),ht=new rh(5597324,1839628,.22),Et=Z(-.5,-.56,.66).normalize();J.position.set(.6,.7,.32),Te.position.set(-.75,.6,.28),it.position.set(-.55,-.15,-1),Ee.position.set(.6,-.15,-1),ht.position.set(0,0,1),[be,be.target,J,Te,it,Ee,ht].forEach(F=>e.add(F));let Ge=!h;if(Ge){n.shadowMap.enabled=!0,n.shadowMap.type=rd,be.castShadow=!0;let F=be.shadow;F.mapSize.set(2048,2048),F.bias=-6e-4,F.normalBias=.03,F.autoUpdate=!1;let $=F.camera;$.left=-8,$.right=8,$.top=8,$.bottom=-8,$.near=2,$.far=44,$.updateProjectionMatrix()}let Rn=[],Sn=(F,$)=>(F.envMap=me,F.envMapIntensity=$??1,F.transparent=!0,Rn.push(F),F),Ue=(F,$)=>Sn(h?new to({color:F,roughness:.3,metalness:.08}):new th({color:F,roughness:.46,metalness:0,clearcoat:.9,clearcoatRoughness:.2}),$),Ye=(F,$,Se,_e)=>Sn(new to({color:F,roughness:$,metalness:Se||0}),_e),zt=()=>{let F=new Ss({color:0,transparent:!0});return Rn.push(F),F},We=Ue(S.rot||"#c92a15",1.05),en=Ue(S.traeger||"#e8731a",1),In=Ye("#aab0b7",.45,.2,.9),Pt=Ye("#20242b",.5,.5,.9),cn=Ye("#0d0e11",.75,.1,.5),Pe=Ye("#16181c",.58,0,.7),ot=Ye("#0b0b0d",.86,0,.45),H=Ye("#cfd4da",.14,1,.85),Nt=Ye("#7f858e",.4,.3,1),lt=Ye("#34414e",.04,1,1.4),Dt=Ye("#8a9099",.36,.6,1),mt=zt(),wn=zt(),Bt=[zt(),zt()],k=zt(),R=new Ss({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),he=[],we=[],$e=[],Ce=Z(0,0,0),$t=new Wi,gt=new fs,Ht=Z(1,1,1),Xn=new ui;function et(F,$,Se,_e){let Xe=new Es;return Xe.position.set($||0,Se||0,_e||0),Xe.userData.teile=new Map,F.add(Xe),he.push(Xe),Xe}function ce(F,$,Se,_e,Xe,ze,Mt,Vn,tn){let Yt=$.index?$.toNonIndexed():$;for(let yi in Yt.attributes)yi!=="position"&&yi!=="normal"&&yi!=="uv"&&Yt.deleteAttribute(yi);Yt.applyMatrix4(Xn.compose(Ce.set(_e||0,Xe||0,ze||0),$t.setFromEuler(gt.set(Mt||0,Vn||0,tn||0)),Ht));let fn=F.userData.teile.get(Se);return fn||F.userData.teile.set(Se,fn=[]),fn.push(Yt),Yt}function _n(){he.forEach(F=>{F.userData.teile&&(F.userData.teile.forEach(($,Se)=>{let _e=$.length>1?xh($,!1):$[0];$.length>1&&$.forEach(Mt=>Mt.dispose());let Xe=new kn(_e,Se);Xe.renderOrder=40,Xe.castShadow=Xe.receiveShadow=Ge,F.add(Xe),we.push(Xe);let ze=new kn(_e,R);ze.visible=!1,F.add(ze),$e.push(ze)}),F.userData.teile=null)})}let Tn=h?.6:1,He=(F,$,Se,_e,Xe)=>new hp(F,$,Se,Xe??(h?1:2),_e??.02),qt=(F,$,Se)=>new Ho(F,F,$,Math.round((Se||20)*Tn)),un=(F,$,Se)=>qt(F,$,Se).rotateZ(sr/2),An=(F,$,Se)=>qt(F,$,Se).rotateX(sr/2),le=F=>hx(F,.75);function At(F,$){let Se=new ua,_e=F.length;for(let Xe=0;Xe<_e;Xe++){let ze=F[(Xe+_e-1)%_e],Mt=F[Xe],Vn=F[(Xe+1)%_e],tn=Math.hypot(ze[0]-Mt[0],ze[1]-Mt[1]),Yt=Math.hypot(Vn[0]-Mt[0],Vn[1]-Mt[1]),fn=Math.min(Mt[2]!=null?Mt[2]:$||0,tn/2,Yt/2),yi=Mt[0]+(ze[0]-Mt[0])/tn*fn,fi=Mt[1]+(ze[1]-Mt[1])/tn*fn,ni=Mt[0]+(Vn[0]-Mt[0])/Yt*fn,ii=Mt[1]+(Vn[1]-Mt[1])/Yt*fn;Xe===0?Se.moveTo(yi,fi):Se.lineTo(yi,fi),fn>0&&Se.quadraticCurveTo(Mt[0],Mt[1],ni,ii)}return Se.closePath(),Se}let Ie=new ui().makeBasis(Z(0,1,0),Z(0,0,1),Z(1,0,0));function qe(F,$,Se,_e){let Xe=Se||0,ze=new ja(F instanceof ua?F:At(F,_e),{depth:$-2*Xe,bevelEnabled:Xe>0,bevelThickness:Xe,bevelSize:Xe,bevelOffset:-Xe,bevelSegments:h?2:3,curveSegments:h?5:8});return ze.applyMatrix4(Ie),ze.translate(-($-2*Xe)/2,0,0),le(ze)}function xt(F,$,Se,_e){let Xe=new ja(At([[-F/2,-$/2],[F/2,-$/2],[F/2,$/2],[-F/2,$/2]],Se),{depth:_e,bevelEnabled:!1,curveSegments:5});return Xe.translate(0,0,-_e/2),le(Xe)}function It(F,$,Se,_e){let Xe=new ua;Xe.absarc(0,0,$,sr/2,sr*1.5,!1),Xe.absarc(F,0,Se,-sr/2,sr/2,!1),Xe.closePath();let ze=new ja(Xe,{depth:_e,bevelEnabled:!1,curveSegments:h?6:10});return ze.rotateX(sr/2),ze.translate(0,_e/2,0),le(ze)}function Un(F,$,Se,_e,Xe){let ze=new ua;return ze.absarc(0,0,$,Se,_e,!1),ze.absarc(0,0,F,_e,Se,!0),ze.closePath(),qe(ze,Xe,0)}function Zn(F,$){return new ju(new Ic(F.map(Se=>Z(Se[0],Se[1],Se[2]))),h?14:30,$||.017,h?5:7,!1)}function hi(F,$,Se,_e,Xe,ze,Mt){ce(F,qt(_e,ze-Xe,14),Dt,$,(Xe+ze)/2,Se),ce(F,qt(_e*1.75,.018,16),Dt,$,ze+.003,Se),ce(F,qt(_e*1.75,.018,16),Dt,$,Xe-.003,Se),Mt||ce(F,new Ho(_e*1.25,_e*1.25,.03,6),Pt,$,ze+.024,Se),ce(F,new Ho(_e*1.25,_e*1.25,.03,6),Pt,$,Xe-.024,Se)}function rn(F,$,Se){let _e=document.createElement("canvas");_e.width=F,_e.height=$,Se(_e.getContext("2d"),F,$);let Xe=new Cc(_e);return Xe.colorSpace=Gi,Xe}function Di(F,$,Se,_e,Xe,ze,Mt,Vn,tn){let Yt=new ur(Se,_e);Yt.applyMatrix4(new ui().makeBasis(Vn,tn,Z(0,0,0).crossVectors(Vn,tn)).setPosition(Xe,ze,Mt));let fn=new kn(Yt,$);return fn.renderOrder=41,fn.receiveShadow=Ge,F.add(fn),we.push(fn),fn}let ki=F=>Sn(new to({map:F,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.55,metalness:0}),.6),Hs=(v.name||"D\xFCcker").toLocaleUpperCase("de"),Ts=(function(){let _e=document.createElement("canvas");_e.width=1024,_e.height=192;let Xe=_e.getContext("2d"),ze=new Cc(_e);ze.colorSpace=Gi,ze.anisotropy=8;let Mt=()=>{Xe.clearRect(0,0,1024,192),Xe.font="800 132px Inter, Arial, sans-serif";try{Xe.letterSpacing="14px"}catch{}Xe.textAlign="center",Xe.textBaseline="middle",Xe.fillStyle="#fff",Xe.fillText(Hs,1024/2+7,192/2+8,994),ze.needsUpdate=!0};return Mt(),document.fonts&&document.fonts.load&&document.fonts.load("800 132px Inter").then(Mt,function(){}),ze})(),hr=ki(Ts),ao=ki(rn(64,128,(F,$,Se)=>{F.fillStyle="#f4f4f0",F.fillRect(0,0,$,Se),F.fillStyle="#c4161c";for(let _e=-4;_e<8;_e+=2)F.beginPath(),F.moveTo(0,_e*32),F.lineTo($,_e*32+64),F.lineTo($,_e*32+96),F.lineTo(0,_e*32+32),F.fill()})),Ra=ki(rn(64,64,(F,$)=>{F.fillStyle="#f5c400",F.fillRect(0,0,$,$),F.strokeStyle="#111",F.lineWidth=5,F.lineJoin="round",F.beginPath(),F.moveTo($/2,12),F.lineTo($-10,$-12),F.lineTo(10,$-12),F.closePath(),F.stroke(),F.fillStyle="#111",F.fillRect($/2-3,28,6,14),F.fillRect($/2-3,45,6,5)})),Xo=rn(128,128,(F,$)=>{let Se=F.createRadialGradient($/2,$/2,0,$/2,$/2,$/2);Se.addColorStop(0,"rgba(255,255,255,1)"),Se.addColorStop(.25,"rgba(255,255,255,.35)"),Se.addColorStop(1,"rgba(255,255,255,0)"),F.fillStyle=Se,F.fillRect(0,0,$,$)}),ft=et(e,f,-_,0);ft.rotation.z=sr,ft.visible=!1,[.38,-.38].forEach(F=>ce(ft,He(.14,4.9,.26,.02,1),Pt,F,-2.45,.84)),[-1,-3.9].forEach(F=>{ce(ft,un(.085,1.5,14),Pt,0,F,.56),ce(ft,new eo(.21,14,10),Pt,.08,F,.56)}),ce(ft,He(1.3,1.7,.62,.04,1),cn,0,-1,1),ce(ft,He(.86,2.6,.3,.03,1),Pt,0,-3.66,1.115),ce(ft,qt(.24,.9,24),Nt,.8,-2.72,.78),[-3,-2.44].forEach(F=>ce(ft,qt(.246,.05,24),Pt,.8,F,.78)),ce(ft,He(.42,.8,.42,.04),Pe,-.82,-2.72,.8),[1,-1].forEach(F=>{ce(ft,He(.26,.4,.03,.012,1),Pt,F*1,-2.02,.6),h||ce(ft,He(.26,.4,.03,.012,1),Pt,F*1,-2.02,.86)});let oo=[];for(let F=0;F<=8;F++){let $=(38.97+F*102.06/8)*Sr;oo.push([-1+.7*Math.cos($),.56+.7*Math.sin($),0])}ce(ft,qe([[-2.3,1,.03],[-2.3,2.6,.1],[-2.18,2.69,.08],[-1.2,2.72,.1],[-1.06,2.66,.04],[-.52,1.8,.05],[.16,1.62,.07],[.3,1.5,.06],[.3,1.05,.04],[.22,1,.03]].concat(oo),2.06,.05),en),ce(ft,He(1.96,.2,.035,.012,1),Pe,0,-.97,2.665,-.42);let As=-1.01,$s=.8469,Js=.5318;ce(ft,xt(1.94,.96,.09,.03),Pe,0,-.79,2.23,As),ce(ft,xt(1.84,.86,.07,.03),lt,0,-.79+$s*.009,2.23+Js*.009,As),[1,-1].forEach(F=>{ce(ft,qe([[-2.18,1.86],[-2.18,2.58],[-1.13,2.58],[-.7,1.86]],.03,0,.06),Pe,F*1.03),ce(ft,qe([[-2.14,1.9],[-2.14,2.54],[-1.16,2.54],[-.76,1.9]],.03,0,.05),lt,F*1.039),ce(ft,He(.025,.15,.04,.01,1),Pe,F*1.04,-2.02,1.7),ce(ft,He(.03,.7,.13,.01,1),Pe,F*1.032,-1.93,1.075),ce(ft,He(.03,.62,.13,.01,1),Pe,F*1.032,-.13,1.075),h||(ce(ft,He(.014,.014,1.56,.004,1),cn,F*1.034,-2.23,1.82),ce(ft,He(.014,.014,.66,.004,1),cn,F*1.034,-.62,1.52)),h||ce(ft,He(.5,.02,.02,.008,1),Pe,F*.42,-.79+.5318*.27+$s*.036,2.23-.8469*.27+Js*.036,As,0,F*.42),ce(ft,He(.2,.05,.05,.015,1),Pe,F*1.08,-.53,1.9),ce(ft,qt(.092,.13,20),Pe,F*1.16,-.5,1.94),ce(ft,qt(.074,.014,20),mt,F*1.16,-.432,1.94),ce(ft,new Qu(.082,.012,8,Math.round(24*Tn)).rotateX(sr/2),H,F*1.16,-.436,1.94),ce(ft,qt(.04,.05,12),Pe,F*1.16,-.47,1.81),ce(ft,qt(.03,.012,12),k,F*1.16,-.442,1.81),ce(ft,He(.19,.06,.34,.025),Pe,F*1.38,-.6,2.22),[2.34,2.1].forEach($=>ce(ft,un(.014,.32,8),Pe,F*1.2,-.62,$)),ce(ft,An(.078,.03,16),Pe,F*.62,-1.9,2.715),ce(ft,An(.06,.09,16),Bt[F>0?0:1],F*.62,-1.9,2.775),ce(ft,new eo(.06,14,8),Bt[F>0?0:1],F*.62,-1.9,2.82),ce(ft,He(.18,.08,.1,.02,1),Pe,F*.5,-1.17,2.76),ce(ft,He(.14,.012,.065,.005,1),wn,F*.5,-1.127,2.76),ce(ft,Un(.685,.775,-6*Sr,186*Sr,.55),Pe,F*.875,-1,.56),ce(ft,Un(.655,.695,14*Sr,166*Sr,.5),Pe,F*.88,-3.9,.56)}),ce(ft,He(1.56,.05,.4,.02),Pe,0,.283,1.29,.078),[1.17,1.25,1.33,1.41].forEach(F=>ce(ft,He(1.4,.03,.03,.01,1),Pt,0,.312-(F-1.29)*.078,F)),ce(ft,He(2.14,.2,.22,.06),Pe,0,.37,.9),ce(ft,An(.045,1.4,12),Nt,-.8,-2.36,2.2),ce(ft,He(2.12,2.5,.07,.02,1),In,0,-3.66,1.3),[1,-1].forEach(F=>ce(ft,He(.045,2.5,.38,.015,1),In,F*1.04,-3.66,1.52)),[-2.43,-4.89].forEach(F=>ce(ft,He(2.12,.045,.38,.015,1),In,0,F,1.52)),[[1,-2.43],[-1,-2.43],[1,-4.89],[-1,-4.89]].forEach(F=>ce(ft,He(.07,.07,.44,.015,1),Pt,F[0]*1.04,F[1],1.53)),[.9,-.9].forEach(F=>ce(ft,An(.022,.76,8),Pt,F,-2.43,2.09)),[2.12,2.46].forEach(F=>ce(ft,un(.022,1.84,8),Pt,0,-2.43,F));let lo=(function(){let F=[[.3,-.17],[.33,-.2],[.44,-.215],[.52,-.2],[.552,-.168],[.56,-.12],[.56,.12],[.552,.168],[.52,.2],[.44,.215],[.33,.2],[.3,.17]].map(ze=>new Ze(ze[0],ze[1])),$=[new Lc(F,Math.round(44*Tn)).rotateZ(-sr/2).toNonIndexed()],Se=h?16:26,_e=new ui,Xe=new ui;for(let ze=0;ze<Se*2;ze++){let Mt=ze%2?1:-1,Vn=new Sa(.2,.062,.034).toNonIndexed();_e.makeRotationX(ze/(Se*2)*sr*2).multiply(Xe.makeTranslation(Mt*.105,0,.566)).multiply(Xe.makeRotationZ(Mt*.42)),Vn.applyMatrix4(_e),$.push(Vn)}return xh($,!1)})(),co=(function(){let F=[[.318,.178],[.302,.19],[.288,.17],[.278,.075],[.262,.05],[.175,.05],[.165,.07],[.105,.07],[.1,.125],[.05,.135],[0,.135]].map(Se=>new Ze(Se[0],Se[1])),$=[new Lc(F,Math.round(36*Tn)).rotateZ(-sr/2).toNonIndexed(),un(.29,.18,24).translate(-.09,0,0).toNonIndexed()];for(let Se=0;Se<8;Se++){let _e=Se/8*sr*2;$.push(new Ho(.015,.015,.03,6).rotateZ(sr/2).translate(.082,Math.cos(_e)*.135,Math.sin(_e)*.135).toNonIndexed())}return $.forEach(Se=>{for(let _e in Se.attributes)_e!=="position"&&_e!=="normal"&&_e!=="uv"&&Se.deleteAttribute(_e)}),xh($,!1)})(),Ca=(function(){let F=[];for(let $=0;$<8;$++){let Se=($+.5)/8*sr*2;F.push(un(.029,.016,12).translate(.052,Math.cos(Se)*.22,Math.sin(Se)*.22).toNonIndexed())}return xh(F,!1)})(),Zo=[[.92,-1],[-.92,-1],[.92,-3.9],[-.92,-3.9]].map(F=>{let $=new Es;return $.position.set(F[0],F[1],.56),$.rotation.z=F[0]>0?0:sr,ft.add($),[[lo,ot],[co,Nt],[Ca,cn]].forEach(Se=>{let _e=new kn(Se[0],Se[1]);_e.renderOrder=40,_e.castShadow=_e.receiveShadow=Ge,$.add(_e),we.push(_e);let Xe=new kn(Se[0],R);Xe.visible=!1,$.add(Xe),$e.push(Xe)}),$}),Pa=(F,$,Se,_e)=>{let Xe=new Ou(new Tc({map:Xo,blending:ks,depthWrite:!1,transparent:!0,color:0}));return Xe.position.set(F,$,Se),Xe.scale.setScalar(_e),Xe.renderOrder=47,ft.add(Xe),Xe},D=[Pa(1.16,-.4,1.94,.4),Pa(-1.16,-.4,1.94,.4)],ue=[Pa(.62,-1.9,2.8,.4),Pa(-.62,-1.9,2.8,.4)],xe=new kn(new ur(3.3,6.6),new Ss({transparent:!0,depthTest:!1,depthWrite:!1,color:0,opacity:0,map:rn(64,128,(F,$,Se)=>{F.translate($/2,Se/2),F.scale(1,Se/$);let _e=F.createRadialGradient(0,0,0,0,0,$/2);_e.addColorStop(0,"rgba(0,0,0,.85)"),_e.addColorStop(.5,"rgba(0,0,0,.6)"),_e.addColorStop(1,"rgba(0,0,0,0)"),F.fillStyle=_e,F.fillRect(-$/2,-$/2,$,$)})}));xe.position.set(0,-2.2,.02),xe.renderOrder=30,ft.add(xe);let ve=new kn(new ur(1,1),new Fn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAn:{value:0},uY0:{value:-(c+Wc+10.5)},uY1:{value:-(c+Wc+1.5)}},vertexShader:"varying float vY; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uAn, uY0, uY1; varying float vY; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(uY0, uY1, vY) * uAn); }"}));ve.scale.set(240,90,1),ve.position.set(o,-(c+Wc+10.5)+45,.03),ve.renderOrder=29,ve.frustumCulled=!1,ve.visible=!1,e.add(ve);let j=new kn(new ur(1,1),new Ss({color:0,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,side:ji}));j.rotation.x=Math.PI/2,j.scale.set(400,160,1),j.position.set(o,-(c+Wc+1.5),80),j.renderOrder=29,j.frustumCulled=!1,j.visible=!1,e.add(j);let Qe=new Es;Qe.position.set(ee,W,0),Qe.visible=!1,e.add(Qe);let Rt=new sh(16773336,0,7.5,2);Rt.position.set(1.7,-2.6,2.1),Qe.add(Rt);let Gt=(function(){let F=h?512:1024,$=h?1024:2048,Se=11,_e=()=>(Se=Se*16807%2147483647,Se/2147483647),Xe=rn(F,$,ze=>{ze.fillStyle="#4a4238",ze.fillRect(0,0,F,$);for(let Mt=0;Mt<90;Mt++){let Vn=_e()*F,tn=_e()*$,Yt=F*(.08+.22*_e()),fn=ze.createRadialGradient(Vn,tn,0,Vn,tn,Yt),yi=_e()<.5;fn.addColorStop(0,yi?"rgba(120,112,98,.22)":"rgba(20,17,14,.3)"),fn.addColorStop(1,"rgba(0,0,0,0)"),ze.fillStyle=fn,ze.fillRect(Vn-Yt,tn-Yt,2*Yt,2*Yt)}for(let Mt=0;Mt<(h?170:330);Mt++){let Vn=_e()*F,tn=_e()*$-$*.1,Yt=$*(.05+.24*_e()),fn=F*(.0025+.0085*_e()*_e()),yi=9,fi=[[Vn,tn]];for(let ii=0;ii<yi;ii++)Vn+=(_e()-.5)*F*.022,tn+=Yt/yi,fi.push([Vn,tn]);let ni=(ii,Oi,Fi)=>{ze.strokeStyle=Oi,ze.lineWidth=Fi,ze.lineCap="round",ze.lineJoin="round",ze.beginPath(),fi.forEach((Ni,mi)=>mi?ze.lineTo(Ni[0]+ii,Ni[1]):ze.moveTo(Ni[0]+ii,Ni[1])),ze.stroke()};ni(fn*1.25,"rgba(158,148,130,.2)",fn*.9),ni(-fn*1.1,"rgba(126,116,100,.13)",fn*.7),ni(0,"rgba(10,8,6,"+(.5+.45*_e()).toFixed(2)+")",fn)}for(let Mt=0;Mt<(h?2500:7e3);Mt++){let Vn=_e()*F,tn=_e()*$,Yt=$*(.004+.016*_e());ze.strokeStyle=_e()<.55?"rgba(14,12,9,.3)":"rgba(170,160,140,.13)",ze.lineWidth=1+_e()*1.6,ze.beginPath(),ze.moveTo(Vn,tn),ze.lineTo(Vn+(_e()-.5)*3,tn+Yt),ze.stroke()}for(let Mt=0;Mt<46;Mt++){let Vn=_e()*F,tn=_e()*$,Yt=F*(.012+.035*_e()),fn=ze.createRadialGradient(Vn,tn,0,Vn,tn,Yt);fn.addColorStop(0,"rgba(126,142,104,.3)"),fn.addColorStop(1,"rgba(126,142,104,0)"),ze.fillStyle=fn,ze.fillRect(Vn-Yt,tn-Yt,2*Yt,2*Yt)}});return Xe.wrapS=Xe.wrapT=yc,Xe.anisotropy=8,Xe})(),_t=Sn(new to({map:Gt,bumpMap:Gt,bumpScale:h?2.2:3.2,roughness:.94,metalness:0,vertexColors:!0}),.3);{let F=h?30:56,$=h?24:44,Se=9,_e=[],Xe=[],ze=[],Mt=[],Vn=(fi,ni)=>Math.sin(fi*5+1.3+ni*.7)*.5+Math.sin(fi*9+ni*1.9+4.1)*.3+Math.sin(fi*17+ni*3.3)*.2;for(let fi=0;fi<=$;fi++){let ni=-.2+(Se+.2)*Math.pow(fi/$,1.6),ii=Math.max(ni,0),Oi=Math.exp(-ii/.3);for(let Fi=0;Fi<=F;Fi++){let Ni=Fi/F*sr*2,mi=Math.pow(.5+.5*Math.cos(Ni*5+.6),1.6),kr=.235*(1-.03*ii)+Oi*(.07+.15*mi)+.011*Vn(Ni,ii)*(1+2.2*Oi)+.02*Math.sin(Ni*2+ii*.35),fr=(1-r(3.8,6.8,ni))*I(.55,1,r(-.05,.55,ni));_e.push(kr*Math.cos(Ni)+.012*ii*ii*.12,kr*Math.sin(Ni),ni),Xe.push(Fi/F*2,ni/3.1),ze.push(fr,fr*.98,fr*.95)}}for(let fi=0;fi<$;fi++)for(let ni=0;ni<F;ni++){let ii=fi*(F+1)+ni,Oi=ii+1,Fi=ii+F+1,Ni=Fi+1;Mt.push(ii,Oi,Ni,ii,Ni,Fi)}let tn=new ti;tn.setAttribute("position",new Wn(_e,3)),tn.setAttribute("uv",new Wn(Xe,2)),tn.setAttribute("color",new Wn(ze,3)),tn.setIndex(Mt),tn.computeVertexNormals();let Yt=tn.attributes.normal;for(let fi=0;fi<=$;fi++){let ni=fi*(F+1),ii=ni+F,Oi=Yt.getX(ni)+Yt.getX(ii),Fi=Yt.getY(ni)+Yt.getY(ii),Ni=Yt.getZ(ni)+Yt.getZ(ii),mi=Math.hypot(Oi,Fi,Ni)||1;Yt.setXYZ(ni,Oi/mi,Fi/mi,Ni/mi),Yt.setXYZ(ii,Oi/mi,Fi/mi,Ni/mi)}let fn=new kn(tn,_t);fn.renderOrder=40,fn.castShadow=fn.receiveShadow=Ge,Qe.add(fn),we.push(fn);let yi=new kn(tn,R);yi.visible=!1,Qe.add(yi),$e.push(yi)}ce(ft,He(1.3,.05,.66,.015,1),Pt,0,.465,.72),ce(ft,He(2.3,.26,.28,.035),We,0,.62,.71),ce(ft,He(2.3,.22,.16,.03),We,0,.62,.37),[1.12,-1.12,.45,-.45].forEach(F=>ce(ft,He(.07,.24,.5,.02,1),We,F,.62,.54)),ce(ft,He(2.24,.12,.2,.02,1),We,0,.6,.5),ce(ft,He(.9,.02,.21,.008,1),Pt,-.5,.752,.71),Di(ft,hr,.8,.15,-.5,.7665,.71,Z(-1,0,0),Z(0,0,1)),ce(ft,He(.8,.3,.3,.06),We,-.56,.62,1),ce(ft,An(.05,.04,12),Pt,-.78,.62,1.165),ce(ft,He(.3,.2,.2,.02,1),Pt,0,.64,.95),h||[-.08,0,.08].forEach(F=>ce(ft,An(.02,.05,8),H,F,.64,1.07)),[1.03,-1.03].forEach(F=>{ce(ft,He(.3,.025,.58,.01,1),Pt,F,.765,.6),Di(ft,ao,.27,.55,F,.7805,.6,Z(-1,0,0),Z(0,0,1))}),ce(ft,He(.34,.36,.3,.03),We,St.sx,.86,.72),ce(ft,He(.24,.24,.9,.03),We,St.sx,St.sy,1.01),ce(ft,An(.17,.1,24),Pt,St.sx,St.sy,.62),[.1225,-.1225].forEach(F=>ce(ft,It(.36,.15,.12,.035),We,St.sx,St.sy+F,St.sz,0,sr/2,0)),hi(ft,St.sx,St.sz,.05,St.sy-.15,St.sy+.142,!0),[.0575,-.0575].forEach(F=>ce(ft,He(.2,.025,.13,.01,1),We,St.sx+br.hub.fuss[0]-.05,St.sy+F,St.sz+br.hub.fuss[1])),h||(ce(ft,Zn([[.02,.7,1.05],[.2,.82,1.3],[.4,.9,1.55],[.5,.9,1.78],[.56,.92,1.62]],.018),ot),ce(ft,Zn([[-.02,.7,1.05],[.14,.86,1.2],[.36,.93,1.42],[.46,.93,1.7],[.54,.93,1.6]],.018),ot));let Zt=et(ft,St.sx,St.sy,St.sz);ce(Zt,He(St.l1-.2,.2,.26,.032),We,St.l1/2,0,0),ce(Zt,qt(.15,.2,28),We,0,0,0),ce(Zt,qt(.14,.2,28),We,St.l1,0,0),[.0575,-.0575].forEach(F=>ce(Zt,He(.14,.025,.2,.01,1),We,br.hub.arm[0],F,-.19));let sn=[St.l1+br.knick.a*Math.cos(br.knick.alpha),br.knick.a*Math.sin(br.knick.alpha)];ce(Zt,He(.13,.09,.16,.02,1),We,sn[0],-.055,sn[1]-.01),ce(Zt,qt(.022,.2,10),Dt,sn[0],-.15,sn[1]),Di(Zt,hr,.82,.154,1.12,.1015,0,Z(-1,0,0),Z(0,0,1)),h||(Di(Zt,Ra,.09,.09,.42,.1015,0,Z(-1,0,0),Z(0,0,1)),Di(Zt,Ra,.09,.09,1.82,.1015,0,Z(-1,0,0),Z(0,0,1))),h||[.062,.022].forEach(F=>ce(Zt,Zn([[.2,F,.15],[.6,F,.165],[1.5,F,.165],[1.95,F,.15],[2.12,F,.2]],.016),ot));let Wt=et(Zt,St.l1,St.dy,0),Xt=St.l2-.42;ce(Wt,He(Xt-.06,.19,.22,.03),We,(Xt+.06)/2,0,0),ce(Wt,qt(.125,.19,28),We,0,0,0),ce(Wt,He(.09,.21,.24,.02,1),We,Xt-.045,0,0),ce(Wt,He(.02,.15,.17,.006,1),ot,Xt+.008,0,0),Di(Wt,hr,.78,.146,.96,.0965,0,Z(-1,0,0),Z(0,0,1)),h||Di(Wt,Ra,.085,.085,1.6,.0965,0,Z(-1,0,0),Z(0,0,1)),ce(Wt,He(1.1,.06,.045,.012,1),Pe,.85,-.03,.132);{let F=-St.dy-.15,$=.1,Se=br.knick,_e=-St.dy+Se.y-.065;hi(Wt,0,0,.055,F-.13,$+.02),ce(Wt,It(Se.b,.1,.06,.03),We,0,_e,0,0,-Se.beta,0),ce(Wt,qt(.022,.13,10),Dt,Se.b*Math.cos(Se.beta),_e+.05,Se.b*Math.sin(Se.beta))}let dt=et(Wt,0,0,0);ce(dt,He(2.16,.13,.15,.02),We,St.l2-.1-1.08,0,0),ce(dt,He(.24,.17,.19,.025),We,St.l2-.2,0,0),[.078,-.078].forEach(F=>ce(dt,It(.22,.085,.075,.025),We,St.l2,F,0,0,sr,0)),hi(dt,St.l2,0,.032,-.092,.092),ce(dt,He(.09,.05,.12,.012,1),We,St.l2+br.kopf.fuss[0],0,br.kopf.fuss[1]-.04);let st=et(Wt,St.l2,0,0);ce(st,He(St.l3-.06,.12,.15,.022),We,St.l3/2,0,0),ce(st,qt(.075,.12,20),We,0,0,0),ce(st,qt(.07,.12,20),We,St.l3,0,0),ce(st,He(.09,.05,.12,.012,1),We,br.kopf.arm[0],0,br.kopf.arm[1]-.04),h||ce(st,Zn([[.1,0,.09],[.4,0,.16],[.75,0,.14],[.95,.03,.02],[1,.06,-.14]],.014),ot);let On=et(st,St.l3,0,0);[.076,-.076].forEach(F=>ce(On,It(.2,.072,.085,.025),We,0,F,0,0,sr/2,0)),hi(On,0,0,.028,-.09,.09),ce(On,qe([[-.31,-.43,.01],[-.31,-.27,.05],[-.2,-.16,.07],[.14,-.15,.06],[.31,-.26,.04],[.31,-.37,.01],[.27,-.41,.01]],St.kopf,.014),We),ce(On,He(1,.07,.04,.012,1),We,0,-.02,-.14),[1,-1].forEach(F=>ce(On,qe([[-.34,-.26,.03],[-.34,-.44,.02],[-.27,-.5,.04],[.3,-.5,.08],[.37,-.4,.03],[.33,-.26,.03]],.03,0),Pt,F*(St.kopf/2+.02))),ce(On,un(.07,St.kopf-.04,16),Dt,0,-.36,-.44),ce(On,He(St.kopf-.04,.02,.15,.008,1),ot,0,.31,-.43),ce(On,un(.075,.16,16),Pt,St.kopf/2+.11,-.06,-.3),ce(On,He(.05,.46,.26,.03),Pt,-St.kopf/2-.05,0,-.31),Di(On,hr,.5,.094,0,.3115,-.31,Z(-1,0,0),Z(0,0,1));let pn=[[br.hub.rohr,.06,.032,St.sy],[br.knick.rohr,.054,.03,St.sy+br.knick.y],[br.kopf.rohr,.044,.024,St.sy+St.dy]].map(F=>{let $=et(ft,0,F[3],0),Se=F[0],_e=F[1],Xe=F[2];ce($,qt(_e*.8,.075,14),Pt,0,0,0),ce($,un(_e,Se-.05,16),We,(Se+.05)/2,0,0),ce($,un(_e*1.12,.05,16),Pt,Se-.01,0,0);let ze=new kn(un(Xe,1,12).translate(.5,0,0),H);ze.position.x=Se,ze.renderOrder=40,ze.castShadow=ze.receiveShadow=Ge,$.add(ze),we.push(ze);let Mt=et($,0,0,0);return ce(Mt,qt(_e*.72,.07,14),Pt,0,0,0),ce(Mt,un(Xe*1.5,.07,10),Pt,-.045,0,0),{g:$,lr:Se,stange:ze,auge:Mt}});function Vt(F,$,Se,_e,Xe){let ze=Math.hypot(_e-$,Xe-Se);F.g.position.x=$,F.g.position.z=Se,F.g.rotation.y=-Math.atan2(Xe-Se,_e-$),F.stange.scale.x=Math.max(.01,ze-F.lr-.04),F.auge.position.x=ze}_n();let wi=new ti;wi.setAttribute("position",new jt(new Float32Array(18),3));let Yn=new Bs(wi,new _l({color:16777215,transparent:!0,opacity:0,blending:ks,depthWrite:!1}));Yn.renderOrder=46,Yn.frustumCulled=!1,ft.add(Yn);let qi=2.25,ns=h?11500:31e3,Xi=new Float32Array(ns*6),Fr=new Float32Array(ns*2),Si=new Float32Array(ns*2),Nr=new Float32Array(ns*2),Br=7,pi=()=>(Br=Br*16807%2147483647,Br/2147483647);for(let F=0;F<ns;F++){let $,Se;do $=pi()<.38?f-(U-.6)+(pi()-.56)*4.3:z-.15-pi()*10.5,Se=-_+(pi()<.74?-37+pi()*51:14+pi()*50);while(Math.hypot($-ee,Se-W)<.42);let _e=.42+.5*pi()*pi(),Xe=pi();Xi.set([$,Se,0,$,Se,0],F*6),Fr[F*2+1]=1,Si[F*2]=Si[F*2+1]=_e,Nr[F*2]=Nr[F*2+1]=Xe}let Zi=new ti;Zi.setAttribute("position",new jt(Xi,3)),Zi.setAttribute("aT",new jt(Fr,1)),Zi.setAttribute("aH",new jt(Si,1)),Zi.setAttribute("aK",new jt(Nr,1));let Ui={uZeit:{value:0},uKopfY:{value:0},uStartY:{value:-_-St.sy-St.dy},uSchnitt:{value:0},uX0:{value:f-U},uX1:{value:f-U+St.kopf},uDa:{value:0},uFrontY:{value:0},uGruen:{value:L},uBaumY:{value:W},uAusw:{value:Q},uBaumF:{value:new ei(so.voll,so.ein,-so.voll,-so.aus)}},Yi=new Bs(Zi,new Fn(Object.assign({},u,{depthTest:!0,uniforms:Ui,vertexShader:`attribute float aT; attribute float aH; attribute float aK;
        uniform float uZeit; uniform float uKopfY; uniform float uStartY; uniform float uSchnitt; uniform float uX0; uniform float uX1; uniform float uDa; uniform float uFrontY; uniform vec3 uGruen; uniform float uBaumY; uniform float uAusw; uniform vec4 uBaumF;
        varying vec3 vC; varying float vA;
        void main() {
          vec3 p = position; float rel = p.y - uBaumY, ausw = uAusw * (1.0 - smoothstep(uBaumF.x, uBaumF.y, rel)) * smoothstep(uBaumF.w, uBaumF.z, rel);      /* am Baum r\xFCckt der Streifen nach innen: genau der Weg des M\xE4hkopfs */
          float streifen = step(uX0 + ausw, p.x) * step(p.x, uX1 + ausw);
          float ab = streifen * uSchnitt * smoothstep(uKopfY + .05, uKopfY + .5, p.y) * step(p.y, uStartY + .45);      /* hier war der M\xE4hkopf schon */
          float kopf = streifen * uSchnitt * exp(-pow((p.y - uKopfY) / .45, 2.0));                                     /* hier ist er gerade */
          float h = mix(mix(aH, .13, ab), .14, kopf);
          vec2 wind = vec2(sin(uZeit * 1.1 + aK * 37.0 + p.y * .45), cos(uZeit * .9 + aK * 23.0 + p.x * .6)) * (.07 + .05 * fract(aK * 5.3)) * h * (1.0 - ab);
          p.xy += wind * aT; p.z = h * aT;
          vec4 mv = viewMatrix * vec4(p, 1.0); float weit = -mv.z;
          float da = smoothstep(uFrontY - 1.0, uFrontY + 4.0, position.y);                                              /* das Gras leuchtet auf, wenn das Licht vorbeikommt */
          vA = uDa * da * mix(mix(.08, 1.0, aT), .9, ab) * mix(.3 + .7 * fract(aK * 7.1), 1.25, ab) * smoothstep(.4, 2.0, weit) * exp(-max(weit - 9.0, 0.0) * .07) * (1.0 + 3.0 * kopf);
          vC = mix(uGruen, vec3(1.0, 1.0, .92), mix(.12 + .26 * fract(aK * 3.3), .05, ab));
          gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA, 0.0, 20.0), 1.0); }"})));Yi.renderOrder=45,Yi.frustumCulled=!1,Yi.visible=!1,e.add(Yi);let ds=48,Vs=new ti;Vs.setAttribute("position",new jt(new Float32Array(ds*12),3));let uo=new Bs(Vs,new _l({color:new ln(.75,1,.6),transparent:!0,opacity:0,blending:ks,depthWrite:!1}));uo.renderOrder=46,uo.frustumCulled=!1,uo.visible=!1,e.add(uo);let qc=document.querySelector("main.lw"),Xc=(F,$,Se)=>{let _e=document.createElement(F);return _e.className=$,_e.setAttribute("aria-hidden","true"),_e.innerHTML=Se,qc&&qc.appendChild(_e),_e},Yo=Xc("p","dk-schild","<i></i>"+(S.schild||"F\xFCr "+(v.name||"euch")+" inszeniert")),Ko=Xc("p","dk-hinweis","<i></i>"+(S.hinweis||"Scrollen: den Arm selbst ausfahren")),qr=Xc("p","dk-mass","<b>0,00 m</b><span>Arbeitsweite ab Fahrzeugmitte</span>"),Ia=qr.querySelector("b"),Dl=document.querySelector("[data-lw-zahl]"),yh=Dl?+Dl.getAttribute("data-lw-zahl"):0,$o="",er="",wt=a(),Xr=a(),Zc=a(),ho=a(),Jo=new Wi,Yc=new Wi,Ul=new ui,Fl=[0,0,0,0],Rs=-1,Qs=0,zr={zu:"aus",wirbel:-1},Nl=-1;function Kc(F){let $=0;for(;$<_h.length-2&&F>_h[$+1][0];)$++;let Se=_h[$],_e=_h[$+1],Xe=s((F-Se[0])/(_e[0]-Se[0]),0,1),ze=Xe*Xe*(3-2*Xe);for(let Mt=0;Mt<4;Mt++)Fl[Mt]=I(Se[Mt+1],_e[Mt+1],Mt===3?Xe:I(Xe,ze,.6));return Fl}function La(F){let $=F[0]*Sr,Se=F[1]*Sr,_e=F[2]*Sr,Xe=St.l2+F[3]*St.tele;return[St.sx+St.l1*Math.cos($)+Xe*Math.cos(Se)+St.l3*Math.cos(_e),St.sz+St.l1*Math.sin($)+Xe*Math.sin(Se)+St.l3*Math.sin(_e)]}let Qo=La(_h[0].slice(1))[0]+St.kopf/2,fo=1.78;return{groesse(F){fo=F},bild(F){let $=F.t,Se=$>mn(.576)&&$<.999;ft.visible=Qe.visible=Yi.visible=uo.visible=Se;let _e=r(Ei.an[0],Ei.an[1],$)*(1-r(Ei.raus[0],Ei.raus[1],$)),Xe=r(mn(9.8),mn(10.15),$);if(F.ton&&F.ton.ereignis){let ai=$<=mn(.128)||$>mn(9.8)?"aus":$<Ei.arm[0]?"ruhe":$<Ei.senken[0]?"wirbel":$<Ei.senken[1]?"stopp":"finale",Kn=Math.round(s(($-Ei.arm[0])/(Ei.arm[1]-Ei.arm[0]),0,1)*16)/16;Kn!==zr.wirbel&&(zr.wirbel=Kn,F.ton.ereignis("station-wirbel",Kn)),ai!==zr.zu&&(zr.zu=ai,F.ton.ereignis("station",ai))}let ze=1-r(Ei.weg[0],Ei.weg[1],$),Mt=-t.position.y-c-Wc,Vn=r(9.5,13.5,Mt)*r(Ei.an[0],Ei.an[0]+mn(.2),$)*ze;ve.visible=j.visible=Vn>.001,ve.material.uniforms.uAn.value=j.material.opacity=Vn;let tn=r(Ei.da[0],Ei.da[1],$)*ze;if(Yo.style.opacity=(r(mn(1.28),mn(1.6),$)*(1-r(mn(9.5),mn(9.75),$))).toFixed(3),!Se){qr.style.opacity=0,Ko.style.opacity=0;return}if(tn!==Nl){Nl=tn,Rn.forEach(Kn=>{Kn.opacity=tn});let ai=tn>.001&&tn<.999;$e.forEach(Kn=>{Kn.visible=ai}),we.forEach(Kn=>{Kn.visible=tn>.001})}let Yt=r(_-4,_+6,F.front)*(1-Xe),fn=r(Ei.lampe[0],Ei.lampe[1],$)*ze;it.intensity=1.7*Yt,Ee.intensity=1.1*Yt,mt.color.setRGB(2.6*fn,2.4*fn,1.9*fn),wn.color.setRGB(.95*tn,.9*tn,.8*tn),k.color.setRGB(.5*tn,.2*tn,.02*tn),D.forEach(ai=>ai.material.color.setRGB(.6*fn,.56*fn,.46*fn)),ue.forEach((ai,Kn)=>{let Or=Math.pow(Math.max(0,Math.sin(F.zeit*5.2+Kn*sr)),6)*fn;ai.material.color.setRGB(1.5*Or,.7*Or,.08*Or),Bt[Kn].color.setRGB((.22+2.6*Or)*tn,(.09+1.2*Or)*tn,.01*tn)}),xe.material.opacity=Yt*tn*.6;let yi=s(($-Ei.arm[0])/(Ei.arm[1]-Ei.arm[0]),0,1),fi=r(Ei.senken[0],Ei.senken[1],$),ni=F.dt>.25||Rs<0?1:1-Math.exp(-F.dt*5.5);Rs=Rs<0?yi:Rs+(yi-Rs)*ni,Qs+=(fi-Qs)*ni;let ii=B($*Wm),Oi=-_-ii,Fi=Oi-St.sy-St.dy,Ni=ne(Fi-W),mi=Kc(Rs),kr=Qs*Qs*(3-2*Qs);for(let ai=0;ai<4;ai++)mi[ai]=I(I(mi[ai],Hm[ai],kr),Gm[ai],Ni*kr);let fr=mi[0]*Sr,po=mi[1]*Sr,Bl=mi[2]*Sr,$c=mi[3]*St.tele;Zt.rotation.y=-fr,Wt.rotation.y=-(po-fr),dt.position.x=$c,st.position.x=St.l2+$c,st.rotation.y=-(Bl-po),On.rotation.y=Bl;{let ai=Math.cos(fr),Kn=Math.sin(fr),Or=Math.cos(po),Ti=Math.sin(po),Zr=Math.cos(Bl),Cs=Math.sin(Bl),Hi=St.sx+St.l1*ai,Mi=St.sz+St.l1*Kn,is=St.l2+$c,da=Hi+is*Or,hn=Mi+is*Ti,ar=br.hub,el=br.knick,Ps=br.kopf,go=el.beta+po;Vt(pn[0],St.sx+ar.fuss[0],St.sz+ar.fuss[1],St.sx+ar.arm[0]*ai-ar.arm[1]*Kn,St.sz+ar.arm[0]*Kn+ar.arm[1]*ai),Vt(pn[1],St.sx+sn[0]*ai-sn[1]*Kn,St.sz+sn[0]*Kn+sn[1]*ai,Hi+el.b*Math.cos(go),Mi+el.b*Math.sin(go)),Vt(pn[2],da+Ps.fuss[0]*Or-Ps.fuss[1]*Ti,hn+Ps.fuss[0]*Ti+Ps.fuss[1]*Or,da+Ps.arm[0]*Zr-Ps.arm[1]*Cs,hn+Ps.arm[0]*Cs+Ps.arm[1]*Zr)}let zl=La(mi),Mh=zl[0]+St.kopf/2,kl=U*s((Mh-Qo)/(U-Qo),0,1);ft.position.y=Oi,Zo.forEach(ai=>{ai.rotation.x=-ii/.56}),be.target.position.set(f-3.2,Oi+1.6,1.2),be.position.copy(be.target.position).addScaledVector(Et,22),Ge&&(be.shadow.needsUpdate=tn>.001);{let ai=Vs.attributes.position.array,Kn=Ui.uStartY.value+.4,Or=Math.min(Kn,Fi+.3),Ti=Ui.uX0.value,Zr=Ui.uX1.value;for(let Cs=0;Cs<ds;Cs++){let Hi=I(Kn,Or,Cs/ds),Mi=I(Kn,Or,(Cs+1)/ds),is=Q*ne(Hi-W),da=Q*ne(Mi-W);ai.set([Ti+is,Hi,.15,Ti+da,Mi,.15,Zr+is,Hi,.15,Zr+da,Mi,.15],Cs*12)}Vs.attributes.position.needsUpdate=!0,uo.material.opacity=.85*kr*r(.3,1.2,Kn-Or)*(1-Xe)}Ui.uZeit.value=F.zeit,Ui.uKopfY.value=Fi,Ui.uSchnitt.value=kr,Ui.uFrontY.value=-F.front,Ui.uDa.value=(h?.7:.55)*r(mn(.9),mn(1.92),$)*(1-Xe);{let ai=Math.hypot(t.position.x-ee,t.position.y-W),Kn=1-.86*r(11,19,ai);_t.color.setScalar(3.4*Kn),_t.envMapIntensity=.3*Kn,Rt.intensity=36*Kn}let Ol=wi.attributes.position.array,jo=Math.max(Mh,.02);Ol.set([0,qi,.04,jo,qi,.04,0,qi-.28,.04,0,qi+.28,.04,jo,qi-.28,.04,jo,qi+.28,.04]),wi.attributes.position.needsUpdate=!0;let js=r(mn(2.46),mn(2.69),$)*(1-r(mn(6.55),mn(6.8),$));Yn.material.opacity=js*.75;let mo=kl.toFixed(2).replace(".",",")+" m";if(mo!==$o&&($o=mo,Ia.textContent=mo),Ko.style.opacity=(r(mn(2.3),mn(2.56),$)*(1-r(mn(3.71),mn(4.1),$))).toFixed(3),Dl){let ai=Math.round(yh*r(mn(8.45),mn(8.85),$)),Kn=ai.toLocaleString("de-DE");Kn!==er&&(er=Kn,Dl.textContent=Kn)}if(_e>0){let ai=fo>=1.25?45:s(2*Math.atan(Math.tan(27*Sr)/fo)/Sr,45,92),Kn=fo<1,Or=s((Kn?9.5:10.9)/(2*Math.tan(ai*Sr/2)*fo),7.4,15.5),Ti=r(mn(2.37),mn(3.84),$),Zr=r(mn(4.29),mn(5.25),$),Cs=r(mn(8.45),mn(9.9),$),Hi=Or*I(.84,1,Ti),Mi=1-r(Ei.nah[0],Ei.nah[1],$),is=1-r(mn(1.73),mn(2.4),$),da=Kn?Ti:Math.max(Ti,.5*r(mn(2.11),mn(2.56),$)),hn=-_-St.sy-Hi-.93*ii-1.4*Zr-2.2*Cs-Mi*(Kn?5.5:6.2),ar=f-I(.9,Kn?4:3.45,da)-1.3*Zr+F.zx*.35+Mi*(Kn?1.2:3.4),el=I(1.8,1.95,Ti)+1.2*Zr+.8*Cs-F.zy*.2+Math.sin(F.zeit*.31)*.03-Mi*.45;wt.set(ar,hn,el),Xr.set(f-I(.7,Kn?4.1:3.55,da)+Mi*.4,Oi-St.sy,I(2,1.5,Ti)-.45*Zr-is*1.9),Zc.set(0,0,1),A&&(wt.set(f-A[0],Oi-A[1],A[2]),Xr.set(f-A[3],Oi-A[4],A[5])),ho.copy(t.position),Jo.copy(t.quaternion),Ul.lookAt(wt,Xr,Zc),Yc.setFromRotationMatrix(Ul);let Ps=Math.max(wt.y,ho.y),go=I(Ps,wt.y,r(Ei.an[1]-mn(.16),Ei.an[1],$));t.position.copy(ho).lerp(wt,_e),$<mn(3.2)&&(t.position.y=I(ho.y,go,r(Ei.an[0],Ei.an[0]+mn(.128),$))),t.quaternion.copy(Jo).slerp(Yc,_e)}qr.style.opacity=js.toFixed(3)}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),r=e.getAttribute("data-lw-konzept")||"",s=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(s);function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let c=null;try{c=document.createElement("canvas").getContext("webgl2")}catch{}if(!c){o("kein-webgl2");return}i.classList.add("lw-3d");let h="";try{let l=c.getExtension("WEBGL_debug_renderer_info");l&&(h=String(c.getParameter(l.UNMASKED_RENDERER_WEBGL)||""));let M=c.getExtension("WEBGL_lose_context");M&&M.loseContext()}catch{}c=null,n.has("grafik")&&(h=n.get("grafik"));let u=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),v=!n.has("alt"),x=(n.get("aus")||"").split(","),y=X,S=(l,M,w)=>new y(l,M,w),A=Math.PI*2,_=(l,M,w)=>Math.min(w,Math.max(M,l)),f=(l,M,w)=>{let p=_((w-l)/(M-l),0,1);return p*p*(3-2*p)},z=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),U=()=>{let l=0;for(let M=0;M<4;M++)l+=z();return(l-2)*.87},L=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new ln().setRGB(l[0],l[1],l[2],Gi));function ee(l,M){l=_(l,0,1)*6;let w=Math.min(5,Math.floor(l));return(M||new ln).copy(L[w]).lerp(L[w+1],l-w)}Object.keys(Ur.spektrum||{}).forEach(function(l){let M=Ur.spektrum[l],w=new ln().setStyle(M[0],Gi),p={};w.getRGB(p,Gi);let P=Math.max(p.r,p.g,p.b,.001);w.setRGB(p.r/P,p.g/P,p.b/P,Gi),L[+l]&&L[+l].lerp(w,_(+M[1],0,1))});let W=new ln(1,.97,.92),Q=l=>1.47+.15*l,ne=1.05,B={x:0,z:.34};function I(l){let M=[];for(let w=0;w<3;w++){let p=l+w*A/3;M.push([B.x+ne*Math.cos(p),B.z+ne*Math.sin(p)])}return M}function Z(l,M,w,p,P,q){let Y=-(l*w+M*p),oe=P/q,te=1-oe*oe*(1-Y*Y);if(te<0)return null;let ge=oe*Y-Math.sqrt(te);return[oe*l+ge*w,oe*M+ge*p]}function Ae(l,M){let w=I(l),p=-50,P=0,q=1,Y=0,oe=!1,te=[];for(let ge=0;ge<6;ge++){let fe=null;for(let pe=0;pe<3;pe++){let ke=w[pe],Oe=w[(pe+1)%3],tt=Oe[0]-ke[0],je=Oe[1]-ke[1],de=q*je-Y*tt;if(Math.abs(de)<1e-9)continue;let ct=((ke[0]-p)*je-(ke[1]-P)*tt)/de,yn=((ke[0]-p)*Y-(ke[1]-P)*q)/de;if(ct>1e-6&&yn>=0&&yn<=1&&(!fe||ct<fe.t)){let Lt=je,rt=-tt,pt=Math.hypot(Lt,rt);Lt/=pt,rt/=pt;let Ot=(ke[0]+Oe[0])/2-B.x,bt=(ke[1]+Oe[1])/2-B.z;Lt*Ot+rt*bt<0&&(Lt=-Lt,rt=-rt),fe={t:ct,nx:Lt,nz:rt,s:yn,k:pe}}}if(!fe)return null;if(p+=q*fe.t,P+=Y*fe.t,te.push([p,P,fe.s,fe.k]),oe){let pe=Z(q,Y,-fe.nx,-fe.nz,M,1);if(pe)return{ein:te[0],aus:[p,P],d:pe};let ke=q*fe.nx+Y*fe.nz;q-=2*ke*fe.nx,Y-=2*ke*fe.nz}else{let pe=Z(q,Y,fe.nx,fe.nz,1,M);if(!pe)return null;q=pe[0],Y=pe[1],oe=!0}}return null}let me=0,be=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let M=Ae(l,Q(.5));if(!M)continue;let w=Math.atan2(M.d[1],M.d[0]);w>.2&&w<be&&M.ein[2]>.3&&M.ein[2]<.7&&(be=w,me=l)}let J={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:Ur.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},Te=l=>_((l-J.geburt[0])/(J.geburt[1]-J.geburt[0]),0,1),it=J.bruch,Ee=J.ideen[1]+8e-4,ht={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(Ur.worte){let l=Ur.worte;l.funke&&(ht.funke=l.funke),l.fest&&l.fest.length&&(ht.fest=l.fest),l.linie&&l.linie.length===8&&(ht.linie=l.linie),l.versteckt&&l.versteckt.length&&(ht.versteckt=l.versteckt.concat(ht.versteckt.slice(0,l.allgemeineDazu||0)))}let Et=Ur.konzept&&Ur.konzept.length===7?Ur.konzept:null,Ge=7,Rn=u?.4:.25,Sn=fp&&fp.baue?fp:null,Ue=.875,Ye=Sn?Sn.weg*100/1400:0,zt=1+Ye,We=l=>l>Ue?l+Ye:l,en=l=>l<=Ue?l:l<=Ue+Ye?Ue:l-Ye,In=l=>Ye?_((l-Ue)/Ye,0,1):0,Pt=l=>/^s3:/.test(l)?Ue+parseFloat(l.slice(3))*Ye:We(+l),cn=-22,Pe=[28,45],ot=60,H=Sn?Sn.laenge:0,Nt=ot+H,lt=-18.5,Dt=-4.6,mt=-8.6,wn=3.6,Bt=1.1,k=l=>wn*(1-.93*f(mt,Dt,l)),R=cn+.8,he=lt-.75,we=he+.3,$e=2.6,Ce=8,$t=1.26,gt=u?1.4:1.9,Ht=.55,Xn=we+$e+2.45,et=l=>Xn+l*$t,ce=8.6,_n=1,Tn=.35,He=1.5,qt=9.4,un=1,An=qt+(Ge-1)*un,le=l=>ce+(l-3)*_n,At=l=>He*(l-3)*(l-3)/9,Ie=l=>2*He*(l-3)/(9*_n),qe=l=>qt+l*un,xt=Math.ceil(Nt/Rn)+1,It=Math.ceil((An+2)/Rn)+1,Un=l=>l/(Ge-1),Zn=[];for(let l=0;l<Ge;l++)Zn.push(Ae(me,Q(Un(l))));let hi=Zn[0].ein[0],rn=[{s:Pe[0],b:5.2,h:3.25,u:.05,leit:0,leitText:Ur.leit&&Ur.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:Ur.werkNamen&&Ur.werkNamen[0]||"Engelshove Bau",url:"https://www.engelshove.de/"},{s:Pe[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:Ur.leit&&Ur.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];rn.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=ee(l.u)});let Di=rn[1].unten_s+5,ki=rn.slice(),Hs=Sn?{s:Di+(Sn.zone[0]+Sn.zone[1])/2,b:Sn.breite,h:Sn.zone[1]-Sn.zone[0],oben_s:Di+Sn.zone[0],unten_s:Di+Sn.zone[1],leit:Sn.leit,leitText:Ur.station&&Ur.station.leitText||""}:null;Hs&&ki.push(Hs);let Ts=new Float32Array(Ge),hr=u?An+1.05:An+(Et?2.3:.15);function ao(l,M,w){let p=ki[l];return M!==p.leit?0:l===ki.length-1?1-f(p.unten_s+.6,p.unten_s+3,w):1}let Ra=S(),Xo=S(),ft=[0,0,0,0];function oo(l,M,w){let p=M.d[1]/M.d[0],P=M.aus[1],q=M.aus[0],Y=le(l),oe=qe(l),te=2*(q+(Y-P)/p)-oe,ge=Math.max(oe-te,.5),fe=_((w-te)/ge,0,1);return w<=te?(ft[0]=P+p*(w-q),ft[1]=p):w>=oe?(ft[0]=Y,ft[1]=0):(ft[0]=P+p*(te-q)+p*(w-te-ge*fe*fe*fe*(1-.5*fe)),ft[1]=p*(1-fe*fe*(3-2*fe))),ft[2]=fe,ft[3]=At(l)*f(te,oe+1.5,w),ft}function As(l,M,w,p,P){let q=w[l],Y=f(1.5,6,M),oe=(q.aus[0]+q.d[0]*M)*(1-Y)+M*Y,te=oo(l,q,oe),ge=te[0],fe=te[1],pe=te[2],ke=te[3],Oe=l===3?0:ke/At(l);p.set(ge,-oe,ke),P.set(1,fe,Ie(l)*Oe+.42*Math.sin(Math.PI*pe)).normalize();let tt=l<Ge-1?l+1:l-1;te=oo(tt,w[tt],oe);let je=Math.max(.012,Math.hypot(te[0]-ge,te[3]-ke)/Math.sqrt(1+fe*fe)*.52),de=Math.min(je,Tn)*(1+(l===rn[0].leit?.78:.55)*Ts[l]*f(qt-1.2,qt-.2,M)),ct=1-f(.8,1.15,je/Tn);for(let rt=0;rt<ki.length;rt++){let pt=ki[rt],Ot=rt===ki.length-1;if(M<pt.oben_s-7||!Ot&&M>pt.unten_s+6.4)continue;let bt=f(pt.oben_s-7,pt.oben_s-.8,M)*(Ot?1:1-f(pt.unten_s+.8,pt.unten_s+6.4,M)),ye=0,Mn=0;for(let Gn=0;Gn<Ge;Gn++){let Je=1+1.4*ao(rt,Gn,M);ye+=Je,Gn<l&&(Mn+=Je)}let Ct=1+1.4*ao(rt,l,M);Ra.set(ce+((Mn+Ct/2)/ye-.5)*pt.b,-M,-.06),p.lerp(Ra,bt),Xo.set(1,0,0),P.lerp(Xo,bt).normalize(),de+=(Ct/ye*pt.b/2*1.02-de)*bt,ct=Math.max(ct,bt)}let yn=ki[ki.length-1].unten_s+.8,Lt=_((M-yn)/(Nt-.15-yn),0,1);return Lt>0&&(p.x+=(ce-p.x)*Lt,p.z*=1-Lt,de=Math.max(.012,de*(1-Lt)*(1+1.8*Lt))),[de,ct]}let $s=new Float32Array(xt*Ge*4),Js=new Float32Array(xt*Ge*4),lo=S(),co=S(),Ca=Zn;function Zo(l,M){Ca=l;for(let w=0;w<Ge;w++)for(let p=0;p<M;p++){let P=As(w,p*Rn,l,lo,co),q=(w*xt+p)*4;$s[q]=lo.x,$s[q+1]=lo.y,$s[q+2]=lo.z,$s[q+3]=P[0],Js[q]=co.x,Js[q+1]=co.y,Js[q+2]=co.z,Js[q+3]=P[1]}}Zo(Zn,xt);function Pa(l){let M=new Ac(l,xt,Ge,ws,Zs);return M.minFilter=M.magFilter=es,M.needsUpdate=!0,M}let D=Pa($s),ue=Pa(Js),xe=!1;function ve(l,M){let[w,p]=rn,P=Hs,q=1-Math.exp(-M*7),Y=[f(hr,hr+.6,l)*(1-f(w.unten_s+2,w.unten_s+4,l)),f(w.unten_s+5.15,w.unten_s+5.75,l)*(1-f(p.unten_s+2,p.unten_s+4,l))];P&&Y.push(f(p.unten_s+5.15,p.unten_s+5.75,l)*(1-f(P.unten_s+2,P.unten_s+4,l)));let oe=!1,te=new Float32Array(Ge);ki.forEach((ge,fe)=>{te[ge.leit]=Math.max(te[ge.leit],Y[fe])}),ki.map(ge=>ge.leit).filter((ge,fe,pe)=>pe.indexOf(ge)===fe).forEach(ge=>{let fe=Ts[ge]+(te[ge]-Ts[ge])*q;Math.abs(te[ge]-fe)<.002&&(fe=te[ge]),fe!==Ts[ge]&&(Ts[ge]=fe,oe=!0)}),st.uLeitA.value=Ts[w.leit],st.uLeitB.value=Ts[p.leit],st.uLeitC.value=P&&P.leit!==w.leit&&P.leit!==p.leit?Ts[P.leit]:0,(oe||!xe)&&(xe=!0,Zo(Ca,xt),D.needsUpdate=!0,ue.needsUpdate=!0)}let j=new rp({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Qe=window.devicePixelRatio||1,Rt=Math.min(Qe,u?1.5:2),Gt=Math.min(Qe,u?1:1.25),_t=v?(function(){let l=(p,P,q)=>({pr:Math.min(Qe,p),schein:1,menge:P,ms:q});if(u){let p=[1.5,1.25,1].filter(P=>P<=Qe+.01);return p.length||p.push(Qe),p.map(P=>l(P,1,0)).concat([l(.85,.55,0),l(.7,.4,0)])}let M=Math.min(Qe,2),w=[M];return[1.5,1.25,1].forEach(p=>{p<w[w.length-1]-.01&&w.push(p)}),w.map(p=>l(p,1,4)).concat([l(1,1,0),l(.8,.8,0),l(.65,.55,0),l(.5,.4,0)])})():(function(){let l=[Rt];[1.5,1.25,1].forEach(p=>{p<l[l.length-1]-.01&&p>=Gt-.01&&l.push(p)});let M=l.map(p=>({pr:p,schein:1,menge:1})),w=l[l.length-1];return M.push({pr:w,schein:.62,menge:1},{pr:w,schein:.62,menge:.55}),M})(),Zt=1,sn=!v||u?0:/swiftshader|basic render|llvmpipe|softpipe/i.test(h)?_t.length-1:/intel(?!.*arc)|radeon(\(tm\)|™)? (vega \d+ )?graphics|mali|adreno|videocore/i.test(h)?_t.findIndex(l=>!l.ms):0,Wt=u||v&&!_t[sn].ms?.5:.75;v&&!u&&i.toggleAttribute("data-lw-spar",!_t[sn].ms),j.setPixelRatio(_t[sn].pr),j.setClearColor(0,1);let Xt=new ko,dt=new Wr(45,1,.05,300),st={uFront:{value:cn},uZeit:{value:0},uMaus:{value:new Ze(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:L},tC:{value:D},tB:{value:ue},uWelle0:{value:new ei(0,0,0,-99)},uWelle1:{value:new ei(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new ei(0,22,0,0)},uStrahlL:{value:new ei(0,0,0,0)},uRingL:{value:new ei(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},On=(l,M)=>{let w={};return l.forEach(p=>{w[p]=st[p]}),Object.assign(w,M||{})},pn={blending:ks,depthWrite:!1,depthTest:!1,transparent:!0},Vt=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,wi=`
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
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,qi=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,ns=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${xt}.0; const float NB = ${Ge}.0; const float DS = ${Rn.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${rn[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${rn[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${Hs?Hs.leit:99}.0))) * uLeitC) * smoothstep(${(qt-1.2).toFixed(2)}, ${(qt-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(qt-1.2).toFixed(2)}, ${(qt-.2).toFixed(2)}, s); }`;(function(){let l=Ge*xt*2,M=new Float32Array(l),w=new Float32Array(l),p=new Float32Array(l),P=[];for(let Lt=0,rt=0;Lt<Ge;Lt++)for(let pt=0;pt<xt;pt++)for(let Ot=0;Ot<2;Ot++,rt++)M[rt]=pt*Rn,w[rt]=Ot?1:-1,p[rt]=Lt;for(let Lt=0;Lt<Ge;Lt++)for(let rt=0;rt<xt-1;rt++){let pt=(Lt*xt+rt)*2;P.push(pt,pt+1,pt+2,pt+1,pt+3,pt+2)}let q=new ti;q.setAttribute("position",new jt(new Float32Array(l*3),3)),q.setAttribute("aS",new jt(M,1)),q.setAttribute("aU",new jt(w,1)),q.setAttribute("aI",new jt(p,1)),q.setIndex(P);let Y=new kn(q,new Fn(Object.assign({side:ji,uniforms:On(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:Vt+wi+ns+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Vt+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},pn)));Y.frustumCulled=!1,Y.renderOrder=3,Xt.add(Y),st.bandHell=Y.material.uniforms.uHell;let oe=u?900:2600,te=oe*2,ge=new Float32Array(te),fe=new Float32Array(te),pe=new Float32Array(te),ke=new Float32Array(te),Oe=new Float32Array(te),tt=new Float32Array(te);for(let Lt=0;Lt<oe;Lt++){let rt=Math.floor(z()*Ge),pt=z()*Nt,Ot=(z()*2-1)*.95,bt=1.6+z()*3.4,ye=z()*100;for(let Mn=0;Mn<2;Mn++){let Ct=Lt*2+Mn;ge[Ct]=rt,fe[Ct]=pt,pe[Ct]=Ot,ke[Ct]=bt,Oe[Ct]=ye,tt[Ct]=Mn}}let je=new ti;je.setAttribute("position",new jt(new Float32Array(te*3),3)),[["aI",ge],["aS0",fe],["aU",pe],["aV",ke],["aK",Oe],["aEnde",tt]].forEach(Lt=>je.setAttribute(Lt[0],new jt(Lt[1],1)));let de=Lt=>new Fn(Object.assign({uniforms:On(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Vt+wi+ns+Yn+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Nt.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Lt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Lt?qi+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},pn)),ct=new Bs(je,de(!1)),yn=new Oo(je,de(!0));ct.frustumCulled=yn.frustumCulled=!1,ct.renderOrder=yn.renderOrder=4,Xt.add(ct,yn),st.flussGroesse=yn.material.uniforms.uGroesse})();let Xi=(function(){let l=u?240:420,M=l*2,w=new Float32Array(M),p=new Float32Array(M),P=[],q=we-.3,Y=hi+.02;for(let fe=0;fe<l;fe++)for(let pe=0;pe<2;pe++)w[fe*2+pe]=q+(Y-q)*fe/(l-1),p[fe*2+pe]=pe?1:-1;for(let fe=0;fe<l-1;fe++){let pe=fe*2;P.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}let oe=new ti;oe.setAttribute("position",new jt(new Float32Array(M*3),3)),oe.setAttribute("aS",new jt(w,1)),oe.setAttribute("aSeite",new jt(p,1)),oe.setIndex(P);let te=[];for(let fe=0;fe<Ce;fe++)te.push(new ei(99,0,99,0));let ge=new kn(oe,new Fn(Object.assign({side:ji,uniforms:On(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:te}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Vt+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Ce}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Ce}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(we-.06).toFixed(3)}, ${(we+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},pn)));return ge.frustumCulled=!1,ge.renderOrder=6,ge.visible=!1,Xt.add(ge),ge})(),Fr=.46,Si=S(1,0,0),Nr=S(0,Math.sin(Fr),-Math.cos(Fr)),Br=S(0,Math.cos(Fr),Math.sin(Fr)),pi=u?.7:1.02,Zi=.085,Ui=new kn(new ur(2*pi+1.8,2*pi+1.8),new Fn(Object.assign({side:ji,uniforms:{uZeit:st.uZeit,uR:{value:pi},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:pi+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Vt+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},pn)));Ui.rotation.x=-Math.PI/2+Fr,Ui.renderOrder=5,Ui.frustumCulled=!1,Ui.visible=!1,Xt.add(Ui);let Yi=new kn(new ur(1,1),new Fn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},pn)));Yi.renderOrder=11,Yi.frustumCulled=!1,Yi.visible=!1,Xt.add(Yi);let ds=new kn(new ur(16,16),new Fn(Object.assign({side:ji,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},pn)));ds.rotation.x=-Math.PI/2+Fr,ds.renderOrder=8,ds.frustumCulled=!1,ds.visible=!1,Xt.add(ds);let Vs=ht.linie.map((l,M)=>({text:l,j:M,seite:M%2?-1:1,p:[S(),S(),S(),S()],z:new ei,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),uo=(function(){let l=u?56:90,M=Ce*l*2,w=new Float32Array(M),p=new Float32Array(M),P=new Float32Array(M),q=[];for(let ge=0,fe=0;ge<Ce;ge++)for(let pe=0;pe<l;pe++)for(let ke=0;ke<2;ke++,fe++)w[fe]=ge,p[fe]=pe/(l-1),P[fe]=ke?1:-1;for(let ge=0;ge<Ce;ge++)for(let fe=0;fe<l-1;fe++){let pe=(ge*l+fe)*2;q.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}let Y=new ti;Y.setAttribute("position",new jt(new Float32Array(M*3),3)),Y.setAttribute("aJ",new jt(w,1)),Y.setAttribute("aT",new jt(p,1)),Y.setAttribute("aSeite",new jt(P,1)),Y.setIndex(q);let oe=ge=>Vs.map(fe=>fe.p[ge]),te=new kn(Y,new Fn(Object.assign({side:ji,uniforms:On(["uFront","uZeit"],{uP0:{value:oe(0)},uP1:{value:oe(1)},uP2:{value:oe(2)},uP3:{value:oe(3)},uZ:{value:Vs.map(ge=>ge.z)},uBreite:{value:u?.034:.03}}),vertexShader:`uniform vec3 uP0[${Ce}]; uniform vec3 uP1[${Ce}]; uniform vec3 uP2[${Ce}]; uniform vec3 uP3[${Ce}]; uniform vec4 uZ[${Ce}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Vt+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},pn)));return te.frustumCulled=!1,te.renderOrder=6,te.visible=!1,Xt.add(te),te})();function qc(l,M,w){let p=1-M,[P,q,Y,oe]=l.p;return w.set(p*p*p*P.x+3*p*p*M*q.x+3*p*M*M*Y.x+M*M*M*oe.x,p*p*p*P.y+3*p*p*M*q.y+3*p*M*M*Y.y+M*M*M*oe.y,p*p*p*P.z+3*p*p*M*q.z+3*p*M*M*Y.z+M*M*M*oe.z)}function Xc(l){Vs.forEach(function(M,w){let p=et(w),P=(l?.98:1.5)+(l?.1:.2)*(w*7%3)/2,q=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][w]*(l?.45:1),Y=(l?1.75:2.05)+.14*(w*5%3),[oe,te,ge,fe]=M.p;if(fe.set(0,-(p-Ht),0),oe.set(M.seite*P,fe.y+Y,q),te.set(oe.x*.42,oe.y-.22,oe.z*.42),ge.copy(fe),ge.y+=.95,a){let pe=new X,ke=0,Oe=1;for(let de=0;de<22;de++){let ct=(ke+Oe)/2;qc(M,ct,pe),Math.hypot(pe.x,pe.z)>.09?ke=ct:Oe=ct}qc(M,Oe,pe),M.pT=(M.pT||new X).copy(pe);let tt=0,je=1;for(let de=0;de<22;de++){let ct=(tt+je)/2;ct*ct*(3-2*ct)*.55+ct*.45<Oe?tt=ct:je=ct}M.vor=(1-je)*gt}})}let Yo=Nl();Yo.visible=!1;let Ko=u?8:16,qr=14,Ia=(function(){let l=Ko*(qr+1)*2,M=new Float32Array(l*3),w=new Float32Array(l*3),p=new Float32Array(l),P=new Float32Array(l),q=new Float32Array(l),Y=new Float32Array(l),oe=[];for(let pe=0;pe<Ko;pe++)for(let ke=0;ke<=qr;ke++)for(let Oe=0;Oe<2;Oe++){let tt=(pe*(qr+1)+ke)*2+Oe;p[tt]=Oe?1:-1,P[tt]=ke/qr}for(let pe=0;pe<Ko;pe++)for(let ke=0;ke<qr;ke++){let Oe=(pe*(qr+1)+ke)*2;oe.push(Oe,Oe+1,Oe+2,Oe+1,Oe+3,Oe+2)}let te=new ti;te.setAttribute("position",new jt(M,3).setUsage(Ys)),te.setAttribute("aTan",new jt(w,3).setUsage(Ys)),te.setAttribute("aSeite",new jt(p,1)),te.setAttribute("aK",new jt(P,1)),te.setAttribute("aA",new jt(q,1).setUsage(Ys)),te.setAttribute("aB",new jt(Y,1).setUsage(Ys)),te.setIndex(oe);let ge=new kn(te,new Fn(Object.assign({side:ji,uniforms:On(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},pn)));ge.frustumCulled=!1,ge.renderOrder=7,ge.visible=!1,Xt.add(ge);let fe=[];for(let pe=Ko-1;pe>=0;pe--)fe.push(pe);return{m:ge,g:te,pos:M,tan:w,aa:q,bb:Y,frei:fe}})();function Dl(){return Ia.frei.length?Ia.frei.pop():-1}function yh(l){l.schweif>=0&&(Ia.frei.push(l.schweif),l.schweif=-1)}let $o=[-1,-.9,1.5,1.6],er=u?88:156,wt=[],Xr=new ti,Zc=new Float32Array(er*6),ho=new Float32Array(er*2),Jo=new Float32Array(er*2),Yc=new Float32Array(er*2),Ul=new Float32Array(er*2);(function(){let l=ht.ideen,M=u?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],w=[.24,.36,.48,.9],p=0,P=0;for(let Y=0;Y<er;Y++){let oe=(Y+z()*.8)/er,te=!1,ge=oe<.55?.26+.58*oe/.55:.84+.145*(oe-.55)/.45,fe,pe,ke;if(te)fe=M[Y][0],pe=M[Y][1],ke=M[Y][2];else{let Mn=z()*A,Ct=(.55+.45*z())*(.85+.75*ge);fe=Math.cos(Mn)*Ct*(u?1:1.3),pe=Math.sin(Mn)*Ct*(u?1.5:1),pe<.12&&(pe=.12+(.12-pe)*.7),ke=U()*1}let Oe=ge-.25*z()*z(),tt=z()*A,je=Math.acos(z()*2-1),de=(u?1.3:1.75)+Math.pow(z(),.8)*(u?1.25:2.15),ct=S(Math.sin(je)*Math.cos(tt)*de*(u?.85:1.25),Math.cos(je)*de,Math.sin(je)*Math.sin(tt)*de);ct.y<0?ct.y*=.4:u&&(ct.y*=1.4);let yn="",Lt=ge>.84?.1+.04*z():.14+.04*z(),rt=z()*100,pt=z(),Ot=Math.pow(z(),2.6),bt=.62+.45*pt+1*Ot,ye=.42+1.9*Ot;wt.push({g:ge,auf:Math.max(0,ge-Oe),reise:Lt,ab:S(fe,pe,ke),heim:S(),weit:ct,k:rt,gr:bt,hell:ye,text:yn,versteckt:!te,sicht:0,ort:S(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Yc[Y*2+1]=1}wt.forEach(function(Y){let oe=Y.k*.6180339%1;Y.geb=_(Math.min(.74*oe,.06+1.5*(Y.g-Y.reise)-.1),0,.74)}),Xr.setAttribute("position",new jt(Zc,3).setUsage(Ys)),Xr.setAttribute("aA",new jt(ho,1).setUsage(Ys)),Xr.setAttribute("aG",new jt(Jo,1)),Xr.setAttribute("aEnde",new jt(Yc,1)),Xr.setAttribute("aS",new jt(Ul,1).setUsage(Ys));for(let Y=0;Y<er;Y++)Jo[Y*2]=Jo[Y*2+1]=wt[Y].gr;let q=new Float32Array(er*2);for(let Y=0;Y<er;Y++)q[Y*2]=q[Y*2+1]=wt[Y].k;Xr.setAttribute("aK",new jt(q,1))})();let Fl=(function(){let l=p=>new Fn(Object.assign({uniforms:On(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Vt+wi+Yn+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${p?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${p?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:p?qi+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},pn)),M=new Oo(Xr,l(!0)),w=new Bs(Xr,l(!1));return M.frustumCulled=w.frustumCulled=!1,M.renderOrder=w.renderOrder=7,Xt.add(M,w),st.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:w}})(),Rs=(function(){let l=u?3200:8200,M=new Float32Array(l*3),w=new Float32Array(l),p=new Float32Array(l),P=new Float32Array(l);for(let fe=0;fe<l;fe++){let pe=cn-12+z()*(Nt-cn+26),ke=pe<3,Oe=(ke?5.2:5)+Math.pow(z(),.65)*17,tt=z()*A;ke&&Math.sin(tt)*Oe>1.2&&(tt=-tt),M.set([Math.cos(tt)*Oe+ce*f(1,9,pe),-pe,Math.sin(tt)*Oe],fe*3),w[fe]=z()*100,p[fe]=(.2+z()*.42)*(1+1.6*f(0,Nt,pe)),P[fe]=pe<0?0:f(0,20,pe)*(z()<.55?1:0)}let q=new ti;q.setAttribute("position",new jt(M,3)),q.setAttribute("aK",new jt(w,1)),q.setAttribute("aH",new jt(p,1)),q.setAttribute("aF",new jt(P,1));let Y={value:1},oe=()=>{let fe=new Oo(q,new Fn(Object.assign({uniforms:On(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:Y,uDa:{value:1}}),vertexShader:Vt+wi+Yn+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:qi+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},pn)));return fe.frustumCulled=!1,fe.renderOrder=1,Xt.add(fe),fe},te=oe(),ge=oe();return ge.visible=!1,st.leereGroesse=Y,{a:te,b:ge}})(),Qs=(function(){let l=u?1300:3400,M=u?8:20,w=u?260:620,p=l+M+w,P=new Float32Array(p*3),q=new Float32Array(p),Y=new Float32Array(p),oe=new Float32Array(p);for(let Oe=0;Oe<l;Oe++){let tt=z()<.2,je=tt?cn-5+z()*(we+5-cn+5):cn-3+z()*(hi+.5-cn+3),de=tt?3.8+z()*5.4:.3+3.3*z(),ct=z()*A,yn=Math.cos(ct)*de,Lt=Math.sin(ct)*de;Lt>.8&&Math.abs(yn)<2.4&&(Lt=-Lt),P.set([yn,-je,Lt],Oe*3),q[Oe]=z()*100,Y[Oe]=.35+.9*Math.pow(z(),2.2)}{let Oe=(je,de)=>{let ct=Math.sin(je*12.9898+de*78.233)*43758.5453;return ct-Math.floor(ct)},tt=(R+he)/2;for(let je=0;je<M;je++){let de=l+je,ct=Oe(je,1)*2-1,yn=Oe(je,2)*A,Lt=Math.sqrt(1-ct*ct),rt=4.3+1.2*Oe(je,3),pt=Lt*Math.cos(yn),Ot=Lt*Math.sin(yn)*.8,bt=ct;bt>.55&&(bt=-bt),P.set([pt*rt,-tt+Ot*rt,bt*rt],de*3),q[de]=Oe(je,4)*100,Y[de]=4+3*Oe(je,5)}for(let je=0;je<w;je++){let de=l+M+je,ct=Oe(je,6)*A,yn=(Oe(je,7)<.7?.17:.5)*Math.sqrt(Oe(je,8)),Lt=we+.2+Oe(je,9)*(hi+.1-we-.2);P.set([Math.cos(ct)*yn,-Lt,Math.sin(ct)*yn],de*3),q[de]=Oe(je,10)*100,Y[de]=1,oe[de]=1}}let te=new ti;te.setAttribute("position",new jt(P,3)),te.setAttribute("aK",new jt(q,1)),te.setAttribute("aH",new jt(Y,1)),te.setAttribute("aT",new jt(oe,1));let ge={value:1},fe=()=>{let Oe=new Oo(te,new Fn(Object.assign({uniforms:On(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:ge,uHell:{value:1}}),vertexShader:Vt+wi+Yn+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(Fr).toFixed(4)}, ${Math.sin(Fr).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:qi+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},pn)));return Oe.frustumCulled=!1,Oe.renderOrder=2,Xt.add(Oe),Oe},pe=fe(),ke=fe();return ke.visible=!1,st.staubGroesse=ge,{a:pe,b:ke}})(),zr=new kn(new eo(150,40,20),new Fn({side:rr,depthWrite:!1,depthTest:!1,blending:ks,transparent:!0,uniforms:On(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Vt+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));if(zr.renderOrder=0,zr.frustumCulled=!1,Xt.add(zr),v&&x.indexOf("nebelbild")<0)try{let l=new Ec(u?256:512,{type:Dr,generateMipmaps:!1,minFilter:Lr,magFilter:Lr}),M=new ko,w=zr.material;M.add(zr),new Sc(1,400,l).update(j,M),Xt.add(zr),zr.material=new Fn({side:rr,depthWrite:!1,depthTest:!1,blending:ks,transparent:!0,uniforms:{tN:{value:l.texture},uNebel:st.uNebel},vertexShader:w.vertexShader,fragmentShader:"uniform samplerCube tN; uniform float uNebel; varying vec3 vR; void main() { gl_FragColor = vec4(textureCube(tN, vR).rgb * uNebel, 1.0); }"}),w.dispose()}catch{zr.parent!==Xt&&Xt.add(zr)}function Nl(){let l=new kn(new ur(1,1),new Fn(Object.assign({uniforms:{uZeit:st.uZeit,uSp:st.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Ze(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Vt+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},pn)));return l.frustumCulled=!1,l.renderOrder=9,Xt.add(l),l}function Kc(l,M,w,p,P){let q=l.material.uniforms,Y=2*(p*3.2+36);q.uKern.value=w,q.uHof.value=p,q.uPx.value=Y,l.position.copy(M),l.scale.setScalar(Y*P)}let La=Nl(),Qo=Nl(),fo=S(ce,-Nt,0),F=1,$=new Es;$.position.set(B.z,-B.x,0);let Se=I(me).map(l=>new Ze(l[1]-B.z,-(l[0]-B.x))),_e=(function(){let l=new ua(Se),M=new ja(l,{depth:2*F-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-F+.07),M.computeVertexNormals(),M})(),Xe=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,ze=new ir(4,4,{type:Dr,depthBuffer:!1}),Mt=new Fn({transparent:!0,depthWrite:!1,depthTest:!1,side:la,uniforms:{tHinter:{value:ze.texture},uAufl:{value:new Ze(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new X},uZeit:st.uZeit,uSp:st.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Vt+Xe+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Vn=new Fn(Object.assign({side:rr,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Xe+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},pn)),tn=new kn(_e,Mt),Yt=new kn(_e,Vn);tn.renderOrder=12,Yt.renderOrder=8;let fn=(function(){let l=[],M=[],w=[];for(let oe=0;oe<3;oe++){let te=Se[oe],ge=Se[(oe+1)%3];w.push([te.x,te.y,F,ge.x,ge.y,F])}for(let oe=0;oe<3;oe++){let te=Se[oe];w.push([te.x,te.y,F,te.x,te.y,-F])}for(let oe=0;oe<3;oe++){let te=Se[oe],ge=Se[(oe+1)%3];w.push([te.x,te.y,-F,ge.x,ge.y,-F])}let p=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],P=[.18,.36,.54,.7,.7,.7,.82,.91,1];w.forEach((oe,te)=>{let ge=te<3?p[te]:te<6?.54:[.7,.8,.9][te-6],fe=te<3?P[te]:te<6?.7:[.8,.9,1][te-6];l.push(...oe),M.push(ge,fe)});let q=new ti;q.setAttribute("position",new Wn(l,3)),q.setAttribute("aL",new Wn(M,1));let Y=new Bs(q,new Fn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},pn)));return Y.renderOrder=13,Y})();$.add(Yt,tn,fn),Xt.add($);let yi=new ti,fi=new Float32Array((Ge+1)*2*3),ni=new Float32Array((Ge+1)*2*3),ii=new Float32Array((Ge+1)*2),Oi=new ln;{let l=[];for(let M=0;M<Ge;M++){let w=M*2;l.push(w,w+1,w+2,w+1,w+3,w+2)}yi.setIndex(l);for(let M=0;M<=Ge;M++)ee((M-.5)/(Ge-1),Oi).lerp(W,.35),ni.set([1,.97,.92],M*6),ni.set([Oi.r,Oi.g,Oi.b],M*6+3),ii[M*2]=0,ii[M*2+1]=1}yi.setAttribute("position",new jt(fi,3).setUsage(Ys)),yi.setAttribute("color",new jt(ni,3)),yi.setAttribute("aD",new jt(ii,1));let Fi=new kn(yi,new Fn(Object.assign({side:ji,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:st.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},pn)));Fi.frustumCulled=!1,Fi.renderOrder=10,Xt.add(Fi);function Ni(l){for(let w=0;w<=Ge;w++){let p=l[Math.min(w,Ge-1)],P=l[Math.max(w-1,0)],q=(w/Ge-.5)*2*.07;fi.set([p.ein[1]+q,-p.ein[0],0],w*6);let Y=(p.aus[1]+P.aus[1])/2,oe=-(p.aus[0]+P.aus[0])/2,te=w===0?p.aus[1]-(l[1].aus[1]-p.aus[1])*.5:w===Ge?P.aus[1]+(P.aus[1]-l[Ge-2].aus[1])*.5:Y,ge=w===0?-p.aus[0]+(l[1].aus[0]-p.aus[0])*.5:w===Ge?-P.aus[0]-(P.aus[0]-l[Ge-2].aus[0])*.5:oe;fi.set([te,ge,0],w*6+3)}yi.attributes.position.needsUpdate=!0}Ni(Zn),Mt.uniforms.uEin.value.set(Zn[0].ein[1],-Zn[0].ein[0],0);let mi=S((Zn[0].aus[1]+Zn[Ge-1].aus[1])/2,-(Zn[0].aus[0]+Zn[Ge-1].aus[0])/2,0),kr=new kn(new ur(15,15),new Fn(Object.assign({uniforms:{uZeit:st.uZeit,uSp:st.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Vt+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},pn)));kr.position.copy(mi),kr.frustumCulled=!1,kr.renderOrder=14,Xt.add(kr);let fr=new kn(new ur(56,56),new Fn(Object.assign({side:ji,uniforms:{uSp:st.uSp,uZeit:st.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Vt+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},pn)));fr.position.copy(mi),fr.frustumCulled=!1,fr.renderOrder=14,Xt.add(fr);let po=[tn,kr,fr];function Bl(l){let M=[];for(let w=0;w<Ge;w++)M.push(Ae(l,Q(Un(w)))||Zn[w]);Zo(M,It),D.needsUpdate=!0,ue.needsUpdate=!0,Ni(M)}let $c=new ih,zl=null;function Mh(){return zl||(zl=new Promise(function(l){try{let M=navigator.userAgent,w=/^((?!chrome|android).)*safari/i.test(M),p=w?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||w&&p<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(P){let q=document.createElement("canvas");q.width=1,q.height=2;let Y=q.getContext("2d");Y.drawImage(P,0,0);let oe=Y.getImageData(0,0,1,1).data;l(oe[2]>200&&oe[0]<50)},function(){l(!1)})}catch{l(!1)}}),zl)}function kl(l,M){let w=new xr;w.colorSpace=Gi,w.anisotropy=4;let p=function(){let Y=function(){try{j.initTexture(w)}catch{}};window.requestIdleCallback?requestIdleCallback(Y,{timeout:1500}):setTimeout(Y,60)},P=function(){$c.load(l,function(Y){w.image=Y.image,w.flipY=!0,w.needsUpdate=!0,p()})},q=function(){Mh().then(function(Y){if(!Y){P();return}fetch(l).then(function(oe){if(!oe.ok)throw new Error(oe.status);return oe.blob()}).then(function(oe){return createImageBitmap(oe,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(oe){w.image=oe,w.flipY=!1,w.needsUpdate=!0,p()}).catch(P)})};return M>0?setTimeout(q,M):q(),w}let Ol=new Ac(new Uint8Array([6,7,10,255]),1,1);Ol.needsUpdate=!0,rn.forEach(function(l){let M=new Es;M.position.set(ce,-l.s,0),Xt.add(M);let w=new kn(new ur(l.b,l.h),new Fn({transparent:!0,depthWrite:!1,depthTest:!1,blending:sd,blendSrc:ad,blendDst:_c,uniforms:{uBild:{value:Ol},uBild2:{value:Ol},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:st.uZeit,uSp:st.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Vt+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));w.renderOrder=15,w.frustumCulled=!1;let p=new kn(new ur(l.b+5,l.h+5),new Fn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new Ze(l.b/(l.b+5),l.h/(l.h+5))},uZeit:st.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},pn)));p.position.z=-.08,p.renderOrder=2,p.frustumCulled=!1,M.add(p,w);let P=new kn(fr.geometry,fr.material.clone());P.position.z=-.12,P.renderOrder=14,P.frustumCulled=!1,P.visible=!1,M.add(P),l.ring=P,l.moment=-99,l.gruppe=M,l.flaeche=w.material.uniforms,l.schein=p.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let jo=["hero",1,2,4,5].map(l=>"/assets/img/ref-eh-"+l+".webp"),js=[],mo=0,ai=0,Kn=kl(jo[0]);rn[0].flaeche.uBild.value=Kn;let Or=kl("/assets/img/ref-golf-film.webp");rn[1].flaeche.uBild.value=Or;let Ti=null,Zr=null;function Cs(){Ti||(Ti=document.createElement("video"),Ti.muted=!0,Ti.loop=!0,Ti.playsInline=!0,Ti.setAttribute("playsinline",""),Ti.preload="auto",Ti.src="/assets/img/ref-golf-film.mp4",Ti.addEventListener("playing",function(){Zr||(Zr=new Hu(Ti),Zr.colorSpace=Gi,rn[1].flaeche.uBild2.value=Zr)}))}let Hi,Mi,is;if(v){j.toneMapping=fa;let l=new Aa,M="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",w=(de,ct)=>new Fn({uniforms:de,vertexShader:M,fragmentShader:ct,depthTest:!1,depthWrite:!1,toneMapped:!1}),p=de=>new ir(4,4,{type:Dr,depthBuffer:de,minFilter:Lr,magFilter:Lr,generateMipmaps:!1}),P=p(!0);P.samples=_t[sn].ms||0;let q=7,Y=[.33,.8,.56,.32,.35,.11,.21],oe=1.04,te=[],ge=[],fe=_t[sn].ms?0:1;for(let de=0;de<q;de++)te.push(p(!1)),de<q-1&&ge.push(p(!1));let pe=w({tBild:{value:P.texture},uSchwelle:{value:.6},uWeich:{value:.38},uT:{value:new Ze}},`uniform sampler2D tBild; uniform float uSchwelle; uniform float uWeich; uniform vec2 uT; varying vec2 vUv;
      vec3 hell(vec2 o) { vec3 c = texture2D(tBild, vUv + o).rgb; return c * smoothstep(uSchwelle, uSchwelle + uWeich, dot(c, vec3(.2126729, .7151522, .072175))); }
      void main() { gl_FragColor = vec4((hell(-uT) + hell(uT) + hell(vec2(uT.x, -uT.y)) + hell(vec2(-uT.x, uT.y))) * .25, 1.0); }`),ke=w({tBild:{value:null},uT:{value:new Ze}},`uniform sampler2D tBild; uniform vec2 uT; varying vec2 vUv;
      void main() { vec3 s = texture2D(tBild, vUv).rgb * 4.0 + texture2D(tBild, vUv - uT).rgb + texture2D(tBild, vUv + uT).rgb
        + texture2D(tBild, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tBild, vUv + vec2(-uT.x, uT.y)).rgb; gl_FragColor = vec4(s * .125, 1.0); }`),Oe=w({tKlein:{value:null},tEbene:{value:null},uT:{value:new Ze},uGew:{value:1},uGewKlein:{value:1}},`uniform sampler2D tKlein; uniform sampler2D tEbene; uniform vec2 uT; uniform float uGew; uniform float uGewKlein; varying vec2 vUv;
      void main() { vec3 s = texture2D(tKlein, vUv + vec2(uT.x * 2.0, 0.0)).rgb + texture2D(tKlein, vUv - vec2(uT.x * 2.0, 0.0)).rgb
        + texture2D(tKlein, vUv + vec2(0.0, uT.y * 2.0)).rgb + texture2D(tKlein, vUv - vec2(0.0, uT.y * 2.0)).rgb
        + 2.0 * (texture2D(tKlein, vUv + uT).rgb + texture2D(tKlein, vUv - uT).rgb + texture2D(tKlein, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tKlein, vUv + vec2(-uT.x, uT.y)).rgb);
        gl_FragColor = vec4(s * (uGewKlein / 12.0) + uGew * texture2D(tEbene, vUv).rgb, 1.0); }`),tt=w({tBild:{value:P.texture},tSchein:{value:ge[fe].texture},uTS:{value:new Ze(1,1)},uStaerke:{value:.5},uZeit:{value:0},uSaum:{value:7e-4}},`uniform sampler2D tBild; uniform sampler2D tSchein; uniform vec2 uTS; uniform float uStaerke; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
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
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`);Mi={strength:.5},is={uniforms:tt.uniforms};let je=1;Hi={setPixelRatio(de){je=de},glaettung(de){P.samples!==de&&(P.samples=de,P.dispose()),fe=de?0:1},setSize(de,ct){let yn=Math.max(2,Math.round(de*je)),Lt=Math.max(2,Math.round(ct*je));P.setSize(yn,Lt),pe.uniforms.uT.value.set(1/yn,1/Lt),Hi.w=yn,Hi.h=Lt;for(let rt=0;rt<q;rt++){let pt=Math.max(2,Math.round(yn*Zt/(2<<rt))),Ot=Math.max(2,Math.round(Lt*Zt/(2<<rt)));te[rt].setSize(pt,Ot),ge[rt]&&ge[rt].setSize(pt,Ot)}},render(){if(j.setRenderTarget(P),j.render(Xt,dt),x.indexOf("schein")<0){l.material=pe,pe.uniforms.uT.value.set(fe/Hi.w,fe/Hi.h),j.setRenderTarget(te[fe]),l.render(j),l.material=ke;for(let de=fe+1;de<q;de++)ke.uniforms.tBild.value=te[de-1].texture,ke.uniforms.uT.value.set(1/te[de-1].width,1/te[de-1].height),j.setRenderTarget(te[de]),l.render(j);l.material=Oe;for(let de=q-2;de>=fe;de--){let ct=de===q-2?te[q-1]:ge[de+1],yn=Oe.uniforms;yn.tKlein.value=ct.texture,yn.tEbene.value=te[de].texture,yn.uT.value.set(.5/ct.width,.5/ct.height),yn.uGew.value=fe&&de===1?oe:Y[de],yn.uGewKlein.value=de===q-2?Y[q-1]:1,j.setRenderTarget(ge[de]),l.render(j)}tt.uniforms.uStaerke.value=Mi.strength,tt.uniforms.tSchein.value=ge[fe].texture,tt.uniforms.uTS.value.set(1/ge[fe].width,1/ge[fe].height)}else tt.uniforms.uStaerke.value=0;l.material=tt,j.setRenderTarget(null),l.render(j)}}}else{let l=new ir(4,4,{type:Dr,samples:u?0:4});Hi=new lp(j,l),Hi.addPass(new cp(Xt,dt)),Mi=new Gc(new Ze(256,256),.5,.6,.78),Hi.addPass(Mi),(function(){let M=[1.36,2.45,3.53,4.6,5.7];Mi.separableBlurMaterials.forEach(w=>w.dispose()),Mi.separableBlurMaterials=M.map(function(w){let p=Math.ceil(w*3)+1,P=Mi.getSeperableBlurMaterial(p),q=[];for(let Y=0;Y<p;Y++)q.push(Math.exp(-.5*Y*Y/(w*w)));return P.uniforms.gaussianCoefficients.value=q,P}),Mi.threshold=.6,Mi.highPassUniforms.smoothWidth.value=.38})(),(function(){let M=Mi.compositeMaterial;Mi.radius=0,M.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],M.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Ze(1,1))};let w=(q,Y)=>`bik(blurTexture${q}, vUv, uTexel[${Y}])`,p=q=>`texture2D(blurTexture${q}, vUv)`;M.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${p(1)} + bloomFactors[1] * ${u?p(2):w(2,1)} + bloomFactors[2] * ${w(3,2)}
        + bloomFactors[3] * ${w(4,3)} + bloomFactors[4] * ${w(5,4)}); }`,M.needsUpdate=!0;let P=Mi.setSize.bind(Mi);Mi.setSize=function(q,Y){P(Math.max(8,Math.round(q*Zt)),Math.max(8,Math.round(Y*Zt))),Mi.renderTargetsVertical.forEach((oe,te)=>{M.uniforms.uTexel.value[te].set(1/oe.width,1/oe.height)})}})(),j.toneMapping=Fc,j.toneMappingExposure=1,Hi.addPass(new up),is=new Vc({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`}),Hi.addPass(is),x.indexOf("schein")>=0&&(Mi.enabled=!1),x.indexOf("korn")>=0&&(is.enabled=!1)}function da(l){let M=l==="p",w=M?4:8,p=null,P,q,Y,oe,te,ge,fe,pe,ke,Oe,tt,je=[],de=!1,ct=!1,yn=!1,Lt=0,rt=0;try{de=sessionStorage.getItem("lw-ton")==="aus"}catch{}let pt=M?.8:.5,Ot=()=>de||yn?0:pt*(1-.8*Lt)*(1-.85*rt),bt=Ve=>440*Math.pow(2,(Ve-69)/12),ye=0,Mn=0,Ct=0,Gn=0,Je=0,Ln=0,Cn=0,bi=0,Pn=0;function Dn(Ve,Ke){let Be=Math.floor(p.sampleRate*Ve),at=p.createBuffer(2,Be,p.sampleRate);for(let Tt=0;Tt<2;Tt++){let ut=at.getChannelData(Tt);for(let ie=0;ie<Be;ie++)ut[ie]=(Math.random()*2-1)*(Ke?Math.pow(1-ie/Be,Ke):1)}return at}let Ai={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Qi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],as=["F","C","Dm","Bb"],os={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Ri=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],gs=60/76/4,Tr=0,dn=0,vs="Dm",Ds=!0,mr=0,ia=0,or=0,ya=[],an=[38,45,50,52,57,62,64,69],gn=[38,45,50,54,57,62,64,69],vn=[38,45,50,54,57,62,66,69],Hn=[33,45,52,57,61,64,69,73],Qt=[vn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Hn],si=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Ne=0,N=0,Re=0,nt=2.5,Qn=-1,bn=0,gi=0,Kt=0,Li=0,lr=0,nr=0,$n=M?Ai.Dm.pad:an;function Pi(){let Ve=window.AudioContext||window.webkitAudioContext;if(!Ve)return!1;p=(function(){try{return new Ve(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new Ve}})(),P=p.createGain(),P.gain.value=0;let Ke=p.createDynamicsCompressor();Ke.threshold.value=-16,Ke.ratio.value=4,Ke.attack.value=.01,Ke.release.value=.3,Y=p.createAnalyser(),Y.fftSize=1024,P.connect(Ke),Ke.connect(Y),Y.connect(p.destination),q=p.createConvolver(),q.buffer=Dn(4.2,2.4);let Be=p.createGain();Be.gain.value=.55,q.connect(Be),Be.connect(P),te=p.createBiquadFilter(),te.type="lowpass",te.frequency.value=220,te.Q.value=.4,te.connect(P),te.connect(q),oe=p.createGain(),oe.gain.value=1,oe.connect(te),ge=p.createOscillator(),ge.frequency.value=5,fe=p.createGain(),fe.gain.value=0,ge.connect(fe),fe.connect(oe.gain),ge.start();for(let ut=0;ut<w;ut++){let ie=p.createGain();ie.gain.value=0,ie.connect(oe);let Bn=[-6,7].map(function(Vr){let Vi=p.createOscillator();return Vi.type="sawtooth",Vi.frequency.value=bt($n[ut]),Vi.detune.value=Vr+(ut-w/2)*1.3,Vi.connect(ie),Vi.start(),Vi}),ls=p.createOscillator(),Bi=p.createGain();ls.frequency.value=.05+ut*.021,Bi.gain.value=.008,ls.connect(Bi),Bi.connect(ie.gain),ls.start(),je.push({g:ie,os:Bn})}tt=Dn(2,0);let at=p.createBufferSource();at.buffer=tt,at.loop=!0,ke=p.createBiquadFilter(),ke.type="bandpass",ke.frequency.value=500,ke.Q.value=.7,pe=p.createGain(),pe.gain.value=0,at.connect(ke),ke.connect(pe),pe.connect(P),pe.connect(q);let Tt=p.createBiquadFilter();return Tt.type="highpass",Tt.frequency.value=4200,Oe=p.createGain(),Oe.gain.value=0,at.connect(Tt),Tt.connect(Oe),Oe.connect(P),Oe.connect(q),at.start(),!0}function xn(Ve,Ke,Be){$n=Ve,je.forEach((at,Tt)=>at.os.forEach(ut=>ut.frequency.setTargetAtTime(bt(Ve[Tt]),Be,Ke)))}function Me(Ve,Ke,Be){je.forEach((at,Tt)=>at.g.gain.setTargetAtTime(Ve[Tt]||0,Be,Ke))}function Le(Ve,Ke,Be,at,Tt,ut,ie){if(!ct||de||!(Ke>0))return;let Bn=Math.max(p.currentTime,Be||0),ls=bt(Ve),Bi=at||1.6,Vr=Tt||.006,Vi=p.createGain();Vi.gain.setValueAtTime(1e-4,Bn),Vi.gain.exponentialRampToValueAtTime(Ke,Bn+Vr),Vi.gain.exponentialRampToValueAtTime(1e-4,Bn+Vr+Bi);let Rr=p.createBiquadFilter();Rr.type="lowpass",Rr.frequency.value=Math.min(9e3,ls*(ut||4)),Rr.Q.value=.3,Rr.connect(Vi);let di=p.createOscillator();di.type=ie||"triangle",di.frequency.value=ls,di.connect(Rr);let ka=p.createOscillator(),se=p.createGain();ka.type="sine",ka.frequency.value=ls*2,se.gain.value=.16,ka.connect(se),se.connect(Rr);let yt=Vi;if(p.createStereoPanner){let Us=p.createStereoPanner();Us.pan.value=Math.random()-.5,Vi.connect(Us),yt=Us}let li=p.createGain();li.gain.value=.55,yt.connect(li),li.connect(P),yt.connect(q),di.start(Bn),ka.start(Bn),di.stop(Bn+Vr+Bi+.1),ka.stop(Bn+Vr+Bi+.1)}function De(Ve,Ke,Be,at){if(!ct||de||!(Ke>0))return;let Tt=Math.max(p.currentTime,Be||0),ut=p.createOscillator(),ie=p.createGain();ut.type="sine",ut.frequency.value=bt(Ve),ie.gain.setValueAtTime(1e-4,Tt),ie.gain.exponentialRampToValueAtTime(Ke,Tt+.012),ie.gain.exponentialRampToValueAtTime(1e-4,Tt+at),ut.connect(ie),ie.connect(P),ut.start(Tt),ut.stop(Tt+at+.1)}function Nn(Ve,Ke,Be,at,Tt,ut,ie){if(!ct||de||!(Ve>0))return;let Bn=Math.max(p.currentTime,Ke||0),ls=ie||.01,Bi=p.createBufferSource(),Vr=p.createBiquadFilter(),Vi=p.createGain();Bi.buffer=tt,Bi.loop=!0,Vr.type=at,Vr.frequency.value=Tt,Vr.Q.value=ut||.7,Vi.gain.setValueAtTime(1e-4,Bn),Vi.gain.exponentialRampToValueAtTime(Ve,Bn+ls),Vi.gain.exponentialRampToValueAtTime(1e-4,Bn+ls+Be),Bi.connect(Vr),Vr.connect(Vi),Vi.connect(P),Vi.connect(q),Bi.start(Bn),Bi.stop(Bn+ls+Be+.1)}function vi(){if(de||!p&&!Pi())return!1;if(p.state==="suspended"&&p.resume(),!ct){ct=!0,P.gain.setTargetAtTime(Ot(),p.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Ar(){return ye<=1?"Dm":ye===2?"As":ye===3?Qi[Ct]:ye===4?"Cs":as[Math.floor(Math.max(0,or-1)/2)%4]}function En(Ve){let Ke=dn%16;Ke===0&&ye===5&&or++;let Be=Ar();(Be!==vs||Ds)&&(vs=Be,Ds=!1,xn(Ai[vs].pad,.012,Ve));let at=Ai[vs],Tt=1-Ln;if(ya.length){let ut=ya.shift();Le(ut[0],ut[1],Ve,ut[2]),ut[3]&&Le(ut[3],ut[1]*.5,Ve+gs,ut[2])}else if(mr>0&&ye<=2){mr--;let ut=_(Math.floor(Mn*Ri.length)+[0,1,0,2][ia++%4]-1,0,Ri.length-1);Le(Ri[ut],.05+.04*Mn,Ve,1.1)}if(ye===0)Ke%8===0&&Math.random()<.5&&Le(at.toene[Math.floor(Math.random()*4)],.04,Ve,2.6);else if(ye===1)Ke%8===0&&!mr&&Math.random()<.5&&Le(at.toene[Math.floor(Math.random()*3)]-12,.04,Ve,2.4);else if(ye===2)Ke%4===0&&Le(Ke%8?69:57,.03+.05*Je,Ve,.9),Ke%8===0&&De(33,.08+.1*Je,Ve,.8);else if(ye===3||ye===4){(Ke===0||Ke===8)&&De(at.pad[0]<34?at.pad[0]+12:at.pad[0],.12+.012*Ct,Ve,1.4);let ut=ye===4&&Gn>.5&&Cn>.2;if(Cn>.06?ut||Ke%2===0:Ke%4===0&&Math.random()<.6){let ie=ia++;Le(at.toene[[0,1,2,3,2,1][ie%6]]+(ye===4&&ie%12>5?12:0),(.028+.03*Cn)*(1+.5*Gn),Ve,1)}ye===4&&Ke%4===0&&De(36,.05+.12*Gn,Ve,.5)}else{(Ke===0||Ke===8||Ke===14)&&De(at.pad[0]+12,(Ke===14?.1:.16)*(.4+.6*Tt),Ve,1.3),(Ke===0||Ke===8)&&Cn>.05&&De(31,.16*Math.min(1,Cn*2)*Tt,Ve,.22);let ut=ia++;if((Cn>.06?Ke%2===0:Ke%4===0)&&Le(at.toene[[0,2,1,3,2,1,3,2][ut%8]]+(ut%16>7?12:0),(.022+.03*Cn)*(.3+.7*Tt),Ve,1.1),Ke===0||Ke===8){let ie=os[vs];ie&&Le(ie[Math.max(0,or-1)%2*2+(Ke?1:0)],.05*(.5+.5*Tt),Ve,2.6,.03,3)}}dn++}function Ut(Ve,Ke){if(bi+=Ve,bi>.15){bi=0;let Be=ye===0?240:ye===1?240+420*Mn:ye===2?700+500*Je:ye===3?900+150*Ct:ye===4?2100+1500*Gn:500+2900*(1-.75*Ln),at=ye<=1?.6+.3*Mn:ye===2?.95:ye===3?.8+.04*Ct:ye===4?1.1+.2*Gn:1.15-.45*Ln;te.frequency.setTargetAtTime(Be+2400*Pn,Ke,.4),Me([.1,.085,.075,.065].map(Tt=>Tt*at),.6,Ke)}for(Tr<Ke-.5&&(Tr=Ke+.02);Tr<Ke+.14;)En(Tr),Tr+=gs}function nn(Ve,Ke){let Be=ye===4?f(.93,1,Gn):0;if(nr-=Ve,ye===5){if(Kt+=gi,Kt>1e3&&nr<=0){Kt=0,Ne=(Ne+1)%Qt.length;let Tt=1-.7*Ln;De(Qt[Ne][0]+12,.12*Tt,Ke,1.8),Le(Qt[Ne][7]+12,.04*Tt,Ke,3,.08,3),Pn=Math.max(Pn,.25*Tt)}}else Kt=0;ye===5||ye===3?(Li+=gi,Li>130&&(Li=0,Le($n[2+[0,2,1,3,2,4,3,5][lr++%8]]+12,(.018+.03*Cn)*(1-.6*Ln)*(ye===3?.7:1),Ke,1.8,.02,3))):Li=0;let at=ye<=2?an:ye===3?Ct>=5?vn:Ct>=2?gn:an:ye===4?Hn:Qt[Ne];if(at!==$n&&xn(at,.015,Ke),bi+=Ve,bi>.12){bi=0;let Tt=ye===2||ye===4?1:.72+.6*Cn,ut=[.085,.075,.07,.06,.055,.05,.045,.04],ie=ut.map(function(ls,Bi){let Vr=ye===0?Bi<2?.5:0:ye===1?Bi<2?.5+.3*Mn:_(Mn*7-(Bi-2),0,1)*.9:ye===2?1+.15*Je:ye===3?1+.05*Ct:ye===4?(1.25+.35*Gn)*(1-.75*Be):(1.2-.6*Ln)*(Bi>5?.8:1);return ls*Vr*Tt});Me(ie,ye===4?.25:.4,Ke);let Bn=ye===0?200:ye===1?200+700*Mn:ye===2?950+400*Je:ye===3?1100+170*Ct:ye===4?(2400+2200*Gn)*(1-.6*Be):600+2200*(1-.7*Ln);te.frequency.setTargetAtTime(Bn*.6*(.8+.55*Cn)+1300*Pn,Ke,ye===4?.2:.35),fe.gain.setTargetAtTime(ye===4?.3*Gn*(1-Be):0,Ke,.2),ge.frequency.setTargetAtTime(5+5*Gn,Ke,.3),Oe.gain.setTargetAtTime(ye===4?.02*Gn*(1-Be):ye===5?.005*(1-Ln):0,Ke,.3)}ye===4&&(Re-=Ve,Re<=0&&(Re=.62-.36*Gn,De(33,(.06+.16*Gn)*(1-Be),Ke,.28))),nt-=Ve,nt<=0&&ye!==4&&ye!==2&&(nt=ye===5?2+Math.random()*3:3.5+Math.random()*4,Le($n[3+Math.floor(Math.random()*5)]+12,(ye===5?.028:.018)*(1-.5*Ln),Ke,3.2,.12,3))}return{start:vi,laeuft:()=>ct&&!de,aus:()=>de,schalte(){de=!de;try{sessionStorage.setItem("lw-ton",de?"aus":"an")}catch{}return de?(p&&P.gain.setTargetAtTime(0,p.currentTime,.15),ct=!1):vi(),!de},takt(Ve,Ke,Be,at,Tt){if(!ct||de)return;let ut=p.currentTime;Math.abs((Tt||0)-Lt)>.02&&(Lt=Tt||0,yn||P.gain.setTargetAtTime(Ot(),ut,2.2)),ye=at?5:Ke<J.ideen[0]?0:Ke<J.ring[0]?1:Ke<J.zuend?2:Ke<J.linie?3:4,Ke<J.loesungen-.02?Ct=0:Ke>=J.linie&&(Ct=8),Ke<J.ideen[0]?Mn=0:Ke>=J.ring[0]&&(Mn=1),Gn=f(J.linie,it,Ke),Je=f(J.ring[0],J.zuend,Ke),Ln=f(.84,.97,Ke);let ie=Math.min(1,Math.abs(Be)*9);if(Cn+=(ie-Cn)*(1-Math.exp(-Ve*4)),Pn*=Math.exp(-Ve*.55),pe.gain.setTargetAtTime(ie*(M?.06:.1),ut,.12),ke.frequency.setTargetAtTime(350+ie*1500,ut,.2),!bn){let Bn=document.querySelector(".lw-weg");bn=Math.max(4e3,(Bn?Bn.offsetHeight:0)-innerHeight)}gi=Qn<0?0:Math.abs(Ke-Qn)*bn,Qn=Ke,M?Ut(Ve,ut):nn(Ve,ut)},ereignis(Ve,Ke){if(!ct||de)return;let Be=p.currentTime;if(M)if(Ve==="idee")Mn=_(Ke,0,1);else if(Ve==="wunsch"){let at=_(Math.floor(Mn*Ri.length),0,Ri.length-1);Nn(.05,Be,.035,"bandpass",2600,1,.003),Le(Ri[at],.095,Be,2.2,.004),Le(Ri[at]+7,.045,Be+.09,2.2)}else if(Ve==="ring")Ds=!0,Le(69,.07,Be,3,.05),Le(76,.04,Be+.1,2.8,.05);else if(Ve==="enger")Nn(.035,Be,1,"bandpass",1400,.8,2.2);else if(Ve==="zuenden2")ye=3,Ct=0,dn=0,Tr=Be+.03,Ds=!0,De(34,.42,Be,2.4),De(46,.2,Be,2),Nn(.1,Be,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((at,Tt)=>Le(at,.07,Be+.035*Tt,3.4)),Pn=.4;else if(Ve==="muendung"){Ct=Math.max(Ct,Math.min(8,Ke+1)),Ds=!0;let at=Ai[Qi[Ct]];Le(at.toene[3]+12,.055,Be,2.6,.02),De(at.pad[0]<34?at.pad[0]+12:at.pad[0],.14,Be,1.6)}else if(Ve==="bruch")ye=5,or=0,dn=0,Tr=Be+.03,Ds=!0,ia=0,De(29,.5,Be,3.2),De(41,.3,Be,2.8),Nn(.12,Be,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((at,Tt)=>Le(at,.075,Be+.03*Tt,4.2)),Pn=1;else if(Ve==="bahn")ya.length<4&&ya.push([[65,67,69,72,74,77,81][Ke%7],.06,2.2]);else if(Ve==="werk"){let at=Ai[vs];De(at.pad[0]+12,.25,Be,2.2),Nn(.05,Be,2,"highpass",2500,.5,.25),at.toene.concat([at.toene[0]+12,at.toene[2]+12]).forEach((Tt,ut)=>Le(Tt+12,.055,Be+.04*ut,3.6)),Pn=.5}else Ve==="welle"?ya.length<3&&ya.push([Ai[vs].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Ve==="zuenden"?(Le(74,.09,Be,2.6),Le(81,.05,Be+.12,2.4)):Ve==="funke"?(Le(62,.08,Be,2.6),Le(69,.06,Be+.14,2.6),Le(74,.05,Be+.28,2.8)):Ve==="feld"?(Le(77,.04,Be,2.4),Le(81,.03,Be+.12,2.4)):Ve==="tipp"&&Le([72,74,77,79,81,84][Ke%6],.018,Be,.7);else if(Ve==="idee")Mn=_(Ke,0,1);else if(Ve==="wunsch"){let at=si[_(Math.floor(Mn*si.length),0,si.length-1)];Nn(.05,Be,.035,"bandpass",2600,1,.003),Le(at,.09,Be,2.6,.006,3),Le(at+7,.04,Be+.08,2.4,.01,3),oe.gain.setTargetAtTime(1.18,Be,.03),oe.gain.setTargetAtTime(1,Be+.09,.22)}else Ve==="ring"?(Le(69,.05,Be,3.6,.45,2.5),Le(76,.03,Be+.1,3.4,.5,2.5)):Ve==="enger"?Nn(.05,Be,1,"bandpass",1400,.8,2.2):Ve==="zuenden2"?(De(26,.5,Be,2.6),De(38,.3,Be,2.2),Nn(.14,Be,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((at,Tt)=>Le(at,.05,Be+.02*Tt,4,.15,2.5)),Pn=.5):Ve==="muendung"?(Ct=Math.max(Ct,Math.min(8,Ke+1)),Le([62,64,66,69,71,74,76,78][Ke%8],.055,Be,3.2,.18,2.5),De(38,.1,Be,1.6)):Ve==="bruch"?(ye=5,Ne=0,N=0,De(26,.6,Be,3.6),De(38,.35,Be,3.2),Nn(.07,Be,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((at,Tt)=>Le(at,.05,Be+.015*Tt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(at=>Le(at[0],.075,Be+at[1],at[2],.07,3.5)),Pn=1):Ve==="bahn"?(Ne=[0,2,1,3,0,2,3][Ke%7],nr=2.5,Kt=0,De(Qt[Ne][0]+12,.16,Be,2),Nn(.03,Be,1.2,"highpass",2200,.5,.15),Le([62,66,69,74,78,81,86][Ke%7],.06,Be,2.8,.05,3),Le(Qt[Ne][5]+12,.035,Be+.12,2.6,.05,3),Pn=Math.max(Pn,.4)):Ve==="werk"?(Ne=0,nr=4,Kt=0,De(26,.42,Be,3),De(38,.3,Be,2.6),Nn(.05,Be,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((at,Tt)=>Le(at,.045,Be+.015*Tt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(at=>Le(at[0],.06,Be+at[1],at[2],.07,3.5)),Pn=.8):Ve==="welle"?Le($n[4+Math.floor(Math.random()*4)]+12,.035,Be,2.6,.06,2.5):Ve==="zuenden"?(Le(74,.06,Be,2.8,.02,3),Le(81,.03,Be+.1,2.6,.02,3)):Ve==="funke"?(Le(62,.05,Be,3,.05,3),Le(69,.04,Be+.15,3,.05,3),Le(74,.035,Be+.3,3,.05,3)):Ve==="feld"?(Le(74,.03,Be,2.4,.03,3),Le(81,.02,Be+.12,2.4,.03,3)):Ve==="tipp"&&Le([74,76,78,81,83,86][Ke%6],.014,Be,.7,.02,2.5)},ducke(Ve){yn=Ve,p&&ct&&P.gain.setTargetAtTime(Ot(),p.currentTime,Ve?.25:.8)},pegel(){if(!Y)return 0;let Ve=new Float32Array(Y.fftSize);Y.getFloatTimeDomainData(Ve);let Ke=0;for(let Be=0;Be<Ve.length;Be++)Ke+=Ve[Be]*Ve[Be];return Math.sqrt(Ke/Ve.length)},zustand(){return p?p.state:"keiner"},leiser(){return Lt},stille(Ve){Math.abs(Ve-rt)<.01||(rt=Ve,p&&ct&&!yn&&P.gain.setTargetAtTime(Ot(),p.currentTime,.6))},stilleWert(){return rt}}}let hn=s==="p"||s==="q"?da(s):(function(l){let M=/^s[2-5]$/.test(l)?+l[1]:0,w=M>=2;w&&(l="s");let p=null,P,q,Y,oe,te=[],ge,fe,pe=!1,ke=!1,Oe=!1,tt=0,je=0,de=0,ct=0,yn=1.5;try{pe=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Lt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],rt=l==="x"||l==="y",pt=l==="v"||l==="w"||rt,Ot=l==="z"||l==="zz",bt=l==="zz",ye=/^z[1-4]$/.test(l),Mn=ye?+l[1]:0,Ct=l==="x"||Ot?"t":l==="y"?"w":ye?["t","u","w","v"][Mn-1]:l,Gn=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:Ct==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:Ct==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:Ct==="t"?[Lt[2],Lt[3],Lt[0],Lt[1]]:Ct==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:Lt,Je=Ct==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:Ct==="u"||Ct==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Ln=Ct==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:Ct==="u"||Ct==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],Cn=Ct==="t"?41:Ct==="w"?40:38,bi=Ct==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:Ct==="u"||Ct==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Pn=1,Dn=0,Ai=null,Qi=-1,as=null,os=null,Ri=0,gs=l==="s"||l==="t"||l==="u"||pt||Ot||ye,Tr=l==="r"||gs,dn=1,vs=.55,Ds=0,mr=()=>pe||Oe?0:vs*(1-.8*tt)*(1-.85*Ds)*(1-.75*Ri),ia={};function or(d,g){let m=d+"/"+(g||0);if(ia[m])return ia[m];let b=Math.floor(p.sampleRate*d),E=ia[m]=p.createBuffer(2,b,p.sampleRate);for(let T=0;T<2;T++){let C=E.getChannelData(T);for(let O=0;O<b;O++)C[O]=(Math.random()*2-1)*(g?Math.pow(1-O/b,g):1)}return E}function ya(){let d=window.AudioContext||window.webkitAudioContext;if(!d)return!1;p=(function(){try{return new d(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new d}})(),P=p.createGain(),P.gain.value=0;let g=p.createDynamicsCompressor();g.threshold.value=-16,g.ratio.value=4,g.attack.value=.01,g.release.value=.3,oe=p.createAnalyser(),oe.fftSize=1024,P.connect(g),g.connect(oe),oe.connect(p.destination),Y=p.createConvolver(),Y.buffer=or(u?2.4:3.8,2.6);let m=p.createGain();m.gain.value=.6,Y.connect(m),m.connect(P),q=p.createBiquadFilter(),q.type="lowpass",q.frequency.value=230,q.Q.value=.5,q.connect(P),q.connect(Y),Gn[0].forEach(function(E,T){let C=p.createGain();C.gain.value=0,C.connect(q);let O=[-7,6].map(function(re){let ae=p.createOscillator();return ae.type="sawtooth",ae.frequency.value=E,ae.detune.value=re+(T-2)*1.5,ae.connect(C),ae.start(),ae}),G=p.createOscillator(),K=p.createGain();G.frequency.value=.05+T*.023,K.gain.value=.012,G.connect(K),K.connect(C.gain),G.start(),te.push({g:C,os:O})});let b=p.createBufferSource();return b.buffer=or(2,0),b.loop=!0,fe=p.createBiquadFilter(),fe.type="bandpass",fe.frequency.value=500,fe.Q.value=.7,ge=p.createGain(),ge.gain.value=0,b.connect(fe),fe.connect(ge),ge.connect(P),ge.connect(Y),b.start(),Ai=or(.05,1.5),Tr&&(as=or(.3,2),os=or(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(E=>or(E[0],E[1])),!0}function an(d,g,m,b,E){if(!ke||pe)return;let T=p.currentTime+(m||0),C=b||2.4;d*=dn;let O=p.createGain();O.gain.setValueAtTime(0,T),O.gain.linearRampToValueAtTime(g,T+.008),O.gain.exponentialRampToValueAtTime(1e-4,T+C);let G=p.createOscillator();G.type="sine",G.frequency.value=d,G.connect(O);let K=p.createOscillator(),re=p.createGain();K.type="sine",K.frequency.value=d*2.76,re.gain.value=.22,K.connect(re),re.connect(O);let ae=O;E&&(ae=p.createGain(),O.connect(ae),E.push({g:ae,von:T,bis:T+C}));let V=ae;if(p.createStereoPanner){let vt=p.createStereoPanner();vt.pan.value=Math.random()*1.4-.7,ae.connect(vt),V=vt}let Fe=p.createGain();Fe.gain.value=.45,V.connect(Fe),Fe.connect(P),V.connect(Y),G.start(T),K.start(T),G.stop(T+C+.1),K.stop(T+C+.1)}function gn(d,g){if(!ke||pe)return;let m=p.currentTime;an(d,g,0,1.1),d<900&&an(d*2,g*.5,0,.8);let b=p.createBufferSource(),E=p.createBiquadFilter(),T=p.createGain();b.buffer=Ai,E.type="bandpass",E.frequency.value=2600,E.Q.value=1,T.gain.setValueAtTime(g*1.1,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.04),b.connect(E),E.connect(T),T.connect(P),b.start(m)}let vn=d=>440*Math.pow(2,(d-69)/12)*dn,Hn=d=>Math.max(p.currentTime,d||0),Qt=ye?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][Mn-1]:Ct==="v"?[43,40,36,38]:Ct==="w"?[45,49,50,52]:Ct==="t"?[41,36,38,34]:Ct==="u"?[38,36,43,45]:[38,34,41,36],si=[38,41,43,45],Ne=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],N=60/(ye?[92,100,112,76][Mn-1]:Ct==="u"?104:Ct==="w"?80:92)/2,Re=0,nt=0,Qn=0,bn=0,gi=0,Kt=0,Li=0,lr=-1,nr=0,$n=0,Pi=0,xn=0,Me=0,Le=-1,De=-1,Nn=0,vi=0,Ar=0,En=0,Ut=0,nn=0,Ve=0,Ke=0,Be=0,at=[],Tt=!1;function ut(d,g){de=d;let m=Hn(g);te.forEach((b,E)=>b.os.forEach(function(T){T.frequency.cancelScheduledValues(m),T.frequency.setTargetAtTime(Gn[d][E]*dn,m,.04)}))}function ie(d,g,m,b,E,T){if(at.length>40){let vt=p?p.currentTime:0;at=at.filter(on=>on.bis>vt)}if(!ke||pe||!(g>0))return;g*=2.8;let C=Hn(m),O=vn(d),G=E||.07,K=Math.max(.2,b||1.2),re=p.createGain();re.gain.setValueAtTime(1e-4,C),re.gain.linearRampToValueAtTime(g,C+G),re.gain.setTargetAtTime(g*.7,C+G,.35),re.gain.setTargetAtTime(1e-4,C+K,.18);let ae=p.createBiquadFilter();ae.type="lowpass",ae.Q.value=.4,ae.frequency.value=Math.min(T?3200:2400,O*(T||3.2)),ae.connect(re),[[O,"sawtooth",.5],[O,"triangle",.6],[O/2,"triangle",.45]].forEach(function(vt){let on=p.createOscillator(),zn=p.createGain();on.type=vt[1],on.frequency.value=vt[0],zn.gain.value=vt[2],on.connect(zn),zn.connect(ae),on.start(C),on.stop(C+K+1.3)});let V=p.createGain();re.connect(V),at.push({g:V,von:C,bis:C+K+1.4});let Fe=p.createGain();Fe.gain.value=.5,V.connect(Fe),Fe.connect(P),V.connect(Y)}function Bn(d){at.forEach(g=>{g.bis>d&&g.g.gain.setTargetAtTime(0,d,.045)}),at=[]}let ls=u?.45:.25,Bi=[],Vr=0,Vi=-9;function Rr(d,g,m){if(!(g<p.currentTime+.03)&&(Bi.push({g:d,von:g,bis:m}),Bi.length>120)){let b=p.currentTime;Bi=Bi.filter(E=>E.von>b)}}function di(d){Bi.forEach(function(g){g.von>d+.012&&(g.g.gain.cancelScheduledValues(d),g.g.gain.setValueAtTime(0,d))}),Bi=[],at=at.filter(function(g){return g.von>d+.012?(g.g.gain.cancelScheduledValues(d),g.g.gain.setValueAtTime(0,d),!1):!0})}function ka(d){for(En<d-.5&&(En=d+.02);En<d-.06;)Ut%8===0&&(Ut>>3)%4===0&&nn++,Ut++,En+=N;for(;En<d+ls;)(ye?S_:Ot?m_:rt?f_:pt?c_:l==="t"?r_:l==="u"?a_:w?P_:t_)(En),En+=N}function se(d,g,m){if(!ke||pe||!(g>0))return;g*=1.3;let b=Hn(m),E=vn(d),T=p.createOscillator(),C=p.createOscillator(),O=p.createGain(),G=p.createGain();T.type="sine",T.frequency.value=E,C.type="sine",C.frequency.value=E*2,O.gain.value=.5,C.connect(O),O.connect(G),T.connect(G),G.gain.setValueAtTime(1e-4,b),G.gain.exponentialRampToValueAtTime(g,b+.005),G.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let K=p.createGain();K.gain.value=.4,G.connect(P),G.connect(K),K.connect(Y),T.start(b),C.start(b),T.stop(b+1.2),C.stop(b+1.2);let re=p.createBufferSource(),ae=p.createBiquadFilter(),V=p.createGain();re.buffer=as,ae.type="lowpass",ae.frequency.value=260,ae.Q.value=.7,V.gain.setValueAtTime(g*1.2,b),V.gain.exponentialRampToValueAtTime(1e-4,b+.22),re.connect(ae),ae.connect(V),V.connect(P),re.start(b),Rr(G,b,b+1.2),Rr(V,b,b+.3)}function yt(d,g,m){if(!ke||pe||!(g>0))return;g*=2.6;let b=Hn(m),E=vn(d),T=p.createGain(),C=p.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(g,b+.01),T.gain.exponentialRampToValueAtTime(1e-4,b+.24),C.type="lowpass",C.frequency.value=1e3,C.Q.value=.5,C.connect(T),[[E,.6],[E*2,.3]].forEach(function(G){let K=p.createOscillator(),re=p.createGain();K.type="sawtooth",K.frequency.value=G[0],re.gain.value=G[1],K.connect(re),re.connect(C),K.start(b),K.stop(b+.3)});let O=p.createGain();O.gain.value=.6,T.connect(O),O.connect(P),T.connect(Y),Rr(T,b,b+.3)}function li(d,g){if(!ke||pe||!(d>0))return;let m=Hn(g),b=p.createBufferSource(),E=p.createBiquadFilter(),T=p.createGain();b.buffer=Ai,E.type="bandpass",E.frequency.value=1500,E.Q.value=.6,T.gain.setValueAtTime(d,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.045),b.connect(E),E.connect(T),T.connect(P),T.connect(Y),b.start(m),Rr(T,m,m+.1)}function Us(d,g,m){if(!ke||pe)return;let b=Hn(g),E=p.createBufferSource(),T=p.createBiquadFilter(),C=p.createGain();E.buffer=os,E.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(d,b+m),C.gain.exponentialRampToValueAtTime(1e-4,b+m+.08),E.connect(T),T.connect(C),C.connect(P),C.connect(Y),E.start(b),E.stop(b+m+.2)}function Gr(d,g,m,b,E,T,C){(C||Ne)[d].forEach(function(O){ie(O[0],b,g+O[1]*m,O[2]*m*.95),T&&ie(O[0]-12,b*.55,g+O[1]*m,O[2]*m*.95,.06,4.2),E&&an(vn(O[0]+12)/dn,b*.5,Math.max(0,g+O[1]*m-p.currentTime),2.2,at)})}function $x(d,g,m,b,E,T){if(!nr){let ae=document.querySelector(".lw-weg");nr=Math.max(4e3,(ae?ae.offsetHeight:0)-innerHeight)}let C=lr<0?0:g-lr,O=Math.abs(C)*nr,G=C>0;lr=g,Li=g,Re=b?5:g<J.ideen[0]?0:g<J.ring[0]?1:g<J.zuend?2:g<J.linie?3:4,g<J.loesungen-.02?nt=0:g>=J.linie&&(nt=8),g<J.ideen[0]?Dn=0:g>=J.ring[0]&&(Dn=1),Qn=Re===4?_((g-J.linie)/(it-J.linie),0,1):0,bn=f(.84,.97,g),gi+=(T-gi)*(1-Math.exp(-d*4));let K=Math.min(1,gi*1.6);Kt+=(K-Kt)*(1-Math.exp(-d*(K>Kt?5:.7))),gs&&E<Ve&&(Kt=Math.max(Kt,.7));let re=Re===4&&!gs?f(.93,.985,Qn):0;(Math.abs(re-Ri)>.03||re===0!=(Ri===0))&&(Ri=re,Oe||P.gain.setTargetAtTime(mr(),E,.08)),w&&R_(d,E,T),l==="r"?Jx(O,G,E):ka(E)}function Jx(d,g,m){if(Re===0||Re===2)de!==0&&m>vi&&ut(0),Nn=0;else if(Re===1){let E=Math.min(3,Math.floor(Dn*4));E!==Nn&&(Nn=E,ut(E),g&&(ie(Qt[E]+12,.05,0,2.8,.25),se(Qt[E],.12)))}let b=-1;if(Re===4&&Qn<.93&&(b=Math.min(31,Math.floor(Qn/.93*32))),b!==Le){if(b>=0&&g&&m-Me>.05){Me=m;let E=b>>3;E!==De&&(De=E,ut([0,2,1,0][E]),ie([69,72,74,76][E],.06+.012*E,0,2.4,.12),se(si[E],.22+.06*E)),yt(si[E]+(b%2?12:0),(.05+.05*Qn)*(b%4===0?1.3:1)),b%4===2&&se(si[E],.08+.12*Qn),b===26&&Us(.05,0,1.2)}Le=b}if(Re!==4&&(De=-1),(Re===3||Re===5)&&m>vi){$n+=d;let E=Re===3?115:95*(1+1.5*bn);if($n>=E&&($n=0,m-Me>.07)){Me=m;let T=Pi%16,C=1-.65*bn;Re===5&&T===0&&Pi>0&&(xn=(xn+1)%4,ut(xn),se(Qt[xn],.2*C),bn<.3&&m-Ar>1.7&&(Ar=m,Gr(xn,m+.02,.36,.06,!1))),yt(Qt[de]+[0,12,7,12][T%4],Re===3?.03+.03*gi:(.035+.045*gi)*C),Pi++}}else $n=0}let Oa="aus",jp=0,e0=1;function Qx(d){if(!ke||pe)return;let g=Hn(d),m=p.createBufferSource(),b=p.createBiquadFilter(),E=p.createGain();m.buffer=Ai,b.type="bandpass",b.frequency.value=2300,b.Q.value=2.5,E.gain.setValueAtTime(.42,g),E.gain.exponentialRampToValueAtTime(1e-4,g+.06),m.connect(b),b.connect(E),E.connect(P),m.start(g),[[820,.08,.05],[1730,.04,.035]].forEach(function(T){let C=p.createOscillator(),O=p.createGain();C.type="triangle",C.frequency.value=T[0],O.gain.setValueAtTime(T[1],g),O.gain.exponentialRampToValueAtTime(1e-4,g+T[2]),C.connect(O),O.connect(P),C.start(g),C.stop(g+.1)})}function jx(d){let g=0;for(let m=En-N;m>d+.012;m-=N)g++;for(let m=1;m<=g;m++)(Ut-m)%32===0&&nn--;Ut=Math.max(0,Ut-g),En-=g*N}function Qg(d,g,m){if(Oa==="ruhe")return g===0&&de!==0&&ut(0,d),(g===0||g===4)&&se(38,g?.035:.06,d),g===0&&m%2===0&&(ie(57,.02,d,N*11,.5),ie(62,.014,d,N*11,.5)),!0;if(Oa==="wirbel"){let b=jp;g===0&&de!==3&&ut(3,d),g===0||g===4||b>.5&&(g===3||g===6)?se(36,(g===0?.18:.11)+.14*b,d):b>.7&&se(36,.05+.5*(b-.7),d),b>.84&&se(36,.04+.42*(b-.7),d+N/2),yt(36+(g%2?12:0),.04+.05*b,d),b>.25&&(li(.012+.035*b,d),li(.008+.025*b,d+N/2));let E=Math.min(3,Math.floor(b*4));if(E!==De||g===0&&d-Be>N*3.5){let T=E!==De;De=E,Be=d,ie([67,69,70,72][E],.055+.04*b,d,N*(T&&g?5:7.5),.1),E===3&&(ie(60,.045,d,N*7.5,.12),ie(55,.045,d,N*7.5,.12))}return!0}if(Oa==="stopp")return g===0&&se(36,.035,d),!0;if(Oa==="finale"){let b=[2,3,0,1][m],E=Qt[b],T=1.2,C=[.42,0,0,.18,.3,0,.22,.12][g];return g===0&&b!==de&&ut(b,d),C&&Math.abs(d-Vi)>.05&&se(E,C*T,d),g===0&&se(E-12,.16*T,d),yt(E+(g%2?12:0),.075*T,d),g===0&&(Gr(b,d,N*2,.1,!0,!0),[E+12,E+19,E+24].forEach(function(O){ie(O,.04,d,N*7.6,.08,4)})),!0}return!1}function e_(d,g){let m=Oa;if(d!==m){Oa=d,De=-1;{let b=d==="aus"?1:.16;b!==e0&&(e0=b,Jr())}if(d==="finale"&&(m==="stopp"||m==="wirbel")){let b=N*2,E=g+2*b;di(g),Bn(g),Ut=0,nn=0,Tt=!1,En=E,Kt=Math.max(Kt,.8),Ve=E+8*b,ut(2,g),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(T){ie(T[0],T[1],g+.015,b*2.3,.045,T[2])}),se(41,.42,g+.015),se(29,.22,g+.015),Qx(g+.015),se(41,.15,g+b),yt(41,.07,g+b),se(36,.2,g+1.5*b),yt(36,.08,g+1.5*b),se(36,.25,g+1.75*b),yt(48,.09,g+1.75*b)}else di(g),(d!=="aus"||m!=="finale")&&Bn(g),jx(g)}}function t_(d){let g=Ut%8,m=(Ut>>3)%4;if(g===0&&m===0&&nn++,Oa!=="aus"&&Re===5&&Qg(d,g,m)){Ut++;return}let b=Re===0||Re===2||Re===4&&Qn>.55,E=b?0:m,T=Qt[E],C=Kt,O=1-.7*bn;if(g===0&&E!==de&&ut(E,d),Re===0)g===0&&se(38,.04,d);else if(Re===1)g===0&&(se(T,.07+.1*C,d),ie(T+12,.023+.016*Dn,d,N*7,.3)),C>.12&&yt(T+(g%2?12:0),.02+.035*C,d);else if(Re===2){let G=f(J.ring[0],J.zuend,Li);g%2===0&&se(g%4?45:38,.06+.2*G,d),yt(38+(g%2?12:0),.03+.05*G,d),g===0&&ie(57,.04+.03*G,d,N*7,.2)}else if(Re===3)g===0?se(T,.16+.1*C,d):g===4&&se(T,.07+.06*C,d),yt(T+(g%2?12:0),.03+.04*C,d),g===0&&nt>=[1,3,5,7][m]&&Gr(m,d,N*2,.05+.03*C+.004*nt,nt>=7);else if(Re===4){let G=Qn;if(Ri<.5){g===0||g===4||G>.5&&(g===3||g===6)?se(T,(g===0?.2:.12)+.14*G,d):G>.72&&se(38,.05+.5*(G-.72),d),G>.84&&se(38,.04+.45*(G-.72),d+N/2),yt(T+(g%2?12:0),.045+.05*G,d),G>.3&&(li(.012+.035*G,d),li(.008+.025*G,d+N/2));let K=Math.min(3,Math.floor(G*4));if(K!==De||g===0&&d-Be>N*3.5){let re=K!==De;De=K,Be=d,ie([69,72,74,76][K],.06+.04*G,d,N*(re&&g?5:7.5),.1),K===3&&(ie(64,.05,d,N*7.5,.12),ie(57,.05,d,N*7.5,.12))}}}else{let G=(.25+.75*C)*O,K=[.4,0,0,.16,.28,0,.2,0][g],re=nn===1&&Tt,ae=Math.abs(d-Vi)>.05;K&&ae&&(bn<.6||g===0)&&se(T,K*G,d),re&&g===0&&se(T-12,.19*G,d),bn<.6&&ae&&yt(T+(g%2?12:0),(.03+.05*C)*O,d),g===0&&(nn%2===1&&bn<.5?Gr(m,d,N*2,(.05+.05*C)*O,!0,re):ie(T+24,(.035+.02*C)*O,d,N*7.5,.25)),nn%2===0&&(g===2||g===5)&&bn<.6&&an(Je[4+Ut*3%6],.03*G,Math.max(0,d-p.currentTime),2)}Re!==4&&(De=-1),Ut++}let Ha=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Ql=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],n_=[69,67,74,76],i_=[[66,67,71,74],[69,72,74,76]],Zh=[0,7,12,0,7,12,0,7],t0=[1.4,.8,.85,1.25,.8,.85,1.25,.8],Yh=0;function n0(d){let g=Math.max(d,En);for(;g-N>d+.01;)g-=N;if(g-Ke>N*.9){Ke=g;let m=Qt[de]||Qt[0];se(m>46?m-12:m,.14,g),yt(m+12,.07,g)}}function xs(d,g){let m=p.createBufferSource(),b=p.createBiquadFilter(),E=p.createGain();m.buffer=or(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,E.gain.setValueAtTime(1e-4,d),E.gain.exponentialRampToValueAtTime(g,d+.03),E.gain.exponentialRampToValueAtTime(1e-4,d+1.25),m.connect(b),b.connect(E),E.connect(P),E.connect(Y),m.start(d)}function r_(d){let g=Ut%8,m=(Ut>>3)%4;g===0&&m===0&&nn++,dn!==1&&Re!==5&&g===0&&(dn=1,de=-1);let b=Re===0||Re===2?0:Re===4&&Qn>.55?1:m,E=Qt[b],T=Kt,C=1-.7*bn;if(g===0&&b!==de&&ut(b,d),Re===0)g===0&&se(41,.04,d);else if(Re===1)g===0&&(se(E,.07+.1*T,d),ie(E+12,.023+.016*Dn,d,N*7,.3),ie(E+19,.011+.01*Dn,d,N*7,.4)),T>.12&&yt(E+(g%2?12:0),.02+.035*T,d);else if(Re===2){let O=f(J.ring[0],J.zuend,Li);g%2===0&&se(g%4?36:41,.06+.2*O,d),yt(41+(g%2?12:0),.03+.05*O,d),g===0&&ie(60,.04+.03*O,d,N*7,.2)}else if(Re===3)g===0?se(E,.16+.1*T,d):g===4&&se(E,.07+.06*T,d),yt(E+[0,12,7,12][g%4],.03+.04*T,d),g===0&&nt>=[1,3,5,7][m]&&Gr(m,d,N*2,.05+.03*T+.004*nt,nt>=7,!1,Ha);else if(Re===4){let O=Qn;g===0||g===4||O>.5&&(g===3||g===6)?se(E,(g===0?.2:.12)+.14*O,d):O>.72&&se(36,.05+.5*(O-.72),d),O>.84&&se(36,.04+.45*(O-.72),d+N/2),yt(E+(g%2?12:0),.045+.05*O,d),O>.3&&(li(.012+.035*O,d),li(.008+.025*O,d+N/2));let G=Math.min(3,Math.floor(O*4));if(G!==De||g===0&&d-Be>N*3.5){let K=G!==De;De=G,Be=d,ie([67,72,74,76][G],.06+.04*O,d,N*(K&&g?5:7.5),.1),G===3&&(ie(72,.042,d,N*7.5,.12),ie(67,.042,d,N*7.5,.12),ie(60,.036,d,N*7.5,.12))}}else{let O=(.25+.75*T)*C,G=[.42,0,0,.14,.28,0,.2,.1][g],K=nn===1&&Tt,re=nn%2===1;G&&(bn<.6||g===0)&&se(E,G*O,d),K&&g===0&&se(E-12,.19*O,d),bn<.6&&yt(E+[0,12,7,12][g%4],(.03+.05*T)*C,d),g===0&&(bn<.5?(ie(E+12,(.026+.02*T)*C,d,N*7.5,.2,4.5),Gr(m,d,N*2,(.05+.05*T)*C,re||K,!re||K,re?Ha:Ql)):ie(E+24,(.035+.02*T)*C,d,N*7.5,.25))}Re!==4&&(De=-1),Ut++}function s_(d,g,m){let b=N*2;if(d==="ring")ie(48,.05,0,3.2,.3),ie(55,.04,0,3.2,.3),se(48,.22);else if(d==="muendung")nt=Math.max(nt,Math.min(8,g+1)),n0(m);else if(d==="zuenden2")dn=1,di(m),nt=0,Re=3,Ut=0,En=m+.03,se(29,.28),Gr(0,m+.04,b,.08,!0,!1,Ha);else if(d==="bruch"){let E=m+2*b;dn=1,di(m),Bn(m),Re=5,Ut=0,nn=0,Tt=!0,En=E,Kt=Math.max(Kt,.8),Ve=E+8*b,De=-1,Ri=0,Oe||P.gain.setTargetAtTime(mr(),m,.015),ut(0,m),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ie(T[0],T[1],m+.015,b*2.3,.045,T[2])),se(41,.3,m+.015),se(41,.15,m+b),yt(41,.07,m+b),se(48,.2,m+1.5*b),yt(48,.08,m+1.5*b),se(48,.25,m+1.75*b),yt(53,.09,m+1.75*b),Us(.035,m+.9*b,1.05*b)}else if(d==="werk"){let E=m+2*b;di(m),Bn(m),dn=g?Math.pow(2,2/12):1,Ut=0,nn=0,Tt=!0,En=E,Kt=Math.max(Kt,.7),Ve=E+8*b,ut(0,m),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>ie(T[0],T[1],m+.012,b*2.2,.04,T[2])),se(41,.4,m+.012),se(29,.2,m+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>an(vn(T[0])/dn,T[1],.015,4.5)),xs(m,.06),se(36,.14,m+b),se(36,.19,m+1.5*b),yt(48,.07,m+1.5*b),se(36,.25,m+1.75*b),yt(48,.09,m+1.75*b),Us(.03,m+.9*b,1.05*b)}}function a_(d){let g=Ut%8,m=(Ut>>3)%4;g===0&&m===0&&nn++;let b=Re===0||Re===2||Re===4&&Qn>.55,E=b?0:m,T=Qt[E],C=Kt,O=1-.7*bn,G=g===0||g===3||g===6;if(g===0&&E!==de&&ut(E,d),Re===0)g===0&&se(38,.04,d);else if(Re===1)g===0&&(se(T,.07+.1*C,d),ie(T+12,.022+.015*Dn,d,N*7,.3),ie(T+19,.013+.012*Dn,d,N*7,.4)),C>.12&&Ao(T,.018+.03*C,d,g);else if(Re===2){let K=f(J.ring[0],J.zuend,Li);G&&se(38,.06+.2*K,d),Ao(38,.03+.045*K,d,g),g===0&&(ie(57,.04+.03*K,d,N*7,.2),ie(50,.03+.02*K,d,N*7,.2))}else if(Re===3){if(g===0?se(T,.16+.1*C,d):G&&se(T,.06+.06*C,d),Ao(T,.028+.038*C,d,g,nt>=5),g===0&&nt>=[1,3,5,7][m]){let K=n_[m];ie(K,.045+.03*C+.004*nt,d,N*7.5,.2,4),ie(K-12,.03+.015*C,d,N*7.5,.25,4),nt>=7&&an(vn(K+12)/dn,.03,Math.max(0,d-p.currentTime),2.6,at)}}else if(Re===4){let K=Qn;G?se(T,(g===0?.2:.11)+.14*K,d):K>.72&&se(38,.05+.5*(K-.72),d),K>.84&&se(38,.04+.45*(K-.72),d+N/2),Ao(T,.04+.045*K,d,g,K>.4),K>.3&&(li(.012+.035*K,d),li(.008+.025*K,d+N/2));let re=Math.min(3,Math.floor(K*4));if(re!==De||g===0&&d-Be>N*3.5){let ae=re!==De;De=re,Be=d,ie([69,71,74,76][re],.06+.04*K,d,N*(ae&&g?5:7.5),.1),re===3&&(ie(69,.05,d,N*7.5,.12),ie(62,.05,d,N*7.5,.12))}}else{let K=(.25+.75*C)*O,re=[.44,0,0,.24,0,0,.3,0][g],ae=nn===1&&Tt,V=ae||Yh>0;if(re&&(bn<.6||g===0)&&se(T,re*K,d),g===0&&(ae||C>.5)&&se(T-12,.17*K,d),bn<.6&&(Ao(T,(.03+.045*C)*O,d,g,V||C>.35),C>.3&&g%2&&li(.008+.02*C,d)),g===0){let Fe=i_[(nn+1)%2][m],vt=(.05+.045*C)*O;bn<.5?(ie(Fe,vt,d,N*7.6,.16,4),ie(Fe-12,vt*.6,d,N*7.6,.2,4.2),ie(T+12,vt*.5,d,N*7.6,.25,4.5),(V||nn%2===0)&&an(vn(Fe+12)/dn,vt*.5,Math.max(0,d-p.currentTime),3,at)):ie(T+24,(.035+.02*C)*O,d,N*7.5,.25)}}Re!==4&&(De=-1),Ut++}function o_(d,g,m){let b=N*2;if(d==="ring")ie(45,.05,0,3.2,.3),ie(52,.04,0,3.2,.3),se(45,.22);else if(d==="muendung")nt=Math.max(nt,Math.min(8,g+1)),n0(m);else if(d==="zuenden2")di(m),nt=0,Re=3,Ut=0,En=m+.03,Yh=0,se(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(E=>ie(E[0],E[1],m+.04,b*3.4,.08,4));else if(d==="bruch"){let E=m+2*b;di(m),Bn(m),Re=5,Ut=0,nn=0,Tt=!0,Yh=0,En=E,Kt=Math.max(Kt,.8),Ve=E+8*b,De=-1,Ri=0,Oe||P.gain.setTargetAtTime(mr(),m,.015),ut(0,m),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>ie(T[0],T[1],m+.015,b*2.3,.045,T[2])),se(38,.3,m+.015),yt(50,.06,m+b),yt(57,.075,m+1.5*b),yt(62,.09,m+1.75*b),li(.03,m+1.5*b),li(.04,m+1.75*b),Us(.035,m+.9*b,1.05*b)}else if(d==="werk"){let E=m+2*b;di(m),Bn(m),Ut=0,nn=0,Tt=!0,Yh=g?1:0,En=E,Kt=Math.max(Kt,.7),Ve=E+8*b,ut(0,m),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>ie(T[0],T[1],m+.012,b*2.6,.03,T[2])),se(38,.42,m+.012),se(26,.24,m+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>an(vn(T[0])/dn,T[1],.015,5)),xs(m,.055),li(.025,m+1.5*b),li(.035,m+1.75*b),Us(.03,m+.8*b,1.15*b)}}let Ii=pt?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;Ii&&!Ii.episch&&(Ii.episch=Ii.sanft);let i0=J.werk1[0]+.68*(J.werk1[1]-J.werk1[0]),r0=J.werk2[0]+.68*(J.werk2[1]-J.werk2[0]),oi=0,gr=d=>d>46?d-12:d,l_=d=>d.map(g=>[g[0]-12,g[1],g[2]]);function s0(){let d=Li;if(d<J.werk1[0]-.01?oi=0:d>J.werk2[1]+.012?oi=2:d>J.werk1[1]+.012?oi=d<J.werk2[0]-.01?1:Math.max(1,oi):oi=Math.min(1,oi),Re<2)return{m:Re,e:0};if(Re<4)return{m:2,e:0};if(Re===4)return{m:3,e:Qn,halt:Qn>.86};if(oi===0){let g=_((d-it)/(i0-it),0,1);return{m:4,e:.4+.6*g,halt:g>.9}}if(oi===1){let g=_((d-J.werk1[2])/(r0-J.werk1[2]),0,1);return g>.08?{m:4,e:.4+.56*g,halt:g>.82}:{m:5,e:0}}return{m:5,e:0}}function cs(d,g,m,b){if(at.length>60){let ae=p?p.currentTime:0;at=at.filter(V=>V.bis>ae)}if(!ke||pe||!(g>0))return;g*=2.2;let E=Hn(m),T=vn(d),C=Math.max(.3,b||1.2),O=p.createGain(),G=p.createBiquadFilter();O.gain.setValueAtTime(1e-4,E),O.gain.linearRampToValueAtTime(g,E+.014),O.gain.setTargetAtTime(g*.28,E+.014,.32),O.gain.setTargetAtTime(1e-4,E+C,.22),G.type="lowpass",G.Q.value=.3,G.frequency.value=Math.min(1900,T*3.6),G.connect(O),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(ae){let V=p.createOscillator(),Fe=p.createGain();V.type=ae[1],V.frequency.value=ae[0],Fe.gain.value=ae[2],V.connect(Fe),Fe.connect(G),V.start(E),V.stop(E+C+1.4)});let K=p.createGain();O.connect(K),at.push({g:K,von:E,bis:E+C+1.4});let re=p.createGain();re.gain.value=.55,K.connect(re),re.connect(P),K.connect(Y)}function _s(d,g,m,b,E,T,C){let O=N*2;d.forEach(function(G){let K=g+G[1]*O,re=G[2]*O*.95;b===1?cs(G[0],m,K,re+.4):ie(G[0],m,K,re,.07,C),E&&ie(G[0]-12,m*E,K,re,.06,4.2),T&&an(vn(G[0]+12)/dn,m*T,Math.max(0,K-p.currentTime),2.2,at)})}function c_(d){let g=Ut%8,m=(Ut>>3)%8,b=m%4;g===0&&m===0&&nn++;let E=s0(),T=Kt,C=1-.7*bn,O=l==="v",G=Re===5?Ii.hub:1;dn!==G&&g===0&&(dn=G,de=-1);let K=E.m<2?0:E.halt?Ii.dom:(E.m===4||E.m===3&&E.e>.6?Ii.epischF:Ii.sanftF)[b],re=Qt[K],ae=gr(re);if(g===0&&K!==de&&ut(K,d),g===0){let V=E.m<2?1:E.m===2?.85:E.m===3?.9+.25*E.e:E.m===4?.6+.55*E.e:.42;Math.abs(V-Pn)>.04&&(Pn=V,Jr(E.m===5?.5:1.1))}if(E.m===0)g===0&&se(ae,.04,d);else if(E.m===1)g===0&&(se(ae,.06+.08*T,d),ie(re+12,.02+.014*Dn,d,N*7,.3),ie(re+19,.01+.01*Dn,d,N*7,.4));else if(E.m===2||E.m===5){let V=E.m===2&&Re===3,Fe=E.m===5?.5*C:Re===2?1.1:.74+.035*nt,vt=(.5+.5*T)*Fe;g===0&&(ie(re+12,.022*vt,d,N*7.6,.3,3.6),V&&se(ae,(.05+.07*T)*Fe,d),O?_s(Ii.sanft[m],d,(.044+.03*T)*Fe,0,0,V&&nt>=4?.4:0,3.2):_s(Ii.sanft[m],d,(.052+.03*T)*Fe,1,0,0)),O?(T>.1||V)&&yt(re+[0,7,12,7,12,7,12,7][g],(.012+.028*T)*Fe,d):(g%2===0&&Ii.tasten[K].forEach(on=>cs(on,(.014+.012*T)*Fe*(g===0?1.2:.85),d,N*1.8)),V&&nt>=4&&T>.1&&yt(re+(g%2?12:0),(.008+.02*T)*Fe,d))}else if(E.m===3){let V=E.e,Fe=(.5+.5*T)*(1.15+.5*V),vt=1-f(.15,.55,V);g===0||g===4||V>.6&&(g===3||g===6)?se(ae,((g===0?.1:.06)+.16*V)*Fe,d):E.halt&&se(ae,(.05+.5*(V-.72))*Fe,d),V>.93&&se(ae,(.04+.45*(V-.72))*Fe,d+N/2),yt(re+(g%2?12:0),(.028+.06*V)*Fe,d),V>.5&&(li((.008+.03*V)*Fe,d),V>.8&&li((.006+.02*V)*Fe,d+N/2)),!O&&g%2===0&&!E.halt&&Ii.tasten[K].forEach(on=>cs(on,.02*Fe*(g===0?1.2:.85),d,N*1.8)),g===0&&(ie(re+12,(.03+.03*V)*Fe,d,N*7.6,.25,4),E.halt?Ii.halt.forEach((on,zn)=>ie(on,(.045+.04*V)*Fe*(zn===2?1:.8),d,N*7.6,.1)):O?(vt>.05&&_s(Ii.sanft[m],d,(.04+.025*T)*vt,0,0,0,3.2),V>.6?_s(Ii.episch[b],d,(.03+.05*V)*Fe,0,.5,0):V>.3?_s(l_(Ii.episch[b%2]),d,(.036+.04*V)*Fe,0,0,0,4):b%2===0&&_s([[50,0,1],[55,1,3]],d,(.034+.03*V)*Fe,0,0,0,4)):(_s(Ii.sanft[m],d,.056*Fe,1,0,0),V>.45?_s(Ii.sanft[m],d,(.02+.05*V)*Fe,0,V>.7?.5:0,0):V>.12&&_s([[Ii.sanft[m][0][0]-12,0,2]],d,(.03+.03*V)*Fe,0,0,0,4)))}else{let V=E.e,Fe=nn===1&&Tt,vt=(.3+.7*T)*(.6+V),on=[1,0,0,V>.45?.45:0,.6,0,V>.45?.5:0,V>.7?.3:0][g];E.halt?(se(ae,(g===0?.2:.06+.3*(V-.5))*vt,d),V>.93&&se(ae,(.05+.3*(V-.5))*vt,d+N/2)):on&&se(ae,.34*on*vt,d),g===0&&(Fe||V>.7)&&ae-12>=28&&se(ae-12,.16*vt,d),yt(re+(g%2?12:0),(.03+.05*V)*vt,d),V>.55&&yt(re+12+[0,7,12,7][g%4],(.018+.03*V)*vt,d),V>.8&&yt(re+(g%2?0:12),(.02+.03*V)*vt,d+N/2),V>.6&&(g%2&&li((.01+.03*V)*vt,d),V>.85&&li((.008+.02*V)*vt,d+N/2)),!O&&g%2===0&&Ii.tasten[K].forEach(zn=>cs(zn,.02*vt,d,N*1.8)),g===0&&(ie(re+12,(.026+.02*V)*vt,d,N*7.6,.2,4.5),E.halt?Ii.halt.forEach((zn,vr)=>{ie(zn,(.045+.035*V)*vt,d,N*7.6,.1),vr===2&&ie(zn+12,(.03+.03*V)*vt,d,N*7.6,.1)}):_s(Ii.episch[m],d,(.05+.05*V)*vt,0,Fe||V>.5?.55:0,Fe||V>.66?.5:0))}Ut++}function u_(d,g,m){let b=N*2,E=Ii.klang,T=gr(Qt[0]);d==="ring"?(di(m),Bn(m),Ut=0,nn=0,En=m+.03,ut(0,m),Ii.tasten&&E.slice(0,6).forEach((C,O)=>cs(C,.034,m+.03+O*.09,3)),E.slice(0,6).forEach((C,O)=>ie(C,(.06-.004*O)*(Ii.tasten?.6:1),m+.02+O*.06,b*4.5,.35,3.8)),se(T,.28,m+.02)):d==="muendung"?(nt=Math.max(nt,Math.min(8,g+1)),n0(m)):d==="zuenden2"?(dn=1,di(m),Bn(m),nt=0,Re=3,Ut=0,nn=0,En=m+.03,ut(0,m),se(T,.24,m+.02),ie(E[0],.042,m+.02,b*4,.12,4),ie(E[1],.03,m+.02,b*4,.12,4)):d==="bruch"?(di(m),Bn(m),dn=Ii.hub,Re=5,oi=0,Ut=0,nn=0,Tt=!0,En=m+.02,Kt=Math.max(Kt,.8),Ve=m+8*b,De=-1,Ri=0,Oe||P.gain.setTargetAtTime(mr(),m,.015),ut(0,m),[[E[0],.034,5.5],[E[1],.024,5],[E[2],.032,5],[E[3],.026,4.5],[E[4],.024,4]].forEach(C=>ie(C[0],C[1],m+.015,b*3.2,.045,C[2])),T-12>=28&&se(T-12,.2,m+.015),xs(m,.04)):d==="werk"&&(di(m),Bn(m),oi=g+1,Ut=0,nn=0,Tt=!1,En=m+4*b,Ve=0,Pn=.42,Jr(.45),ut(0,m),E.forEach((C,O)=>ie(C,[.042,.03,.042,.034,.034,.04,.034,.03,.034][O],m+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][O])),se(T,.46,m+.012),T-12>=28&&se(T-12,.26,m+.012),Ii.glocken.forEach((C,O)=>an(vn(C)/dn,[.09,.075,.065,.05][O],.015,5)),xs(m,.065))}let xi=!rt&&!Ot?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Ha.concat(Ql)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},a0=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],To=-99;function o0(d,g,m,b,E){let T=xi.tasten[d],C=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][g],O=m*(g===0?1.25:g===4?1.1:.8);cs(C,O,b,N*2.4),E>0&&cs(C+12,O*E*.7,b,N*2)}function jg(d,g,m,b,E){let T=a0[g%4][m];if(T<0||!(b>0))return;let C=xi.tasten[d],O=[C[0]+24,C[1]+24,C[2]+24,C[0]+36,C[1]+36][T];an(vn(O)/dn,b,Math.max(0,E-p.currentTime),2.6,at),cs(O-12,b*(m%4===0?.55:.4),E,N*3)}function h_(d,g){let m=Math.max(g,En);for(;m-N>g+.01;)m-=N;if(m<Ke+N*.9&&(m=Ke+N),m>g+N*6)return;Ke=m;let b=xi.lsg[Math.max(0,Math.min(7,d))],E=Math.max(0,m-p.currentTime);cs(b,.09,m,1.7),cs(b-12,.04,m,1.5),an(vn(b+12)/dn,.075,E,3.2),an(vn(b+19)/dn,.028,E+N,2.4),d>=7&&an(vn(b+24)/dn,.03,E+2*N,3.2),se(gr(Qt[de]||Qt[0]),.06,m)}function f_(d){let g=Ut%8,m=(Ut>>3)%8,b=m%4;g===0&&m===0&&nn++;let E=s0(),T=Kt,C=1-.7*bn,O=Re===5?xi.hub:1;dn!==O&&g===0&&(dn=O,de=-1);let G=E.m===3&&E.e>.55,K=E.m<2?0:E.halt||G?xi.dom:xi.folge[b],re=Qt[K],ae=gr(re);if(g===0&&K!==de&&ut(K,d),g===0){let V=E.m<2?.5:E.m===2?.3:E.m===3?.3+.25*E.e:E.m===4?.32+.28*E.e:.1;Math.abs(V-Pn)>.03&&(Pn=V,Jr(E.m===5?.5:1.1))}if(E.m===0)g===0&&se(ae,.04,d);else if(E.m===1)g===0&&(se(ae,.05+.07*T,d),ie(re+12,.018+.012*Dn,d,N*7,.3,3.4)),g%2===0&&Dn>.3&&cs(xi.tasten[0][(g>>1)%3],.01+.014*Dn,d,N*2.4);else if(E.m===2){let V=Re===3,Fe=V?.82+.04*nt:.9,vt=(.6+.4*T)*Fe;o0(K,g,(.02+.012*T)*Fe,d,0),g===0&&(ie(re+12,.02*vt,d,N*7.6,.3,3.4),V&&se(ae,(.05+.06*T)*Fe,d),_s(xi.mel[m],d,(.056+.028*T)*Fe,xi.wie,xi.wie?V&&nt>=4?.35:0:V&&nt>=6?.4:0,xi.wie||V&&nt>=3?.4:.22,3.2)),V&&nt>=2&&yt(re+(g%2?12:0),(.006+.004*nt+.016*T)*Fe,d),V&&nt>=5&&g===4&&se(ae,.045*Fe,d)}else if(E.m===3){let V=E.e,Fe=(.55+.45*T)*(1.15+.75*V)*(xi.wie?1.35:1);if(g===0||g===4||V>.5&&(g===3||g===6)?se(ae,((g===0?.12:.07)+.16*V)*Fe,d):V>.72&&se(ae,(.04+.5*(V-.72))*Fe,d),V>.86&&se(ae,(.04+.45*(V-.72))*Fe,d+N/2),yt(re+(g%2?12:0),(.03+.06*V)*Fe,d),V>.4&&yt(re+12+[0,7,12,7][g%4],(.012+.035*V)*Fe,d),V>.82&&yt(re+(g%2?0:12),(.02+.03*V)*Fe,d+N/2),V>.3&&(li((.01+.03*V)*Fe,d),V>.6&&li((.006+.022*V)*Fe,d+N/2)),o0(K,g,(.022+.014*V)*Fe,d,V>.3?V:0),!G)g===0&&(ie(re+12,(.03+.03*V)*Fe,d,N*7.6,.25,3.8),_s(xi.mel[m],d,(.06+.04*V)*Fe,xi.wie,xi.wie?0:.3+.5*V,.4,3.4),xi.wie&&V>.15&&_s(xi.mel[m],d,(.02+.07*V)*Fe,0,V>.35?.5:0,0,3.4));else{let vt=Math.min(3,Math.floor((V-.55)/.45*4));if(vt!==De||g===0&&d-Be>N*3.5){let on=vt!==De,zn=N*(on&&g?5:7.5),vr=xi.steig[vt];De=vt,Be=d,ie(vr,(.065+.045*V)*Fe,d,zn,.1),ie(vr-12,(.04+.03*V)*Fe,d,zn,.1,4.2),on&&an(vn(vr+12)/dn,.04,Math.max(0,d-p.currentTime),2.4,at),vt>=2&&ie(xi.halt[0]-12,.04*Fe,d,zn,.12,4),vt===3&&xi.halt.forEach(B_=>ie(B_,.044*Fe,d,zn,.12))}}}else if(E.m===4){let V=E.e,Fe=nn===1&&Tt,vt=(.3+.7*T)*(.75+1.25*V),on=[1,0,0,V>.45?.45:0,.6,0,V>.45?.5:0,V>.7?.3:0][g];E.halt?(se(ae,(g===0?.2:.06+.3*(V-.5))*vt,d),V>.93&&se(ae,(.05+.3*(V-.5))*vt,d+N/2)):on&&se(ae,.34*on*vt,d),g===0&&(Fe||V>.7)&&ae-12>=28&&se(ae-12,.16*vt,d),yt(re+(g%2?12:0),(.03+.05*V)*vt,d),V>.55&&yt(re+12+[0,7,12,7][g%4],(.018+.03*V)*vt,d),V>.8&&yt(re+(g%2?0:12),(.02+.03*V)*vt,d+N/2),V>.6&&(g%2&&li((.01+.03*V)*vt,d),V>.85&&li((.008+.02*V)*vt,d+N/2)),E.halt||o0(K,g,.026*vt,d,.7),g===0&&(ie(re+12,(.02+.014*V)*vt,d,N*7.6,.2,3.6),E.halt?xi.halt.forEach((zn,vr)=>{ie(zn,(.045+.035*V)*vt,d,N*7.6,.1),vr===2&&ie(zn+12,(.03+.03*V)*vt,d,N*7.6,.1)}):_s(xi.mel[m],d,(.052+.05*V)*vt,0,Fe||V>.5?.55:.25,Fe||V>.66?.5:.28))}else{let V=f(0,8*N,d-To),Fe=(.62+.38*T)*C*(.4+.6*V);jg(K,m,g,.085*Fe,d),g===0&&(ie(re+12,.019*Fe,d,N*7.6,.4,3.2),cs(xi.tasten[K][0],.032*Fe,d,N*6),cs(xi.tasten[K][2],.022*Fe,d,N*6))}G||(De=-1),Ut++}function d_(d,g,m){let b=N*2,E=xi.klang,T=gr(Qt[0]);d==="ring"?(di(m),Bn(m),Ut=0,nn=0,En=m+2*b,ut(0,m),E.slice(1,8).forEach((C,O)=>cs(C,(xi.wie?.05:.04)+.003*O,m+.03+O*.085,3.2)),an(vn(E[8])/dn,.055,.03+7*.085,3.4),E.slice(0,5).forEach((C,O)=>ie(C,.034-.003*O,m+.02+O*.06,b*4,.35,3.6)),se(T,.26,m+.02)):d==="muendung"?(nt=Math.max(nt,Math.min(8,g+1)),h_(g,m)):d==="zuenden2"?(dn=1,di(m),Bn(m),nt=0,Re=3,Ut=0,nn=0,En=m+.03,ut(0,m),se(T,.22,m+.02),ie(E[0],.036,m+.02,b*4,.12,3.8),ie(E[1],.026,m+.02,b*4,.12,3.8)):d==="bruch"?(di(m),Bn(m),dn=xi.hub,Re=5,oi=0,Ut=0,nn=0,Tt=!0,En=m+.02,Kt=Math.max(Kt,.8),Ve=m+8*b,De=-1,Ri=0,Oe||P.gain.setTargetAtTime(mr(),m,.015),ut(0,m),[[E[0],.034,5],[E[1],.024,4.6],[E[2],.032,4.6],[E[3],.026,4.2],[E[4],.024,4]].forEach(C=>ie(C[0],C[1],m+.015,b*3.2,.045,C[2])),T-12>=28&&se(T-12,.2,m+.015),xs(m,.04)):d==="werk"&&(di(m),Bn(m),oi=g+1,Ut=0,nn=0,Tt=!1,En=m+2*b,Ve=0,To=m,Pn=.1,Jr(.45),ut(0,m),E.forEach((C,O)=>ie(C,[.04,.028,.04,.034,.034,.04,.034,.03,.034][O],m+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][O])),se(T,.46,m+.012),T-12>=28&&se(T-12,.26,m+.012),xi.glocken.forEach((C,O)=>an(vn(C)/dn,[.09,.075,.065,.05][O],.015,5)),xs(m,.065))}let e1=Math.pow(2,2/12);function p_(d,g){let m=Math.max(g,En);for(;m-N>g+.01;)m-=N;if(m<Ke+N*.9&&(m=Ke+N),m>g+N*6)return;Ke=m;let b=xi.lsg[Math.max(0,Math.min(7,d))],E=Math.max(0,m-p.currentTime);ie(b,.062,m,.9,.025,5),ie(b-12,.03,m,.8,.03,4.4),an(vn(b+12)/dn,.07,E,2.8),d>=7&&an(vn(b+19)/dn,.03,E+N,2.6),se(gr(Qt[de]||Qt[0]),.09,m)}function m_(d){let g=Ut%8,m=(Ut>>3)%8,b=m%4;g===0&&m===0&&nn++;let E=s0(),T=Kt,C=1-.7*bn,O=Re===5&&oi>=2?e1:1;dn!==O&&g===0&&(dn=O,de=-1);let G=Re===4&&Qn>.55,K=Re===5&&E.m===4&&E.halt,re=Re===0||Re===2?0:G||K?1:b,ae=Qt[re];if(g===0&&re!==de&&ut(re,d),g===0){let V=Re<4?.45:Re===4?.4+.22*Qn:E.m===4?.34+(bt?.32:.22)*E.e:.12;Math.abs(V-Pn)>.03&&(Pn=V,Jr(E.m===5?.5:1.1))}if(Re===0)g===0&&se(41,.04,d);else if(Re===1)g===0&&(se(ae,.07+.1*T,d),ie(ae+12,.023+.016*Dn,d,N*7,.3),ie(ae+19,.011+.01*Dn,d,N*7,.4)),T>.12&&yt(ae+(g%2?12:0),.02+.035*T,d);else if(Re===2){let V=f(J.ring[0],J.zuend,Li);g%2===0&&se(g%4?36:41,.06+.2*V,d),yt(41+(g%2?12:0),.03+.05*V,d),g===0&&ie(60,.04+.03*V,d,N*7,.2)}else if(Re===3){let V=.86+.035*nt;g===0?se(ae,(.14+.1*T)*V,d):g===4&&se(ae,(.06+.06*T)*V,d),yt(ae+[0,12,7,12][g%4],(.028+.04*T)*V,d),g===0&&(ie(ae+12,.02*V,d,N*7.5,.25,3.6),Gr(b,d,N*2,(.056+.03*T)*V,m===0||nt>=3,bt&&nt>=6,Ha))}else if(Re===4){let V=Qn,Fe=bt?1.08+.32*V:1;g===0||g===4||V>.5&&(g===3||g===6)?se(ae,((g===0?.2:.12)+.14*V)*Fe,d):V>.72&&se(36,(.05+.5*(V-.72))*Fe,d),V>.84&&se(36,(.04+.45*(V-.72))*Fe,d+N/2),yt(ae+(g%2?12:0),(.045+.05*V)*Fe,d),V>.3&&(li(.012+.035*V,d),li(.008+.025*V,d+N/2)),bt&&V>.4&&yt(ae+12+[0,7,12,7][g%4],(.018+.04*V)*Fe,d+N/2);let vt=Math.min(3,Math.floor(V*4));if(vt!==De||g===0&&d-Be>N*3.5){let on=vt!==De,zn=N*(on&&g?5:7.5),vr=[67,72,74,76][vt];De=vt,Be=d,ie(vr,(.06+.04*V)*Fe,d,zn,.1),bt&&(ie(vr-12,(.04+.03*V)*Fe,d,zn,.1,4.4),vt>=1&&ie(48,.04*Fe,d,zn,.12,4.6),on&&se(36,.3*Fe,d)),vt===3&&(ie(72,.042*Fe,d,zn,.12),ie(67,.042*Fe,d,zn,.12),ie(60,.036*Fe,d,zn,.12),bt&&ie(79,.03*Fe,d,zn,.12))}}else if(E.m===4){let V=E.e,Fe=nn===1&&Tt&&m<4,vt=m<4,on=(.3+.7*T)*C*(bt?.82+.78*V:.72+.62*V),zn=[.42,0,0,V>.5?.22:.14,.28,0,.2,V>.7?.24:.1][g];K?(se(36,(g===0?.22:.06+.34*(V-.5))*on,d),(V>.93||bt)&&se(36,(.04+.3*(V-.5))*on,d+N/2)):zn&&se(ae,zn*1.1*on,d),g===0&&!K&&(Fe||V>.7||bt)&&se(ae-12,.17*on,d),yt(ae+[0,12,7,12][g%4],(.03+.05*V)*on,d),V>(bt?.5:.62)&&yt(ae+12+[0,7,12,7][g%4],(.016+.03*V)*on,d+N/2),V>.6&&(g%2&&li((.01+.03*V)*on,d),V>.85&&li((.008+.02*V)*on,d+N/2)),g===0&&(ie(ae+12,(.026+.02*V)*on,d,N*7.5,.2,4.5),bt&&ie(ae+19,(.014+.014*V)*on,d,N*7.5,.25,4.2),K?([60,64,67].forEach(vr=>ie(vr,(.045+.035*V)*on,d,N*7.5,.1)),ie(76,(.03+.03*V)*on,d,N*7.5,.1),bt&&ie(79,(.024+.02*V)*on,d,N*7.5,.1)):Gr(b,d,N*2,(.05+.042*V)*on,vt||Fe,!vt||Fe||bt&&V>.5,vt?Ha:Ql))}else{let V=f(0,8*N,d-To),Fe=(.62+.38*T)*C*(.4+.6*V);jg(re,m,g,(bt?.078:.068)*Fe,d),g===0&&(ie(ae+12,.021*Fe,d,N*7.6,.4,3.2),ie(ae+24,.011*Fe,d,N*7.6,.5,3.2))}Re!==4&&(De=-1),Ut++}function g_(d,g,m){let b=N*2;if(d==="ring")xi.klang.slice(0,6).forEach((E,T)=>cs(E,.034,m+.03+T*.09,3)),xi.klang.slice(0,6).forEach((E,T)=>ie(E,(.05-.004*T)*.7,m+.02+T*.06,b*4,.35,3.8)),se(41,.26,m+.02);else if(d==="muendung")nt=Math.max(nt,Math.min(8,g+1)),p_(g,m);else if(d==="zuenden2")dn=1,di(m),Bn(m),nt=0,Re=3,Ut=0,nn=0,En=m+.03,Kt=Math.max(Kt,.7),Ve=m+4*b,se(29,.28,m+.02);else if(d==="bruch"){let E=m+(bt?4:2)*b;if(dn=1,di(m),Bn(m),Re=5,oi=0,Ut=0,nn=0,Tt=!0,En=E,Kt=Math.max(Kt,bt?.85:.8),Ve=E+8*b,De=-1,Ri=0,Oe||P.gain.setTargetAtTime(mr(),m,.015),ut(0,m),!bt)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ie(T[0],T[1],m+.015,b*2.3,.045,T[2])),se(41,.3,m+.015),se(41,.15,m+b),yt(41,.07,m+b),se(48,.2,m+1.5*b),yt(48,.08,m+1.5*b),se(48,.25,m+1.75*b),yt(53,.09,m+1.75*b),Us(.035,m+.9*b,1.05*b);else{Pn=.66,Jr(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(C=>ie(C[0],C[1],m+.015,b*1.8,.045,C[2])),se(41,.34,m+.015),se(29,.22,m+.015),xs(m,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(C){let O=m+C[1]*b;ie(C[0],C[3],O,C[2]*b*.95,.04,4.6),ie(C[0]-12,C[3]*.6,O,C[2]*b*.95,.05,4.6),se(C[0]===60?36:41,.2+.06*C[1],O),yt(C[0]-24,.07,O)}),ie(53,.04,m+2*b,b*.95,.05,5),ie(41,.04,m+2*b,b*.95,.05,5.5);let T=m+3*b;ut(1,T),ie(72,.09,T,b*.98,.04,4.4),ie(60,.05,T,b*.98,.05,4.6),[36,48,55,64].forEach(C=>ie(C,.04,T,b*.98,.05,5));for(let C=0;C<4;C++)se(36,.14+.07*C,T+C*N/2),yt(36+(C%2?12:0),.06+.012*C,T+C*N/2);Us(.04,T+.05,b*.9)}}else d==="werk"&&(di(m),Bn(m),oi=g+1,dn=g?e1:1,Ut=0,nn=0,Tt=!1,En=m+2*b,Ve=0,To=m,Pn=.12,Jr(.45),ut(0,m),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(E=>ie(E[0],E[1]*(bt?1.12:1),m+.012,b*2.6,.04,E[2])),se(41,.42,m+.012),se(29,.22,m+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(E=>an(vn(E[0])/dn,E[1],.015,4.5)),xs(m,.06))}let Cr=ye?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:Ha.concat(Ql)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][Mn-1]:null;function $r(d,g,m){let b=Cr.pc[d],E=[];for(let T=g;T<=m;T++)b.indexOf((T%12+12)%12)>=0&&E.push(T);return E}function t1(d,g,m,b){let E=Cr.pc[d];return $r(d,g,m).filter(T=>T>=50||(T%12+12)%12===E[0]||(T%12+12)%12===E[2]).slice(0,b)}function ys(d,g,m,b,E){if(at.length>80){let on=p?p.currentTime:0;at=at.filter(zn=>zn.bis>on)}if(!ke||pe||!(g>0))return;g*=1.5;let T=Hn(m),C=vn(d),O=E||.25,G=Math.max(.4,b||2),K=p.createGain();K.gain.setValueAtTime(1e-4,T),K.gain.linearRampToValueAtTime(g,T+O),K.gain.setTargetAtTime(1e-4,T+G,.4);let re=p.createBiquadFilter();re.type="lowpass",re.frequency.value=Math.min(2800,C*5),re.Q.value=.3;let ae=p.createBiquadFilter();ae.type="peaking",ae.frequency.value=780,ae.Q.value=1.4,ae.gain.value=7;let V=p.createBiquadFilter();V.type="peaking",V.frequency.value=1180,V.Q.value=1.8,V.gain.value=5,re.connect(ae),ae.connect(V),V.connect(K),(u?[-7,7]:[-10,0,10]).forEach(function(on){let zn=p.createOscillator(),vr=p.createGain();zn.type="sawtooth",zn.frequency.value=C,zn.detune.value=on,vr.gain.value=u?.5:.36,zn.connect(vr),vr.connect(re),zn.start(T),zn.stop(T+G+1.8)});let Fe=p.createGain();K.connect(Fe),at.push({g:Fe,von:T,bis:T+G+1.8});let vt=p.createGain();vt.gain.value=.45,Fe.connect(vt),vt.connect(P),Fe.connect(Y)}function Pr(d,g){if(!ke||pe||!(d>0))return;d*=1.5;let m=Hn(g),b=p.createOscillator(),E=p.createGain();b.type="sine",b.frequency.value=vn(Cr?Cr.tr:29),E.gain.setValueAtTime(1e-4,m),E.gain.exponentialRampToValueAtTime(d,m+.006),E.gain.exponentialRampToValueAtTime(1e-4,m+.95);let T=p.createGain();T.gain.value=.3,b.connect(E),E.connect(P),E.connect(T),T.connect(Y),b.start(m),b.stop(m+1);let C=p.createBufferSource(),O=p.createBiquadFilter(),G=p.createGain();C.buffer=as,O.type="lowpass",O.frequency.value=520,O.Q.value=.6,G.gain.setValueAtTime(d*.9,m),G.gain.exponentialRampToValueAtTime(1e-4,m+.28),C.connect(O),O.connect(G),G.connect(P),G.connect(T),C.start(m),Rr(E,m,m+1),Rr(G,m,m+.3)}function us(d,g,m,b){if(!ke||pe||!(d>0))return;let E=Hn(g),T=m||2.6,C=p.createBufferSource(),O=p.createBiquadFilter(),G=p.createBiquadFilter(),K=p.createGain();C.buffer=os,C.loop=!0,O.type="highpass",O.frequency.value=3e3,G.type="lowpass",G.frequency.value=8e3,K.gain.setValueAtTime(1e-4,E),b?(K.gain.exponentialRampToValueAtTime(d,E+b),K.gain.exponentialRampToValueAtTime(1e-4,E+b+.08)):(K.gain.exponentialRampToValueAtTime(d,E+.012),K.gain.exponentialRampToValueAtTime(1e-4,E+T)),C.connect(O),O.connect(G),G.connect(K),K.connect(P),K.connect(Y),C.start(E),C.stop(E+(b?b+.2:T+.1)),Rr(K,E,E+(b||T))}function Va(d,g,m,b){if(!ke||pe||!(g>0))return;g*=2;let E=Hn(m),T=vn(d),C=p.createGain(),O=p.createBiquadFilter();C.gain.setValueAtTime(1e-4,E),C.gain.exponentialRampToValueAtTime(g,E+.006),C.gain.exponentialRampToValueAtTime(g*.25,E+.11),C.gain.exponentialRampToValueAtTime(1e-4,E+N*.9),O.type="lowpass",O.Q.value=2,O.frequency.value=Math.min(3e3,500+2400*(b||.3)),O.connect(C),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(re){let ae=p.createOscillator(),V=p.createGain();ae.type=re[0],ae.frequency.value=T,ae.detune.value=re[1],V.gain.value=re[2],ae.connect(V),V.connect(O),ae.start(E),ae.stop(E+N+.1)});let G=p.createGain();G.gain.value=.5,C.connect(G),G.connect(P);let K=p.createGain();K.gain.value=.5,C.connect(K),K.connect(Y),Rr(C,E,E+N)}function n1(d,g,m){let b=p.createBufferSource(),E=p.createBiquadFilter(),T=p.createGain();b.buffer=os,b.loop=!0,E.type="bandpass",E.frequency.value=1500,E.Q.value=.5,T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(m,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.06),b.connect(E),E.connect(T),T.connect(P),T.connect(Y),b.start(d),b.stop(g+.15)}function v_(d,g){let m=En;for(;m-N>g+.14;)m-=N;for(;m<g+.14;)m+=N;if(m<Ke+2*N&&(m=Ke+2*N),m>g+6*N)return;Ke=m;let b=Math.max(0,Ut+Math.round((m-En)/N)),E=Re===3?(b>>3)%4:de>=0&&de<4?de:0,T=$r(E,55,86),C=T[Math.min(T.length-1,d)],O=Qt[E],G=Cr.stil;n1(g,m,.028+.004*d),se(gr(O),.1+.01*d,m),G!=="weite"&&Pr(.08+.012*d,m),ys(C,.05+.004*d,m,N*6,.03),ys(C-12,.024,m,N*6,.05),ie(C,.03+.003*d,m,N*3,.05,3),G==="trailer"&&ie(gr(O)+12,.05,m,N*2.5,.03,3.4),G==="puls"&&(Va(C,.05,m,.6),Va(C-12,.035,m+N,.4)),xs(m,.012+.002*d)}function Ao(d,g,m,b,E,T){let C=Cr.stil;if(C==="trailer")yt(b+12+Zh[g],E*t0[g],d),T&&yt(b+12+Zh[g],E*.5,d+N/2);else if(C==="puls"){let O=$r(m,57,76),G=.25+Math.min(.45,E*8);Va(O[[0,1,2,1,3,2,1,2][g]%O.length],E*(g%4===0?1.25:1),d,G),T&&Va(O[[2,3,1,3,4,3,2,0][g]%O.length],E*.7,d+N/2,G)}else C==="weite"?(yt(b+[12,19,24,19][g%4],E*.9,d),T&&g%2===0&&yt(b+24,E*.4,d+N/2)):(yt(b+[0,12,7,12][g%4],E,d),T&&yt(b+12+[0,7,12,7][g%4],E*.55,d+N/2))}function i1(d,g,m,b,E){let T=N*2;Cr.mel[d%8].forEach(function(C){let O=g+C[1]*T,G=C[2]*T*.95,K=C[0]+Cr.okt;ie(K,m,O,G,.06,Cr.hf),b&&ie(K-12,m*b,O,G,.06,4.2),E&&ie(K+12,m*E,O,G,.08,3),Cr.stil==="puls"&&E&&Va(C[0],m*.5,O,.5)})}function x_(d,g,m,b,E,T){let C=.8+.03*nt,O=gr(E);if(g===0?se(O,(.12+.08*T)*C,d):g===4&&nt>=2&&se(O,(.05+.05*T)*C,d),nt>=4&&g===0&&Pr(.08*C,d),nt>=6&&g===4&&Pr(.05*C,d),Ao(d,g,b,E,(.012+.0035*nt+.014*T)*C,nt>=5),nt>=6&&g%2&&li(.008+.002*nt,d),g===0){let G=$r(b,55,86),K=Math.min(nt,u?3:6);for(let re=Math.max(0,nt-K);re<nt;re++)ys(G[Math.min(G.length-1,re)],.012+.0015*nt,d,N*7.6,.2);ie(E+12,.018*C,d,N*7.5,.25,3.4),i1(m,d,(.042+.022*T)*C,nt>=7?.4:0,0)}}function __(d,g,m){let b=Cr.dom,E=Qt[b],T=gr(E),C=1+.7*m,O=Cr.stil;if((g%2===0||m>.35)&&se(T,((g===0?.16:g%2?.05:.09)+.14*m)*C,d),m>.62&&se(T,(.03+.3*(m-.62))*C,d+N/2),m>.86&&(se(T,(.03+.3*(m-.62))*C,d+N/4),se(T,(.03+.3*(m-.62))*C,d+3*N/4)),(g===0||m>.3&&g===4||m>.7&&g%2===0)&&Pr((.1+.14*m)*C,d),yt(E+(g%2?12:0),(.03+.05*m)*C,d),m>.3&&yt(E+12+[0,7,12,7][g%4],(.014+.035*m)*C,d+N/2),O==="puls"){let K=$r(b,57,76);Va(K[g%K.length],(.02+.04*m)*C,d,.3+.6*m),m>.4&&Va(K[(g+2)%K.length],(.015+.03*m)*C,d+N/2,.3+.6*m)}m>.25&&(li((.008+.03*m)*C,d),m>.55&&li((.006+.022*m)*C,d+N/2));let G=Math.min(3,Math.floor(m*4));if(G!==De||g===0&&d-Be>N*3.5){let K=G!==De,re=N*(K&&g?5:7.5),ae=Cr.steig[G];De=G,Be=d,ie(ae,(.055+.04*m)*C,d,re,.08,3.6),ie(ae-12,(.035+.03*m)*C,d,re,.08,4),K&&(se(T,.22*C,d),Pr(.16*C,d))}g===0&&($r(b,55,84).slice(0,u?3:6).forEach((K,re)=>ys(K,(.014+.03*m)*(1-.06*re),d,N*7.8,.15)),ie(E,(.03+.03*m)*C,d,N*7.6,.1,4.2),m>.5&&us(.008+.045*(m-.5),d,0,N*7.9))}function y_(d,g,m,b,E,T){let C=Qt[b],O=gr(C),G=Cr.stil,K=(.6+.4*Kt)*(1.05+.6*E)*(T?1.2:1),re=G==="puls"?[1,0,.75,0,1,0,.75,0]:G==="trailer"?[1,0,0,.6,0,0,.8,0]:G==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];re[g]&&Pr(.16*re[g]*K,d),G==="trailer"&&E>.7&&g===7&&(Pr(.07*K,d),Pr(.1*K,d+N/2));let ae=[.32,0,0,.12,.22,0,.16,.1][g];G==="puls"?g%4===2&&se(O,.12*K,d):ae&&se(O,ae*K,d),g===0&&O-12>=28&&se(O-12,(T?.2:.12)*K,d),Ao(d,g,b,C,(.03+.03*E)*K,!0),(G==="puls"||E>.6)&&g%2&&li((.01+.02*E)*K,d),g===0&&($r(b,55,84).slice(0,u?3:6).forEach((V,Fe)=>ys(V,(.018+.022*E)*K*(1-.06*Fe),d,N*7.8,.12)),ie(C,(.035+.02*E)*K,d,N*7.6,.1,4.4),ie(C+7,(.02+.012*E)*K,d,N*7.6,.12,4),G==="trailer"&&m%2===0&&ie(O,.05*K,d,N*3,.03,3.2),i1(m,d,(.055+.035*E)*K,.55,E>.55||T?.3:0),m%4===0&&us((T&&m===0?.045:.02)*K,d,2.4)),g===6&&m%4===3&&us(.012+.02*E,d,0,N*1.9)}function M_(d,g,m,b,E){let T=f(0,8*N,d-To),C=(.62+.38*Kt)*(1-.7*bn)*(.4+.6*T),O=a0[m%4][g];if(O>=0){let G=$r(b,74,92);an(vn(G[O%G.length])/dn,.055*C,Math.max(0,d-p.currentTime),2.6,at)}g===0&&(ie(E+12,.018*C,d,N*7.6,.4,3.2),$r(b,60,72).slice(0,3).forEach(G=>ys(G,.011*C,d,N*7.6,.5))),Cr.stil==="puls"&&g%2===0&&Va($r(b,57,70)[(g>>1)%3],.012*C,d,.2)}function b_(){let d=Li;if(d<J.werk1[0]-.01?oi=0:d>J.werk2[1]+.012?oi=2:d>J.werk1[1]+.012?oi=d<J.werk2[0]-.01?1:Math.max(1,oi):oi=Math.min(1,oi),Re<4)return{m:Re,e:0,bau:-1};if(Re===4)return{m:3,e:Qn,bau:Qn};if(oi===0){let g=_((d-it)/(i0-it),0,1);return{m:4,e:.6+.4*Math.min(1,g/.7),bau:g>.7?(g-.7)/.3:-1}}if(oi===1&&d>J.werk1[2]){let g=_((d-J.werk1[2])/(r0-J.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,g/.45),bau:g>.45?(g-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let l0=-1;function S_(d){let g=b_();Ut%8===0&&g.m===6&&l0===5&&(Ut=0,nn=0,Pr(.2,d),se(gr(Qt[0]),.2,d),us(.03,d,2.4)),l0=g.m;let m=Ut%8,b=(Ut>>3)%8,E=b%4,T=Kt;m===0&&b===0&&nn++,dn!==1&&m===0&&(dn=1,de=-1);let C=Re===0||Re===2?0:g.bau>=0?Cr.dom:E,O=Qt[C];if(m===0){let G=Re<3?.4:Re===3?.3:g.m===3?.3+.25*g.e:g.m===4||g.m===6?.3+.2*g.e:.1;Math.abs(G-Pn)>.03&&(Pn=G,Jr(g.m===5?.5:1.1))}if(m===0&&C!==de&&ut(C,d),Re===0)m===0&&se(gr(Qt[0]),.04,d);else if(Re===1)m===0&&(se(gr(O),.06+.08*T,d),ie(O+12,.02+.014*Dn,d,N*7,.3,3.2),ys(O+24,.008+.01*Dn,d,N*7.6,.5)),T>.12&&m%2===0&&yt(O+12,.015+.025*T,d);else if(Re===2){let G=f(J.ring[0],J.zuend,Li),K=Qt[Cr.dom];m%2===0&&se(gr(m%4?K:O),.06+.18*G,d),yt(O+(m%2?12:0),.025+.045*G,d),m===0&&(ie(O+19,.035+.03*G,d,N*7,.2,3.2),ys(O+24,.012+.015*G,d,N*7.6,.4))}else Re===3?x_(d,m,b,C,O,T):g.bau>=0?__(d,m,g.bau):g.m===4||g.m===6?y_(d,m,b,C,g.e,nn===1&&Tt&&b<4):M_(d,m,b,C,O);g.bau<0&&(De=-1),Ut++}function E_(d,g,m){let b=N*2,E=Cr.stil,T=Qt[0],C=gr(T),O=C-12>=28?C-12:C;if(d==="ring")$r(0,T+12,T+36).slice(0,6).forEach((G,K)=>{ie(G,.032-.003*K,m+.02+K*.07,b*3.5,.3,3.4),ys(G+12,.022,m+.05+K*.09,b*3.5,.4)}),se(C,.24,m+.02),xs(m+.02,.02);else if(d==="muendung")nt=Math.max(nt,Math.min(8,g+1)),v_(Math.min(7,g),m);else if(d==="zuenden2")dn=1,di(m),Bn(m),nt=0,Re=3,Ut=0,nn=0,En=m+.03,Kt=Math.max(Kt,.7),Ve=m+4*b,se(O,.28,m+.02),Pr(.16,m+.02);else if(d==="bruch"){let G=E==="puls"?1:E==="trailer"?2:4,K=m+G*b,re=m+.015;if(dn=1,di(m),Bn(m),Re=5,oi=0,Ut=0,nn=0,Tt=!0,En=K,Kt=Math.max(Kt,.85),Ve=K+8*b,De=-1,Ri=0,Oe||P.gain.setTargetAtTime(mr(),m,.015),ut(0,m),Pn=.6,Jr(.25),t1(0,O,T+40,u?7:10).forEach((ae,V)=>ie(ae,V<2?.042:.03,re,b*Math.max(1.6,G*.95),.04,ae<50?5:4)),$r(0,T+12,T+40).slice(0,u?4:7).forEach(ae=>ys(ae,.03,re,b*Math.max(1.5,G*.95),.04)),Pr(.5,re),se(C,.36,re),O!==C&&se(O,.24,re),us(.07,re,3.4),xs(m,.05),E==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(V){let Fe=m+V[1]*b;ie(V[0],V[3],Fe,V[2]*b*.95,.04,4.6),ie(V[0]-12,V[3]*.6,Fe,V[2]*b*.95,.05,4.6),se(V[0]===60?36:41,.2+.06*V[1],Fe),Pr(.12+.04*V[1],Fe)});let ae=m+3*b;ut(1,ae),ie(72,.09,ae,b*.98,.04,4.4),ie(60,.05,ae,b*.98,.05,4.6),[36,48,55,64].forEach(V=>ie(V,.04,ae,b*.98,.05,5)),$r(1,55,79).forEach(V=>ys(V,.022,ae,b*.98,.06));for(let V=0;V<4;V++)se(36,.14+.07*V,ae+V*N/2),yt(36+(V%2?12:0),.06+.012*V,ae+V*N/2);us(.05,ae+.02,0,b*.95)}else if(E==="trailer"){[C,C+7,C+12].forEach(ae=>ie(ae,.06,re,b*1.9,.05,3));for(let ae=0;ae<4;ae++)Pr(.1+.05*ae,m+b+ae*N/2),se(C,.1+.05*ae,m+b+ae*N/2);us(.05,m+b,0,b*.97)}else if(E==="puls")$r(0,57,76).slice(0,2).forEach((ae,V)=>Va(ae,.05,m+b/2+V*N/2,.7)),Pr(.14,m+b/2),us(.035,m+.1,0,b*.85);else{for(let ae=0;ae<18;ae++)se(C,.05+.016*ae,m+b+ae*N/3);ie(T+12,.05,m+b,b*3,.3,4),ie(T+19,.04,m+b,b*3,.3,4),us(.06,m+b,0,b*2.97)}}else if(d==="werk"){di(m),Bn(m),oi=g+1,dn=1,Ut=0,nn=0,Tt=!1,En=m+2*b,Ve=0,To=m,Pn=.12,Jr(.45),De=-1,l0=5,ut(0,m);let G=m+.012;t1(0,T,T+40,u?7:10).forEach(K=>ie(K,.03,G,b*2.6,.04,K<50?5:3.8)),$r(0,T+12,T+36).slice(0,u?3:5).forEach(K=>ys(K,.022,G,b*2.2,.04)),Pr(.42,G),se(C,.36,G),O!==C&&se(O,.2,G),us(.05,G,3),$r(0,76,92).slice(0,4).forEach((K,re)=>an(vn(K)/dn,[.08,.066,.056,.045][re],.015,4.5)),xs(m,.06)}}let Ms=1,xu=0,ra=null,c0=0,Kh=null,$h=null,u0=0,h0=0,r1=0,bs=0,Ro=0,al=-1,ol=0,w_=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],s1=.585,T_=2,a1=.5,Jh=.65;function f0(d,g,m){let b=w_[d],E=[];for(let T=g;T<=m;T++)b.indexOf(T%12)>=0&&E.push(T);return E}function A_(){let d=p.createBufferSource(),g=p.createBiquadFilter(),m=p.createBiquadFilter(),b=p.createGain();ra=p.createGain(),ra.gain.value=0,d.buffer=os,d.loop=!0,g.type="lowpass",g.frequency.value=260,g.Q.value=.8,m.type="lowpass",m.frequency.value=420,d.connect(g),g.connect(m),m.connect(ra);let E=p.createBiquadFilter(),T=p.createGain();E.type="bandpass",E.frequency.value=520,E.Q.value=.5,T.gain.value=.22,d.connect(E),E.connect(T),T.connect(ra),b.gain.value=.3,ra.connect(P),ra.connect(b),b.connect(Y),d.start();let C=O=>{let G=p.createGain(),K=p.createBiquadFilter(),re=p.createGain();return G.gain.value=0,K.type="lowpass",K.frequency.value=420,K.Q.value=.4,K.connect(G),O.forEach((ae,V)=>(u?[0]:[-6,6]).forEach(Fe=>{let vt=p.createOscillator(),on=p.createGain();vt.type="sawtooth",vt.frequency.value=ae,vt.detune.value=Fe,on.gain.value=[.5,.42,.3][V]*(u?1.6:1),vt.connect(on),on.connect(K),vt.start()})),re.gain.value=.5,G.connect(re),re.connect(P),G.connect(Y),G.tp=K,G};Kh=C([73.42,110,146.83]),$h=C([65.41,98,130.81])}function R_(d,g,m){m>.03?xu=0:xu+=d;let b=xu<.7||g<Ve?1:0;Ms+=(b-Ms)*(1-Math.exp(-d*(b>Ms?14:2.2))),!b&&Ms<.02&&(Ms=0);let E=Li;E<J.werk1[0]-.01?oi=0:E>J.werk2[1]+.012?oi=2:E>J.werk1[1]+.012?oi=E<J.werk2[0]-.01?1:Math.max(1,oi):oi=Math.min(1,oi);let T=0;if(bs=0,Ro=0,Re===3?T=nt>=6?.1*(nt-5):0:Re===4?T=.3+.7*Qn:Re===5&&(oi===0?(Ro=_((E-s1)/(i0-s1),0,1),Ro>0&&(bs=1)):oi===1?E<=J.werk1[2]?bs=2:(bs=1,Ro=_((E-J.werk1[2])/(r0-J.werk1[2]),0,1)):bs=2,bs===1&&(T=.8*Ro)),r1=T,!ra&&os&&A_(),ra){let O=Math.pow(T,1.4)*Ms;Math.abs(O-c0)>.006&&(c0=O,ra.gain.setTargetAtTime(T_*O*(M>=3?.35:1),g,.1));let G=M>=3?0:1,K=Re===4?Math.pow(_((Qn-.15)/.85,0,1),1.2)*Ms*G:0,re=bs===1?Math.pow(Ro,1.3)*Ms*G:0;Math.abs(K-u0)>.006&&(u0=K,Kh.gain.setTargetAtTime(a1*K,g,.09),Kh.tp.frequency.setTargetAtTime(420+830*K,g,.09)),Math.abs(re-h0)>.006&&(h0=re,$h.gain.setTargetAtTime(a1*.85*re,g,.09),$h.tp.frequency.setTargetAtTime(420+700*re,g,.09))}let C=bs===2?.5:.4+.6*Ms;Math.abs(C-Pn)>.04&&(Pn=C,Jr(.8))}function C_(d,g,m){let b=N/2;En<m-.5&&ka(m);let E=En+Math.round((m+g-En)/b)*b;for(;E<m+.004;)E+=b;E<Ke+N&&(E=Ke+N),Ke=E,nt=Math.max(nt,Math.min(8,d+1));let T=Math.max(0,Ut+Math.round((E-En)/N)),C=Re===3?(T>>3)%4:de>=0&&de<4?de:0,O=f0(C,55,86),G=O[Math.min(O.length-1,d)],K=Qt[C];return E-m>.07&&n1(m,E,.02+.003*d),se(gr(K),.1+.01*d,E),Pr(.08+.012*d,E),ys(G,.05+.004*d,E,N*6,.03),ys(G-12,.024,E,N*6,.05),ie(G,.03+.003*d,E,N*3,.05,3),xs(E,.012+.002*d),E-m}function P_(d){let g=Ut%8,m=(Ut>>3)%4;g===0&&m===0&&nn++;let b=d<Ve?1:Ms;if(Oa!=="aus"&&Re===5&&(b<=.08||Qg(d,g,m))){Ut++;return}if(Re===5&&bs){I_(d,g,b),Ut++;return}al=-1,ol=0;let E=Qn,T=Re===0||Re===2||Re===4&&E>.2,C=T?0:m,O=Qt[C],G=Kt,K=1-.7*bn;if(b<.03){Re!==4&&(De=-1),Ut++;return}if(g===0&&C!==de&&ut(C,d),Re===0)g===0&&se(38,.04*b,d);else if(Re===1)g===0&&(se(O,(.07+.1*G)*b,d),ie(O+12,(.023+.016*Dn)*b,d,N*7,.3)),G>.12&&yt(O+(g%2?12:0),(.02+.035*G)*b,d);else if(Re===2){let re=f(J.ring[0],J.zuend,Li);g%2===0&&se(g%4?45:38,(.06+.2*re)*b,d),yt(38+(g%2?12:0),(.03+.05*re)*b,d),g===0&&ie(57,(.04+.03*re)*b,d,N*7,.2)}else if(Re===3)g===0?se(O,(.16+.1*G)*b,d):g===4?se(O,(.07+.06*G)*b,d):(nt>=6&&g===6||nt>=7&&g===3||nt>=8&&(g===2||g===7))&&se(O,(.045+.012*(nt-5)+.04*G)*b,d),yt(O+(g%2?12:0),(.03+.04*G)*b,d),g===0&&nt>=3&&ie(O+12,(.01+.002*nt)*b,d,N*7.5,.3),g===0&&nt>=[1,3,5,7][m]&&Gr(m,d,N*2,(.05+.03*G+.004*nt)*b,nt>=7);else if(Re===4){let re=(.9+.7*E)*b;g===0||g===4||E>.15&&(g===3||g===6)?se(O,((g===0?.2:.12)+.14*E)*re,d):E>.3&&se(38,Jh*(.05+.3*(E-.3))*re,d),E>.55&&se(38,Jh*(.04+.4*(E-.55))*re,d+N/2),yt(O+(g%2?12:0),(.045+.05*E)*re,d),E>.45&&yt(O+12+(g%2?0:7),(.012+.03*E)*re,d+N/2),M>=3&&(l1(E>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(E,1.2))*b,d),M===5&&E>.45&&Ga(50,(.03+.3*(E-.45))*b,d+N/2)),E>.3&&(li((.008+.02*E)*b,d),li((.005+.015*E)*b,d+N/2));let ae=Math.min(3,Math.floor(E*4));if(ae!==De||g===0&&d-Be>N*3.5){let V=ae!==De;De=ae,Be=d,ie([69,72,74,76][ae],(.06+.04*E)*re,d,N*(V&&g?5:7.5),.1),ie([57,60,62,64][ae],(.03+.025*E)*re,d,N*(V&&g?5:7.5),.1,4),ae===3&&(ie(64,.05*re,d,N*7.5,.12),ie(57,.05*re,d,N*7.5,.12))}}else if(M>=3)F_(d,g,m,b);else{let re=(.25+.75*G)*K*b,ae=[.4,0,0,.16,.28,0,.2,0][g],V=nn===1&&Tt;ae&&(bn<.6||g===0)&&se(O,ae*re,d),V&&g===0&&se(O-12,.19*re,d),bn<.6&&yt(O+(g%2?12:0),(.03+.05*G)*K*b,d),g===0&&(nn%2===1&&bn<.5?Gr(m,d,N*2,(.05+.05*G)*K*b,!0,V):ie(O+24,(.035+.02*G)*K*b,d,N*7.5,.25)),nn%2===0&&(g===2||g===5)&&bn<.6&&an(Je[4+Ut*3%6],.03*re,Math.max(0,d-p.currentTime),2)}Re!==4&&(De=-1),Ut++}function I_(d,g,m){let b=Ut>>3,E=Kt;if(bs===1){if(ol=0,m<.03)return;let ae=Ro;m*=.85+.75*ae,al<0&&(Bn(d),ut(3,d)),g%4===0?se(36,((g===0?.15:.09)+.13*ae)*m,d):(g%2===0?ae>.15:ae>.4)&&se(36,Jh*(.035+.15*ae)*m,d),ae>.55&&se(36,Jh*(.035+.4*(ae-.55))*m,d+N/2),yt(36+(g%2?12:0),(.035+.05*ae)*m,d),ae>.35&&yt(48+(g%2?0:7),(.012+.03*ae)*m,d+N/2),M>=3&&(l1(ae>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(ae,1.2))*m,d),M===5&&ae>.45&&Ga(50,(.03+.25*(ae-.45))*m,d+N/2));let V=oi?[67,69,70,72]:[62,64,65,67],Fe=Math.min(3,Math.floor(ae*4));if(Fe!==al||g===0&&d-Be>N*3.5){let vt=Fe!==al,on=N*(vt&&g?5:7.5);al=Fe,Be=d,ie(V[Fe],(.05+.035*ae)*m,d,on,.1),ie(V[Fe]-12,(.03+.02*ae)*m,d,on,.1,4),ie(48,(.03+.02*ae)*m,d,on,.15,4)}return}al=-1,g===0&&(Ms<.5&&d>=Ve?ol++:ol=0);let T=Math.max(m,1-f(8,16,ol)),C=f(0,8*N,d-To),O=1.35*(.7+.3*E)*(1-.6*bn)*(.45+.55*C)*T;if(O<.02)return;let G=[2,3,0,1][b%4],K=Qt[G],re=(b>>2)%4;if(g===0&&(G!==de&&ut(G,d),ie(K+12,.02*O,d,N*7.6,.4,3.2),ie(K+19,.011*O,d,N*7.6,.5,3),b%2===0&&se(gr(K),.045*O,d)),re%2===0){let ae=a0[(b+re)%4][g];if(ae>=0){let V=f0(G,74,92);an(vn(V[ae%V.length])/dn,.05*O,Math.max(0,d-p.currentTime),2.6,at)}}else g===0&&(re===1?Ha:Ql)[b%4].forEach(ae=>an(vn(ae[0]+12)/dn,.055*O,Math.max(0,d+ae[1]*N*2-p.currentTime),3,at))}function L_(d,g,m){if((d==="bruch"||d==="werk")&&(ra&&([ra,Kh,$h].forEach(C=>{C.gain.cancelScheduledValues(m),C.gain.setTargetAtTime(0,m,.025)}),c0=u0=h0=0),al=-1,xu=0),d==="muendung")return nt=Math.max(nt,Math.min(8,g+1)),!0;if(d==="bruch"&&M>=3){let C=N*2,O=m+2*C,G=m+.015,K=M===4;if(di(m),Bn(m),Re=5,Ut=0,nn=0,Tt=!0,En=O,Kt=Math.max(Kt,.8),Ve=O+8*C,De=-1,Ri=0,Oe||P.gain.setTargetAtTime(mr(),m,.015),ut(K?2:0,m),(K?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((re,ae)=>ie(re,.052-.003*ae,G,C*1.3,.03,3.6)),se(K?41:38,.34,G),Pr(.4,G),us(.05,G,3),M===3)[62,64,65,67,69,70,72,74].forEach((re,ae)=>yt(re,.045+.006*ae,m+C+ae*N/4)),se(45,.2,m+1.5*C),se(45,.25,m+1.75*C);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach(re=>{ie(re[0],.06,m+re[1]*C,N*.9,.03,3.4),Ga(48,.12+.05*re[1],m+re[1]*C)});else for(let re=0;re<8;re++)Ga(re<4?43:50,.07+.025*re,m+C+re*N/4);return Us(.03,m+.9*C,1.05*C),!0}if(d!=="werk")return!1;let b=N*2,E=m+.012,T=g?.95:.87;return di(m),Bn(m),oi=g+1,bs=2,Ut=0,nn=0,Tt=!1,En=m+2*b,Kt=Math.max(Kt,.6),Ve=m+6*b,To=m,ol=0,ut(2,m),Pn=.5,Jr(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(g?[[77,.04,3]]:[]).forEach(C=>ie(C[0],C[1]*T,E,b*(M>=3?1.5:2.6),.04,C[2])),se(41,.4*T,E),M<3&&se(29,.22*T,E),Pr(.4*T,E),M>=3&&us(.04*T,E,2.6),[77,81,84,89].forEach((C,O)=>an(vn(C)/dn,[.085,.07,.06,.045][O]*T,.015,4.5)),xs(m,.055),!0}function Ga(d,g,m){if(!ke||pe||!(g>0))return;g*=1.4;let b=Hn(m),E=vn(d),T=p.createOscillator(),C=p.createGain();T.type="sine",T.frequency.value=E,C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(g,b+.004),C.gain.exponentialRampToValueAtTime(1e-4,b+.42);let O=p.createGain();O.gain.value=.35,T.connect(C),C.connect(P),C.connect(O),O.connect(Y),T.start(b),T.stop(b+.45);let G=p.createBufferSource(),K=p.createBiquadFilter(),re=p.createGain();G.buffer=as,K.type="bandpass",K.frequency.value=Math.min(1400,E*4),K.Q.value=.8,re.gain.setValueAtTime(g*.8,b),re.gain.exponentialRampToValueAtTime(1e-4,b+.12),G.connect(K),K.connect(re),re.connect(P),re.connect(O),G.start(b),Rr(C,b,b+.45),Rr(re,b,b+.15)}function jl(d,g,m){if(!ke||pe||!(g>0))return;g*=3;let b=Hn(m),E=vn(d),T=p.createGain(),C=p.createBiquadFilter(),O=p.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(g,b+.006),T.gain.exponentialRampToValueAtTime(1e-4,b+.19),C.type="lowpass",C.frequency.value=Math.min(3e3,E*9),C.Q.value=.7,O.type="highpass",O.frequency.value=140,C.connect(O),O.connect(T),[[E,.55,-4],[E,.4,5],[E*2,.25,0]].forEach(function(re){let ae=p.createOscillator(),V=p.createGain();ae.type="sawtooth",ae.frequency.value=re[0],ae.detune.value=re[2],V.gain.value=re[1],ae.connect(V),V.connect(C),ae.start(b),ae.stop(b+.22)});let G=p.createGain();G.gain.value=.6,T.connect(G),G.connect(P);let K=p.createGain();K.gain.value=.5,T.connect(K),K.connect(Y),Rr(T,b,b+.22)}function o1(d,g,m){d.forEach((b,E)=>ie(b,g*(1-.08*E),m,N*.9,.02,3.4))}function l1(d,g,m){g>.002&&d.forEach(b=>{jl(b,g,m),jl(b,g*.85,m+N/2)})}let D_=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],U_={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function F_(d,g,m,b){let E=Kt,T=1.25*(1-.7*bn),C=1.4*(.4+.6*E)*T*b,O=nn===1&&Tt,G=O?1.2:1;if(C<.02)return;let K=M===4?[2,3,0,1][m]:m,re=Qt[K],ae=gr(re),V=f0(K,re+12,re+26);if(g===0&&K!==de&&ut(K,d),M===3){let Fe=[re+12,re+12,re+24,re+12,re+19,re+12,re+24,re+19];bn<.7&&(jl(Fe[2*g%8],(.03+.03*E)*T*b*(g%4===0?1.3:1),d),jl(Fe[(2*g+1)%8],(.022+.024*E)*T*b,d+N/2)),(g===0||g===3||g===6)&&Ga(g===0?ae+7:ae+12,(g===0?.2:.13)*C*G,d),g===0?se(ae,.28*C*G,d):g===4&&se(ae,.12*C,d),nn%2===1&&bn<.5?g===0&&Gr(m,d,N*2,(.05+.045*E)*T*b*G,!0):((g===0||g===3)&&bn<.6&&o1(V.slice(0,3),(.04+.03*E)*C,d),g===0&&ie(re+24,(.03+.02*E)*T*b,d,N*7.5,.25)),m===3&&g===4&&bn<.6&&us(.012+.02*E,d,0,N*3.9)}else if(M===4){if(bn<.7&&(yt(re+12+(g%2?12:0),(.028+.03*E)*T*b,d),jl(re+24+(g%2?7:0),(.014+.022*E)*T*b,d+N/2)),g===0?se(ae,.26*C*G,d):g===4?se(ae,.14*C,d):(g===2||g===6)&&Ga(43,.07*C,d),m%2===1&&g>=6&&bn<.6&&(Ga(g===6?43:47,.12*C,d),Ga(g===6?45:50,.14*C,d+N/2)),g===0&&m===0&&us((O?.035:.02)*C,d,2.4),g===0){let Fe=nn%2?Ha:Ql,vt=(.05+.04*E)*T*b*G;Fe[m].forEach(on=>{let zn=d+on[1]*N*2,vr=on[2]*N*2*.95;ie(on[0],vt,zn,vr,.05,3.4),ie(on[0]+12,vt*.3,zn,vr,.07,2.6),nn%2&&an(vn(on[0]+12)/dn,vt*.4,Math.max(0,zn-p.currentTime),2,at)}),ie(re+19,(.016+.01*E)*T*b,d,N*7.5,.3,3)}}else{let Fe=D_[m];[Fe[2*g],Fe[2*g+1]].forEach((vt,on)=>{let zn=U_[vt];zn&&(bn<.6||vt==="X")&&Ga(zn[0],zn[1]*C*G,d+on*N/2)}),g===0&&se(ae,.2*C*G,d),bn<.7&&(yt(re+12+(g%2?7:0),(.03+.03*E)*T*b,d),jl(re+24,(.014+.02*E)*T*b,d+N/2)),nn%2===1&&bn<.5?g===0&&Gr(m,d,N*2,(.05+.04*E)*T*b*G,!0):bn<.6&&m%2===0&&g<2&&o1([re+(g?31:24),re+(g?24:19)],(.05+.03*E)*C,d),g===0&&m===0&&nn%2===1&&us(.025*C,d,2.4)}}function N_(d,g,m){if(d==="station-wirbel"){jp=+g||0;return}if(d==="station"){l==="s"&&(e_(g,m),w&&g!=="aus"&&(bs=0));return}if(ye){E_(d,g,m);return}if(Ot){g_(d,g,m);return}if(rt){d_(d,g,m);return}if(pt){u_(d,g,m);return}if(l==="t"){s_(d,g,m);return}if(l==="u"){o_(d,g,m);return}if(!(w&&L_(d,g,m))){if(d==="ring"?(ie(45,.05,0,3.2,.3),ie(52,.04,0,3.2,.3),se(45,.22)):d==="muendung"&&(nt=Math.max(nt,Math.min(8,g+1))),d==="werk"&&l==="r"&&(se(38,.45),se(26,.25),g===0?(ut(3),[48,55,64].forEach(b=>ie(b,.06,0,3,.1))):(ut(0),[50,57,62].forEach(b=>ie(b,.06,0,3,.1))),xn=de,Pi=1,Ar=m),l==="r"){if(d==="zuenden2")nt=0,ut(0),se(38,.45),se(26,.28),Gr(0,m+.06,.3,.085,!0),Ar=m;else if(d==="muendung"){let b=g%4;ut(b),se(Qt[b],g>=4?.3:.16),Gr(b,m+.03,.27,g>=4?.08:.06,g>=4),Ar=m,Pi=0}else if(d==="bruch"){Re=5,Pi=0,xn=0,$n=0;let b=.7,E=4*b,T=m+.3;vi=T+4*E+2.5;for(let O=0;O<4;O++){let G=T+O*E;ut(O,G),Gr(O,G,b,.1,!0),se(Qt[O],.42,G),se(Qt[O],.2,G+2*b),se(Qt[O],.14,G+3.5*b);for(let K=0;K<8;K++)yt(Qt[O]+(K%2?12:0),.05,G+K*b/2)}let C=T+4*E;ut(0,C),ie(74,.11,C,3.2),ie(62,.08,C,3.2),se(38,.5,C),se(26,.3,C),an(vn(86),.06,C-p.currentTime,4)}}else if(d==="zuenden2")di(m),nt=0,Re=3,Ut=0,En=m+.03,se(26,.28),Gr(0,m+.04,N*2,.08,!0);else if(d==="muendung"){let b=Math.max(m,En);for(;b-N>m+.01;)b-=N;b-Ke>N*.9&&(Ke=b,se(Qt[de],.14,b),yt(Qt[de]+12,.07,b))}else if(d==="bruch"){let b=N*2,E=m+2*b;di(m),Re=5,Ut=0,nn=0,Tt=!0,En=E,Kt=Math.max(Kt,.8),Ve=E+8*b,De=-1,Bn(m),Ri=0,Oe||P.gain.setTargetAtTime(mr(),m,.015),ut(0,m),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>ie(T[0],T[1],m+.015,b*2.3,.045,T[2])),se(38,.3,m+.015),se(38,.15,m+b),yt(38,.07,m+b),se(45,.2,m+1.5*b),yt(45,.08,m+1.5*b),se(45,.25,m+1.75*b),yt(50,.09,m+1.75*b),Us(.035,m+.9*b,1.05*b)}else if(d==="werk"){let b=N*2,E=Qt[de]||38,T=0;for(let C=En-N;C>m+.012;C-=N)T++;di(m),Bn(m);for(let C=1;C<=T;C++)(Ut-C)%32===0&&nn--;Ut=Math.max(0,Ut-T),En=m+.012,Vi=En,Tt=!1,Kt=Math.max(Kt,.6),Ve=m+4*b,[[E,.05,5.5],[E+12,.06,5],[E+19,.05,5],[E+24,.06,4],[E+31,.045,3.4],[E+36,.05,3.2]].forEach(C=>ie(C[0],C[1],m+.012,b*2.1,.04,C[2])),se(E,.4,m+.012),se(E-12,.2,m+.012),[[E+36,.085],[E+43,.07],[E+48,.055]].forEach((C,O)=>an(vn(C[0]),C[1],.015+O*.012,4.2));{let C=p.createBufferSource(),O=p.createBiquadFilter(),G=p.createGain();C.buffer=or(1.3,1.8),O.type="highpass",O.frequency.value=2600,O.Q.value=.5,G.gain.setValueAtTime(1e-4,m),G.gain.exponentialRampToValueAtTime(.055,m+.03),G.gain.exponentialRampToValueAtTime(1e-4,m+1.2),C.connect(O),O.connect(G),G.connect(P),G.connect(Y),C.start(m)}}}}function Jr(d){if(!p)return;let g=p.currentTime,m=M>=3?1-.5*_(je/.5,0,1):1,b=[.17*m,.13*m,.1*je,.085*je,.07*je];te.forEach((E,T)=>{E.g.gain.setTargetAtTime(b[T]*Pn*e0,g,d||1.4)}),q.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow(je,1.4),g,1)}function c1(){if(pe||!p&&!ya())return!1;if(p.state==="suspended"&&p.resume(),!ke){ke=!0,P.gain.setTargetAtTime(mr(),p.currentTime,.9),Jr();try{sessionStorage.setItem("lw-ton","an")}catch{}}return gs&&!Vr&&(Vr=setInterval(function(){ke&&!pe&&!Oe&&!document.hidden&&p.state==="running"&&lr>=0&&ka(p.currentTime)},90)),!0}return{start:c1,laeuft:()=>ke&&!pe,aus:()=>pe,voraus:()=>p&&gs?+(En-p.currentTime).toFixed(3):null,schalte(){pe=!pe;try{sessionStorage.setItem("lw-ton",pe?"aus":"an")}catch{}return pe?(p&&P.gain.setTargetAtTime(0,p.currentTime,.15),ke=!1):c1(),!pe},takt(d,g,m,b,E){if(!ke||pe)return;let T=p.currentTime;Math.abs((E||0)-tt)>.02&&(tt=E||0,Oe||P.gain.setTargetAtTime(mr(),T,2.2));let C=(rt?.55:Ot||ye?.62:1)*(b?(.35+.65*f(it+.005,.62,g))*(1-.72*f(.84,.97,g))*((pt||Ot||ye)&&oi?.5:1):pt&&g>=J.ring[0]?.2+.12*f(J.linie,it,g):0);Math.abs(C-je)>.02&&(je=C,Jr());let O=Math.min(1,Math.abs(m)*9);ge.gain.setTargetAtTime(O*.16,T,.12),fe.frequency.setTargetAtTime(350+O*1500,T,.2),Tr&&$x(d,g,m,b,T,O);{let G=g>=J.eng[0]&&g<J.zuend?Math.floor((g-J.eng[0])/(J.zuend-J.eng[0])*6):-1;G>Qi&&G>=0&&m>0&&(an(Ln[G],.03+.006*G,0,1.3),Tr&&se(G%2?Cn+7:Cn,.1+.035*G)),Qi=G}if(ct+=d,!Tr&&ct>13&&(ct=0,de=(de+1)%Gn.length,te.forEach((G,K)=>G.os.forEach(re=>re.frequency.setTargetAtTime(Gn[de][K],T,1.3)))),yn-=d*(1+O*2)*(w?.35+.65*Ms:1),yn<=0){yn=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*tt);let G=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((pt||Ot||ye)&&g>=J.ring[0])&&!(w&&bs===2)&&an(Je[G]*(de===1&&!Tr?.943874:1),(b?.05:.035)*(1-.5*tt)*(w?.6+.4*Ms:1),0,3)}},ereignis(d,g){if(!ke||pe)return;let m=p.currentTime;if(Tr&&N_(d,g,m),d==="bruch"){let b=p.createOscillator(),E=p.createGain();b.type="sine",b.frequency.setValueAtTime(96,m),b.frequency.exponentialRampToValueAtTime(30,m+1.5);let T=pt||ye?.36:gs?M>=3?.42:.6:1;E.gain.setValueAtTime(.9*T,m),E.gain.exponentialRampToValueAtTime(1e-4,m+2),b.connect(E),E.connect(P),b.start(m),b.stop(m+2.1);let C=p.createBufferSource(),O=p.createBiquadFilter(),G=p.createGain();C.buffer=or(1.6,1.5),O.type="lowpass",O.frequency.setValueAtTime(8e3,m),O.frequency.exponentialRampToValueAtTime(160,m+1.4),G.gain.value=.4*T,C.connect(O),O.connect(G),G.connect(P),G.connect(Y),C.start(m),(Ct==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:Ct==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((K,re)=>an(K,(pt?.07:.11)*(T<1?.7:1),.03+re*.07,4.5)),je=.5,Jr()}else if(d==="werk"&&!gs){let b=p.createOscillator(),E=p.createGain();b.type="sine",b.frequency.setValueAtTime(110,m),b.frequency.exponentialRampToValueAtTime(41,m+1.2),E.gain.setValueAtTime(.55,m),E.gain.exponentialRampToValueAtTime(1e-4,m+1.6),b.connect(E),E.connect(P),b.start(m),b.stop(m+1.7);let T=p.createBufferSource(),C=p.createBiquadFilter(),O=p.createGain();T.buffer=or(1.3,1.8),C.type="lowpass",C.frequency.setValueAtTime(400,m),C.frequency.exponentialRampToValueAtTime(5200,m+.5),O.gain.value=.16,T.connect(C),C.connect(O),O.connect(P),O.connect(Y),T.start(m),(l==="s"?g?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:g?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((G,K)=>an(G,.1-K*.012,.04+K*.09,4.2))}else if(d==="ring"){Ct==="w"?(an(1318.51,.075,0,3.6),an(2637.02,.03,.02,3),an(1760,.035,.09,3.2)):(an(1174.66,.075,0,3.6),an(2349.32,.04,.02,3),an(1760,.035,.09,3.2));let b=p.createBufferSource(),E=p.createBiquadFilter(),T=p.createGain();b.buffer=or(1.1,1.6),E.type="bandpass",E.Q.value=1.1,E.frequency.value=1500,T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.04,m+.12),T.gain.exponentialRampToValueAtTime(1e-4,m+1),b.connect(E),E.connect(T),T.connect(P),T.connect(Y),b.start(m)}else if(d==="enger")an(Ct==="w"?659.25:587.33,.03,.1,2);else if(d==="zuenden2"){let b=p.createOscillator(),E=p.createOscillator(),T=p.createGain();b.type="sine",E.type="sine",b.frequency.value=Ct==="v"?98:Ct==="w"?110:l==="z2"?73.42:65.41,E.frequency.value=b.frequency.value*2;let C=p.createGain();C.gain.value=.3,E.connect(C),C.connect(T),T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.4,m+.02),T.gain.exponentialRampToValueAtTime(1e-4,m+1.4),b.connect(T),T.connect(P),T.connect(Y),b.start(m),E.start(m),b.stop(m+1.5),E.stop(m+1.5);let O=p.createBufferSource(),G=p.createBiquadFilter(),K=p.createGain();O.buffer=or(.7,3),G.type="lowpass",G.frequency.value=1500,G.Q.value=.5,K.gain.value=.13,O.connect(G),G.connect(K),K.connect(P),K.connect(Y),O.start(m),(Ct==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((re,ae)=>an(re[0],re[1],.02+ae*.045,4.2))}else if(d==="muendung"&&!rt&&!Ot&&!ye&&!w){let b=Je[2+g%8];an(b,.05,0,3.4),an(b*1.5,.018,.06,2.6);let E=p.createOscillator(),T=p.createGain();E.type="sine",E.frequency.value=b/4,T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.07,m+.12),T.gain.exponentialRampToValueAtTime(1e-4,m+1.6),E.connect(T),T.connect(P),E.start(m),E.stop(m+1.7)}else if(d==="zuenden")an(1174.66,.11,0,3.6),an(2349.32,.035,.015,2.2),an(1760,.045,.11,3.2);else if(d==="welle")an(Je[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(d==="tipp")an(Je[4+g%9],.016,0,.8);else if(d==="funke")an(1174.66,.09,0,3),an(1760,.06,.12,3.4);else if(d==="feld")an(1174.66,.045,0,2.6),an(1760,.03,.12,2.8);else if(d==="bahn")an(Je[2+g%7],.04,0,2.2);else if(d==="idee")Dn=_(g,0,1);else if(d==="wunsch"){let b=bi[Math.min(bi.length-1,Math.floor(Dn*bi.length))];gn(b,.13),an(b*1.5,.04,.07,2.2)}},ducke(d){Oe=d,p&&ke&&P.gain.setTargetAtTime(mr(),p.currentTime,d?gs?.7:.25:.8)},pegel(){if(!oe)return 0;let d=new Float32Array(oe.fftSize);oe.getFloatTimeDomainData(d);let g=0;for(let m=0;m<d.length;m++)g+=d[m]*d[m];return Math.sqrt(g/d.length)},muendung(d,g){return w&&ke&&!pe&&p?C_(d,g,p.currentTime):null},s2(){return w?{wach:+Ms.toFixed(2),mod:bs,bau:+Ro.toFixed(2),spann:+r1.toFixed(2),zu:nt,teil:Re,nachWerk:oi,steh:+xu.toFixed(1),ruhTakte:ol,st:Oa,stAn:+jp.toFixed(2)}:null},zustand(){return p?p.state:"keiner"},rate(){return p?Math.round(p.sampleRate/1e3)+" kHz":"aus"},messer(){return oe},leiser(){return tt},stille(d){Math.abs(d-Ds)<.01||(Ds=d,p&&ke&&!Oe&&P.gain.setTargetAtTime(mr(),p.currentTime,.6))},stilleWert(){return Ds}}})(s);function ar(l){let M=l.length,w=[];for(let p=0;p<M;p++){let P=l[Math.max(0,p-1)],q=l[Math.min(M-1,p+1)],Y=(q[1]-P[1])/(q[0]-P[0]);if(p>0&&p<M-1){let oe=(l[p][1]-P[1])/(l[p][0]-P[0]),te=(q[1]-l[p][1])/(q[0]-l[p][0]);Y=oe*te<=0?0:Math.sign(oe)*Math.min(Math.abs(Y),3*Math.abs(oe),3*Math.abs(te))}w.push(Y)}return function(p){let P=0;for(;P<M-2&&p>l[P+1][0];)P++;let q=l[P],Y=l[P+1],oe=Y[0]-q[0],te=_((p-q[0])/oe,0,1),ge=te*te,fe=ge*te;return(2*fe-3*ge+1)*q[1]+(fe-2*ge+te)*oe*w[P]+(-2*fe+3*ge)*Y[1]+(fe-ge)*oe*w[P+1]}}let el=1.35,Ps=.25,go=[5,5],dp=null,Jc=null,qm=null,Xm=null,Zm=null,Ym=null,Km=null,$m=null,Jm=null,Hl=45,fx=112;function dx(){let l=dt.aspect,M=Math.tan(Hl*Math.PI/360),w=l<.8;go=rn.map(je=>Math.max(je.b/((w?.94:.7)*2*M*l),je.h/(.62*2*M)));let[p,P]=rn,q=go,Y=Nt,oe=ot,te=J,ge=w?1.25:1;Jc=ar([[0,cn],[te.auftakt,cn+.1],[te.ideen[0],R],[.106,R+(he-R)*.205],[.13,R+(he-R)*.494],[.152,R+(he-R)*.759],[te.ideen[1],he],[te.zuend,we],[te.schuss,we+$e],[te.loesungen,we+$e+.55],[te.linie,et(Ce-1)+.35],[.32,-2.3],[.347,-1.15],[te.eintritt,hi-.05],[te.bruch,0],[.378,3.4],[.392,5.2],[te.faecher,7.6],[te.lenken[0],qt],[te.lenken[1],An],[te.bahnen,An+2.2],[.62,p.oben_s-2.8],[te.werk1[0],p.oben_s],[te.werk1[1],p.unten_s+.4],[te.werk1[2],p.unten_s+1.3],[te.andere,p.unten_s+4.8],[.762,P.oben_s-3.85],[te.werk2[0],P.oben_s],[te.werk2[1],P.unten_s+.4],[te.werk2[2],P.unten_s+1.3],[.875,P.unten_s+5],[.915,oe-2.5],[te.schluss,oe],[.945,oe+1.5],[1,oe+3]]);let fe=w?.74:1,pe=[[0,.05,4.4],[te.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[te.ideen[1],.03,6.4],[.1815,-.02,5.95],[te.zuend,-.06,5],[te.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(je=>[je[0],Jc(je[0])-je[1]*2*je[2]*fe*M,je[2]*fe]),ke=je=>[je,Jc(je)-el];dp=ar(pe.map(je=>[je[0],je[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],ke(.408),ke(te.faecher),ke(te.lenken[0]),ke(te.lenken[1]),ke(te.bahnen),ke(.62),[.638,p.s-2.9],[te.werk1[1],p.s-.12],[te.werk1[2],p.s+.45],ke(te.andere),ke(.762),[.779,P.s-3],[te.werk2[1],P.s-.12],[te.werk2[2],P.s+.45],ke(.875),[.915,oe-3.2],[.935,oe-.1],[1,oe]]));let Oe=w?(6*_n+1.6)/(2*M*l):Math.max(_(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*l)),tt=6.2;fx=w?0:112,qm=ar(pe.map(je=>[je[1],je[2]]).concat([[-3.3,6.3*fe],[-1.6,(w?5.3:6)*ge],[-.4,(w?5.35:5.45)*ge],[1.5,5.6*ge],[4.2,Oe*.94],[6.5,Oe],[p.s-6.2,Oe],[p.s-1.6,q[0]],[p.s+.8,q[0]],[p.s+5.5,Oe],[P.s-6.5,Oe],[P.s-1.6,q[1]],[P.s+.8,q[1]]].concat(Sn?[[P.s+5.5,Oe],[Y-14,Oe]]:[]).concat([[Y-2,tt],[Y,tt]]))),Xm=ar([[cn-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[Y,0]]),Zm=ar([[cn-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[p.s-5.5,.5],[p.s-1.2,0],[p.s+.8,0],[p.s+4.5,.5],[P.s-5.5,.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,.5],[Y-6,.5],[Y-1,0],[Y,0]]),Ym=ar([[cn-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[p.s-5.5,1.5],[p.s-1.2,0],[p.s+.8,0],[p.s+4.5,1.5],[P.s-5.5,1.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,1.5],[Y-6,1.5],[Y-1,0],[Y,0]]),Hh=Yg(),Km=ar([[cn-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,ce],[Y,ce]]),$m=ar([[cn-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,ce],[Y,ce]]),Jm=ar([[cn-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[p.s-4,.42],[p.s-1.2,.24],[p.s+.8,.24],[p.s+5,.42],[P.s-4,.42],[P.s-1.2,.24],[P.s+.8,.24],[P.s+5,.42],[Y-3,.4],[Y-.5,.17],[Y,.17]]),Ps=.04*2*4.5*fe*M*l,st.uRadK.value=w?.85:1,Xc(w),Ax()}let Yr=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(l=>{let M=l.hasAttribute("data-lw-st3"),w=l.getAttribute(M?"data-lw-st3":"data-lw-st").split(","),p=P=>M?Ue+P*Ye:We(P);return{el:l,von:p(+w[0]),bis:p(+w[1]),vonP:+w[0],d3:M,ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(P=>({el:P,ab:p(+P.getAttribute("data-lw-ab"))})),bleibt:l.querySelector(".lw-bleibt")}}),Qm=Yr.find(l=>l.ort==="anfrage"),bh=Qm?Qm.vonP:.935;function jm(l){let M=Yr.length?Yr[0].ort:"";return Yr.forEach(w=>{w.ort&&l>=w.von-.004&&(M=w.ort)}),M}u&&Yr.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let eg=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Sh=e.querySelector(".lw-weg"),Vl=0;function tg(){return Vl||(Vl=Math.max(1,(Sh?Sh.offsetHeight:i.scrollHeight)-innerHeight)),Vl}window.addEventListener("resize",function(){Vl=0}),window.addEventListener("load",function(){Vl=0});let Qc=1,px=0;function mx(){if(Qc>Yr.length||px++%3)return;let l=Qc>1?Yr[Qc-1]:null,M=Yr[Qc]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",u&&(l.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),Qc++}let ng=-9,ig=-9,rg=0;function gx(l,M){let w=innerHeight;Math.abs(l-ng)<1e-6&&Math.abs(M-ig)<.004&&w===rg||(ng=l,ig=M,rg=w,Yr.forEach((p,P)=>{let q=p.dv||(p.dv=1/Mp(en(p.von))),Y=p.db||(p.db=1/Mp(en(p.bis))),oe=p.von<=0?1:f(p.von-.004*q,p.von+.012*q,l),te=p.bis>=zt-1e-6?1:1-f(p.bis-.012*Y,p.bis+.004*Y,l),ge=Math.min(oe,te);if(ge<=0&&p.sicht===0&&!(p.bleibt&&l>p.bis&&l<p.bis+.06))return;let fe=ge;if(p.bleibt){let ke=1-f(p.bis+.03*Y,p.bis+.044*Y,l),Oe=Math.min(oe,ke);fe=Math.max(ge,Oe);let tt=fe>.001?ge/fe:0;p.el.style.setProperty("--lw-rest",tt.toFixed(3)),p.el.style.setProperty("--lw-glanz",_((Oe-ge)*1.4,0,1).toFixed(3))}if(p.sicht=fe,p.el.style.opacity=fe.toFixed(3),u){let ke=fe>.001;ke!==p.daV&&(p.daV=ke,p.el.style.visibility=ke?"":"hidden")}let pe=P===0?-f(0,J.auftakt*1.12,l)*.12*w:(te-oe)*.07*w+((p.von+p.bis)/2-l)*60;p.el.style.transform="translate3d("+(p.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+pe.toFixed(1)+"px,0)",p.el.classList.toggle("lw-da",ge>.6),p.spaet.forEach(ke=>{ke.el.style.opacity=(f(ke.ab,ke.ab+.014/Mp(en(ke.ab)),l)*(p.bleibt&&fe>.001?ge/fe:1)).toFixed(3)})}),eg.forEach(p=>{let P=Pt(p.getAttribute("data-lw-sprung"));p.setAttribute("aria-current",Math.abs(l-P)<.06?"true":"false")}))}function Eh(l,M){window.scrollTo({top:pg(l)*tg(),behavior:M?"auto":"smooth"})}Yr.forEach((l,M)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||Eh(M===0?0:(l.von+l.bis)/2,!0)})}),eg.forEach(l=>{l.addEventListener("click",function(){Eh(Pt(l.getAttribute("data-lw-sprung")))})});let sg=document.querySelector("#menue [data-kontakt]");sg&&sg.addEventListener("click",function(l){l.preventDefault(),Eh(zt)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let M=jm(Math.max(0,Kr));M==="loesungen"&&!/\/[opqrs]\/?$/.test(l.getAttribute("href").split("#")[0])&&(M="linie"),l.href=l.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let jc=e.querySelector(".lw-weiter"),pp=jc?jc.querySelector("span"):null,ag=performance.now(),mp=!1,gp=0,ME=e.querySelector(".lw-start"),pa=null;function Da(){let l=hn.laeuft();i.classList.toggle("lw-ton-an",l),pa&&(pa.setAttribute("aria-pressed",l?"true":"false"),pa.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),pa.title=l?"Musik aus":"Musik an")}function wh(){i.classList.add("lw-gewaehlt"),gp=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(pa=document.createElement("button"),pa.type="button",pa.className="rund lw-ton",pa.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(pa,l.firstChild),pa.addEventListener("click",function(){hn.laeuft()||hn.aus()?hn.schalte():hn.start(),Da(),wh()}));let M=e.querySelector("[data-lw-los]"),w=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){hn.aus()?hn.schalte():hn.start(),Da(),wh(),hn.ereignis("funke"),st.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),w&&w.addEventListener("click",function(){hn.aus()||hn.schalte(),Da(),wh()});let p="";try{p=sessionStorage.getItem("lw-ton")||""}catch{}if(p&&i.classList.add("lw-gewaehlt"),p==="an"){hn.start();let Y=function(){hn.start(),Da(),window.removeEventListener("pointerdown",Y,!0),window.removeEventListener("keydown",Y,!0)};window.addEventListener("pointerdown",Y,!0),window.addEventListener("keydown",Y,!0)}let P=["pointerdown","pointerup","touchend","keydown","click"],q=function(){if(hn.aus())return;let Y=hn.laeuft();hn.start(),Da(),!Y&&hn.laeuft()&&wh(),hn.zustand()==="running"&&P.forEach(oe=>window.removeEventListener(oe,q,!0))};P.forEach(Y=>window.addEventListener(Y,q,!0)),Da()})();let vp=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),dr=e.querySelector(".lw-live"),xp=dr?dr.querySelector("iframe"):null,vx=dr?dr.querySelector("[data-lw-live-name]"):null,xx=dr?dr.querySelector("[data-lw-live-neu]"):null,Is=!1;function og(l){let M=rn[l],w=vp[l];if(!dr||Is)return;let p=w.getBoundingClientRect();dr.style.setProperty("--x",p.left+"px"),dr.style.setProperty("--y",p.top+"px"),dr.style.setProperty("--w",p.width+"px"),dr.style.setProperty("--h",p.height+"px"),vx.textContent=M.name,xx.href=M.url.split("?")[0],xp.title="Website "+M.name,xp.src=M.url,dr.hidden=!1,dr.offsetWidth,dr.classList.add("lw-auf"),i.classList.add("lw-fest"),Is=!0,hn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let P=dr.querySelector("[data-lw-live-zu]");P&&P.focus()}function Th(l){if(Is){if(Is=!1,dr.classList.remove("lw-auf"),i.classList.remove("lw-fest"),hn.ducke(!1),setTimeout(function(){Is||(dr.hidden=!0,xp.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}Gp.getDelta(),gp=performance.now()+7e3}}if(vp.forEach((l,M)=>{l.addEventListener("click",function(){hn.start(),Da(),og(M)})}),dr){let l=dr.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){Th(!1)})}window.addEventListener("popstate",function(){Th(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&Is&&Th(!1)});let vo=e.querySelector("form"),Gl=0,_x=0;function yx(){if(!vo)return;let l=w=>{let p=vo.querySelector('[name="'+w+'"]');return p&&p.value.trim()?1:0},M=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");M>Gl&&hn.ereignis("feld"),Gl=M,vo.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}vo&&(vo.addEventListener("input",function(){st.uPuls.value=Math.min(1,st.uPuls.value+.5),hn.ereignis("tipp",_x++),yx()}),vo.addEventListener("focusin",function(){st.uPuls.value=Math.max(st.uPuls.value,.6),hn.start(),Da()}));let _p=!1,xo=0,Kr=0,Ah=0,eu=0,ri=-1,tu=0,tr=0,_o=0,yo=0,ma=0,Ua=0,Mo=!1,Gs=null,lg=0,tl=0,bo=0,nu=0;window.addEventListener("wheel",function(l){!Is&&l.deltaX&&(bo=_(bo+l.deltaX*.0018,-1,1)),!Is&&ri>.985&&l.deltaY&&(ga=_(ga+l.deltaY*.0011,0,1))},{passive:!0});let ga=0,Rh=null;window.addEventListener("touchstart",function(l){Rh=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(Rh===null||!l.touches[0]||ri<.985)return;let M=l.touches[0].clientY;ga=_(ga+(Rh-M)*.0025,0,1),Rh=M},{passive:!0}),document.addEventListener("keydown",function(l){ri<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?ga=_(ga+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(ga=_(ga-.15,0,1)))}),document.addEventListener("keydown",function(l){Is||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?bo=_(bo-.55,-1,1):l.key==="ArrowRight"&&(bo=_(bo+.55,-1,1)))});let cg=1960,ug=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Mx=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],hg=l=>M=>{let w=0;for(;w<l.length-2&&M>l[w+1][0];)w++;let p=l[w],P=l[w+1];return p[1]+(P[1]-p[1])*f(p[0],P[0],M)},Ch=Et?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],yp=hg((l=>{if(!Ch)return l;let M=l.findIndex(w=>w[0]>=Ch[0][0]);return l.slice(0,M).concat(Ch,l.slice(M)).map(w=>a&&(w[0]===.736||w[0]===.766)?[w[0],.9]:w)})(u?Mx:ug)),ea={r:cg/1400},Fa=4e3,va=new Float64Array(Fa+1);{let l=1/Fa,M=P=>{let q=0,Y=P(0);for(let oe=1;oe<=Fa;oe++){let te=P(oe*l);q+=(Y+te)*l/2,Y=te}return q};ea.f=1+(ea.r-1)/M(hg(ug));let w=0,p=yp(0);for(let P=1;P<=Fa;P++){let q=yp(P*l);w+=(p+q)*l/2,p=q,va[P]=w}if(u||Ch||Ye){ea.r=1+(ea.f-1)*w;let P=(ea.r+Ye)*1400-cg;if(Sh&&P>.5){let q=document.createElement("div");q.style.height=P.toFixed(1)+"vh",Sh.appendChild(q),Vl=0}}for(let P=0;P<=Fa;P++)va[P]=P*l+(ea.f-1)*va[P]}function Mp(l){return 1+(ea.f-1)*yp(l)}function fg(l){let M=_(l,0,1)*Fa,w=Math.min(Fa-1,Math.floor(M));return va[w]+(va[w+1]-va[w])*(M-w)}function dg(l){l=_(l,0,ea.r);let M=0,w=Fa;for(;w-M>1;){let p=M+w>>1;va[p]<=l?M=p:w=p}return _((M+(l-va[M])/Math.max(1e-12,va[w]-va[M]))/Fa,0,1)}function pg(l){return l=_(l,0,zt),_((fg(en(l))+(l>Ue?Math.min(l-Ue,Ye):0))/(ea.r+Ye),0,1)}function bx(l){let M=_(l,0,1)*(ea.r+Ye),w=fg(Ue);return M<=w?dg(M):M<=w+Ye?Ue+(M-w):dg(M-Ye)+Ye}function mg(l){return pg(We(l))}function Ph(){xo=Gs!==null?Gs:bx(_((window.scrollY||i.scrollTop)/tg(),0,1)),eu=en(xo)}window.addEventListener("scroll",function(){Ph(),ag=performance.now(),(window.scrollY||0)>30&&(mp=!0,eu>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Na=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let M=l.clientX/innerWidth*2-1,w=l.clientY/innerHeight*2-1;if(lg+=Math.hypot(M-_o,w-yo),_o=M,yo=w,Mo=!0,_p=l.pointerType==="mouse",Na&&l.pointerType==="mouse"){Na.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",Na.classList.add("lw-an");let p=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Na.classList.toggle("lw-tauchen",!!(p&&p.hasAttribute("data-lw-tauch"))),Na.classList.toggle("lw-klick",!!(p&&!p.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Mo=!1,Na&&Na.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(Mo=!1)});let Ih=new ah,SE=S(),ta=S(),gg=new qs,Wl=S();function Sx(l,M,w){return Ih.setFromCamera({x:l,y:-M},dt),dt.getWorldDirection(ta),gg.setFromNormalAndCoplanarPoint(ta,Wl),Ih.ray.intersectPlane(gg,w)}window.addEventListener("pointerdown",function(l){if(Is)return;let M=l.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let w=Sx(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,S());w&&(st.uWelle1.value.set(w.x,w.y,w.z,st.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!hn.aus()&&(hn.start(),Da()),hn.ereignis("welle"))});let vg=e.querySelector(".lw-buehne"),ps={w:0,h:0,pr:0,sch:0};function bp(){let l=vg.clientWidth||innerWidth,M=vg.clientHeight||innerHeight,w=l/M,p=j.getPixelRatio(),P=M;u&&ps.w===l&&ps.pr===p&&ps.sch===Zt&&Math.abs(M-ps.h)<ps.h*.22&&(P=ps.h),(ps.w!==l||ps.h!==P||ps.pr!==p||ps.sch!==Zt)&&(ps.w=l,ps.h=P,ps.pr=p,ps.sch=Zt,j.setSize(l,P,!1),Hi.setPixelRatio(p),Hi.setSize(l,P),ze.setSize(Math.max(2,Math.round(l*p*Wt)),Math.max(2,Math.round(P*p*Wt)))),Mt.uniforms.uAufl.value.set(l*p,P*p),dt.aspect=w,Hl=w>=1.25?45:_(2*Math.atan(Math.tan(27*Math.PI/180)/w)*180/Math.PI,45,92),dt.fov=Hl,dt.updateProjectionMatrix();let q=P*p;st.uSeit.value=w,st.uTanH.value=Math.tan(Hl*Math.PI/360),st.uBildPx.value=q,st.leereGroesse.value=q*.012,st.staubGroesse.value=q*.014,st.ideenGroesse.value=q*.028,st.flussGroesse.value=q*.01,dx(),ri=-1,ql.forEach(Y=>{Y.breit=0}),typeof Jl<"u"&&Jl&&Jl.groesse&&Jl.groesse(w)}let xg=e.querySelector(".lw-schilder"),ql=[],iu=S();function ru(l,M){let w=document.createElement("span");w.className="lw-schild"+(M?" "+M:""),w.innerHTML=l,xg&&xg.appendChild(w);let p={el:w,ort:S(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(P,q,Y){let oe=_(P||0,0,1),te=1;if(p.k=1,oe>.004){iu.copy(p.ort).applyMatrix4(dt.matrixWorldInverse);let ge=-iu.z;if(ge<.3)oe=0;else{oe*=f(p.nah*.5,p.nah,ge)*(1-f(p.fern*.7,p.fern,ge)),te=p.fest?1:_(5.5/ge,p.kMin||.55,p.kMax||1.3),p.zug&&(te*=1-.3*p.zug),p.k=te,iu.applyMatrix4(dt.projectionMatrix),p.breit||(p.breit=Math.max(w.offsetWidth,p.platz?p.platz.offsetWidth:0)||1);let fe=p.breit*te/2;p.x=p.randX?p.randX>0?innerWidth-16-fe:16+fe:_((iu.x*.5+.5)*innerWidth+(q||0)+p.seite*(fe+p.luft),fe+10,innerWidth-fe-10),p.y=(-iu.y*.5+.5)*innerHeight+(Y||0)+p.hoch,oe*=f(u?112:64,u?150:104,p.y)}}if(oe<=.004){p.da&&(p.da=!1,w.style.opacity="0",w.style.visibility="hidden");return}p.da||(p.da=!0,w.style.visibility="visible"),w.style.opacity=oe.toFixed(3),w.style.transform="translate3d("+p.x.toFixed(1)+"px,"+p.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+te.toFixed(3)+")"}};return ql.push(p),p}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){ql.forEach(l=>{l.breit=0})});let Lh=e.querySelector(".lw-satzpunkt"),Xl=Yr.length?Yr[0].el:null,$i=S(),su=S(),EE=S(),Er=S(),nl=0,wE=0,TE=0,AE=0,Ex=-1,il=0,RE=0,_g=0,yg=0,Mg=0,So=S(),bg=S(),CE=S(),ms=S(),Sg=S(),Zl=new Wi,Eg=new Wi;function PE(l,M){if(nl<.3)return-1;let w=-1,p=u?38:26;for(let P=0;P<er;P++){let q=wt[P];if(q.sx<-900)continue;let Y=Math.hypot(q.sx-l,q.sy-M);Y<p&&(p=Y,w=P)}return w}let wx=null,IE=6,Dh=-9,Sp=.5,Ep=2.2,Uh=-1,wg=0,wp=!1,Tg=0,Ag=0,LE=null,Yl=-9,Tp=-99,Ap=0,Rg=.8,Tx=.02,Cg=.095,wr=0,na=0,rl=0,Fh=pi,sl=null,xa=-99,Rp=-99,Eo=null,Cp=0,Pg=new Wi,Ig=new Wi,Pp=S(),Lg=new Wi,au=0,Kl=0,Ip=-9,Dg=!1,ou=S(0,-we,0),lu=0,cu=0;function Ug(l,M){let w=f(cn+.05,cn+.7,l)*(1-f(R+.9,he-.45,l));return M.set(Math.sin((l-cn)*1.9)*Ps*w,-l,0)}function DE(l,M,w){Ih.setFromCamera({x:l/innerWidth*2-1,y:-(M/innerHeight*2-1)},dt);let p=Ih.ray;return Math.abs(p.direction.z)<1e-5?null:w.copy(p.direction).multiplyScalar(-p.origin.z/p.direction.z).add(p.origin)}function Ax(){wt.forEach(function(l){Ug(R+(he-R)*l.g,l.heim).add(l.ab)})}let uu=ru(ht.funke,u?"lw-marke lw-mittig":"lw-marke");u?uu.hoch=30:(uu.seite=1,uu.luft=20),uu.wo=function(){return uu.ort.copy($i),f(J.funke[0]+.001,J.funke[0]+.012,ri)*(1-f(J.funke[1]-.01,J.funke[1]+.001,ri))};function Nh(l,M){let w=ru(l,"lw-wunsch");return w.kMin=.98,u?(w.seite=M?1:-1,w.luft=-22,w.hoch=-19,w.kMax=1):(w.seite=M?1:-1,w.luft=13,w.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),w}let Fg=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',Rx=ht.fest.slice(),Bh=[];function Cx(){let l=Rx.shift();if(!l){let M=ht.versteckt.filter(w=>Bh.indexOf(w)<0);l=M[Math.floor(Math.random()*M.length)]||ht.versteckt[0]}return Bh.push(l),Bh.length>10&&Bh.shift(),l}let Px=[];for(let l=0;l<6;l++){let M=Nh("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let w=wt[M.pt];M.ort.copy(w.ort);let p=w.sx>=innerWidth/2;return p!==M.rechts&&(M.rechts=p,M.seite=p?1:-1,M.breit=0,u||(M.el.classList.toggle("lw-nach-rechts",p),M.el.classList.toggle("lw-nach-links",!p))),M.a},Px.push(M)}let pr=wt.map((l,M)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,M)),Lp=(function(){let l=ht.versteckt.slice();for(let M=l.length-1;M>0;M--){let w=Math.floor(z()*(M+1)),p=l[M];l[M]=l[w],l[w]=p}return ht.fest.concat(l).map(function(M){let w=Nh(Fg(M),!0);w.el.classList.add("lw-versteckt"),w.text=M,w.id=null,w.hoch0=w.hoch;let p=null;return w.wo=function(){let P=w.id;return!P||P.lbl<.004?(p=null,w.zug=0,0):(w.ort.copy(P.ort),p===null&&(p=P.sx>=rs||P.sx<-900,w.seite=u?0:p?1:-1,w.breit=0,u||(w.el.classList.toggle("lw-nach-rechts",p),w.el.classList.toggle("lw-nach-links",!p)),w.el.classList.remove("lw-plopp"),w.el.offsetWidth,w.el.classList.add("lw-plopp")),w.hoch=w.hoch0+(P.schieb||0),w.zug=P.zug||0,P.lbl*(P.dimm===void 0?1:P.dimm)*f(Ls-8,Ls-34,P.sy+w.hoch+12))},w})})(),zh=()=>Lp.find(l=>!l.id)||Lp.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||Lp.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,M)=>(l.id.seit||0)-(M.id.seit||0))[0];function Ix(l){if(l.schild)return!0;let M=zh();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=l,l.schild=M,l.spruch=M.text,!0):!1}wt.forEach(function(l){if(!l.text)return;let M=Nh(l.text,l.ab.x>0);if(!l.versteckt){M.wo=function(){return M.ort.copy(l.ort),l.sicht};return}M.el.classList.add("lw-versteckt");let w=null,p=!1;M.wo=function(){if(l.sicht<.004)return p=!1,0;p||(p=!0,M.el.innerHTML=Fg(Cx()),M.breit=0),M.ort.copy(l.ort);let P=l.sx>=innerWidth/2;return P!==w&&(w=P,M.seite=P?1:-1,M.breit=0,u||(M.el.classList.toggle("lw-nach-rechts",P),M.el.classList.toggle("lw-nach-links",!P))),l.sicht}});let rs=0,Ba=0,Dp=Yr.find(l=>l.ort==="ideen")||null,Ng=Dp?Dp.el.querySelector("h2"):null,Ls=600,Lx=["funke","linie","loesungen"].map(l=>Yr.find(M=>M.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function Dx(){let l=Ng?Ng.getBoundingClientRect().top-(Dp.sicht<.5?innerHeight*.075:0):innerHeight*.74;Lx.forEach(M=>{M.s.sicht>.03&&(l=Math.min(l,M.h2.getBoundingClientRect().top))}),Ls=l}function Up(l,M){let w=innerWidth,p=innerHeight;if(l.sx<-900)return!1;let P=l.schild||zh(),q=(P&&(P.breit||P.el.offsetWidth)||230)*_(5.5/Math.max(.5,st.uFokus.value-l.nah),.98,1.3);if(u)return(M?l.vz<.3||l.nah<.35||l.sy<172||l.sy>Ls-60:l.vz<.1||l.sy<120||l.sy>Ls-26)?!1:!(Math.abs(l.sy-19-Ba)<32&&Math.abs(_(l.sx,q/2+10,w-q/2-10)-rs)<q/2+22);if(M){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(p*.69,Ls-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>Ls-30||l.sx<8||l.sx>w-8)return!1;let Y=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=rs;if((Y?w-l.sx:l.sx)<13+q+(M?18:0))return!1;let oe=Y?l.sx:l.sx-13-q,te=Y?l.sx+13+q:l.sx;return!(Math.abs(l.sy-Ba)<34&&rs>oe-26&&rs<te+26)}function Ux(l){let M=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(u)return l.sy>=110&&l.sy<=Ls-26&&l.sx>20&&l.sx<M-20;if(l.sy<80||l.sy>Ls-30||l.sx<8||l.sx>M-8)return!1;let w=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?M-l.sx:l.sx)>=13+w*.9}let Bg=new Wi,Fp=S(),zg=S(),hu=S();function Fx(l){let M=il;if(M<.05)return 1.5;zg.set(ms.x/M,ms.y/M,0),Fp.copy(l.weit).applyQuaternion(Zl);let w=innerHeight/(2*Math.tan(dt.fov*Math.PI/360)),p=st.uFokus.value,P=Math.max(.01,Fp.length()),q=0;for(let Y=1;Y<=6;Y++){let oe=Y*.25;Bg.setFromAxisAngle(zg,M*oe),hu.copy(Fp).applyQuaternion(Bg);let te=w/Math.max(1,p-hu.z),ge=rs+hu.x*te,fe=Ba-hu.y*te;if(hu.z/P<.06||fe<96||fe>Ls-36||ge<40||ge>innerWidth-40)break;q=oe}return q}function Nx(l){let M=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>Ls-56)return!1;if(u)return!0;let w=l.schild||zh(),p=(w&&(w.breit||w.el.offsetWidth)||230)*1.06,P=l.sx>=rs;if((P?M-l.sx:l.sx)<13+p+10)return!1;let q=P?l.sx:l.sx-13-p,Y=P?l.sx+13+p:l.sx;return!(Math.abs(l.sy-Ba)<34&&rs>q-26&&rs<Y+26)}function Bx(l){let M=l.schild||zh(),w=(M&&M.breit||230)*1.1,p=l.sx>=rs,P=u?_(l.sx,w/2+10,innerWidth-w/2-10)-w/2:p?l.sx:l.sx-15-w,q=P+w+(u?0:15),Y=l.sy+(u?-19:0);for(let oe=0;oe<pr.length;oe++){let te=wt[pr[oe]];if(te===l||!(te.zeigen&&te.t===0||te.lbl>.02)||te.sx<-900)continue;if(Math.abs(te.sy-l.sy)<26&&Math.abs(te.sx-l.sx)<70)return!1;let ge=te.schild;if(!ge)continue;let fe=(ge.breit||230)*(ge.k||1)/2,pe=ge.da?ge.x:te.sx+(ge.seite||0)*(fe+13),ke=ge.da?ge.y:te.sy;if(Math.abs(ke-Y)<42&&P<pe+fe+16&&q>pe-fe-16)return!1}return!0}function kg(l){let M=l.schild;if(!M||l.sx<-900)return 0;let w=(M.breit||230)*(M.k||1)/2,p=(M.seite||0)*(w+(M.luft||13));for(let P=0;P<pr.length;P++){let q=wt[pr[P]];if(q===l||!(q.lbl>.03)||!q.schild||!q.schild.da)continue;let Y=q.schild,oe=Y.breit*(Y.k||1)/2;for(let te=1;te<=5;te++){let ge=te/6,fe=l.sx+(rs-l.sx)*ge+p,pe=l.sy+(Ba-l.sy)*ge+(M.hoch||0);if(Math.abs(fe-Y.x)<w+oe+10&&Math.abs(pe-Y.y)<30)return 0}}return 1}Vs.forEach(function(l,M){let w=Nh(l.text,l.seite>0),p=et(M),P=M===0,q=M===Ce-1;w.el.classList.add("lw-antwort","lw-zufluss"),l.schild=w,u?(w.randX=l.seite,w.hoch=-34,w.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(w.luft=6,w.hoch=2),w.wo=function(){let Y=st.uFront.value,oe=Y-p;return!(ri>J.zuend)||oe<-gt-$t||oe>1.6?0:(w.ort.copy(l.p[0]),u?(P?f(-gt+.05,-gt+.3,oe):f(-$t-.02,-$t+.08,oe))*(1-(q?f(.25,.5,oe):f(-.08,.02,oe))):f(-gt,-gt+.28,oe)*(1-f(.9,1.3,oe)))}});let zx=1.9,Og=.14,kx=.96,Ox=2.2,Hg=.995,Np=l=>Hg-Cg-l*Tx,Vg=-9,Gg=0;function Hx(l,M,w){let p=Math.tan(dt.fov*Math.PI/360),P=_(w,cn,hi);Ug(P,su),dt.getWorldDirection(ta);let q=2*Math.max(.5,Er.copy(su).sub(dt.position).dot(ta))*p/innerHeight,Y=1-f(R+.9,he-.45,P);su.x+=ma*20*q*Y*tl,su.y-=Ua*12*q*Y*tl,$i.copy(su),Ji.copy($i).project(dt),rs=(Ji.x*.5+.5)*innerWidth,Ba=(-Ji.y*.5+.5)*innerHeight;let oe=La.material.uniforms,te=1,ge=0,fe=2.4,pe=M*.045/J.auftakt,ke=Math.exp(-Math.pow((pe-.036)/.0055,2));Ag<.034&&pe>=.034&&pe<.05&&tr>0&&(hn.ereignis("zuenden"),Dh=Jt,Sp=Jt*7.31%1),Ag=pe,pe<.05?(te=f(.031,.037,pe),ge=0,fe=2.4,Lh&&(Lh.style.opacity=(1-f(.016,.025,pe)).toFixed(3)),Xl&&(Xl.style.setProperty("--lw-weg",f(.004,.026,pe).toFixed(3)),Xl.style.setProperty("--lw-fort",f(.002,.012,pe).toFixed(3))),wp=!1):wp||(wp=!0,Lh&&(Lh.style.opacity="0"),Xl&&(Xl.style.setProperty("--lw-weg","1"),Xl.style.setProperty("--lw-fort","1")));let Oe=(w-R)/(he-R),tt=Te(M),je=tt>0&&M<Ee;Ap=Oe;let de=!je&&M>=Ee?er:0,ct=0,yn=0,Lt=0,rt=!1;{let gn=_((M-J.ring[0])/(J.ring[1]-J.ring[0]),0,1);rl=1-(1-gn)*(1-gn)*(1-gn)}{let gn=_((M-J.eng[0])/(J.zuend-J.eng[0]),0,1);wr=gn*gn*(.55+.45*gn)}if(na=f(J.zuend-.003,J.zuend+.0015,M),Fh=(Zi+(pi-Zi)*Math.pow(1-wr,1.25))*(.1+.9*rl),je){let gn=st.uZug.value*.18/(he-R),vn=f(.03,.4,Math.abs(st.uZug.value)),Hn=f(.3,1,tt)*(1-f(Ee-.0035,Ee-4e-4,M));nl=f($o[0],$o[1],Oe)*(1-f($o[2],$o[3],Oe));{let si=Mo?_o-_g:0,Ne=Mo?yo-yg:0;_g=_o,yg=yo;let N=Math.abs(si)<.4&&Math.abs(Ne)<.4?1:0,Re=1-Math.exp(-l*5),nt=Math.max(l,.008),Qn=1-Math.exp(-l*9);lu+=(_o-lu)*Qn,cu+=(yo-cu)*Qn;let bn=Math.max(Math.abs(lu),Math.abs(cu)),gi=Math.hypot(lu,cu)||1,Kt=zx*Math.pow(_((bn-Og)/(kx-Og),0,1),Ox)*tl*(_p?1:0),Li=(-(si/nt)*1.35*N-lu/gi*Kt-nu*1+(u?.3:.03))*Hn,lr=(-(Ne/nt)*1.35*N-cu/gi*Kt-_(tr*22,-.5,.5)*Hn*(1-f(.45,.62,Oe)))*Hn;ms.x+=(lr-ms.x)*Re,ms.y+=(Li-ms.y)*Re;{let $n=Math.hypot(ms.x,ms.y);$n>3.4&&ms.multiplyScalar(3.4/$n)}let nr=Math.hypot(ms.x,ms.y);nr>1e-5&&(Sg.set(ms.x/nr,ms.y/nr,0),Eg.setFromAxisAngle(Sg,nr*l),Zl.premultiply(Eg).normalize(),Mg+=nr*l),il=nr}dt.getWorldDirection(ta),bg.copy(dt.position).sub($i).normalize(),Pp.set(0,-w,0),Pg.copy(Lg).invert().premultiply(wo),Lg.copy(wo);let Qt=Ia;for(let si=0;si<er;si++){let Ne=wt[si],N=_((Oe-(Ne.g-Ne.reise))/Ne.reise,0,1);N>0&&!Ne.los&&(Ne.flugMit=!!(Ne.zeigen&&Ne.schild));let Re=N>0&&Ne.flugMit,nt=Re?N*(.55+.45*N):N*N*(.3+.7*N);if(Ne.eFlug=nt,N>0&&N<1){(Ne.eAlt===null||Ne.eAlt===void 0)&&(Ne.eAlt=nt,Ne.ev=0,Ne.bew=0);let $n=(nt-Ne.eAlt)/Math.max(l,.001),Pi=Math.sign(Ne.ev)*f(.05,.25,Math.abs(Ne.ev));Ne.eAlt=nt,Ne.ev+=($n-Ne.ev)*(1-Math.exp(-l*6)),Ne.bew+=(Pi-Ne.bew)*(1-Math.exp(-l*(Pi*Ne.bew>=0&&Math.abs(Pi)>Math.abs(Ne.bew)?7:4.5)))}else Ne.eAlt=null,Ne.ev=0,Ne.bew=0;let Qn=f(Ne.geb,Ne.geb+.26,tt);Ne.eb=Qn;let bn=.8+.2*Math.sin(Jt*(.45+Ne.k%.9)+Ne.k)+.55*Math.pow(Math.max(0,Math.sin(Jt*(.11+Ne.k*7.7%.09)+Ne.k*3.1)),60),gi=Qn*(1-f(.88,1,N)),Kt=.024*(1-nt);if(So.copy(Ne.heim),!Ne.text||Ne.versteckt){Ji.copy($i).addScaledVector(Ne.weit,1+.6*(1-Qn)*(1-Qn)),So.lerp(Ji,nl);let $n=Ne.weit.dot(bg),Pi=$n/Math.max(.01,Ne.weit.length());Ne.dvz=(Ne.dvz||0)+((Pi-(Ne.vz||0))/Math.max(l,.001)-(Ne.dvz||0))*(1-Math.exp(-l*4)),Ne.vz=Pi,Ne.nah=$n}if(N>0){if(Ne.los||(Ne.los=S().copy(So),Ne.tVor=N,Ne.tBew=Jt,N<.7&&(Ne.flugMit||Ne.hell>1.2)&&(Ne.schweif=Dl())),N>Ne.tVor+1e-6&&(Ne.tBew=Jt),Re){let $n=f(0,.4,N)*_((N-Ne.tVor)/Math.max(l,.001)/.25,0,1);$n>.001&&(Ig.identity().slerp(Pg,$n),Ne.los.sub(Pp).applyQuaternion(Ig).add(Pp))}Ne.tVor=N,So.copy(Ne.los)}else Ne.los=null,Ne.flugMit=!1;if((N<=0||N>=1)&&Ne.schweif>=0){let $n=Ne.schweif*(qr+1)*2;for(let Pi=0;Pi<(qr+1)*2;Pi++)Qt.aa[$n+Pi]=0;yh(Ne)}Ne.t=N;let Li=Math.exp(-Math.max(0,Jt-Ne.klick)*1.6),lr=_(N-gn/Ne.reise,0,1);Ne.ort.set(So.x+Math.sin(Jt*.33+Ne.k)*Kt,So.y+Math.sin(Jt*.29+Ne.k*1.7)*Kt,So.z).lerp($i,nt);{let $n=Re?lr*(.55+.45*lr):lr*lr*(.3+.7*lr);Er.copy(So).lerp($i,$n)}if(Ne.schweif>=0&&Ne.los){let $n=Math.abs(Ne.bew||0),Pi=(Ne.bew||0)<0,xn=(Re?.24:.17)*f(0,.7,$n),Me=gi*f(0,.09,N)*(1-f(.8,.97,N))*(Re?.62:.2*Math.min(1.5,Ne.hell))*f(0,.45,$n),Le=(Re?7.5:4.2)*(u?.8:1);za.copy($i).sub(Ne.los).normalize();for(let De=0;De<=qr;De++){let Nn=(Ne.schweif*(qr+1)+De)*2,vi=De*xn/qr,Ar=Pi?Math.min(1,nt+vi):Math.max(0,nt-vi);Ji.copy(Ne.los).lerp($i,Ar),Qt.pos.set([Ji.x,Ji.y,Ji.z,Ji.x,Ji.y,Ji.z],Nn*3),Qt.tan.set([za.x,za.y,za.z,za.x,za.y,za.z],Nn*3),Qt.aa[Nn]=Qt.aa[Nn+1]=(Pi?nt+vi<1:nt>vi)?Me:0,Qt.bb[Nn]=Qt.bb[Nn+1]=Le*(1-.82*De/qr)}rt=!0}gi>.05?(Ji.copy(Ne.ort).project(dt),Ne.sx=(Ji.x*.5+.5)*innerWidth,Ne.sy=(-Ji.y*.5+.5)*innerHeight):Ne.sx=-999,Ne.hov=Ne.lbl,Zc.set([Ne.ort.x,Ne.ort.y,Ne.ort.z,Er.x,Er.y,Er.z],si*6);let nr=Ne.schweif>=0&&N>0?f(0,.12,N)*f(0,.5,Math.abs(Ne.bew||0)):0;ho[si*2]=gi*Ne.hell*(bn+1.3*nt)*(1+1.4*Ne.hov+2.2*Li+(Re?.9:.5)*nr),ho[si*2+1]=gi*Ne.hell*(N>0&&N<1?1:0)*vn*(Ne.schweif>=0?.35:1),Jo[si*2]=Ne.gr*(1+.6*Ne.hov+.9*Li+(Re?.35:.15)*nr),Ul[si*2]=Ul[si*2+1]=Math.min(1,Ne.hov*1.6+(Re?1:0)),Ne.sicht=Ne.versteckt?Ne.hov*gi:f(Ne.auf,Ne.auf+.07,Oe)*(1-f(.55,.92,N)),de+=f(0,.028,Oe-Ne.g);{let $n=(Oe-Ne.g)/.06;$n>0&&$n<1&&(ct+=Math.sin($n*Math.PI)*(1-$n))}Oe>=Ne.g&&yn++,N>=.94&&Lt++}ct=Math.min(ct,1.1),Kl+=(ct-Kl)*(1-Math.exp(-l*5)),ct=Kl;{let si=u?2:6,Ne=1-Math.exp(-l*7),N=Oe>Rg,Re=innerWidth,nt=il<.5,Qn=nt?1.5:.7;Dx(),Oe<Rg-.02&&wt.forEach(xn=>{xn.fin=!1}),pr.forEach(xn=>{let Me=wt[xn];Me.t>=.985?Me.zeigen&&(Me.zeigen=!1,Me.sperre=Jt+2):Me.t>0&&Me.t<.9&&tr<0&&Me.flugMit&&!Me.zeigen&&Me.schild&&Me.schild.id===Me?(Me.zeigen=!0,Me.seit=Jt,Me.dimm=1):Me.zeigen&&Me.t===0&&!(N&&Me.fin?Me.sx>0&&Me.sx<Re&&Me.sy>60&&Me.sy<Ls-24&&Me.vz>-.3:Jt-Me.seit<Qn?Ux(Me):Up(Me,!1))&&(Me.zeigen=!1,Me.fin=!1,Me.sperre=Jt+1.2)}),Oe<Yl-.02&&(Yl=-9);let bn=-1,gi=9;for(let xn=0;xn<er;xn++){let Me=wt[xn],Le=Me.g-Me.reise;Me.t===0&&Le>Oe&&Le<gi&&(gi=Le,bn=xn)}let Kt=(xn,Me)=>kg(wt[Me])-kg(wt[xn])||wt[xn].seit-wt[Me].seit,Li=xn=>!pr.some(Me=>wt[Me].fin&&wt[Me].finPlatz===xn&&(wt[Me].zeigen||wt[Me].t>0&&wt[Me].t<1));if(N){let xn=pr.filter(Me=>{let Le=wt[Me];return Le.zeigen&&Le.t===0&&!Le.fin}).sort(Kt);for(let Me=xn.length-1;Me>=0;Me--){let Le=wt[xn[Me]],De=0;for(;De<si&&!(Li(De)&&Np(De)>=Oe+.003);)De++;let Nn=De<si?Np(De):Oe+.003,vi=Math.min(Cg,Hg-Nn);if(vi<.03){Le.zeigen=!1;continue}Le.g=Nn+vi,Le.reise=vi,Le.fin=!0,Le.finPlatz=De<si?De:-1}}else if(bn>=0&&!wt[bn].zeigen&&gi-Oe<.03&&tr>0&&gi-Yl>.055){let xn=pr.filter(Le=>wt[Le].t>0&&wt[Le].t<.985&&wt[Le].flugMit&&wt[Le].schild).map(Le=>wt[Le].schild.seite),Me=pr.filter(Le=>{let De=wt[Le];return De.zeigen&&De.t===0&&De.lbl>.5&&Jt-De.seit>.9&&(u?!xn.length:xn.indexOf(De.schild.seite)<0)}).sort(Kt)[0];if(Me!==void 0){let Le=wt[bn],De=wt[Me];[Le.g,De.g]=[De.g,Le.g],[Le.reise,De.reise]=[De.reise,Le.reise],De.reise=.17,De.g=gi+.17,Yl=gi}}let lr=pr.filter(xn=>{let Me=wt[xn];return Me.zeigen&&Me.t===0||Me.lbl>.02&&(!u||Me.t===0)}).length,nr=nt?tt<.95?.4:.22:.14,$n=!N;if(N)for(let xn=0;xn<si;xn++)Li(xn)&&Np(xn)>=Oe+.03&&($n=!0);let Pi=N&&!$n&&lr<2;if(Pi&&($n=!0),lr<si&&$n&&tt>.2&&Jt-Ip>nr){let xn=pr.filter(Me=>{let Le=wt[Me];return!Le.zeigen&&Le.t===0&&Le.eb>.55&&!(Le.sperre>Jt)&&(N&&!Pi||Le.g-Le.reise-Oe>(Pi?.015:.035))&&(nt?Up(Le,!0):Nx(Le)&&(Le.dauer=Fx(Le))>=(lr<2?.5:.75))}).sort((Me,Le)=>nt?wt[Le].nah-wt[Me].nah:wt[Le].dauer-wt[Me].dauer||wt[Le].nah-wt[Me].nah);for(let Me=0;Me<xn.length&&lr<si&&Jt-Ip>nr;Me++){let Le=wt[xn[Me]];if(Bx(Le)&&Ix(Le)&&(Le.zeigen=!0,Le.seit=Jt,Le.schieb=0,Le.dimm=1,Le.fin=Pi,Le.finPlatz=-1,Le.vzMin=nt?.1:-.02,lr++,Ip=Jt,il>.2&&Jt-Vg>.28&&(Vg=Jt,hn.ereignis("tipp",xn[Me])),!N)){let De=null;for(let Nn=0;Nn<er;Nn++){let vi=wt[Nn];!vi.zeigen&&vi.t===0&&(!De||vi.g-vi.reise>De.g-De.reise)&&(De=vi)}De&&De.g-De.reise>Le.g-Le.reise&&([Le.g,De.g]=[De.g,Le.g],[Le.reise,De.reise]=[De.reise,Le.reise])}}}wt.forEach(xn=>{xn.vorn=0}),pr.forEach(xn=>{let Me=wt[xn];Me.dimmZ=1,Me.schiebZ=0});{let xn=pr.filter(Me=>wt[Me].lbl>.03&&wt[Me].schild&&wt[Me].schild.da);xn.forEach(Me=>{let Le=wt[Me],De=Le.schild,Nn=De.breit*(De.k||1)/2+14,vi=11*(De.k||1)+14;Math.abs(rs-De.x)<Nn&&Math.abs(Ba-De.y)<vi&&(Le.dimmZ=0,Le.t>0&&(Le.wegF=!0))});for(let Me=0;Me<xn.length;Me++)for(let Le=Me+1;Le<xn.length;Le++){let De=wt[xn[Me]],Nn=wt[xn[Le]],vi=De.schild,Ar=Nn.schild,En=vi.y-(De.schieb||0),Ut=Ar.y-(Nn.schieb||0),nn=De.t>0&&Jt-(De.tBew||-9)<.4,Ve=Nn.t>0&&Jt-(Nn.tBew||-9)<.4,Ke=nn||Ve;if(Math.abs(vi.x-Ar.x)>(vi.breit*(vi.k||1)+Ar.breit*(Ar.k||1))/2+(Ke?34:12)||Math.abs(En-Ut)>=(Ke?62:44))continue;if(Ke){(nn&&Ve?De.t>Nn.t?De:Nn:nn?Nn:De).dimmZ=0;continue}let Be=(44-Math.abs(En-Ut))/2,at=En<=Ut?De:Nn,Tt=at===De?Nn:De;if(at.schiebZ-=Be,Tt.schiebZ+=Be,Math.abs(vi.y-Ar.y)<(nt?21:34)&&Math.abs(vi.x-Ar.x)<(vi.breit*(vi.k||1)+Ar.breit*(Ar.k||1))/2+(nt?-4:10)){let ut=De.seit>Nn.seit?De:Nn;ut.dimmZ=0,nt||(ut.dimm=Math.min(ut.dimm===void 0?1:ut.dimm,.5))}}pr.forEach(Me=>{let Le=wt[Me];Le.t>0&&Le.wegF?Le.dimmZ=0:Le.t===0&&(Le.wegF=!1)})}au=0,pr.forEach(xn=>{let Me=wt[xn];Me.dimm=(Me.dimm===void 0?1:Me.dimm)+(Me.dimmZ-(Me.dimm===void 0?1:Me.dimm))*(1-Math.exp(-l*(Me.dimmZ<Me.dimm?15:9))),Me.schieb=(Me.schieb||0)+(Me.schiebZ-(Me.schieb||0))*(1-Math.exp(-l*5));let Le=Me.zeigen?(Me.t>0?1:Me.fin?f(-.35,-.05,Me.vz):f(Me.vzMin===void 0?.1:Me.vzMin,(Me.vzMin===void 0?.1:Me.vzMin)+.2,Me.vz))*f(.3,.7,nl):0;if(Me.lbl+=(Le-Me.lbl)*Ne,Me.t>0){let De=Me.sx>-900?Math.hypot(Me.sx-rs,Me.sy-Ba):0;(Me.d0===null||Me.d0===void 0)&&(Me.d0=Math.max(De,40));let Nn=Math.min(f(.08,.26,De/Me.d0),f(22,58,De))*(1-f(.9,.975,Me.t));Nn*=1-f(.15,.5,Er.copy(Me.ort).distanceTo(dt.position)-$i.distanceTo(dt.position)),Me.lbl=Math.min(Me.lbl,Nn),Me.zug=1-Nn}else Me.d0=null,Me.zug=0;Me.vorn=Me.lbl,Me.zeigen&&Me.t>0&&(Me.mit=!0),Me.mit&&Me.t<.985&&(au=Math.max(au,f(.8,.985,Me.t))),Me.mit&&Me.t>=.95?(Me.mit=!1,tr>0&&!Me.wTon&&(Me.wTon=!0,Tp=Jt,hn.ereignis("wunsch",xn))):Me.t===0&&(Me.mit=!1,Me.wTon=!1)})}Xr.attributes.position.needsUpdate=!0,Xr.attributes.aA.needsUpdate=!0,Xr.attributes.aG.needsUpdate=!0,Xr.attributes.aS.needsUpdate=!0,Fl.striche.material.uniforms.uStrich.value=vn,(rt||Qt.m.visible)&&["position","aTan","aA","aB"].forEach(si=>{Qt.g.attributes[si].needsUpdate=!0}),Qt.m.visible=rt,Lt>Uh&&Uh>=0&&tr>0&&Jt-wg>.075&&(wg=Jt,hn.ereignis("idee",Lt/er)),Uh=Lt}else Uh=Oe<=-.02?0:er,nl=0,Ex=-1,Yl=-9,au=0,il=0,ms.set(0,0,0),Kl*=Math.exp(-l*1.6),M<Ee&&(Kl=0),ct=Kl,Ia.m.visible&&(Ia.m.visible=!1,Ia.aa.fill(0),wt.forEach(yh)),pr.forEach(gn=>{let vn=wt[gn];vn.zeigen=!1,vn.lbl=0,vn.mit=!1,vn.zug=0});Fl.punkte.visible=Fl.striche.visible=je;{let gn=je&&nl>.5&&!u;gn!==Dg&&(Dg=gn,i.classList.toggle("lw-o-wolke",gn))}sl!==null&&sl<J.ring[0]&&M>=J.ring[0]&&M<J.eng[0]&&tr>0&&(Rp=Jt,hn.ereignis("ring")),sl!==null&&sl<J.eng[0]+.003&&M>=J.eng[0]+.003&&tr>0&&hn.ereignis("enger"),sl!==null&&sl<J.zuend&&M>=J.zuend&&tr>0&&(xa=Jt,st.uWelle0.value.set(ou.x,ou.y,ou.z,Jt),hn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),sl=M;let pt=Jt-xa,Ot=xa>0&&pt>=0&&pt<4,bt=Ot?(1-Math.exp(-pt*30))*Math.exp(-pt*3):0,ye=Jt-Rp,Mn=Rp>0&&ye>=0&&ye<3&&M<J.zuend?(1-Math.exp(-ye*20))*Math.exp(-ye*2.4):0,Ct=Ui.material.uniforms;Ui.visible=rl>.002&&na<1&&M<J.zuend+.004,Ui.visible&&(Ui.position.copy($i),Ct.uR.value=Fh,Ct.uB.value=(u?.019:.0165)*(1-.4*wr)+.005,Ct.uA.value=f(0,.22,rl)*(.8+2*wr*wr+.55*Mn)*(1-na),Ct.uEng.value=wr,Ct.uInnen.value=.1*rl+1.25*Math.pow(wr,1.5));let Gn=Yi.material.uniforms;if(Yi.visible=Ot||wr>.02&&na<1,Yi.visible){let gn=Ot?ou:$i,vn=2*Math.max(.5,Er.copy(gn).sub(dt.position).dot(ta))*p/innerHeight;Yi.position.copy(gn),Gn.uPx.value=u?620:900,Yi.scale.setScalar(Gn.uPx.value*vn),Gn.uA.value=Ot?pt:-1,Gn.uEng.value=wr*wr*(1-na)}if(ds.visible=Ot&&pt<1,ds.visible){let gn=ds.material.uniforms;ds.position.copy(ou),gn.uR.value=.1+(u?2.4:3.2)*(1-Math.exp(-pt*4.5)),gn.uB.value=.012+.03*pt,gn.uA.value=Math.exp(-pt*5.5)*.55*(1-Math.exp(-pt*40))}let Je=Xi.material.uniforms,Ln=M>J.zuend,Cn=0,bi=-1,Pn=0,Dn=0;if(a&&(Cp+=((Eo===null?0:(w-Eo)/Math.max(l,.004))-Cp)*(1-Math.exp(-l*9))),Vs.forEach(function(gn,vn){let Hn=et(vn),Qt=Ln?_((w-(Hn-gt))/gt,0,1):0;gn.z.set(Qt*Qt*(3-2*Qt)*.55+Qt*.45,f(Hn+.05,Hn+1.05,w),f(Hn-gt+.3,Hn-.2,w)*(1-f(Hn+.9,Hn+2.7,w)),Ln?f(Hn-gt,Hn-gt+.32,w):0);let si=a?Hn-(gn.vor||0):Hn,Ne=Ln?f(si,si+.32,w):0;if(Cn+=Ne,a){if(w<si-.3||!Ln)gn.tonDa=!1,gn.blitzZeit=-99,gn.tAn=-99;else if(!gn.tonDa)if(Eo!==null&&Eo<si&&tr>0){let gi=Math.min(Cp,(w-Eo)/Math.max(l,.004)*1.5),Kt=w>=si?0:gi>1e-4?(si-w)/gi:9;if(Kt<.11){let Li=hn.muendung?hn.muendung(vn,Kt):null;(Li!==null||Kt===0)&&(gn.tonDa=!0,gn.blitzZeit=Jt+(Li||0),gn.tAn=-99)}}else w>=si&&(gn.tonDa=!0)}else Eo!==null&&Eo<Hn&&w>=Hn&&tr>0&&Ln?(gn.blitzZeit=Jt,gn.tAn=-99,hn.ereignis("muendung",vn)):w<Hn-.05&&(gn.blitzZeit=-99,gn.tAn=-99);let N=Jt-gn.blitzZeit,Re=gn.blitzZeit>0&&N>=0&&N<4,nt=Re?Math.exp(-N*2.1)*(1-Math.exp(-N*16)):0,Qn=a&&gn.pT?-gn.pT.y:Hn-Ht,bn=Re?Qn+N*2.6:99;if(gn.blitz=Ln?.45*Math.exp(-Math.pow((w-si)/.38,2))+.9*nt:0,Re&&bn>=w-.05&&gn.tAn<0&&(gn.tAn=Jt),Je.uKom.value[vn].set(Qn,Ne,bn,Re?Math.exp(-N*.9)*(1-Math.exp(-N*25))*(1-f(w-.1,w+.3,bn))*1.1:0),gn.tAn>0){let gi=Jt-gn.tAn;gi<2.5&&(Dn=Math.max(Dn,(1-Math.exp(-gi*14))*Math.exp(-gi*2.4)))}gn.blitz>Pn&&(Pn=gn.blitz,bi=vn)}),Eo=w,uo.visible=Ln&&w>et(0)-gt-.05&&w<et(Ce-1)+2.8,Yo.visible=Pn>.01,Yo.visible){let gn=Vs[bi],vn=a&&gn.pT?gn.pT:gn.p[3],Hn=Yo.material.uniforms,Qt=2*Math.max(.5,Er.copy(vn).sub(dt.position).dot(ta))*p/innerHeight;Hn.uStark.value=Math.min(.9,.75*Pn),Hn.uUnruhe.value=.15,Hn.uGlimm.value=0,Hn.uSplit.value.set(9,0),Hn.uBunt.value=0,Hn.uWeich.value=1,Kc(Yo,vn,1.4+1.4*Pn,(15+26*Pn)*(u?.7:1),Qt)}let Ai=2*Math.max(.5,Math.hypot(dt.position.x,dt.position.z))*p/innerHeight;Xi.visible=M>=J.zuend-.001&&w>we+.005&&w<30,Xi.visible&&(Je.uKern.value=(u?1.3:1.55)*Ai,Je.uEnde.value=w,Je.uAn.value=1,Je.uZuend.value=Ot?Math.exp(-pt*5)*.6:0,Je.uBreit.value=Math.min(1.8,((Je.uKern.value*(1+Ce*Je.uSchritt.value)*2.7+2*Ai)*2+4*Ai)*2.8*3.4));let Qi=de/er,as=f(we,Dt,w),os=1-f(.5,.9,Qi),Ri=Math.abs(tr);Ep-=l,(Ep<=0||Ri>.02&&Tg<=.02&&Jt-Dh>.7)&&os>0&&te>.9&&(Dh=Jt,Sp=Jt*7.31%1,Ep=3+Jt*3.7%1*1.4),Tg=Ri;let gs=Jt-Dh;oe.uSplit.value.set(os>0?gs:9,Sp);let Tr=Jt-Tp,dn=Math.max(au,Tr>=0&&Tr<3.5?Math.exp(-Tr*2.3):0)*1.45;oe.uGlimm.value=(Math.exp(-gs*5)*.55+Math.min(.6,Ri*7))*(.35+.65*os)+ct*.7+st.uPuls.value*.5+ke*1.4+dn*1.05+Mn*.9+wr*wr*(1-na)*.8+bt*1.2+Dn*.9,oe.uGlimm.value+=.7*f(.92,1,Qi)*(1-na),oe.uUnruhe.value=(1-.62*Qi)*(1-.5*as)+wr*(1-na)*.5,oe.uFlach.value=ge,oe.uStark.value=te*(1-f(-.2,4,w)*.85);let vs=f(J.zuend-.0015,J.zuend+.0025,M),Ds=1-.5*Math.pow(wr,1.4),mr=f(.92,1,Qi)*(1-vs),ia=(pe<.05?fe:2.4+4.6*Qi+.6*as+ct*.9)*(1+.9*ke+.36*dn+.3*Mn+.25*Dn),or=(13+37*Qi+14*as)*(1+ct*.12+1.5*ke+.42*dn+.3*Mn+.18*Dn)*(u?.65:1)*Ds*(1+.3*mr),ya=(2.2+.22*Cn)*(1+.35*Dn)*(u?.85:1),an=(13+1.6*Cn)*(1+.45*Dn+.35*bt)*(u?.75:1);Kc(La,$i,ia+(ya-ia)*vs,or+(an-or)*vs,q),La.visible=oe.uStark.value>.002,oe.uWarm.value=f(0,.3,Qi)*(1-vs)*(1-.6*wr),st.uFunkeL.value.set($i.x,$i.y,$i.z,oe.uStark.value*(.6+.9*Qi+.5*Mn+.5*wr*(1-na)+1.6*bt+.6*Dn)),st.uRingL.value.set($i.x,$i.y,$i.z,Fh),st.uRingHell.value=Ui.visible?f(0,.5,rl)*(.35+2*wr)*(1-na):0,st.uStrahlL.value.set(we,w,Xi.visible?(.42+.085*Cn)*(1+1.5*bt):0,Je.uKern.value*(1+Je.uSchritt.value*Cn)*2.7+2*Ai),Gg=Cn}rn.forEach(function(l){let M=l.b/2+.04,w=l.h/2+.04,p=[],P=[];[[0,w,M,w,0,.25],[M,w,M,-w,.25,.7],[M,-w,0,-w,.7,1]].forEach(oe=>{[1,-1].forEach(te=>{p.push(oe[0]*te,oe[1],0,oe[2]*te,oe[3],0),P.push(oe[4],oe[5])})});let q=new ti;q.setAttribute("position",new Wn(p,3)),q.setAttribute("aL",new Wn(P,1));let Y=new Bs(q,fn.material.clone());Y.renderOrder=16,Y.frustumCulled=!1,l.gruppe.add(Y),l.rahmen=Y.material.uniforms});let Wg=ht.farben.map(function(l,M){let w=ru("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");w.fest=!0,w.platz=w.el.querySelector("i"),w.platzA=-1,w.sicht=0;let p={};return ee(Un(M)).getRGB(p,Gi),w.el.style.setProperty("--lw-f","rgb("+[p.r,p.g,p.b].map(P=>Math.round((P*.42+.58)*255)).join(",")+")"),w.wo=function(){return w.sicht},w}),$l=[],Bp=[],qg=new Float32Array(Ge),zp=new Float32Array(Ge),kp=S(),kh=S(),Ji=S(),za=S();for(let l=0;l<Ge;l++)$l.push(S()),Bp.push({x:0,y:0,w:0});let fu=new ti,Xg=new Float32Array(Ge*6),Op=new Float32Array(Ge*2);fu.setAttribute("position",new jt(Xg,3).setUsage(Ys)),fu.setAttribute("aA",new jt(Op,1).setUsage(Ys));let Oh=new Bs(fu,new Fn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},pn)));Oh.frustumCulled=!1,Oh.renderOrder=5,Xt.add(Oh);let Hp=-1,Zg=0,Hh=1.4,Vh=null;function Yg(){let l=Math.tan(Hl*Math.PI/360),M=dt.aspect<.8;!Vh&&vo&&(Vh=vo.closest(".lw-text"));let w=Vh?Vh.offsetTop:0;return(w>20?1-2*Math.max(M?120:96,w-(M?26:58))/innerHeight:M?.7:.53)*6.2*l}function Vx(l,M){let w=Math.tan(dt.fov*Math.PI/360),[p,P]=rn,q=Hs,Y=M>4.7&&M<P.oben_s-3||!!q&&M>P.unten_s+4.6&&M<q.oben_s-2.4,oe=Et&&!u?f(An+.62,An+.9,M)*(1-f(An+1.9,An+2.3,M)):0;if(Y){dt.getWorldDirection(ta),kp.setFromMatrixColumn(dt.matrixWorld,0),kh.setFromMatrixColumn(dt.matrixWorld,1);let pe=0;for(let tt=0;tt<Ge;tt++){let je=Bp[tt];As(tt,M,Ca,$l[tt],za),je.w=2*Math.max(.5,Er.copy($l[tt]).sub(dt.position).dot(ta))*w/innerHeight,Er.copy($l[tt]).project(dt),je.x=(Er.x*.5+.5)*innerWidth,je.y=(-Er.y*.5+.5)*innerHeight,pe=Math.max(pe,je.y),As(tt,M+.85,Ca,Ji,za),Ji.project(dt),qg[tt]=(Ji.x*.5+.5)*innerWidth}let ke=pe+(u?46:70);for(let tt=0;tt<Ge;tt++)zp[tt]=_(qg[tt],70,innerWidth-70);let Oe=1-f(An+2.6,An+4.2,M);for(let tt=0;tt<Ge;tt++){let je=Wg[tt],de=Bp[tt],ct=qe(tt),yn=u?4.9+.5*tt:5+.29*tt,Lt,rt;if(u)Lt=f(ct-.83,ct-.63,M)*(tt<Ge-1?1-f(ct-.05,ct+.13,M):1-f(ct+.35,ct+.7,M)),rt=f(ct-.83,ct-.63,M);else{Lt=f(ct-.95,ct-.45,M)*Oe,rt=f(ct-.4,ct-.15,M)*(tt<Ge-1?1-f(ct+un-.65,ct+un-.42,M):Et?1-f(An+.3,An+.5,M):1)*(1-f(An+1.6,An+2.6,M)),rt=Math.max(rt,oe);let ye=_(Math.round((M-qt)/un),0,Ge-1),Mn=f(qt-1.2,qt-.7,M)*(1-f(An+(Et?.3:.4),An+(Et?.7:1.2),M));tt!==ye&&(Lt*=1-.55*Mn)}let pt=tt===p.leit?p:P,Ot=tt===p.leit?f(hr+.05,hr+1.05,M)*(1-f(p.oben_s-3.9,p.oben_s-2.7,M)):tt===P.leit?f(p.unten_s+5.2,p.unten_s+6.2,M)*(1-f(P.oben_s-3.9,P.oben_s-2.7,M)):0;if(q&&tt===q.leit){let ye=f(P.unten_s+5.2,P.unten_s+6.2,M)*(1-f(q.oben_s-3.9,q.oben_s-2.7,M));ye>Ot&&(Ot=ye,pt=q)}Lt=Math.max(Lt,Ot),rt=Math.max(rt,f(.5,1,Ot));{let ye=Ot>.02?pt.leitText:Et&&(u||M>An+.56)?Et[tt]:ht.farben[tt][1];je.platz.textContent!==ye&&(je.el.classList.toggle("lw-leit",Ot>.02),je.el.classList.toggle("lw-konz",!!Et&&ye===Et[tt]),je.platz.textContent=ye,je.breit=Math.max(je.el.offsetWidth,je.platz.offsetWidth)+8||0)}je.sicht=Lt,je.ort.copy($l[tt]).addScaledVector(kp,(zp[tt]-de.x)*de.w).addScaledVector(kh,(de.y-ke)*de.w),Math.abs(rt-je.platzA)>.004&&(je.platzA=rt,je.platz.style.opacity=rt.toFixed(3));let bt=(ke-15-de.y-10)/Math.max(1,ke-de.y);Er.copy($l[tt]).addScaledVector(kh,-10*de.w),Ji.copy(Er).addScaledVector(kp,(zp[tt]-de.x)*de.w*bt).addScaledVector(kh,-(ke-15-de.y-10)*de.w),Xg.set([Er.x,Er.y,Er.z,Ji.x,Ji.y,Ji.z],tt*6),Op[tt*2]=Lt*.22,Op[tt*2+1]=Lt*.8}fu.attributes.position.needsUpdate=!0,fu.attributes.aA.needsUpdate=!0}else for(let pe=0;pe<Ge;pe++)Wg[pe].sicht=0;Oh.visible=!1;let te=_(Math.floor((M-qt)/un)+1,0,Ge);te>Hp&&Hp>=0&&tr>0&&Jt-Zg>.09&&(Zg=Jt,hn.ereignis("bahn",te-1)),Hp=te;let ge=f(Nt-1.5,Nt+1.2,M),fe=Qo.material.uniforms;if(Qo.visible=ge>.001,Qo.visible){dt.getWorldDirection(ta);let pe=2*Math.max(.5,Er.copy(fo).sub(dt.position).dot(ta))*w/innerHeight;Hh+=(Yg()-Hh)*(1-Math.exp(-l*5)),fe.uStark.value=ge,fe.uGlimm.value=st.uPuls.value*.7,fe.uUnruhe.value=.8-.1*Gl,fe.uBunt.value=.6+.1*Gl,Kc(Qo,fo,3.2+Gl*1.5+st.uPuls.value*1.2,(24+Gl*13)*(u?.7:1),pe)}}let Kg=Sn?ar(Sn.licht):null,ss={t:0},Jl=Sn?Sn.baue({szene:Xt,kamera:dt,renderer:j,U:st,KUNDE:Ur,LEICHT:u,ADD:pn,weich:f,klemme:_,tafel:ar,v3:S,spektrum:ee,zuf:z,BAHN_X:ce,S_ST:Di,ZONE:Hs,L3:H,wurzel:e,html:i,Klang:hn,schild:ru,leuchten:Mi,korn:is,param:n,bandOrt:(l,M,w,p)=>As(l,M,Ca,w,p)}):null;window.addEventListener("resize",bp),bp(),Ph();let du=s==="z"||s==="z1"||s==="z3"?1:s==="zz"||s==="z2"||s==="z4"||a?2:0,pu=null,Gh=-1,Vp=du?(function(){let l=document.createElement("canvas"),M=l.getContext("2d");if(!M)return null;let w=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(w==="auto"?"":"z-index:"+w),t.insertAdjacentElement("afterend",l);let p=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],P=p.map(function(rt){let pt=document.createElement("canvas"),Ot=96,bt=Ot/2,ye=pt.getContext("2d");pt.width=pt.height=Ot;let Mn=function(Ct,Gn,Je,Ln,Cn){let bi=ye.createRadialGradient(0,0,0,0,0,Je);bi.addColorStop(0,Ln),bi.addColorStop(.3,Cn),bi.addColorStop(1,"rgba(0,0,0,0)"),ye.save(),ye.translate(bt,bt),ye.scale(Ct,Gn),ye.fillStyle=bi,ye.beginPath(),ye.arc(0,0,Je,0,6.2832),ye.fill(),ye.restore()};return ye.globalCompositeOperation="lighter",Mn(1,1,bt*.5,"#ffffff",rt),Mn(1,.085,bt,"#ffffff",rt),Mn(.085,1,bt,"#ffffff",rt),pt}),q=[],Y=1,oe=0,te=0,ge=!0,fe=0,pe=Math.random(),ke=0,Oe=0,tt=0,je=function(){Y=Math.min(u?1.25:1.5,window.devicePixelRatio||1),oe=innerWidth,te=innerHeight,l.width=Math.round(oe*Y),l.height=Math.round(te*Y),ge=!0};je(),window.addEventListener("resize",je);let de=(rt,pt)=>rt+(pt-rt)*Math.random(),ct=(du===2?120:64)*(u?.6:1),yn=du===2?1.3:1;function Lt(rt,pt){let Ot=rt[2]-rt[0],bt=rt[3]-rt[1],ye=pt%1*2*(Ot+bt);return ye<Ot?[ye-Ot/2,-bt/2]:ye<Ot+bt?[Ot/2,ye-Ot-bt/2]:ye<2*Ot+bt?[Ot/2-(ye-Ot-bt),bt/2]:[-Ot/2,bt/2-(ye-2*Ot-bt)]}return{stoss(rt){let pt=rt[2]-rt[0],Ot=rt[3]-rt[1],bt=Math.hypot(pt,Ot)/2;Oe=(rt[0]+rt[2])/2,tt=(rt[1]+rt[3])/2;for(let ye=0;ye<ct;ye++){let Mn=Math.random()*6.2832,Ct=de(.42,1.12)*bt*(Math.random()<.2?1.2:1),Gn=de(1.7,2.6);q.push({x:Math.cos(Mn)*pt*.04,y:Math.sin(Mn)*Ot*.04,vx:Math.cos(Mn)*Ct*Gn,vy:Math.sin(Mn)*Ct*Gn*.8-de(0,30),zug:Gn,fall:de(18,46)*yn,r:de(8,17)*(Math.random()<.14?1.6:1)*yn*(u?.8:1),alt:-de(0,.12),leben:de(1.3,2.5),f:ye%p.length,ph:Math.random()*6.28,fl:de(7,15),a:de(.65,1)})}},bild(rt,pt,Ot){if(pt&&(Oe=(pt[0]+pt[2])/2,tt=(pt[1]+pt[3])/2),pt&&Ot){if(fe-=rt,fe<=0){fe=(du===2?.1:.2)*de(.5,1.5);let bt;if(Math.random()<.45){let ye=Math.random()*6.2832,Mn=u?12.5:14.4,Ct=Math.min(pt[2]-pt[0],Mn*22)/2+de(6,22),Gn=Mn*1.25+de(6,16);bt=[Math.cos(ye)*Ct,(pt[3]-pt[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-Mn*1.25+Math.sin(ye)*Gn]}else bt=Lt(pt,Math.random());q.push({x:bt[0],y:bt[1],vx:bt[0]*.012,vy:bt[1]*.012-4,zug:1,fall:0,r:de(8,15)*yn*(u?.8:1),alt:0,leben:de(1,1.7),f:Math.floor(Math.random()*p.length),ph:Math.random()*6.28,fl:de(5,9),a:de(.6,.95)})}if(du===2&&(pe=(pe+rt/4.4)%1,ke-=rt,ke<=0)){ke=.014;let bt=Lt(pt,pe);q.push({x:bt[0],y:bt[1],vx:0,vy:0,zug:1,fall:0,r:de(9,15),alt:0,leben:de(.4,.7),f:Math.random()<.5?7:Math.floor(pe*7),ph:0,fl:0,a:.85})}}if(!q.length){ge||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,l.width,l.height),ge=!0);return}ge=!1,M.setTransform(Y,0,0,Y,0,0),M.clearRect(0,0,oe,te),M.globalCompositeOperation="lighter",q.length>320&&q.splice(0,q.length-320);for(let bt=q.length-1;bt>=0;bt--){let ye=q[bt];if(ye.alt+=rt,ye.alt>=ye.leben){q.splice(bt,1);continue}if(ye.alt<0)continue;let Mn=Math.exp(-rt*ye.zug);ye.vx*=Mn,ye.vy=ye.vy*Mn+ye.fall*rt,ye.x+=ye.vx*rt,ye.y+=ye.vy*rt;let Ct=ye.alt/ye.leben,Gn=ye.a*Math.min(1,ye.alt*14)*(Ct>.55?1-(Ct-.55)/.45:1)*(ye.fl?.62+.38*Math.sin(ye.ph+ye.alt*ye.fl):1),Je=ye.r*(1-.35*Ct);Gn<=.01||(M.globalAlpha=Gn,M.drawImage(P[ye.f],Oe+ye.x-Je,tt+ye.y-Je,Je*2,Je*2))}M.globalAlpha=1}}})():null,Gp=new Sl,mu=me,Wp=!0,qp=!document.hidden,Jt=0,gu=null,Wh=-99,Xp=null,qh=0,$g=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){qp=!document.hidden,qp&&(Gp.getDelta(),Xh(1500),kt.letzt=0,requestAnimationFrame($p))}),window.addEventListener("resize",function(){Xh(1500)});let Zp=S(),_a=S(),vu=S(),Yp=S(),wo=new Wi,Gx=new Wi,Wx=new Wi,qx=new fs,Kp=S(),Xx=new Wi;function Zx(l,M){let w=1-f(-1.5,1.5,l),p=M&&ri<J.zuend?1-f(Ee+.0015,J.zuend-.005,ri):0,P=M?1-p:1;Rs.a.material.uniforms.uDa.value=P,Rs.b.visible=p>.002,Rs.b.material.uniforms.uDa.value=p,Qs.a.visible=w*P>.001,Qs.a.material.uniforms.uHell.value=w*P,Qs.b.visible=w*p>.002,Qs.b.material.uniforms.uHell.value=w*p,p>.002&&(Kp.set(0,-l,0),[Rs.b,Qs.b].forEach(function(q){q.quaternion.copy(Zl),q.position.copy(Kp).applyQuaternion(Zl).negate().add(Kp)})),zr.quaternion.copy(M?Zl:Xx)}function $p(){if(!qp)return;requestAnimationFrame($p);let l=Math.min(Gp.getDelta(),.05);if(Is)return;Jt+=l,ri<0?(Kr=xo,tu=Kr):Kr+=(xo-Kr)*(1-Math.exp(-l*6.5)),Math.abs(xo-Kr)<2e-5&&(Kr=xo),ri=en(Kr),Ah=In(Kr),tr+=((Kr-tu)/Math.max(l,.001)-tr)*(1-Math.exp(-l*8)),tu=Kr;let M=Kg?Kg(Ah):0,w=dp(ri)+M,p=Jc(ri)+M;ve(p,Wp?9:l),qh+=((p-(Xp===null?p:Xp))/Math.max(l,.001)-qh)*(1-Math.exp(-l*10)),Xp=p,st.uZug.value=_(qh*.11,-1.3,1.3),st.uFront.value=p,st.uZeit.value=Jt,is.uniforms.uZeit.value=Jt%10,st.uPuls.value*=Math.exp(-l*2.2),st.uFluss.value+=l*(.85+1.25*Math.max(0,qh)),st.uNebel.value=1-f(-3,2,p),zr.visible=st.uNebel.value>.001&&x.indexOf("nebel")<0,ma+=(_o-ma)*(1-Math.exp(-l*3.5)),Ua+=(yo-Ua)*(1-Math.exp(-l*3.5)),tl+=((Mo?1:0)-tl)*(1-Math.exp(-l*5)),st.uMausAn.value=tl,Mo&&st.uMaus.value.set(_o,-yo),bo*=Math.exp(-l*1.4),nu+=(bo-nu)*(1-Math.exp(-l*5));let P=_(ma+nu,-1.4,1.4);gx(Kr,P),mx(),gu===null?p>=0&&i.classList.add("lw-gebrochen"):gu<0&&p>=0?(Wh=Jt,i.classList.add("lw-gebrochen"),st.uWelle0.value.set(mi.x,mi.y,mi.z,Jt),hn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):p<-.3&&gu>=-.3&&i.classList.remove("lw-gebrochen"),gu=p,$g!==null&&(Wh=Jt-$g,st.uWelle0.value.set(mi.x,mi.y,mi.z,Wh));let q=Jt-Wh,Y=q<6?Math.exp(-q*1.7):0,oe=q<2?Math.exp(-q*11):0,te=q<3?Math.exp(-q*2.4)*(1-Math.exp(-q*22)):0,ge=f(-2,-1.3,p),fe=f(-1.5,-1,p)*(1-f(14,22,p)),pe=.44*(1-f(-1.6,-.9,p)),ke=Math.exp(-Math.pow((p+.86)/.1,2));fn.material.uniforms.uZeichne.value=ge,fn.material.uniforms.uAn.value=1-f(12,20,p)*.9+ke*1.5,fn.visible=ge>0&&p<24,Mt.uniforms.uLicht.value=fe,Vn.uniforms.uLicht.value=fe,Mt.uniforms.uBruch.value=Y,Mt.uniforms.uGlut.value=f(hi-2.5,hi+.1,p)*(1-f(10,20,p)*.7)+Y*1.2,Mt.uniforms.uFarbig.value=f(-.1,.3,p),tn.visible=Yt.visible=fe>.002,Fi.material.uniforms.uInnen.value=_((p-hi)/-hi,0,1)*1.15,Fi.visible=p>hi&&p<26;let Oe=f(-2,-1.3,p)*(1-f(.6,3.5,p)),tt=me+(Math.sin(Jt*.5)*.012+ma*.13)*Oe;Math.abs(tt-mu)>1e-5&&(mu+=(tt-mu)*(1-Math.exp(-l*7)),Bl(mu)),$.rotation.z=mu-me+pe,$.rotation.x=Ua*.1*Oe,$.rotation.y=Math.sin(Jt*.3)*.03+ma*.06*Oe,kr.material.uniforms.uBruch.value=Y,kr.material.uniforms.uGrell.value=oe,kr.material.uniforms.uRest.value=f(-.05,.4,p)*(1-f(3,7,p)),kr.visible=p>-.1&&p<8,fr.material.uniforms.uR.value=q*.16,fr.material.uniforms.uA.value=q<5?Math.exp(-q*1.1)*1.4:0,fr.visible=q<5,st.bandHell.value=1+Y*.9;let je=-1,de=-1,ct=0,yn=0;if(rn.forEach((Je,Ln)=>{let Cn=_((p-Je.oben_s)/(Je.unten_s+.4-Je.oben_s),0,1),bi=f(Je.s+1,Je.s+2.6,w),Pn=f(Je.oben_s-2.2,Je.oben_s-.3,p);Je.auf=Cn,Je.fern=bi,Je.flaeche.uAuf.value=Cn,Je.schein.uAn.value=f(.1,1,Cn),Je.rahmen.uZeichne.value=Pn,Je.rahmen.uAn.value=1-.8*f(.05,.9,Cn),Je.gruppe.visible=Pn>0&&w<Je.s+9,Cn>.985&&bi<.03&&(je=Ln),Cn>.3&&bi<.6&&(de=Ln),Cn>.805&&!Je.fertig?(Je.fertig=!0,gu!==null&&tr>1e-5&&(Je.moment=Jt,st.uWelle0.value.set(ce,-Je.s,0,Jt),st.uWelle1.value.set(ce,-Je.s,0,Jt),hn.ereignis("werk",Ln),Gh=Ln)):Cn<.5&&(Je.fertig=!1);let Dn=Jt-Je.moment,Ai=Dn<3?Math.exp(-Dn*3.2)*(1-Math.exp(-Dn*30)):0;Je.flaeche.uBlitz.value=Ai,Je.schein.uAn.value*=1+2.6*Ai,Je.ring.visible=Dn<4.5,Je.ring.visible&&(Je.ring.material.uniforms.uR.value=Dn*.2+.12,Je.ring.material.uniforms.uA.value=Math.exp(-Dn*1.2)*1.1),ct=Math.max(ct,Ai),yn=Math.max(yn,Dn<3?Math.exp(-Dn*2.6)*(1-Math.exp(-Dn*22)):0);let Qi=je===Ln?1:0;Je.gruppe.rotation.y+=(ma*.09*Qi-Je.gruppe.rotation.y)*(1-Math.exp(-l*4)),Je.gruppe.rotation.x+=(Ua*.06*Qi-Je.gruppe.rotation.x)*(1-Math.exp(-l*4))}),p>Pe[0]-9&&!js.length&&(js=jo.map(Je=>kl(Je,0))),je===0&&js.length){ai+=l;let Je=rn[0].flaeche;ai>4.2?(Je.uBild.value=js[mo],mo=(mo+1)%js.length,Je.uBild2.value=js[mo],Je.uMisch.value=0,ai=0):Je.uBild2.value!==Ol&&(Je.uMisch.value=f(3,4.2,ai))}if(p>Pe[1]-12&&Cs(),Ti){let Je=rn[1].auf>.5&&rn[1].fern<.6;if(Je&&Ti.paused){let Cn=Ti.play();Cn&&Cn.catch&&Cn.catch(function(){})}else!Je&&!Ti.paused&&Ti.pause();let Ln=rn[1].flaeche;Ln.uMisch.value+=((Zr&&Je?1:0)-Ln.uMisch.value)*(1-Math.exp(-l*3))}let Lt=xa>0&&Jt-xa>=0&&Jt-xa<2?Math.exp(-(Jt-xa)*9)*.6:0;Mi.strength=.5+.22*f(.3,1,ri)+oe*.9+Y*.2+ct*.45+Lt*.5,is.uniforms.uSaum.value=7e-4*f(-.5,.5,p)+Y*.012+Math.min(.004,Math.abs(tr)*.02)*f(-.6,.4,p);let rt=Jm(w),pt=Jt-xa,Ot=xa>0&&pt>=0&&pt<3?Math.exp(-pt*2.6)*(1-Math.exp(-pt*22)):0,bt=qm(w)+te*1.3+yn*.55+Ot*.45,ye=Xm(w)+P*.3*rt+Math.sin(Jt*.17)*.015*rt,Mn=Zm(w)-Ua*.5*rt+Math.sin(Jt*.23)*.03*rt;if(_a.set($m(w)+Math.sin(ye)*bt,-w+Mn,Math.cos(ye)*bt),Wl.set(Km(w)+P*.42*rt,-w-Ym(w)-f(Nt-6,Nt-1,w)*Hh-Ua*.2*rt,0),te>.001&&(_a.x+=Math.sin(q*41)*.05*te,_a.y+=Math.cos(q*53)*.05*te),Ot>.001&&(_a.x+=Math.sin(pt*37)*.025*Ot,_a.y+=Math.cos(pt*47)*.03*Ot),u){let Je=rn[0],Ln=f(hr-.2,hr+1.3,p)*(1-f(Je.oben_s-7,Je.oben_s-3.2,p))*1.05;_a.x-=Ln,Wl.x-=Ln}{let Je=f(.15,.85,Te(ri)),Ln=ri>=Ee,Cn=Je*tl*(1-f(J.eng[0],J.zuend-.002,ri));wo.identity(),Yp.set(0,1,0),Je>.001&&ri<J.zuend&&(vu.set(0,-p,0),Ln||wo.slerp(Gx.copy(Zl).invert(),Je),wo.multiply(Wx.setFromEuler(qx.set(Ua*.05*Cn,ma*.07*Cn,0))),_a.sub(vu).applyQuaternion(wo).add(vu),Wl.sub(vu).applyQuaternion(wo).add(vu),Yp.applyQuaternion(wo)),Zx(p,Ln)}dt.position.copy(_a),dt.up.copy(Yp),dt.lookAt(Wl),zr.position.copy(_a),st.uFokus.value=_a.distanceTo(Wl);let Ct=f(J.zuend-.004,J.zuend+.004,ri)*(1-f(it-.01,it+.02,ri));dt.rotateZ(_(tr*1.4,-.07,.07)*(1-.7*f(1,6,w))*(1-Ct)-P*.055*rt*(1-.6*Ct));let Gn=Hl+_(Math.abs(tr)*70,0,7)+te*6+yn*3.5+Ot*2.5;Math.abs(dt.fov-Gn)>.01&&(dt.fov+=(Gn-dt.fov)*(1-Math.exp(-l*6)),dt.updateProjectionMatrix()),Jl&&(ss.t=Ah,ss.dt=l,ss.zeit=Jt,ss.front=p,ss.tau=w,ss.neig=P,ss.zx=ma,ss.zy=Ua,ss.tempo=tr,ss.pp=Kr,ss.p=ri,ss.hoch=dt.aspect<.8,ss.seit=dt.aspect,ss.ton=hn,Jl.bild(ss)),dt.updateMatrixWorld(),Hx(l,ri,p),Vx(l,p);for(let Je=0;Je<ql.length;Je++){let Ln=ql[Je];Ln.wo&&Ln.zeige(Ln.wo())}if(pu=null,vp.forEach((Je,Ln)=>{let Cn=rn[Ln],bi=de===Ln;if(bi){Cn.gruppe.updateMatrixWorld();let Pn=1e9,Dn=1e9,Ai=-1e9,Qi=-1e9;for(let as=0;as<4;as++){Zp.set((as%2?.5:-.5)*Cn.b,(as<2?.5:-.5)*Cn.h,0).applyMatrix4(Cn.gruppe.matrixWorld).project(dt);let os=(Zp.x*.5+.5)*innerWidth,Ri=(-Zp.y*.5+.5)*innerHeight;Pn=Math.min(Pn,os),Dn=Math.min(Dn,Ri),Ai=Math.max(Ai,os),Qi=Math.max(Qi,Ri)}Je.style.left=Pn+"px",Je.style.top=Dn+"px",Je.style.width=Ai-Pn+"px",Je.style.height=Qi-Dn+"px",pu=[Pn,Dn,Ai,Qi]}Je.hidden===bi&&(Je.hidden=!bi,!bi&&Na&&Na.classList.remove("lw-tauchen"))}),Vp&&(Gh>=0&&(pu&&de===Gh&&Vp.stoss(pu),Gh=-1),Vp.bild(l,pu,de>=0&&rn[de].fertig&&!Is)),jc){let Je=performance.now(),Ln=Je-ag,Cn=!mp&&ri<.02,bi=Je<gp&&Ln>250,Pn=nl>.5&&ri<Ee,Dn=(Cn||bi||Ln>(Pn?900:1800)&&ri<bh-.04)&&!Is&&ri<bh-.005;if(jc.classList.toggle("lw-an",Dn),jc.classList.toggle("lw-gross",Cn||bi||Pn&&Ln>2600),pp){let Ai=Cn?"Nach unten scrollen":de>=0?u?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";pp.textContent!==Ai&&(pp.textContent=Ai)}}ri<bh-.01&&(ga*=Math.exp(-l*.8)),hn.stille(ga),hn.takt(l,ri,tr,p>=0,f(.86,bh+.02,ri)),tn.visible&&(po.forEach(Je=>{Je.userData.s=Je.visible,Je.visible=!1}),j.setRenderTarget(ze),j.clear(),j.render(Xt,dt),j.setRenderTarget(null),po.forEach(Je=>{Je.visible=Je.userData.s})),x.indexOf("komp")>=0&&!v?j.render(Xt,dt):Hi.render(l),Wp&&(Wp=!1,i.classList.add("lw-bereit"),v?(st.uMenge.value=_t[kt.stufe].menge,kt.ruhBis=performance.now()+900,kt.einmessBis=performance.now()+13e3,kt.t=0,kt.n=0):Xh(u?5e3:3500),setTimeout(function(){js.length||(js=jo.map((Ln,Cn)=>kl(Ln,Cn*450)))},3200)),Yx()}let kt={einmessBis:0,stufe:sn,liste:[],gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function Xh(l){kt.ruhBis=Math.max(kt.ruhBis,performance.now()+l),kt.t=0,kt.n=0}function Jp(l){let M=kt.stufe,w=_t[M],p=_t[l],P=performance.now();if(l>M&&P-kt.hochZeit<2e4&&(kt.gesperrt[M]=!0),l<M&&(kt.hochZeit=P),kt.stufe=l,kt.gut=0,kt.schlecht=0,kt.wechsel++,i.setAttribute("data-lw-stufe",l),st.uMenge.value=p.menge,Hi.glaettung&&Hi.glaettung(p.ms||0),v&&!u&&(Wt=p.ms?.75:.5,i.toggleAttribute("data-lw-spar",!p.ms)),p.pr!==w.pr||p.schein!==w.schein){Zt=p.schein,j.setPixelRatio(p.pr);let q=ri;bp(),ri=q,tu=q}v&&P<kt.einmessBis?(kt.ruhBis=P+450,kt.t=0,kt.n=0):Xh(1500)}let Jg=n.has("mess")?(function(){let l=document.createElement("div");return l.style.cssText="position:fixed;left:6px;bottom:6px;z-index:2147483647;font:600 11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#b6ffb0;background:rgba(0,0,0,.66);padding:4px 7px;border-radius:5px;pointer-events:none;white-space:pre",document.body.appendChild(l),l})():null,Hr={t:0,n:0,mx:0,tief:999,hg:0};function Yx(){let l=performance.now(),M=kt.letzt?(l-kt.letzt)/1e3:0;if(kt.letzt=l,Jg&&M&&(Hr.t+=M,Hr.n++,M>Hr.mx&&(Hr.mx=M),M>.1&&Hr.hg++,Hr.t>=.5)){let P=Hr.n/Hr.t,q=_t[kt.stufe];l>kt.ruhBis+2e3&&P<Hr.tief&&(Hr.tief=P),Jg.textContent=Math.round(P)+" Bilder/s \xB7 l\xE4ngstes "+Math.round(Hr.mx*1e3)+` ms
Stufe `+(kt.stufe+1)+"/"+_t.length+" \xB7 Dichte "+q.pr+" von "+Math.round(Qe*100)/100+(v?" \xB7 schlank":" \xB7 alt")+`
tiefster Wert `+(Hr.tief<999?Math.round(Hr.tief):"\u2013")+" \xB7 H\xE4nger "+Hr.hg+" \xB7 Ton "+(hn.rate?hn.rate():"\u2013")+`
`+h.replace(/^ANGLE \(|\)$/g,"").slice(0,44),Hr.t=0,Hr.n=0,Hr.mx=0}if(!M||l<kt.ruhBis){kt.t=0,kt.n=0;return}if(v?M>1.5:M>.2){kt.t=0,kt.n=0;return}kt.t+=M,kt.n||(kt.liste.length=0),kt.n++,kt.liste.push(M);let w=v&&l<kt.einmessBis;if(kt.t<(v?w?.6:1:2)||v&&kt.n<3)return;let p=v?1/kt.liste.sort((P,q)=>P-q)[kt.liste.length>>1]:kt.n/kt.t;if(kt.bps=p,kt.t=0,kt.n=0,kt.pruef&&(p<kt.pruef*1.1&&!(v&&p<26)&&(kt.fest=!0),kt.pruef=0),p<(w?48:u||v?42:30)){if(kt.gut=0,++kt.schlecht>=(w||v&&p<22?1:u||v?2:3)&&kt.stufe<_t.length-1&&!kt.fest){let P=v?p<12?3:p<24?2:1:1;Jp(Math.min(_t.length-1,kt.stufe+P)),kt.pruef=p}}else p>50?(kt.schlecht=0,++kt.gut>=(u?8:5)&&kt.stufe>0&&!kt.gesperrt[kt.stufe-1]&&(kt.fest=!1,Jp(kt.stufe-1))):(kt.schlecht=0,kt.gut=0)}n.has("p")&&(Gs=_(parseFloat(n.get("p"))||0,0,zt),xo=Gs,eu=en(Gs));let Qp=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Kx={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Qp&&Gs===null){let l=Yr.find(M=>M.ort===Qp[1])||Yr.find(M=>M.ort===Kx[Qp[1]]);l&&l.von>0&&(Eh((l.von+l.bis)/2,!0),Ph(),mp=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:r,p:ri,pp:Kr,t3:Ah,ppMax:zt,pS:Ue,ort:jm(Math.max(0,Kr)),tau:dp(Math.max(0,ri)),front:st.uFront.value,leicht:u,abstand:go,ton:hn.zustand(),pegel:hn.pegel(),voraus:hn.voraus?hn.voraus():null,tonAn:hn.laeuft(),leiser:hn.leiser(),neigung:ma+nu,sEin:hi,funke:[$i.x,$i.y,$i.z],punktOk:wx}},wolke:function(){return wt.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return pr.map(l=>[+wt[l].vz.toFixed(2),+(wt[l].g-wt[l].reise).toFixed(3),+wt[l].t.toFixed(2),Math.round(wt[l].sx),Math.round(wt[l].sy),wt[l].zeigen?1:0,+wt[l].lbl.toFixed(2),+(wt[l].nah||0).toFixed(2),(wt[l].spruch||"").replace(/<[^>]+>/g,""),+(wt[l].bew||0).toFixed(2),wt[l].schweif])},wolkeStand:function(){return{g:(Jc(Math.max(0,ri))-R)/(he-R),geburt:Te(Math.max(0,ri)),wunschLetzt:Yl,wunschAb:Tp,zeit:Jt,roh:mg(Math.max(0,ri)),dehnF:ea.f}},roh:function(l){return mg(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+il.toFixed(2)};return pr.forEach(M=>{let w=wt[M];if(w.zeigen){l.zeigen++;return}if(w.t>0){l.fliegt++;return}if(w.sperre>Jt){l.sperre++;return}if(!(w.g-w.reise-Ap>.035)){l.baldLos++;return}if(!Up(w,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return pr.forEach(M=>{let w=wt[M],p=w.schild;if(!p||!p.da)return;let P=+p.el.style.opacity;if(!(P>.05))return;let q=p.el.getBoundingClientRect();l.push({text:(w.spruch||"").replace(/<[^>]+>/g,""),a:+P.toFixed(2),x0:Math.round(q.left),y0:Math.round(q.top),x1:Math.round(q.right),y1:Math.round(q.bottom),t:+w.t.toFixed(2),vz:+w.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(Ls),funke:[Math.round(rs),Math.round(Ba)],tempo:+il.toFixed(3),g:+Ap.toFixed(3),winkel:+Mg.toFixed(3),punkte:wt.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+rl.toFixed(3),kEng:+wr.toFixed(3),koll:+na.toFixed(3),rRing:+Fh.toFixed(3),ring:Ui.visible,front:+st.uFront.value.toFixed(3),sZuend:we,zuendZeit:xa,strahl:Xi.visible,eingemuendet:+Gg.toFixed(2),funke:[La.visible,+La.material.uniforms.uStark.value.toFixed(3),+La.scale.x.toFixed(4)],zufluesse:Vs.map(l=>[+et(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:Xi.material.uniforms.uKom.value.map(l=>l.toArray().map(M=>+M.toFixed(2))),hand:ri>=Ee,umweltGedreht:Rs.b.visible?+Rs.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=_t[kt.stufe];return{stufe:kt.stufe,von:_t.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(kt.bps),wechsel:kt.wechsel,gesperrt:Object.keys(kt.gesperrt).join(",")}},stufe:function(l){return Jp(_(l|0,0,_t.length-1)),_t[kt.stufe]},szene:Xt,oeffne:og,zu:Th,klang:hn,schild:ru,schilder:ql,kamera:dt,zeiger:function(l,M){_o=l,yo=M,Mo=!0,_p=!0,lg+=.05},setze:function(l,M){if(l===null){Gs=null,Ph();return}Gs=_(+l||0,0,zt),xo=Gs,eu=en(Gs),M&&(Kr=Gs,ri=eu,tu=Gs)}},(function(){let M=[],w=[],p=null;try{Xt.traverse(function(P){P.visible||(M.push(P),P.visible=!0),P.frustumCulled&&(w.push(P),P.frustumCulled=!1)}),p=new ir(32,32,{type:Dr}),j.setRenderTarget(p),j.render(Xt,dt)}catch(P){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",P)}finally{try{j.setRenderTarget(null),p&&p.dispose()}catch{}M.forEach(function(P){P.visible=!1}),w.forEach(function(P){P.frustumCulled=!0})}})(),requestAnimationFrame($p)})();
