/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var hm=0,Gf=1,fm=2;var Wf=1,dm=2,ys=3,os=0,pi=1,ri=2,ls=0,Fr=1,vr=2,qf=3,Xf=4,Yc=5,hr=100,pm=101,mm=102,gm=103,vm=104,xm=200,Kc=201,_m=202,ym=203,mc=204,Ua=205,Mm=206,bm=207,Sm=208,wm=209,Em=210,Tm=211,Am=212,Rm=213,Cm=214,$c=0,Jc=1,Qc=2,Nr=3,jc=4,eu=5,tu=6,nu=7,Zf=0,Pm=1,Im=2,Vs=0,iu=1,su=2,ru=3,au=4,Lm=5,ou=6,Ga=7;var Yf=300,Wr=301,qr=302,lu=303,cu=304,sl=306,gc=1e3,ur=1001,vc=1002,Mi=1003,Dm=1004;var rl=1005;var Vi=1006,uu=1007;var xr=1008;var Ms=1009,Kf=1010,$f=1011,Wa=1012,hu=1013,_r=1014,Ji=1015,Ci=1016,fu=1017,du=1018,Xr=1020,Jf=35902,Qf=1021,jf=1022,Ui=1023,ed=1024,td=1025,Ur=1026,Br=1027,nd=1028,pu=1029,id=1030,mu=1031;var gu=1033,al=33776,ol=33777,ll=33778,cl=33779,vu=35840,xu=35841,_u=35842,yu=35843,Mu=36196,bu=37492,Su=37496,wu=37808,Eu=37809,Tu=37810,Au=37811,Ru=37812,Cu=37813,Pu=37814,Iu=37815,Lu=37816,Du=37817,Uu=37818,Fu=37819,Nu=37820,Bu=37821,ul=36492,Ou=36494,zu=36495,sd=36283,ku=36284,Hu=36285,Vu=36286;var Io=2300,xc=2301,pc=2302,If=2400,Lf=2401,Df=2402;var Um=3200,Fm=3201;var Nm=0,Bm=1,Gs="",di="srgb",Or="srgb-linear",Lo="linear",wn="srgb";var Dr=7680;var Uf=519,Om=512,zm=513,km=514,rd=515,Hm=516,Vm=517,Gm=518,Wm=519,Ff=35044,Qi=35048;var ad="300 es",xs=2e3,Do=2001,zs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rf=Math.PI/180,_c=180/Math.PI;function qa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]+"-"+xi[e&255]+xi[e>>8&255]+"-"+xi[e>>16&15|64]+xi[e>>24&255]+"-"+xi[t&63|128]+xi[t>>8&255]+"-"+xi[t>>16&255]+xi[t>>24&255]+xi[n&255]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]).toLowerCase()}function un(i,e,t){return Math.max(e,Math.min(t,i))}function Mg(i,e){return(i%e+e)%e}function af(i,e,t){return(1-t)*i+t*e}function So(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(e,t,n,s,r,a,o,c,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,u)}set(e,t,n,s,r,a,o,c,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],u=n[1],h=n[4],p=n[7],d=n[2],f=n[5],y=n[8],S=s[0],v=s[3],m=s[6],L=s[1],A=s[4],E=s[7],z=s[2],U=s[5],B=s[8];return r[0]=a*S+o*L+c*z,r[3]=a*v+o*A+c*U,r[6]=a*m+o*E+c*B,r[1]=u*S+h*L+p*z,r[4]=u*v+h*A+p*U,r[7]=u*m+h*E+p*B,r[2]=d*S+f*L+y*z,r[5]=d*v+f*A+y*U,r[8]=d*m+f*E+y*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*c+s*r*u-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],h=e[8],p=h*a-o*u,d=o*c-h*r,f=u*r-a*c,y=t*p+n*d+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return e[0]=p*S,e[1]=(s*u-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=d*S,e[4]=(h*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*c-u*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*a+u*o)+a+e,-s*u,s*c,-s*(-u*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(of.makeScale(e,t)),this}rotate(e){return this.premultiply(of.makeRotation(-e)),this}translate(e,t){return this.premultiply(of.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},of=new Jt;function od(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qm(){let i=Fa("canvas");return i.style.display="block",i}var Fp={};function Zr(i){i in Fp||(Fp[i]=!0,console.warn(i))}function Xm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Zm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ym(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Np=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bp=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bg(){let i={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wn&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wn&&(s.r=La(s.r),s.g=La(s.g),s.b=La(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gs?Lo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Or]:{primaries:e,whitePoint:n,transfer:Lo,toXYZ:Np,fromXYZ:Bp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:e,whitePoint:n,transfer:wn,toXYZ:Np,fromXYZ:Bp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),i}var gn=bg();function Os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function La(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _a,yc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_a===void 0&&(_a=Fa("canvas")),_a.width=e.width,_a.height=e.height;let n=_a.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=_a}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Os(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Os(t[n]/255)*255):t[n]=Os(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sg=0,Uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=qa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lf(s[a].image)):r.push(lf(s[a]))}else r=lf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wg=0,bi=class i extends zs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ur,s=ur,r=Vi,a=xr,o=Ui,c=Ms,u=i.DEFAULT_ANISOTROPY,h=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=qa(),this.name="",this.source=new Uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gc:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gc:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=Yf;bi.DEFAULT_ANISOTROPY=1;var Rn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,u=c[0],h=c[4],p=c[8],d=c[1],f=c[5],y=c[9],S=c[2],v=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(p-S)<.01&&Math.abs(y-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+S)<.1&&Math.abs(y+v)<.1&&Math.abs(u+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(u+1)/2,E=(f+1)/2,z=(m+1)/2,U=(h+d)/4,B=(p+S)/4,X=(y+v)/4;return A>E&&A>z?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=U/n,r=B/n):E>z?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=U/s,r=X/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=B/r,s=X/r),this.set(n,s,r,t),this}let L=Math.sqrt((v-y)*(v-y)+(p-S)*(p-S)+(d-h)*(d-h));return Math.abs(L)<.001&&(L=1),this.x=(v-y)/L,this.y=(p-S)/L,this.z=(d-h)/L,this.w=Math.acos((u+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this.w=un(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this.w=un(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends zs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rn(0,0,e,t),this.scissorTest=!1,this.viewport=new Rn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new bi(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Uo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fo=class extends bi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends bi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],u=n[s+1],h=n[s+2],p=n[s+3],d=r[a+0],f=r[a+1],y=r[a+2],S=r[a+3];if(o===0){e[t+0]=c,e[t+1]=u,e[t+2]=h,e[t+3]=p;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=y,e[t+3]=S;return}if(p!==S||c!==d||u!==f||h!==y){let v=1-o,m=c*d+u*f+h*y+p*S,L=m>=0?1:-1,A=1-m*m;if(A>Number.EPSILON){let z=Math.sqrt(A),U=Math.atan2(z,m*L);v=Math.sin(v*U)/z,o=Math.sin(o*U)/z}let E=o*L;if(c=c*v+d*E,u=u*v+f*E,h=h*v+y*E,p=p*v+S*E,v===1-o){let z=1/Math.sqrt(c*c+u*u+h*h+p*p);c*=z,u*=z,h*=z,p*=z}}e[t]=c,e[t+1]=u,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],u=n[s+2],h=n[s+3],p=r[a],d=r[a+1],f=r[a+2],y=r[a+3];return e[t]=o*y+h*p+c*f-u*d,e[t+1]=c*y+h*d+u*p-o*f,e[t+2]=u*y+h*f+o*d-c*p,e[t+3]=h*y-o*p-c*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,u=o(n/2),h=o(s/2),p=o(r/2),d=c(n/2),f=c(s/2),y=c(r/2);switch(a){case"XYZ":this._x=d*h*p+u*f*y,this._y=u*f*p-d*h*y,this._z=u*h*y+d*f*p,this._w=u*h*p-d*f*y;break;case"YXZ":this._x=d*h*p+u*f*y,this._y=u*f*p-d*h*y,this._z=u*h*y-d*f*p,this._w=u*h*p+d*f*y;break;case"ZXY":this._x=d*h*p-u*f*y,this._y=u*f*p+d*h*y,this._z=u*h*y+d*f*p,this._w=u*h*p-d*f*y;break;case"ZYX":this._x=d*h*p-u*f*y,this._y=u*f*p+d*h*y,this._z=u*h*y-d*f*p,this._w=u*h*p+d*f*y;break;case"YZX":this._x=d*h*p+u*f*y,this._y=u*f*p+d*h*y,this._z=u*h*y-d*f*p,this._w=u*h*p-d*f*y;break;case"XZY":this._x=d*h*p-u*f*y,this._y=u*f*p-d*h*y,this._z=u*h*y+d*f*p,this._w=u*h*p+d*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],u=t[2],h=t[6],p=t[10],d=n+o+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*c,this._y=s*h+a*c+r*o-n*u,this._z=r*h+a*u+n*c-s*o,this._w=a*h-n*o-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let u=Math.sqrt(c),h=Math.atan2(u,o),p=Math.sin((1-t)*h)/u,d=Math.sin(t*h)/u;return this._w=a*p+this._w*d,this._x=n*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Op.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Op.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+c*u+a*p-o*h,this.y=n+c*h+o*u-r*p,this.z=s+c*p+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cf.copy(this).projectOnVector(e),this.sub(cf)}reflect(e){return this.sub(cf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cf=new H,Op=new Qn,fr=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ss.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ss.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ss.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ss):ss.fromBufferAttribute(r,a),ss.applyMatrix4(e.matrixWorld),this.expandByPoint(ss);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gl.copy(n.boundingBox)),Gl.applyMatrix4(e.matrixWorld),this.union(Gl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ss),ss.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Wl.subVectors(this.max,wo),ya.subVectors(e.a,wo),Ma.subVectors(e.b,wo),ba.subVectors(e.c,wo),ir.subVectors(Ma,ya),sr.subVectors(ba,Ma),Cr.subVectors(ya,ba);let t=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-Cr.z,Cr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,Cr.z,0,-Cr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-Cr.y,Cr.x,0];return!uf(t,ya,Ma,ba,Wl)||(t=[1,0,0,0,1,0,0,0,1],!uf(t,ya,Ma,ba,Wl))?!1:(ql.crossVectors(ir,sr),t=[ql.x,ql.y,ql.z],uf(t,ya,Ma,ba,Wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ss).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ss).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ds),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ds=[new H,new H,new H,new H,new H,new H,new H,new H],ss=new H,Gl=new fr,ya=new H,Ma=new H,ba=new H,ir=new H,sr=new H,Cr=new H,wo=new H,Wl=new H,ql=new H,Pr=new H;function uf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pr.fromArray(i,r);let o=s.x*Math.abs(Pr.x)+s.y*Math.abs(Pr.y)+s.z*Math.abs(Pr.z),c=e.dot(Pr),u=t.dot(Pr),h=n.dot(Pr);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>o)return!1}return!0}var Eg=new fr,Eo=new H,hf=new H,dr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Eg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);let t=Eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Eo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(hf)),this.expandByPoint(Eo.copy(e.center).sub(hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Us=new H,ff=new H,Xl=new H,rr=new H,df=new H,Zl=new H,pf=new H,zr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Us.copy(this.origin).addScaledVector(this.direction,t),Us.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ff.copy(e).add(t).multiplyScalar(.5),Xl.copy(t).sub(e).normalize(),rr.copy(this.origin).sub(ff);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xl),o=rr.dot(this.direction),c=-rr.dot(Xl),u=rr.lengthSq(),h=Math.abs(1-a*a),p,d,f,y;if(h>0)if(p=a*c-o,d=a*o-c,y=r*h,p>=0)if(d>=-y)if(d<=y){let S=1/h;p*=S,d*=S,f=p*(p+a*d+2*o)+d*(a*p+d+2*c)+u}else d=r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*c)+u;else d=-r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*c)+u;else d<=-y?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-c),r),f=-p*p+d*(d+2*c)+u):d<=y?(p=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+u):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-c),r),f=-p*p+d*(d+2*c)+u);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ff).addScaledVector(Xl,d),f}intersectSphere(e,t){Us.subVectors(e.center,this.origin);let n=Us.dot(this.direction),s=Us.dot(Us)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,u=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,c=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,c=(e.min.z-d.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Us)!==null}intersectTriangle(e,t,n,s,r){df.subVectors(t,e),Zl.subVectors(n,e),pf.crossVectors(df,Zl);let a=this.direction.dot(pf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;rr.subVectors(this.origin,e);let c=o*this.direction.dot(Zl.crossVectors(rr,Zl));if(c<0)return null;let u=o*this.direction.dot(df.cross(rr));if(u<0||c+u>a)return null;let h=-o*rr.dot(pf);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class i{constructor(e,t,n,s,r,a,o,c,u,h,p,d,f,y,S,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,u,h,p,d,f,y,S,v)}set(e,t,n,s,r,a,o,c,u,h,p,d,f,y,S,v){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=u,m[6]=h,m[10]=p,m[14]=d,m[3]=f,m[7]=y,m[11]=S,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Sa.setFromMatrixColumn(e,0).length(),r=1/Sa.setFromMatrixColumn(e,1).length(),a=1/Sa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),u=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*p,y=o*h,S=o*p;t[0]=c*h,t[4]=-c*p,t[8]=u,t[1]=f+y*u,t[5]=d-S*u,t[9]=-o*c,t[2]=S-d*u,t[6]=y+f*u,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*p,y=u*h,S=u*p;t[0]=d+S*o,t[4]=y*o-f,t[8]=a*u,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=f*o-y,t[6]=S+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*p,y=u*h,S=u*p;t[0]=d-S*o,t[4]=-a*p,t[8]=y+f*o,t[1]=f+y*o,t[5]=a*h,t[9]=S-d*o,t[2]=-a*u,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*p,y=o*h,S=o*p;t[0]=c*h,t[4]=y*u-f,t[8]=d*u+S,t[1]=c*p,t[5]=S*u+d,t[9]=f*u-y,t[2]=-u,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*u,y=o*c,S=o*u;t[0]=c*h,t[4]=S-d*p,t[8]=y*p+f,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=f*p+y,t[10]=d-S*p}else if(e.order==="XZY"){let d=a*c,f=a*u,y=o*c,S=o*u;t[0]=c*h,t[4]=-p,t[8]=u*h,t[1]=d*p+S,t[5]=a*h,t[9]=f*p-y,t[2]=y*p-f,t[6]=o*h,t[10]=S*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tg,e,Ag)}lookAt(e,t,n){let s=this.elements;return ki.subVectors(e,t),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),ar.crossVectors(n,ki),ar.lengthSq()===0&&(Math.abs(n.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),ar.crossVectors(n,ki)),ar.normalize(),Yl.crossVectors(ki,ar),s[0]=ar.x,s[4]=Yl.x,s[8]=ki.x,s[1]=ar.y,s[5]=Yl.y,s[9]=ki.y,s[2]=ar.z,s[6]=Yl.z,s[10]=ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],u=n[12],h=n[1],p=n[5],d=n[9],f=n[13],y=n[2],S=n[6],v=n[10],m=n[14],L=n[3],A=n[7],E=n[11],z=n[15],U=s[0],B=s[4],X=s[8],R=s[12],w=s[1],C=s[5],he=s[9],te=s[13],ie=s[2],me=s[6],q=s[10],Se=s[14],j=s[3],De=s[7],Ue=s[11],ct=s[15];return r[0]=a*U+o*w+c*ie+u*j,r[4]=a*B+o*C+c*me+u*De,r[8]=a*X+o*he+c*q+u*Ue,r[12]=a*R+o*te+c*Se+u*ct,r[1]=h*U+p*w+d*ie+f*j,r[5]=h*B+p*C+d*me+f*De,r[9]=h*X+p*he+d*q+f*Ue,r[13]=h*R+p*te+d*Se+f*ct,r[2]=y*U+S*w+v*ie+m*j,r[6]=y*B+S*C+v*me+m*De,r[10]=y*X+S*he+v*q+m*Ue,r[14]=y*R+S*te+v*Se+m*ct,r[3]=L*U+A*w+E*ie+z*j,r[7]=L*B+A*C+E*me+z*De,r[11]=L*X+A*he+E*q+z*Ue,r[15]=L*R+A*te+E*Se+z*ct,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],u=e[13],h=e[2],p=e[6],d=e[10],f=e[14],y=e[3],S=e[7],v=e[11],m=e[15];return y*(+r*c*p-s*u*p-r*o*d+n*u*d+s*o*f-n*c*f)+S*(+t*c*f-t*u*d+r*a*d-s*a*f+s*u*h-r*c*h)+v*(+t*u*p-t*o*f-r*a*p+n*a*f+r*o*h-n*u*h)+m*(-s*o*h-t*c*p+t*o*d+s*a*p-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],h=e[8],p=e[9],d=e[10],f=e[11],y=e[12],S=e[13],v=e[14],m=e[15],L=p*v*u-S*d*u+S*c*f-o*v*f-p*c*m+o*d*m,A=y*d*u-h*v*u-y*c*f+a*v*f+h*c*m-a*d*m,E=h*S*u-y*p*u+y*o*f-a*S*f-h*o*m+a*p*m,z=y*p*c-h*S*c-y*o*d+a*S*d+h*o*v-a*p*v,U=t*L+n*A+s*E+r*z;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=L*B,e[1]=(S*d*r-p*v*r-S*s*f+n*v*f+p*s*m-n*d*m)*B,e[2]=(o*v*r-S*c*r+S*s*u-n*v*u-o*s*m+n*c*m)*B,e[3]=(p*c*r-o*d*r-p*s*u+n*d*u+o*s*f-n*c*f)*B,e[4]=A*B,e[5]=(h*v*r-y*d*r+y*s*f-t*v*f-h*s*m+t*d*m)*B,e[6]=(y*c*r-a*v*r-y*s*u+t*v*u+a*s*m-t*c*m)*B,e[7]=(a*d*r-h*c*r+h*s*u-t*d*u-a*s*f+t*c*f)*B,e[8]=E*B,e[9]=(y*p*r-h*S*r-y*n*f+t*S*f+h*n*m-t*p*m)*B,e[10]=(a*S*r-y*o*r+y*n*u-t*S*u-a*n*m+t*o*m)*B,e[11]=(h*o*r-a*p*r-h*n*u+t*p*u+a*n*f-t*o*f)*B,e[12]=z*B,e[13]=(h*S*s-y*p*s+y*n*d-t*S*d-h*n*v+t*p*v)*B,e[14]=(y*o*s-a*S*s-y*n*c+t*S*c+a*n*v-t*o*v)*B,e[15]=(a*p*s-h*o*s+h*n*c-t*p*c-a*n*d+t*o*d)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*c,u*c+s*o,0,u*o+s*c,h*o+n,h*c-s*a,0,u*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,u=r+r,h=a+a,p=o+o,d=r*u,f=r*h,y=r*p,S=a*h,v=a*p,m=o*p,L=c*u,A=c*h,E=c*p,z=n.x,U=n.y,B=n.z;return s[0]=(1-(S+m))*z,s[1]=(f+E)*z,s[2]=(y-A)*z,s[3]=0,s[4]=(f-E)*U,s[5]=(1-(d+m))*U,s[6]=(v+L)*U,s[7]=0,s[8]=(y+A)*B,s[9]=(v-L)*B,s[10]=(1-(d+S))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Sa.set(s[0],s[1],s[2]).length(),a=Sa.set(s[4],s[5],s[6]).length(),o=Sa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],rs.copy(this);let u=1/r,h=1/a,p=1/o;return rs.elements[0]*=u,rs.elements[1]*=u,rs.elements[2]*=u,rs.elements[4]*=h,rs.elements[5]*=h,rs.elements[6]*=h,rs.elements[8]*=p,rs.elements[9]*=p,rs.elements[10]*=p,t.setFromRotationMatrix(rs),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=xs){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),f,y;if(o===xs)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Do)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=xs){let c=this.elements,u=1/(t-e),h=1/(n-s),p=1/(a-r),d=(t+e)*u,f=(n+s)*h,y,S;if(o===xs)y=(a+r)*p,S=-2*p;else if(o===Do)y=r*p,S=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=S,c[14]=-y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sa=new H,rs=new zn,Tg=new H(0,0,0),Ag=new H(1,1,1),ar=new H,Yl=new H,ki=new H,zp=new zn,kp=new Qn,Ki=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],u=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-un(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kp.setFromEuler(this),this.setFromQuaternion(kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rg=0,Hp=new H,wa=new Qn,Fs=new zn,Kl=new H,To=new H,Cg=new H,Pg=new Qn,Vp=new H(1,0,0),Gp=new H(0,1,0),Wp=new H(0,0,1),qp={type:"added"},Ig={type:"removed"},Ea={type:"childadded",child:null},mf={type:"childremoved",child:null},Li=class i extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Ki,n=new Qn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zn},normalMatrix:{value:new Jt}}),this.matrix=new zn,this.matrixWorld=new zn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.multiply(wa),this}rotateOnWorldAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.premultiply(wa),this}rotateX(e){return this.rotateOnAxis(Vp,e)}rotateY(e){return this.rotateOnAxis(Gp,e)}rotateZ(e){return this.rotateOnAxis(Wp,e)}translateOnAxis(e,t){return Hp.copy(e).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vp,e)}translateY(e){return this.translateOnAxis(Gp,e)}translateZ(e){return this.translateOnAxis(Wp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kl.copy(e):Kl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(To,Kl,this.up):Fs.lookAt(Kl,To,this.up),this.quaternion.setFromRotationMatrix(Fs),s&&(Fs.extractRotation(s.matrixWorld),wa.setFromRotationMatrix(Fs),this.quaternion.premultiply(wa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qp),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ig),mf.child=e,this.dispatchEvent(mf),mf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qp),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,Cg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){let p=c[u];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),u=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),f=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let c=[];for(let u in o){let h=o[u];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Li.DEFAULT_UP=new H(0,1,0);Li.DEFAULT_MATRIX_AUTO_UPDATE=!0;Li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var as=new H,Ns=new H,gf=new H,Bs=new H,Ta=new H,Aa=new H,Xp=new H,vf=new H,xf=new H,_f=new H,yf=new Rn,Mf=new Rn,bf=new Rn,cr=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),as.subVectors(e,t),s.cross(as);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){as.subVectors(s,t),Ns.subVectors(n,t),gf.subVectors(e,t);let a=as.dot(as),o=as.dot(Ns),c=as.dot(gf),u=Ns.dot(Ns),h=Ns.dot(gf),p=a*u-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(u*c-o*h)*d,y=(a*h-o*c)*d;return r.set(1-f-y,y,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Bs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bs.x),c.addScaledVector(a,Bs.y),c.addScaledVector(o,Bs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return yf.setScalar(0),Mf.setScalar(0),bf.setScalar(0),yf.fromBufferAttribute(e,t),Mf.fromBufferAttribute(e,n),bf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yf,r.x),a.addScaledVector(Mf,r.y),a.addScaledVector(bf,r.z),a}static isFrontFacing(e,t,n,s){return as.subVectors(n,t),Ns.subVectors(e,t),as.cross(Ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return as.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),as.cross(Ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ta.subVectors(s,n),Aa.subVectors(r,n),vf.subVectors(e,n);let c=Ta.dot(vf),u=Aa.dot(vf);if(c<=0&&u<=0)return t.copy(n);xf.subVectors(e,s);let h=Ta.dot(xf),p=Aa.dot(xf);if(h>=0&&p<=h)return t.copy(s);let d=c*p-h*u;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ta,a);_f.subVectors(e,r);let f=Ta.dot(_f),y=Aa.dot(_f);if(y>=0&&f<=y)return t.copy(r);let S=f*u-c*y;if(S<=0&&u>=0&&y<=0)return o=u/(u-y),t.copy(n).addScaledVector(Aa,o);let v=h*y-f*p;if(v<=0&&p-h>=0&&f-y>=0)return Xp.subVectors(r,s),o=(p-h)/(p-h+(f-y)),t.copy(s).addScaledVector(Xp,o);let m=1/(v+S+d);return a=S*m,o=d*m,t.copy(n).addScaledVector(Ta,a).addScaledVector(Aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},$l={h:0,s:0,l:0};function Sf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=gn.workingColorSpace){return this.r=e,this.g=t,this.b=n,gn.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=gn.workingColorSpace){if(e=Mg(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sf(a,r,e+1/3),this.g=Sf(a,r,e),this.b=Sf(a,r,e-1/3)}return gn.toWorkingColorSpace(this,s),this}setStyle(e,t=di){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=di){let n=Km[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=di){return gn.fromWorkingColorSpace(_i.copy(this),e),Math.round(un(_i.r*255,0,255))*65536+Math.round(un(_i.g*255,0,255))*256+Math.round(un(_i.b*255,0,255))}getHexString(e=di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gn.workingColorSpace){gn.fromWorkingColorSpace(_i.copy(this),t);let n=_i.r,s=_i.g,r=_i.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,u,h=(o+a)/2;if(o===a)c=0,u=0;else{let p=a-o;switch(u=h<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return e.h=c,e.s=u,e.l=h,e}getRGB(e,t=gn.workingColorSpace){return gn.fromWorkingColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=di){gn.fromWorkingColorSpace(_i.copy(this),e);let t=_i.r,n=_i.g,s=_i.b;return e!==di?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(or),e.getHSL($l);let n=af(or.h,$l.h,t),s=af(or.s,$l.s,t),r=af(or.l,$l.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new qt;qt.NAMES=Km;var Lg=0,ks=class extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=qa(),this.name="",this.type="Material",this.blending=Fr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=Ua,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fr&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==hr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},kr=class extends ks{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jn=new H,Jl=new Te,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ff,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jl.fromBufferAttribute(this,t),Jl.applyMatrix3(e),this.setXY(t,Jl.x,Jl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix3(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=So(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ii(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=So(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ii(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=So(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ii(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=So(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ii(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=So(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ii(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ii(t,this.array),n=Ii(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ii(t,this.array),n=Ii(n,this.array),s=Ii(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ii(t,this.array),n=Ii(n,this.array),s=Ii(s,this.array),r=Ii(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ff&&(e.usage=this.usage),e}};var No=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bo=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Nn=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dg=0,Zi=new zn,wf=new Li,Ra=new H,Hi=new fr,Ao=new fr,fi=new H,Dn=class i extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(od(e)?Bo:No)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zi.makeRotationFromQuaternion(e),this.applyMatrix4(Zi),this}rotateX(e){return Zi.makeRotationX(e),this.applyMatrix4(Zi),this}rotateY(e){return Zi.makeRotationY(e),this.applyMatrix4(Zi),this}rotateZ(e){return Zi.makeRotationZ(e),this.applyMatrix4(Zi),this}translate(e,t,n){return Zi.makeTranslation(e,t,n),this.applyMatrix4(Zi),this}scale(e,t,n){return Zi.makeScale(e,t,n),this.applyMatrix4(Zi),this}lookAt(e){return wf.lookAt(e),wf.updateMatrix(),this.applyMatrix4(wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hi.setFromBufferAttribute(r),this.morphTargetsRelative?(fi.addVectors(this.boundingBox.min,Hi.min),this.boundingBox.expandByPoint(fi),fi.addVectors(this.boundingBox.max,Hi.max),this.boundingBox.expandByPoint(fi)):(this.boundingBox.expandByPoint(Hi.min),this.boundingBox.expandByPoint(Hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Hi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ao.setFromBufferAttribute(o),this.morphTargetsRelative?(fi.addVectors(Hi.min,Ao.min),Hi.expandByPoint(fi),fi.addVectors(Hi.max,Ao.max),Hi.expandByPoint(fi)):(Hi.expandByPoint(Ao.min),Hi.expandByPoint(Ao.max))}Hi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)fi.fromBufferAttribute(o,u),c&&(Ra.fromBufferAttribute(e,u),fi.add(Ra)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let X=0;X<n.count;X++)o[X]=new H,c[X]=new H;let u=new H,h=new H,p=new H,d=new Te,f=new Te,y=new Te,S=new H,v=new H;function m(X,R,w){u.fromBufferAttribute(n,X),h.fromBufferAttribute(n,R),p.fromBufferAttribute(n,w),d.fromBufferAttribute(r,X),f.fromBufferAttribute(r,R),y.fromBufferAttribute(r,w),h.sub(u),p.sub(u),f.sub(d),y.sub(d);let C=1/(f.x*y.y-y.x*f.y);isFinite(C)&&(S.copy(h).multiplyScalar(y.y).addScaledVector(p,-f.y).multiplyScalar(C),v.copy(p).multiplyScalar(f.x).addScaledVector(h,-y.x).multiplyScalar(C),o[X].add(S),o[R].add(S),o[w].add(S),c[X].add(v),c[R].add(v),c[w].add(v))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let X=0,R=L.length;X<R;++X){let w=L[X],C=w.start,he=w.count;for(let te=C,ie=C+he;te<ie;te+=3)m(e.getX(te+0),e.getX(te+1),e.getX(te+2))}let A=new H,E=new H,z=new H,U=new H;function B(X){z.fromBufferAttribute(s,X),U.copy(z);let R=o[X];A.copy(R),A.sub(z.multiplyScalar(z.dot(R))).normalize(),E.crossVectors(U,R);let C=E.dot(c[X])<0?-1:1;a.setXYZW(X,A.x,A.y,A.z,C)}for(let X=0,R=L.length;X<R;++X){let w=L[X],C=w.start,he=w.count;for(let te=C,ie=C+he;te<ie;te+=3)B(e.getX(te+0)),B(e.getX(te+1)),B(e.getX(te+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,u=new H,h=new H,p=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let y=e.getX(d+0),S=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,v),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),o.add(h),c.add(h),u.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(o,c){let u=o.array,h=o.itemSize,p=o.normalized,d=new u.constructor(c.length*h),f=0,y=0;for(let S=0,v=c.length;S<v;S++){o.isInterleavedBufferAttribute?f=c[S]*o.data.stride+o.offset:f=c[S]*h;for(let m=0;m<h;m++)d[y++]=u[f++]}return new Ct(d,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],u=e(c,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let c=[],u=r[o];for(let h=0,p=u.length;h<p;h++){let d=u[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let u=n[c];e.data.attributes[c]=u.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],h=[];for(let p=0,d=u.length;p<d;p++){let f=u[p];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],p=r[u];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zp=new zn,Ir=new zr,Ql=new dr,Yp=new H,jl=new H,ec=new H,tc=new H,Ef=new H,nc=new H,Kp=new H,ic=new H,Sn=class extends Li{constructor(e=new Dn,t=new kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){nc.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let h=o[c],p=r[c];h!==0&&(Ef.fromBufferAttribute(p,e),a?nc.addScaledVector(Ef,h):nc.addScaledVector(Ef.sub(t),h))}t.add(nc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ql.copy(n.boundingSphere),Ql.applyMatrix4(r),Ir.copy(e.ray).recast(e.near),!(Ql.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(Ql,Yp)===null||Ir.origin.distanceToSquared(Yp)>(e.far-e.near)**2))&&(Zp.copy(r).invert(),Ir.copy(e.ray).applyMatrix4(Zp),!(n.boundingBox!==null&&Ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,S=d.length;y<S;y++){let v=d[y],m=a[v.materialIndex],L=Math.max(v.start,f.start),A=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let E=L,z=A;E<z;E+=3){let U=o.getX(E),B=o.getX(E+1),X=o.getX(E+2);s=sc(this,m,e,n,u,h,p,U,B,X),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let v=y,m=S;v<m;v+=3){let L=o.getX(v),A=o.getX(v+1),E=o.getX(v+2);s=sc(this,a,e,n,u,h,p,L,A,E),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,S=d.length;y<S;y++){let v=d[y],m=a[v.materialIndex],L=Math.max(v.start,f.start),A=Math.min(c.count,Math.min(v.start+v.count,f.start+f.count));for(let E=L,z=A;E<z;E+=3){let U=E,B=E+1,X=E+2;s=sc(this,m,e,n,u,h,p,U,B,X),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);for(let v=y,m=S;v<m;v+=3){let L=v,A=v+1,E=v+2;s=sc(this,a,e,n,u,h,p,L,A,E),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function Ug(i,e,t,n,s,r,a,o){let c;if(e.side===pi?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===os,o),c===null)return null;ic.copy(o),ic.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(ic);return u<t.near||u>t.far?null:{distance:u,point:ic.clone(),object:i}}function sc(i,e,t,n,s,r,a,o,c,u){i.getVertexPosition(o,jl),i.getVertexPosition(c,ec),i.getVertexPosition(u,tc);let h=Ug(i,e,t,n,jl,ec,tc,Kp);if(h){let p=new H;cr.getBarycoord(Kp,jl,ec,tc,p),s&&(h.uv=cr.getInterpolatedAttribute(s,o,c,u,p,new Te)),r&&(h.uv1=cr.getInterpolatedAttribute(r,o,c,u,p,new Te)),a&&(h.normal=cr.getInterpolatedAttribute(a,o,c,u,p,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:u,normal:new H,materialIndex:0};cr.getNormal(jl,ec,tc,d.normal),h.face=d,h.barycoord=p}return h}var Ba=class i extends Dn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],u=[],h=[],p=[],d=0,f=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Nn(u,3)),this.setAttribute("normal",new Nn(h,3)),this.setAttribute("uv",new Nn(p,2));function y(S,v,m,L,A,E,z,U,B,X,R){let w=E/B,C=z/X,he=E/2,te=z/2,ie=U/2,me=B+1,q=X+1,Se=0,j=0,De=new H;for(let Ue=0;Ue<q;Ue++){let ct=Ue*C-te;for(let Wt=0;Wt<me;Wt++){let _n=Wt*w-he;De[S]=_n*L,De[v]=ct*A,De[m]=ie,u.push(De.x,De.y,De.z),De[S]=0,De[v]=0,De[m]=U>0?1:-1,h.push(De.x,De.y,De.z),p.push(Wt/B),p.push(1-Ue/X),Se+=1}}for(let Ue=0;Ue<X;Ue++)for(let ct=0;ct<B;ct++){let Wt=d+ct+me*Ue,_n=d+ct+me*(Ue+1),fe=d+(ct+1)+me*(Ue+1),Re=d+(ct+1)+me*Ue;c.push(Wt,_n,Re),c.push(_n,fe,Re),j+=6}o.addGroup(f,j,R),f+=j,d+=Se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Si(i){let e={};for(let t=0;t<i.length;t++){let n=Yr(i[t]);for(let s in n)e[s]=n[s]}return e}function Fg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ld(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gn.workingColorSpace}var Ws={clone:Yr,merge:Si},Ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends ks{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ng,this.fragmentShader=Bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=Fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oo=class extends Li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zn,this.projectionMatrix=new zn,this.projectionMatrixInverse=new zn,this.coordinateSystem=xs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},lr=new H,$p=new Te,Jp=new Te,yi=class extends Oo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_c*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _c*2*Math.atan(Math.tan(rf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,$p,Jp),t.subVectors(Jp,$p)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rf*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/u,s*=a.width/c,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ca=-90,Pa=1,Sc=class extends Li{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yi(Ca,Pa,e,t);s.layers=this.layers,this.add(s);let r=new yi(Ca,Pa,e,t);r.layers=this.layers,this.add(r);let a=new yi(Ca,Pa,e,t);a.layers=this.layers,this.add(a);let o=new yi(Ca,Pa,e,t);o.layers=this.layers,this.add(o);let c=new yi(Ca,Pa,e,t);c.layers=this.layers,this.add(c);let u=new yi(Ca,Pa,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let u of t)this.remove(u);if(e===xs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,u,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(p,d,f),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},zo=class extends bi{constructor(e,t,n,s,r,a,o,c,u,h){e=e!==void 0?e:[],t=t!==void 0?t:Wr,super(e,t,n,s,r,a,o,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wc=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ba(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pi,blending:ls});r.uniforms.tEquirect.value=t;let a=new Sn(s,r),o=t.minFilter;return t.minFilter===xr&&(t.minFilter=Vi),new Sc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var ko=class extends Li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Oa=class extends bi{constructor(e=null,t=1,n=1,s,r,a,o,c,u=Mi,h=Mi,p,d){super(null,a,o,c,u,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tf=new H,Og=new H,zg=new Jt,Yi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tf.subVectors(n,t).cross(Og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Tf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zg.getNormalMatrix(e),s=this.coplanarPoint(Tf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Lr=new dr,rc=new H,Ho=class{constructor(e=new Yi,t=new Yi,n=new Yi,s=new Yi,r=new Yi,a=new Yi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xs){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],u=s[4],h=s[5],p=s[6],d=s[7],f=s[8],y=s[9],S=s[10],v=s[11],m=s[12],L=s[13],A=s[14],E=s[15];if(n[0].setComponents(c-r,d-u,v-f,E-m).normalize(),n[1].setComponents(c+r,d+u,v+f,E+m).normalize(),n[2].setComponents(c+a,d+h,v+y,E+L).normalize(),n[3].setComponents(c-a,d-h,v-y,E-L).normalize(),n[4].setComponents(c-o,d-p,v-S,E-A).normalize(),t===xs)n[5].setComponents(c+o,d+p,v+S,E+A).normalize();else if(t===Do)n[5].setComponents(o,p,S,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(rc.x=s.normal.x>0?e.max.x:e.min.x,rc.y=s.normal.y>0?e.max.y:e.min.y,rc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ec=class extends ks{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tc=new H,Ac=new H,Qp=new zn,Ro=new zr,ac=new dr,Af=new H,jp=new H,Rc=class extends Li{constructor(e=new Dn,t=new Ec){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Tc.fromBufferAttribute(t,s-1),Ac.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Tc.distanceTo(Ac);e.setAttribute("lineDistance",new Nn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;Qp.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(Qp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,u=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let S=f,v=y-1;S<v;S+=u){let m=h.getX(S),L=h.getX(S+1),A=oc(this,e,Ro,c,m,L);A&&t.push(A)}if(this.isLineLoop){let S=h.getX(y-1),v=h.getX(f),m=oc(this,e,Ro,c,S,v);m&&t.push(m)}}else{let f=Math.max(0,a.start),y=Math.min(d.count,a.start+a.count);for(let S=f,v=y-1;S<v;S+=u){let m=oc(this,e,Ro,c,S,S+1);m&&t.push(m)}if(this.isLineLoop){let S=oc(this,e,Ro,c,y-1,f);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function oc(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Tc.fromBufferAttribute(a,s),Ac.fromBufferAttribute(a,r),t.distanceSqToSegment(Tc,Ac,Af,jp)>n)return;Af.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Af);if(!(c<e.near||c>e.far))return{distance:c,point:jp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var em=new H,tm=new H,Hs=class extends Rc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)em.fromBufferAttribute(t,s),tm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+em.distanceTo(tm);e.setAttribute("lineDistance",new Nn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cc=class extends ks{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nm=new zn,Nf=new zr,lc=new dr,cc=new H,pr=class extends Li{constructor(e=new Dn,t=new Cc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(s),lc.radius+=r,e.ray.intersectsSphere(lc)===!1)return;nm.copy(s).invert(),Nf.copy(e.ray).applyMatrix4(nm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let y=d,S=f;y<S;y++){let v=u.getX(y);cc.fromBufferAttribute(p,v),im(cc,v,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let y=d,S=f;y<S;y++)cc.fromBufferAttribute(p,y),im(cc,y,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function im(i,e,t,n,s,r,a){let o=Nf.distanceSqToPoint(i);if(o<t){let c=new H;Nf.closestPointToPoint(i,c),c.applyMatrix4(n);let u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var _s=class extends Li{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vo=class extends bi{constructor(e,t,n,s,r,a,o,c,u){super(e,t,n,s,r,a,o,c,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Vi,this.magFilter=r!==void 0?r:Vi,this.generateMipmaps=!1;let h=this;function p(){h.needsUpdate=!0,e.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(p)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Go=class extends bi{constructor(e,t,n,s,r,a,o,c,u,h=Ur){if(h!==Ur&&h!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ur&&(n=_r),n===void 0&&h===Br&&(n=Xr),super(null,s,r,a,o,c,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Mi,this.minFilter=c!==void 0?c:Mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,u;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Te:new H);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new H,s=[],r=[],a=[],o=new H,c=new zn;for(let f=0;f<=e;f++){let y=f/e;s[f]=this.getTangentAt(y,new H)}r[0]=new H,a[0]=new H;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),d<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(un(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,y))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(un(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let y=1;y<=e;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],f*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},za=class extends Gi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=c-this.aX,f=u-this.aY;c=d*h-f*p+this.aX,u=d*p+f*h+this.aY}return n.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pc=class extends za{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,u){s(a,o,u*(o-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,u,h,p){let d=(a-r)/u-(o-r)/(u+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+p)+(c-o)/p;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var uc=new H,Rf=new cd,Cf=new cd,Pf=new cd,Ic=class extends Gi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(uc.subVectors(s[0],s[1]).add(s[0]),u=uc);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=uc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(p),f),S=Math.pow(p.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f);S<1e-4&&(S=1),y<1e-4&&(y=S),v<1e-4&&(v=S),Rf.initNonuniformCatmullRom(u.x,p.x,d.x,h.x,y,S,v),Cf.initNonuniformCatmullRom(u.y,p.y,d.y,h.y,y,S,v),Pf.initNonuniformCatmullRom(u.z,p.z,d.z,h.z,y,S,v)}else this.curveType==="catmullrom"&&(Rf.initCatmullRom(u.x,p.x,d.x,h.x,this.tension),Cf.initCatmullRom(u.y,p.y,d.y,h.y,this.tension),Pf.initCatmullRom(u.z,p.z,d.z,h.z,this.tension));return n.set(Rf.calc(c),Cf.calc(c),Pf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function kg(i,e){let t=1-i;return t*t*e}function Hg(i,e){return 2*(1-i)*i*e}function Vg(i,e){return i*i*e}function Co(i,e,t,n){return kg(i,e)+Hg(i,t)+Vg(i,n)}function Gg(i,e){let t=1-i;return t*t*t*e}function Wg(i,e){let t=1-i;return 3*t*t*i*e}function qg(i,e){return 3*(1-i)*i*i*e}function Xg(i,e){return i*i*i*e}function Po(i,e,t,n,s){return Gg(i,e)+Wg(i,t)+qg(i,n)+Xg(i,s)}var Wo=class extends Gi{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Po(e,s.x,r.x,a.x,o.x),Po(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lc=class extends Gi{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Po(e,s.x,r.x,a.x,o.x),Po(e,s.y,r.y,a.y,o.y),Po(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends Gi{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dc=class extends Gi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends Gi{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Co(e,s.x,r.x,a.x),Co(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uc=class extends Gi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Co(e,s.x,r.x,a.x),Co(e,s.y,r.y,a.y),Co(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends Gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(sm(o,c.x,u.x,h.x,p.x),sm(o,c.y,u.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},Bf=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:Ic,CubicBezierCurve:Wo,CubicBezierCurve3:Lc,EllipseCurve:za,LineCurve:qo,LineCurve3:Dc,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:Uc,SplineCurve:Zo}),Fc=class extends Gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),u=c===0?0:1-a/c;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let u=0;u<c.length;u++){let h=c[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Bf[s.type]().fromJSON(s))}return this}},Yo=class extends Fc{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qo(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Xo(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Wo(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let u=new za(e,t,n,s,r,a,o,c);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ka=class extends Yo{constructor(e){super(e),this.uuid=qa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Yo().fromJSON(s))}return this}},Zg={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$m(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,u,h,p,d,f;if(n&&(r=Qg(i,e,r,t)),i.length>80*t){o=u=i[0],c=h=i[1];for(let y=t;y<s;y+=t)p=i[y],d=i[y+1],p<o&&(o=p),d<c&&(c=d),p>u&&(u=p),d>h&&(h=d);f=Math.max(u-o,h-c),f=f!==0?32767/f:0}return Ko(r,a,t,o,c,f,0),a}};function $m(i,e,t,n,s){let r,a;if(s===cv(i,e,t,n)>0)for(r=e;r<t;r+=n)a=rm(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=rm(r,i[r],i[r+1],a);return a&&Gu(a,a.next)&&(Jo(a),a=a.next),a}function Hr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gu(t,t.next)||Hn(t.prev,t,t.next)===0)){if(Jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ko(i,e,t,n,s,r,a){if(!i)return;!a&&r&&iv(i,n,s,r);let o=i,c,u;for(;i.prev!==i.next;){if(c=i.prev,u=i.next,r?Kg(i,n,s,r):Yg(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),Jo(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=$g(Hr(i),e,t),Ko(i,e,t,n,s,r,2)):a===2&&Jg(i,e,t,n,s,r):Ko(Hr(i),e,t,n,s,r,1);break}}}function Yg(i){let e=i.prev,t=i,n=i.next;if(Hn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,p=o<c?o<u?o:u:c<u?c:u,d=s>r?s>a?s:a:r>a?r:a,f=o>c?o>u?o:u:c>u?c:u,y=n.next;for(;y!==e;){if(y.x>=h&&y.x<=d&&y.y>=p&&y.y<=f&&Ia(s,o,r,c,a,u,y.x,y.y)&&Hn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Kg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Hn(s,r,a)>=0)return!1;let o=s.x,c=r.x,u=a.x,h=s.y,p=r.y,d=a.y,f=o<c?o<u?o:u:c<u?c:u,y=h<p?h<d?h:d:p<d?p:d,S=o>c?o>u?o:u:c>u?c:u,v=h>p?h>d?h:d:p>d?p:d,m=Of(f,y,e,t,n),L=Of(S,v,e,t,n),A=i.prevZ,E=i.nextZ;for(;A&&A.z>=m&&E&&E.z<=L;){if(A.x>=f&&A.x<=S&&A.y>=y&&A.y<=v&&A!==s&&A!==a&&Ia(o,h,c,p,u,d,A.x,A.y)&&Hn(A.prev,A,A.next)>=0||(A=A.prevZ,E.x>=f&&E.x<=S&&E.y>=y&&E.y<=v&&E!==s&&E!==a&&Ia(o,h,c,p,u,d,E.x,E.y)&&Hn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;A&&A.z>=m;){if(A.x>=f&&A.x<=S&&A.y>=y&&A.y<=v&&A!==s&&A!==a&&Ia(o,h,c,p,u,d,A.x,A.y)&&Hn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;E&&E.z<=L;){if(E.x>=f&&E.x<=S&&E.y>=y&&E.y<=v&&E!==s&&E!==a&&Ia(o,h,c,p,u,d,E.x,E.y)&&Hn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function $g(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Gu(s,r)&&Jm(s,n,n.next,r)&&$o(s,r)&&$o(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Jo(n),Jo(n.next),n=i=r),n=n.next}while(n!==i);return Hr(n)}function Jg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&av(a,o)){let c=Qm(a,o);a=Hr(a,a.next),c=Hr(c,c.next),Ko(a,e,t,n,s,r,0),Ko(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Qg(i,e,t,n){let s=[],r,a,o,c,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,u=$m(i,o,c,n,!1),u===u.next&&(u.steiner=!0),s.push(rv(u));for(s.sort(jg),r=0;r<s.length;r++)t=ev(s[r],t);return t}function jg(i,e){return i.x-e.x}function ev(i,e){let t=tv(i,e);if(!t)return e;let n=Qm(t,i);return Hr(n,n.next),Hr(t,t.next)}function tv(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,u=s.y,h=1/0,p;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Ia(a<u?r:n,a,c,u,a<u?n:r,a,t.x,t.y)&&(p=Math.abs(a-t.y)/(r-t.x),$o(t,i)&&(p<h||p===h&&(t.x>s.x||t.x===s.x&&nv(s,t)))&&(s=t,h=p)),t=t.next;while(t!==o);return s}function nv(i,e){return Hn(i.prev,i,e.prev)<0&&Hn(e.next,i,i.next)<0}function iv(i,e,t,n){let s=i;do s.z===0&&(s.z=Of(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sv(s)}function sv(i){let e,t,n,s,r,a,o,c,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(c=u;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function Of(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function rv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ia(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function av(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ov(i,e)&&($o(i,e)&&$o(e,i)&&lv(i,e)&&(Hn(i.prev,i,e.prev)||Hn(i,e.prev,e))||Gu(i,e)&&Hn(i.prev,i,i.next)>0&&Hn(e.prev,e,e.next)>0)}function Hn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gu(i,e){return i.x===e.x&&i.y===e.y}function Jm(i,e,t,n){let s=fc(Hn(i,e,t)),r=fc(Hn(i,e,n)),a=fc(Hn(t,n,i)),o=fc(Hn(t,n,e));return!!(s!==r&&a!==o||s===0&&hc(i,t,e)||r===0&&hc(i,n,e)||a===0&&hc(t,i,n)||o===0&&hc(t,e,n))}function hc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fc(i){return i>0?1:i<0?-1:0}function ov(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Jm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $o(i,e){return Hn(i.prev,i,i.next)<0?Hn(i,e,i.next)>=0&&Hn(i,i.prev,e)>=0:Hn(i,e,i.prev)<0||Hn(i,i.next,e)<0}function lv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qm(i,e){let t=new zf(i.i,i.x,i.y),n=new zf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rm(i,e,t,n){let s=new zf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zf(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function cv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Da=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];am(e),om(n,e);let a=e.length;t.forEach(am);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,om(n,t[c]);let o=Zg.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function am(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function om(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qo=class i extends Dn{constructor(e=new ka([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let u=e[o];a(u)}this.setAttribute("position",new Nn(s,3)),this.setAttribute("uv",new Nn(r,2)),this.computeVertexNormals();function a(o){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,L=t.UVGenerator!==void 0?t.UVGenerator:uv,A,E=!1,z,U,B,X;m&&(A=m.getSpacedPoints(h),E=!0,d=!1,z=m.computeFrenetFrames(h,!1),U=new H,B=new H,X=new H),d||(v=0,f=0,y=0,S=0);let R=o.extractPoints(u),w=R.shape,C=R.holes;if(!Da.isClockWise(w)){w=w.reverse();for(let ge=0,Me=C.length;ge<Me;ge++){let I=C[ge];Da.isClockWise(I)&&(C[ge]=I.reverse())}}let te=Da.triangulateShape(w,C),ie=w;for(let ge=0,Me=C.length;ge<Me;ge++){let I=C[ge];w=w.concat(I)}function me(ge,Me,I){return Me||console.error("THREE.ExtrudeGeometry: vec does not exist"),ge.clone().addScaledVector(Me,I)}let q=w.length,Se=te.length;function j(ge,Me,I){let vt,_e,Oe,Ae=ge.x-Me.x,It=ge.y-Me.y,et=I.x-ge.x,T=I.y-ge.y,M=Ae*Ae+It*It,Z=Ae*T-It*et;if(Math.abs(Z)>Number.EPSILON){let le=Math.sqrt(M),ve=Math.sqrt(et*et+T*T),ce=Me.x-It/le,ft=Me.y+Ae/le,Pe=I.x-T/ve,at=I.y+et/ve,nn=((Pe-ce)*T-(at-ft)*et)/(Ae*T-It*et);vt=ce+Ae*nn-ge.x,_e=ft+It*nn-ge.y;let xe=vt*vt+_e*_e;if(xe<=2)return new Te(vt,_e);Oe=Math.sqrt(xe/2)}else{let le=!1;Ae>Number.EPSILON?et>Number.EPSILON&&(le=!0):Ae<-Number.EPSILON?et<-Number.EPSILON&&(le=!0):Math.sign(It)===Math.sign(T)&&(le=!0),le?(vt=-It,_e=Ae,Oe=Math.sqrt(M)):(vt=Ae,_e=It,Oe=Math.sqrt(M/2))}return new Te(vt/Oe,_e/Oe)}let De=[];for(let ge=0,Me=ie.length,I=Me-1,vt=ge+1;ge<Me;ge++,I++,vt++)I===Me&&(I=0),vt===Me&&(vt=0),De[ge]=j(ie[ge],ie[I],ie[vt]);let Ue=[],ct,Wt=De.concat();for(let ge=0,Me=C.length;ge<Me;ge++){let I=C[ge];ct=[];for(let vt=0,_e=I.length,Oe=_e-1,Ae=vt+1;vt<_e;vt++,Oe++,Ae++)Oe===_e&&(Oe=0),Ae===_e&&(Ae=0),ct[vt]=j(I[vt],I[Oe],I[Ae]);Ue.push(ct),Wt=Wt.concat(ct)}for(let ge=0;ge<v;ge++){let Me=ge/v,I=f*Math.cos(Me*Math.PI/2),vt=y*Math.sin(Me*Math.PI/2)+S;for(let _e=0,Oe=ie.length;_e<Oe;_e++){let Ae=me(ie[_e],De[_e],vt);ye(Ae.x,Ae.y,-I)}for(let _e=0,Oe=C.length;_e<Oe;_e++){let Ae=C[_e];ct=Ue[_e];for(let It=0,et=Ae.length;It<et;It++){let T=me(Ae[It],ct[It],vt);ye(T.x,T.y,-I)}}}let _n=y+S;for(let ge=0;ge<q;ge++){let Me=d?me(w[ge],Wt[ge],_n):w[ge];E?(B.copy(z.normals[0]).multiplyScalar(Me.x),U.copy(z.binormals[0]).multiplyScalar(Me.y),X.copy(A[0]).add(B).add(U),ye(X.x,X.y,X.z)):ye(Me.x,Me.y,0)}for(let ge=1;ge<=h;ge++)for(let Me=0;Me<q;Me++){let I=d?me(w[Me],Wt[Me],_n):w[Me];E?(B.copy(z.normals[ge]).multiplyScalar(I.x),U.copy(z.binormals[ge]).multiplyScalar(I.y),X.copy(A[ge]).add(B).add(U),ye(X.x,X.y,X.z)):ye(I.x,I.y,p/h*ge)}for(let ge=v-1;ge>=0;ge--){let Me=ge/v,I=f*Math.cos(Me*Math.PI/2),vt=y*Math.sin(Me*Math.PI/2)+S;for(let _e=0,Oe=ie.length;_e<Oe;_e++){let Ae=me(ie[_e],De[_e],vt);ye(Ae.x,Ae.y,p+I)}for(let _e=0,Oe=C.length;_e<Oe;_e++){let Ae=C[_e];ct=Ue[_e];for(let It=0,et=Ae.length;It<et;It++){let T=me(Ae[It],ct[It],vt);E?ye(T.x,T.y+A[h-1].y,A[h-1].x+I):ye(T.x,T.y,p+I)}}}fe(),Re();function fe(){let ge=s.length/3;if(d){let Me=0,I=q*Me;for(let vt=0;vt<Se;vt++){let _e=te[vt];ot(_e[2]+I,_e[1]+I,_e[0]+I)}Me=h+v*2,I=q*Me;for(let vt=0;vt<Se;vt++){let _e=te[vt];ot(_e[0]+I,_e[1]+I,_e[2]+I)}}else{for(let Me=0;Me<Se;Me++){let I=te[Me];ot(I[2],I[1],I[0])}for(let Me=0;Me<Se;Me++){let I=te[Me];ot(I[0]+q*h,I[1]+q*h,I[2]+q*h)}}n.addGroup(ge,s.length/3-ge,0)}function Re(){let ge=s.length/3,Me=0;mt(ie,Me),Me+=ie.length;for(let I=0,vt=C.length;I<vt;I++){let _e=C[I];mt(_e,Me),Me+=_e.length}n.addGroup(ge,s.length/3-ge,1)}function mt(ge,Me){let I=ge.length;for(;--I>=0;){let vt=I,_e=I-1;_e<0&&(_e=ge.length-1);for(let Oe=0,Ae=h+v*2;Oe<Ae;Oe++){let It=q*Oe,et=q*(Oe+1),T=Me+vt+It,M=Me+_e+It,Z=Me+_e+et,le=Me+vt+et;gt(T,M,Z,le)}}}function ye(ge,Me,I){c.push(ge),c.push(Me),c.push(I)}function ot(ge,Me,I){Pt(ge),Pt(Me),Pt(I);let vt=s.length/3,_e=L.generateTopUV(n,s,vt-3,vt-2,vt-1);Ft(_e[0]),Ft(_e[1]),Ft(_e[2])}function gt(ge,Me,I,vt){Pt(ge),Pt(Me),Pt(vt),Pt(Me),Pt(I),Pt(vt);let _e=s.length/3,Oe=L.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);Ft(Oe[0]),Ft(Oe[1]),Ft(Oe[3]),Ft(Oe[1]),Ft(Oe[2]),Ft(Oe[3])}function Pt(ge){s.push(c[ge*3+0]),s.push(c[ge*3+1]),s.push(c[ge*3+2])}function Ft(ge){r.push(ge.x),r.push(ge.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bf[s.type]().fromJSON(s)),new i(n,e.options)}},uv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new Te(r,a),new Te(o,c),new Te(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],u=e[n*3],h=e[n*3+1],p=e[n*3+2],d=e[s*3],f=e[s*3+1],y=e[s*3+2],S=e[r*3],v=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new Te(a,1-c),new Te(u,1-p),new Te(d,1-y),new Te(S,1-m)]:[new Te(o,1-c),new Te(h,1-p),new Te(f,1-y),new Te(v,1-m)]}};function hv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Di=class i extends Dn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),u=o+1,h=c+1,p=e/o,d=t/c,f=[],y=[],S=[],v=[];for(let m=0;m<h;m++){let L=m*d-a;for(let A=0;A<u;A++){let E=A*p-r;y.push(E,-L,0),S.push(0,0,1),v.push(A/o),v.push(1-m/c)}}for(let m=0;m<c;m++)for(let L=0;L<o;L++){let A=L+u*m,E=L+u*(m+1),z=L+1+u*(m+1),U=L+1+u*m;f.push(A,E,U),f.push(E,z,U)}this.setIndex(f),this.setAttribute("position",new Nn(y,3)),this.setAttribute("normal",new Nn(S,3)),this.setAttribute("uv",new Nn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var jo=class i extends Dn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),u=0,h=[],p=new H,d=new H,f=[],y=[],S=[],v=[];for(let m=0;m<=n;m++){let L=[],A=m/n,E=0;m===0&&a===0?E=.5/t:m===n&&c===Math.PI&&(E=-.5/t);for(let z=0;z<=t;z++){let U=z/t;p.x=-e*Math.cos(s+U*r)*Math.sin(a+A*o),p.y=e*Math.cos(a+A*o),p.z=e*Math.sin(s+U*r)*Math.sin(a+A*o),y.push(p.x,p.y,p.z),d.copy(p).normalize(),S.push(d.x,d.y,d.z),v.push(U+E,1-A),L.push(u++)}h.push(L)}for(let m=0;m<n;m++)for(let L=0;L<t;L++){let A=h[m][L+1],E=h[m][L],z=h[m+1][L],U=h[m+1][L+1];(m!==0||a>0)&&f.push(A,E,U),(m!==n-1||c<Math.PI)&&f.push(E,z,U)}this.setIndex(f),this.setAttribute("position",new Nn(y,3)),this.setAttribute("normal",new Nn(S,3)),this.setAttribute("uv",new Nn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var el=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Nc=class extends ks{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bc=class extends ks{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oc=class extends Vr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:If,endingEnd:If}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lf:r=e,o=2*t-n;break;case Df:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lf:a=e,c=2*n-t;break;case Df:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,y=(n-t)/(s-t),S=y*y,v=S*y,m=-d*v+2*d*S-d*y,L=(1+d)*v+(-1.5-2*d)*S+(-.5+d)*y+1,A=(-1-f)*v+(1.5+f)*S+.5*y,E=f*v-f*S;for(let z=0;z!==o;++z)r[z]=m*a[h+z]+L*a[u+z]+A*a[c+z]+E*a[p+z];return r}},zc=class extends Vr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,h=(n-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[u+d]*p+a[c+d]*h;return r}},kc=class extends Vr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$i=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dc(t,this.TimeBufferType),this.values=dc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dc(e.times,Array),values:dc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Io:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&fv(s))for(let o=0,c=s.length;o!==c;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)c=!0;else{let p=o*n,d=p-n,f=p+n;for(let y=0;y!==n;++y){let S=t[p+y];if(S!==t[d+y]||S!==t[f+y]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[p+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,u=0;u!==n;++u)t[c+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};$i.prototype.TimeBufferType=Float32Array;$i.prototype.ValueBufferType=Float32Array;$i.prototype.DefaultInterpolation=xc;var mr=class extends $i{constructor(e,t,n){super(e,t,n)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Io;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends $i{};Hc.prototype.ValueTypeName="color";var Vc=class extends $i{};Vc.prototype.ValueTypeName="number";var Gc=class extends Vr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)Qn.slerpFlat(r,0,a,u-o,a,u,c);return r}},tl=class extends $i{InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}};tl.prototype.ValueTypeName="quaternion";tl.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends $i{constructor(e,t,n){super(e,t,n)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Io;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends $i{};Wc.prototype.ValueTypeName="vector";var kf={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},qc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return u.push(h,p),this},this.removeHandler=function(h){let p=u.indexOf(h);return p!==-1&&u.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=u.length;p<d;p+=2){let f=u[p],y=u[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null}}},jm=new qc,Ha=class{constructor(e){this.manager=e!==void 0?e:jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xc=class extends Ha{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=kf.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Fa("img");function c(){h(),kf.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(p){h(),s&&s(p),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var nl=class extends Ha{constructor(e){super(e)}load(e,t,n,s){let r=new bi,a=new Xc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Va=class extends Oo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Zc=class extends yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Gr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=lm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function lm(){return performance.now()}var ud="\\[\\]\\.:\\/",dv=new RegExp("["+ud+"]","g"),hd="[^"+ud+"]",pv="[^"+ud.replace("\\.","")+"]",mv=/((?:WC+[\/:])*)/.source.replace("WC",hd),gv=/(WCOD+)?/.source.replace("WCOD",pv),vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),xv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),_v=new RegExp("^"+mv+gv+vv+xv+"$"),yv=["material","materials","bones","map"],Hf=class{constructor(e,t,n){let s=n||Fn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Fn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dv,"")}static parseTrackName(e){let t=_v.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fn.Composite=Hf;Fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fn.prototype.GetterByBindingType=[Fn.prototype._getValue_direct,Fn.prototype._getValue_array,Fn.prototype._getValue_arrayElement,Fn.prototype._getValue_toArray];Fn.prototype.SetterByBindingTypeAndVersioning=[[Fn.prototype._setValue_direct,Fn.prototype._setValue_direct_setNeedsUpdate,Fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fn.prototype._setValue_array,Fn.prototype._setValue_array_setNeedsUpdate,Fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fn.prototype._setValue_arrayElement,Fn.prototype._setValue_arrayElement_setNeedsUpdate,Fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fn.prototype._setValue_fromArray,Fn.prototype._setValue_fromArray_setNeedsUpdate,Fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fM=new Float32Array(1);var cm=new zn,il=class{constructor(e,t,n=0,s=1/0){this.ray=new zr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cm),this}intersectObject(e,t=!0,n=[]){return Vf(e,this,n,t),n.sort(um),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Vf(e[s],this,n,t);return n.sort(um),n}};function um(i,e){return i.distance-e.distance}function Vf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Vf(r[a],e,t,!0)}}function fd(i,e,t,n){let s=Mv(n);switch(t){case Qf:return i*e;case ed:return i*e;case td:return i*e*2;case nd:return i*e/s.components*s.byteLength;case pu:return i*e/s.components*s.byteLength;case id:return i*e*2/s.components*s.byteLength;case mu:return i*e*2/s.components*s.byteLength;case jf:return i*e*3/s.components*s.byteLength;case Ui:return i*e*4/s.components*s.byteLength;case gu:return i*e*4/s.components*s.byteLength;case al:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xu:case yu:return Math.max(i,16)*Math.max(e,8)/4;case vu:case _u:return Math.max(i,8)*Math.max(e,8)/2;case Mu:case bu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Au:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Du:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ul:case Ou:case zu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sd:case ku:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hu:case Vu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mv(i){switch(i){case Ms:case Kf:return{byteLength:1,components:1};case Wa:case $f:case Ci:return{byteLength:2,components:1};case fu:case du:return{byteLength:2,components:4};case _r:case hu:case Ji:return{byteLength:4,components:1};case Jf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function S0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sv(i){let e=new WeakMap;function t(o,c){let u=o.array,h=o.usage,p=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,c,u){let h=c.array,p=c.updateRanges;if(i.bindBuffer(u,o),p.length===0)i.bufferSubData(u,0,h);else{p.sort((f,y)=>f.start-y.start);let d=0;for(let f=1;f<p.length;f++){let y=p[d],S=p[f];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++d,p[d]=S)}p.length=d+1;for(let f=0,y=p.length;f<y;f++){let S=p[f];i.bufferSubData(u,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:s,remove:r,update:a}}var wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ev=`#ifdef USE_ALPHAHASH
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
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Av=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pv=`#ifdef USE_AOMAP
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
#endif`,Iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lv=`#ifdef USE_BATCHING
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
#endif`,Dv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bv=`#ifdef USE_IRIDESCENCE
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
#endif`,Ov=`#ifdef USE_BUMPMAP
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zv=`#define PI 3.141592653589793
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
} // validated`,Yv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kv=`vec3 transformedNormal = objectNormal;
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
#endif`,$v=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hx=`#ifdef USE_GRADIENTMAP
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
}`,fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mx=`uniform bool receiveShadow;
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
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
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
#endif`,bx=`struct PhysicalMaterial {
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
}`,Sx=`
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ax=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dx=`#if defined( USE_POINTS_UV )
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
#endif`,Ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`#ifdef USE_MORPHTARGETS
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
#endif`,kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xx=`#ifdef USE_NORMALMAP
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
#endif`,Zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,c_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,h_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,d_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w_=`uniform sampler2D t2D;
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,P_=`#if DEPTH_PACKING == 3200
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
}`,I_=`#define DISTANCE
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
}`,L_=`#define DISTANCE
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`uniform float scale;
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
}`,N_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,O_=`uniform vec3 diffuse;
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
}`,z_=`#define LAMBERT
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
}`,k_=`#define LAMBERT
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
}`,H_=`#define MATCAP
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
}`,V_=`#define MATCAP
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
}`,G_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,q_=`#define PHONG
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
}`,X_=`#define PHONG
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
}`,Z_=`#define STANDARD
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
}`,Y_=`#define STANDARD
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
}`,K_=`#define TOON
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
}`,$_=`#define TOON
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
}`,J_=`uniform float size;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,ey=`uniform vec3 color;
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
}`,ty=`uniform float rotation;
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
}`,ny=`uniform vec3 diffuse;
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
}`,rn={alphahash_fragment:wv,alphahash_pars_fragment:Ev,alphamap_fragment:Tv,alphamap_pars_fragment:Av,alphatest_fragment:Rv,alphatest_pars_fragment:Cv,aomap_fragment:Pv,aomap_pars_fragment:Iv,batching_pars_vertex:Lv,batching_vertex:Dv,begin_vertex:Uv,beginnormal_vertex:Fv,bsdfs:Nv,iridescence_fragment:Bv,bumpmap_pars_fragment:Ov,clipping_planes_fragment:zv,clipping_planes_pars_fragment:kv,clipping_planes_pars_vertex:Hv,clipping_planes_vertex:Vv,color_fragment:Gv,color_pars_fragment:Wv,color_pars_vertex:qv,color_vertex:Xv,common:Zv,cube_uv_reflection_fragment:Yv,defaultnormal_vertex:Kv,displacementmap_pars_vertex:$v,displacementmap_vertex:Jv,emissivemap_fragment:Qv,emissivemap_pars_fragment:jv,colorspace_fragment:ex,colorspace_pars_fragment:tx,envmap_fragment:nx,envmap_common_pars_fragment:ix,envmap_pars_fragment:sx,envmap_pars_vertex:rx,envmap_physical_pars_fragment:gx,envmap_vertex:ax,fog_vertex:ox,fog_pars_vertex:lx,fog_fragment:cx,fog_pars_fragment:ux,gradientmap_pars_fragment:hx,lightmap_pars_fragment:fx,lights_lambert_fragment:dx,lights_lambert_pars_fragment:px,lights_pars_begin:mx,lights_toon_fragment:vx,lights_toon_pars_fragment:xx,lights_phong_fragment:_x,lights_phong_pars_fragment:yx,lights_physical_fragment:Mx,lights_physical_pars_fragment:bx,lights_fragment_begin:Sx,lights_fragment_maps:wx,lights_fragment_end:Ex,logdepthbuf_fragment:Tx,logdepthbuf_pars_fragment:Ax,logdepthbuf_pars_vertex:Rx,logdepthbuf_vertex:Cx,map_fragment:Px,map_pars_fragment:Ix,map_particle_fragment:Lx,map_particle_pars_fragment:Dx,metalnessmap_fragment:Ux,metalnessmap_pars_fragment:Fx,morphinstance_vertex:Nx,morphcolor_vertex:Bx,morphnormal_vertex:Ox,morphtarget_pars_vertex:zx,morphtarget_vertex:kx,normal_fragment_begin:Hx,normal_fragment_maps:Vx,normal_pars_fragment:Gx,normal_pars_vertex:Wx,normal_vertex:qx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:Zx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:Kx,iridescence_pars_fragment:$x,opaque_fragment:Jx,packing:Qx,premultiplied_alpha_fragment:jx,project_vertex:e_,dithering_fragment:t_,dithering_pars_fragment:n_,roughnessmap_fragment:i_,roughnessmap_pars_fragment:s_,shadowmap_pars_fragment:r_,shadowmap_pars_vertex:a_,shadowmap_vertex:o_,shadowmask_pars_fragment:l_,skinbase_vertex:c_,skinning_pars_vertex:u_,skinning_vertex:h_,skinnormal_vertex:f_,specularmap_fragment:d_,specularmap_pars_fragment:p_,tonemapping_fragment:m_,tonemapping_pars_fragment:g_,transmission_fragment:v_,transmission_pars_fragment:x_,uv_pars_fragment:__,uv_pars_vertex:y_,uv_vertex:M_,worldpos_vertex:b_,background_vert:S_,background_frag:w_,backgroundCube_vert:E_,backgroundCube_frag:T_,cube_vert:A_,cube_frag:R_,depth_vert:C_,depth_frag:P_,distanceRGBA_vert:I_,distanceRGBA_frag:L_,equirect_vert:D_,equirect_frag:U_,linedashed_vert:F_,linedashed_frag:N_,meshbasic_vert:B_,meshbasic_frag:O_,meshlambert_vert:z_,meshlambert_frag:k_,meshmatcap_vert:H_,meshmatcap_frag:V_,meshnormal_vert:G_,meshnormal_frag:W_,meshphong_vert:q_,meshphong_frag:X_,meshphysical_vert:Z_,meshphysical_frag:Y_,meshtoon_vert:K_,meshtoon_frag:$_,points_vert:J_,points_frag:Q_,shadow_vert:j_,shadow_frag:ey,sprite_vert:ty,sprite_frag:ny},$e={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},bs={basic:{uniforms:Si([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:rn.meshbasic_vert,fragmentShader:rn.meshbasic_frag},lambert:{uniforms:Si([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new qt(0)}}]),vertexShader:rn.meshlambert_vert,fragmentShader:rn.meshlambert_frag},phong:{uniforms:Si([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:rn.meshphong_vert,fragmentShader:rn.meshphong_frag},standard:{uniforms:Si([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rn.meshphysical_vert,fragmentShader:rn.meshphysical_frag},toon:{uniforms:Si([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new qt(0)}}]),vertexShader:rn.meshtoon_vert,fragmentShader:rn.meshtoon_frag},matcap:{uniforms:Si([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:rn.meshmatcap_vert,fragmentShader:rn.meshmatcap_frag},points:{uniforms:Si([$e.points,$e.fog]),vertexShader:rn.points_vert,fragmentShader:rn.points_frag},dashed:{uniforms:Si([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rn.linedashed_vert,fragmentShader:rn.linedashed_frag},depth:{uniforms:Si([$e.common,$e.displacementmap]),vertexShader:rn.depth_vert,fragmentShader:rn.depth_frag},normal:{uniforms:Si([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:rn.meshnormal_vert,fragmentShader:rn.meshnormal_frag},sprite:{uniforms:Si([$e.sprite,$e.fog]),vertexShader:rn.sprite_vert,fragmentShader:rn.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rn.background_vert,fragmentShader:rn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:rn.backgroundCube_vert,fragmentShader:rn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rn.cube_vert,fragmentShader:rn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rn.equirect_vert,fragmentShader:rn.equirect_frag},distanceRGBA:{uniforms:Si([$e.common,$e.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rn.distanceRGBA_vert,fragmentShader:rn.distanceRGBA_frag},shadow:{uniforms:Si([$e.lights,$e.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:rn.shadow_vert,fragmentShader:rn.shadow_frag}};bs.physical={uniforms:Si([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:rn.meshphysical_vert,fragmentShader:rn.meshphysical_frag};var Wu={r:0,b:0,g:0},Kr=new Ki,iy=new zn;function sy(i,e,t,n,s,r,a){let o=new qt(0),c=r===!0?0:1,u,h,p=null,d=0,f=null;function y(A){let E=A.isScene===!0?A.background:null;return E&&E.isTexture&&(E=(A.backgroundBlurriness>0?t:e).get(E)),E}function S(A){let E=!1,z=y(A);z===null?m(o,c):z&&z.isColor&&(m(z,1),E=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,E){let z=y(E);z&&(z.isCubeTexture||z.mapping===sl)?(h===void 0&&(h=new Sn(new Ba(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Yr(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,B,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Kr.copy(E.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),h.material.uniforms.envMap.value=z,h.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(iy.makeRotationFromEuler(Kr)),h.material.toneMapped=gn.getTransfer(z.colorSpace)!==wn,(p!==z||d!==z.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,p=z,d=z.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):z&&z.isTexture&&(u===void 0&&(u=new Sn(new Di(2,2),new Kt({name:"BackgroundMaterial",uniforms:Yr(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=z,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=gn.getTransfer(z.colorSpace)!==wn,z.matrixAutoUpdate===!0&&z.updateMatrix(),u.material.uniforms.uvTransform.value.copy(z.matrix),(p!==z||d!==z.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=z,d=z.version,f=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null))}function m(A,E){A.getRGB(Wu,ld(i)),n.buffers.color.setClear(Wu.r,Wu.g,Wu.b,E,a)}function L(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),c=E,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,m(o,c)},render:S,addToRenderList:v,dispose:L}}function ry(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(w,C,he,te,ie){let me=!1,q=p(te,he,C);r!==q&&(r=q,u(r.object)),me=f(w,te,he,ie),me&&y(w,te,he,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(me||a)&&(a=!1,E(w,C,he,te),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function c(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function p(w,C,he){let te=he.wireframe===!0,ie=n[w.id];ie===void 0&&(ie={},n[w.id]=ie);let me=ie[C.id];me===void 0&&(me={},ie[C.id]=me);let q=me[te];return q===void 0&&(q=d(c()),me[te]=q),q}function d(w){let C=[],he=[],te=[];for(let ie=0;ie<t;ie++)C[ie]=0,he[ie]=0,te[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:he,attributeDivisors:te,object:w,attributes:{},index:null}}function f(w,C,he,te){let ie=r.attributes,me=C.attributes,q=0,Se=he.getAttributes();for(let j in Se)if(Se[j].location>=0){let Ue=ie[j],ct=me[j];if(ct===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(ct=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(ct=w.instanceColor)),Ue===void 0||Ue.attribute!==ct||ct&&Ue.data!==ct.data)return!0;q++}return r.attributesNum!==q||r.index!==te}function y(w,C,he,te){let ie={},me=C.attributes,q=0,Se=he.getAttributes();for(let j in Se)if(Se[j].location>=0){let Ue=me[j];Ue===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(Ue=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(Ue=w.instanceColor));let ct={};ct.attribute=Ue,Ue&&Ue.data&&(ct.data=Ue.data),ie[j]=ct,q++}r.attributes=ie,r.attributesNum=q,r.index=te}function S(){let w=r.newAttributes;for(let C=0,he=w.length;C<he;C++)w[C]=0}function v(w){m(w,0)}function m(w,C){let he=r.newAttributes,te=r.enabledAttributes,ie=r.attributeDivisors;he[w]=1,te[w]===0&&(i.enableVertexAttribArray(w),te[w]=1),ie[w]!==C&&(i.vertexAttribDivisor(w,C),ie[w]=C)}function L(){let w=r.newAttributes,C=r.enabledAttributes;for(let he=0,te=C.length;he<te;he++)C[he]!==w[he]&&(i.disableVertexAttribArray(he),C[he]=0)}function A(w,C,he,te,ie,me,q){q===!0?i.vertexAttribIPointer(w,C,he,ie,me):i.vertexAttribPointer(w,C,he,te,ie,me)}function E(w,C,he,te){S();let ie=te.attributes,me=he.getAttributes(),q=C.defaultAttributeValues;for(let Se in me){let j=me[Se];if(j.location>=0){let De=ie[Se];if(De===void 0&&(Se==="instanceMatrix"&&w.instanceMatrix&&(De=w.instanceMatrix),Se==="instanceColor"&&w.instanceColor&&(De=w.instanceColor)),De!==void 0){let Ue=De.normalized,ct=De.itemSize,Wt=e.get(De);if(Wt===void 0)continue;let _n=Wt.buffer,fe=Wt.type,Re=Wt.bytesPerElement,mt=fe===i.INT||fe===i.UNSIGNED_INT||De.gpuType===hu;if(De.isInterleavedBufferAttribute){let ye=De.data,ot=ye.stride,gt=De.offset;if(ye.isInstancedInterleavedBuffer){for(let Pt=0;Pt<j.locationSize;Pt++)m(j.location+Pt,ye.meshPerAttribute);w.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Pt=0;Pt<j.locationSize;Pt++)v(j.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,_n);for(let Pt=0;Pt<j.locationSize;Pt++)A(j.location+Pt,ct/j.locationSize,fe,Ue,ot*Re,(gt+ct/j.locationSize*Pt)*Re,mt)}else{if(De.isInstancedBufferAttribute){for(let ye=0;ye<j.locationSize;ye++)m(j.location+ye,De.meshPerAttribute);w.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let ye=0;ye<j.locationSize;ye++)v(j.location+ye);i.bindBuffer(i.ARRAY_BUFFER,_n);for(let ye=0;ye<j.locationSize;ye++)A(j.location+ye,ct/j.locationSize,fe,Ue,ct*Re,ct/j.locationSize*ye*Re,mt)}}else if(q!==void 0){let Ue=q[Se];if(Ue!==void 0)switch(Ue.length){case 2:i.vertexAttrib2fv(j.location,Ue);break;case 3:i.vertexAttrib3fv(j.location,Ue);break;case 4:i.vertexAttrib4fv(j.location,Ue);break;default:i.vertexAttrib1fv(j.location,Ue)}}}}L()}function z(){X();for(let w in n){let C=n[w];for(let he in C){let te=C[he];for(let ie in te)h(te[ie].object),delete te[ie];delete C[he]}delete n[w]}}function U(w){if(n[w.id]===void 0)return;let C=n[w.id];for(let he in C){let te=C[he];for(let ie in te)h(te[ie].object),delete te[ie];delete C[he]}delete n[w.id]}function B(w){for(let C in n){let he=n[C];if(he[w.id]===void 0)continue;let te=he[w.id];for(let ie in te)h(te[ie].object),delete te[ie];delete he[w.id]}}function X(){R(),a=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:X,resetDefaultState:R,dispose:z,releaseStatesOfGeometry:U,releaseStatesOfProgram:B,initAttributes:S,enableAttribute:v,disableUnusedAttributes:L}}function ay(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,p){p!==0&&(i.drawArraysInstanced(n,u,h,p),t.update(h,n,p))}function o(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,p);let f=0;for(let y=0;y<p;y++)f+=h[y];t.update(f,n,1)}function c(u,h,p,d){if(p===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let y=0;y<u.length;y++)a(u[y],h[y],d[y]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,d,0,p);let y=0;for(let S=0;S<p;S++)y+=h[S]*d[S];t.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function oy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let B=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(B){return!(B!==Ui&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(B){let X=B===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==Ms&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Ji&&!X)}function c(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=c(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let p=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=y>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:p,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:L,maxVaryings:A,maxFragmentUniforms:E,vertexTextures:z,maxSamples:U}}function ly(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Yi,o=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,f){let y=p.clippingPlanes,S=p.clipIntersection,v=p.clipShadows,m=i.get(p);if(!s||y===null||y.length===0||r&&!v)r?h(null):u();else{let L=r?0:n,A=L*4,E=m.clippingState||null;c.value=E,E=h(y,d,A,f);for(let z=0;z!==A;++z)E[z]=t[z];m.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=L}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,f,y){let S=p!==null?p.length:0,v=null;if(S!==0){if(v=c.value,y!==!0||v===null){let m=f+S*4,L=d.matrixWorldInverse;o.getNormalMatrix(L),(v===null||v.length<m)&&(v=new Float32Array(m));for(let A=0,E=f;A!==S;++A,E+=4)a.copy(p[A]).applyMatrix4(L,o),a.normal.toArray(v,E),v[E+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,v}}function cy(i){let e=new WeakMap;function t(a,o){return o===lu?a.mapping=Wr:o===cu&&(a.mapping=qr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===lu||o===cu)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let u=new wc(c.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Za=4,e0=[.125,.215,.35,.446,.526,.582],Qr=20,dd=new Va,t0=new qt,pd=null,md=0,gd=0,vd=!1,Jr=(1+Math.sqrt(5))/2,Xa=1/Jr,n0=[new H(-Jr,Xa,0),new H(Jr,Xa,0),new H(-Xa,0,Jr),new H(Xa,0,Jr),new H(0,Jr,-Xa),new H(0,Jr,Xa),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Zu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=s0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pd,md,gd),this._renderer.xr.enabled=vd,e.scissorTest=!1,qu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wr||e.mapping===qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vi,minFilter:Vi,generateMipmaps:!1,type:Ci,format:Ui,colorSpace:Or,depthBuffer:!1},s=i0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=i0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uy(r)),this._blurMaterial=hy(r,e,t)}return s}_compileMaterial(e){let t=new Sn(this._lodPlanes[0],e);this._renderer.compile(t,dd)}_sceneToCubeUV(e,t,n,s){let o=new yi(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(t0),h.toneMapping=Vs,h.autoClear=!1;let f=new kr({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1}),y=new Sn(new Ba,f),S=!1,v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,S=!0):(f.color.copy(t0),S=!0);for(let m=0;m<6;m++){let L=m%3;L===0?(o.up.set(0,c[m],0),o.lookAt(u[m],0,0)):L===1?(o.up.set(0,0,c[m]),o.lookAt(0,u[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,u[m]));let A=this._cubeSize;qu(s,L*A,m>2?A:0,A,A),h.setRenderTarget(s),S&&h.render(y,o),h.render(e,o)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=d,h.autoClear=p,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Wr||e.mapping===qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=r0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=s0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Sn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;qu(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,dd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=n0[(s-r-1)%n0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new Sn(this._lodPlanes[s],u),d=u.uniforms,f=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qr-1),S=r/y,v=isFinite(r)?1+Math.floor(h*S):Qr;v>Qr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Qr}`);let m=[],L=0;for(let B=0;B<Qr;++B){let X=B/S,R=Math.exp(-X*X/2);m.push(R),B===0?L+=R:B<v&&(L+=2*R)}for(let B=0;B<m.length;B++)m[B]=m[B]/L;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:A}=this;d.dTheta.value=y,d.mipInt.value=A-n;let E=this._sizeLods[s],z=3*E*(s>A-Za?s-A+Za:0),U=4*(this._cubeSize-E);qu(t,z,U,3*E,2*E),c.setRenderTarget(t),c.render(p,dd)}};function uy(i){let e=[],t=[],n=[],s=i,r=i-Za+1+e0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Za?c=e0[a-i+Za-1]:a===0&&(c=0),n.push(c);let u=1/(o-2),h=-u,p=1+u,d=[h,h,p,h,p,p,h,h,p,p,h,p],f=6,y=6,S=3,v=2,m=1,L=new Float32Array(S*y*f),A=new Float32Array(v*y*f),E=new Float32Array(m*y*f);for(let U=0;U<f;U++){let B=U%3*2/3-1,X=U>2?0:-1,R=[B,X,0,B+2/3,X,0,B+2/3,X+1,0,B,X,0,B+2/3,X+1,0,B,X+1,0];L.set(R,S*y*U),A.set(d,v*y*U);let w=[U,U,U,U,U,U];E.set(w,m*y*U)}let z=new Dn;z.setAttribute("position",new Ct(L,S)),z.setAttribute("uv",new Ct(A,v)),z.setAttribute("faceIndex",new Ct(E,m)),e.push(z),s>Za&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function i0(i,e,t){let n=new si(i,e,t);return n.texture.mapping=sl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qu(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function hy(i,e,t){let n=new Float32Array(Qr),s=new H(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ad(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function s0(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ad(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function r0(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Ad(){return`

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
	`}function fy(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,u=c===lu||c===cu,h=c===Wr||c===qr;if(u||h){let p=e.get(o),d=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Zu(i)),p=u?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{let f=o.image;return u&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Zu(i)),p=u?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",r),p.texture):null}}}return o}function s(o){let c=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&c++;return c===u}function r(o){let c=o.target;c.removeEventListener("dispose",r);let u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function dy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function py(i,e,t,n){let s={},r=new WeakMap;function a(p){let d=p.target;d.index!==null&&e.remove(d.index);for(let y in d.attributes)e.remove(d.attributes[y]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(p,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(p){let d=p.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function u(p){let d=[],f=p.index,y=p.attributes.position,S=0;if(f!==null){let L=f.array;S=f.version;for(let A=0,E=L.length;A<E;A+=3){let z=L[A+0],U=L[A+1],B=L[A+2];d.push(z,U,U,B,B,z)}}else if(y!==void 0){let L=y.array;S=y.version;for(let A=0,E=L.length/3-1;A<E;A+=3){let z=A+0,U=A+1,B=A+2;d.push(z,U,U,B,B,z)}}else return;let v=new(od(d)?Bo:No)(d,1);v.version=S;let m=r.get(p);m&&e.remove(m),r.set(p,v)}function h(p){let d=r.get(p);if(d){let f=p.index;f!==null&&d.version<f.version&&u(p)}else u(p);return r.get(p)}return{get:o,update:c,getWireframeAttribute:h}}function my(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function u(d,f,y){y!==0&&(i.drawElementsInstanced(n,f,r,d*a,y),t.update(f,n,y))}function h(d,f,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,y);let v=0;for(let m=0;m<y;m++)v+=f[m];t.update(v,n,1)}function p(d,f,y,S){if(y===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<d.length;m++)u(d[m]/a,f[m],S[m]);else{v.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,S,0,y);let m=0;for(let L=0;L<y;L++)m+=f[L]*S[L];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function gy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vy(i,e,t){let n=new WeakMap,s=new Rn;function r(a,o,c){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==p){let R=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],L=o.morphAttributes.color||[],A=0;f===!0&&(A=1),y===!0&&(A=2),S===!0&&(A=3);let E=o.attributes.position.count*A,z=1;E>e.maxTextureSize&&(z=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let U=new Float32Array(E*z*4*p),B=new Fo(U,E,z,p);B.type=Ji,B.needsUpdate=!0;let X=A*4;for(let w=0;w<p;w++){let C=v[w],he=m[w],te=L[w],ie=E*z*4*w;for(let me=0;me<C.count;me++){let q=me*X;f===!0&&(s.fromBufferAttribute(C,me),U[ie+q+0]=s.x,U[ie+q+1]=s.y,U[ie+q+2]=s.z,U[ie+q+3]=0),y===!0&&(s.fromBufferAttribute(he,me),U[ie+q+4]=s.x,U[ie+q+5]=s.y,U[ie+q+6]=s.z,U[ie+q+7]=0),S===!0&&(s.fromBufferAttribute(te,me),U[ie+q+8]=s.x,U[ie+q+9]=s.y,U[ie+q+10]=s.z,U[ie+q+11]=te.itemSize===4?s.w:1)}}d={count:p,texture:B,size:new Te(E,z)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<u.length;S++)f+=u[S];let y=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function xy(i,e,t,n){let s=new WeakMap;function r(c){let u=n.render.frame,h=c.geometry,p=e.get(c,h);if(s.get(p)!==u&&(e.update(p),s.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return p}function a(){s=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var w0=new bi,a0=new Go(1,1),E0=new Fo,T0=new bc,A0=new zo,o0=[],l0=[],c0=new Float32Array(16),u0=new Float32Array(9),h0=new Float32Array(4);function Ka(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=o0[s];if(r===void 0&&(r=new Float32Array(s),o0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ai(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function oi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ku(i,e){let t=l0[e];t===void 0&&(t=new Int32Array(e),l0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _y(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;i.uniform2fv(this.addr,e),oi(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ai(t,e))return;i.uniform3fv(this.addr,e),oi(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;i.uniform4fv(this.addr,e),oi(t,e)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ai(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),oi(t,e)}else{if(ai(t,n))return;h0.set(n),i.uniformMatrix2fv(this.addr,!1,h0),oi(t,n)}}function wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ai(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),oi(t,e)}else{if(ai(t,n))return;u0.set(n),i.uniformMatrix3fv(this.addr,!1,u0),oi(t,n)}}function Ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ai(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),oi(t,e)}else{if(ai(t,n))return;c0.set(n),i.uniformMatrix4fv(this.addr,!1,c0),oi(t,n)}}function Ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;i.uniform2iv(this.addr,e),oi(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;i.uniform3iv(this.addr,e),oi(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;i.uniform4iv(this.addr,e),oi(t,e)}}function Py(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;i.uniform2uiv(this.addr,e),oi(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;i.uniform3uiv(this.addr,e),oi(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;i.uniform4uiv(this.addr,e),oi(t,e)}}function Uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(a0.compareFunction=rd,r=a0):r=w0,t.setTexture2D(e||r,s)}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||T0,s)}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||A0,s)}function By(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||E0,s)}function Oy(i){switch(i){case 5126:return _y;case 35664:return yy;case 35665:return My;case 35666:return by;case 35674:return Sy;case 35675:return wy;case 35676:return Ey;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Py;case 36294:return Iy;case 36295:return Ly;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return By}}function zy(i,e){i.uniform1fv(this.addr,e)}function ky(i,e){let t=Ka(e,this.size,2);i.uniform2fv(this.addr,t)}function Hy(i,e){let t=Ka(e,this.size,3);i.uniform3fv(this.addr,t)}function Vy(i,e){let t=Ka(e,this.size,4);i.uniform4fv(this.addr,t)}function Gy(i,e){let t=Ka(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wy(i,e){let t=Ka(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qy(i,e){let t=Ka(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xy(i,e){i.uniform1iv(this.addr,e)}function Zy(i,e){i.uniform2iv(this.addr,e)}function Yy(i,e){i.uniform3iv(this.addr,e)}function Ky(i,e){i.uniform4iv(this.addr,e)}function $y(i,e){i.uniform1uiv(this.addr,e)}function Jy(i,e){i.uniform2uiv(this.addr,e)}function Qy(i,e){i.uniform3uiv(this.addr,e)}function jy(i,e){i.uniform4uiv(this.addr,e)}function e1(i,e,t){let n=this.cache,s=e.length,r=Ku(t,s);ai(n,r)||(i.uniform1iv(this.addr,r),oi(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||w0,r[a])}function t1(i,e,t){let n=this.cache,s=e.length,r=Ku(t,s);ai(n,r)||(i.uniform1iv(this.addr,r),oi(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||T0,r[a])}function n1(i,e,t){let n=this.cache,s=e.length,r=Ku(t,s);ai(n,r)||(i.uniform1iv(this.addr,r),oi(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||A0,r[a])}function i1(i,e,t){let n=this.cache,s=e.length,r=Ku(t,s);ai(n,r)||(i.uniform1iv(this.addr,r),oi(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||E0,r[a])}function s1(i){switch(i){case 5126:return zy;case 35664:return ky;case 35665:return Hy;case 35666:return Vy;case 35674:return Gy;case 35675:return Wy;case 35676:return qy;case 5124:case 35670:return Xy;case 35667:case 35671:return Zy;case 35668:case 35672:return Yy;case 35669:case 35673:return Ky;case 5125:return $y;case 36294:return Jy;case 36295:return Qy;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}var _d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Oy(t.type)}},yd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s1(t.type)}},Md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xd=/(\w+)(\])?(\[|\.)?/g;function f0(i,e){i.seq.push(e),i.map[e.id]=e}function r1(i,e,t){let n=i.name,s=n.length;for(xd.lastIndex=0;;){let r=xd.exec(n),a=xd.lastIndex,o=r[1],c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===s){f0(t,u===void 0?new _d(o,i,e):new yd(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Md(o),f0(t,p)),t=p}}}var Ya=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);r1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function d0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var a1=37297,o1=0;function l1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var p0=new Jt;function c1(i){gn._getMatrix(p0,gn.workingColorSpace,i);let e=`mat3( ${p0.elements.map(t=>t.toFixed(4))} )`;switch(gn.getTransfer(i)){case Lo:return[e,"LinearTransferOETF"];case wn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function m0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+l1(i.getShaderSource(e),a)}else return s}function u1(i,e){let t=c1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function h1(i,e){let t;switch(e){case iu:t="Linear";break;case su:t="Reinhard";break;case ru:t="Cineon";break;case au:t="ACESFilmic";break;case ou:t="AgX";break;case Ga:t="Neutral";break;case Lm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xu=new H;function f1(){gn.getLuminanceCoefficients(Xu);let i=Xu.x.toFixed(4),e=Xu.y.toFixed(4),t=Xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hl).join(`
`)}function p1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function hl(i){return i!==""}function g0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function v0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bd(i){return i.replace(g1,x1)}var v1=new Map;function x1(i,e){let t=rn[e];if(t===void 0){let n=v1.get(e);if(n!==void 0)t=rn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bd(t)}var _1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x0(i){return i.replace(_1,y1)}function y1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function M1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===dm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ys&&(e="SHADOWMAP_TYPE_VSM"),e}function b1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wr:case qr:e="ENVMAP_TYPE_CUBE";break;case sl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function S1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===qr&&(e="ENVMAP_MODE_REFRACTION"),e}function w1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zf:e="ENVMAP_BLENDING_MULTIPLY";break;case Pm:e="ENVMAP_BLENDING_MIX";break;case Im:e="ENVMAP_BLENDING_ADD";break}return e}function E1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function T1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=M1(t),u=b1(t),h=S1(t),p=w1(t),d=E1(t),f=d1(t),y=p1(r),S=s.createProgram(),v,m,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(hl).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(hl).join(`
`),m.length>0&&(m+=`
`)):(v=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hl).join(`
`),m=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vs?"#define TONE_MAPPING":"",t.toneMapping!==Vs?rn.tonemapping_pars_fragment:"",t.toneMapping!==Vs?h1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rn.colorspace_pars_fragment,u1("linearToOutputTexel",t.outputColorSpace),f1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hl).join(`
`)),a=bd(a),a=g0(a,t),a=v0(a,t),o=bd(o),o=g0(o,t),o=v0(o,t),a=x0(a),o=x0(o),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=L+v+a,E=L+m+o,z=d0(s,s.VERTEX_SHADER,A),U=d0(s,s.FRAGMENT_SHADER,E);s.attachShader(S,z),s.attachShader(S,U),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function B(C){if(i.debug.checkShaderErrors){let he=s.getProgramInfoLog(S).trim(),te=s.getShaderInfoLog(z).trim(),ie=s.getShaderInfoLog(U).trim(),me=!0,q=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(me=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,z,U);else{let Se=m0(s,z,"vertex"),j=m0(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+he+`
`+Se+`
`+j)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(te===""||ie==="")&&(q=!1);q&&(C.diagnostics={runnable:me,programLog:he,vertexShader:{log:te,prefix:v},fragmentShader:{log:ie,prefix:m}})}s.deleteShader(z),s.deleteShader(U),X=new Ya(s,S),R=m1(s,S)}let X;this.getUniforms=function(){return X===void 0&&B(this),X};let R;this.getAttributes=function(){return R===void 0&&B(this),R};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,a1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o1++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=z,this.fragmentShader=U,this}var A1=0,Sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wd(e),t.set(e,n)),n}},wd=class{constructor(e){this.id=A1++,this.code=e,this.usedTimes=0}};function R1(i,e,t,n,s,r,a){let o=new Na,c=new Sd,u=new Set,h=[],p=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(R){return u.add(R),R===0?"uv":`uv${R}`}function v(R,w,C,he,te){let ie=he.fog,me=te.geometry,q=R.isMeshStandardMaterial?he.environment:null,Se=(R.isMeshStandardMaterial?t:e).get(R.envMap||q),j=Se&&Se.mapping===sl?Se.image.height:null,De=y[R.type];R.precision!==null&&(f=s.getMaxPrecision(R.precision),f!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",f,"instead."));let Ue=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,ct=Ue!==void 0?Ue.length:0,Wt=0;me.morphAttributes.position!==void 0&&(Wt=1),me.morphAttributes.normal!==void 0&&(Wt=2),me.morphAttributes.color!==void 0&&(Wt=3);let _n,fe,Re,mt;if(De){let yn=bs[De];_n=yn.vertexShader,fe=yn.fragmentShader}else _n=R.vertexShader,fe=R.fragmentShader,c.update(R),Re=c.getVertexShaderID(R),mt=c.getFragmentShaderID(R);let ye=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),gt=te.isInstancedMesh===!0,Pt=te.isBatchedMesh===!0,Ft=!!R.map,ge=!!R.matcap,Me=!!Se,I=!!R.aoMap,vt=!!R.lightMap,_e=!!R.bumpMap,Oe=!!R.normalMap,Ae=!!R.displacementMap,It=!!R.emissiveMap,et=!!R.metalnessMap,T=!!R.roughnessMap,M=R.anisotropy>0,Z=R.clearcoat>0,le=R.dispersion>0,ve=R.iridescence>0,ce=R.sheen>0,ft=R.transmission>0,Pe=M&&!!R.anisotropyMap,at=Z&&!!R.clearcoatMap,nn=Z&&!!R.clearcoatNormalMap,xe=Z&&!!R.clearcoatRoughnessMap,We=ve&&!!R.iridescenceMap,ke=ve&&!!R.iridescenceThicknessMap,Rt=ce&&!!R.sheenColorMap,st=ce&&!!R.sheenRoughnessMap,cn=!!R.specularMap,Zt=!!R.specularColorMap,Cn=!!R.specularIntensityMap,F=ft&&!!R.transmissionMap,qe=ft&&!!R.thicknessMap,re=!!R.gradientMap,pe=!!R.alphaMap,Xe=R.alphaTest>0,Ze=!!R.alphaHash,Ht=!!R.extensions,In=Vs;R.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(In=i.toneMapping);let Yn={shaderID:De,shaderType:R.type,shaderName:R.name,vertexShader:_n,fragmentShader:fe,defines:R.defines,customVertexShaderID:Re,customFragmentShaderID:mt,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&te._colorsTexture!==null,instancing:gt,instancingColor:gt&&te.instanceColor!==null,instancingMorph:gt&&te.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Or,alphaToCoverage:!!R.alphaToCoverage,map:Ft,matcap:ge,envMap:Me,envMapMode:Me&&Se.mapping,envMapCubeUVHeight:j,aoMap:I,lightMap:vt,bumpMap:_e,normalMap:Oe,displacementMap:d&&Ae,emissiveMap:It,normalMapObjectSpace:Oe&&R.normalMapType===Bm,normalMapTangentSpace:Oe&&R.normalMapType===Nm,metalnessMap:et,roughnessMap:T,anisotropy:M,anisotropyMap:Pe,clearcoat:Z,clearcoatMap:at,clearcoatNormalMap:nn,clearcoatRoughnessMap:xe,dispersion:le,iridescence:ve,iridescenceMap:We,iridescenceThicknessMap:ke,sheen:ce,sheenColorMap:Rt,sheenRoughnessMap:st,specularMap:cn,specularColorMap:Zt,specularIntensityMap:Cn,transmission:ft,transmissionMap:F,thicknessMap:qe,gradientMap:re,opaque:R.transparent===!1&&R.blending===Fr&&R.alphaToCoverage===!1,alphaMap:pe,alphaTest:Xe,alphaHash:Ze,combine:R.combine,mapUv:Ft&&S(R.map.channel),aoMapUv:I&&S(R.aoMap.channel),lightMapUv:vt&&S(R.lightMap.channel),bumpMapUv:_e&&S(R.bumpMap.channel),normalMapUv:Oe&&S(R.normalMap.channel),displacementMapUv:Ae&&S(R.displacementMap.channel),emissiveMapUv:It&&S(R.emissiveMap.channel),metalnessMapUv:et&&S(R.metalnessMap.channel),roughnessMapUv:T&&S(R.roughnessMap.channel),anisotropyMapUv:Pe&&S(R.anisotropyMap.channel),clearcoatMapUv:at&&S(R.clearcoatMap.channel),clearcoatNormalMapUv:nn&&S(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&S(R.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&S(R.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&S(R.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&S(R.sheenColorMap.channel),sheenRoughnessMapUv:st&&S(R.sheenRoughnessMap.channel),specularMapUv:cn&&S(R.specularMap.channel),specularColorMapUv:Zt&&S(R.specularColorMap.channel),specularIntensityMapUv:Cn&&S(R.specularIntensityMap.channel),transmissionMapUv:F&&S(R.transmissionMap.channel),thicknessMapUv:qe&&S(R.thicknessMap.channel),alphaMapUv:pe&&S(R.alphaMap.channel),vertexTangents:!!me.attributes.tangent&&(Oe||M),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!me.attributes.uv&&(Ft||pe),fog:!!ie,useFog:R.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:ot,skinning:te.isSkinnedMesh===!0,morphTargets:me.morphAttributes.position!==void 0,morphNormals:me.morphAttributes.normal!==void 0,morphColors:me.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Wt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:In,decodeVideoTexture:Ft&&R.map.isVideoTexture===!0&&gn.getTransfer(R.map.colorSpace)===wn,decodeVideoTextureEmissive:It&&R.emissiveMap.isVideoTexture===!0&&gn.getTransfer(R.emissiveMap.colorSpace)===wn,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===ri,flipSided:R.side===pi,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Ht&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&R.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Yn.vertexUv1s=u.has(1),Yn.vertexUv2s=u.has(2),Yn.vertexUv3s=u.has(3),u.clear(),Yn}function m(R){let w=[];if(R.shaderID?w.push(R.shaderID):(w.push(R.customVertexShaderID),w.push(R.customFragmentShaderID)),R.defines!==void 0)for(let C in R.defines)w.push(C),w.push(R.defines[C]);return R.isRawShaderMaterial===!1&&(L(w,R),A(w,R),w.push(i.outputColorSpace)),w.push(R.customProgramCacheKey),w.join()}function L(R,w){R.push(w.precision),R.push(w.outputColorSpace),R.push(w.envMapMode),R.push(w.envMapCubeUVHeight),R.push(w.mapUv),R.push(w.alphaMapUv),R.push(w.lightMapUv),R.push(w.aoMapUv),R.push(w.bumpMapUv),R.push(w.normalMapUv),R.push(w.displacementMapUv),R.push(w.emissiveMapUv),R.push(w.metalnessMapUv),R.push(w.roughnessMapUv),R.push(w.anisotropyMapUv),R.push(w.clearcoatMapUv),R.push(w.clearcoatNormalMapUv),R.push(w.clearcoatRoughnessMapUv),R.push(w.iridescenceMapUv),R.push(w.iridescenceThicknessMapUv),R.push(w.sheenColorMapUv),R.push(w.sheenRoughnessMapUv),R.push(w.specularMapUv),R.push(w.specularColorMapUv),R.push(w.specularIntensityMapUv),R.push(w.transmissionMapUv),R.push(w.thicknessMapUv),R.push(w.combine),R.push(w.fogExp2),R.push(w.sizeAttenuation),R.push(w.morphTargetsCount),R.push(w.morphAttributeCount),R.push(w.numDirLights),R.push(w.numPointLights),R.push(w.numSpotLights),R.push(w.numSpotLightMaps),R.push(w.numHemiLights),R.push(w.numRectAreaLights),R.push(w.numDirLightShadows),R.push(w.numPointLightShadows),R.push(w.numSpotLightShadows),R.push(w.numSpotLightShadowsWithMaps),R.push(w.numLightProbes),R.push(w.shadowMapType),R.push(w.toneMapping),R.push(w.numClippingPlanes),R.push(w.numClipIntersection),R.push(w.depthPacking)}function A(R,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),R.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),R.push(o.mask)}function E(R){let w=y[R.type],C;if(w){let he=bs[w];C=Ws.clone(he.uniforms)}else C=R.uniforms;return C}function z(R,w){let C;for(let he=0,te=h.length;he<te;he++){let ie=h[he];if(ie.cacheKey===w){C=ie,++C.usedTimes;break}}return C===void 0&&(C=new T1(i,w,R,r),h.push(C)),C}function U(R){if(--R.usedTimes===0){let w=h.indexOf(R);h[w]=h[h.length-1],h.pop(),R.destroy()}}function B(R){c.remove(R)}function X(){c.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:E,acquireProgram:z,releaseProgram:U,releaseShaderCache:B,programs:h,dispose:X}}function C1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function P1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function y0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function M0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p,d,f,y,S,v){let m=i[e];return m===void 0?(m={id:p.id,object:p,geometry:d,material:f,groupOrder:y,renderOrder:p.renderOrder,z:S,group:v},i[e]=m):(m.id=p.id,m.object=p,m.geometry=d,m.material=f,m.groupOrder=y,m.renderOrder=p.renderOrder,m.z=S,m.group=v),e++,m}function o(p,d,f,y,S,v){let m=a(p,d,f,y,S,v);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(p,d,f,y,S,v){let m=a(p,d,f,y,S,v);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function u(p,d){t.length>1&&t.sort(p||P1),n.length>1&&n.sort(d||y0),s.length>1&&s.sort(d||y0)}function h(){for(let p=e,d=i.length;p<d;p++){let f=i[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:u}}function I1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new M0,i.set(n,[a])):s>=r.length?(a=new M0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function L1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new qt};break;case"SpotLight":t={position:new H,direction:new H,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new qt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":t={color:new qt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function D1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var U1=0;function F1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function N1(i){let e=new L1,t=D1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new H);let s=new H,r=new zn,a=new zn;function o(u){let h=0,p=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,y=0,S=0,v=0,m=0,L=0,A=0,E=0,z=0,U=0,B=0;u.sort(F1);for(let R=0,w=u.length;R<w;R++){let C=u[R],he=C.color,te=C.intensity,ie=C.distance,me=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=he.r*te,p+=he.g*te,d+=he.b*te;else if(C.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(C.sh.coefficients[q],te);B++}else if(C.isDirectionalLight){let q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Se=C.shadow,j=t.get(C);j.shadowIntensity=Se.intensity,j.shadowBias=Se.bias,j.shadowNormalBias=Se.normalBias,j.shadowRadius=Se.radius,j.shadowMapSize=Se.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=me,n.directionalShadowMatrix[f]=C.shadow.matrix,L++}n.directional[f]=q,f++}else if(C.isSpotLight){let q=e.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(he).multiplyScalar(te),q.distance=ie,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,n.spot[S]=q;let Se=C.shadow;if(C.map&&(n.spotLightMap[z]=C.map,z++,Se.updateMatrices(C),C.castShadow&&U++),n.spotLightMatrix[S]=Se.matrix,C.castShadow){let j=t.get(C);j.shadowIntensity=Se.intensity,j.shadowBias=Se.bias,j.shadowNormalBias=Se.normalBias,j.shadowRadius=Se.radius,j.shadowMapSize=Se.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=me,E++}S++}else if(C.isRectAreaLight){let q=e.get(C);q.color.copy(he).multiplyScalar(te),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),n.rectArea[v]=q,v++}else if(C.isPointLight){let q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){let Se=C.shadow,j=t.get(C);j.shadowIntensity=Se.intensity,j.shadowBias=Se.bias,j.shadowNormalBias=Se.normalBias,j.shadowRadius=Se.radius,j.shadowMapSize=Se.mapSize,j.shadowCameraNear=Se.camera.near,j.shadowCameraFar=Se.camera.far,n.pointShadow[y]=j,n.pointShadowMap[y]=me,n.pointShadowMatrix[y]=C.shadow.matrix,A++}n.point[y]=q,y++}else if(C.isHemisphereLight){let q=e.get(C);q.skyColor.copy(C.color).multiplyScalar(te),q.groundColor.copy(C.groundColor).multiplyScalar(te),n.hemi[m]=q,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let X=n.hash;(X.directionalLength!==f||X.pointLength!==y||X.spotLength!==S||X.rectAreaLength!==v||X.hemiLength!==m||X.numDirectionalShadows!==L||X.numPointShadows!==A||X.numSpotShadows!==E||X.numSpotMaps!==z||X.numLightProbes!==B)&&(n.directional.length=f,n.spot.length=S,n.rectArea.length=v,n.point.length=y,n.hemi.length=m,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=L,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=E+z-U,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=B,X.directionalLength=f,X.pointLength=y,X.spotLength=S,X.rectAreaLength=v,X.hemiLength=m,X.numDirectionalShadows=L,X.numPointShadows=A,X.numSpotShadows=E,X.numSpotMaps=z,X.numLightProbes=B,n.version=U1++)}function c(u,h){let p=0,d=0,f=0,y=0,S=0,v=h.matrixWorldInverse;for(let m=0,L=u.length;m<L;m++){let A=u[m];if(A.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),p++}else if(A.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),f++}else if(A.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),a.identity(),r.copy(A.matrixWorld),r.premultiply(v),a.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(A.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),d++}else if(A.isHemisphereLight){let E=n.hemi[S];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(v),S++}}}return{setup:o,setupView:c,state:n}}function b0(i){let e=new N1(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function B1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new b0(i),e.set(s,[o])):r>=a.length?(o=new b0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var O1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`;function k1(i,e,t){let n=new Ho,s=new Te,r=new Te,a=new Rn,o=new Nc({depthPacking:Fm}),c=new Bc,u={},h=t.maxTextureSize,p={[os]:pi,[pi]:os,[ri]:ri},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:O1,fragmentShader:z1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let y=new Dn;y.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Sn(y,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wf;let m=this.type;this.render=function(U,B,X){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||U.length===0)return;let R=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),he=i.state;he.setBlending(ls),he.buffers.color.setClear(1,1,1,1),he.buffers.depth.setTest(!0),he.setScissorTest(!1);let te=m!==ys&&this.type===ys,ie=m===ys&&this.type!==ys;for(let me=0,q=U.length;me<q;me++){let Se=U[me],j=Se.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",Se,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let De=j.getFrameExtents();if(s.multiply(De),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/De.x),s.x=r.x*De.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/De.y),s.y=r.y*De.y,j.mapSize.y=r.y)),j.map===null||te===!0||ie===!0){let ct=this.type!==ys?{minFilter:Mi,magFilter:Mi}:{};j.map!==null&&j.map.dispose(),j.map=new si(s.x,s.y,ct),j.map.texture.name=Se.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let Ue=j.getViewportCount();for(let ct=0;ct<Ue;ct++){let Wt=j.getViewport(ct);a.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),he.viewport(a),j.updateMatrices(Se,ct),n=j.getFrustum(),E(B,X,j.camera,Se,this.type)}j.isPointLightShadow!==!0&&this.type===ys&&L(j,X),j.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(R,w,C)};function L(U,B){let X=e.update(S);d.defines.VSM_SAMPLES!==U.blurSamples&&(d.defines.VSM_SAMPLES=U.blurSamples,f.defines.VSM_SAMPLES=U.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new si(s.x,s.y)),d.uniforms.shadow_pass.value=U.map.texture,d.uniforms.resolution.value=U.mapSize,d.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(B,null,X,d,S,null),f.uniforms.shadow_pass.value=U.mapPass.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(B,null,X,f,S,null)}function A(U,B,X,R){let w=null,C=X.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(C!==void 0)w=C;else if(w=X.isPointLight===!0?c:o,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let he=w.uuid,te=B.uuid,ie=u[he];ie===void 0&&(ie={},u[he]=ie);let me=ie[te];me===void 0&&(me=w.clone(),ie[te]=me,B.addEventListener("dispose",z)),w=me}if(w.visible=B.visible,w.wireframe=B.wireframe,R===ys?w.side=B.shadowSide!==null?B.shadowSide:B.side:w.side=B.shadowSide!==null?B.shadowSide:p[B.side],w.alphaMap=B.alphaMap,w.alphaTest=B.alphaTest,w.map=B.map,w.clipShadows=B.clipShadows,w.clippingPlanes=B.clippingPlanes,w.clipIntersection=B.clipIntersection,w.displacementMap=B.displacementMap,w.displacementScale=B.displacementScale,w.displacementBias=B.displacementBias,w.wireframeLinewidth=B.wireframeLinewidth,w.linewidth=B.linewidth,X.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let he=i.properties.get(w);he.light=X}return w}function E(U,B,X,R,w){if(U.visible===!1)return;if(U.layers.test(B.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&w===ys)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,U.matrixWorld);let te=e.update(U),ie=U.material;if(Array.isArray(ie)){let me=te.groups;for(let q=0,Se=me.length;q<Se;q++){let j=me[q],De=ie[j.materialIndex];if(De&&De.visible){let Ue=A(U,De,R,w);U.onBeforeShadow(i,U,B,X,te,Ue,j),i.renderBufferDirect(X,null,te,Ue,U,j),U.onAfterShadow(i,U,B,X,te,Ue,j)}}}else if(ie.visible){let me=A(U,ie,R,w);U.onBeforeShadow(i,U,B,X,te,me,null),i.renderBufferDirect(X,null,te,me,U,null),U.onAfterShadow(i,U,B,X,te,me,null)}}let he=U.children;for(let te=0,ie=he.length;te<ie;te++)E(he[te],B,X,R,w)}function z(U){U.target.removeEventListener("dispose",z);for(let X in u){let R=u[X],w=U.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}var H1={[$c]:Jc,[Qc]:tu,[jc]:nu,[Nr]:eu,[Jc]:$c,[tu]:Qc,[nu]:jc,[eu]:Nr};function V1(i,e){function t(){let F=!1,qe=new Rn,re=null,pe=new Rn(0,0,0,0);return{setMask:function(Xe){re!==Xe&&!F&&(i.colorMask(Xe,Xe,Xe,Xe),re=Xe)},setLocked:function(Xe){F=Xe},setClear:function(Xe,Ze,Ht,In,Yn){Yn===!0&&(Xe*=In,Ze*=In,Ht*=In),qe.set(Xe,Ze,Ht,In),pe.equals(qe)===!1&&(i.clearColor(Xe,Ze,Ht,In),pe.copy(qe))},reset:function(){F=!1,re=null,pe.set(-1,0,0,0)}}}function n(){let F=!1,qe=!1,re=null,pe=null,Xe=null;return{setReversed:function(Ze){if(qe!==Ze){let Ht=e.get("EXT_clip_control");qe?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let In=Xe;Xe=null,this.setClear(In)}qe=Ze},getReversed:function(){return qe},setTest:function(Ze){Ze?ye(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Ze){re!==Ze&&!F&&(i.depthMask(Ze),re=Ze)},setFunc:function(Ze){if(qe&&(Ze=H1[Ze]),pe!==Ze){switch(Ze){case $c:i.depthFunc(i.NEVER);break;case Jc:i.depthFunc(i.ALWAYS);break;case Qc:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case jc:i.depthFunc(i.EQUAL);break;case eu:i.depthFunc(i.GEQUAL);break;case tu:i.depthFunc(i.GREATER);break;case nu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Ze}},setLocked:function(Ze){F=Ze},setClear:function(Ze){Xe!==Ze&&(qe&&(Ze=1-Ze),i.clearDepth(Ze),Xe=Ze)},reset:function(){F=!1,re=null,pe=null,Xe=null,qe=!1}}}function s(){let F=!1,qe=null,re=null,pe=null,Xe=null,Ze=null,Ht=null,In=null,Yn=null;return{setTest:function(yn){F||(yn?ye(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(yn){qe!==yn&&!F&&(i.stencilMask(yn),qe=yn)},setFunc:function(yn,wi,Fi){(re!==yn||pe!==wi||Xe!==Fi)&&(i.stencilFunc(yn,wi,Fi),re=yn,pe=wi,Xe=Fi)},setOp:function(yn,wi,Fi){(Ze!==yn||Ht!==wi||In!==Fi)&&(i.stencilOp(yn,wi,Fi),Ze=yn,Ht=wi,In=Fi)},setLocked:function(yn){F=yn},setClear:function(yn){Yn!==yn&&(i.clearStencil(yn),Yn=yn)},reset:function(){F=!1,qe=null,re=null,pe=null,Xe=null,Ze=null,Ht=null,In=null,Yn=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,u=new WeakMap,h={},p={},d=new WeakMap,f=[],y=null,S=!1,v=null,m=null,L=null,A=null,E=null,z=null,U=null,B=new qt(0,0,0),X=0,R=!1,w=null,C=null,he=null,te=null,ie=null,me=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Se=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Se=parseFloat(/^WebGL (\d)/.exec(j)[1]),q=Se>=1):j.indexOf("OpenGL ES")!==-1&&(Se=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),q=Se>=2);let De=null,Ue={},ct=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),_n=new Rn().fromArray(ct),fe=new Rn().fromArray(Wt);function Re(F,qe,re,pe){let Xe=new Uint8Array(4),Ze=i.createTexture();i.bindTexture(F,Ze),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<re;Ht++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(qe,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Xe):i.texImage2D(qe+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xe);return Ze}let mt={};mt[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(i.DEPTH_TEST),a.setFunc(Nr),_e(!1),Oe(Gf),ye(i.CULL_FACE),I(ls);function ye(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ot(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function gt(F,qe){return p[F]!==qe?(i.bindFramebuffer(F,qe),p[F]=qe,F===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=qe),F===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=qe),!0):!1}function Pt(F,qe){let re=f,pe=!1;if(F){re=d.get(qe),re===void 0&&(re=[],d.set(qe,re));let Xe=F.textures;if(re.length!==Xe.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ze=0,Ht=Xe.length;Ze<Ht;Ze++)re[Ze]=i.COLOR_ATTACHMENT0+Ze;re.length=Xe.length,pe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,pe=!0);pe&&i.drawBuffers(re)}function Ft(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let ge={[hr]:i.FUNC_ADD,[pm]:i.FUNC_SUBTRACT,[mm]:i.FUNC_REVERSE_SUBTRACT};ge[gm]=i.MIN,ge[vm]=i.MAX;let Me={[xm]:i.ZERO,[Kc]:i.ONE,[_m]:i.SRC_COLOR,[mc]:i.SRC_ALPHA,[Em]:i.SRC_ALPHA_SATURATE,[Sm]:i.DST_COLOR,[Mm]:i.DST_ALPHA,[ym]:i.ONE_MINUS_SRC_COLOR,[Ua]:i.ONE_MINUS_SRC_ALPHA,[wm]:i.ONE_MINUS_DST_COLOR,[bm]:i.ONE_MINUS_DST_ALPHA,[Tm]:i.CONSTANT_COLOR,[Am]:i.ONE_MINUS_CONSTANT_COLOR,[Rm]:i.CONSTANT_ALPHA,[Cm]:i.ONE_MINUS_CONSTANT_ALPHA};function I(F,qe,re,pe,Xe,Ze,Ht,In,Yn,yn){if(F===ls){S===!0&&(ot(i.BLEND),S=!1);return}if(S===!1&&(ye(i.BLEND),S=!0),F!==Yc){if(F!==v||yn!==R){if((m!==hr||E!==hr)&&(i.blendEquation(i.FUNC_ADD),m=hr,E=hr),yn)switch(F){case Fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vr:i.blendFunc(i.ONE,i.ONE);break;case qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}L=null,A=null,z=null,U=null,B.set(0,0,0),X=0,v=F,R=yn}return}Xe=Xe||qe,Ze=Ze||re,Ht=Ht||pe,(qe!==m||Xe!==E)&&(i.blendEquationSeparate(ge[qe],ge[Xe]),m=qe,E=Xe),(re!==L||pe!==A||Ze!==z||Ht!==U)&&(i.blendFuncSeparate(Me[re],Me[pe],Me[Ze],Me[Ht]),L=re,A=pe,z=Ze,U=Ht),(In.equals(B)===!1||Yn!==X)&&(i.blendColor(In.r,In.g,In.b,Yn),B.copy(In),X=Yn),v=F,R=!1}function vt(F,qe){F.side===ri?ot(i.CULL_FACE):ye(i.CULL_FACE);let re=F.side===pi;qe&&(re=!re),_e(re),F.blending===Fr&&F.transparent===!1?I(ls):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let pe=F.stencilWrite;o.setTest(pe),pe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),It(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(F){w!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),w=F)}function Oe(F){F!==hm?(ye(i.CULL_FACE),F!==C&&(F===Gf?i.cullFace(i.BACK):F===fm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),C=F}function Ae(F){F!==he&&(q&&i.lineWidth(F),he=F)}function It(F,qe,re){F?(ye(i.POLYGON_OFFSET_FILL),(te!==qe||ie!==re)&&(i.polygonOffset(qe,re),te=qe,ie=re)):ot(i.POLYGON_OFFSET_FILL)}function et(F){F?ye(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function T(F){F===void 0&&(F=i.TEXTURE0+me-1),De!==F&&(i.activeTexture(F),De=F)}function M(F,qe,re){re===void 0&&(De===null?re=i.TEXTURE0+me-1:re=De);let pe=Ue[re];pe===void 0&&(pe={type:void 0,texture:void 0},Ue[re]=pe),(pe.type!==F||pe.texture!==qe)&&(De!==re&&(i.activeTexture(re),De=re),i.bindTexture(F,qe||mt[F]),pe.type=F,pe.texture=qe)}function Z(){let F=Ue[De];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function le(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nn(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function We(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(F){_n.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),_n.copy(F))}function st(F){fe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),fe.copy(F))}function cn(F,qe){let re=u.get(qe);re===void 0&&(re=new WeakMap,u.set(qe,re));let pe=re.get(F);pe===void 0&&(pe=i.getUniformBlockIndex(qe,F.name),re.set(F,pe))}function Zt(F,qe){let pe=u.get(qe).get(F);c.get(qe)!==pe&&(i.uniformBlockBinding(qe,pe,F.__bindingPointIndex),c.set(qe,pe))}function Cn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},De=null,Ue={},p={},d=new WeakMap,f=[],y=null,S=!1,v=null,m=null,L=null,A=null,E=null,z=null,U=null,B=new qt(0,0,0),X=0,R=!1,w=null,C=null,he=null,te=null,ie=null,_n.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:ot,bindFramebuffer:gt,drawBuffers:Pt,useProgram:Ft,setBlending:I,setMaterial:vt,setFlipSided:_e,setCullFace:Oe,setLineWidth:Ae,setPolygonOffset:It,setScissorTest:et,activeTexture:T,bindTexture:M,unbindTexture:Z,compressedTexImage2D:le,compressedTexImage3D:ve,texImage2D:We,texImage3D:ke,updateUBOMapping:cn,uniformBlockBinding:Zt,texStorage2D:nn,texStorage3D:xe,texSubImage2D:ce,texSubImage3D:ft,compressedTexSubImage2D:Pe,compressedTexSubImage3D:at,scissor:Rt,viewport:st,reset:Cn}}function G1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Te,h=new WeakMap,p,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(T,M){return f?new OffscreenCanvas(T,M):Fa("canvas")}function S(T,M,Z){let le=1,ve=et(T);if((ve.width>Z||ve.height>Z)&&(le=Z/Math.max(ve.width,ve.height)),le<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ce=Math.floor(le*ve.width),ft=Math.floor(le*ve.height);p===void 0&&(p=y(ce,ft));let Pe=M?y(ce,ft):p;return Pe.width=ce,Pe.height=ft,Pe.getContext("2d").drawImage(T,0,0,ce,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+ce+"x"+ft+")."),Pe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),T;return T}function v(T){return T.generateMipmaps}function m(T){i.generateMipmap(T)}function L(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,M,Z,le,ve=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ce=M;if(M===i.RED&&(Z===i.FLOAT&&(ce=i.R32F),Z===i.HALF_FLOAT&&(ce=i.R16F),Z===i.UNSIGNED_BYTE&&(ce=i.R8)),M===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.R8UI),Z===i.UNSIGNED_SHORT&&(ce=i.R16UI),Z===i.UNSIGNED_INT&&(ce=i.R32UI),Z===i.BYTE&&(ce=i.R8I),Z===i.SHORT&&(ce=i.R16I),Z===i.INT&&(ce=i.R32I)),M===i.RG&&(Z===i.FLOAT&&(ce=i.RG32F),Z===i.HALF_FLOAT&&(ce=i.RG16F),Z===i.UNSIGNED_BYTE&&(ce=i.RG8)),M===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RG16UI),Z===i.UNSIGNED_INT&&(ce=i.RG32UI),Z===i.BYTE&&(ce=i.RG8I),Z===i.SHORT&&(ce=i.RG16I),Z===i.INT&&(ce=i.RG32I)),M===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),Z===i.UNSIGNED_INT&&(ce=i.RGB32UI),Z===i.BYTE&&(ce=i.RGB8I),Z===i.SHORT&&(ce=i.RGB16I),Z===i.INT&&(ce=i.RGB32I)),M===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ce=i.RGBA32UI),Z===i.BYTE&&(ce=i.RGBA8I),Z===i.SHORT&&(ce=i.RGBA16I),Z===i.INT&&(ce=i.RGBA32I)),M===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),M===i.RGBA){let ft=ve?Lo:gn.getTransfer(le);Z===i.FLOAT&&(ce=i.RGBA32F),Z===i.HALF_FLOAT&&(ce=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ce=ft===wn?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function E(T,M){let Z;return T?M===null||M===_r||M===Xr?Z=i.DEPTH24_STENCIL8:M===Ji?Z=i.DEPTH32F_STENCIL8:M===Wa&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===_r||M===Xr?Z=i.DEPTH_COMPONENT24:M===Ji?Z=i.DEPTH_COMPONENT32F:M===Wa&&(Z=i.DEPTH_COMPONENT16),Z}function z(T,M){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==Mi&&T.minFilter!==Vi?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function U(T){let M=T.target;M.removeEventListener("dispose",U),X(M),M.isVideoTexture&&h.delete(M)}function B(T){let M=T.target;M.removeEventListener("dispose",B),w(M)}function X(T){let M=n.get(T);if(M.__webglInit===void 0)return;let Z=T.source,le=d.get(Z);if(le){let ve=le[M.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&R(T),Object.keys(le).length===0&&d.delete(Z)}n.remove(T)}function R(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let Z=T.source,le=d.get(Z);delete le[M.__cacheKey],a.memory.textures--}function w(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(M.__webglFramebuffer[le]))for(let ve=0;ve<M.__webglFramebuffer[le].length;ve++)i.deleteFramebuffer(M.__webglFramebuffer[le][ve]);else i.deleteFramebuffer(M.__webglFramebuffer[le]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[le])}else{if(Array.isArray(M.__webglFramebuffer))for(let le=0;le<M.__webglFramebuffer.length;le++)i.deleteFramebuffer(M.__webglFramebuffer[le]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let le=0;le<M.__webglColorRenderbuffer.length;le++)M.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[le]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Z=T.textures;for(let le=0,ve=Z.length;le<ve;le++){let ce=n.get(Z[le]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(Z[le])}n.remove(T)}let C=0;function he(){C=0}function te(){let T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function ie(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function me(T,M){let Z=n.get(T);if(T.isVideoTexture&&Ae(T),T.isRenderTargetTexture===!1&&T.version>0&&Z.__version!==T.version){let le=T.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(Z,T,M);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+M)}function q(T,M){let Z=n.get(T);if(T.version>0&&Z.__version!==T.version){fe(Z,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+M)}function Se(T,M){let Z=n.get(T);if(T.version>0&&Z.__version!==T.version){fe(Z,T,M);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+M)}function j(T,M){let Z=n.get(T);if(T.version>0&&Z.__version!==T.version){Re(Z,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+M)}let De={[gc]:i.REPEAT,[ur]:i.CLAMP_TO_EDGE,[vc]:i.MIRRORED_REPEAT},Ue={[Mi]:i.NEAREST,[Dm]:i.NEAREST_MIPMAP_NEAREST,[rl]:i.NEAREST_MIPMAP_LINEAR,[Vi]:i.LINEAR,[uu]:i.LINEAR_MIPMAP_NEAREST,[xr]:i.LINEAR_MIPMAP_LINEAR},ct={[Om]:i.NEVER,[Wm]:i.ALWAYS,[zm]:i.LESS,[rd]:i.LEQUAL,[km]:i.EQUAL,[Gm]:i.GEQUAL,[Hm]:i.GREATER,[Vm]:i.NOTEQUAL};function Wt(T,M){if(M.type===Ji&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Vi||M.magFilter===uu||M.magFilter===rl||M.magFilter===xr||M.minFilter===Vi||M.minFilter===uu||M.minFilter===rl||M.minFilter===xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,De[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,De[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,De[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ue[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ue[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ct[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Mi||M.minFilter!==rl&&M.minFilter!==xr||M.type===Ji&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _n(T,M){let Z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",U));let le=M.source,ve=d.get(le);ve===void 0&&(ve={},d.set(le,ve));let ce=ie(M);if(ce!==T.__cacheKey){ve[ce]===void 0&&(ve[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ve[ce].usedTimes++;let ft=ve[T.__cacheKey];ft!==void 0&&(ve[T.__cacheKey].usedTimes--,ft.usedTimes===0&&R(M)),T.__cacheKey=ce,T.__webglTexture=ve[ce].texture}return Z}function fe(T,M,Z){let le=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=i.TEXTURE_3D);let ve=_n(T,M),ce=M.source;t.bindTexture(le,T.__webglTexture,i.TEXTURE0+Z);let ft=n.get(ce);if(ce.version!==ft.__version||ve===!0){t.activeTexture(i.TEXTURE0+Z);let Pe=gn.getPrimaries(gn.workingColorSpace),at=M.colorSpace===Gs?null:gn.getPrimaries(M.colorSpace),nn=M.colorSpace===Gs||Pe===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nn);let xe=S(M.image,!1,s.maxTextureSize);xe=It(M,xe);let We=r.convert(M.format,M.colorSpace),ke=r.convert(M.type),Rt=A(M.internalFormat,We,ke,M.colorSpace,M.isVideoTexture);Wt(le,M);let st,cn=M.mipmaps,Zt=M.isVideoTexture!==!0,Cn=ft.__version===void 0||ve===!0,F=ce.dataReady,qe=z(M,xe);if(M.isDepthTexture)Rt=E(M.format===Br,M.type),Cn&&(Zt?t.texStorage2D(i.TEXTURE_2D,1,Rt,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,Rt,xe.width,xe.height,0,We,ke,null));else if(M.isDataTexture)if(cn.length>0){Zt&&Cn&&t.texStorage2D(i.TEXTURE_2D,qe,Rt,cn[0].width,cn[0].height);for(let re=0,pe=cn.length;re<pe;re++)st=cn[re],Zt?F&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,st.width,st.height,We,ke,st.data):t.texImage2D(i.TEXTURE_2D,re,Rt,st.width,st.height,0,We,ke,st.data);M.generateMipmaps=!1}else Zt?(Cn&&t.texStorage2D(i.TEXTURE_2D,qe,Rt,xe.width,xe.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe.width,xe.height,We,ke,xe.data)):t.texImage2D(i.TEXTURE_2D,0,Rt,xe.width,xe.height,0,We,ke,xe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Zt&&Cn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,Rt,cn[0].width,cn[0].height,xe.depth);for(let re=0,pe=cn.length;re<pe;re++)if(st=cn[re],M.format!==Ui)if(We!==null)if(Zt){if(F)if(M.layerUpdates.size>0){let Xe=fd(st.width,st.height,M.format,M.type);for(let Ze of M.layerUpdates){let Ht=st.data.subarray(Ze*Xe/st.data.BYTES_PER_ELEMENT,(Ze+1)*Xe/st.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Ze,st.width,st.height,1,We,Ht)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,st.width,st.height,xe.depth,We,st.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Rt,st.width,st.height,xe.depth,0,st.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,st.width,st.height,xe.depth,We,ke,st.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Rt,st.width,st.height,xe.depth,0,We,ke,st.data)}else{Zt&&Cn&&t.texStorage2D(i.TEXTURE_2D,qe,Rt,cn[0].width,cn[0].height);for(let re=0,pe=cn.length;re<pe;re++)st=cn[re],M.format!==Ui?We!==null?Zt?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,st.width,st.height,We,st.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Rt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?F&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,st.width,st.height,We,ke,st.data):t.texImage2D(i.TEXTURE_2D,re,Rt,st.width,st.height,0,We,ke,st.data)}else if(M.isDataArrayTexture)if(Zt){if(Cn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,Rt,xe.width,xe.height,xe.depth),F)if(M.layerUpdates.size>0){let re=fd(xe.width,xe.height,M.format,M.type);for(let pe of M.layerUpdates){let Xe=xe.data.subarray(pe*re/xe.data.BYTES_PER_ELEMENT,(pe+1)*re/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,xe.width,xe.height,1,We,ke,Xe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,We,ke,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,xe.width,xe.height,xe.depth,0,We,ke,xe.data);else if(M.isData3DTexture)Zt?(Cn&&t.texStorage3D(i.TEXTURE_3D,qe,Rt,xe.width,xe.height,xe.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,We,ke,xe.data)):t.texImage3D(i.TEXTURE_3D,0,Rt,xe.width,xe.height,xe.depth,0,We,ke,xe.data);else if(M.isFramebufferTexture){if(Cn)if(Zt)t.texStorage2D(i.TEXTURE_2D,qe,Rt,xe.width,xe.height);else{let re=xe.width,pe=xe.height;for(let Xe=0;Xe<qe;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,Rt,re,pe,0,We,ke,null),re>>=1,pe>>=1}}else if(cn.length>0){if(Zt&&Cn){let re=et(cn[0]);t.texStorage2D(i.TEXTURE_2D,qe,Rt,re.width,re.height)}for(let re=0,pe=cn.length;re<pe;re++)st=cn[re],Zt?F&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,We,ke,st):t.texImage2D(i.TEXTURE_2D,re,Rt,We,ke,st);M.generateMipmaps=!1}else if(Zt){if(Cn){let re=et(xe);t.texStorage2D(i.TEXTURE_2D,qe,Rt,re.width,re.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,We,ke,xe)}else t.texImage2D(i.TEXTURE_2D,0,Rt,We,ke,xe);v(M)&&m(le),ft.__version=ce.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Re(T,M,Z){if(M.image.length!==6)return;let le=_n(T,M),ve=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Z);let ce=n.get(ve);if(ve.version!==ce.__version||le===!0){t.activeTexture(i.TEXTURE0+Z);let ft=gn.getPrimaries(gn.workingColorSpace),Pe=M.colorSpace===Gs?null:gn.getPrimaries(M.colorSpace),at=M.colorSpace===Gs||ft===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let nn=M.isCompressedTexture||M.image[0].isCompressedTexture,xe=M.image[0]&&M.image[0].isDataTexture,We=[];for(let pe=0;pe<6;pe++)!nn&&!xe?We[pe]=S(M.image[pe],!0,s.maxCubemapSize):We[pe]=xe?M.image[pe].image:M.image[pe],We[pe]=It(M,We[pe]);let ke=We[0],Rt=r.convert(M.format,M.colorSpace),st=r.convert(M.type),cn=A(M.internalFormat,Rt,st,M.colorSpace),Zt=M.isVideoTexture!==!0,Cn=ce.__version===void 0||le===!0,F=ve.dataReady,qe=z(M,ke);Wt(i.TEXTURE_CUBE_MAP,M);let re;if(nn){Zt&&Cn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,cn,ke.width,ke.height);for(let pe=0;pe<6;pe++){re=We[pe].mipmaps;for(let Xe=0;Xe<re.length;Xe++){let Ze=re[Xe];M.format!==Ui?Rt!==null?Zt?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe,0,0,Ze.width,Ze.height,Rt,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe,cn,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe,0,0,Ze.width,Ze.height,Rt,st,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe,cn,Ze.width,Ze.height,0,Rt,st,Ze.data)}}}else{if(re=M.mipmaps,Zt&&Cn){re.length>0&&qe++;let pe=et(We[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,cn,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(xe){Zt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,We[pe].width,We[pe].height,Rt,st,We[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,cn,We[pe].width,We[pe].height,0,Rt,st,We[pe].data);for(let Xe=0;Xe<re.length;Xe++){let Ht=re[Xe].image[pe].image;Zt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe+1,0,0,Ht.width,Ht.height,Rt,st,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe+1,cn,Ht.width,Ht.height,0,Rt,st,Ht.data)}}else{Zt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Rt,st,We[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,cn,Rt,st,We[pe]);for(let Xe=0;Xe<re.length;Xe++){let Ze=re[Xe];Zt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe+1,0,0,Rt,st,Ze.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe+1,cn,Rt,st,Ze.image[pe])}}}v(M)&&m(i.TEXTURE_CUBE_MAP),ce.__version=ve.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function mt(T,M,Z,le,ve,ce){let ft=r.convert(Z.format,Z.colorSpace),Pe=r.convert(Z.type),at=A(Z.internalFormat,ft,Pe,Z.colorSpace),nn=n.get(M),xe=n.get(Z);if(xe.__renderTarget=M,!nn.__hasExternalTextures){let We=Math.max(1,M.width>>ce),ke=Math.max(1,M.height>>ce);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,ce,at,We,ke,M.depth,0,ft,Pe,null):t.texImage2D(ve,ce,at,We,ke,0,ft,Pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ve,xe.__webglTexture,0,_e(M)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,ve,xe.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(T,M,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let le=M.depthTexture,ve=le&&le.isDepthTexture?le.type:null,ce=E(M.stencilBuffer,ve),ft=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=_e(M);Oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,ce,M.width,M.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ce,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ce,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,T)}else{let le=M.textures;for(let ve=0;ve<le.length;ve++){let ce=le[ve],ft=r.convert(ce.format,ce.colorSpace),Pe=r.convert(ce.type),at=A(ce.internalFormat,ft,Pe,ce.colorSpace),nn=_e(M);Z&&Oe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,nn,at,M.width,M.height):Oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nn,at,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,at,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(M.depthTexture);le.__renderTarget=M,(!le.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),me(M.depthTexture,0);let ve=le.__webglTexture,ce=_e(M);if(M.depthTexture.format===Ur)Oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0);else if(M.depthTexture.format===Br)Oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function gt(T){let M=n.get(T),Z=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let le=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),le){let ve=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,le.removeEventListener("dispose",ve)};le.addEventListener("dispose",ve),M.__depthDisposeCallback=ve}M.__boundDepthTexture=le}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");ot(M.__webglFramebuffer,T)}else if(Z){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]===void 0)M.__webglDepthbuffer[le]=i.createRenderbuffer(),ye(M.__webglDepthbuffer[le],T,!1);else{let ve=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,ce)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ye(M.__webglDepthbuffer,T,!1);else{let le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(T,M,Z){let le=n.get(T);M!==void 0&&mt(le.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&gt(T)}function Ft(T){let M=T.texture,Z=n.get(T),le=n.get(M);T.addEventListener("dispose",B);let ve=T.textures,ce=T.isWebGLCubeRenderTarget===!0,ft=ve.length>1;if(ft||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=M.version,a.memory.textures++),ce){Z.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(M.mipmaps&&M.mipmaps.length>0){Z.__webglFramebuffer[Pe]=[];for(let at=0;at<M.mipmaps.length;at++)Z.__webglFramebuffer[Pe][at]=i.createFramebuffer()}else Z.__webglFramebuffer[Pe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Pe=0;Pe<M.mipmaps.length;Pe++)Z.__webglFramebuffer[Pe]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ft)for(let Pe=0,at=ve.length;Pe<at;Pe++){let nn=n.get(ve[Pe]);nn.__webglTexture===void 0&&(nn.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Oe(T)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Pe=0;Pe<ve.length;Pe++){let at=ve[Pe];Z.__webglColorRenderbuffer[Pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Pe]);let nn=r.convert(at.format,at.colorSpace),xe=r.convert(at.type),We=A(at.internalFormat,nn,xe,at.colorSpace,T.isXRRenderTarget===!0),ke=_e(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,We,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(Z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,M);for(let Pe=0;Pe<6;Pe++)if(M.mipmaps&&M.mipmaps.length>0)for(let at=0;at<M.mipmaps.length;at++)mt(Z.__webglFramebuffer[Pe][at],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at);else mt(Z.__webglFramebuffer[Pe],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);v(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ft){for(let Pe=0,at=ve.length;Pe<at;Pe++){let nn=ve[Pe],xe=n.get(nn);t.bindTexture(i.TEXTURE_2D,xe.__webglTexture),Wt(i.TEXTURE_2D,nn),mt(Z.__webglFramebuffer,T,nn,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,0),v(nn)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let Pe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Pe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Pe,le.__webglTexture),Wt(Pe,M),M.mipmaps&&M.mipmaps.length>0)for(let at=0;at<M.mipmaps.length;at++)mt(Z.__webglFramebuffer[at],T,M,i.COLOR_ATTACHMENT0,Pe,at);else mt(Z.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,Pe,0);v(M)&&m(Pe),t.unbindTexture()}T.depthBuffer&&gt(T)}function ge(T){let M=T.textures;for(let Z=0,le=M.length;Z<le;Z++){let ve=M[Z];if(v(ve)){let ce=L(T),ft=n.get(ve).__webglTexture;t.bindTexture(ce,ft),m(ce),t.unbindTexture()}}}let Me=[],I=[];function vt(T){if(T.samples>0){if(Oe(T)===!1){let M=T.textures,Z=T.width,le=T.height,ve=i.COLOR_BUFFER_BIT,ce=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(T),Pe=M.length>1;if(Pe)for(let at=0;at<M.length;at++)t.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let at=0;at<M.length;at++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),Pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[at]);let nn=n.get(M[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nn,0)}i.blitFramebuffer(0,0,Z,le,0,0,Z,le,ve,i.NEAREST),c===!0&&(Me.length=0,I.length=0,Me.push(i.COLOR_ATTACHMENT0+at),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Me.push(ce),I.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pe)for(let at=0;at<M.length;at++){t.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ft.__webglColorRenderbuffer[at]);let nn=n.get(M[at]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,nn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function _e(T){return Math.min(s.maxSamples,T.samples)}function Oe(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ae(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function It(T,M){let Z=T.colorSpace,le=T.format,ve=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||Z!==Or&&Z!==Gs&&(gn.getTransfer(Z)===wn?(le!==Ui||ve!==Ms)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),M}function et(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=te,this.resetTextureUnits=he,this.setTexture2D=me,this.setTexture2DArray=q,this.setTexture3D=Se,this.setTextureCube=j,this.rebindTextures=Pt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Oe}function W1(i,e){function t(n,s=Gs){let r,a=gn.getTransfer(s);if(n===Ms)return i.UNSIGNED_BYTE;if(n===fu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===du)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kf)return i.BYTE;if(n===$f)return i.SHORT;if(n===Wa)return i.UNSIGNED_SHORT;if(n===hu)return i.INT;if(n===_r)return i.UNSIGNED_INT;if(n===Ji)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===Qf)return i.ALPHA;if(n===jf)return i.RGB;if(n===Ui)return i.RGBA;if(n===ed)return i.LUMINANCE;if(n===td)return i.LUMINANCE_ALPHA;if(n===Ur)return i.DEPTH_COMPONENT;if(n===Br)return i.DEPTH_STENCIL;if(n===nd)return i.RED;if(n===pu)return i.RED_INTEGER;if(n===id)return i.RG;if(n===mu)return i.RG_INTEGER;if(n===gu)return i.RGBA_INTEGER;if(n===al||n===ol||n===ll||n===cl)if(a===wn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vu||n===xu||n===_u||n===yu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_u)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mu||n===bu||n===Su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mu||n===bu)return a===wn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Su)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wu||n===Eu||n===Tu||n===Au||n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Uu||n===Fu||n===Nu||n===Bu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wu)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eu)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tu)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Au)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ru)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cu)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pu)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Iu)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lu)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Du)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uu)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fu)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nu)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bu)return a===wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===Ou||n===zu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return a===wn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sd||n===ku||n===Hu||n===Vu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ku)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var q1={type:"move"},fl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let S of e.hand.values()){let v=t.getJointPose(S,n),m=this._getHandJoint(u,S);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,y=.005;u.inputState.pinching&&d>f+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(q1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _s;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},X1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z1=`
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

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new bi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:X1,fragmentShader:Z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Sn(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Td=class extends zs{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,u=null,h=null,p=null,d=null,f=null,y=null,S=new Ed,v=t.getContextAttributes(),m=null,L=null,A=[],E=[],z=new Te,U=null,B=new yi;B.viewport=new Rn;let X=new yi;X.viewport=new Rn;let R=[B,X],w=new Zc,C=null,he=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let Re=A[fe];return Re===void 0&&(Re=new fl,A[fe]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(fe){let Re=A[fe];return Re===void 0&&(Re=new fl,A[fe]=Re),Re.getGripSpace()},this.getHand=function(fe){let Re=A[fe];return Re===void 0&&(Re=new fl,A[fe]=Re),Re.getHandSpace()};function te(fe){let Re=E.indexOf(fe.inputSource);if(Re===-1)return;let mt=A[Re];mt!==void 0&&(mt.update(fe.inputSource,fe.frame,u||a),mt.dispatchEvent({type:fe.type,data:fe.inputSource}))}function ie(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",me);for(let fe=0;fe<A.length;fe++){let Re=E[fe];Re!==null&&(E[fe]=null,A[fe].disconnect(Re))}C=null,he=null,S.reset(),e.setRenderTarget(m),f=null,d=null,p=null,s=null,L=null,_n.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){o=fe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(fe){u=fe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",me),v.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(z),s.renderState.layers===void 0){let Re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),L=new si(f.framebufferWidth,f.framebufferHeight,{format:Ui,type:Ms,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Re=null,mt=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=v.stencil?Br:Ur,mt=v.stencil?Xr:_r);let ot={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};p=new XRWebGLBinding(s,t),d=p.createProjectionLayer(ot),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),L=new si(d.textureWidth,d.textureHeight,{format:Ui,type:Ms,depthTexture:new Go(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(o),_n.setContext(s),_n.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function me(fe){for(let Re=0;Re<fe.removed.length;Re++){let mt=fe.removed[Re],ye=E.indexOf(mt);ye>=0&&(E[ye]=null,A[ye].disconnect(mt))}for(let Re=0;Re<fe.added.length;Re++){let mt=fe.added[Re],ye=E.indexOf(mt);if(ye===-1){for(let gt=0;gt<A.length;gt++)if(gt>=E.length){E.push(mt),ye=gt;break}else if(E[gt]===null){E[gt]=mt,ye=gt;break}if(ye===-1)break}let ot=A[ye];ot&&ot.connect(mt)}}let q=new H,Se=new H;function j(fe,Re,mt){q.setFromMatrixPosition(Re.matrixWorld),Se.setFromMatrixPosition(mt.matrixWorld);let ye=q.distanceTo(Se),ot=Re.projectionMatrix.elements,gt=mt.projectionMatrix.elements,Pt=ot[14]/(ot[10]-1),Ft=ot[14]/(ot[10]+1),ge=(ot[9]+1)/ot[5],Me=(ot[9]-1)/ot[5],I=(ot[8]-1)/ot[0],vt=(gt[8]+1)/gt[0],_e=Pt*I,Oe=Pt*vt,Ae=ye/(-I+vt),It=Ae*-I;if(Re.matrixWorld.decompose(fe.position,fe.quaternion,fe.scale),fe.translateX(It),fe.translateZ(Ae),fe.matrixWorld.compose(fe.position,fe.quaternion,fe.scale),fe.matrixWorldInverse.copy(fe.matrixWorld).invert(),ot[10]===-1)fe.projectionMatrix.copy(Re.projectionMatrix),fe.projectionMatrixInverse.copy(Re.projectionMatrixInverse);else{let et=Pt+Ae,T=Ft+Ae,M=_e-It,Z=Oe+(ye-It),le=ge*Ft/T*et,ve=Me*Ft/T*et;fe.projectionMatrix.makePerspective(M,Z,le,ve,et,T),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert()}}function De(fe,Re){Re===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(Re.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let Re=fe.near,mt=fe.far;S.texture!==null&&(S.depthNear>0&&(Re=S.depthNear),S.depthFar>0&&(mt=S.depthFar)),w.near=X.near=B.near=Re,w.far=X.far=B.far=mt,(C!==w.near||he!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,he=w.far),B.layers.mask=fe.layers.mask|2,X.layers.mask=fe.layers.mask|4,w.layers.mask=B.layers.mask|X.layers.mask;let ye=fe.parent,ot=w.cameras;De(w,ye);for(let gt=0;gt<ot.length;gt++)De(ot[gt],ye);ot.length===2?j(w,B,X):w.projectionMatrix.copy(B.projectionMatrix),Ue(fe,w,ye)};function Ue(fe,Re,mt){mt===null?fe.matrix.copy(Re.matrixWorld):(fe.matrix.copy(mt.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(Re.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(Re.projectionMatrix),fe.projectionMatrixInverse.copy(Re.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=_c*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(fe){c=fe,d!==null&&(d.fixedFoveation=fe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=fe)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let ct=null;function Wt(fe,Re){if(h=Re.getViewerPose(u||a),y=Re,h!==null){let mt=h.views;f!==null&&(e.setRenderTargetFramebuffer(L,f.framebuffer),e.setRenderTarget(L));let ye=!1;mt.length!==w.cameras.length&&(w.cameras.length=0,ye=!0);for(let gt=0;gt<mt.length;gt++){let Pt=mt[gt],Ft=null;if(f!==null)Ft=f.getViewport(Pt);else{let Me=p.getViewSubImage(d,Pt);Ft=Me.viewport,gt===0&&(e.setRenderTargetTextures(L,Me.colorTexture,d.ignoreDepthValues?void 0:Me.depthStencilTexture),e.setRenderTarget(L))}let ge=R[gt];ge===void 0&&(ge=new yi,ge.layers.enable(gt),ge.viewport=new Rn,R[gt]=ge),ge.matrix.fromArray(Pt.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Pt.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),gt===0&&(w.matrix.copy(ge.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ye===!0&&w.cameras.push(ge)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")){let gt=p.getDepthInformation(mt[0]);gt&&gt.isValid&&gt.texture&&S.init(e,gt,s.renderState)}}for(let mt=0;mt<A.length;mt++){let ye=E[mt],ot=A[mt];ye!==null&&ot!==void 0&&ot.update(ye,Re,u||a)}ct&&ct(fe,Re),Re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Re}),y=null}let _n=new S0;_n.setAnimationLoop(Wt),this.setAnimationLoop=function(fe){ct=fe},this.dispose=function(){}}},$r=new Ki,Y1=new zn;function K1(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,ld(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,L,A,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),p(v,m)):m.isMeshPhongMaterial?(r(v,m),h(v,m)):m.isMeshStandardMaterial?(r(v,m),d(v,m),m.isMeshPhysicalMaterial&&f(v,m,E)):m.isMeshMatcapMaterial?(r(v,m),y(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),S(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?c(v,m,L,A):m.isSpriteMaterial?u(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===pi&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===pi&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let L=e.get(m),A=L.envMap,E=L.envMapRotation;A&&(v.envMap.value=A,$r.copy(E),$r.x*=-1,$r.y*=-1,$r.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),v.envMapRotation.value.setFromMatrix4(Y1.makeRotationFromEuler($r)),v.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function c(v,m,L,A){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*L,v.scale.value=A*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function p(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function d(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function f(v,m,L){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pi&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=L.texture,v.transmissionSamplerSize.value.set(L.width,L.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,m){m.matcap&&(v.matcap.value=m.matcap)}function S(v,m){let L=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(L.matrixWorld),v.nearDistance.value=L.shadow.camera.near,v.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(L,A){let E=A.program;n.uniformBlockBinding(L,E)}function u(L,A){let E=s[L.id];E===void 0&&(y(L),E=h(L),s[L.id]=E,L.addEventListener("dispose",v));let z=A.program;n.updateUBOMapping(L,z);let U=e.render.frame;r[L.id]!==U&&(d(L),r[L.id]=U)}function h(L){let A=p();L.__bindingPointIndex=A;let E=i.createBuffer(),z=L.__size,U=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,z,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,E),E}function p(){for(let L=0;L<o;L++)if(a.indexOf(L)===-1)return a.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(L){let A=s[L.id],E=L.uniforms,z=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let U=0,B=E.length;U<B;U++){let X=Array.isArray(E[U])?E[U]:[E[U]];for(let R=0,w=X.length;R<w;R++){let C=X[R];if(f(C,U,R,z)===!0){let he=C.__offset,te=Array.isArray(C.value)?C.value:[C.value],ie=0;for(let me=0;me<te.length;me++){let q=te[me],Se=S(q);typeof q=="number"||typeof q=="boolean"?(C.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,he+ie,C.__data)):q.isMatrix3?(C.__data[0]=q.elements[0],C.__data[1]=q.elements[1],C.__data[2]=q.elements[2],C.__data[3]=0,C.__data[4]=q.elements[3],C.__data[5]=q.elements[4],C.__data[6]=q.elements[5],C.__data[7]=0,C.__data[8]=q.elements[6],C.__data[9]=q.elements[7],C.__data[10]=q.elements[8],C.__data[11]=0):(q.toArray(C.__data,ie),ie+=Se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,he,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(L,A,E,z){let U=L.value,B=A+"_"+E;if(z[B]===void 0)return typeof U=="number"||typeof U=="boolean"?z[B]=U:z[B]=U.clone(),!0;{let X=z[B];if(typeof U=="number"||typeof U=="boolean"){if(X!==U)return z[B]=U,!0}else if(X.equals(U)===!1)return X.copy(U),!0}return!1}function y(L){let A=L.uniforms,E=0,z=16;for(let B=0,X=A.length;B<X;B++){let R=Array.isArray(A[B])?A[B]:[A[B]];for(let w=0,C=R.length;w<C;w++){let he=R[w],te=Array.isArray(he.value)?he.value:[he.value];for(let ie=0,me=te.length;ie<me;ie++){let q=te[ie],Se=S(q),j=E%z,De=j%Se.boundary,Ue=j+De;E+=De,Ue!==0&&z-Ue<Se.storage&&(E+=z-Ue),he.__data=new Float32Array(Se.storage/Float32Array.BYTES_PER_ELEMENT),he.__offset=E,E+=Se.storage}}}let U=E%z;return U>0&&(E+=z-U),L.__size=E,L.__cache={},this}function S(L){let A={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(A.boundary=4,A.storage=4):L.isVector2?(A.boundary=8,A.storage=8):L.isVector3||L.isColor?(A.boundary=16,A.storage=12):L.isVector4?(A.boundary=16,A.storage=16):L.isMatrix3?(A.boundary=48,A.storage=48):L.isMatrix4?(A.boundary=64,A.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),A}function v(L){let A=L.target;A.removeEventListener("dispose",v);let E=a.indexOf(A.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let L in s)i.deleteBuffer(s[L]);a=[],s={},r={}}return{bind:c,update:u,dispose:m}}var Yu=class{constructor(e={}){let{canvas:t=qm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let y=new Uint32Array(4),S=new Int32Array(4),v=null,m=null,L=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=di,this.toneMapping=Vs,this.toneMappingExposure=1;let E=this,z=!1,U=0,B=0,X=null,R=-1,w=null,C=new Rn,he=new Rn,te=null,ie=new qt(0),me=0,q=t.width,Se=t.height,j=1,De=null,Ue=null,ct=new Rn(0,0,q,Se),Wt=new Rn(0,0,q,Se),_n=!1,fe=new Ho,Re=!1,mt=!1,ye=new zn,ot=new zn,gt=new H,Pt=new Rn,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Me(){return X===null?j:1}let I=n;function vt(b,V){return t.getContext(b,V)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ze,!1),I===null){let V="webgl2";if(I=vt(V,b),I===null)throw vt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let _e,Oe,Ae,It,et,T,M,Z,le,ve,ce,ft,Pe,at,nn,xe,We,ke,Rt,st,cn,Zt,Cn,F;function qe(){_e=new dy(I),_e.init(),Zt=new W1(I,_e),Oe=new oy(I,_e,e,Zt),Ae=new V1(I,_e),Oe.reverseDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),It=new gy(I),et=new C1,T=new G1(I,_e,Ae,et,Oe,Zt,It),M=new cy(E),Z=new fy(E),le=new Sv(I),Cn=new ry(I,le),ve=new py(I,le,It,Cn),ce=new xy(I,ve,le,It),Rt=new vy(I,Oe,T),xe=new ly(et),ft=new R1(E,M,Z,_e,Oe,Cn,xe),Pe=new K1(E,et),at=new I1,nn=new B1(_e),ke=new sy(E,M,Z,Ae,ce,f,c),We=new k1(E,ce,Oe),F=new $1(I,It,Oe,Ae),st=new ay(I,_e,It),cn=new my(I,_e,It),It.programs=ft.programs,E.capabilities=Oe,E.extensions=_e,E.properties=et,E.renderLists=at,E.shadowMap=We,E.state=Ae,E.info=It}qe();let re=new Td(E,I);this.xr=re,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=_e.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=_e.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(b){b!==void 0&&(j=b,this.setSize(q,Se,!1))},this.getSize=function(b){return b.set(q,Se)},this.setSize=function(b,V,J=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,Se=V,t.width=Math.floor(b*j),t.height=Math.floor(V*j),J===!0&&(t.style.width=b+"px",t.style.height=V+"px"),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(q*j,Se*j).floor()},this.setDrawingBufferSize=function(b,V,J){q=b,Se=V,j=J,t.width=Math.floor(b*J),t.height=Math.floor(V*J),this.setViewport(0,0,b,V)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(ct)},this.setViewport=function(b,V,J,$){b.isVector4?ct.set(b.x,b.y,b.z,b.w):ct.set(b,V,J,$),Ae.viewport(C.copy(ct).multiplyScalar(j).round())},this.getScissor=function(b){return b.copy(Wt)},this.setScissor=function(b,V,J,$){b.isVector4?Wt.set(b.x,b.y,b.z,b.w):Wt.set(b,V,J,$),Ae.scissor(he.copy(Wt).multiplyScalar(j).round())},this.getScissorTest=function(){return _n},this.setScissorTest=function(b){Ae.setScissorTest(_n=b)},this.setOpaqueSort=function(b){De=b},this.setTransparentSort=function(b){Ue=b},this.getClearColor=function(b){return b.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(b=!0,V=!0,J=!0){let $=0;if(b){let W=!1;if(X!==null){let Ee=X.texture.format;W=Ee===gu||Ee===mu||Ee===pu}if(W){let Ee=X.texture.type,Qe=Ee===Ms||Ee===_r||Ee===Wa||Ee===Xr||Ee===fu||Ee===du,tt=ke.getClearColor(),ut=ke.getClearAlpha(),bt=tt.r,Tt=tt.g,dt=tt.b;Qe?(y[0]=bt,y[1]=Tt,y[2]=dt,y[3]=ut,I.clearBufferuiv(I.COLOR,0,y)):(S[0]=bt,S[1]=Tt,S[2]=dt,S[3]=ut,I.clearBufferiv(I.COLOR,0,S))}else $|=I.COLOR_BUFFER_BIT}V&&($|=I.DEPTH_BUFFER_BIT),J&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),ke.dispose(),at.dispose(),nn.dispose(),et.dispose(),M.dispose(),Z.dispose(),ce.dispose(),Cn.dispose(),F.dispose(),ft.dispose(),re.dispose(),re.removeEventListener("sessionstart",Qa),re.removeEventListener("sessionend",pl),qn.stop()};function pe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Xe(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let b=It.autoReset,V=We.enabled,J=We.autoUpdate,$=We.needsUpdate,W=We.type;qe(),It.autoReset=b,We.enabled=V,We.autoUpdate=J,We.needsUpdate=$,We.type=W}function Ze(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ht(b){let V=b.target;V.removeEventListener("dispose",Ht),In(V)}function In(b){Yn(b),et.remove(b)}function Yn(b){let V=et.get(b).programs;V!==void 0&&(V.forEach(function(J){ft.releaseProgram(J)}),b.isShaderMaterial&&ft.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,J,$,W,Ee){V===null&&(V=Ft);let Qe=W.isMesh&&W.matrixWorld.determinant()<0,tt=ji(b,V,J,$,W);Ae.setMaterial($,Qe);let ut=J.index,bt=1;if($.wireframe===!0){if(ut=ve.getWireframeAttribute(J),ut===void 0)return;bt=2}let Tt=J.drawRange,dt=J.attributes.position,Qt=Tt.start*bt,Mn=(Tt.start+Tt.count)*bt;Ee!==null&&(Qt=Math.max(Qt,Ee.start*bt),Mn=Math.min(Mn,(Ee.start+Ee.count)*bt)),ut!==null?(Qt=Math.max(Qt,0),Mn=Math.min(Mn,ut.count)):dt!=null&&(Qt=Math.max(Qt,0),Mn=Math.min(Mn,dt.count));let Zn=Mn-Qt;if(Zn<0||Zn===1/0)return;Cn.setup(W,$,tt,J,ut);let Bn,an=st;if(ut!==null&&(Bn=le.get(ut),an=cn,an.setIndex(Bn)),W.isMesh)$.wireframe===!0?(Ae.setLineWidth($.wireframeLinewidth*Me()),an.setMode(I.LINES)):an.setMode(I.TRIANGLES);else if(W.isLine){let wt=$.linewidth;wt===void 0&&(wt=1),Ae.setLineWidth(wt*Me()),W.isLineSegments?an.setMode(I.LINES):W.isLineLoop?an.setMode(I.LINE_LOOP):an.setMode(I.LINE_STRIP)}else W.isPoints?an.setMode(I.POINTS):W.isSprite&&an.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)an.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))an.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let wt=W._multiDrawStarts,En=W._multiDrawCounts,on=W._multiDrawCount,Bi=ut?le.get(ut).bytesPerElement:1,Ss=et.get($).currentProgram.getUniforms();for(let li=0;li<on;li++)Ss.setValue(I,"_gl_DrawID",li),an.render(wt[li]/Bi,En[li])}else if(W.isInstancedMesh)an.renderInstances(Qt,Zn,W.count);else if(J.isInstancedBufferGeometry){let wt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,En=Math.min(J.instanceCount,wt);an.renderInstances(Qt,Zn,En)}else an.render(Qt,Zn)};function yn(b,V,J){b.transparent===!0&&b.side===ri&&b.forceSinglePass===!1?(b.side=pi,b.needsUpdate=!0,Ln(b,V,J),b.side=os,b.needsUpdate=!0,Ln(b,V,J),b.side=ri):Ln(b,V,J)}this.compile=function(b,V,J=null){J===null&&(J=b),m=nn.get(J),m.init(V),A.push(m),J.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),b!==J&&b.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let $=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Ee=W.material;if(Ee)if(Array.isArray(Ee))for(let Qe=0;Qe<Ee.length;Qe++){let tt=Ee[Qe];yn(tt,J,W),$.add(tt)}else yn(Ee,J,W),$.add(Ee)}),A.pop(),m=null,$},this.compileAsync=function(b,V,J=null){let $=this.compile(b,V,J);return new Promise(W=>{function Ee(){if($.forEach(function(Qe){et.get(Qe).currentProgram.isReady()&&$.delete(Qe)}),$.size===0){W(b);return}setTimeout(Ee,10)}_e.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let wi=null;function Fi(b){wi&&wi(b)}function Qa(){qn.stop()}function pl(){qn.start()}let qn=new S0;qn.setAnimationLoop(Fi),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(b){wi=b,re.setAnimationLoop(b),b===null?qn.stop():qn.start()},re.addEventListener("sessionstart",Qa),re.addEventListener("sessionend",pl),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(V),V=re.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,V,X),m=nn.get(b,A.length),m.init(V),A.push(m),ot.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),fe.setFromProjectionMatrix(ot),mt=this.localClippingEnabled,Re=xe.init(this.clippingPlanes,mt),v=at.get(b,L.length),v.init(),L.push(v),re.enabled===!0&&re.isPresenting===!0){let Ee=E.xr.getDepthSensingMesh();Ee!==null&&jr(Ee,V,-1/0,E.sortObjects)}jr(b,V,0,E.sortObjects),v.finish(),E.sortObjects===!0&&v.sort(De,Ue),ge=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ge&&ke.addToRenderList(v,b),this.info.render.frame++,Re===!0&&xe.beginShadows();let J=m.state.shadowsArray;We.render(J,b,V),Re===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=v.opaque,W=v.transmissive;if(m.setupLights(),V.isArrayCamera){let Ee=V.cameras;if(W.length>0)for(let Qe=0,tt=Ee.length;Qe<tt;Qe++){let ut=Ee[Qe];gl($,W,b,ut)}ge&&ke.render(b);for(let Qe=0,tt=Ee.length;Qe<tt;Qe++){let ut=Ee[Qe];ml(v,b,ut,ut.viewport)}}else W.length>0&&gl($,W,b,V),ge&&ke.render(b),ml(v,b,V);X!==null&&(T.updateMultisampleRenderTarget(X),T.updateRenderTargetMipmap(X)),b.isScene===!0&&b.onAfterRender(E,b,V),Cn.resetDefaultState(),R=-1,w=null,A.pop(),A.length>0?(m=A[A.length-1],Re===!0&&xe.setGlobalState(E.clippingPlanes,m.state.camera)):m=null,L.pop(),L.length>0?v=L[L.length-1]:v=null};function jr(b,V,J,$){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)J=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||fe.intersectsSprite(b)){$&&Pt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ot);let Qe=ce.update(b),tt=b.material;tt.visible&&v.push(b,Qe,tt,J,Pt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||fe.intersectsObject(b))){let Qe=ce.update(b),tt=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Pt.copy(b.boundingSphere.center)):(Qe.boundingSphere===null&&Qe.computeBoundingSphere(),Pt.copy(Qe.boundingSphere.center)),Pt.applyMatrix4(b.matrixWorld).applyMatrix4(ot)),Array.isArray(tt)){let ut=Qe.groups;for(let bt=0,Tt=ut.length;bt<Tt;bt++){let dt=ut[bt],Qt=tt[dt.materialIndex];Qt&&Qt.visible&&v.push(b,Qe,Qt,J,Pt.z,dt)}}else tt.visible&&v.push(b,Qe,tt,J,Pt.z,null)}}let Ee=b.children;for(let Qe=0,tt=Ee.length;Qe<tt;Qe++)jr(Ee[Qe],V,J,$)}function ml(b,V,J,$){let W=b.opaque,Ee=b.transmissive,Qe=b.transparent;m.setupLightsView(J),Re===!0&&xe.setGlobalState(E.clippingPlanes,J),$&&Ae.viewport(C.copy($)),W.length>0&&Ni(W,V,J),Ee.length>0&&Ni(Ee,V,J),Qe.length>0&&Ni(Qe,V,J),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function gl(b,V,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new si(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?Ci:Ms,minFilter:xr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gn.workingColorSpace}));let Ee=m.state.transmissionRenderTarget[$.id],Qe=$.viewport||C;Ee.setSize(Qe.z,Qe.w);let tt=E.getRenderTarget();E.setRenderTarget(Ee),E.getClearColor(ie),me=E.getClearAlpha(),me<1&&E.setClearColor(16777215,.5),E.clear(),ge&&ke.render(J);let ut=E.toneMapping;E.toneMapping=Vs;let bt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),Re===!0&&xe.setGlobalState(E.clippingPlanes,$),Ni(b,J,$),T.updateMultisampleRenderTarget(Ee),T.updateRenderTargetMipmap(Ee),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let dt=0,Qt=V.length;dt<Qt;dt++){let Mn=V[dt],Zn=Mn.object,Bn=Mn.geometry,an=Mn.material,wt=Mn.group;if(an.side===ri&&Zn.layers.test($.layers)){let En=an.side;an.side=pi,an.needsUpdate=!0,ea(Zn,J,$,Bn,an,wt),an.side=En,an.needsUpdate=!0,Tt=!0}}Tt===!0&&(T.updateMultisampleRenderTarget(Ee),T.updateRenderTargetMipmap(Ee))}E.setRenderTarget(tt),E.setClearColor(ie,me),bt!==void 0&&($.viewport=bt),E.toneMapping=ut}function Ni(b,V,J){let $=V.isScene===!0?V.overrideMaterial:null;for(let W=0,Ee=b.length;W<Ee;W++){let Qe=b[W],tt=Qe.object,ut=Qe.geometry,bt=$===null?Qe.material:$,Tt=Qe.group;tt.layers.test(J.layers)&&ea(tt,V,J,ut,bt,Tt)}}function ea(b,V,J,$,W,Ee){b.onBeforeRender(E,V,J,$,W,Ee),b.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(E,V,J,$,b,Ee),W.transparent===!0&&W.side===ri&&W.forceSinglePass===!1?(W.side=pi,W.needsUpdate=!0,E.renderBufferDirect(J,V,$,W,b,Ee),W.side=os,W.needsUpdate=!0,E.renderBufferDirect(J,V,$,W,b,Ee),W.side=ri):E.renderBufferDirect(J,V,$,W,b,Ee),b.onAfterRender(E,V,J,$,W,Ee)}function Ln(b,V,J){V.isScene!==!0&&(V=Ft);let $=et.get(b),W=m.state.lights,Ee=m.state.shadowsArray,Qe=W.state.version,tt=ft.getParameters(b,W.state,Ee,V,J),ut=ft.getProgramCacheKey(tt),bt=$.programs;$.environment=b.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(b.isMeshStandardMaterial?Z:M).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,bt===void 0&&(b.addEventListener("dispose",Ht),bt=new Map,$.programs=bt);let Tt=bt.get(ut);if(Tt!==void 0){if($.currentProgram===Tt&&$.lightsStateVersion===Qe)return rt(b,tt),Tt}else tt.uniforms=ft.getUniforms(b),b.onBeforeCompile(tt,E),Tt=ft.acquireProgram(tt,ut),bt.set(ut,Tt),$.uniforms=tt.uniforms;let dt=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(dt.clippingPlanes=xe.uniform),rt(b,tt),$.needsLights=mi(b),$.lightsStateVersion=Qe,$.needsLights&&(dt.ambientLightColor.value=W.state.ambient,dt.lightProbe.value=W.state.probe,dt.directionalLights.value=W.state.directional,dt.directionalLightShadows.value=W.state.directionalShadow,dt.spotLights.value=W.state.spot,dt.spotLightShadows.value=W.state.spotShadow,dt.rectAreaLights.value=W.state.rectArea,dt.ltc_1.value=W.state.rectAreaLTC1,dt.ltc_2.value=W.state.rectAreaLTC2,dt.pointLights.value=W.state.point,dt.pointLightShadows.value=W.state.pointShadow,dt.hemisphereLights.value=W.state.hemi,dt.directionalShadowMap.value=W.state.directionalShadowMap,dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,dt.spotShadowMap.value=W.state.spotShadowMap,dt.spotLightMatrix.value=W.state.spotLightMatrix,dt.spotLightMap.value=W.state.spotLightMap,dt.pointShadowMap.value=W.state.pointShadowMap,dt.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=Tt,$.uniformsList=null,Tt}function Nt(b){if(b.uniformsList===null){let V=b.currentProgram.getUniforms();b.uniformsList=Ya.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function rt(b,V){let J=et.get(b);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function ji(b,V,J,$,W){V.isScene!==!0&&(V=Ft),T.resetTextureUnits();let Ee=V.fog,Qe=$.isMeshStandardMaterial?V.environment:null,tt=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Or,ut=($.isMeshStandardMaterial?Z:M).get($.envMap||Qe),bt=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Tt=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),dt=!!J.morphAttributes.position,Qt=!!J.morphAttributes.normal,Mn=!!J.morphAttributes.color,Zn=Vs;$.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Zn=E.toneMapping);let Bn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,an=Bn!==void 0?Bn.length:0,wt=et.get($),En=m.state.lights;if(Re===!0&&(mt===!0||b!==w)){let jn=b===w&&$.id===R;xe.setState($,b,jn)}let on=!1;$.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==En.state.version||wt.outputColorSpace!==tt||W.isBatchedMesh&&wt.batching===!1||!W.isBatchedMesh&&wt.batching===!0||W.isBatchedMesh&&wt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&wt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&wt.instancing===!1||!W.isInstancedMesh&&wt.instancing===!0||W.isSkinnedMesh&&wt.skinning===!1||!W.isSkinnedMesh&&wt.skinning===!0||W.isInstancedMesh&&wt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&wt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&wt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&wt.instancingMorph===!1&&W.morphTexture!==null||wt.envMap!==ut||$.fog===!0&&wt.fog!==Ee||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==xe.numPlanes||wt.numIntersection!==xe.numIntersection)||wt.vertexAlphas!==bt||wt.vertexTangents!==Tt||wt.morphTargets!==dt||wt.morphNormals!==Qt||wt.morphColors!==Mn||wt.toneMapping!==Zn||wt.morphTargetsCount!==an)&&(on=!0):(on=!0,wt.__version=$.version);let Bi=wt.currentProgram;on===!0&&(Bi=Ln($,V,W));let Ss=!1,li=!1,On=!1,be=Bi.getUniforms(),Un=wt.uniforms;if(Ae.useProgram(Bi.program)&&(Ss=!0,li=!0,On=!0),$.id!==R&&(R=$.id,li=!0),Ss||w!==b){Ae.buffers.depth.getReversed()?(ye.copy(b.projectionMatrix),Zm(ye),Ym(ye),be.setValue(I,"projectionMatrix",ye)):be.setValue(I,"projectionMatrix",b.projectionMatrix),be.setValue(I,"viewMatrix",b.matrixWorldInverse);let ei=be.map.cameraPosition;ei!==void 0&&ei.setValue(I,gt.setFromMatrixPosition(b.matrixWorld)),Oe.logarithmicDepthBuffer&&be.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&be.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,li=!0,On=!0)}if(W.isSkinnedMesh){be.setOptional(I,W,"bindMatrix"),be.setOptional(I,W,"bindMatrixInverse");let jn=W.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),be.setValue(I,"boneTexture",jn.boneTexture,T))}W.isBatchedMesh&&(be.setOptional(I,W,"batchingTexture"),be.setValue(I,"batchingTexture",W._matricesTexture,T),be.setOptional(I,W,"batchingIdTexture"),be.setValue(I,"batchingIdTexture",W._indirectTexture,T),be.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&be.setValue(I,"batchingColorTexture",W._colorsTexture,T));let Ei=J.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&Rt.update(W,J,Bi),(li||wt.receiveShadow!==W.receiveShadow)&&(wt.receiveShadow=W.receiveShadow,be.setValue(I,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Un.envMap.value=ut,Un.flipEnvMap.value=ut.isCubeTexture&&ut.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&V.environment!==null&&(Un.envMapIntensity.value=V.environmentIntensity),li&&(be.setValue(I,"toneMappingExposure",E.toneMappingExposure),wt.needsLights&&Xn(Un,On),Ee&&$.fog===!0&&Pe.refreshFogUniforms(Un,Ee),Pe.refreshMaterialUniforms(Un,$,j,Se,m.state.transmissionRenderTarget[b.id]),Ya.upload(I,Nt(wt),Un,T)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ya.upload(I,Nt(wt),Un,T),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&be.setValue(I,"center",W.center),be.setValue(I,"modelViewMatrix",W.modelViewMatrix),be.setValue(I,"normalMatrix",W.normalMatrix),be.setValue(I,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let jn=$.uniformsGroups;for(let ei=0,na=jn.length;ei<na;ei++){let es=jn[ei];F.update(es,Bi),F.bind(es,Bi)}}return Bi}function Xn(b,V){b.ambientLightColor.needsUpdate=V,b.lightProbe.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function mi(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(b,V,J){et.get(b.texture).__webglTexture=V,et.get(b.depthTexture).__webglTexture=J;let $=et.get(b);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=J===void 0,$.__autoAllocateDepthBuffer||_e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,V){let J=et.get(b);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(b,V=0,J=0){X=b,U=V,B=J;let $=!0,W=null,Ee=!1,Qe=!1;if(b){let ut=et.get(b);if(ut.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(ut.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(ut.__hasExternalTextures)T.rebindTextures(b,et.get(b.texture).__webglTexture,et.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let dt=b.depthTexture;if(ut.__boundDepthTexture!==dt){if(dt!==null&&et.has(dt)&&(b.width!==dt.image.width||b.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let bt=b.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(Qe=!0);let Tt=et.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Tt[V])?W=Tt[V][J]:W=Tt[V],Ee=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?W=et.get(b).__webglMultisampledFramebuffer:Array.isArray(Tt)?W=Tt[J]:W=Tt,C.copy(b.viewport),he.copy(b.scissor),te=b.scissorTest}else C.copy(ct).multiplyScalar(j).floor(),he.copy(Wt).multiplyScalar(j).floor(),te=_n;if(Ae.bindFramebuffer(I.FRAMEBUFFER,W)&&$&&Ae.drawBuffers(b,W),Ae.viewport(C),Ae.scissor(he),Ae.setScissorTest(te),Ee){let ut=et.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,ut.__webglTexture,J)}else if(Qe){let ut=et.get(b.texture),bt=V||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ut.__webglTexture,J||0,bt)}R=-1},this.readRenderTargetPixels=function(b,V,J,$,W,Ee,Qe){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Qe!==void 0&&(tt=tt[Qe]),tt){Ae.bindFramebuffer(I.FRAMEBUFFER,tt);try{let ut=b.texture,bt=ut.format,Tt=ut.type;if(!Oe.textureFormatReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-$&&J>=0&&J<=b.height-W&&I.readPixels(V,J,$,W,Zt.convert(bt),Zt.convert(Tt),Ee)}finally{let ut=X!==null?et.get(X).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(b,V,J,$,W,Ee,Qe){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Qe!==void 0&&(tt=tt[Qe]),tt){let ut=b.texture,bt=ut.format,Tt=ut.type;if(!Oe.textureFormatReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=b.width-$&&J>=0&&J<=b.height-W){Ae.bindFramebuffer(I.FRAMEBUFFER,tt);let dt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,dt),I.bufferData(I.PIXEL_PACK_BUFFER,Ee.byteLength,I.STREAM_READ),I.readPixels(V,J,$,W,Zt.convert(bt),Zt.convert(Tt),0);let Qt=X!==null?et.get(X).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,Qt);let Mn=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Xm(I,Mn,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,dt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ee),I.deleteBuffer(dt),I.deleteSync(Mn),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,V=null,J=0){b.isTexture!==!0&&(Zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,b=arguments[1]);let $=Math.pow(2,-J),W=Math.floor(b.image.width*$),Ee=Math.floor(b.image.height*$),Qe=V!==null?V.x:0,tt=V!==null?V.y:0;T.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,Qe,tt,W,Ee),Ae.unbindTexture()};let Mr=I.createFramebuffer(),ta=I.createFramebuffer();this.copyTextureToTexture=function(b,V,J=null,$=null,W=0,Ee=null){b.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,b=arguments[1],V=arguments[2],Ee=arguments[3]||0,J=null),Ee===null&&(W!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=W,W=0):Ee=0);let Qe,tt,ut,bt,Tt,dt,Qt,Mn,Zn,Bn=b.isCompressedTexture?b.mipmaps[Ee]:b.image;if(J!==null)Qe=J.max.x-J.min.x,tt=J.max.y-J.min.y,ut=J.isBox3?J.max.z-J.min.z:1,bt=J.min.x,Tt=J.min.y,dt=J.isBox3?J.min.z:0;else{let Ei=Math.pow(2,-W);Qe=Math.floor(Bn.width*Ei),tt=Math.floor(Bn.height*Ei),b.isDataArrayTexture?ut=Bn.depth:b.isData3DTexture?ut=Math.floor(Bn.depth*Ei):ut=1,bt=0,Tt=0,dt=0}$!==null?(Qt=$.x,Mn=$.y,Zn=$.z):(Qt=0,Mn=0,Zn=0);let an=Zt.convert(V.format),wt=Zt.convert(V.type),En;V.isData3DTexture?(T.setTexture3D(V,0),En=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(T.setTexture2DArray(V,0),En=I.TEXTURE_2D_ARRAY):(T.setTexture2D(V,0),En=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);let on=I.getParameter(I.UNPACK_ROW_LENGTH),Bi=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ss=I.getParameter(I.UNPACK_SKIP_PIXELS),li=I.getParameter(I.UNPACK_SKIP_ROWS),On=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Bn.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Bn.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,bt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Tt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,dt);let be=b.isDataArrayTexture||b.isData3DTexture,Un=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){let Ei=et.get(b),jn=et.get(V),ei=et.get(Ei.__renderTarget),na=et.get(jn.__renderTarget);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,ei.__webglFramebuffer),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,na.__webglFramebuffer);for(let es=0;es<ut;es++)be&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,et.get(b).__webglTexture,W,dt+es),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,et.get(V).__webglTexture,Ee,Zn+es)),I.blitFramebuffer(bt,Tt,Qe,tt,Qt,Mn,Qe,tt,I.DEPTH_BUFFER_BIT,I.NEAREST);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||et.has(b)){let Ei=et.get(b),jn=et.get(V);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,Mr),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,ta);for(let ei=0;ei<ut;ei++)be?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ei.__webglTexture,W,dt+ei):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ei.__webglTexture,W),Un?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,jn.__webglTexture,Ee,Zn+ei):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,jn.__webglTexture,Ee),W!==0?I.blitFramebuffer(bt,Tt,Qe,tt,Qt,Mn,Qe,tt,I.COLOR_BUFFER_BIT,I.NEAREST):Un?I.copyTexSubImage3D(En,Ee,Qt,Mn,Zn+ei,bt,Tt,Qe,tt):I.copyTexSubImage2D(En,Ee,Qt,Mn,bt,Tt,Qe,tt);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Un?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(En,Ee,Qt,Mn,Zn,Qe,tt,ut,an,wt,Bn.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(En,Ee,Qt,Mn,Zn,Qe,tt,ut,an,Bn.data):I.texSubImage3D(En,Ee,Qt,Mn,Zn,Qe,tt,ut,an,wt,Bn):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ee,Qt,Mn,Qe,tt,an,wt,Bn.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ee,Qt,Mn,Bn.width,Bn.height,an,Bn.data):I.texSubImage2D(I.TEXTURE_2D,Ee,Qt,Mn,Qe,tt,an,wt,Bn);I.pixelStorei(I.UNPACK_ROW_LENGTH,on),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Bi),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ss),I.pixelStorei(I.UNPACK_SKIP_ROWS,li),I.pixelStorei(I.UNPACK_SKIP_IMAGES,On),Ee===0&&V.generateMipmaps&&I.generateMipmap(En),Ae.unbindTexture()},this.copyTextureToTexture3D=function(b,V,J=null,$=null,W=0){return b.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,$=arguments[1]||null,b=arguments[2],V=arguments[3],W=arguments[4]||0),Zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,V,J,$,W)},this.initRenderTarget=function(b){et.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),Ae.unbindTexture()},this.resetState=function(){U=0,B=0,X=null,Ae.reset(),Cn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=gn._getDrawingBufferColorSpace(e),t.unpackColorSpace=gn._getUnpackColorSpace()}};var $u={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Q1=new Va(-1,1,1,-1,0,1),Rd=class extends Dn{constructor(){super(),this.setAttribute("position",new Nn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nn([0,2,0,0,2,0],2))}},j1=new Rd,yr=class{constructor(e){this._mesh=new Sn(j1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Q1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var $a=class extends Wi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ws.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new yr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var dl=class extends Wi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ju=class extends Wi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Qu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Te);this._width=n.width,this._height=n.height,t=new si(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ci}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $a($u),this.copyPass.material.blending=ls,this.clock=new Gr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}dl!==void 0&&(a instanceof dl?n=!0:a instanceof Ju&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ju=class extends Wi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new qt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var R0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ja=class i extends Wi{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new qt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new si(r,a,{type:Ci}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let d=new si(r,a,{type:Ci});d.texture.name="UnrealBloomPass.h"+p,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new si(r,a,{type:Ci});f.texture.name="UnrealBloomPass.v"+p,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=R0;this.highPassUniforms=Ws.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Te(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=$u;this.copyUniforms=Ws.clone(h.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:vr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new qt,this.oldClearAlpha=1,this.basic=new kr,this.fsQuad=new yr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Te(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ja.BlurDirectionX=new Te(1,0);Ja.BlurDirectionY=new Te(0,1);var C0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var eh=class extends Wi{constructor(){super();let e=C0;this.uniforms=Ws.clone(e.uniforms),this.material=new el({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new yr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gn.getTransfer(this._outputColorSpace)===wn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===iu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===su?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===au?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ou?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ga&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let c=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=H,h=(l,g,x)=>new u(l,g,x),p=Math.PI*2,d=(l,g,x)=>Math.min(x,Math.max(g,l)),f=(l,g,x)=>{let _=d((x-l)/(g-l),0,1);return _*_*(3-2*_)},y=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),S=()=>{let l=0;for(let g=0;g<4;g++)l+=y();return(l-2)*.87},v=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new qt().setRGB(l[0],l[1],l[2],di));function m(l,g){l=d(l,0,1)*6;let x=Math.min(5,Math.floor(l));return(g||new qt).copy(v[x]).lerp(v[x+1],l-x)}let L=new qt(1,.97,.92),A=l=>1.47+.15*l,E=1.05,z={x:0,z:.34};function U(l){let g=[];for(let x=0;x<3;x++){let _=l+x*p/3;g.push([z.x+E*Math.cos(_),z.z+E*Math.sin(_)])}return g}function B(l,g,x,_,P,N){let O=-(l*x+g*_),D=P/N,G=1-D*D*(1-O*O);if(G<0)return null;let ee=D*O-Math.sqrt(G);return[D*l+ee*x,D*g+ee*_]}function X(l,g){let x=U(l),_=-50,P=0,N=1,O=0,D=!1,G=[];for(let ee=0;ee<6;ee++){let ne=null;for(let se=0;se<3;se++){let ae=x[se],de=x[(se+1)%3],Ie=de[0]-ae[0],He=de[1]-ae[1],lt=N*He-O*Ie;if(Math.abs(lt)<1e-9)continue;let Ve=((ae[0]-_)*He-(ae[1]-P)*Ie)/lt,Lt=((ae[0]-_)*O-(ae[1]-P)*N)/lt;if(Ve>1e-6&&Lt>=0&&Lt<=1&&(!ne||Ve<ne.t)){let Ne=He,_t=-Ie,yt=Math.hypot(Ne,_t);Ne/=yt,_t/=yt;let hn=(ae[0]+de[0])/2-z.x,fn=(ae[1]+de[1])/2-z.z;Ne*hn+_t*fn<0&&(Ne=-Ne,_t=-_t),ne={t:Ve,nx:Ne,nz:_t,s:Lt,k:se}}}if(!ne)return null;if(_+=N*ne.t,P+=O*ne.t,G.push([_,P,ne.s,ne.k]),D){let se=B(N,O,-ne.nx,-ne.nz,g,1);if(se)return{ein:G[0],aus:[_,P],d:se};let ae=N*ne.nx+O*ne.nz;N-=2*ae*ne.nx,O-=2*ae*ne.nz}else{let se=B(N,O,ne.nx,ne.nz,1,g);if(!se)return null;N=se[0],O=se[1],D=!0}}return null}let R=0,w=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let g=X(l,A(.5));if(!g)continue;let x=Math.atan2(g.d[1],g.d[0]);x>.2&&x<w&&g.ein[2]>.3&&g.ein[2]<.7&&(w=x,R=l)}let C={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},he=l=>d((l-C.geburt[0])/(C.geburt[1]-C.geburt[0]),0,1),te=C.bruch,ie=C.ideen[1]+8e-4,me={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},q=7,Se=c?.4:.25,j=-22,De=[28,45],Ue=60,ct=-18.5,Wt=-4.6,_n=-8.6,fe=3.6,Re=1.1,mt=l=>fe*(1-.93*f(_n,Wt,l)),ye=j+.8,ot=ct-.75,gt=ot+.3,Pt=2.6,Ft=8,ge=1.26,Me=c?1.4:1.9,I=.55,vt=gt+Pt+2.45,_e=l=>vt+l*ge,Oe=8.6,Ae=1,It=.35,et=1.5,T=9.4,M=1,Z=T+(q-1)*M,le=l=>Oe+(l-3)*Ae,ve=l=>et*(l-3)*(l-3)/9,ce=l=>2*et*(l-3)/(9*Ae),ft=l=>T+l*M,Pe=Math.ceil(Ue/Se)+1,at=Math.ceil((Z+2)/Se)+1,nn=l=>l/(q-1),xe=[];for(let l=0;l<q;l++)xe.push(X(R,A(nn(l))));let We=xe[0].ein[0],ke=[{s:De[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:De[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];ke.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=m(l.u)});let Rt=new Float32Array(q),st=c?Z+1.05:Z+.15;function cn(l,g,x){let _=ke[l];return g!==_.leit?0:l===ke.length-1?1-f(_.unten_s+.6,_.unten_s+3,x):1}let Zt=h(),Cn=h(),F=[0,0,0,0];function qe(l,g,x){let _=g.d[1]/g.d[0],P=g.aus[1],N=g.aus[0],O=le(l),D=ft(l),G=2*(N+(O-P)/_)-D,ee=Math.max(D-G,.5),ne=d((x-G)/ee,0,1);return x<=G?(F[0]=P+_*(x-N),F[1]=_):x>=D?(F[0]=O,F[1]=0):(F[0]=P+_*(G-N)+_*(x-G-ee*ne*ne*ne*(1-.5*ne)),F[1]=_*(1-ne*ne*(3-2*ne))),F[2]=ne,F[3]=ve(l)*f(G,D+1.5,x),F}function re(l,g,x,_,P){let N=x[l],O=f(1.5,6,g),D=(N.aus[0]+N.d[0]*g)*(1-O)+g*O,G=qe(l,N,D),ee=G[0],ne=G[1],se=G[2],ae=G[3],de=l===3?0:ae/ve(l);_.set(ee,-D,ae),P.set(1,ne,ce(l)*de+.42*Math.sin(Math.PI*se)).normalize();let Ie=l<q-1?l+1:l-1;G=qe(Ie,x[Ie],D);let He=Math.max(.012,Math.hypot(G[0]-ee,G[3]-ae)/Math.sqrt(1+ne*ne)*.52),lt=Math.min(He,It)*(1+(l===ke[0].leit?.78:.55)*Rt[l]*f(T-1.2,T-.2,g)),Ve=1-f(.8,1.15,He/It);for(let _t=0;_t<ke.length;_t++){let yt=ke[_t],hn=_t===ke.length-1;if(g<yt.oben_s-7||!hn&&g>yt.unten_s+6.4)continue;let fn=f(yt.oben_s-7,yt.oben_s-.8,g)*(hn?1:1-f(yt.unten_s+.8,yt.unten_s+6.4,g)),Ye=0,kt=0;for(let K=0;K<q;K++){let St=1+1.4*cn(_t,K,g);Ye+=St,K<l&&(kt+=St)}let $t=1+1.4*cn(_t,l,g);Zt.set(Oe+((kt+$t/2)/Ye-.5)*yt.b,-g,-.06),_.lerp(Zt,fn),Cn.set(1,0,0),P.lerp(Cn,fn).normalize(),lt+=($t/Ye*yt.b/2*1.02-lt)*fn,Ve=Math.max(Ve,fn)}let Lt=ke[1].unten_s+.8,Ne=d((g-Lt)/(Ue-.15-Lt),0,1);return Ne>0&&(_.x+=(Oe-_.x)*Ne,_.z*=1-Ne,lt=Math.max(.012,lt*(1-Ne)*(1+1.8*Ne))),[lt,Ve]}let pe=new Float32Array(Pe*q*4),Xe=new Float32Array(Pe*q*4),Ze=h(),Ht=h(),In=xe;function Yn(l,g){In=l;for(let x=0;x<q;x++)for(let _=0;_<g;_++){let P=re(x,_*Se,l,Ze,Ht),N=(x*Pe+_)*4;pe[N]=Ze.x,pe[N+1]=Ze.y,pe[N+2]=Ze.z,pe[N+3]=P[0],Xe[N]=Ht.x,Xe[N+1]=Ht.y,Xe[N+2]=Ht.z,Xe[N+3]=P[1]}}Yn(xe,Pe);function yn(l){let g=new Oa(l,Pe,q,Ui,Ji);return g.minFilter=g.magFilter=Mi,g.needsUpdate=!0,g}let wi=yn(pe),Fi=yn(Xe),Qa=!1;function pl(l,g){let[x,_]=ke,P=1-Math.exp(-g*7),N=[f(st,st+.6,l)*(1-f(x.unten_s+2,x.unten_s+4,l)),f(x.unten_s+5.15,x.unten_s+5.75,l)*(1-f(_.unten_s+2,_.unten_s+4,l))],O=!1;[x.leit,_.leit].forEach((D,G)=>{let ee=Rt[D]+(N[G]-Rt[D])*P;Math.abs(N[G]-ee)<.002&&(ee=N[G]),ee!==Rt[D]&&(Rt[D]=ee,O=!0)}),rt.uLeitA.value=Rt[x.leit],rt.uLeitB.value=Rt[_.leit],(O||!Qa)&&(Qa=!0,Yn(In,Pe),wi.needsUpdate=!0,Fi.needsUpdate=!0)}let qn=new Yu({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),jr=window.devicePixelRatio||1,ml=Math.min(jr,c?1.5:2),gl=Math.min(jr,c?1:1.25),Ni=(function(){let l=[ml];[1.5,1.25,1].forEach(_=>{_<l[l.length-1]-.01&&_>=gl-.01&&l.push(_)});let g=l.map(_=>({pr:_,schein:1,menge:1})),x=l[l.length-1];return g.push({pr:x,schein:.62,menge:1},{pr:x,schein:.62,menge:.55}),g})(),ea=1;qn.setPixelRatio(Ni[0].pr),qn.setClearColor(0,1);let Ln=new ko,Nt=new yi(45,1,.05,300),rt={uFront:{value:j},uZeit:{value:0},uMaus:{value:new Te(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:v},tC:{value:wi},tB:{value:Fi},uWelle0:{value:new Rn(0,0,0,-99)},uWelle1:{value:new Rn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new Rn(0,22,0,0)},uStrahlL:{value:new Rn(0,0,0,0)},uRingL:{value:new Rn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},ji=(l,g)=>{let x={};return l.forEach(_=>{x[_]=rt[_]}),Object.assign(x,g||{})},Xn={blending:vr,depthWrite:!1,depthTest:!1,transparent:!0},mi=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Mr=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,ta=`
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
      return mix(scharf, unscharf, w); }`,V=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${Pe}.0; const float NB = ${q}.0; const float DS = ${Se.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${ke[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${ke[1].leit}.0))) * uLeitB) * smoothstep(${(T-1.2).toFixed(2)}, ${(T-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(T-1.2).toFixed(2)}, ${(T-.2).toFixed(2)}, s); }`;(function(){let l=q*Pe*2,g=new Float32Array(l),x=new Float32Array(l),_=new Float32Array(l),P=[];for(let Ne=0,_t=0;Ne<q;Ne++)for(let yt=0;yt<Pe;yt++)for(let hn=0;hn<2;hn++,_t++)g[_t]=yt*Se,x[_t]=hn?1:-1,_[_t]=Ne;for(let Ne=0;Ne<q;Ne++)for(let _t=0;_t<Pe-1;_t++){let yt=(Ne*Pe+_t)*2;P.push(yt,yt+1,yt+2,yt+1,yt+3,yt+2)}let N=new Dn;N.setAttribute("position",new Ct(new Float32Array(l*3),3)),N.setAttribute("aS",new Ct(g,1)),N.setAttribute("aU",new Ct(x,1)),N.setAttribute("aI",new Ct(_,1)),N.setIndex(P);let O=new Sn(N,new Kt(Object.assign({side:ri,uniforms:ji(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:mi+Mr+V+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:mi+`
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
          gl_FragColor = vec4(c, 1.0); }`},Xn)));O.frustumCulled=!1,O.renderOrder=3,Ln.add(O),rt.bandHell=O.material.uniforms.uHell;let D=c?900:2600,G=D*2,ee=new Float32Array(G),ne=new Float32Array(G),se=new Float32Array(G),ae=new Float32Array(G),de=new Float32Array(G),Ie=new Float32Array(G);for(let Ne=0;Ne<D;Ne++){let _t=Math.floor(y()*q),yt=y()*Ue,hn=(y()*2-1)*.95,fn=1.6+y()*3.4,Ye=y()*100;for(let kt=0;kt<2;kt++){let $t=Ne*2+kt;ee[$t]=_t,ne[$t]=yt,se[$t]=hn,ae[$t]=fn,de[$t]=Ye,Ie[$t]=kt}}let He=new Dn;He.setAttribute("position",new Ct(new Float32Array(G*3),3)),[["aI",ee],["aS0",ne],["aU",se],["aV",ae],["aK",de],["aEnde",Ie]].forEach(Ne=>He.setAttribute(Ne[0],new Ct(Ne[1],1)));let lt=Ne=>new Kt(Object.assign({uniforms:ji(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:mi+Mr+V+ta+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Ue.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Ne?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ne?b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},Xn)),Ve=new Hs(He,lt(!1)),Lt=new pr(He,lt(!0));Ve.frustumCulled=Lt.frustumCulled=!1,Ve.renderOrder=Lt.renderOrder=4,Ln.add(Ve,Lt),rt.flussGroesse=Lt.material.uniforms.uGroesse})();let J=(function(){let l=c?240:420,g=l*2,x=new Float32Array(g),_=new Float32Array(g),P=[],N=gt-.3,O=We+.02;for(let ne=0;ne<l;ne++)for(let se=0;se<2;se++)x[ne*2+se]=N+(O-N)*ne/(l-1),_[ne*2+se]=se?1:-1;for(let ne=0;ne<l-1;ne++){let se=ne*2;P.push(se,se+1,se+2,se+1,se+3,se+2)}let D=new Dn;D.setAttribute("position",new Ct(new Float32Array(g*3),3)),D.setAttribute("aS",new Ct(x,1)),D.setAttribute("aSeite",new Ct(_,1)),D.setIndex(P);let G=[];for(let ne=0;ne<Ft;ne++)G.push(new Rn(99,0,99,0));let ee=new Sn(D,new Kt(Object.assign({side:ri,uniforms:ji(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:G}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:mi+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Ft}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Ft}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(gt-.06).toFixed(3)}, ${(gt+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},Xn)));return ee.frustumCulled=!1,ee.renderOrder=6,ee.visible=!1,Ln.add(ee),ee})(),$=.46,W=h(1,0,0),Ee=h(0,Math.sin($),-Math.cos($)),Qe=h(0,Math.cos($),Math.sin($)),tt=c?.7:1.02,ut=.085,bt=new Sn(new Di(2*tt+1.8,2*tt+1.8),new Kt(Object.assign({side:ri,uniforms:{uZeit:rt.uZeit,uR:{value:tt},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:tt+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:mi+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},Xn)));bt.rotation.x=-Math.PI/2+$,bt.renderOrder=5,bt.frustumCulled=!1,bt.visible=!1,Ln.add(bt);let Tt=new Sn(new Di(1,1),new Kt(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Xn)));Tt.renderOrder=11,Tt.frustumCulled=!1,Tt.visible=!1,Ln.add(Tt);let dt=new Sn(new Di(16,16),new Kt(Object.assign({side:ri,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},Xn)));dt.rotation.x=-Math.PI/2+$,dt.renderOrder=8,dt.frustumCulled=!1,dt.visible=!1,Ln.add(dt);let Qt=me.linie.map((l,g)=>({text:l,j:g,seite:g%2?-1:1,p:[h(),h(),h(),h()],z:new Rn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Mn=(function(){let l=c?56:90,g=Ft*l*2,x=new Float32Array(g),_=new Float32Array(g),P=new Float32Array(g),N=[];for(let ee=0,ne=0;ee<Ft;ee++)for(let se=0;se<l;se++)for(let ae=0;ae<2;ae++,ne++)x[ne]=ee,_[ne]=se/(l-1),P[ne]=ae?1:-1;for(let ee=0;ee<Ft;ee++)for(let ne=0;ne<l-1;ne++){let se=(ee*l+ne)*2;N.push(se,se+1,se+2,se+1,se+3,se+2)}let O=new Dn;O.setAttribute("position",new Ct(new Float32Array(g*3),3)),O.setAttribute("aJ",new Ct(x,1)),O.setAttribute("aT",new Ct(_,1)),O.setAttribute("aSeite",new Ct(P,1)),O.setIndex(N);let D=ee=>Qt.map(ne=>ne.p[ee]),G=new Sn(O,new Kt(Object.assign({side:ri,uniforms:ji(["uFront","uZeit"],{uP0:{value:D(0)},uP1:{value:D(1)},uP2:{value:D(2)},uP3:{value:D(3)},uZ:{value:Qt.map(ee=>ee.z)},uBreite:{value:c?.034:.03}}),vertexShader:`uniform vec3 uP0[${Ft}]; uniform vec3 uP1[${Ft}]; uniform vec3 uP2[${Ft}]; uniform vec3 uP3[${Ft}]; uniform vec4 uZ[${Ft}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:mi+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},Xn)));return G.frustumCulled=!1,G.renderOrder=6,G.visible=!1,Ln.add(G),G})();function Zn(l,g,x){let _=1-g,[P,N,O,D]=l.p;return x.set(_*_*_*P.x+3*_*_*g*N.x+3*_*g*g*O.x+g*g*g*D.x,_*_*_*P.y+3*_*_*g*N.y+3*_*g*g*O.y+g*g*g*D.y,_*_*_*P.z+3*_*_*g*N.z+3*_*g*g*O.z+g*g*g*D.z)}function Bn(l){Qt.forEach(function(g,x){let _=_e(x),P=(l?.98:1.5)+(l?.1:.2)*(x*7%3)/2,N=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][x]*(l?.45:1),O=(l?1.75:2.05)+.14*(x*5%3),[D,G,ee,ne]=g.p;ne.set(0,-(_-I),0),D.set(g.seite*P,ne.y+O,N),G.set(D.x*.42,D.y-.22,D.z*.42),ee.copy(ne),ee.y+=.95})}let an=nh();an.visible=!1;let wt=c?8:16,En=14,on=(function(){let l=wt*(En+1)*2,g=new Float32Array(l*3),x=new Float32Array(l*3),_=new Float32Array(l),P=new Float32Array(l),N=new Float32Array(l),O=new Float32Array(l),D=[];for(let se=0;se<wt;se++)for(let ae=0;ae<=En;ae++)for(let de=0;de<2;de++){let Ie=(se*(En+1)+ae)*2+de;_[Ie]=de?1:-1,P[Ie]=ae/En}for(let se=0;se<wt;se++)for(let ae=0;ae<En;ae++){let de=(se*(En+1)+ae)*2;D.push(de,de+1,de+2,de+1,de+3,de+2)}let G=new Dn;G.setAttribute("position",new Ct(g,3).setUsage(Qi)),G.setAttribute("aTan",new Ct(x,3).setUsage(Qi)),G.setAttribute("aSeite",new Ct(_,1)),G.setAttribute("aK",new Ct(P,1)),G.setAttribute("aA",new Ct(N,1).setUsage(Qi)),G.setAttribute("aB",new Ct(O,1).setUsage(Qi)),G.setIndex(D);let ee=new Sn(G,new Kt(Object.assign({side:ri,uniforms:ji(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},Xn)));ee.frustumCulled=!1,ee.renderOrder=7,ee.visible=!1,Ln.add(ee);let ne=[];for(let se=wt-1;se>=0;se--)ne.push(se);return{m:ee,g:G,pos:g,tan:x,aa:N,bb:O,frei:ne}})();function Bi(){return on.frei.length?on.frei.pop():-1}function Ss(l){l.schweif>=0&&(on.frei.push(l.schweif),l.schweif=-1)}let li=[-1,-.9,1.5,1.6],On=c?88:156,be=[],Un=new Dn,Ei=new Float32Array(On*6),jn=new Float32Array(On*2),ei=new Float32Array(On*2),na=new Float32Array(On*2),es=new Float32Array(On*2);(function(){let l=me.ideen,g=c?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],x=[.24,.36,.48,.9],_=0,P=0;for(let O=0;O<On;O++){let D=(O+y()*.8)/On,G=!1,ee=D<.55?.26+.58*D/.55:.84+.145*(D-.55)/.45,ne,se,ae;if(G)ne=g[O][0],se=g[O][1],ae=g[O][2];else{let kt=y()*p,$t=(.55+.45*y())*(.85+.75*ee);ne=Math.cos(kt)*$t*(c?1:1.3),se=Math.sin(kt)*$t*(c?1.5:1),se<.12&&(se=.12+(.12-se)*.7),ae=S()*1}let de=ee-.25*y()*y(),Ie=y()*p,He=Math.acos(y()*2-1),lt=(c?1.3:1.75)+Math.pow(y(),.8)*(c?1.25:2.15),Ve=h(Math.sin(He)*Math.cos(Ie)*lt*(c?.85:1.25),Math.cos(He)*lt,Math.sin(He)*Math.sin(Ie)*lt);Ve.y<0?Ve.y*=.4:c&&(Ve.y*=1.4);let Lt="",Ne=ee>.84?.1+.04*y():.14+.04*y(),_t=y()*100,yt=y(),hn=Math.pow(y(),2.6),fn=.62+.45*yt+1*hn,Ye=.42+1.9*hn;be.push({g:ee,auf:Math.max(0,ee-de),reise:Ne,ab:h(ne,se,ae),heim:h(),weit:Ve,k:_t,gr:fn,hell:Ye,text:Lt,versteckt:!G,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),na[O*2+1]=1}be.forEach(function(O){let D=O.k*.6180339%1;O.geb=d(Math.min(.74*D,.06+1.5*(O.g-O.reise)-.1),0,.74)}),Un.setAttribute("position",new Ct(Ei,3).setUsage(Qi)),Un.setAttribute("aA",new Ct(jn,1).setUsage(Qi)),Un.setAttribute("aG",new Ct(ei,1)),Un.setAttribute("aEnde",new Ct(na,1)),Un.setAttribute("aS",new Ct(es,1).setUsage(Qi));for(let O=0;O<On;O++)ei[O*2]=ei[O*2+1]=be[O].gr;let N=new Float32Array(On*2);for(let O=0;O<On;O++)N[O*2]=N[O*2+1]=be[O].k;Un.setAttribute("aK",new Ct(N,1))})();let th=(function(){let l=_=>new Kt(Object.assign({uniforms:ji(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:mi+Mr+ta+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${_?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${_?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:_?b+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},Xn)),g=new pr(Un,l(!0)),x=new Hs(Un,l(!1));return g.frustumCulled=x.frustumCulled=!1,g.renderOrder=x.renderOrder=7,Ln.add(g,x),rt.ideenGroesse=g.material.uniforms.uGroesse,{punkte:g,striche:x}})(),ia=(function(){let l=c?3200:8200,g=new Float32Array(l*3),x=new Float32Array(l),_=new Float32Array(l),P=new Float32Array(l);for(let ne=0;ne<l;ne++){let se=j-12+y()*(Ue-j+26),ae=se<3,de=(ae?5.2:5)+Math.pow(y(),.65)*17,Ie=y()*p;ae&&Math.sin(Ie)*de>1.2&&(Ie=-Ie),g.set([Math.cos(Ie)*de+Oe*f(1,9,se),-se,Math.sin(Ie)*de],ne*3),x[ne]=y()*100,_[ne]=(.2+y()*.42)*(1+1.6*f(0,Ue,se)),P[ne]=se<0?0:f(0,20,se)*(y()<.55?1:0)}let N=new Dn;N.setAttribute("position",new Ct(g,3)),N.setAttribute("aK",new Ct(x,1)),N.setAttribute("aH",new Ct(_,1)),N.setAttribute("aF",new Ct(P,1));let O={value:1},D=()=>{let ne=new pr(N,new Kt(Object.assign({uniforms:ji(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:O,uDa:{value:1}}),vertexShader:mi+Mr+ta+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Xn)));return ne.frustumCulled=!1,ne.renderOrder=1,Ln.add(ne),ne},G=D(),ee=D();return ee.visible=!1,rt.leereGroesse=O,{a:G,b:ee}})(),ja=(function(){let l=c?1300:3400,g=c?8:20,x=c?260:620,_=l+g+x,P=new Float32Array(_*3),N=new Float32Array(_),O=new Float32Array(_),D=new Float32Array(_);for(let de=0;de<l;de++){let Ie=y()<.2,He=Ie?j-5+y()*(gt+5-j+5):j-3+y()*(We+.5-j+3),lt=Ie?3.8+y()*5.4:.3+3.3*y(),Ve=y()*p,Lt=Math.cos(Ve)*lt,Ne=Math.sin(Ve)*lt;Ne>.8&&Math.abs(Lt)<2.4&&(Ne=-Ne),P.set([Lt,-He,Ne],de*3),N[de]=y()*100,O[de]=.35+.9*Math.pow(y(),2.2)}{let de=(He,lt)=>{let Ve=Math.sin(He*12.9898+lt*78.233)*43758.5453;return Ve-Math.floor(Ve)},Ie=(ye+ot)/2;for(let He=0;He<g;He++){let lt=l+He,Ve=de(He,1)*2-1,Lt=de(He,2)*p,Ne=Math.sqrt(1-Ve*Ve),_t=4.3+1.2*de(He,3),yt=Ne*Math.cos(Lt),hn=Ne*Math.sin(Lt)*.8,fn=Ve;fn>.55&&(fn=-fn),P.set([yt*_t,-Ie+hn*_t,fn*_t],lt*3),N[lt]=de(He,4)*100,O[lt]=4+3*de(He,5)}for(let He=0;He<x;He++){let lt=l+g+He,Ve=de(He,6)*p,Lt=(de(He,7)<.7?.17:.5)*Math.sqrt(de(He,8)),Ne=gt+.2+de(He,9)*(We+.1-gt-.2);P.set([Math.cos(Ve)*Lt,-Ne,Math.sin(Ve)*Lt],lt*3),N[lt]=de(He,10)*100,O[lt]=1,D[lt]=1}}let G=new Dn;G.setAttribute("position",new Ct(P,3)),G.setAttribute("aK",new Ct(N,1)),G.setAttribute("aH",new Ct(O,1)),G.setAttribute("aT",new Ct(D,1));let ee={value:1},ne=()=>{let de=new pr(G,new Kt(Object.assign({uniforms:ji(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:ee,uHell:{value:1}}),vertexShader:mi+Mr+ta+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos($).toFixed(4)}, ${Math.sin($).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Xn)));return de.frustumCulled=!1,de.renderOrder=2,Ln.add(de),de},se=ne(),ae=ne();return ae.visible=!1,rt.staubGroesse=ee,{a:se,b:ae}})(),sa=new Sn(new jo(150,40,20),new Kt({side:pi,depthWrite:!1,depthTest:!1,blending:vr,transparent:!0,uniforms:ji(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:mi+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));sa.renderOrder=0,sa.frustumCulled=!1,Ln.add(sa);function nh(){let l=new Sn(new Di(1,1),new Kt(Object.assign({uniforms:{uZeit:rt.uZeit,uSp:rt.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Te(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:mi+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Xn)));return l.frustumCulled=!1,l.renderOrder=9,Ln.add(l),l}function ih(l,g,x,_,P){let N=l.material.uniforms,O=2*(_*3.2+36);N.uKern.value=x,N.uHof.value=_,N.uPx.value=O,l.position.copy(g),l.scale.setScalar(O*P)}let ra=nh(),vl=nh(),Cd=h(Oe,-Ue,0),qs=1,aa=new _s;aa.position.set(z.z,-z.x,0);let oa=U(R).map(l=>new Te(l[1]-z.z,-(l[0]-z.x))),Pd=(function(){let l=new ka(oa),g=new Qo(l,{depth:2*qs-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return g.translate(0,0,-qs+.07),g.computeVertexNormals(),g})(),Id=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,sh=new si(4,4,{type:Ci,depthBuffer:!1}),br=new Kt({transparent:!0,depthWrite:!1,depthTest:!1,side:os,uniforms:{tHinter:{value:sh.texture},uAufl:{value:new Te(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new H},uZeit:rt.uZeit,uSp:rt.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:mi+Id+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Ld=new Kt(Object.assign({side:pi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Id+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},Xn)),eo=new Sn(Pd,br),rh=new Sn(Pd,Ld);eo.renderOrder=12,rh.renderOrder=8;let to=(function(){let l=[],g=[],x=[];for(let D=0;D<3;D++){let G=oa[D],ee=oa[(D+1)%3];x.push([G.x,G.y,qs,ee.x,ee.y,qs])}for(let D=0;D<3;D++){let G=oa[D];x.push([G.x,G.y,qs,G.x,G.y,-qs])}for(let D=0;D<3;D++){let G=oa[D],ee=oa[(D+1)%3];x.push([G.x,G.y,-qs,ee.x,ee.y,-qs])}let _=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],P=[.18,.36,.54,.7,.7,.7,.82,.91,1];x.forEach((D,G)=>{let ee=G<3?_[G]:G<6?.54:[.7,.8,.9][G-6],ne=G<3?P[G]:G<6?.7:[.8,.9,1][G-6];l.push(...D),g.push(ee,ne)});let N=new Dn;N.setAttribute("position",new Nn(l,3)),N.setAttribute("aL",new Nn(g,1));let O=new Hs(N,new Kt(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},Xn)));return O.renderOrder=13,O})();aa.add(rh,eo,to),Ln.add(aa);let la=new Dn,ah=new Float32Array((q+1)*2*3),oh=new Float32Array((q+1)*2*3),lh=new Float32Array((q+1)*2),xl=new qt;{let l=[];for(let g=0;g<q;g++){let x=g*2;l.push(x,x+1,x+2,x+1,x+3,x+2)}la.setIndex(l);for(let g=0;g<=q;g++)m((g-.5)/(q-1),xl).lerp(L,.35),oh.set([1,.97,.92],g*6),oh.set([xl.r,xl.g,xl.b],g*6+3),lh[g*2]=0,lh[g*2+1]=1}la.setAttribute("position",new Ct(ah,3).setUsage(Qi)),la.setAttribute("color",new Ct(oh,3)),la.setAttribute("aD",new Ct(lh,1));let no=new Sn(la,new Kt(Object.assign({side:ri,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:rt.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},Xn)));no.frustumCulled=!1,no.renderOrder=10,Ln.add(no);function Dd(l){for(let x=0;x<=q;x++){let _=l[Math.min(x,q-1)],P=l[Math.max(x-1,0)],N=(x/q-.5)*2*.07;ah.set([_.ein[1]+N,-_.ein[0],0],x*6);let O=(_.aus[1]+P.aus[1])/2,D=-(_.aus[0]+P.aus[0])/2,G=x===0?_.aus[1]-(l[1].aus[1]-_.aus[1])*.5:x===q?P.aus[1]+(P.aus[1]-l[q-2].aus[1])*.5:O,ee=x===0?-_.aus[0]+(l[1].aus[0]-_.aus[0])*.5:x===q?-P.aus[0]-(P.aus[0]-l[q-2].aus[0])*.5:D;ah.set([G,ee,0],x*6+3)}la.attributes.position.needsUpdate=!0}Dd(xe),br.uniforms.uEin.value.set(xe[0].ein[1],-xe[0].ein[0],0);let Xs=h((xe[0].aus[1]+xe[q-1].aus[1])/2,-(xe[0].aus[0]+xe[q-1].aus[0])/2,0),ws=new Sn(new Di(15,15),new Kt(Object.assign({uniforms:{uZeit:rt.uZeit,uSp:rt.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:mi+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},Xn)));ws.position.copy(Xs),ws.frustumCulled=!1,ws.renderOrder=14,Ln.add(ws);let cs=new Sn(new Di(56,56),new Kt(Object.assign({side:ri,uniforms:{uSp:rt.uSp,uZeit:rt.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:mi+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},Xn)));cs.position.copy(Xs),cs.frustumCulled=!1,cs.renderOrder=14,Ln.add(cs);let Ud=[eo,ws,cs];function P0(l){let g=[];for(let x=0;x<q;x++)g.push(X(l,A(nn(x)))||xe[x]);Yn(g,at),wi.needsUpdate=!0,Fi.needsUpdate=!0,Dd(g)}let I0=new nl;function ch(l){let g=I0.load(l);return g.colorSpace=di,g.anisotropy=4,g}let _l=new Oa(new Uint8Array([6,7,10,255]),1,1);_l.needsUpdate=!0,ke.forEach(function(l){let g=new _s;g.position.set(Oe,-l.s,0),Ln.add(g);let x=new Sn(new Di(l.b,l.h),new Kt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Yc,blendSrc:Kc,blendDst:Ua,uniforms:{uBild:{value:_l},uBild2:{value:_l},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:rt.uZeit,uSp:rt.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:mi+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));x.renderOrder=15,x.frustumCulled=!1;let _=new Sn(new Di(l.b+5,l.h+5),new Kt(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new Te(l.b/(l.b+5),l.h/(l.h+5))},uZeit:rt.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},Xn)));_.position.z=-.08,_.renderOrder=2,_.frustumCulled=!1,g.add(_,x);let P=new Sn(cs.geometry,cs.material.clone());P.position.z=-.12,P.renderOrder=14,P.frustumCulled=!1,P.visible=!1,g.add(P),l.ring=P,l.moment=-99,l.gruppe=g,l.flaeche=x.material.uniforms,l.schein=_.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let Fd=["hero",1,2,4,5].map(l=>"/assets/img/ref-eh-"+l+".webp"),ca=[],yl=0,Ml=0,L0=ch(Fd[0]);ke[0].flaeche.uBild.value=L0;let D0=ch("/assets/img/ref-golf-film.webp");ke[1].flaeche.uBild.value=D0;let Ti=null,io=null;function U0(){Ti||(Ti=document.createElement("video"),Ti.muted=!0,Ti.loop=!0,Ti.playsInline=!0,Ti.setAttribute("playsinline",""),Ti.preload="auto",Ti.src="/assets/img/ref-golf-film.mp4",Ti.addEventListener("playing",function(){io||(io=new Vo(Ti),io.colorSpace=di,ke[1].flaeche.uBild2.value=io)}))}let F0=new si(4,4,{type:Ci,samples:c?0:4}),Sr=new Qu(qn,F0);Sr.addPass(new ju(Ln,Nt));let Oi=new Ja(new Te(256,256),.5,.6,.78);Sr.addPass(Oi),(function(){let l=[1.36,2.45,3.53,4.6,5.7];Oi.separableBlurMaterials.forEach(g=>g.dispose()),Oi.separableBlurMaterials=l.map(function(g){let x=Math.ceil(g*3)+1,_=Oi.getSeperableBlurMaterial(x),P=[];for(let N=0;N<x;N++)P.push(Math.exp(-.5*N*N/(g*g)));return _.uniforms.gaussianCoefficients.value=P,_}),Oi.threshold=.6,Oi.highPassUniforms.smoothWidth.value=.38})(),(function(){let l=Oi.compositeMaterial;Oi.radius=0,l.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],l.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Te(1,1))};let g=(P,N)=>`bik(blurTexture${P}, vUv, uTexel[${N}])`,x=P=>`texture2D(blurTexture${P}, vUv)`;l.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${x(1)} + bloomFactors[1] * ${c?x(2):g(2,1)} + bloomFactors[2] * ${g(3,2)}
        + bloomFactors[3] * ${g(4,3)} + bloomFactors[4] * ${g(5,4)}); }`,l.needsUpdate=!0;let _=Oi.setSize.bind(Oi);Oi.setSize=function(P,N){_(Math.max(8,Math.round(P*ea)),Math.max(8,Math.round(N*ea))),Oi.renderTargetsVertical.forEach((O,D)=>{l.uniforms.uTexel.value[D].set(1/O.width,1/O.height)})}})(),qn.toneMapping=Ga,qn.toneMappingExposure=1,Sr.addPass(new eh);let uh=new $a({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Sr.addPass(uh);function N0(l){let g=l==="p",x=g?4:8,_=null,P,N,O,D,G,ee,ne,se,ae,de,Ie,He=[],lt=!1,Ve=!1,Lt=!1,Ne=0,_t=0;try{lt=sessionStorage.getItem("lw-ton")==="aus"}catch{}let yt=g?.8:.5,hn=()=>lt||Lt?0:yt*(1-.8*Ne)*(1-.85*_t),fn=Y=>440*Math.pow(2,(Y-69)/12),Ye=0,kt=0,$t=0,K=0,St=0,At=0,en=0,Ke=0,nt=0;function Ce(Y,ue){let oe=Math.floor(_.sampleRate*Y),Ge=_.createBuffer(2,oe,_.sampleRate);for(let Ut=0;Ut<2;Ut++){let Bt=Ge.getChannelData(Ut);for(let dn=0;dn<oe;dn++)Bt[dn]=(Math.random()*2-1)*(ue?Math.pow(1-dn/oe,ue):1)}return Ge}let ze={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},it=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],pt=["F","C","Dm","Bb"],Dt={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Vt=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],ln=60/76/4,pn=0,kn=0,mn="Dm",vi=!0,Is=0,Ls=0,vs=0,xn=[],gi=[38,45,50,52,57,62,64,69],Gt=[38,45,50,54,57,62,64,69],Tn=[38,45,50,54,57,62,66,69],Pn=[33,45,52,57,61,64,69,73],je=[Tn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Pn],Be=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],k=0,we=0,xt=0,Je=2.5,Yt=g?ze.Dm.pad:gi;function sn(){let Y=window.AudioContext||window.webkitAudioContext;if(!Y)return!1;_=new Y,P=_.createGain(),P.gain.value=0;let ue=_.createDynamicsCompressor();ue.threshold.value=-16,ue.ratio.value=4,ue.attack.value=.01,ue.release.value=.3,O=_.createAnalyser(),O.fftSize=1024,P.connect(ue),ue.connect(O),O.connect(_.destination),N=_.createConvolver(),N.buffer=Ce(4.2,2.4);let oe=_.createGain();oe.gain.value=.55,N.connect(oe),oe.connect(P),G=_.createBiquadFilter(),G.type="lowpass",G.frequency.value=220,G.Q.value=.4,G.connect(P),G.connect(N),D=_.createGain(),D.gain.value=1,D.connect(G),ee=_.createOscillator(),ee.frequency.value=5,ne=_.createGain(),ne.gain.value=0,ee.connect(ne),ne.connect(D.gain),ee.start();for(let Bt=0;Bt<x;Bt++){let dn=_.createGain();dn.gain.value=0,dn.connect(D);let Kn=[-6,7].map(function(Ri){let Wn=_.createOscillator();return Wn.type="sawtooth",Wn.frequency.value=fn(Yt[Bt]),Wn.detune.value=Ri+(Bt-x/2)*1.3,Wn.connect(dn),Wn.start(),Wn}),$n=_.createOscillator(),hi=_.createGain();$n.frequency.value=.05+Bt*.021,hi.gain.value=.008,$n.connect(hi),hi.connect(dn.gain),$n.start(),He.push({g:dn,os:Kn})}Ie=Ce(2,0);let Ge=_.createBufferSource();Ge.buffer=Ie,Ge.loop=!0,ae=_.createBiquadFilter(),ae.type="bandpass",ae.frequency.value=500,ae.Q.value=.7,se=_.createGain(),se.gain.value=0,Ge.connect(ae),ae.connect(se),se.connect(P),se.connect(N);let Ut=_.createBiquadFilter();return Ut.type="highpass",Ut.frequency.value=4200,de=_.createGain(),de.gain.value=0,Ge.connect(Ut),Ut.connect(de),de.connect(P),de.connect(N),Ge.start(),!0}function Xt(Y,ue,oe){Yt=Y,He.forEach((Ge,Ut)=>Ge.os.forEach(Bt=>Bt.frequency.setTargetAtTime(fn(Y[Ut]),oe,ue)))}function An(Y,ue,oe){He.forEach((Ge,Ut)=>Ge.g.gain.setTargetAtTime(Y[Ut]||0,oe,ue))}function Fe(Y,ue,oe,Ge,Ut,Bt,dn){if(!Ve||lt||!(ue>0))return;let Kn=Math.max(_.currentTime,oe||0),$n=fn(Y),hi=Ge||1.6,Ri=Ut||.006,Wn=_.createGain();Wn.gain.setValueAtTime(1e-4,Kn),Wn.gain.exponentialRampToValueAtTime(ue,Kn+Ri),Wn.gain.exponentialRampToValueAtTime(1e-4,Kn+Ri+hi);let is=_.createBiquadFilter();is.type="lowpass",is.frequency.value=Math.min(9e3,$n*(Bt||4)),is.Q.value=.3,is.connect(Wn);let Mo=_.createOscillator();Mo.type=dn||"triangle",Mo.frequency.value=$n,Mo.connect(is);let bo=_.createOscillator(),ef=_.createGain();bo.type="sine",bo.frequency.value=$n*2,ef.gain.value=.16,bo.connect(ef),ef.connect(is);let tf=Wn;if(_.createStereoPanner){let sf=_.createStereoPanner();sf.pan.value=Math.random()-.5,Wn.connect(sf),tf=sf}let nf=_.createGain();nf.gain.value=.55,tf.connect(nf),nf.connect(P),tf.connect(N),Mo.start(Kn),bo.start(Kn),Mo.stop(Kn+Ri+hi+.1),bo.stop(Kn+Ri+hi+.1)}function Et(Y,ue,oe,Ge){if(!Ve||lt||!(ue>0))return;let Ut=Math.max(_.currentTime,oe||0),Bt=_.createOscillator(),dn=_.createGain();Bt.type="sine",Bt.frequency.value=fn(Y),dn.gain.setValueAtTime(1e-4,Ut),dn.gain.exponentialRampToValueAtTime(ue,Ut+.012),dn.gain.exponentialRampToValueAtTime(1e-4,Ut+Ge),Bt.connect(dn),dn.connect(P),Bt.start(Ut),Bt.stop(Ut+Ge+.1)}function vn(Y,ue,oe,Ge,Ut,Bt,dn){if(!Ve||lt||!(Y>0))return;let Kn=Math.max(_.currentTime,ue||0),$n=dn||.01,hi=_.createBufferSource(),Ri=_.createBiquadFilter(),Wn=_.createGain();hi.buffer=Ie,hi.loop=!0,Ri.type=Ge,Ri.frequency.value=Ut,Ri.Q.value=Bt||.7,Wn.gain.setValueAtTime(1e-4,Kn),Wn.gain.exponentialRampToValueAtTime(Y,Kn+$n),Wn.gain.exponentialRampToValueAtTime(1e-4,Kn+$n+oe),hi.connect(Ri),Ri.connect(Wn),Wn.connect(P),Wn.connect(N),hi.start(Kn),hi.stop(Kn+$n+oe+.1)}function tn(){if(lt||!_&&!sn())return!1;if(_.state==="suspended"&&_.resume(),!Ve){Ve=!0,P.gain.setTargetAtTime(hn(),_.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function bn(){return Ye<=1?"Dm":Ye===2?"As":Ye===3?it[$t]:Ye===4?"Cs":pt[Math.floor(Math.max(0,vs-1)/2)%4]}function Mt(Y){let ue=kn%16;ue===0&&Ye===5&&vs++;let oe=bn();(oe!==mn||vi)&&(mn=oe,vi=!1,Xt(ze[mn].pad,.012,Y));let Ge=ze[mn],Ut=1-At;if(xn.length){let Bt=xn.shift();Fe(Bt[0],Bt[1],Y,Bt[2]),Bt[3]&&Fe(Bt[3],Bt[1]*.5,Y+ln,Bt[2])}else if(Is>0&&Ye<=2){Is--;let Bt=d(Math.floor(kt*Vt.length)+[0,1,0,2][Ls++%4]-1,0,Vt.length-1);Fe(Vt[Bt],.05+.04*kt,Y,1.1)}if(Ye===0)ue%8===0&&Math.random()<.5&&Fe(Ge.toene[Math.floor(Math.random()*4)],.04,Y,2.6);else if(Ye===1)ue%8===0&&!Is&&Math.random()<.5&&Fe(Ge.toene[Math.floor(Math.random()*3)]-12,.04,Y,2.4);else if(Ye===2)ue%4===0&&Fe(ue%8?69:57,.03+.05*St,Y,.9),ue%8===0&&Et(33,.08+.1*St,Y,.8);else if(Ye===3||Ye===4){(ue===0||ue===8)&&Et(Ge.pad[0]<34?Ge.pad[0]+12:Ge.pad[0],.12+.012*$t,Y,1.4);let Bt=Ye===4&&K>.5&&en>.2;if(en>.06?Bt||ue%2===0:ue%4===0&&Math.random()<.6){let dn=Ls++;Fe(Ge.toene[[0,1,2,3,2,1][dn%6]]+(Ye===4&&dn%12>5?12:0),(.028+.03*en)*(1+.5*K),Y,1)}Ye===4&&ue%4===0&&Et(36,.05+.12*K,Y,.5)}else{(ue===0||ue===8||ue===14)&&Et(Ge.pad[0]+12,(ue===14?.1:.16)*(.4+.6*Ut),Y,1.3),(ue===0||ue===8)&&en>.05&&Et(31,.16*Math.min(1,en*2)*Ut,Y,.22);let Bt=Ls++;if((en>.06?ue%2===0:ue%4===0)&&Fe(Ge.toene[[0,2,1,3,2,1,3,2][Bt%8]]+(Bt%16>7?12:0),(.022+.03*en)*(.3+.7*Ut),Y,1.1),ue===0||ue===8){let dn=Dt[mn];dn&&Fe(dn[Math.max(0,vs-1)%2*2+(ue?1:0)],.05*(.5+.5*Ut),Y,2.6,.03,3)}}kn++}function Q(Y,ue){if(Ke+=Y,Ke>.15){Ke=0;let oe=Ye===0?240:Ye===1?240+420*kt:Ye===2?700+500*St:Ye===3?900+150*$t:Ye===4?2100+1500*K:500+2900*(1-.75*At),Ge=Ye<=1?.6+.3*kt:Ye===2?.95:Ye===3?.8+.04*$t:Ye===4?1.1+.2*K:1.15-.45*At;G.frequency.setTargetAtTime(oe+2400*nt,ue,.4),An([.1,.085,.075,.065].map(Ut=>Ut*Ge),.6,ue)}for(pn<ue-.5&&(pn=ue+.02);pn<ue+.14;)Mt(pn),pn+=ln}function Le(Y,ue){let oe=Ye===4?f(.93,1,K):0;Ye===5&&(we+=Y,we>9&&(we=0,k=(k+1)%je.length));let Ge=Ye<=2?gi:Ye===3?$t>=5?Tn:$t>=2?Gt:gi:Ye===4?Pn:je[k];if(Ge!==Yt&&Xt(Ge,.015,ue),Ke+=Y,Ke>.12){Ke=0;let Ut=[.085,.075,.07,.06,.055,.05,.045,.04],Bt=Ut.map(function(Kn,$n){let hi=Ye===0?$n<2?.5:0:Ye===1?$n<2?.5+.3*kt:d(kt*7-($n-2),0,1)*.9:Ye===2?1+.15*St:Ye===3?1+.05*$t:Ye===4?(1.25+.35*K)*(1-.75*oe):(1.2-.6*At)*($n>5?.8:1);return Kn*hi});An(Bt,Ye===4?.25:.7,ue);let dn=Ye===0?200:Ye===1?200+700*kt:Ye===2?950+400*St:Ye===3?1100+170*$t:Ye===4?(2400+2200*K)*(1-.6*oe):600+2200*(1-.7*At);G.frequency.setTargetAtTime(dn*.6+1300*nt,ue,Ye===4?.2:.5),ne.gain.setTargetAtTime(Ye===4?.3*K*(1-oe):0,ue,.2),ee.frequency.setTargetAtTime(5+5*K,ue,.3),de.gain.setTargetAtTime(Ye===4?.02*K*(1-oe):Ye===5?.005*(1-At):0,ue,.3)}Ye===4&&(xt-=Y,xt<=0&&(xt=.62-.36*K,Et(33,(.06+.16*K)*(1-oe),ue,.28))),Je-=Y,Je<=0&&Ye!==4&&Ye!==2&&(Je=Ye===5?2+Math.random()*3:3.5+Math.random()*4,Fe(Yt[3+Math.floor(Math.random()*5)]+12,(Ye===5?.028:.018)*(1-.5*At),ue,3.2,.12,3))}return{start:tn,laeuft:()=>Ve&&!lt,aus:()=>lt,schalte(){lt=!lt;try{sessionStorage.setItem("lw-ton",lt?"aus":"an")}catch{}return lt?(_&&P.gain.setTargetAtTime(0,_.currentTime,.15),Ve=!1):tn(),!lt},takt(Y,ue,oe,Ge,Ut){if(!Ve||lt)return;let Bt=_.currentTime;Math.abs((Ut||0)-Ne)>.02&&(Ne=Ut||0,Lt||P.gain.setTargetAtTime(hn(),Bt,2.2)),Ye=Ge?5:ue<C.ideen[0]?0:ue<C.ring[0]?1:ue<C.zuend?2:ue<C.linie?3:4,ue<C.loesungen-.02?$t=0:ue>=C.linie&&($t=8),ue<C.ideen[0]?kt=0:ue>=C.ring[0]&&(kt=1),K=f(C.linie,te,ue),St=f(C.ring[0],C.zuend,ue),At=f(.84,.97,ue);let dn=Math.min(1,Math.abs(oe)*9);en+=(dn-en)*(1-Math.exp(-Y*4)),nt*=Math.exp(-Y*.55),se.gain.setTargetAtTime(dn*(g?.06:.1),Bt,.12),ae.frequency.setTargetAtTime(350+dn*1500,Bt,.2),g?Q(Y,Bt):Le(Y,Bt)},ereignis(Y,ue){if(!Ve||lt)return;let oe=_.currentTime;if(g)if(Y==="idee")kt=d(ue,0,1),Fe(Vt[d(Math.floor(kt*Vt.length),0,Vt.length-1)],.085+.02*kt,oe,1.1,.004),vn(.05,oe,.035,"bandpass",2600,1,.003);else if(Y==="wunsch"){let Ge=d(Math.floor(kt*Vt.length),0,Vt.length-1);Fe(Vt[Ge],.095,oe,2.2,.004),Fe(Vt[Ge]+7,.045,oe+.09,2.2)}else if(Y==="ring")vi=!0,Fe(69,.07,oe,3,.05),Fe(76,.04,oe+.1,2.8,.05);else if(Y==="enger")vn(.035,oe,1,"bandpass",1400,.8,2.2);else if(Y==="zuenden2")Ye=3,$t=0,kn=0,pn=oe+.03,vi=!0,Et(34,.42,oe,2.4),Et(46,.2,oe,2),vn(.1,oe,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((Ge,Ut)=>Fe(Ge,.07,oe+.035*Ut,3.4)),nt=.4;else if(Y==="muendung"){$t=Math.max($t,Math.min(8,ue+1)),vi=!0;let Ge=ze[it[$t]];Fe(Ge.toene[3]+12,.055,oe,2.6,.02),Et(Ge.pad[0]<34?Ge.pad[0]+12:Ge.pad[0],.14,oe,1.6)}else if(Y==="bruch")Ye=5,vs=0,kn=0,pn=oe+.03,vi=!0,Ls=0,Et(29,.5,oe,3.2),Et(41,.3,oe,2.8),vn(.12,oe,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((Ge,Ut)=>Fe(Ge,.075,oe+.03*Ut,4.2)),nt=1;else if(Y==="bahn")xn.length<4&&xn.push([[65,67,69,72,74,77,81][ue%7],.06,2.2]);else if(Y==="werk"){let Ge=ze[mn];Et(Ge.pad[0]+12,.25,oe,2.2),vn(.05,oe,2,"highpass",2500,.5,.25),Ge.toene.concat([Ge.toene[0]+12,Ge.toene[2]+12]).forEach((Ut,Bt)=>Fe(Ut+12,.055,oe+.04*Bt,3.6)),nt=.5}else Y==="welle"?xn.length<3&&xn.push([ze[mn].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Y==="zuenden"?(Fe(74,.09,oe,2.6),Fe(81,.05,oe+.12,2.4)):Y==="funke"?(Fe(62,.08,oe,2.6),Fe(69,.06,oe+.14,2.6),Fe(74,.05,oe+.28,2.8)):Y==="feld"?(Fe(77,.04,oe,2.4),Fe(81,.03,oe+.12,2.4)):Y==="tipp"&&Fe([72,74,77,79,81,84][ue%6],.018,oe,.7);else if(Y==="idee")kt=d(ue,0,1),vn(.05,oe,.035,"bandpass",2600,1,.003),Fe(Be[d(Math.floor(kt*Be.length),0,Be.length-1)],.08+.015*kt,oe,1.3,.005,3),D.gain.setTargetAtTime(1.18,oe,.03),D.gain.setTargetAtTime(1,oe+.09,.22);else if(Y==="wunsch"){let Ge=Be[d(Math.floor(kt*Be.length),0,Be.length-1)];Fe(Ge,.09,oe,2.6,.006,3),Fe(Ge+7,.04,oe+.08,2.4,.01,3)}else Y==="ring"?(Fe(69,.05,oe,3.6,.45,2.5),Fe(76,.03,oe+.1,3.4,.5,2.5)):Y==="enger"?vn(.05,oe,1,"bandpass",1400,.8,2.2):Y==="zuenden2"?(Et(26,.5,oe,2.6),Et(38,.3,oe,2.2),vn(.14,oe,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((Ge,Ut)=>Fe(Ge,.05,oe+.02*Ut,4,.15,2.5)),nt=.5):Y==="muendung"?($t=Math.max($t,Math.min(8,ue+1)),Fe([62,64,66,69,71,74,76,78][ue%8],.055,oe,3.2,.18,2.5),Et(38,.1,oe,1.6)):Y==="bruch"?(Ye=5,k=0,we=0,Et(26,.6,oe,3.6),Et(38,.35,oe,3.2),vn(.07,oe,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Ge,Ut)=>Fe(Ge,.05,oe+.015*Ut,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(Ge=>Fe(Ge[0],.075,oe+Ge[1],Ge[2],.07,3.5)),nt=1):Y==="bahn"?Fe([62,66,69,74,78,81,86][ue%7],.045,oe,2.8,.1,2.5):Y==="werk"?(Et(38,.22,oe,2.2),vn(.06,oe,2.2,"highpass",2500,.5,.3),Yt.slice(3).forEach((Ge,Ut)=>Fe(Ge+12,.035,oe+.05*Ut,4,.2,2.5)),nt=.5):Y==="welle"?Fe(Yt[4+Math.floor(Math.random()*4)]+12,.035,oe,2.6,.06,2.5):Y==="zuenden"?(Fe(74,.06,oe,2.8,.02,3),Fe(81,.03,oe+.1,2.6,.02,3)):Y==="funke"?(Fe(62,.05,oe,3,.05,3),Fe(69,.04,oe+.15,3,.05,3),Fe(74,.035,oe+.3,3,.05,3)):Y==="feld"?(Fe(74,.03,oe,2.4,.03,3),Fe(81,.02,oe+.12,2.4,.03,3)):Y==="tipp"&&Fe([74,76,78,81,83,86][ue%6],.014,oe,.7,.02,2.5)},ducke(Y){Lt=Y,_&&Ve&&P.gain.setTargetAtTime(hn(),_.currentTime,Y?.25:.8)},pegel(){if(!O)return 0;let Y=new Float32Array(O.fftSize);O.getFloatTimeDomainData(Y);let ue=0;for(let oe=0;oe<Y.length;oe++)ue+=Y[oe]*Y[oe];return Math.sqrt(ue/Y.length)},zustand(){return _?_.state:"keiner"},leiser(){return Ne},stille(Y){Math.abs(Y-_t)<.01||(_t=Y,_&&Ve&&!Lt&&P.gain.setTargetAtTime(hn(),_.currentTime,.6))},stilleWert(){return _t}}}function B0(){let l=null,g,x,_,P,N,O,D,G,ee,ne={},se=!1,ae=!1,de=!1,Ie=0,He=0;try{se=sessionStorage.getItem("lw-ton")==="aus"}catch{}let lt=.62,Ve=()=>se||de?0:lt*(1-.8*Ie)*(1-.85*He),Lt=je=>440*Math.pow(2,(je-69)/12),Ne={D0:{pad:[38,50,57,62,69],toene:[62,64,69,74,76,81]},D:{pad:[38,50,57,62,66],toene:[62,66,69,74,78,81]},A:{pad:[33,45,52,57,62],toene:[57,62,64,69,74,76]},G:{pad:[31,43,50,55,59],toene:[59,62,67,71,74,79]},Bm:{pad:[35,47,54,59,62],toene:[59,62,66,71,74,78]}},_t=[62,64,66,69,71,74,76,78,81,83,86,88,90],yt=[57,62,64,69,74,76,81,86],hn=[57,59,62,64,66,69,71,74,76,78,81,83,86,88],fn=[62,64,66,67,69,71,73,74],Ye=["D","D","A","Bm","G","D","G","A","D"],kt=["D","Bm","G","A"],$t=[0,2,1,3,2,4,3,5,4,3,2,3,1,2,0,2],K=0,St=0,At=0,en=0,Ke=0,nt=0,Ce=0,ze=0,it=-1,pt=0,Dt=0,Vt=0,ln=-1,pn=0,kn=0,mn="D0",vi=3;function Is(je,Be){let k=Math.floor(l.sampleRate*je),we=l.createBuffer(2,k,l.sampleRate);for(let xt=0;xt<2;xt++){let Je=we.getChannelData(xt);for(let Yt=0;Yt<k;Yt++)Je[Yt]=(Math.random()*2-1)*(Be?Math.pow(1-Yt/k,Be):1)}return we}function Ls(){let je=window.AudioContext||window.webkitAudioContext;if(!je)return!1;l=new je,g=l.createGain(),g.gain.value=0;let Be=l.createDynamicsCompressor();Be.threshold.value=-16,Be.ratio.value=4,Be.attack.value=.01,Be.release.value=.3,_=l.createAnalyser(),_.fftSize=1024,g.connect(Be),Be.connect(_),_.connect(l.destination),x=l.createConvolver(),x.buffer=Is(3.4,2.8);let k=l.createGain();k.gain.value=.5,x.connect(k),k.connect(g),P=l.createBiquadFilter(),P.type="lowpass",P.frequency.value=500,P.Q.value=.3,P.connect(g),P.connect(x),N=l.createGain(),N.gain.value=0,N.connect(P),Object.keys(Ne).forEach(function(xt){let Je=l.createGain();Je.gain.value=xt===mn?1:0,Je.connect(N),Ne[xt].pad.forEach(function(Yt,sn){let Xt=l.createOscillator(),An=l.createGain();Xt.type=sn===0?"sine":"triangle",Xt.frequency.value=Lt(Yt),An.gain.value=[.085,.06,.05,.042,.034][sn];let Fe=l.createOscillator(),Et=l.createGain();Fe.frequency.value=.06+sn*.027,Et.gain.value=.008,Fe.connect(Et),Et.connect(An.gain),Fe.start(),Xt.connect(An),An.connect(Je),Xt.start()}),ne[xt]=Je}),G=Is(2,0),ee=Is(.05,1.5);let we=l.createBufferSource();return we.buffer=G,we.loop=!0,D=l.createBiquadFilter(),D.type="bandpass",D.frequency.value=500,D.Q.value=.7,O=l.createGain(),O.gain.value=0,we.connect(D),D.connect(O),O.connect(g),O.connect(x),we.start(),!0}function vs(je,Be,k){je!==mn&&(mn=je,Object.keys(ne).forEach(we=>ne[we].gain.setTargetAtTime(we===je?1:0,k,Be)))}function xn(je,Be,k,we){if(!ae||se||!(Be>0))return;let xt=Math.max(l.currentTime,k||0),Je=Lt(je),Yt=we||1.5,sn=l.createGain();sn.gain.setValueAtTime(1e-4,xt),sn.gain.exponentialRampToValueAtTime(Be,xt+.004),sn.gain.exponentialRampToValueAtTime(Be*.4,xt+.13),sn.gain.exponentialRampToValueAtTime(1e-4,xt+Yt);let Xt=l.createOscillator();Xt.type="sine",Xt.frequency.value=Je,Xt.connect(sn);let An=l.createOscillator(),Fe=l.createGain();An.type="sine",An.frequency.value=Je*2,Fe.gain.value=Je<500?.45:.26,An.connect(Fe),Fe.connect(sn);let Et=null;if(Je<1300){Et=l.createOscillator();let Y=l.createGain();Et.type="sine",Et.frequency.value=Je*3,Y.gain.setValueAtTime(.15,xt),Y.gain.exponentialRampToValueAtTime(.001,xt+.2),Et.connect(Y),Y.connect(sn)}let vn=l.createBufferSource(),tn=l.createBiquadFilter(),bn=l.createGain();vn.buffer=ee,tn.type="bandpass",tn.frequency.value=2400,tn.Q.value=1,bn.gain.setValueAtTime(Be*.8,xt),bn.gain.exponentialRampToValueAtTime(1e-4,xt+.03),vn.connect(tn),tn.connect(bn);let Mt=l.createGain();if(sn.connect(Mt),bn.connect(Mt),l.createStereoPanner){let Y=l.createStereoPanner();Y.pan.value=Math.random()*.9-.45,Mt.connect(Y),Mt=Y}let Q=l.createGain();Q.gain.value=.6,Mt.connect(Q),Q.connect(g);let Le=l.createGain();Le.gain.value=.55,Mt.connect(Le),Le.connect(x),Xt.start(xt),An.start(xt),vn.start(xt),Xt.stop(xt+Yt+.1),An.stop(xt+Yt+.1),Et&&(Et.start(xt),Et.stop(xt+.3))}function gi(je,Be,k,we){if(!ae||se||!(Be>0))return;let xt=Math.max(l.currentTime,k||0),Je=l.createOscillator(),Yt=l.createOscillator(),sn=l.createGain(),Xt=l.createGain();Je.type="sine",Je.frequency.value=Lt(je),Yt.type="sine",Yt.frequency.value=Lt(je+12),sn.gain.value=.3,Yt.connect(sn),sn.connect(Xt),Xt.gain.setValueAtTime(1e-4,xt),Xt.gain.exponentialRampToValueAtTime(Be,xt+.012),Xt.gain.exponentialRampToValueAtTime(1e-4,xt+we),Je.connect(Xt),Xt.connect(g),Je.start(xt),Yt.start(xt),Je.stop(xt+we+.1),Yt.stop(xt+we+.1)}function Gt(je,Be,k,we,xt,Je,Yt){if(!ae||se||!(je>0))return;let sn=Math.max(l.currentTime,Be||0),Xt=Yt||.01,An=l.createBufferSource(),Fe=l.createBiquadFilter(),Et=l.createGain();An.buffer=G,An.loop=!0,Fe.type=we,Fe.frequency.value=xt,Fe.Q.value=Je||.7,Et.gain.setValueAtTime(1e-4,sn),Et.gain.exponentialRampToValueAtTime(je,sn+Xt),Et.gain.exponentialRampToValueAtTime(1e-4,sn+Xt+k),An.connect(Fe),Fe.connect(Et),Et.connect(g),Et.connect(x),An.start(sn),An.stop(sn+Xt+k+.1)}function Tn(je,Be,k,we,xt){je.forEach((Je,Yt)=>xn(Je,Be,k+we*Yt,xt))}function Pn(){if(se||!l&&!Ls())return!1;if(l.state==="suspended"&&l.resume(),!ae){ae=!0,g.gain.setTargetAtTime(Ve(),l.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}return{start:Pn,laeuft:()=>ae&&!se,aus:()=>se,schalte(){se=!se;try{sessionStorage.setItem("lw-ton",se?"aus":"an")}catch{}return se?(l&&g.gain.setTargetAtTime(0,l.currentTime,.15),ae=!1):Pn(),!se},takt(je,Be,k,we,xt){if(!ae||se)return;let Je=l.currentTime;if(Math.abs((xt||0)-Ie)>.02&&(Ie=xt||0,de||g.gain.setTargetAtTime(Ve(),Je,2.2)),!pn){let vn=document.querySelector(".lw-weg");pn=Math.max(4e3,(vn?vn.offsetHeight:0)-innerHeight)}let Yt=it<0?0:Be-it,sn=Math.abs(Yt)*pn;it=Be,K=we?5:Be<C.ideen[0]?0:Be<C.ring[0]?1:Be<C.zuend?2:Be<C.linie?3:4,Be<C.loesungen-.02?At=0:Be>=C.linie&&(At=8),Be<C.ideen[0]?St=0:Be>=C.ring[0]&&(St=1),en=K===4?d((Be-C.linie)/(te-C.linie),0,1):0,Ke=f(.84,.97,Be);let Xt=Math.min(1,Math.abs(k)*9);nt+=(Xt-nt)*(1-Math.exp(-je*4)),ze*=Math.exp(-je*.5),O.gain.setTargetAtTime(Xt*.05,Je,.12),D.frequency.setTargetAtTime(350+Xt*1200,Je,.2);let An=K===4?f(.9,.97,en):0;if(Ce+=je,Ce>.12){Ce=0,vs(K<=1?"D0":K===2||K===4?"A":K===3?Ye[At]:kt[kn%4],K===5?.35:.25,Je);let vn=K===0?.35:K===1?.35+.4*St:K===2?.85:K===3?.8+.03*At:K===4?(.95+.35*en)*(1-.9*An):1.2-.55*Ke+.5*ze;N.gain.setTargetAtTime(vn,Je,K===4?.2:.6),P.frequency.setTargetAtTime(K===0?500:K===1?500+500*St:K===2?1100:K===3?1100+80*At:K===4?1300+900*en:1400+700*(1-Ke)+1300*ze,Je,.4)}let Fe=-1,Et=0;if(K===2&&Be>=C.eng[0]?(Fe=Math.min(7,Math.floor((Be-C.eng[0])/(C.zuend-C.eng[0])*8)),Et=1):K===4&&en<.93&&(Fe=Math.min(35,Math.floor(en/.93*36)),Et=2),Fe!==ln&&(Fe>=0&&sn>0&&Je-Vt>.045&&(Vt=Je,Et===1?xn(yt[Fe],.055+.006*Fe,Je,1.3):(xn(hn[Math.floor(Fe/3)+Fe%3],.04+.03*en,Je,1.1),Fe%6===0?gi(45,.06+.06*en,Je,.5):Fe%6===3&&gi(40,.04+.04*en,Je,.4))),ln=Fe),K===0||K===3||K===5){pt+=sn;let vn=K===0?150:K===3?105:85*(1+1.6*Ke);if(pt>=vn&&(pt=0,Je-Vt>.06)){Vt=Je;let tn=Ne[mn].toene,bn=Dt%16,Mt=$t[bn];if(K===0)xn(tn[Mt],.04,Je,1.6);else if(K===3)xn(tn[Mt],.034+.02*nt,Je,1.3);else{let Q=1-.6*Ke;xn(tn[Mt]+(bn>7?12:0),(.04+.025*nt)*Q,Je,1.4),bn%8===0&&gi(Ne[mn].pad[0]+12,.13*Q,Je,1.3),bn%4===0&&xn(tn[[3,5,4,5][bn/4|0]]+12,.05*Q,Je,2.4),bn===15&&kn++}Dt++}}else pt=0;vi-=je,vi<=0&&(vi=3.5+Math.random()*4,nt<.05&&K!==4&&K!==2&&xn(Ne[mn].toene[2+Math.floor(Math.random()*4)]+12,K===5?.03*(1-.5*Ke):.022,Je,2.8))},ereignis(je,Be){if(!ae||se)return;let k=l.currentTime;if(je==="idee")St=d(Be,0,1),xn(_t[d(Math.floor(St*_t.length),0,_t.length-1)],.085+.015*St,k,1.2),Vt=k;else if(je==="wunsch"){let we=_t[d(Math.floor(St*_t.length),0,_t.length-1)];xn(we,.1,k,2.2),xn(we+7,.05,k+.09,2)}else if(je==="ring")Tn([57,62,64,69,74,81],.065,k,.04,2.8),gi(45,.12,k,1.6);else if(je==="zuenden2")At=0,gi(38,.42,k,2.2),gi(26,.22,k,1.8),Gt(.1,k,.55,"lowpass",1400,.5,.005),Tn([50,57,62,66,69,74,78,86],.075,k+.01,.03,3.4),ze=.5;else if(je==="muendung"){At=Math.max(At,Math.min(8,Be+1));let we=fn[Be%8];xn(we,.095,k,2.6),xn(we+12,.045,k+.05,2.2),gi(Ne[Ye[At]].pad[0]+12,.13,k,1.4)}else if(je==="bruch")K=5,kn=0,Dt=0,pt=0,vs("D",.08,k),N.gain.setTargetAtTime(1.6,k,.12),ze=1,gi(26,.5,k,3.4),gi(38,.5,k,3),gi(50,.3,k,2.6),Gt(.075,k,3.2,"highpass",2200,.5,.01),Tn([50,57,62,66,69,74,78,81,86],.12,k,.028,4.6),[[74,.5,1.4],[78,.8,1.4],[81,1.1,1.6],[86,1.5,4]].forEach(function(we){xn(we[0],.11,k+we[1],we[2]),xn(we[0]-12,.055,k+we[1],we[2])});else if(je==="bahn"){let we=fn[Be%7];xn(we+12,.07,k,2.4),xn(we,.035,k,2)}else if(je==="werk"){gi(Ne[mn].pad[0]+12,.24,k,2.2),Gt(.04,k,1.8,"highpass",2200,.5,.2);let we=Ne[mn].toene;Tn(we.concat([we[0]+12,we[1]+12]),.06,k,.04,3.6),ze=.5}else je==="welle"?xn(Ne[mn].toene[Math.floor(Math.random()*6)]+12,.06,k,2.4):je==="zuenden"?(xn(74,.09,k,2.6),xn(81,.05,k+.1,2.4),xn(86,.04,k+.2,2.4)):je==="funke"?Tn([62,69,74],.08,k,.13,2.6):je==="feld"?(xn(78,.045,k,2.4),xn(81,.03,k+.12,2.4)):je==="tipp"&&xn([74,76,78,81,83,86][Be%6],.02,k,.7)},ducke(je){de=je,l&&ae&&g.gain.setTargetAtTime(Ve(),l.currentTime,je?.25:.8)},pegel(){if(!_)return 0;let je=new Float32Array(_.fftSize);_.getFloatTimeDomainData(je);let Be=0;for(let k=0;k<je.length;k++)Be+=je[k]*je[k];return Math.sqrt(Be/je.length)},zustand(){return l?l.state:"keiner"},leiser(){return Ie},stille(je){Math.abs(je-He)<.01||(He=je,l&&ae&&!de&&g.gain.setTargetAtTime(Ve(),l.currentTime,.6))},stilleWert(){return He}}}let jt=r==="r"?B0():r!=="o"?N0(r):(function(){let l=null,g,x,_,P,N=[],O,D,G=!1,ee=!1,ne=!1,se=0,ae=0,de=0,Ie=0,He=1.5;try{G=sessionStorage.getItem("lw-ton")==="aus"}catch{}let lt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],Ve=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Lt=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Ne=0,_t=null,yt=-1,hn=.55,fn=0,Ye=()=>G||ne?0:hn*(1-.8*se)*(1-.85*fn);function kt(Ke,nt){let Ce=Math.floor(l.sampleRate*Ke),ze=l.createBuffer(2,Ce,l.sampleRate);for(let it=0;it<2;it++){let pt=ze.getChannelData(it);for(let Dt=0;Dt<Ce;Dt++)pt[Dt]=(Math.random()*2-1)*(nt?Math.pow(1-Dt/Ce,nt):1)}return ze}function $t(){let Ke=window.AudioContext||window.webkitAudioContext;if(!Ke)return!1;l=new Ke,g=l.createGain(),g.gain.value=0;let nt=l.createDynamicsCompressor();nt.threshold.value=-16,nt.ratio.value=4,nt.attack.value=.01,nt.release.value=.3,P=l.createAnalyser(),P.fftSize=1024,g.connect(nt),nt.connect(P),P.connect(l.destination),_=l.createConvolver(),_.buffer=kt(3.8,2.6);let Ce=l.createGain();Ce.gain.value=.6,_.connect(Ce),Ce.connect(g),x=l.createBiquadFilter(),x.type="lowpass",x.frequency.value=230,x.Q.value=.5,x.connect(g),x.connect(_),lt[0].forEach(function(it,pt){let Dt=l.createGain();Dt.gain.value=0,Dt.connect(x);let Vt=[-7,6].map(function(kn){let mn=l.createOscillator();return mn.type="sawtooth",mn.frequency.value=it,mn.detune.value=kn+(pt-2)*1.5,mn.connect(Dt),mn.start(),mn}),ln=l.createOscillator(),pn=l.createGain();ln.frequency.value=.05+pt*.023,pn.gain.value=.012,ln.connect(pn),pn.connect(Dt.gain),ln.start(),N.push({g:Dt,os:Vt})});let ze=l.createBufferSource();return ze.buffer=kt(2,0),ze.loop=!0,D=l.createBiquadFilter(),D.type="bandpass",D.frequency.value=500,D.Q.value=.7,O=l.createGain(),O.gain.value=0,ze.connect(D),D.connect(O),O.connect(g),O.connect(_),ze.start(),_t=kt(.05,1.5),!0}function K(Ke,nt,Ce,ze){if(!ee||G)return;let it=l.currentTime+(Ce||0),pt=ze||2.4,Dt=l.createGain();Dt.gain.setValueAtTime(0,it),Dt.gain.linearRampToValueAtTime(nt,it+.008),Dt.gain.exponentialRampToValueAtTime(1e-4,it+pt);let Vt=l.createOscillator();Vt.type="sine",Vt.frequency.value=Ke,Vt.connect(Dt);let ln=l.createOscillator(),pn=l.createGain();ln.type="sine",ln.frequency.value=Ke*2.76,pn.gain.value=.22,ln.connect(pn),pn.connect(Dt);let kn=Dt;if(l.createStereoPanner){let vi=l.createStereoPanner();vi.pan.value=Math.random()*1.4-.7,Dt.connect(vi),kn=vi}let mn=l.createGain();mn.gain.value=.45,kn.connect(mn),mn.connect(g),kn.connect(_),Vt.start(it),ln.start(it),Vt.stop(it+pt+.1),ln.stop(it+pt+.1)}function St(Ke,nt){if(!ee||G)return;let Ce=l.currentTime;K(Ke,nt,0,1.1),Ke<900&&K(Ke*2,nt*.5,0,.8);let ze=l.createBufferSource(),it=l.createBiquadFilter(),pt=l.createGain();ze.buffer=_t,it.type="bandpass",it.frequency.value=2600,it.Q.value=1,pt.gain.setValueAtTime(nt*1.1,Ce),pt.gain.exponentialRampToValueAtTime(1e-4,Ce+.04),ze.connect(it),it.connect(pt),pt.connect(g),ze.start(Ce)}function At(){if(!l)return;let Ke=l.currentTime,nt=[.17,.13,.1*ae,.085*ae,.07*ae];N.forEach((Ce,ze)=>{Ce.g.gain.setTargetAtTime(nt[ze],Ke,1.4)}),x.frequency.setTargetAtTime(230+2500*Math.pow(ae,1.4),Ke,1)}function en(){if(G||!l&&!$t())return!1;if(l.state==="suspended"&&l.resume(),!ee){ee=!0,g.gain.setTargetAtTime(Ye(),l.currentTime,.9),At();try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}return{start:en,laeuft:()=>ee&&!G,aus:()=>G,schalte(){G=!G;try{sessionStorage.setItem("lw-ton",G?"aus":"an")}catch{}return G?(l&&g.gain.setTargetAtTime(0,l.currentTime,.15),ee=!1):en(),!G},takt(Ke,nt,Ce,ze,it){if(!ee||G)return;let pt=l.currentTime;Math.abs((it||0)-se)>.02&&(se=it||0,ne||g.gain.setTargetAtTime(Ye(),pt,2.2));let Dt=ze?(.35+.65*f(te+.005,.62,nt))*(1-.72*f(.84,.97,nt)):0;Math.abs(Dt-ae)>.02&&(ae=Dt,At());let Vt=Math.min(1,Math.abs(Ce)*9);O.gain.setTargetAtTime(Vt*.16,pt,.12),D.frequency.setTargetAtTime(350+Vt*1500,pt,.2);{let ln=nt>=C.eng[0]&&nt<C.zuend?Math.floor((nt-C.eng[0])/(C.zuend-C.eng[0])*6):-1;ln>yt&&ln>=0&&Ce>0&&K([587.33,698.46,783.99,880,1046.5,1174.66][ln],.03+.006*ln,0,1.3),yt=ln}if(Ie+=Ke,Ie>13&&(Ie=0,de=(de+1)%lt.length,N.forEach((ln,pn)=>ln.os.forEach(kn=>kn.frequency.setTargetAtTime(lt[de][pn],pt,1.3)))),He-=Ke*(1+Vt*2),He<=0){He=((ze?.7:1.8)+Math.random()*(ze?1.9:3.2))*(1+2.5*se);let ln=ze?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);K(Ve[ln]*(de===1?.943874:1),(ze?.05:.035)*(1-.5*se),0,3)}},ereignis(Ke,nt){if(!ee||G)return;let Ce=l.currentTime;if(Ke==="bruch"){let ze=l.createOscillator(),it=l.createGain();ze.type="sine",ze.frequency.setValueAtTime(96,Ce),ze.frequency.exponentialRampToValueAtTime(30,Ce+1.5),it.gain.setValueAtTime(.9,Ce),it.gain.exponentialRampToValueAtTime(1e-4,Ce+2),ze.connect(it),it.connect(g),ze.start(Ce),ze.stop(Ce+2.1);let pt=l.createBufferSource(),Dt=l.createBiquadFilter(),Vt=l.createGain();pt.buffer=kt(1.6,1.5),Dt.type="lowpass",Dt.frequency.setValueAtTime(8e3,Ce),Dt.frequency.exponentialRampToValueAtTime(160,Ce+1.4),Vt.gain.value=.4,pt.connect(Dt),Dt.connect(Vt),Vt.connect(g),Vt.connect(_),pt.start(Ce),[587.33,880,1174.66,1318.51,1396.91,2093,2349.32].forEach((ln,pn)=>K(ln,.11,.03+pn*.07,4.5)),ae=.5,At()}else if(Ke==="werk"){let ze=l.createOscillator(),it=l.createGain();ze.type="sine",ze.frequency.setValueAtTime(110,Ce),ze.frequency.exponentialRampToValueAtTime(41,Ce+1.2),it.gain.setValueAtTime(.55,Ce),it.gain.exponentialRampToValueAtTime(1e-4,Ce+1.6),ze.connect(it),it.connect(g),ze.start(Ce),ze.stop(Ce+1.7);let pt=l.createBufferSource(),Dt=l.createBiquadFilter(),Vt=l.createGain();pt.buffer=kt(1.3,1.8),Dt.type="lowpass",Dt.frequency.setValueAtTime(400,Ce),Dt.frequency.exponentialRampToValueAtTime(5200,Ce+.5),Vt.gain.value=.16,pt.connect(Dt),Dt.connect(Vt),Vt.connect(g),Vt.connect(_),pt.start(Ce),(nt?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((ln,pn)=>K(ln,.1-pn*.012,.04+pn*.09,4.2))}else if(Ke==="ring"){K(1174.66,.075,0,3.6),K(2349.32,.04,.02,3),K(1760,.035,.09,3.2);let ze=l.createBufferSource(),it=l.createBiquadFilter(),pt=l.createGain();ze.buffer=kt(1.1,1.6),it.type="bandpass",it.Q.value=1.1,it.frequency.value=1500,pt.gain.setValueAtTime(1e-4,Ce),pt.gain.exponentialRampToValueAtTime(.04,Ce+.12),pt.gain.exponentialRampToValueAtTime(1e-4,Ce+1),ze.connect(it),it.connect(pt),pt.connect(g),pt.connect(_),ze.start(Ce)}else if(Ke==="enger")K(587.33,.03,.1,2);else if(Ke==="zuenden2"){let ze=l.createOscillator(),it=l.createOscillator(),pt=l.createGain();ze.type="sine",it.type="sine",ze.frequency.value=65.41,it.frequency.value=130.81;let Dt=l.createGain();Dt.gain.value=.3,it.connect(Dt),Dt.connect(pt),pt.gain.setValueAtTime(1e-4,Ce),pt.gain.exponentialRampToValueAtTime(.4,Ce+.02),pt.gain.exponentialRampToValueAtTime(1e-4,Ce+1.4),ze.connect(pt),pt.connect(g),pt.connect(_),ze.start(Ce),it.start(Ce),ze.stop(Ce+1.5),it.stop(Ce+1.5);let Vt=l.createBufferSource(),ln=l.createBiquadFilter(),pn=l.createGain();Vt.buffer=kt(.7,3),ln.type="lowpass",ln.frequency.value=1500,ln.Q.value=.5,pn.gain.value=.13,Vt.connect(ln),ln.connect(pn),pn.connect(g),pn.connect(_),Vt.start(Ce),[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]].forEach((kn,mn)=>K(kn[0],kn[1],.02+mn*.045,4.2))}else if(Ke==="muendung"){let ze=Ve[2+nt%8];K(ze,.05,0,3.4),K(ze*1.5,.018,.06,2.6);let it=l.createOscillator(),pt=l.createGain();it.type="sine",it.frequency.value=ze/4,pt.gain.setValueAtTime(1e-4,Ce),pt.gain.exponentialRampToValueAtTime(.07,Ce+.12),pt.gain.exponentialRampToValueAtTime(1e-4,Ce+1.6),it.connect(pt),pt.connect(g),it.start(Ce),it.stop(Ce+1.7)}else if(Ke==="zuenden")K(1174.66,.11,0,3.6),K(2349.32,.035,.015,2.2),K(1760,.045,.11,3.2);else if(Ke==="welle")K(Ve[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(Ke==="tipp")K(Ve[4+nt%9],.016,0,.8);else if(Ke==="funke")K(1174.66,.09,0,3),K(1760,.06,.12,3.4);else if(Ke==="feld")K(1174.66,.045,0,2.6),K(1760,.03,.12,2.8);else if(Ke==="bahn")K(Ve[2+nt%7],.04,0,2.2);else if(Ke==="idee")Ne=d(nt,0,1),St(Lt[Math.min(Lt.length-1,Math.floor(Ne*Lt.length))],.16-.06*Ne);else if(Ke==="wunsch"){let ze=Lt[Math.min(Lt.length-1,Math.floor(Ne*Lt.length))];St(ze,.13),K(ze*1.5,.04,.07,2.2)}},ducke(Ke){ne=Ke,l&&ee&&g.gain.setTargetAtTime(Ye(),l.currentTime,Ke?.25:.8)},pegel(){if(!P)return 0;let Ke=new Float32Array(P.fftSize);P.getFloatTimeDomainData(Ke);let nt=0;for(let Ce=0;Ce<Ke.length;Ce++)nt+=Ke[Ce]*Ke[Ce];return Math.sqrt(nt/Ke.length)},zustand(){return l?l.state:"keiner"},leiser(){return se},stille(Ke){Math.abs(Ke-fn)<.01||(fn=Ke,l&&ee&&!ne&&g.gain.setTargetAtTime(Ye(),l.currentTime,.6))},stilleWert(){return fn}}})();function Es(l){let g=l.length,x=[];for(let _=0;_<g;_++){let P=l[Math.max(0,_-1)],N=l[Math.min(g-1,_+1)],O=(N[1]-P[1])/(N[0]-P[0]);if(_>0&&_<g-1){let D=(l[_][1]-P[1])/(l[_][0]-P[0]),G=(N[1]-l[_][1])/(N[0]-l[_][0]);O=D*G<=0?0:Math.sign(D)*Math.min(Math.abs(O),3*Math.abs(D),3*Math.abs(G))}x.push(O)}return function(_){let P=0;for(;P<g-2&&_>l[P+1][0];)P++;let N=l[P],O=l[P+1],D=O[0]-N[0],G=d((_-N[0])/D,0,1),ee=G*G,ne=ee*G;return(2*ne-3*ee+1)*N[1]+(ne-2*ee+G)*D*x[P]+(-2*ne+3*ee)*O[1]+(ne-ee)*D*x[P+1]}}let O0=1.35,Nd=.25,hh=[5,5],fh=null,so=null,Bd=null,Od=null,zd=null,kd=null,Hd=null,Vd=null,Gd=null,ua=45,z0=112;function k0(){let l=Nt.aspect,g=Math.tan(ua*Math.PI/360),x=l<.8;hh=ke.map(Ie=>Math.max(Ie.b/((x?.94:.7)*2*g*l),Ie.h/(.62*2*g)));let[_,P]=ke,N=hh,O=Ue,D=C,G=x?1.25:1;so=Es([[0,j],[D.auftakt,j+.1],[D.ideen[0],ye],[.106,ye+(ot-ye)*.205],[.13,ye+(ot-ye)*.494],[.152,ye+(ot-ye)*.759],[D.ideen[1],ot],[D.zuend,gt],[D.schuss,gt+Pt],[D.loesungen,gt+Pt+.55],[D.linie,_e(Ft-1)+.35],[.32,-2.3],[.347,-1.15],[D.eintritt,We-.05],[D.bruch,0],[.378,3.4],[.392,5.2],[D.faecher,7.6],[D.lenken[0],T],[D.lenken[1],Z],[D.bahnen,Z+2.2],[.62,_.oben_s-2.8],[D.werk1[0],_.oben_s],[D.werk1[1],_.unten_s+.4],[D.werk1[2],_.unten_s+1.3],[D.andere,_.unten_s+4.8],[.762,P.oben_s-3.85],[D.werk2[0],P.oben_s],[D.werk2[1],P.unten_s+.4],[D.werk2[2],P.unten_s+1.3],[.875,P.unten_s+5],[.915,O-2.5],[D.schluss,O],[.945,O+1.5],[1,O+3]]);let ee=x?.74:1,ne=[[0,.05,4.4],[D.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[D.ideen[1],.03,6.4],[.1815,-.02,5.95],[D.zuend,-.06,5],[D.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Ie=>[Ie[0],so(Ie[0])-Ie[1]*2*Ie[2]*ee*g,Ie[2]*ee]),se=Ie=>[Ie,so(Ie)-O0];fh=Es(ne.map(Ie=>[Ie[0],Ie[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],se(.408),se(D.faecher),se(D.lenken[0]),se(D.lenken[1]),se(D.bahnen),se(.62),[.638,_.s-2.9],[D.werk1[1],_.s-.12],[D.werk1[2],_.s+.45],se(D.andere),se(.762),[.779,P.s-3],[D.werk2[1],P.s-.12],[D.werk2[2],P.s+.45],se(.875),[.915,O-3.2],[.935,O-.1],[1,O]]));let ae=x?(6*Ae+1.6)/(2*g*l):Math.max(d(innerHeight/(224*g)*.93,6.4,9.2),4.9/(g*l)),de=6.2;z0=x?0:112,Bd=Es(ne.map(Ie=>[Ie[1],Ie[2]]).concat([[-3.3,6.3*ee],[-1.6,(x?5.3:6)*G],[-.4,(x?5.35:5.45)*G],[1.5,5.6*G],[4.2,ae*.94],[6.5,ae],[_.s-6.2,ae],[_.s-1.6,N[0]],[_.s+.8,N[0]],[_.s+5.5,ae],[P.s-6.5,ae],[P.s-1.6,N[1]],[P.s+.8,N[1]],[O-2,de],[O,de]])),Od=Es([[j-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[O,0]]),zd=Es([[j-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[_.s-5.5,.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,.5],[P.s-5.5,.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,.5],[O-6,.5],[O-1,0],[O,0]]),kd=Es([[j-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[_.s-5.5,1.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,1.5],[P.s-5.5,1.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,1.5],[O-6,1.5],[O-1,0],[O,0]]),zl=Dp(),Hd=Es([[j-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Oe],[O,Oe]]),Vd=Es([[j-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Oe],[O,Oe]]),Gd=Es([[j-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[_.s-4,.42],[_.s-1.2,.24],[_.s+.8,.24],[_.s+5,.42],[P.s-4,.42],[P.s-1.2,.24],[P.s+.8,.24],[P.s+5,.42],[O-3,.4],[O-.5,.17],[O,.17]]),Nd=.04*2*4.5*ee*g*l,rt.uRadK.value=x?.85:1,Bn(x),Q0()}let qi=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(l=>{let g=l.getAttribute("data-lw-st").split(",");return{el:l,von:+g[0],bis:+g[1],ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(x=>({el:x,ab:+x.getAttribute("data-lw-ab")})),bleibt:l.querySelector(".lw-bleibt")}}),Wd=qi.find(l=>l.ort==="anfrage"),bl=Wd?Wd.von:.935;function qd(l){let g=qi.length?qi[0].ort:"";return qi.forEach(x=>{x.ort&&l>=x.von-.004&&(g=x.ort)}),g}let Xd=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Sl=e.querySelector(".lw-weg");function Zd(){return Math.max(1,(Sl?Sl.offsetHeight:i.scrollHeight)-innerHeight)}function H0(l,g){let x=innerHeight;qi.forEach((_,P)=>{let N=1/Mh(_.von),O=1/Mh(_.bis),D=_.von<=0?1:f(_.von-.004*N,_.von+.012*N,l),G=_.bis>=1?1:1-f(_.bis-.012*O,_.bis+.004*O,l),ee=Math.min(D,G);if(ee<=0&&_.sicht===0&&!(_.bleibt&&l>_.bis&&l<_.bis+.06))return;let ne=ee;if(_.bleibt){let ae=1-f(_.bis+.03*O,_.bis+.044*O,l),de=Math.min(D,ae);ne=Math.max(ee,de);let Ie=ne>.001?ee/ne:0;_.el.style.setProperty("--lw-rest",Ie.toFixed(3)),_.el.style.setProperty("--lw-glanz",d((de-ee)*1.4,0,1).toFixed(3))}_.sicht=ne,_.el.style.opacity=ne.toFixed(3);let se=P===0?-f(0,C.auftakt*1.12,l)*.12*x:(G-D)*.07*x+((_.von+_.bis)/2-l)*60;_.el.style.transform="translate3d("+(_.ort==="anfrage"?0:-g*9).toFixed(1)+"px,"+se.toFixed(1)+"px,0)",_.el.classList.toggle("lw-da",ee>.6),_.spaet.forEach(ae=>{ae.el.style.opacity=(f(ae.ab,ae.ab+.014/Mh(ae.ab),l)*(_.bleibt&&ne>.001?ee/ne:1)).toFixed(3)})}),Xd.forEach(_=>{let P=+_.getAttribute("data-lw-sprung");_.setAttribute("aria-current",Math.abs(l-P)<.06?"true":"false")})}function wl(l,g){window.scrollTo({top:bh(l)*Zd(),behavior:g?"auto":"smooth"})}qi.forEach((l,g)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||wl(g===0?0:(l.von+l.bis)/2,!0)})}),Xd.forEach(l=>{l.addEventListener("click",function(){wl(+l.getAttribute("data-lw-sprung"))})});let Yd=document.querySelector("#menue [data-kontakt]");Yd&&Yd.addEventListener("click",function(l){l.preventDefault(),wl(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let g=qd(Math.max(0,Ot));g==="loesungen"&&!/\/[opqr]\/?$/.test(l.getAttribute("href").split("#")[0])&&(g="linie"),l.href=l.getAttribute("href").split("#")[0]+(g&&g!=="anfang"?"#zu="+g:"")})});let ro=e.querySelector(".lw-weiter"),dh=ro?ro.querySelector("span"):null,Kd=performance.now(),ph=!1,mh=0,eM=e.querySelector(".lw-start"),us=null;function Zs(){let l=jt.laeuft();i.classList.toggle("lw-ton-an",l),us&&(us.setAttribute("aria-pressed",l?"true":"false"),us.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),us.title=l?"Musik aus":"Musik an")}function gh(){i.classList.add("lw-gewaehlt"),mh=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(us=document.createElement("button"),us.type="button",us.className="rund lw-ton",us.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(us,l.firstChild),us.addEventListener("click",function(){jt.laeuft()||jt.aus()?jt.schalte():jt.start(),Zs(),gh()}));let g=e.querySelector("[data-lw-los]"),x=e.querySelector("[data-lw-leise]");g&&g.addEventListener("click",function(){jt.aus()?jt.schalte():jt.start(),Zs(),gh(),jt.ereignis("funke"),rt.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),x&&x.addEventListener("click",function(){jt.aus()||jt.schalte(),Zs(),gh()});let _="";try{_=sessionStorage.getItem("lw-ton")||""}catch{}if(_&&i.classList.add("lw-gewaehlt"),_==="an"){jt.start();let P=function(){jt.start(),Zs(),window.removeEventListener("pointerdown",P,!0),window.removeEventListener("keydown",P,!0)};window.addEventListener("pointerdown",P,!0),window.addEventListener("keydown",P,!0)}Zs()})();let vh=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),ti=e.querySelector(".lw-live"),xh=ti?ti.querySelector("iframe"):null,V0=ti?ti.querySelector("[data-lw-live-name]"):null,G0=ti?ti.querySelector("[data-lw-live-neu]"):null,Xi=!1;function $d(l){let g=ke[l],x=vh[l];if(!ti||Xi)return;let _=x.getBoundingClientRect();ti.style.setProperty("--x",_.left+"px"),ti.style.setProperty("--y",_.top+"px"),ti.style.setProperty("--w",_.width+"px"),ti.style.setProperty("--h",_.height+"px"),V0.textContent=g.name,G0.href=g.url.split("?")[0],xh.title="Website "+g.name,xh.src=g.url,ti.hidden=!1,ti.offsetWidth,ti.classList.add("lw-auf"),i.classList.add("lw-fest"),Xi=!0,jt.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+g.name);let P=ti.querySelector("[data-lw-live-zu]");P&&P.focus()}function El(l){if(Xi){if(Xi=!1,ti.classList.remove("lw-auf"),i.classList.remove("lw-fest"),jt.ducke(!1),setTimeout(function(){Xi||(ti.hidden=!0,xh.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}Gh.getDelta(),mh=performance.now()+7e3}}if(vh.forEach((l,g)=>{l.addEventListener("click",function(){jt.start(),Zs(),$d(g)})}),ti){let l=ti.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){El(!1)})}window.addEventListener("popstate",function(){El(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&Xi&&El(!1)});let Ys=e.querySelector("form"),ha=0,W0=0;function q0(){if(!Ys)return;let l=x=>{let _=Ys.querySelector('[name="'+x+'"]');return _&&_.value.trim()?1:0},g=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");g>ha&&jt.ereignis("feld"),ha=g,Ys.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}Ys&&(Ys.addEventListener("input",function(){rt.uPuls.value=Math.min(1,rt.uPuls.value+.5),jt.ereignis("tipp",W0++),q0()}),Ys.addEventListener("focusin",function(){rt.uPuls.value=Math.max(rt.uPuls.value,.6),jt.start(),Zs()}));let _h=!1,Ks=0,Ot=-1,ao=0,ni=0,$s=0,Js=0,Ts=0,Qs=0,js=!1,hs=null,Jd=0,wr=0,er=0,oo=0;window.addEventListener("wheel",function(l){!Xi&&l.deltaX&&(er=d(er+l.deltaX*.0018,-1,1)),!Xi&&Ot>.985&&l.deltaY&&(fs=d(fs+l.deltaY*.0011,0,1))},{passive:!0});let fs=0,Tl=null;window.addEventListener("touchstart",function(l){Tl=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(Tl===null||!l.touches[0]||Ot<.985)return;let g=l.touches[0].clientY;fs=d(fs+(Tl-g)*.0025,0,1),Tl=g},{passive:!0}),document.addEventListener("keydown",function(l){Ot<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?fs=d(fs+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(fs=d(fs-.15,0,1)))}),document.addEventListener("keydown",function(l){Xi||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?er=d(er-.55,-1,1):l.key==="ArrowRight"&&(er=d(er+.55,-1,1)))});let Qd=1839,jd=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.4],[.193,.4],[.199,.05],[.207,.05],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[1,0]],X0=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.4],[.193,.4],[.199,.05],[.207,.05],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[1,0]],ep=l=>g=>{let x=0;for(;x<l.length-2&&g>l[x+1][0];)x++;let _=l[x],P=l[x+1];return _[1]+(P[1]-_[1])*f(_[0],P[0],g)},yh=ep(c?X0:jd),ds={r:Qd/1400},As=4e3,ps=new Float64Array(As+1);{let l=1/As,g=P=>{let N=0,O=P(0);for(let D=1;D<=As;D++){let G=P(D*l);N+=(O+G)*l/2,O=G}return N};ds.f=1+(ds.r-1)/g(ep(jd));let x=0,_=yh(0);for(let P=1;P<=As;P++){let N=yh(P*l);x+=(_+N)*l/2,_=N,ps[P]=x}if(c){ds.r=1+(ds.f-1)*x;let P=ds.r*1400-Qd;if(Sl&&P>.5){let N=document.createElement("div");N.style.height=P.toFixed(1)+"vh",Sl.appendChild(N)}}for(let P=0;P<=As;P++)ps[P]=P*l+(ds.f-1)*ps[P]}function Mh(l){return 1+(ds.f-1)*yh(l)}function bh(l){let g=d(l,0,1)*As,x=Math.min(As-1,Math.floor(g));return d((ps[x]+(ps[x+1]-ps[x])*(g-x))/ds.r,0,1)}function Z0(l){let g=d(l,0,1)*ds.r,x=0,_=As;for(;_-x>1;){let P=x+_>>1;ps[P]<=g?x=P:_=P}return d((x+(g-ps[x])/Math.max(1e-12,ps[_]-ps[x]))/As,0,1)}function Al(){Ks=hs!==null?hs:Z0(d((window.scrollY||i.scrollTop)/Zd(),0,1))}window.addEventListener("scroll",function(){Al(),Kd=performance.now(),(window.scrollY||0)>30&&(ph=!0,Ks>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Rs=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let g=l.clientX/innerWidth*2-1,x=l.clientY/innerHeight*2-1;if(Jd+=Math.hypot(g-$s,x-Js),$s=g,Js=x,js=!0,_h=l.pointerType==="mouse",Rs&&l.pointerType==="mouse"){Rs.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",Rs.classList.add("lw-an");let _=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Rs.classList.toggle("lw-tauchen",!!(_&&_.hasAttribute("data-lw-tauch"))),Rs.classList.toggle("lw-klick",!!(_&&!_.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){js=!1,Rs&&Rs.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(js=!1)});let Rl=new il,tM=h(),ts=h(),tp=new Yi,fa=h();function Y0(l,g,x){return Rl.setFromCamera({x:l,y:-g},Nt),Nt.getWorldDirection(ts),tp.setFromNormalAndCoplanarPoint(ts,fa),Rl.ray.intersectPlane(tp,x)}window.addEventListener("pointerdown",function(l){if(Xi)return;let g=l.target;if(g&&g.closest&&g.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let x=Y0(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,h());x&&(rt.uWelle1.value.set(x.x,x.y,x.z,rt.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!jt.aus()&&(jt.start(),Zs()),jt.ereignis("welle"))});let np=e.querySelector(".lw-buehne");function Sh(){let l=np.clientWidth||innerWidth,g=np.clientHeight||innerHeight,x=l/g;qn.setSize(l,g,!1),Sr.setPixelRatio(qn.getPixelRatio()),Sr.setSize(l,g);let _=qn.getPixelRatio();sh.setSize(Math.max(2,Math.round(l*_*(c?.5:.75))),Math.max(2,Math.round(g*_*(c?.5:.75)))),br.uniforms.uAufl.value.set(l*_,g*_),Nt.aspect=x,ua=x>=1.25?45:d(2*Math.atan(Math.tan(27*Math.PI/180)/x)*180/Math.PI,45,92),Nt.fov=ua,Nt.updateProjectionMatrix();let P=g*_;rt.uSeit.value=x,rt.uTanH.value=Math.tan(ua*Math.PI/360),rt.uBildPx.value=P,rt.leereGroesse.value=P*.012,rt.staubGroesse.value=P*.014,rt.ideenGroesse.value=P*.028,rt.flussGroesse.value=P*.01,k0(),Ot=-1,da.forEach(N=>{N.breit=0})}let ip=e.querySelector(".lw-schilder"),da=[],lo=h();function Cl(l,g){let x=document.createElement("span");x.className="lw-schild"+(g?" "+g:""),x.innerHTML=l,ip&&ip.appendChild(x);let _={el:x,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(P,N,O){let D=d(P||0,0,1),G=1;if(_.k=1,D>.004){lo.copy(_.ort).applyMatrix4(Nt.matrixWorldInverse);let ee=-lo.z;if(ee<.3)D=0;else{D*=f(_.nah*.5,_.nah,ee)*(1-f(_.fern*.7,_.fern,ee)),G=_.fest?1:d(5.5/ee,_.kMin||.55,_.kMax||1.3),_.zug&&(G*=1-.3*_.zug),_.k=G,lo.applyMatrix4(Nt.projectionMatrix),_.breit||(_.breit=Math.max(x.offsetWidth,_.platz?_.platz.offsetWidth:0)||1);let ne=_.breit*G/2;_.x=_.randX?_.randX>0?innerWidth-16-ne:16+ne:d((lo.x*.5+.5)*innerWidth+(N||0)+_.seite*(ne+_.luft),ne+10,innerWidth-ne-10),_.y=(-lo.y*.5+.5)*innerHeight+(O||0)+_.hoch,D*=f(c?112:64,c?150:104,_.y)}}if(D<=.004){_.da&&(_.da=!1,x.style.opacity="0",x.style.visibility="hidden");return}_.da||(_.da=!0,x.style.visibility="visible"),x.style.opacity=D.toFixed(3),x.style.transform="translate3d("+_.x.toFixed(1)+"px,"+_.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+G.toFixed(3)+")"}};return da.push(_),_}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){da.forEach(l=>{l.breit=0})});let Pl=e.querySelector(".lw-satzpunkt"),pa=qi.length?qi[0].el:null,Vn=h(),co=h(),nM=h(),ci=h(),Er=0,iM=0,sM=0,rM=0,K0=-1,Tr=0,aM=0,sp=0,rp=0,ap=0,tr=h(),op=h(),oM=h(),Pi=h(),lp=h(),ma=new Qn,cp=new Qn;function lM(l,g){if(Er<.3)return-1;let x=-1,_=c?38:26;for(let P=0;P<On;P++){let N=be[P];if(N.sx<-900)continue;let O=Math.hypot(N.sx-l,N.sy-g);O<_&&(_=O,x=P)}return x}let $0=null,cM=6,Il=-9,wh=.5,Eh=2.2,Ll=-1,up=0,Th=!1,hp=0,fp=0,uM=null,ga=-9,Ah=-99,Rh=0,dp=.8,J0=.02,pp=.095,ui=0,ns=0,Ar=0,Dl=tt,Rr=null,ms=-99,Ch=-99,Ph=null,mp=new Qn,gp=new Qn,Ih=h(),vp=new Qn,uo=0,va=0,Lh=-9,xp=!1,ho=h(0,-gt,0),fo=0,po=0;function _p(l,g){let x=f(j+.05,j+.7,l)*(1-f(ye+.9,ot-.45,l));return g.set(Math.sin((l-j)*1.9)*Nd*x,-l,0)}function hM(l,g,x){Rl.setFromCamera({x:l/innerWidth*2-1,y:-(g/innerHeight*2-1)},Nt);let _=Rl.ray;return Math.abs(_.direction.z)<1e-5?null:x.copy(_.direction).multiplyScalar(-_.origin.z/_.direction.z).add(_.origin)}function Q0(){be.forEach(function(l){_p(ye+(ot-ye)*l.g,l.heim).add(l.ab)})}let mo=Cl(me.funke,c?"lw-marke lw-mittig":"lw-marke");c?mo.hoch=30:(mo.seite=1,mo.luft=20),mo.wo=function(){return mo.ort.copy(Vn),f(C.funke[0]+.001,C.funke[0]+.012,Ot)*(1-f(C.funke[1]-.01,C.funke[1]+.001,Ot))};function Ul(l,g){let x=Cl(l,"lw-wunsch");return x.kMin=.98,c?(x.seite=g?1:-1,x.luft=-22,x.hoch=-19,x.kMax=1):(x.seite=g?1:-1,x.luft=13,x.el.classList.add(g?"lw-nach-rechts":"lw-nach-links")),x}let yp=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',j0=me.fest.slice(),Fl=[];function eg(){let l=j0.shift();if(!l){let g=me.versteckt.filter(x=>Fl.indexOf(x)<0);l=g[Math.floor(Math.random()*g.length)]||me.versteckt[0]}return Fl.push(l),Fl.length>10&&Fl.shift(),l}let tg=[];for(let l=0;l<6;l++){let g=Ul("",!0);g.el.classList.add("lw-versteckt"),g.pt=-1,g.a=0,g.ziel=0,g.rechts=null,g.wo=function(){if(g.pt<0||g.a<.004)return 0;let x=be[g.pt];g.ort.copy(x.ort);let _=x.sx>=innerWidth/2;return _!==g.rechts&&(g.rechts=_,g.seite=_?1:-1,g.breit=0,c||(g.el.classList.toggle("lw-nach-rechts",_),g.el.classList.toggle("lw-nach-links",!_))),g.a},tg.push(g)}let ii=be.map((l,g)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,g)),Dh=(function(){let l=me.versteckt.slice();for(let g=l.length-1;g>0;g--){let x=Math.floor(y()*(g+1)),_=l[g];l[g]=l[x],l[x]=_}return me.fest.concat(l).map(function(g){let x=Ul(yp(g),!0);x.el.classList.add("lw-versteckt"),x.text=g,x.id=null,x.hoch0=x.hoch;let _=null;return x.wo=function(){let P=x.id;return!P||P.lbl<.004?(_=null,x.zug=0,0):(x.ort.copy(P.ort),_===null&&(_=P.sx>=Ai||P.sx<-900,x.seite=c?0:_?1:-1,x.breit=0,c||(x.el.classList.toggle("lw-nach-rechts",_),x.el.classList.toggle("lw-nach-links",!_)),x.el.classList.remove("lw-plopp"),x.el.offsetWidth,x.el.classList.add("lw-plopp")),x.hoch=x.hoch0+(P.schieb||0),x.zug=P.zug||0,P.lbl*(P.dimm===void 0?1:P.dimm)*f(zi-8,zi-34,P.sy+x.hoch+12))},x})})(),Nl=()=>Dh.find(l=>!l.id)||Dh.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||Dh.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,g)=>(l.id.seit||0)-(g.id.seit||0))[0];function ng(l){if(l.schild)return!0;let g=Nl();return g?(g.id&&(g.id.schild=null,g.id.spruch=null),g.id=l,l.schild=g,l.spruch=g.text,!0):!1}be.forEach(function(l){if(!l.text)return;let g=Ul(l.text,l.ab.x>0);if(!l.versteckt){g.wo=function(){return g.ort.copy(l.ort),l.sicht};return}g.el.classList.add("lw-versteckt");let x=null,_=!1;g.wo=function(){if(l.sicht<.004)return _=!1,0;_||(_=!0,g.el.innerHTML=yp(eg()),g.breit=0),g.ort.copy(l.ort);let P=l.sx>=innerWidth/2;return P!==x&&(x=P,g.seite=P?1:-1,g.breit=0,c||(g.el.classList.toggle("lw-nach-rechts",P),g.el.classList.toggle("lw-nach-links",!P))),l.sicht}});let Ai=0,Cs=0,Uh=qi.find(l=>l.ort==="ideen")||null,Mp=Uh?Uh.el.querySelector("h2"):null,zi=600,ig=["funke","linie","loesungen"].map(l=>qi.find(g=>g.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function sg(){let l=Mp?Mp.getBoundingClientRect().top-(Uh.sicht<.5?innerHeight*.075:0):innerHeight*.74;ig.forEach(g=>{g.s.sicht>.03&&(l=Math.min(l,g.h2.getBoundingClientRect().top))}),zi=l}function Fh(l,g){let x=innerWidth,_=innerHeight;if(l.sx<-900)return!1;let P=l.schild||Nl(),N=(P&&(P.breit||P.el.offsetWidth)||230)*d(5.5/Math.max(.5,rt.uFokus.value-l.nah),.98,1.3);if(c)return(g?l.vz<.3||l.nah<.35||l.sy<172||l.sy>zi-60:l.vz<.1||l.sy<120||l.sy>zi-26)?!1:!(Math.abs(l.sy-19-Cs)<32&&Math.abs(d(l.sx,N/2+10,x-N/2-10)-Ai)<N/2+22);if(g){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(_*.69,zi-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>zi-30||l.sx<8||l.sx>x-8)return!1;let O=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=Ai;if((O?x-l.sx:l.sx)<13+N+(g?18:0))return!1;let D=O?l.sx:l.sx-13-N,G=O?l.sx+13+N:l.sx;return!(Math.abs(l.sy-Cs)<34&&Ai>D-26&&Ai<G+26)}function rg(l){let g=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(c)return l.sy>=110&&l.sy<=zi-26&&l.sx>20&&l.sx<g-20;if(l.sy<80||l.sy>zi-30||l.sx<8||l.sx>g-8)return!1;let x=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?g-l.sx:l.sx)>=13+x*.9}let bp=new Qn,Nh=h(),Sp=h(),go=h();function ag(l){let g=Tr;if(g<.05)return 1.5;Sp.set(Pi.x/g,Pi.y/g,0),Nh.copy(l.weit).applyQuaternion(ma);let x=innerHeight/(2*Math.tan(Nt.fov*Math.PI/360)),_=rt.uFokus.value,P=Math.max(.01,Nh.length()),N=0;for(let O=1;O<=6;O++){let D=O*.25;bp.setFromAxisAngle(Sp,g*D),go.copy(Nh).applyQuaternion(bp);let G=x/Math.max(1,_-go.z),ee=Ai+go.x*G,ne=Cs-go.y*G;if(go.z/P<.06||ne<96||ne>zi-36||ee<40||ee>innerWidth-40)break;N=D}return N}function og(l){let g=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>zi-56)return!1;if(c)return!0;let x=l.schild||Nl(),_=(x&&(x.breit||x.el.offsetWidth)||230)*1.06,P=l.sx>=Ai;if((P?g-l.sx:l.sx)<13+_+10)return!1;let N=P?l.sx:l.sx-13-_,O=P?l.sx+13+_:l.sx;return!(Math.abs(l.sy-Cs)<34&&Ai>N-26&&Ai<O+26)}function lg(l){let g=l.schild||Nl(),x=(g&&g.breit||230)*1.1,_=l.sx>=Ai,P=c?d(l.sx,x/2+10,innerWidth-x/2-10)-x/2:_?l.sx:l.sx-15-x,N=P+x+(c?0:15),O=l.sy+(c?-19:0);for(let D=0;D<ii.length;D++){let G=be[ii[D]];if(G===l||!(G.zeigen&&G.t===0||G.lbl>.02)||G.sx<-900)continue;if(Math.abs(G.sy-l.sy)<26&&Math.abs(G.sx-l.sx)<70)return!1;let ee=G.schild;if(!ee)continue;let ne=(ee.breit||230)*(ee.k||1)/2,se=ee.da?ee.x:G.sx+(ee.seite||0)*(ne+13),ae=ee.da?ee.y:G.sy;if(Math.abs(ae-O)<42&&P<se+ne+16&&N>se-ne-16)return!1}return!0}function wp(l){let g=l.schild;if(!g||l.sx<-900)return 0;let x=(g.breit||230)*(g.k||1)/2,_=(g.seite||0)*(x+(g.luft||13));for(let P=0;P<ii.length;P++){let N=be[ii[P]];if(N===l||!(N.lbl>.03)||!N.schild||!N.schild.da)continue;let O=N.schild,D=O.breit*(O.k||1)/2;for(let G=1;G<=5;G++){let ee=G/6,ne=l.sx+(Ai-l.sx)*ee+_,se=l.sy+(Cs-l.sy)*ee+(g.hoch||0);if(Math.abs(ne-O.x)<x+D+10&&Math.abs(se-O.y)<30)return 0}}return 1}Qt.forEach(function(l,g){let x=Ul(l.text,l.seite>0),_=_e(g),P=g===0,N=g===Ft-1;x.el.classList.add("lw-antwort","lw-zufluss"),l.schild=x,c?(x.randX=l.seite,x.hoch=-34,x.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(x.luft=6,x.hoch=2),x.wo=function(){let O=rt.uFront.value,D=O-_;return!(Ot>C.zuend)||D<-Me-ge||D>1.6?0:(x.ort.copy(l.p[0]),c?(P?f(-Me+.05,-Me+.3,D):f(-ge-.02,-ge+.08,D))*(1-(N?f(.25,.5,D):f(-.08,.02,D))):f(-Me,-Me+.28,D)*(1-f(.9,1.3,D)))}});let cg=1.9,Ep=.14,ug=.96,hg=2.2,Tp=.995,Bh=l=>Tp-pp-l*J0,Ap=-9,Rp=0;function fg(l,g,x){let _=Math.tan(Nt.fov*Math.PI/360),P=d(x,j,We);_p(P,co),Nt.getWorldDirection(ts);let N=2*Math.max(.5,ci.copy(co).sub(Nt.position).dot(ts))*_/innerHeight,O=1-f(ye+.9,ot-.45,P);co.x+=Ts*20*N*O*wr,co.y-=Qs*12*N*O*wr,Vn.copy(co),Gn.copy(Vn).project(Nt),Ai=(Gn.x*.5+.5)*innerWidth,Cs=(-Gn.y*.5+.5)*innerHeight;let D=ra.material.uniforms,G=1,ee=0,ne=2.4,se=g*.045/C.auftakt,ae=Math.exp(-Math.pow((se-.036)/.0055,2));fp<.034&&se>=.034&&se<.05&&ni>0&&(jt.ereignis("zuenden"),Il=ht,wh=ht*7.31%1),fp=se,se<.05?(G=f(.031,.037,se),ee=0,ne=2.4,Pl&&(Pl.style.opacity=(1-f(.016,.025,se)).toFixed(3)),pa&&(pa.style.setProperty("--lw-weg",f(.004,.026,se).toFixed(3)),pa.style.setProperty("--lw-fort",f(.002,.012,se).toFixed(3))),Th=!1):Th||(Th=!0,Pl&&(Pl.style.opacity="0"),pa&&(pa.style.setProperty("--lw-weg","1"),pa.style.setProperty("--lw-fort","1")));let de=(x-ye)/(ot-ye),Ie=he(g),He=Ie>0&&g<ie;Rh=de;let lt=!He&&g>=ie?On:0,Ve=0,Lt=0,Ne=0,_t=!1;{let Gt=d((g-C.ring[0])/(C.ring[1]-C.ring[0]),0,1);Ar=1-(1-Gt)*(1-Gt)*(1-Gt)}{let Gt=d((g-C.eng[0])/(C.zuend-C.eng[0]),0,1);ui=Gt*Gt*(.55+.45*Gt)}if(ns=f(C.zuend-.003,C.zuend+.0015,g),Dl=(ut+(tt-ut)*Math.pow(1-ui,1.25))*(.1+.9*Ar),He){let Gt=rt.uZug.value*.18/(ot-ye),Tn=f(.03,.4,Math.abs(rt.uZug.value)),Pn=f(.3,1,Ie)*(1-f(ie-.0035,ie-4e-4,g));Er=f(li[0],li[1],de)*(1-f(li[2],li[3],de));{let Be=js?$s-sp:0,k=js?Js-rp:0;sp=$s,rp=Js;let we=Math.abs(Be)<.4&&Math.abs(k)<.4?1:0,xt=1-Math.exp(-l*5),Je=Math.max(l,.008),Yt=1-Math.exp(-l*9);fo+=($s-fo)*Yt,po+=(Js-po)*Yt;let sn=Math.max(Math.abs(fo),Math.abs(po)),Xt=Math.hypot(fo,po)||1,An=cg*Math.pow(d((sn-Ep)/(ug-Ep),0,1),hg)*wr*(_h?1:0),Fe=(-(Be/Je)*1.35*we-fo/Xt*An-oo*1+(c?.3:.03))*Pn,Et=(-(k/Je)*1.35*we-po/Xt*An-d(ni*22,-.5,.5)*Pn*(1-f(.45,.62,de)))*Pn;Pi.x+=(Et-Pi.x)*xt,Pi.y+=(Fe-Pi.y)*xt;{let tn=Math.hypot(Pi.x,Pi.y);tn>3.4&&Pi.multiplyScalar(3.4/tn)}let vn=Math.hypot(Pi.x,Pi.y);vn>1e-5&&(lp.set(Pi.x/vn,Pi.y/vn,0),cp.setFromAxisAngle(lp,vn*l),ma.premultiply(cp).normalize(),ap+=vn*l),Tr=vn}Nt.getWorldDirection(ts),op.copy(Nt.position).sub(Vn).normalize(),Ih.set(0,-x,0),mp.copy(vp).invert().premultiply(nr),vp.copy(nr);let je=on;for(let Be=0;Be<On;Be++){let k=be[Be],we=d((de-(k.g-k.reise))/k.reise,0,1);we>0&&!k.los&&(k.flugMit=!!(k.zeigen&&k.schild));let xt=we>0&&k.flugMit,Je=xt?we*(.55+.45*we):we*we*(.3+.7*we);if(k.eFlug=Je,we>0&&we<1){(k.eAlt===null||k.eAlt===void 0)&&(k.eAlt=Je,k.ev=0,k.bew=0);let tn=(Je-k.eAlt)/Math.max(l,.001),bn=Math.sign(k.ev)*f(.05,.25,Math.abs(k.ev));k.eAlt=Je,k.ev+=(tn-k.ev)*(1-Math.exp(-l*6)),k.bew+=(bn-k.bew)*(1-Math.exp(-l*(bn*k.bew>=0&&Math.abs(bn)>Math.abs(k.bew)?7:4.5)))}else k.eAlt=null,k.ev=0,k.bew=0;let Yt=f(k.geb,k.geb+.26,Ie);k.eb=Yt;let sn=.8+.2*Math.sin(ht*(.45+k.k%.9)+k.k)+.55*Math.pow(Math.max(0,Math.sin(ht*(.11+k.k*7.7%.09)+k.k*3.1)),60),Xt=Yt*(1-f(.88,1,we)),An=.024*(1-Je);if(tr.copy(k.heim),!k.text||k.versteckt){Gn.copy(Vn).addScaledVector(k.weit,1+.6*(1-Yt)*(1-Yt)),tr.lerp(Gn,Er);let tn=k.weit.dot(op),bn=tn/Math.max(.01,k.weit.length());k.dvz=(k.dvz||0)+((bn-(k.vz||0))/Math.max(l,.001)-(k.dvz||0))*(1-Math.exp(-l*4)),k.vz=bn,k.nah=tn}if(we>0){if(k.los||(k.los=h().copy(tr),k.tVor=we,k.tBew=ht,we<.7&&(k.flugMit||k.hell>1.2)&&(k.schweif=Bi())),we>k.tVor+1e-6&&(k.tBew=ht),xt){let tn=f(0,.4,we)*d((we-k.tVor)/Math.max(l,.001)/.25,0,1);tn>.001&&(gp.identity().slerp(mp,tn),k.los.sub(Ih).applyQuaternion(gp).add(Ih))}k.tVor=we,tr.copy(k.los)}else k.los=null,k.flugMit=!1;if((we<=0||we>=1)&&k.schweif>=0){let tn=k.schweif*(En+1)*2;for(let bn=0;bn<(En+1)*2;bn++)je.aa[tn+bn]=0;Ss(k)}k.t=we;let Fe=Math.exp(-Math.max(0,ht-k.klick)*1.6),Et=d(we-Gt/k.reise,0,1);k.ort.set(tr.x+Math.sin(ht*.33+k.k)*An,tr.y+Math.sin(ht*.29+k.k*1.7)*An,tr.z).lerp(Vn,Je);{let tn=xt?Et*(.55+.45*Et):Et*Et*(.3+.7*Et);ci.copy(tr).lerp(Vn,tn)}if(k.schweif>=0&&k.los){let tn=Math.abs(k.bew||0),bn=(k.bew||0)<0,Mt=(xt?.24:.17)*f(0,.7,tn),Q=Xt*f(0,.09,we)*(1-f(.8,.97,we))*(xt?.62:.2*Math.min(1.5,k.hell))*f(0,.45,tn),Le=(xt?7.5:4.2)*(c?.8:1);Ps.copy(Vn).sub(k.los).normalize();for(let Y=0;Y<=En;Y++){let ue=(k.schweif*(En+1)+Y)*2,oe=Y*Mt/En,Ge=bn?Math.min(1,Je+oe):Math.max(0,Je-oe);Gn.copy(k.los).lerp(Vn,Ge),je.pos.set([Gn.x,Gn.y,Gn.z,Gn.x,Gn.y,Gn.z],ue*3),je.tan.set([Ps.x,Ps.y,Ps.z,Ps.x,Ps.y,Ps.z],ue*3),je.aa[ue]=je.aa[ue+1]=(bn?Je+oe<1:Je>oe)?Q:0,je.bb[ue]=je.bb[ue+1]=Le*(1-.82*Y/En)}_t=!0}Xt>.05?(Gn.copy(k.ort).project(Nt),k.sx=(Gn.x*.5+.5)*innerWidth,k.sy=(-Gn.y*.5+.5)*innerHeight):k.sx=-999,k.hov=k.lbl,Ei.set([k.ort.x,k.ort.y,k.ort.z,ci.x,ci.y,ci.z],Be*6);let vn=k.schweif>=0&&we>0?f(0,.12,we)*f(0,.5,Math.abs(k.bew||0)):0;jn[Be*2]=Xt*k.hell*(sn+1.3*Je)*(1+1.4*k.hov+2.2*Fe+(xt?.9:.5)*vn),jn[Be*2+1]=Xt*k.hell*(we>0&&we<1?1:0)*Tn*(k.schweif>=0?.35:1),ei[Be*2]=k.gr*(1+.6*k.hov+.9*Fe+(xt?.35:.15)*vn),es[Be*2]=es[Be*2+1]=Math.min(1,k.hov*1.6+(xt?1:0)),k.sicht=k.versteckt?k.hov*Xt:f(k.auf,k.auf+.07,de)*(1-f(.55,.92,we)),lt+=f(0,.028,de-k.g);{let tn=(de-k.g)/.06;tn>0&&tn<1&&(Ve+=Math.sin(tn*Math.PI)*(1-tn))}de>=k.g&&Lt++,we>=.94&&Ne++}Ve=Math.min(Ve,1.1),va+=(Ve-va)*(1-Math.exp(-l*5)),Ve=va;{let Be=c?2:6,k=1-Math.exp(-l*7),we=de>dp,xt=innerWidth,Je=Tr<.5,Yt=Je?1.5:.7;sg(),de<dp-.02&&be.forEach(Mt=>{Mt.fin=!1}),ii.forEach(Mt=>{let Q=be[Mt];Q.t>=.985?Q.zeigen&&(Q.zeigen=!1,Q.sperre=ht+2):Q.t>0&&Q.t<.9&&ni<0&&Q.flugMit&&!Q.zeigen&&Q.schild&&Q.schild.id===Q?(Q.zeigen=!0,Q.seit=ht,Q.dimm=1):Q.zeigen&&Q.t===0&&!(we&&Q.fin?Q.sx>0&&Q.sx<xt&&Q.sy>60&&Q.sy<zi-24&&Q.vz>-.3:ht-Q.seit<Yt?rg(Q):Fh(Q,!1))&&(Q.zeigen=!1,Q.fin=!1,Q.sperre=ht+1.2)}),de<ga-.02&&(ga=-9);let sn=-1,Xt=9;for(let Mt=0;Mt<On;Mt++){let Q=be[Mt],Le=Q.g-Q.reise;Q.t===0&&Le>de&&Le<Xt&&(Xt=Le,sn=Mt)}let An=(Mt,Q)=>wp(be[Q])-wp(be[Mt])||be[Mt].seit-be[Q].seit,Fe=Mt=>!ii.some(Q=>be[Q].fin&&be[Q].finPlatz===Mt&&(be[Q].zeigen||be[Q].t>0&&be[Q].t<1));if(we){let Mt=ii.filter(Q=>{let Le=be[Q];return Le.zeigen&&Le.t===0&&!Le.fin}).sort(An);for(let Q=Mt.length-1;Q>=0;Q--){let Le=be[Mt[Q]],Y=0;for(;Y<Be&&!(Fe(Y)&&Bh(Y)>=de+.003);)Y++;let ue=Y<Be?Bh(Y):de+.003,oe=Math.min(pp,Tp-ue);if(oe<.03){Le.zeigen=!1;continue}Le.g=ue+oe,Le.reise=oe,Le.fin=!0,Le.finPlatz=Y<Be?Y:-1}}else if(sn>=0&&!be[sn].zeigen&&Xt-de<.03&&ni>0&&Xt-ga>.055){let Mt=ii.filter(Le=>be[Le].t>0&&be[Le].t<.985&&be[Le].flugMit&&be[Le].schild).map(Le=>be[Le].schild.seite),Q=ii.filter(Le=>{let Y=be[Le];return Y.zeigen&&Y.t===0&&Y.lbl>.5&&ht-Y.seit>.9&&(c?!Mt.length:Mt.indexOf(Y.schild.seite)<0)}).sort(An)[0];if(Q!==void 0){let Le=be[sn],Y=be[Q];[Le.g,Y.g]=[Y.g,Le.g],[Le.reise,Y.reise]=[Y.reise,Le.reise],Y.reise=.17,Y.g=Xt+.17,ga=Xt}}let Et=ii.filter(Mt=>{let Q=be[Mt];return Q.zeigen&&Q.t===0||Q.lbl>.02&&(!c||Q.t===0)}).length,vn=Je?Ie<.95?.4:.22:.14,tn=!we;if(we)for(let Mt=0;Mt<Be;Mt++)Fe(Mt)&&Bh(Mt)>=de+.03&&(tn=!0);let bn=we&&!tn&&Et<2;if(bn&&(tn=!0),Et<Be&&tn&&Ie>.2&&ht-Lh>vn){let Mt=ii.filter(Q=>{let Le=be[Q];return!Le.zeigen&&Le.t===0&&Le.eb>.55&&!(Le.sperre>ht)&&(we&&!bn||Le.g-Le.reise-de>(bn?.015:.035))&&(Je?Fh(Le,!0):og(Le)&&(Le.dauer=ag(Le))>=(Et<2?.5:.75))}).sort((Q,Le)=>Je?be[Le].nah-be[Q].nah:be[Le].dauer-be[Q].dauer||be[Le].nah-be[Q].nah);for(let Q=0;Q<Mt.length&&Et<Be&&ht-Lh>vn;Q++){let Le=be[Mt[Q]];if(lg(Le)&&ng(Le)&&(Le.zeigen=!0,Le.seit=ht,Le.schieb=0,Le.dimm=1,Le.fin=bn,Le.finPlatz=-1,Le.vzMin=Je?.1:-.02,Et++,Lh=ht,Tr>.2&&ht-Ap>.28&&(Ap=ht,jt.ereignis("tipp",Mt[Q])),!we)){let Y=null;for(let ue=0;ue<On;ue++){let oe=be[ue];!oe.zeigen&&oe.t===0&&(!Y||oe.g-oe.reise>Y.g-Y.reise)&&(Y=oe)}Y&&Y.g-Y.reise>Le.g-Le.reise&&([Le.g,Y.g]=[Y.g,Le.g],[Le.reise,Y.reise]=[Y.reise,Le.reise])}}}be.forEach(Mt=>{Mt.vorn=0}),ii.forEach(Mt=>{let Q=be[Mt];Q.dimmZ=1,Q.schiebZ=0});{let Mt=ii.filter(Q=>be[Q].lbl>.03&&be[Q].schild&&be[Q].schild.da);Mt.forEach(Q=>{let Le=be[Q],Y=Le.schild,ue=Y.breit*(Y.k||1)/2+14,oe=11*(Y.k||1)+14;Math.abs(Ai-Y.x)<ue&&Math.abs(Cs-Y.y)<oe&&(Le.dimmZ=0,Le.t>0&&(Le.wegF=!0))});for(let Q=0;Q<Mt.length;Q++)for(let Le=Q+1;Le<Mt.length;Le++){let Y=be[Mt[Q]],ue=be[Mt[Le]],oe=Y.schild,Ge=ue.schild,Ut=oe.y-(Y.schieb||0),Bt=Ge.y-(ue.schieb||0),dn=Y.t>0&&ht-(Y.tBew||-9)<.4,Kn=ue.t>0&&ht-(ue.tBew||-9)<.4,$n=dn||Kn;if(Math.abs(oe.x-Ge.x)>(oe.breit*(oe.k||1)+Ge.breit*(Ge.k||1))/2+($n?34:12)||Math.abs(Ut-Bt)>=($n?62:44))continue;if($n){(dn&&Kn?Y.t>ue.t?Y:ue:dn?ue:Y).dimmZ=0;continue}let hi=(44-Math.abs(Ut-Bt))/2,Ri=Ut<=Bt?Y:ue,Wn=Ri===Y?ue:Y;if(Ri.schiebZ-=hi,Wn.schiebZ+=hi,Math.abs(oe.y-Ge.y)<(Je?21:34)&&Math.abs(oe.x-Ge.x)<(oe.breit*(oe.k||1)+Ge.breit*(Ge.k||1))/2+(Je?-4:10)){let is=Y.seit>ue.seit?Y:ue;is.dimmZ=0,Je||(is.dimm=Math.min(is.dimm===void 0?1:is.dimm,.5))}}ii.forEach(Q=>{let Le=be[Q];Le.t>0&&Le.wegF?Le.dimmZ=0:Le.t===0&&(Le.wegF=!1)})}uo=0,ii.forEach(Mt=>{let Q=be[Mt];Q.dimm=(Q.dimm===void 0?1:Q.dimm)+(Q.dimmZ-(Q.dimm===void 0?1:Q.dimm))*(1-Math.exp(-l*(Q.dimmZ<Q.dimm?15:9))),Q.schieb=(Q.schieb||0)+(Q.schiebZ-(Q.schieb||0))*(1-Math.exp(-l*5));let Le=Q.zeigen?(Q.t>0?1:Q.fin?f(-.35,-.05,Q.vz):f(Q.vzMin===void 0?.1:Q.vzMin,(Q.vzMin===void 0?.1:Q.vzMin)+.2,Q.vz))*f(.3,.7,Er):0;if(Q.lbl+=(Le-Q.lbl)*k,Q.t>0){let Y=Q.sx>-900?Math.hypot(Q.sx-Ai,Q.sy-Cs):0;(Q.d0===null||Q.d0===void 0)&&(Q.d0=Math.max(Y,40));let ue=Math.min(f(.08,.26,Y/Q.d0),f(22,58,Y))*(1-f(.9,.975,Q.t));ue*=1-f(.15,.5,ci.copy(Q.ort).distanceTo(Nt.position)-Vn.distanceTo(Nt.position)),Q.lbl=Math.min(Q.lbl,ue),Q.zug=1-ue}else Q.d0=null,Q.zug=0;Q.vorn=Q.lbl,Q.zeigen&&Q.t>0&&(Q.mit=!0),Q.mit&&Q.t<.985&&(uo=Math.max(uo,f(.8,.985,Q.t))),Q.mit&&Q.t>=.95?(Q.mit=!1,ni>0&&!Q.wTon&&(Q.wTon=!0,Ah=ht,jt.ereignis("wunsch",Mt))):Q.t===0&&(Q.mit=!1,Q.wTon=!1)})}Un.attributes.position.needsUpdate=!0,Un.attributes.aA.needsUpdate=!0,Un.attributes.aG.needsUpdate=!0,Un.attributes.aS.needsUpdate=!0,th.striche.material.uniforms.uStrich.value=Tn,(_t||je.m.visible)&&["position","aTan","aA","aB"].forEach(Be=>{je.g.attributes[Be].needsUpdate=!0}),je.m.visible=_t,Ne>Ll&&Ll>=0&&ni>0&&ht-up>.075&&(up=ht,jt.ereignis("idee",Ne/On)),Ll=Ne}else Ll=de<=-.02?0:On,Er=0,K0=-1,ga=-9,uo=0,Tr=0,Pi.set(0,0,0),va*=Math.exp(-l*1.6),g<ie&&(va=0),Ve=va,on.m.visible&&(on.m.visible=!1,on.aa.fill(0),be.forEach(Ss)),ii.forEach(Gt=>{let Tn=be[Gt];Tn.zeigen=!1,Tn.lbl=0,Tn.mit=!1,Tn.zug=0});th.punkte.visible=th.striche.visible=He;{let Gt=He&&Er>.5&&!c;Gt!==xp&&(xp=Gt,i.classList.toggle("lw-o-wolke",Gt))}Rr!==null&&Rr<C.ring[0]&&g>=C.ring[0]&&g<C.eng[0]&&ni>0&&(Ch=ht,jt.ereignis("ring")),Rr!==null&&Rr<C.eng[0]+.003&&g>=C.eng[0]+.003&&ni>0&&jt.ereignis("enger"),Rr!==null&&Rr<C.zuend&&g>=C.zuend&&ni>0&&(ms=ht,rt.uWelle0.value.set(ho.x,ho.y,ho.z,ht),jt.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Rr=g;let yt=ht-ms,hn=ms>0&&yt>=0&&yt<4,fn=hn?(1-Math.exp(-yt*30))*Math.exp(-yt*3):0,Ye=ht-Ch,kt=Ch>0&&Ye>=0&&Ye<3&&g<C.zuend?(1-Math.exp(-Ye*20))*Math.exp(-Ye*2.4):0,$t=bt.material.uniforms;bt.visible=Ar>.002&&ns<1&&g<C.zuend+.004,bt.visible&&(bt.position.copy(Vn),$t.uR.value=Dl,$t.uB.value=(c?.019:.0165)*(1-.4*ui)+.005,$t.uA.value=f(0,.22,Ar)*(.8+2*ui*ui+.55*kt)*(1-ns),$t.uEng.value=ui,$t.uInnen.value=.1*Ar+1.25*Math.pow(ui,1.5));let K=Tt.material.uniforms;if(Tt.visible=hn||ui>.02&&ns<1,Tt.visible){let Gt=hn?ho:Vn,Tn=2*Math.max(.5,ci.copy(Gt).sub(Nt.position).dot(ts))*_/innerHeight;Tt.position.copy(Gt),K.uPx.value=c?620:900,Tt.scale.setScalar(K.uPx.value*Tn),K.uA.value=hn?yt:-1,K.uEng.value=ui*ui*(1-ns)}if(dt.visible=hn&&yt<1,dt.visible){let Gt=dt.material.uniforms;dt.position.copy(ho),Gt.uR.value=.1+(c?2.4:3.2)*(1-Math.exp(-yt*4.5)),Gt.uB.value=.012+.03*yt,Gt.uA.value=Math.exp(-yt*5.5)*.55*(1-Math.exp(-yt*40))}let St=J.material.uniforms,At=g>C.zuend,en=0,Ke=-1,nt=0,Ce=0;if(Qt.forEach(function(Gt,Tn){let Pn=_e(Tn),je=At?d((x-(Pn-Me))/Me,0,1):0;Gt.z.set(je*je*(3-2*je)*.55+je*.45,f(Pn+.05,Pn+1.05,x),f(Pn-Me+.3,Pn-.2,x)*(1-f(Pn+.9,Pn+2.7,x)),At?f(Pn-Me,Pn-Me+.32,x):0);let Be=At?f(Pn,Pn+.32,x):0;en+=Be,Ph!==null&&Ph<Pn&&x>=Pn&&ni>0&&At?(Gt.blitzZeit=ht,Gt.tAn=-99,jt.ereignis("muendung",Tn)):x<Pn-.05&&(Gt.blitzZeit=-99,Gt.tAn=-99);let k=ht-Gt.blitzZeit,we=Gt.blitzZeit>0&&k>=0&&k<4,xt=we?Math.exp(-k*2.1)*(1-Math.exp(-k*16)):0,Je=Pn-I,Yt=we?Je+k*2.6:99;if(Gt.blitz=At?.45*Math.exp(-Math.pow((x-Pn)/.38,2))+.9*xt:0,we&&Yt>=x-.05&&Gt.tAn<0&&(Gt.tAn=ht),St.uKom.value[Tn].set(Je,Be,Yt,we?Math.exp(-k*.9)*(1-Math.exp(-k*25))*(1-f(x-.1,x+.3,Yt))*1.1:0),Gt.tAn>0){let sn=ht-Gt.tAn;sn<2.5&&(Ce=Math.max(Ce,(1-Math.exp(-sn*14))*Math.exp(-sn*2.4)))}Gt.blitz>nt&&(nt=Gt.blitz,Ke=Tn)}),Ph=x,Mn.visible=At&&x>_e(0)-Me-.05&&x<_e(Ft-1)+2.8,an.visible=nt>.01,an.visible){let Gt=Qt[Ke],Tn=an.material.uniforms,Pn=2*Math.max(.5,ci.copy(Gt.p[3]).sub(Nt.position).dot(ts))*_/innerHeight;Tn.uStark.value=Math.min(.9,.75*nt),Tn.uUnruhe.value=.15,Tn.uGlimm.value=0,Tn.uSplit.value.set(9,0),Tn.uBunt.value=0,Tn.uWeich.value=1,ih(an,Gt.p[3],1.4+1.4*nt,(15+26*nt)*(c?.7:1),Pn)}let ze=2*Math.max(.5,Math.hypot(Nt.position.x,Nt.position.z))*_/innerHeight;J.visible=g>=C.zuend-.001&&x>gt+.005&&x<30,J.visible&&(St.uKern.value=(c?1.3:1.55)*ze,St.uEnde.value=x,St.uAn.value=1,St.uZuend.value=hn?Math.exp(-yt*5)*.6:0,St.uBreit.value=Math.min(1.8,((St.uKern.value*(1+Ft*St.uSchritt.value)*2.7+2*ze)*2+4*ze)*2.8*3.4));let it=lt/On,pt=f(gt,Wt,x),Dt=1-f(.5,.9,it),Vt=Math.abs(ni);Eh-=l,(Eh<=0||Vt>.02&&hp<=.02&&ht-Il>.7)&&Dt>0&&G>.9&&(Il=ht,wh=ht*7.31%1,Eh=3+ht*3.7%1*1.4),hp=Vt;let ln=ht-Il;D.uSplit.value.set(Dt>0?ln:9,wh);let pn=ht-Ah,kn=Math.max(uo,pn>=0&&pn<3.5?Math.exp(-pn*2.3):0)*1.45;D.uGlimm.value=(Math.exp(-ln*5)*.55+Math.min(.6,Vt*7))*(.35+.65*Dt)+Ve*.7+rt.uPuls.value*.5+ae*1.4+kn*1.05+kt*.9+ui*ui*(1-ns)*.8+fn*1.2+Ce*.9,D.uGlimm.value+=.7*f(.92,1,it)*(1-ns),D.uUnruhe.value=(1-.62*it)*(1-.5*pt)+ui*(1-ns)*.5,D.uFlach.value=ee,D.uStark.value=G*(1-f(-.2,4,x)*.85);let mn=f(C.zuend-.0015,C.zuend+.0025,g),vi=1-.5*Math.pow(ui,1.4),Is=f(.92,1,it)*(1-mn),Ls=(se<.05?ne:2.4+4.6*it+.6*pt+Ve*.9)*(1+.9*ae+.36*kn+.3*kt+.25*Ce),vs=(13+37*it+14*pt)*(1+Ve*.12+1.5*ae+.42*kn+.3*kt+.18*Ce)*(c?.65:1)*vi*(1+.3*Is),xn=(2.2+.22*en)*(1+.35*Ce)*(c?.85:1),gi=(13+1.6*en)*(1+.45*Ce+.35*fn)*(c?.75:1);ih(ra,Vn,Ls+(xn-Ls)*mn,vs+(gi-vs)*mn,N),ra.visible=D.uStark.value>.002,D.uWarm.value=f(0,.3,it)*(1-mn)*(1-.6*ui),rt.uFunkeL.value.set(Vn.x,Vn.y,Vn.z,D.uStark.value*(.6+.9*it+.5*kt+.5*ui*(1-ns)+1.6*fn+.6*Ce)),rt.uRingL.value.set(Vn.x,Vn.y,Vn.z,Dl),rt.uRingHell.value=bt.visible?f(0,.5,Ar)*(.35+2*ui)*(1-ns):0,rt.uStrahlL.value.set(gt,x,J.visible?(.42+.085*en)*(1+1.5*fn):0,St.uKern.value*(1+St.uSchritt.value*en)*2.7+2*ze),Rp=en}ke.forEach(function(l){let g=l.b/2+.04,x=l.h/2+.04,_=[],P=[];[[0,x,g,x,0,.25],[g,x,g,-x,.25,.7],[g,-x,0,-x,.7,1]].forEach(D=>{[1,-1].forEach(G=>{_.push(D[0]*G,D[1],0,D[2]*G,D[3],0),P.push(D[4],D[5])})});let N=new Dn;N.setAttribute("position",new Nn(_,3)),N.setAttribute("aL",new Nn(P,1));let O=new Hs(N,to.material.clone());O.renderOrder=16,O.frustumCulled=!1,l.gruppe.add(O),l.rahmen=O.material.uniforms});let Cp=me.farben.map(function(l,g){let x=Cl("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");x.fest=!0,x.platz=x.el.querySelector("i"),x.platzA=-1,x.sicht=0;let _={};return m(nn(g)).getRGB(_,di),x.el.style.setProperty("--lw-f","rgb("+[_.r,_.g,_.b].map(P=>Math.round((P*.42+.58)*255)).join(",")+")"),x.wo=function(){return x.sicht},x}),xa=[],Oh=[],Pp=new Float32Array(q),zh=new Float32Array(q),kh=h(),Bl=h(),Gn=h(),Ps=h();for(let l=0;l<q;l++)xa.push(h()),Oh.push({x:0,y:0,w:0});let vo=new Dn,Ip=new Float32Array(q*6),Hh=new Float32Array(q*2);vo.setAttribute("position",new Ct(Ip,3).setUsage(Qi)),vo.setAttribute("aA",new Ct(Hh,1).setUsage(Qi));let Ol=new Hs(vo,new Kt(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},Xn)));Ol.frustumCulled=!1,Ol.renderOrder=5,Ln.add(Ol);let Vh=-1,Lp=0,zl=1.4,kl=null;function Dp(){let l=Math.tan(ua*Math.PI/360),g=Nt.aspect<.8;!kl&&Ys&&(kl=Ys.closest(".lw-text"));let x=kl?kl.offsetTop:0;return(x>20?1-2*Math.max(g?120:96,x-(g?26:58))/innerHeight:g?.7:.53)*6.2*l}function dg(l,g){let x=Math.tan(Nt.fov*Math.PI/360),[_,P]=ke;if(g>4.7&&g<P.oben_s-3){Nt.getWorldDirection(ts),kh.setFromMatrixColumn(Nt.matrixWorld,0),Bl.setFromMatrixColumn(Nt.matrixWorld,1);let ee=0;for(let ae=0;ae<q;ae++){let de=Oh[ae];re(ae,g,In,xa[ae],Ps),de.w=2*Math.max(.5,ci.copy(xa[ae]).sub(Nt.position).dot(ts))*x/innerHeight,ci.copy(xa[ae]).project(Nt),de.x=(ci.x*.5+.5)*innerWidth,de.y=(-ci.y*.5+.5)*innerHeight,ee=Math.max(ee,de.y),re(ae,g+.85,In,Gn,Ps),Gn.project(Nt),Pp[ae]=(Gn.x*.5+.5)*innerWidth}let ne=ee+(c?46:70);for(let ae=0;ae<q;ae++)zh[ae]=d(Pp[ae],70,innerWidth-70);let se=1-f(Z+2.6,Z+4.2,g);for(let ae=0;ae<q;ae++){let de=Cp[ae],Ie=Oh[ae],He=ft(ae),lt=c?4.9+.5*ae:5+.29*ae,Ve,Lt;if(c)Ve=f(lt-.1,lt+.05,g)*(1-f(lt+.27,lt+.39,g))+f(He-.83,He-.63,g)*(ae<q-1?1-f(He-.05,He+.13,g):1-f(He+.35,He+.7,g)),Lt=f(He-.83,He-.63,g);else{Ve=f(He-.95,He-.45,g)*se,Lt=f(He-.4,He-.15,g)*(ae<q-1?1-f(He+M-.65,He+M-.42,g):1)*(1-f(Z+1.6,Z+2.6,g));let yt=d(Math.round((g-T)/M),0,q-1),hn=f(T-1.2,T-.7,g)*(1-f(Z+.4,Z+1.2,g));ae!==yt&&(Ve*=1-.55*hn)}let Ne=ae===_.leit?f(st+.05,st+1.05,g)*(1-f(_.oben_s-3.9,_.oben_s-2.7,g)):ae===P.leit?f(_.unten_s+5.2,_.unten_s+6.2,g)*(1-f(P.oben_s-3.9,P.oben_s-2.7,g)):0;Ve=Math.max(Ve,Ne),Lt=Math.max(Lt,f(.5,1,Ne));{let yt=Ne>.02?ae===_.leit?_.leitText:P.leitText:me.farben[ae][1];de.platz.textContent!==yt&&(de.el.classList.toggle("lw-leit",Ne>.02),de.platz.textContent=yt,de.breit=Math.max(de.el.offsetWidth,de.platz.offsetWidth)+8||0)}de.sicht=Ve,de.ort.copy(xa[ae]).addScaledVector(kh,(zh[ae]-Ie.x)*Ie.w).addScaledVector(Bl,(Ie.y-ne)*Ie.w),Math.abs(Lt-de.platzA)>.004&&(de.platzA=Lt,de.platz.style.opacity=Lt.toFixed(3));let _t=(ne-15-Ie.y-10)/Math.max(1,ne-Ie.y);ci.copy(xa[ae]).addScaledVector(Bl,-10*Ie.w),Gn.copy(ci).addScaledVector(kh,(zh[ae]-Ie.x)*Ie.w*_t).addScaledVector(Bl,-(ne-15-Ie.y-10)*Ie.w),Ip.set([ci.x,ci.y,ci.z,Gn.x,Gn.y,Gn.z],ae*6),Hh[ae*2]=Ve*.22,Hh[ae*2+1]=Ve*.8}vo.attributes.position.needsUpdate=!0,vo.attributes.aA.needsUpdate=!0}else for(let ee=0;ee<q;ee++)Cp[ee].sicht=0;Ol.visible=!1;let O=d(Math.floor((g-T)/M)+1,0,q);O>Vh&&Vh>=0&&ni>0&&ht-Lp>.09&&(Lp=ht,jt.ereignis("bahn",O-1)),Vh=O;let D=f(Ue-1.5,Ue+1.2,g),G=vl.material.uniforms;if(vl.visible=D>.001,vl.visible){Nt.getWorldDirection(ts);let ee=2*Math.max(.5,ci.copy(Cd).sub(Nt.position).dot(ts))*x/innerHeight;zl+=(Dp()-zl)*(1-Math.exp(-l*5)),G.uStark.value=D,G.uGlimm.value=rt.uPuls.value*.7,G.uUnruhe.value=.8-.1*ha,G.uBunt.value=.6+.1*ha,ih(vl,Cd,3.2+ha*1.5+rt.uPuls.value*1.2,(24+ha*13)*(c?.7:1),ee)}}window.addEventListener("resize",Sh),Sh(),Al();let Gh=new Gr,xo=R,Wh=!0,qh=!document.hidden,ht=0,_o=null,Hl=-99,Xh=null,Vl=0,Up=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){qh=!document.hidden,qh&&(Gh.getDelta(),Jh(1500),zt.letzt=0,requestAnimationFrame($h))}),window.addEventListener("resize",function(){Jh(1500)});let Zh=h(),gs=h(),yo=h(),Yh=h(),nr=new Qn,pg=new Qn,mg=new Qn,gg=new Ki,Kh=h(),vg=new Qn;function xg(l,g){let x=1-f(-1.5,1.5,l),_=g&&Ot<C.zuend?1-f(ie+.0015,C.zuend-.005,Ot):0,P=g?1-_:1;ia.a.material.uniforms.uDa.value=P,ia.b.visible=_>.002,ia.b.material.uniforms.uDa.value=_,ja.a.visible=x*P>.001,ja.a.material.uniforms.uHell.value=x*P,ja.b.visible=x*_>.002,ja.b.material.uniforms.uHell.value=x*_,_>.002&&(Kh.set(0,-l,0),[ia.b,ja.b].forEach(function(N){N.quaternion.copy(ma),N.position.copy(Kh).applyQuaternion(ma).negate().add(Kh)})),sa.quaternion.copy(g?ma:vg)}function $h(){if(!qh)return;requestAnimationFrame($h);let l=Math.min(Gh.getDelta(),.05);if(Xi)return;ht+=l,Ot<0?(Ot=Ks,ao=Ot):Ot+=(Ks-Ot)*(1-Math.exp(-l*6.5)),Math.abs(Ks-Ot)<2e-5&&(Ot=Ks),ni+=((Ot-ao)/Math.max(l,.001)-ni)*(1-Math.exp(-l*8)),ao=Ot;let g=fh(Ot),x=so(Ot);pl(x,Wh?9:l),Vl+=((x-(Xh===null?x:Xh))/Math.max(l,.001)-Vl)*(1-Math.exp(-l*10)),Xh=x,rt.uZug.value=d(Vl*.11,-1.3,1.3),rt.uFront.value=x,rt.uZeit.value=ht,uh.uniforms.uZeit.value=ht%10,rt.uPuls.value*=Math.exp(-l*2.2),rt.uFluss.value+=l*(.85+1.25*Math.max(0,Vl)),rt.uNebel.value=1-f(-3,2,x),sa.visible=rt.uNebel.value>.001,Ts+=($s-Ts)*(1-Math.exp(-l*3.5)),Qs+=(Js-Qs)*(1-Math.exp(-l*3.5)),wr+=((js?1:0)-wr)*(1-Math.exp(-l*5)),rt.uMausAn.value=wr,js&&rt.uMaus.value.set($s,-Js),er*=Math.exp(-l*1.4),oo+=(er-oo)*(1-Math.exp(-l*5));let _=d(Ts+oo,-1.4,1.4);H0(Ot,_),_o===null?x>=0&&i.classList.add("lw-gebrochen"):_o<0&&x>=0?(Hl=ht,i.classList.add("lw-gebrochen"),rt.uWelle0.value.set(Xs.x,Xs.y,Xs.z,ht),jt.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):x<-.3&&_o>=-.3&&i.classList.remove("lw-gebrochen"),_o=x,Up!==null&&(Hl=ht-Up,rt.uWelle0.value.set(Xs.x,Xs.y,Xs.z,Hl));let P=ht-Hl,N=P<6?Math.exp(-P*1.7):0,O=P<2?Math.exp(-P*11):0,D=P<3?Math.exp(-P*2.4)*(1-Math.exp(-P*22)):0,G=f(-2,-1.3,x),ee=f(-1.5,-1,x)*(1-f(14,22,x)),ne=.44*(1-f(-1.6,-.9,x)),se=Math.exp(-Math.pow((x+.86)/.1,2));to.material.uniforms.uZeichne.value=G,to.material.uniforms.uAn.value=1-f(12,20,x)*.9+se*1.5,to.visible=G>0&&x<24,br.uniforms.uLicht.value=ee,Ld.uniforms.uLicht.value=ee,br.uniforms.uBruch.value=N,br.uniforms.uGlut.value=f(We-2.5,We+.1,x)*(1-f(10,20,x)*.7)+N*1.2,br.uniforms.uFarbig.value=f(-.1,.3,x),eo.visible=rh.visible=ee>.002,no.material.uniforms.uInnen.value=d((x-We)/-We,0,1)*1.15,no.visible=x>We&&x<26;let ae=f(-2,-1.3,x)*(1-f(.6,3.5,x)),de=R+(Math.sin(ht*.5)*.012+Ts*.13)*ae;Math.abs(de-xo)>1e-5&&(xo+=(de-xo)*(1-Math.exp(-l*7)),P0(xo)),aa.rotation.z=xo-R+ne,aa.rotation.x=Qs*.1*ae,aa.rotation.y=Math.sin(ht*.3)*.03+Ts*.06*ae,ws.material.uniforms.uBruch.value=N,ws.material.uniforms.uGrell.value=O,ws.material.uniforms.uRest.value=f(-.05,.4,x)*(1-f(3,7,x)),ws.visible=x>-.1&&x<8,cs.material.uniforms.uR.value=P*.16,cs.material.uniforms.uA.value=P<5?Math.exp(-P*1.1)*1.4:0,cs.visible=P<5,rt.bandHell.value=1+N*.9;let Ie=-1,He=-1,lt=0,Ve=0;if(ke.forEach((K,St)=>{let At=d((x-K.oben_s)/(K.unten_s+.4-K.oben_s),0,1),en=f(K.s+1,K.s+2.6,g),Ke=f(K.oben_s-2.2,K.oben_s-.3,x);K.auf=At,K.fern=en,K.flaeche.uAuf.value=At,K.schein.uAn.value=f(.1,1,At),K.rahmen.uZeichne.value=Ke,K.rahmen.uAn.value=1-.8*f(.05,.9,At),K.gruppe.visible=Ke>0&&g<K.s+9,At>.985&&en<.03&&(Ie=St),At>.3&&en<.6&&(He=St),At>.985&&!K.fertig?(K.fertig=!0,_o!==null&&ni>1e-5&&(K.moment=ht,rt.uWelle0.value.set(Oe,-K.s,0,ht),rt.uWelle1.value.set(Oe,-K.s,0,ht),jt.ereignis("werk",St))):At<.5&&(K.fertig=!1);let nt=ht-K.moment,Ce=nt<3?Math.exp(-nt*3.2)*(1-Math.exp(-nt*30)):0;K.flaeche.uBlitz.value=Ce,K.schein.uAn.value*=1+2.6*Ce,K.ring.visible=nt<4.5,K.ring.visible&&(K.ring.material.uniforms.uR.value=nt*.2+.12,K.ring.material.uniforms.uA.value=Math.exp(-nt*1.2)*1.1),lt=Math.max(lt,Ce),Ve=Math.max(Ve,nt<3?Math.exp(-nt*2.6)*(1-Math.exp(-nt*22)):0);let ze=Ie===St?1:0;K.gruppe.rotation.y+=(Ts*.09*ze-K.gruppe.rotation.y)*(1-Math.exp(-l*4)),K.gruppe.rotation.x+=(Qs*.06*ze-K.gruppe.rotation.x)*(1-Math.exp(-l*4))}),x>De[0]-9&&!ca.length&&(ca=Fd.map(ch)),Ie===0&&ca.length){Ml+=l;let K=ke[0].flaeche;Ml>4.2?(K.uBild.value=ca[yl],yl=(yl+1)%ca.length,K.uBild2.value=ca[yl],K.uMisch.value=0,Ml=0):K.uBild2.value!==_l&&(K.uMisch.value=f(3,4.2,Ml))}if(x>De[1]-12&&U0(),Ti){let K=ke[1].auf>.5&&ke[1].fern<.6;if(K&&Ti.paused){let At=Ti.play();At&&At.catch&&At.catch(function(){})}else!K&&!Ti.paused&&Ti.pause();let St=ke[1].flaeche;St.uMisch.value+=((io&&K?1:0)-St.uMisch.value)*(1-Math.exp(-l*3))}let Lt=ms>0&&ht-ms>=0&&ht-ms<2?Math.exp(-(ht-ms)*9)*.6:0;Oi.strength=.5+.22*f(.3,1,Ot)+O*.9+N*.2+lt*.45+Lt*.5,uh.uniforms.uSaum.value=7e-4*f(-.5,.5,x)+N*.012+Math.min(.004,Math.abs(ni)*.02)*f(-.6,.4,x);let Ne=Gd(g),_t=ht-ms,yt=ms>0&&_t>=0&&_t<3?Math.exp(-_t*2.6)*(1-Math.exp(-_t*22)):0,hn=Bd(g)+D*1.3+Ve*.55+yt*.45,fn=Od(g)+_*.3*Ne+Math.sin(ht*.17)*.015*Ne,Ye=zd(g)-Qs*.5*Ne+Math.sin(ht*.23)*.03*Ne;if(gs.set(Vd(g)+Math.sin(fn)*hn,-g+Ye,Math.cos(fn)*hn),fa.set(Hd(g)+_*.42*Ne,-g-kd(g)-f(Ue-6,Ue-1,g)*zl-Qs*.2*Ne,0),D>.001&&(gs.x+=Math.sin(P*41)*.05*D,gs.y+=Math.cos(P*53)*.05*D),yt>.001&&(gs.x+=Math.sin(_t*37)*.025*yt,gs.y+=Math.cos(_t*47)*.03*yt),c){let K=ke[0],St=f(st-.2,st+1.3,x)*(1-f(K.oben_s-7,K.oben_s-3.2,x))*1.05;gs.x-=St,fa.x-=St}{let K=f(.15,.85,he(Ot)),St=Ot>=ie,At=K*wr*(1-f(C.eng[0],C.zuend-.002,Ot));nr.identity(),Yh.set(0,1,0),K>.001&&Ot<C.zuend&&(yo.set(0,-x,0),St||nr.slerp(pg.copy(ma).invert(),K),nr.multiply(mg.setFromEuler(gg.set(Qs*.05*At,Ts*.07*At,0))),gs.sub(yo).applyQuaternion(nr).add(yo),fa.sub(yo).applyQuaternion(nr).add(yo),Yh.applyQuaternion(nr)),xg(x,St)}Nt.position.copy(gs),Nt.up.copy(Yh),Nt.lookAt(fa),sa.position.copy(gs),rt.uFokus.value=gs.distanceTo(fa);let kt=f(C.zuend-.004,C.zuend+.004,Ot)*(1-f(te-.01,te+.02,Ot));Nt.rotateZ(d(ni*1.4,-.07,.07)*(1-.7*f(1,6,g))*(1-kt)-_*.055*Ne*(1-.6*kt));let $t=ua+d(Math.abs(ni)*70,0,7)+D*6+Ve*3.5+yt*2.5;Math.abs(Nt.fov-$t)>.01&&(Nt.fov+=($t-Nt.fov)*(1-Math.exp(-l*6)),Nt.updateProjectionMatrix()),Nt.updateMatrixWorld(),fg(l,Ot,x),dg(l,x);for(let K=0;K<da.length;K++){let St=da[K];St.wo&&St.zeige(St.wo())}if(vh.forEach((K,St)=>{let At=ke[St],en=He===St;if(en){At.gruppe.updateMatrixWorld();let Ke=1e9,nt=1e9,Ce=-1e9,ze=-1e9;for(let it=0;it<4;it++){Zh.set((it%2?.5:-.5)*At.b,(it<2?.5:-.5)*At.h,0).applyMatrix4(At.gruppe.matrixWorld).project(Nt);let pt=(Zh.x*.5+.5)*innerWidth,Dt=(-Zh.y*.5+.5)*innerHeight;Ke=Math.min(Ke,pt),nt=Math.min(nt,Dt),Ce=Math.max(Ce,pt),ze=Math.max(ze,Dt)}K.style.left=Ke+"px",K.style.top=nt+"px",K.style.width=Ce-Ke+"px",K.style.height=ze-nt+"px"}K.hidden===en&&(K.hidden=!en,!en&&Rs&&Rs.classList.remove("lw-tauchen"))}),ro){let K=performance.now(),St=K-Kd,At=!ph&&Ot<.02,en=K<mh&&St>250,Ke=Er>.5&&Ot<ie,nt=(At||en||St>(Ke?900:1800)&&Ot<bl-.04)&&!Xi&&Ot<bl-.005;if(ro.classList.toggle("lw-an",nt),ro.classList.toggle("lw-gross",At||en||Ke&&St>2600),dh){let Ce=At?"Nach unten scrollen":He>=0?c?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";dh.textContent!==Ce&&(dh.textContent=Ce)}}Ot<bl-.01&&(fs*=Math.exp(-l*.8)),jt.stille(fs),jt.takt(l,Ot,ni,x>=0,f(.86,bl+.02,Ot)),eo.visible&&(Ud.forEach(K=>{K.userData.s=K.visible,K.visible=!1}),qn.setRenderTarget(sh),qn.clear(),qn.render(Ln,Nt),qn.setRenderTarget(null),Ud.forEach(K=>{K.visible=K.userData.s})),Sr.render(l),Wh&&(Wh=!1,i.classList.add("lw-bereit")),_g()}let zt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0};function Jh(l){zt.ruhBis=Math.max(zt.ruhBis,performance.now()+l),zt.t=0,zt.n=0}function Qh(l){let g=zt.stufe,x=Ni[g],_=Ni[l],P=performance.now();if(l>g&&P-zt.hochZeit<2e4&&(zt.gesperrt[g]=!0),l<g&&(zt.hochZeit=P),zt.stufe=l,zt.gut=0,zt.schlecht=0,zt.wechsel++,i.setAttribute("data-lw-stufe",l),rt.uMenge.value=_.menge,_.pr!==x.pr||_.schein!==x.schein){ea=_.schein,qn.setPixelRatio(_.pr);let N=Ot;Sh(),Ot=N,ao=N}Jh(1500)}function _g(){let l=performance.now(),g=zt.letzt?(l-zt.letzt)/1e3:0;if(zt.letzt=l,!g||l<zt.ruhBis){zt.t=0,zt.n=0;return}if(g>.2){zt.t=0,zt.n=0;return}if(zt.t+=g,zt.n++,zt.t<2)return;let x=zt.n/zt.t;zt.bps=x,zt.t=0,zt.n=0,x<30?(zt.gut=0,++zt.schlecht>=3&&zt.stufe<Ni.length-1&&Qh(zt.stufe+1)):x>50?(zt.schlecht=0,++zt.gut>=(c?8:5)&&zt.stufe>0&&!zt.gesperrt[zt.stufe-1]&&Qh(zt.stufe-1)):(zt.schlecht=0,zt.gut=0)}n.has("p")&&(hs=d(parseFloat(n.get("p"))||0,0,1),Ks=hs);let jh=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),yg={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(jh&&hs===null){let l=qi.find(g=>g.ort===jh[1])||qi.find(g=>g.ort===yg[jh[1]]);l&&l.von>0&&(wl((l.von+l.bis)/2,!0),Al(),ph=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Ot,ort:qd(Math.max(0,Ot)),tau:fh(Math.max(0,Ot)),front:rt.uFront.value,leicht:c,abstand:hh,ton:jt.zustand(),pegel:jt.pegel(),tonAn:jt.laeuft(),leiser:jt.leiser(),neigung:Ts+oo,sEin:We,funke:[Vn.x,Vn.y,Vn.z],punktOk:$0}},wolke:function(){return be.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return ii.map(l=>[+be[l].vz.toFixed(2),+(be[l].g-be[l].reise).toFixed(3),+be[l].t.toFixed(2),Math.round(be[l].sx),Math.round(be[l].sy),be[l].zeigen?1:0,+be[l].lbl.toFixed(2),+(be[l].nah||0).toFixed(2),(be[l].spruch||"").replace(/<[^>]+>/g,""),+(be[l].bew||0).toFixed(2),be[l].schweif])},wolkeStand:function(){return{g:(so(Math.max(0,Ot))-ye)/(ot-ye),geburt:he(Math.max(0,Ot)),wunschLetzt:ga,wunschAb:Ah,zeit:ht,roh:bh(Math.max(0,Ot)),dehnF:ds.f}},roh:function(l){return bh(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Tr.toFixed(2)};return ii.forEach(g=>{let x=be[g];if(x.zeigen){l.zeigen++;return}if(x.t>0){l.fliegt++;return}if(x.sperre>ht){l.sperre++;return}if(!(x.g-x.reise-Rh>.035)){l.baldLos++;return}if(!Fh(x,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return ii.forEach(g=>{let x=be[g],_=x.schild;if(!_||!_.da)return;let P=+_.el.style.opacity;if(!(P>.05))return;let N=_.el.getBoundingClientRect();l.push({text:(x.spruch||"").replace(/<[^>]+>/g,""),a:+P.toFixed(2),x0:Math.round(N.left),y0:Math.round(N.top),x1:Math.round(N.right),y1:Math.round(N.bottom),t:+x.t.toFixed(2),vz:+x.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(zi),funke:[Math.round(Ai),Math.round(Cs)],tempo:+Tr.toFixed(3),g:+Rh.toFixed(3),winkel:+ap.toFixed(3),punkte:be.filter(g=>g.sx>-900).length}},zuendung:function(){return{ringDa:+Ar.toFixed(3),kEng:+ui.toFixed(3),koll:+ns.toFixed(3),rRing:+Dl.toFixed(3),ring:bt.visible,front:+rt.uFront.value.toFixed(3),sZuend:gt,zuendZeit:ms,strahl:J.visible,eingemuendet:+Rp.toFixed(2),funke:[ra.visible,+ra.material.uniforms.uStark.value.toFixed(3),+ra.scale.x.toFixed(4)],zufluesse:Qt.map(l=>[+_e(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:J.material.uniforms.uKom.value.map(l=>l.toArray().map(g=>+g.toFixed(2))),hand:Ot>=ie,umweltGedreht:ia.b.visible?+ia.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=Ni[zt.stufe];return{stufe:zt.stufe,von:Ni.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(zt.bps),wechsel:zt.wechsel,gesperrt:Object.keys(zt.gesperrt).join(",")}},stufe:function(l){return Qh(d(l|0,0,Ni.length-1)),Ni[zt.stufe]},szene:Ln,oeffne:$d,zu:El,klang:jt,schild:Cl,schilder:da,kamera:Nt,zeiger:function(l,g){$s=l,Js=g,js=!0,_h=!0,Jd+=.05},setze:function(l,g){if(l===null){hs=null,Al();return}hs=d(+l||0,0,1),Ks=hs,g&&(Ot=hs,ao=hs)}},requestAnimationFrame($h)})();
