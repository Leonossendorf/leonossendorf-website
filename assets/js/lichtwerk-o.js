/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var xm=0,$f=1,_m=2;var Jf=1,ym=2,Ts=3,ds=0,gi=1,si=2,ps=0,qr=1,Er=2,Qf=3,jf=4,nu=5,_r=100,Mm=101,bm=102,Sm=103,wm=104,Em=200,iu=201,Tm=202,Am=203,Sc=204,Wa=205,Rm=206,Cm=207,Pm=208,Im=209,Lm=210,Dm=211,Um=212,Fm=213,Nm=214,su=0,ru=1,au=2,Xr=3,ou=4,lu=5,cu=6,uu=7,ed=0,Bm=1,Om=2,Ks=0,hu=1,fu=2,du=3,pu=4,zm=5,mu=6,ja=7;var td=300,ea=301,ta=302,gu=303,vu=304,fl=306,wc=1e3,xr=1001,Ec=1002,bi=1003,km=1004;var dl=1005;var qi=1006,xu=1007;var Tr=1008;var As=1009,nd=1010,id=1011,eo=1012,_u=1013,Ar=1014,ns=1015,Pi=1016,yu=1017,Mu=1018,na=1020,sd=35902,rd=1021,ad=1022,Ni=1023,od=1024,ld=1025,Wr=1026,Zr=1027,cd=1028,bu=1029,ud=1030,Su=1031;var wu=1033,pl=33776,ml=33777,gl=33778,vl=33779,Eu=35840,Tu=35841,Au=35842,Ru=35843,Cu=36196,Pu=37492,Iu=37496,Lu=37808,Du=37809,Uu=37810,Fu=37811,Nu=37812,Bu=37813,Ou=37814,zu=37815,ku=37816,Hu=37817,Vu=37818,Gu=37819,Wu=37820,qu=37821,xl=36492,Xu=36494,Zu=36495,hd=36283,Yu=36284,Ku=36285,$u=36286;var zo=2300,Tc=2301,bc=2302,Of=2400,zf=2401,kf=2402;var Hm=3200,Vm=3201;var Gm=0,Wm=1,$s="",mi="srgb",Yr="srgb-linear",ko="linear",mn="srgb";var Gr=7680;var Hf=519,qm=512,Xm=513,Zm=514,fd=515,Ym=516,Km=517,$m=518,Jm=519,Vf=35044,is=35048;var dd="300 es",ws=2e3,Ho=2001,Xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_i=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ff=Math.PI/180,Ac=180/Math.PI;function to(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_i[i&255]+_i[i>>8&255]+_i[i>>16&255]+_i[i>>24&255]+"-"+_i[e&255]+_i[e>>8&255]+"-"+_i[e>>16&15|64]+_i[e>>24&255]+"-"+_i[t&63|128]+_i[t>>8&255]+"-"+_i[t>>16&255]+_i[t>>24&255]+_i[n&255]+_i[n>>8&255]+_i[n>>16&255]+_i[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function Ag(i,e){return(i%e+e)%e}function df(i,e,t){return(1-t)*i+t*e}function Io(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],m=n[7],d=n[2],f=n[5],_=n[8],S=s[0],v=s[3],g=s[6],D=s[1],A=s[4],E=s[7],V=s[2],B=s[5],k=s[8];return r[0]=a*S+o*D+l*V,r[3]=a*v+o*A+l*B,r[6]=a*g+o*E+l*k,r[1]=u*S+h*D+m*V,r[4]=u*v+h*A+m*B,r[7]=u*g+h*E+m*k,r[2]=d*S+f*D+_*V,r[5]=d*v+f*A+_*B,r[8]=d*g+f*E+_*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=h*a-o*u,d=o*l-h*r,f=u*r-a*l,_=t*m+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=m*S,e[1]=(s*u-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=d*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-u*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pf.makeScale(e,t)),this}rotate(e){return this.premultiply(pf.makeRotation(-e)),this}translate(e,t){return this.premultiply(pf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pf=new qt;function pd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qm(){let i=qa("canvas");return i.style.display="block",i}var Vp={};function ia(i){i in Vp||(Vp[i]=!0,console.warn(i))}function jm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function e0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function t0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Gp=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wp=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rg(){let i={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mn&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mn&&(s.r=Va(s.r),s.g=Va(s.g),s.b=Va(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$s?ko:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yr]:{primaries:e,whitePoint:n,transfer:ko,toXYZ:Gp,fromXYZ:Wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:e,whitePoint:n,transfer:mn,toXYZ:Gp,fromXYZ:Wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),i}var an=Rg();function qs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Va(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ca,Rc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ca===void 0&&(Ca=qa("canvas")),Ca.width=e.width,Ca.height=e.height;let n=Ca.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ca}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qs(t[n]/255)*255):t[n]=qs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cg=0,Vo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=to(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(mf(s[a].image)):r.push(mf(s[a]))}else r=mf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function mf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pg=0,Si=class i extends Xs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xr,s=xr,r=qi,a=Tr,o=Ni,l=As,u=i.DEFAULT_ANISOTROPY,h=$s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=to(),this.name="",this.source=new Vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wc:e.x=e.x-Math.floor(e.x);break;case xr:e.x=e.x<0?0:1;break;case Ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wc:e.y=e.y-Math.floor(e.y);break;case xr:e.y=e.y<0?0:1;break;case Ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null;Si.DEFAULT_MAPPING=td;Si.DEFAULT_ANISOTROPY=1;var _n=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],m=l[8],d=l[1],f=l[5],_=l[9],S=l[2],v=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(m-S)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+S)<.1&&Math.abs(_+v)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(u+1)/2,E=(f+1)/2,V=(g+1)/2,B=(h+d)/4,k=(m+S)/4,Y=(_+v)/4;return A>E&&A>V?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=B/n,r=k/n):E>V?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=B/s,r=Y/s):V<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(V),n=k/r,s=Y/r),this.set(n,s,r,t),this}let D=Math.sqrt((v-_)*(v-_)+(m-S)*(m-S)+(d-h)*(d-h));return Math.abs(D)<.001&&(D=1),this.x=(v-_)/D,this.y=(m-S)/D,this.z=(d-h)/D,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this.w=nn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this.w=nn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cc=class extends Xs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _n(0,0,e,t),this.scissorTest=!1,this.viewport=new _n(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Si(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Vo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends Cc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Go=class extends Si{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pc=class extends Si{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],m=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],S=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=S;return}if(m!==S||l!==d||u!==f||h!==_){let v=1-o,g=l*d+u*f+h*_+m*S,D=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){let V=Math.sqrt(A),B=Math.atan2(V,g*D);v=Math.sin(v*B)/V,o=Math.sin(o*B)/V}let E=o*D;if(l=l*v+d*E,u=u*v+f*E,h=h*v+_*E,m=m*v+S*E,v===1-o){let V=1/Math.sqrt(l*l+u*u+h*h+m*m);l*=V,u*=V,h*=V,m*=V}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],m=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*m+l*f-u*d,e[t+1]=l*_+h*d+u*m-o*f,e[t+2]=u*_+h*f+o*d-l*m,e[t+3]=h*_-o*m-l*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),m=o(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*m+u*f*_,this._y=u*f*m-d*h*_,this._z=u*h*_+d*f*m,this._w=u*h*m-d*f*_;break;case"YXZ":this._x=d*h*m+u*f*_,this._y=u*f*m-d*h*_,this._z=u*h*_-d*f*m,this._w=u*h*m+d*f*_;break;case"ZXY":this._x=d*h*m-u*f*_,this._y=u*f*m+d*h*_,this._z=u*h*_+d*f*m,this._w=u*h*m-d*f*_;break;case"ZYX":this._x=d*h*m-u*f*_,this._y=u*f*m+d*h*_,this._z=u*h*_-d*f*m,this._w=u*h*m+d*f*_;break;case"YZX":this._x=d*h*m+u*f*_,this._y=u*f*m+d*h*_,this._z=u*h*_-d*f*m,this._w=u*h*m-d*f*_;break;case"XZY":this._x=d*h*m-u*f*_,this._y=u*f*m-d*h*_,this._z=u*h*_+d*f*m,this._w=u*h*m+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],m=t[10],d=n+o+m;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),m=Math.sin((1-t)*h)/u,d=Math.sin(t*h)/u;return this._w=a*m+this._w*d,this._x=n*m+this._x*d,this._y=s*m+this._y*d,this._z=r*m+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*u+a*m-o*h,this.y=n+l*h+o*u-r*m,this.z=s+l*m+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gf.copy(this).projectOnVector(e),this.sub(gf)}reflect(e){return this.sub(gf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gf=new G,qp=new $n,yr=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(us.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(us.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=us.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,us):us.fromBufferAttribute(r,a),us.applyMatrix4(e.matrixWorld),this.expandByPoint(us);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jl.copy(n.boundingBox)),Jl.applyMatrix4(e.matrixWorld),this.union(Jl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,us),us.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),Ql.subVectors(this.max,Lo),Pa.subVectors(e.a,Lo),Ia.subVectors(e.b,Lo),La.subVectors(e.c,Lo),hr.subVectors(Ia,Pa),fr.subVectors(La,Ia),zr.subVectors(Pa,La);let t=[0,-hr.z,hr.y,0,-fr.z,fr.y,0,-zr.z,zr.y,hr.z,0,-hr.x,fr.z,0,-fr.x,zr.z,0,-zr.x,-hr.y,hr.x,0,-fr.y,fr.x,0,-zr.y,zr.x,0];return!vf(t,Pa,Ia,La,Ql)||(t=[1,0,0,0,1,0,0,0,1],!vf(t,Pa,Ia,La,Ql))?!1:(jl.crossVectors(hr,fr),t=[jl.x,jl.y,jl.z],vf(t,Pa,Ia,La,Ql))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,us).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(us).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ks),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ks=[new G,new G,new G,new G,new G,new G,new G,new G],us=new G,Jl=new yr,Pa=new G,Ia=new G,La=new G,hr=new G,fr=new G,zr=new G,Lo=new G,Ql=new G,jl=new G,kr=new G;function vf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){kr.fromArray(i,r);let o=s.x*Math.abs(kr.x)+s.y*Math.abs(kr.y)+s.z*Math.abs(kr.z),l=e.dot(kr),u=t.dot(kr),h=n.dot(kr);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var Ig=new yr,Do=new G,xf=new G,Mr=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ig.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Do,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(xf)),this.expandByPoint(Do.copy(e.center).sub(xf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hs=new G,_f=new G,ec=new G,dr=new G,yf=new G,tc=new G,Mf=new G,Kr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hs.copy(this.origin).addScaledVector(this.direction,t),Hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_f.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),dr.copy(this.origin).sub(_f);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ec),o=dr.dot(this.direction),l=-dr.dot(ec),u=dr.lengthSq(),h=Math.abs(1-a*a),m,d,f,_;if(h>0)if(m=a*l-o,d=a*o-l,_=r*h,m>=0)if(d>=-_)if(d<=_){let S=1/h;m*=S,d*=S,f=m*(m+a*d+2*o)+d*(a*m+d+2*l)+u}else d=r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+u;else d=-r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+u;else d<=-_?(m=Math.max(0,-(-a*r+o)),d=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+u):d<=_?(m=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+u):(m=Math.max(0,-(a*r+o)),d=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+u);else d=a>0?-r:r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(_f).addScaledVector(ec,d),f}intersectSphere(e,t){Hs.subVectors(e.center,this.origin);let n=Hs.dot(this.direction),s=Hs.dot(Hs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-d.z)*m,l=(e.max.z-d.z)*m):(o=(e.max.z-d.z)*m,l=(e.min.z-d.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hs)!==null}intersectTriangle(e,t,n,s,r){yf.subVectors(t,e),tc.subVectors(n,e),Mf.crossVectors(yf,tc);let a=this.direction.dot(Mf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;dr.subVectors(this.origin,e);let l=o*this.direction.dot(tc.crossVectors(dr,tc));if(l<0)return null;let u=o*this.direction.dot(yf.cross(dr));if(u<0||l+u>a)return null;let h=-o*dr.dot(Mf);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class i{constructor(e,t,n,s,r,a,o,l,u,h,m,d,f,_,S,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,m,d,f,_,S,v)}set(e,t,n,s,r,a,o,l,u,h,m,d,f,_,S,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=h,g[10]=m,g[14]=d,g[3]=f,g[7]=_,g[11]=S,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Da.setFromMatrixColumn(e,0).length(),r=1/Da.setFromMatrixColumn(e,1).length(),a=1/Da.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*m,_=o*h,S=o*m;t[0]=l*h,t[4]=-l*m,t[8]=u,t[1]=f+_*u,t[5]=d-S*u,t[9]=-o*l,t[2]=S-d*u,t[6]=_+f*u,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*m,_=u*h,S=u*m;t[0]=d+S*o,t[4]=_*o-f,t[8]=a*u,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=S+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*m,_=u*h,S=u*m;t[0]=d-S*o,t[4]=-a*m,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=S-d*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*m,_=o*h,S=o*m;t[0]=l*h,t[4]=_*u-f,t[8]=d*u+S,t[1]=l*m,t[5]=S*u+d,t[9]=f*u-_,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*u,_=o*l,S=o*u;t[0]=l*h,t[4]=S-d*m,t[8]=_*m+f,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=f*m+_,t[10]=d-S*m}else if(e.order==="XZY"){let d=a*l,f=a*u,_=o*l,S=o*u;t[0]=l*h,t[4]=-m,t[8]=u*h,t[1]=d*m+S,t[5]=a*h,t[9]=f*m-_,t[2]=_*m-f,t[6]=o*h,t[10]=S*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lg,e,Dg)}lookAt(e,t,n){let s=this.elements;return Gi.subVectors(e,t),Gi.lengthSq()===0&&(Gi.z=1),Gi.normalize(),pr.crossVectors(n,Gi),pr.lengthSq()===0&&(Math.abs(n.z)===1?Gi.x+=1e-4:Gi.z+=1e-4,Gi.normalize(),pr.crossVectors(n,Gi)),pr.normalize(),nc.crossVectors(Gi,pr),s[0]=pr.x,s[4]=nc.x,s[8]=Gi.x,s[1]=pr.y,s[5]=nc.y,s[9]=Gi.y,s[2]=pr.z,s[6]=nc.z,s[10]=Gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],m=n[5],d=n[9],f=n[13],_=n[2],S=n[6],v=n[10],g=n[14],D=n[3],A=n[7],E=n[11],V=n[15],B=s[0],k=s[4],Y=s[8],R=s[12],w=s[1],P=s[5],pe=s[9],re=s[13],oe=s[2],xe=s[6],Z=s[10],Re=s[14],ne=s[3],Be=s[7],Oe=s[11],at=s[15];return r[0]=a*B+o*w+l*oe+u*ne,r[4]=a*k+o*P+l*xe+u*Be,r[8]=a*Y+o*pe+l*Z+u*Oe,r[12]=a*R+o*re+l*Re+u*at,r[1]=h*B+m*w+d*oe+f*ne,r[5]=h*k+m*P+d*xe+f*Be,r[9]=h*Y+m*pe+d*Z+f*Oe,r[13]=h*R+m*re+d*Re+f*at,r[2]=_*B+S*w+v*oe+g*ne,r[6]=_*k+S*P+v*xe+g*Be,r[10]=_*Y+S*pe+v*Z+g*Oe,r[14]=_*R+S*re+v*Re+g*at,r[3]=D*B+A*w+E*oe+V*ne,r[7]=D*k+A*P+E*xe+V*Be,r[11]=D*Y+A*pe+E*Z+V*Oe,r[15]=D*R+A*re+E*Re+V*at,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],m=e[6],d=e[10],f=e[14],_=e[3],S=e[7],v=e[11],g=e[15];return _*(+r*l*m-s*u*m-r*o*d+n*u*d+s*o*f-n*l*f)+S*(+t*l*f-t*u*d+r*a*d-s*a*f+s*u*h-r*l*h)+v*(+t*u*m-t*o*f-r*a*m+n*a*f+r*o*h-n*u*h)+g*(-s*o*h-t*l*m+t*o*d+s*a*m-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=e[9],d=e[10],f=e[11],_=e[12],S=e[13],v=e[14],g=e[15],D=m*v*u-S*d*u+S*l*f-o*v*f-m*l*g+o*d*g,A=_*d*u-h*v*u-_*l*f+a*v*f+h*l*g-a*d*g,E=h*S*u-_*m*u+_*o*f-a*S*f-h*o*g+a*m*g,V=_*m*l-h*S*l-_*o*d+a*S*d+h*o*v-a*m*v,B=t*D+n*A+s*E+r*V;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return e[0]=D*k,e[1]=(S*d*r-m*v*r-S*s*f+n*v*f+m*s*g-n*d*g)*k,e[2]=(o*v*r-S*l*r+S*s*u-n*v*u-o*s*g+n*l*g)*k,e[3]=(m*l*r-o*d*r-m*s*u+n*d*u+o*s*f-n*l*f)*k,e[4]=A*k,e[5]=(h*v*r-_*d*r+_*s*f-t*v*f-h*s*g+t*d*g)*k,e[6]=(_*l*r-a*v*r-_*s*u+t*v*u+a*s*g-t*l*g)*k,e[7]=(a*d*r-h*l*r+h*s*u-t*d*u-a*s*f+t*l*f)*k,e[8]=E*k,e[9]=(_*m*r-h*S*r-_*n*f+t*S*f+h*n*g-t*m*g)*k,e[10]=(a*S*r-_*o*r+_*n*u-t*S*u-a*n*g+t*o*g)*k,e[11]=(h*o*r-a*m*r-h*n*u+t*m*u+a*n*f-t*o*f)*k,e[12]=V*k,e[13]=(h*S*s-_*m*s+_*n*d-t*S*d-h*n*v+t*m*v)*k,e[14]=(_*o*s-a*S*s-_*n*l+t*S*l+a*n*v-t*o*v)*k,e[15]=(a*m*s-h*o*s+h*n*l-t*m*l-a*n*d+t*o*d)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,m=o+o,d=r*u,f=r*h,_=r*m,S=a*h,v=a*m,g=o*m,D=l*u,A=l*h,E=l*m,V=n.x,B=n.y,k=n.z;return s[0]=(1-(S+g))*V,s[1]=(f+E)*V,s[2]=(_-A)*V,s[3]=0,s[4]=(f-E)*B,s[5]=(1-(d+g))*B,s[6]=(v+D)*B,s[7]=0,s[8]=(_+A)*k,s[9]=(v-D)*k,s[10]=(1-(d+S))*k,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Da.set(s[0],s[1],s[2]).length(),a=Da.set(s[4],s[5],s[6]).length(),o=Da.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hs.copy(this);let u=1/r,h=1/a,m=1/o;return hs.elements[0]*=u,hs.elements[1]*=u,hs.elements[2]*=u,hs.elements[4]*=h,hs.elements[5]*=h,hs.elements[6]*=h,hs.elements[8]*=m,hs.elements[9]*=m,hs.elements[10]*=m,t.setFromRotationMatrix(hs),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ws){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),m=(t+e)/(t-e),d=(n+s)/(n-s),f,_;if(o===ws)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ho)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ws){let l=this.elements,u=1/(t-e),h=1/(n-s),m=1/(a-r),d=(t+e)*u,f=(n+s)*h,_,S;if(o===ws)_=(a+r)*m,S=-2*m;else if(o===Ho)_=r*m,S=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=S,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Da=new G,hs=new Fn,Lg=new G(0,0,0),Dg=new G(1,1,1),pr=new G,nc=new G,Gi=new G,Xp=new Fn,Zp=new $n,es=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],m=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zp.setFromEuler(this),this.setFromQuaternion(Zp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";var Xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ug=0,Yp=new G,Ua=new $n,Vs=new Fn,ic=new G,Uo=new G,Fg=new G,Ng=new $n,Kp=new G(1,0,0),$p=new G(0,1,0),Jp=new G(0,0,1),Qp={type:"added"},Bg={type:"removed"},Fa={type:"childadded",child:null},bf={type:"childremoved",child:null},Ui=class i extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=to(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new es,n=new $n,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fn},normalMatrix:{value:new qt}}),this.matrix=new Fn,this.matrixWorld=new Fn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ua.setFromAxisAngle(e,t),this.quaternion.multiply(Ua),this}rotateOnWorldAxis(e,t){return Ua.setFromAxisAngle(e,t),this.quaternion.premultiply(Ua),this}rotateX(e){return this.rotateOnAxis(Kp,e)}rotateY(e){return this.rotateOnAxis($p,e)}rotateZ(e){return this.rotateOnAxis(Jp,e)}translateOnAxis(e,t){return Yp.copy(e).applyQuaternion(this.quaternion),this.position.add(Yp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kp,e)}translateY(e){return this.translateOnAxis($p,e)}translateZ(e){return this.translateOnAxis(Jp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ic.copy(e):ic.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vs.lookAt(Uo,ic,this.up):Vs.lookAt(ic,Uo,this.up),this.quaternion.setFromRotationMatrix(Vs),s&&(Vs.extractRotation(s.matrixWorld),Ua.setFromRotationMatrix(Vs),this.quaternion.premultiply(Ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qp),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bg),bf.child=e,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qp),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,Fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,Ng,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let m=l[u];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),m=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ui.DEFAULT_UP=new G(0,1,0);Ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fs=new G,Gs=new G,Sf=new G,Ws=new G,Na=new G,Ba=new G,jp=new G,wf=new G,Ef=new G,Tf=new G,Af=new _n,Rf=new _n,Cf=new _n,vr=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fs.subVectors(e,t),s.cross(fs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fs.subVectors(s,t),Gs.subVectors(n,t),Sf.subVectors(e,t);let a=fs.dot(fs),o=fs.dot(Gs),l=fs.dot(Sf),u=Gs.dot(Gs),h=Gs.dot(Sf),m=a*u-o*o;if(m===0)return r.set(0,0,0),null;let d=1/m,f=(u*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ws)===null?!1:Ws.x>=0&&Ws.y>=0&&Ws.x+Ws.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ws.x),l.addScaledVector(a,Ws.y),l.addScaledVector(o,Ws.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Af.setScalar(0),Rf.setScalar(0),Cf.setScalar(0),Af.fromBufferAttribute(e,t),Rf.fromBufferAttribute(e,n),Cf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Af,r.x),a.addScaledVector(Rf,r.y),a.addScaledVector(Cf,r.z),a}static isFrontFacing(e,t,n,s){return fs.subVectors(n,t),Gs.subVectors(e,t),fs.cross(Gs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fs.subVectors(this.c,this.b),Gs.subVectors(this.a,this.b),fs.cross(Gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Na.subVectors(s,n),Ba.subVectors(r,n),wf.subVectors(e,n);let l=Na.dot(wf),u=Ba.dot(wf);if(l<=0&&u<=0)return t.copy(n);Ef.subVectors(e,s);let h=Na.dot(Ef),m=Ba.dot(Ef);if(h>=0&&m<=h)return t.copy(s);let d=l*m-h*u;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Na,a);Tf.subVectors(e,r);let f=Na.dot(Tf),_=Ba.dot(Tf);if(_>=0&&f<=_)return t.copy(r);let S=f*u-l*_;if(S<=0&&u>=0&&_<=0)return o=u/(u-_),t.copy(n).addScaledVector(Ba,o);let v=h*_-f*m;if(v<=0&&m-h>=0&&f-_>=0)return jp.subVectors(r,s),o=(m-h)/(m-h+(f-_)),t.copy(s).addScaledVector(jp,o);let g=1/(v+S+d);return a=S*g,o=d*g,t.copy(n).addScaledVector(Na,a).addScaledVector(Ba,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},n0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},sc={h:0,s:0,l:0};function Pf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Vt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,an.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=an.workingColorSpace){return this.r=e,this.g=t,this.b=n,an.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=an.workingColorSpace){if(e=Ag(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pf(a,r,e+1/3),this.g=Pf(a,r,e),this.b=Pf(a,r,e-1/3)}return an.toWorkingColorSpace(this,s),this}setStyle(e,t=mi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mi){let n=n0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}copyLinearToSRGB(e){return this.r=Va(e.r),this.g=Va(e.g),this.b=Va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mi){return an.fromWorkingColorSpace(yi.copy(this),e),Math.round(nn(yi.r*255,0,255))*65536+Math.round(nn(yi.g*255,0,255))*256+Math.round(nn(yi.b*255,0,255))}getHexString(e=mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=an.workingColorSpace){an.fromWorkingColorSpace(yi.copy(this),t);let n=yi.r,s=yi.g,r=yi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let m=a-o;switch(u=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=an.workingColorSpace){return an.fromWorkingColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=mi){an.fromWorkingColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,s=yi.b;return e!==mi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL(sc);let n=df(mr.h,sc.h,t),s=df(mr.s,sc.s,t),r=df(mr.l,sc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new Vt;Vt.NAMES=n0;var Og=0,Zs=class extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=to(),this.name="",this.type="Material",this.blending=qr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=Wa,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(n.blending=this.blending),this.side!==ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sc&&(n.blendSrc=this.blendSrc),this.blendDst!==Wa&&(n.blendDst=this.blendDst),this.blendEquation!==_r&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$r=class extends Zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kn=new G,rc=new Le,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vf,this.updateRanges=[],this.gpuType=ns,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXY(t,rc.x,rc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix3(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Io(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Di(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Io(t,this.array)),t}setX(e,t){return this.normalized&&(t=Di(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Io(t,this.array)),t}setY(e,t){return this.normalized&&(t=Di(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Io(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Di(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Io(t,this.array)),t}setW(e,t){return this.normalized&&(t=Di(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Di(t,this.array),n=Di(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Di(t,this.array),n=Di(n,this.array),s=Di(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Di(t,this.array),n=Di(n,this.array),s=Di(s,this.array),r=Di(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vf&&(e.usage=this.usage),e}};var Wo=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qo=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Cn=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},zg=0,Qi=new Fn,If=new Ui,Oa=new G,Wi=new yr,Fo=new yr,pi=new G,wn=class i extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=to(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pd(e)?qo:Wo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qi.makeRotationFromQuaternion(e),this.applyMatrix4(Qi),this}rotateX(e){return Qi.makeRotationX(e),this.applyMatrix4(Qi),this}rotateY(e){return Qi.makeRotationY(e),this.applyMatrix4(Qi),this}rotateZ(e){return Qi.makeRotationZ(e),this.applyMatrix4(Qi),this}translate(e,t,n){return Qi.makeTranslation(e,t,n),this.applyMatrix4(Qi),this}scale(e,t,n){return Qi.makeScale(e,t,n),this.applyMatrix4(Qi),this}lookAt(e){return If.lookAt(e),If.updateMatrix(),this.applyMatrix4(If.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oa).negate(),this.translate(Oa.x,Oa.y,Oa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Cn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wi.setFromBufferAttribute(r),this.morphTargetsRelative?(pi.addVectors(this.boundingBox.min,Wi.min),this.boundingBox.expandByPoint(pi),pi.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(pi)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Wi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fo.setFromBufferAttribute(o),this.morphTargetsRelative?(pi.addVectors(Wi.min,Fo.min),Wi.expandByPoint(pi),pi.addVectors(Wi.max,Fo.max),Wi.expandByPoint(pi)):(Wi.expandByPoint(Fo.min),Wi.expandByPoint(Fo.max))}Wi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)pi.fromBufferAttribute(o,u),l&&(Oa.fromBufferAttribute(e,u),pi.add(Oa)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let Y=0;Y<n.count;Y++)o[Y]=new G,l[Y]=new G;let u=new G,h=new G,m=new G,d=new Le,f=new Le,_=new Le,S=new G,v=new G;function g(Y,R,w){u.fromBufferAttribute(n,Y),h.fromBufferAttribute(n,R),m.fromBufferAttribute(n,w),d.fromBufferAttribute(r,Y),f.fromBufferAttribute(r,R),_.fromBufferAttribute(r,w),h.sub(u),m.sub(u),f.sub(d),_.sub(d);let P=1/(f.x*_.y-_.x*f.y);isFinite(P)&&(S.copy(h).multiplyScalar(_.y).addScaledVector(m,-f.y).multiplyScalar(P),v.copy(m).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(P),o[Y].add(S),o[R].add(S),o[w].add(S),l[Y].add(v),l[R].add(v),l[w].add(v))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let Y=0,R=D.length;Y<R;++Y){let w=D[Y],P=w.start,pe=w.count;for(let re=P,oe=P+pe;re<oe;re+=3)g(e.getX(re+0),e.getX(re+1),e.getX(re+2))}let A=new G,E=new G,V=new G,B=new G;function k(Y){V.fromBufferAttribute(s,Y),B.copy(V);let R=o[Y];A.copy(R),A.sub(V.multiplyScalar(V.dot(R))).normalize(),E.crossVectors(B,R);let P=E.dot(l[Y])<0?-1:1;a.setXYZW(Y,A.x,A.y,A.z,P)}for(let Y=0,R=D.length;Y<R;++Y){let w=D[Y],P=w.start,pe=w.count;for(let re=P,oe=P+pe;re<oe;re+=3)k(e.getX(re+0)),k(e.getX(re+1)),k(e.getX(re+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,u=new G,h=new G,m=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),S=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,v),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),o.add(h),l.add(h),u.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pi.fromBufferAttribute(e,t),pi.normalize(),e.setXYZ(t,pi.x,pi.y,pi.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,m=o.normalized,d=new u.constructor(l.length*h),f=0,_=0;for(let S=0,v=l.length;S<v;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let g=0;g<h;g++)d[_++]=u[f++]}return new wt(d,h,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,m=u.length;h<m;h++){let d=u[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let m=0,d=u.length;m<d;m++){let f=u[m];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],m=r[u];for(let d=0,f=m.length;d<f;d++)h.push(m[d].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let m=a[u];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},em=new Fn,Hr=new Kr,ac=new Mr,tm=new G,oc=new G,lc=new G,cc=new G,Lf=new G,uc=new G,nm=new G,hc=new G,hn=class extends Ui{constructor(e=new wn,t=new $r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){uc.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=o[l],m=r[l];h!==0&&(Lf.fromBufferAttribute(m,e),a?uc.addScaledVector(Lf,h):uc.addScaledVector(Lf.sub(t),h))}t.add(uc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(r),Hr.copy(e.ray).recast(e.near),!(ac.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(ac,tm)===null||Hr.origin.distanceToSquared(tm)>(e.far-e.near)**2))&&(em.copy(r).invert(),Hr.copy(e.ray).applyMatrix4(em),!(n.boundingBox!==null&&Hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=d.length;_<S;_++){let v=d[_],g=a[v.materialIndex],D=Math.max(v.start,f.start),A=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let E=D,V=A;E<V;E+=3){let B=o.getX(E),k=o.getX(E+1),Y=o.getX(E+2);s=fc(this,g,e,n,u,h,m,B,k,Y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let v=_,g=S;v<g;v+=3){let D=o.getX(v),A=o.getX(v+1),E=o.getX(v+2);s=fc(this,a,e,n,u,h,m,D,A,E),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=d.length;_<S;_++){let v=d[_],g=a[v.materialIndex],D=Math.max(v.start,f.start),A=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let E=D,V=A;E<V;E+=3){let B=E,k=E+1,Y=E+2;s=fc(this,g,e,n,u,h,m,B,k,Y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let v=_,g=S;v<g;v+=3){let D=v,A=v+1,E=v+2;s=fc(this,a,e,n,u,h,m,D,A,E),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function kg(i,e,t,n,s,r,a,o){let l;if(e.side===gi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ds,o),l===null)return null;hc.copy(o),hc.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(hc);return u<t.near||u>t.far?null:{distance:u,point:hc.clone(),object:i}}function fc(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,oc),i.getVertexPosition(l,lc),i.getVertexPosition(u,cc);let h=kg(i,e,t,n,oc,lc,cc,nm);if(h){let m=new G;vr.getBarycoord(nm,oc,lc,cc,m),s&&(h.uv=vr.getInterpolatedAttribute(s,o,l,u,m,new Le)),r&&(h.uv1=vr.getInterpolatedAttribute(r,o,l,u,m,new Le)),a&&(h.normal=vr.getInterpolatedAttribute(a,o,l,u,m,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new G,materialIndex:0};vr.getNormal(oc,lc,cc,d.normal),h.face=d,h.barycoord=m}return h}var Za=class i extends wn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],m=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Cn(u,3)),this.setAttribute("normal",new Cn(h,3)),this.setAttribute("uv",new Cn(m,2));function _(S,v,g,D,A,E,V,B,k,Y,R){let w=E/k,P=V/Y,pe=E/2,re=V/2,oe=B/2,xe=k+1,Z=Y+1,Re=0,ne=0,Be=new G;for(let Oe=0;Oe<Z;Oe++){let at=Oe*P-re;for(let zt=0;zt<xe;zt++){let ln=zt*w-pe;Be[S]=ln*D,Be[v]=at*A,Be[g]=oe,u.push(Be.x,Be.y,Be.z),Be[S]=0,Be[v]=0,Be[g]=B>0?1:-1,h.push(Be.x,Be.y,Be.z),m.push(zt/k),m.push(1-Oe/Y),Re+=1}}for(let Oe=0;Oe<Y;Oe++)for(let at=0;at<k;at++){let zt=d+at+xe*Oe,ln=d+at+xe*(Oe+1),me=d+(at+1)+xe*(Oe+1),Ue=d+(at+1)+xe*Oe;l.push(zt,ln,Ue),l.push(ln,me,Ue),ne+=6}o.addGroup(f,ne,R),f+=ne,d+=Re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function wi(i){let e={};for(let t=0;t<i.length;t++){let n=sa(i[t]);for(let s in n)e[s]=n[s]}return e}function Hg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function md(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:an.workingColorSpace}var Js={clone:sa,merge:wi},Vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends Zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sa(e.uniforms),this.uniformsGroups=Hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xo=class extends Ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fn,this.projectionMatrix=new Fn,this.projectionMatrixInverse=new Fn,this.coordinateSystem=ws}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gr=new G,im=new Le,sm=new Le,Mi=class extends Xo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ac*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ff*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ac*2*Math.atan(Math.tan(ff*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,im,sm),t.subVectors(sm,im)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ff*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},za=-90,ka=1,Ic=class extends Ui{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mi(za,ka,e,t);s.layers=this.layers,this.add(s);let r=new Mi(za,ka,e,t);r.layers=this.layers,this.add(r);let a=new Mi(za,ka,e,t);a.layers=this.layers,this.add(a);let o=new Mi(za,ka,e,t);o.layers=this.layers,this.add(o);let l=new Mi(za,ka,e,t);l.layers=this.layers,this.add(l);let u=new Mi(za,ka,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===ws)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(m,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Zo=class extends Si{constructor(e,t,n,s,r,a,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:ea,super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lc=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Za(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:sa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gi,blending:ps});r.uniforms.tEquirect.value=t;let a=new hn(s,r),o=t.minFilter;return t.minFilter===Tr&&(t.minFilter=qi),new Ic(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Yo=class extends Ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ya=class extends Si{constructor(e=null,t=1,n=1,s,r,a,o,l,u=bi,h=bi,m,d){super(null,a,o,l,u,h,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Df=new G,Wg=new G,qg=new qt,ji=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Df.subVectors(n,t).cross(Wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Df),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qg.getNormalMatrix(e),s=this.coplanarPoint(Df).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vr=new Mr,dc=new G,Ko=class{constructor(e=new ji,t=new ji,n=new ji,s=new ji,r=new ji,a=new ji){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ws){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],h=s[5],m=s[6],d=s[7],f=s[8],_=s[9],S=s[10],v=s[11],g=s[12],D=s[13],A=s[14],E=s[15];if(n[0].setComponents(l-r,d-u,v-f,E-g).normalize(),n[1].setComponents(l+r,d+u,v+f,E+g).normalize(),n[2].setComponents(l+a,d+h,v+_,E+D).normalize(),n[3].setComponents(l-a,d-h,v-_,E-D).normalize(),n[4].setComponents(l-o,d-m,v-S,E-A).normalize(),t===ws)n[5].setComponents(l+o,d+m,v+S,E+A).normalize();else if(t===Ho)n[5].setComponents(o,m,S,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){return Vr.center.set(0,0,0),Vr.radius=.7071067811865476,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(dc.x=s.normal.x>0?e.max.x:e.min.x,dc.y=s.normal.y>0?e.max.y:e.min.y,dc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Dc=class extends Zs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uc=new G,Fc=new G,rm=new Fn,No=new Kr,pc=new Mr,Uf=new G,am=new G,Nc=class extends Ui{constructor(e=new wn,t=new Dc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Uc.fromBufferAttribute(t,s-1),Fc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Uc.distanceTo(Fc);e.setAttribute("lineDistance",new Cn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(s),pc.radius+=r,e.ray.intersectsSphere(pc)===!1)return;rm.copy(s).invert(),No.copy(e.ray).applyMatrix4(rm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let S=f,v=_-1;S<v;S+=u){let g=h.getX(S),D=h.getX(S+1),A=mc(this,e,No,l,g,D);A&&t.push(A)}if(this.isLineLoop){let S=h.getX(_-1),v=h.getX(f),g=mc(this,e,No,l,S,v);g&&t.push(g)}}else{let f=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let S=f,v=_-1;S<v;S+=u){let g=mc(this,e,No,l,S,S+1);g&&t.push(g)}if(this.isLineLoop){let S=mc(this,e,No,l,_-1,f);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mc(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Uc.fromBufferAttribute(a,s),Fc.fromBufferAttribute(a,r),t.distanceSqToSegment(Uc,Fc,Uf,am)>n)return;Uf.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Uf);if(!(l<e.near||l>e.far))return{distance:l,point:am.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var om=new G,lm=new G,Ys=class extends Nc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)om.fromBufferAttribute(t,s),lm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+om.distanceTo(lm);e.setAttribute("lineDistance",new Cn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bc=class extends Zs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cm=new Fn,Gf=new Kr,gc=new Mr,vc=new G,br=class extends Ui{constructor(e=new wn,t=new Bc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;cm.copy(s).invert(),Gf.copy(e.ray).applyMatrix4(cm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,m=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=d,S=f;_<S;_++){let v=u.getX(_);vc.fromBufferAttribute(m,v),um(vc,v,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let _=d,S=f;_<S;_++)vc.fromBufferAttribute(m,_),um(vc,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function um(i,e,t,n,s,r,a){let o=Gf.distanceSqToPoint(i);if(o<t){let l=new G;Gf.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Es=class extends Ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},$o=class extends Si{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:qi,this.magFilter=r!==void 0?r:qi,this.generateMipmaps=!1;let h=this;function m(){h.needsUpdate=!0,e.requestVideoFrameCallback(m)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(m)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Jo=class extends Si{constructor(e,t,n,s,r,a,o,l,u,h=Wr){if(h!==Wr&&h!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Wr&&(n=Ar),n===void 0&&h===Zr&&(n=na),super(null,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:bi,this.minFilter=l!==void 0?l:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Le:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new G,s=[],r=[],a=[],o=new G,l=new Fn;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new G)}r[0]=new G,a[0]=new G;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),m<=u&&(u=m,n.set(0,1,0)),d<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(nn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(nn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ka=class extends Xi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),d=l-this.aX,f=u-this.aY;l=d*h-f*m+this.aX,u=d*m+f*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oc=class extends Ka{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,m){let d=(a-r)/u-(o-r)/(u+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+m)+(l-o)/m;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var xc=new G,Ff=new gd,Nf=new gd,Bf=new gd,zc=class extends Xi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(xc.subVectors(s[0],s[1]).add(s[0]),u=xc);let m=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(u.distanceToSquared(m),f),S=Math.pow(m.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f);S<1e-4&&(S=1),_<1e-4&&(_=S),v<1e-4&&(v=S),Ff.initNonuniformCatmullRom(u.x,m.x,d.x,h.x,_,S,v),Nf.initNonuniformCatmullRom(u.y,m.y,d.y,h.y,_,S,v),Bf.initNonuniformCatmullRom(u.z,m.z,d.z,h.z,_,S,v)}else this.curveType==="catmullrom"&&(Ff.initCatmullRom(u.x,m.x,d.x,h.x,this.tension),Nf.initCatmullRom(u.y,m.y,d.y,h.y,this.tension),Bf.initCatmullRom(u.z,m.z,d.z,h.z,this.tension));return n.set(Ff.calc(l),Nf.calc(l),Bf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Xg(i,e){let t=1-i;return t*t*e}function Zg(i,e){return 2*(1-i)*i*e}function Yg(i,e){return i*i*e}function Bo(i,e,t,n){return Xg(i,e)+Zg(i,t)+Yg(i,n)}function Kg(i,e){let t=1-i;return t*t*t*e}function $g(i,e){let t=1-i;return 3*t*t*i*e}function Jg(i,e){return 3*(1-i)*i*i*e}function Qg(i,e){return i*i*i*e}function Oo(i,e,t,n,s){return Kg(i,e)+$g(i,t)+Jg(i,n)+Qg(i,s)}var Qo=class extends Xi{constructor(e=new Le,t=new Le,n=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oo(e,s.x,r.x,a.x,o.x),Oo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kc=class extends Xi{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oo(e,s.x,r.x,a.x,o.x),Oo(e,s.y,r.y,a.y,o.y),Oo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends Xi{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends Xi{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Xi{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Bo(e,s.x,r.x,a.x),Bo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vc=class extends Xi{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Bo(e,s.x,r.x,a.x),Bo(e,s.y,r.y,a.y),Bo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(hm(o,l.x,u.x,h.x,m.x),hm(o,l.y,u.y,h.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},Wf=Object.freeze({__proto__:null,ArcCurve:Oc,CatmullRomCurve3:zc,CubicBezierCurve:Qo,CubicBezierCurve3:kc,EllipseCurve:Ka,LineCurve:jo,LineCurve3:Hc,QuadraticBezierCurve:el,QuadraticBezierCurve3:Vc,SplineCurve:tl}),Gc=class extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wf[s.type]().fromJSON(s))}return this}},nl=class extends Gc{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new jo(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new el(this.currentPoint.clone(),new Le(e,t),new Le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Qo(this.currentPoint.clone(),new Le(e,t),new Le(n,s),new Le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new tl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new Ka(e,t,n,s,r,a,o,l);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var $a=class extends nl{constructor(e){super(e),this.uuid=to(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new nl().fromJSON(s))}return this}},jg={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=i0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,h,m,d,f;if(n&&(r=sv(i,e,r,t)),i.length>80*t){o=u=i[0],l=h=i[1];for(let _=t;_<s;_+=t)m=i[_],d=i[_+1],m<o&&(o=m),d<l&&(l=d),m>u&&(u=m),d>h&&(h=d);f=Math.max(u-o,h-l),f=f!==0?32767/f:0}return il(r,a,t,o,l,f,0),a}};function i0(i,e,t,n,s){let r,a;if(s===mv(i,e,t,n)>0)for(r=e;r<t;r+=n)a=fm(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=fm(r,i[r],i[r+1],a);return a&&Ju(a,a.next)&&(rl(a),a=a.next),a}function Jr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ju(t,t.next)||On(t.prev,t,t.next)===0)){if(rl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function il(i,e,t,n,s,r,a){if(!i)return;!a&&r&&cv(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?tv(i,n,s,r):ev(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),rl(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=nv(Jr(i),e,t),il(i,e,t,n,s,r,2)):a===2&&iv(i,e,t,n,s,r):il(Jr(i),e,t,n,s,r,1);break}}}function ev(i){let e=i.prev,t=i,n=i.next;if(On(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,m=o<l?o<u?o:u:l<u?l:u,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>u?o:u:l>u?l:u,_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=m&&_.y<=f&&Ha(s,o,r,l,a,u,_.x,_.y)&&On(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function tv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(On(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,h=s.y,m=r.y,d=a.y,f=o<l?o<u?o:u:l<u?l:u,_=h<m?h<d?h:d:m<d?m:d,S=o>l?o>u?o:u:l>u?l:u,v=h>m?h>d?h:d:m>d?m:d,g=qf(f,_,e,t,n),D=qf(S,v,e,t,n),A=i.prevZ,E=i.nextZ;for(;A&&A.z>=g&&E&&E.z<=D;){if(A.x>=f&&A.x<=S&&A.y>=_&&A.y<=v&&A!==s&&A!==a&&Ha(o,h,l,m,u,d,A.x,A.y)&&On(A.prev,A,A.next)>=0||(A=A.prevZ,E.x>=f&&E.x<=S&&E.y>=_&&E.y<=v&&E!==s&&E!==a&&Ha(o,h,l,m,u,d,E.x,E.y)&&On(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=S&&A.y>=_&&A.y<=v&&A!==s&&A!==a&&Ha(o,h,l,m,u,d,A.x,A.y)&&On(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;E&&E.z<=D;){if(E.x>=f&&E.x<=S&&E.y>=_&&E.y<=v&&E!==s&&E!==a&&Ha(o,h,l,m,u,d,E.x,E.y)&&On(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function nv(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Ju(s,r)&&s0(s,n,n.next,r)&&sl(s,r)&&sl(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),rl(n),rl(n.next),n=i=r),n=n.next}while(n!==i);return Jr(n)}function iv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fv(a,o)){let l=r0(a,o);a=Jr(a,a.next),l=Jr(l,l.next),il(a,e,t,n,s,r,0),il(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function sv(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=i0(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(hv(u));for(s.sort(rv),r=0;r<s.length;r++)t=av(s[r],t);return t}function rv(i,e){return i.x-e.x}function av(i,e){let t=ov(i,e);if(!t)return e;let n=r0(t,i);return Jr(n,n.next),Jr(t,t.next)}function ov(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0,m;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ha(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(m=Math.abs(a-t.y)/(r-t.x),sl(t,i)&&(m<h||m===h&&(t.x>s.x||t.x===s.x&&lv(s,t)))&&(s=t,h=m)),t=t.next;while(t!==o);return s}function lv(i,e){return On(i.prev,i,e.prev)<0&&On(e.next,i,i.next)<0}function cv(i,e,t,n){let s=i;do s.z===0&&(s.z=qf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,uv(s)}function uv(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function qf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function hv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ha(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function fv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!dv(i,e)&&(sl(i,e)&&sl(e,i)&&pv(i,e)&&(On(i.prev,i,e.prev)||On(i,e.prev,e))||Ju(i,e)&&On(i.prev,i,i.next)>0&&On(e.prev,e,e.next)>0)}function On(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ju(i,e){return i.x===e.x&&i.y===e.y}function s0(i,e,t,n){let s=yc(On(i,e,t)),r=yc(On(i,e,n)),a=yc(On(t,n,i)),o=yc(On(t,n,e));return!!(s!==r&&a!==o||s===0&&_c(i,t,e)||r===0&&_c(i,n,e)||a===0&&_c(t,i,n)||o===0&&_c(t,e,n))}function _c(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function yc(i){return i>0?1:i<0?-1:0}function dv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&s0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function sl(i,e){return On(i.prev,i,i.next)<0?On(i,e,i.next)>=0&&On(i,i.prev,e)>=0:On(i,e,i.prev)<0||On(i,i.next,e)<0}function pv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function r0(i,e){let t=new Xf(i.i,i.x,i.y),n=new Xf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fm(i,e,t,n){let s=new Xf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function rl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xf(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ga=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];dm(e),pm(n,e);let a=e.length;t.forEach(dm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,pm(n,t[l]);let o=jg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function dm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function pm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var al=class i extends wn{constructor(e=new $a([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new Cn(s,3)),this.setAttribute("uv",new Cn(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,D=t.UVGenerator!==void 0?t.UVGenerator:gv,A,E=!1,V,B,k,Y;g&&(A=g.getSpacedPoints(h),E=!0,d=!1,V=g.computeFrenetFrames(h,!1),B=new G,k=new G,Y=new G),d||(v=0,f=0,_=0,S=0);let R=o.extractPoints(u),w=R.shape,P=R.holes;if(!Ga.isClockWise(w)){w=w.reverse();for(let ye=0,Ee=P.length;ye<Ee;ye++){let I=P[ye];Ga.isClockWise(I)&&(P[ye]=I.reverse())}}let re=Ga.triangulateShape(w,P),oe=w;for(let ye=0,Ee=P.length;ye<Ee;ye++){let I=P[ye];w=w.concat(I)}function xe(ye,Ee,I){return Ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),ye.clone().addScaledVector(Ee,I)}let Z=w.length,Re=re.length;function ne(ye,Ee,I){let mt,Se,ze,De=ye.x-Ee.x,Tt=ye.y-Ee.y,Ke=I.x-ye.x,T=I.y-ye.y,M=De*De+Tt*Tt,K=De*T-Tt*Ke;if(Math.abs(K)>Number.EPSILON){let he=Math.sqrt(M),Me=Math.sqrt(Ke*Ke+T*T),fe=Ee.x-Tt/he,ut=Ee.y+De/he,Ne=I.x-T/Me,nt=I.y+Ke/Me,Kt=((Ne-fe)*T-(nt-ut)*Ke)/(De*T-Tt*Ke);mt=fe+De*Kt-ye.x,Se=ut+Tt*Kt-ye.y;let be=mt*mt+Se*Se;if(be<=2)return new Le(mt,Se);ze=Math.sqrt(be/2)}else{let he=!1;De>Number.EPSILON?Ke>Number.EPSILON&&(he=!0):De<-Number.EPSILON?Ke<-Number.EPSILON&&(he=!0):Math.sign(Tt)===Math.sign(T)&&(he=!0),he?(mt=-Tt,Se=De,ze=Math.sqrt(M)):(mt=De,Se=Tt,ze=Math.sqrt(M/2))}return new Le(mt/ze,Se/ze)}let Be=[];for(let ye=0,Ee=oe.length,I=Ee-1,mt=ye+1;ye<Ee;ye++,I++,mt++)I===Ee&&(I=0),mt===Ee&&(mt=0),Be[ye]=ne(oe[ye],oe[I],oe[mt]);let Oe=[],at,zt=Be.concat();for(let ye=0,Ee=P.length;ye<Ee;ye++){let I=P[ye];at=[];for(let mt=0,Se=I.length,ze=Se-1,De=mt+1;mt<Se;mt++,ze++,De++)ze===Se&&(ze=0),De===Se&&(De=0),at[mt]=ne(I[mt],I[ze],I[De]);Oe.push(at),zt=zt.concat(at)}for(let ye=0;ye<v;ye++){let Ee=ye/v,I=f*Math.cos(Ee*Math.PI/2),mt=_*Math.sin(Ee*Math.PI/2)+S;for(let Se=0,ze=oe.length;Se<ze;Se++){let De=xe(oe[Se],Be[Se],mt);we(De.x,De.y,-I)}for(let Se=0,ze=P.length;Se<ze;Se++){let De=P[Se];at=Oe[Se];for(let Tt=0,Ke=De.length;Tt<Ke;Tt++){let T=xe(De[Tt],at[Tt],mt);we(T.x,T.y,-I)}}}let ln=_+S;for(let ye=0;ye<Z;ye++){let Ee=d?xe(w[ye],zt[ye],ln):w[ye];E?(k.copy(V.normals[0]).multiplyScalar(Ee.x),B.copy(V.binormals[0]).multiplyScalar(Ee.y),Y.copy(A[0]).add(k).add(B),we(Y.x,Y.y,Y.z)):we(Ee.x,Ee.y,0)}for(let ye=1;ye<=h;ye++)for(let Ee=0;Ee<Z;Ee++){let I=d?xe(w[Ee],zt[Ee],ln):w[Ee];E?(k.copy(V.normals[ye]).multiplyScalar(I.x),B.copy(V.binormals[ye]).multiplyScalar(I.y),Y.copy(A[ye]).add(k).add(B),we(Y.x,Y.y,Y.z)):we(I.x,I.y,m/h*ye)}for(let ye=v-1;ye>=0;ye--){let Ee=ye/v,I=f*Math.cos(Ee*Math.PI/2),mt=_*Math.sin(Ee*Math.PI/2)+S;for(let Se=0,ze=oe.length;Se<ze;Se++){let De=xe(oe[Se],Be[Se],mt);we(De.x,De.y,m+I)}for(let Se=0,ze=P.length;Se<ze;Se++){let De=P[Se];at=Oe[Se];for(let Tt=0,Ke=De.length;Tt<Ke;Tt++){let T=xe(De[Tt],at[Tt],mt);E?we(T.x,T.y+A[h-1].y,A[h-1].x+I):we(T.x,T.y,m+I)}}}me(),Ue();function me(){let ye=s.length/3;if(d){let Ee=0,I=Z*Ee;for(let mt=0;mt<Re;mt++){let Se=re[mt];st(Se[2]+I,Se[1]+I,Se[0]+I)}Ee=h+v*2,I=Z*Ee;for(let mt=0;mt<Re;mt++){let Se=re[mt];st(Se[0]+I,Se[1]+I,Se[2]+I)}}else{for(let Ee=0;Ee<Re;Ee++){let I=re[Ee];st(I[2],I[1],I[0])}for(let Ee=0;Ee<Re;Ee++){let I=re[Ee];st(I[0]+Z*h,I[1]+Z*h,I[2]+Z*h)}}n.addGroup(ye,s.length/3-ye,0)}function Ue(){let ye=s.length/3,Ee=0;ft(oe,Ee),Ee+=oe.length;for(let I=0,mt=P.length;I<mt;I++){let Se=P[I];ft(Se,Ee),Ee+=Se.length}n.addGroup(ye,s.length/3-ye,1)}function ft(ye,Ee){let I=ye.length;for(;--I>=0;){let mt=I,Se=I-1;Se<0&&(Se=ye.length-1);for(let ze=0,De=h+v*2;ze<De;ze++){let Tt=Z*ze,Ke=Z*(ze+1),T=Ee+mt+Tt,M=Ee+Se+Tt,K=Ee+Se+Ke,he=Ee+mt+Ke;pt(T,M,K,he)}}}function we(ye,Ee,I){l.push(ye),l.push(Ee),l.push(I)}function st(ye,Ee,I){Et(ye),Et(Ee),Et(I);let mt=s.length/3,Se=D.generateTopUV(n,s,mt-3,mt-2,mt-1);Pt(Se[0]),Pt(Se[1]),Pt(Se[2])}function pt(ye,Ee,I,mt){Et(ye),Et(Ee),Et(mt),Et(Ee),Et(I),Et(mt);let Se=s.length/3,ze=D.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);Pt(ze[0]),Pt(ze[1]),Pt(ze[3]),Pt(ze[1]),Pt(ze[2]),Pt(ze[3])}function Et(ye){s.push(l[ye*3+0]),s.push(l[ye*3+1]),s.push(l[ye*3+2])}function Pt(ye){r.push(ye.x),r.push(ye.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wf[s.type]().fromJSON(s)),new i(n,e.options)}},gv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new Le(r,a),new Le(o,l),new Le(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],m=e[n*3+2],d=e[s*3],f=e[s*3+1],_=e[s*3+2],S=e[r*3],v=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new Le(a,1-l),new Le(u,1-m),new Le(d,1-_),new Le(S,1-g)]:[new Le(o,1-l),new Le(h,1-m),new Le(f,1-_),new Le(v,1-g)]}};function vv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fi=class i extends wn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,m=e/o,d=t/l,f=[],_=[],S=[],v=[];for(let g=0;g<h;g++){let D=g*d-a;for(let A=0;A<u;A++){let E=A*m-r;_.push(E,-D,0),S.push(0,0,1),v.push(A/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let D=0;D<o;D++){let A=D+u*g,E=D+u*(g+1),V=D+1+u*(g+1),B=D+1+u*g;f.push(A,E,B),f.push(E,V,B)}this.setIndex(f),this.setAttribute("position",new Cn(_,3)),this.setAttribute("normal",new Cn(S,3)),this.setAttribute("uv",new Cn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ol=class i extends wn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],m=new G,d=new G,f=[],_=[],S=[],v=[];for(let g=0;g<=n;g++){let D=[],A=g/n,E=0;g===0&&a===0?E=.5/t:g===n&&l===Math.PI&&(E=-.5/t);for(let V=0;V<=t;V++){let B=V/t;m.x=-e*Math.cos(s+B*r)*Math.sin(a+A*o),m.y=e*Math.cos(a+A*o),m.z=e*Math.sin(s+B*r)*Math.sin(a+A*o),_.push(m.x,m.y,m.z),d.copy(m).normalize(),S.push(d.x,d.y,d.z),v.push(B+E,1-A),D.push(u++)}h.push(D)}for(let g=0;g<n;g++)for(let D=0;D<t;D++){let A=h[g][D+1],E=h[g][D],V=h[g+1][D],B=h[g+1][D+1];(g!==0||a>0)&&f.push(A,E,B),(g!==n-1||l<Math.PI)&&f.push(E,V,B)}this.setIndex(f),this.setAttribute("position",new Cn(_,3)),this.setAttribute("normal",new Cn(S,3)),this.setAttribute("uv",new Cn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ll=class extends Wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Wc=class extends Zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qc=class extends Zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xc=class extends Qr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Of,endingEnd:Of}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zf:r=e,o=2*t-n;break;case kf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zf:a=e,l=2*n-t;break;case kf:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),S=_*_,v=S*_,g=-d*v+2*d*S-d*_,D=(1+d)*v+(-1.5-2*d)*S+(-.5+d)*_+1,A=(-1-f)*v+(1.5+f)*S+.5*_,E=f*v-f*S;for(let V=0;V!==o;++V)r[V]=g*a[h+V]+D*a[u+V]+A*a[l+V]+E*a[m+V];return r}},Zc=class extends Qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),m=1-h;for(let d=0;d!==o;++d)r[d]=a[u+d]*m+a[l+d]*h;return r}},Yc=class extends Qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ts=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mc(t,this.TimeBufferType),this.values=Mc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mc(e.times,Array),values:Mc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zo:t=this.InterpolantFactoryMethodDiscrete;break;case Tc:t=this.InterpolantFactoryMethodLinear;break;case bc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&xv(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let m=o*n,d=m-n,f=m+n;for(let _=0;_!==n;++_){let S=t[m+_];if(S!==t[d+_]||S!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[m+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ts.prototype.TimeBufferType=Float32Array;ts.prototype.ValueBufferType=Float32Array;ts.prototype.DefaultInterpolation=Tc;var Sr=class extends ts{constructor(e,t,n){super(e,t,n)}};Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=zo;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends ts{};Kc.prototype.ValueTypeName="color";var $c=class extends ts{};$c.prototype.ValueTypeName="number";var Jc=class extends Qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)$n.slerpFlat(r,0,a,u-o,a,u,l);return r}},cl=class extends ts{InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}};cl.prototype.ValueTypeName="quaternion";cl.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends ts{constructor(e,t,n){super(e,t,n)}};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=zo;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends ts{};Qc.prototype.ValueTypeName="vector";var Zf={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},jc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return u.push(h,m),this},this.removeHandler=function(h){let m=u.indexOf(h);return m!==-1&&u.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=u.length;m<d;m+=2){let f=u[m],_=u[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null}}},a0=new jc,Ja=class{constructor(e){this.manager=e!==void 0?e:a0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var eu=class extends Ja{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zf.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=qa("img");function l(){h(),Zf.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(m){h(),s&&s(m),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var ul=class extends Ja{constructor(e){super(e)}load(e,t,n,s){let r=new Si,a=new eu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Qa=class extends Xo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var tu=class extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},jr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=mm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=mm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function mm(){return performance.now()}var vd="\\[\\]\\.:\\/",_v=new RegExp("["+vd+"]","g"),xd="[^"+vd+"]",yv="[^"+vd.replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",xd),bv=/(WCOD+)?/.source.replace("WCOD",yv),Sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),Ev=new RegExp("^"+Mv+bv+Sv+wv+"$"),Tv=["material","materials","bones","map"],Yf=class{constructor(e,t,n){let s=n||Rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_v,"")}static parseTrackName(e){let t=Ev.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rn.Composite=Yf;Rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rn.prototype.GetterByBindingType=[Rn.prototype._getValue_direct,Rn.prototype._getValue_array,Rn.prototype._getValue_arrayElement,Rn.prototype._getValue_toArray];Rn.prototype.SetterByBindingTypeAndVersioning=[[Rn.prototype._setValue_direct,Rn.prototype._setValue_direct_setNeedsUpdate,Rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rn.prototype._setValue_array,Rn.prototype._setValue_array_setNeedsUpdate,Rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rn.prototype._setValue_arrayElement,Rn.prototype._setValue_arrayElement_setNeedsUpdate,Rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rn.prototype._setValue_fromArray,Rn.prototype._setValue_fromArray_setNeedsUpdate,Rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xM=new Float32Array(1);var gm=new Fn,hl=class{constructor(e,t,n=0,s=1/0){this.ray=new Kr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gm),this}intersectObject(e,t=!0,n=[]){return Kf(e,this,n,t),n.sort(vm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Kf(e[s],this,n,t);return n.sort(vm),n}};function vm(i,e){return i.distance-e.distance}function Kf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Kf(r[a],e,t,!0)}}function _d(i,e,t,n){let s=Av(n);switch(t){case rd:return i*e;case od:return i*e;case ld:return i*e*2;case cd:return i*e/s.components*s.byteLength;case bu:return i*e/s.components*s.byteLength;case ud:return i*e*2/s.components*s.byteLength;case Su:return i*e*2/s.components*s.byteLength;case ad:return i*e*3/s.components*s.byteLength;case Ni:return i*e*4/s.components*s.byteLength;case wu:return i*e*4/s.components*s.byteLength;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tu:case Ru:return Math.max(i,16)*Math.max(e,8)/4;case Eu:case Au:return Math.max(i,8)*Math.max(e,8)/2;case Cu:case Pu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Du:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Uu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ku:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xl:case Xu:case Zu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hd:case Yu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ku:case $u:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Av(i){switch(i){case As:case nd:return{byteLength:1,components:1};case eo:case id:case Pi:return{byteLength:2,components:1};case yu:case Mu:return{byteLength:2,components:4};case Ar:case _u:case ns:return{byteLength:4,components:1};case sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function P0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cv(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,m=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,h),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,u){let h=l.array,m=l.updateRanges;if(i.bindBuffer(u,o),m.length===0)i.bufferSubData(u,0,h);else{m.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<m.length;f++){let _=m[d],S=m[f];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++d,m[d]=S)}m.length=d+1;for(let f=0,_=m.length;f<_;f++){let S=m[f];i.bufferSubData(u,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var Pv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iv=`#ifdef USE_ALPHAHASH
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
#endif`,Lv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nv=`#ifdef USE_AOMAP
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
#endif`,Bv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ov=`#ifdef USE_BATCHING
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
#endif`,zv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gv=`#ifdef USE_IRIDESCENCE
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
#endif`,Wv=`#ifdef USE_BUMPMAP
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
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jv=`#define PI 3.141592653589793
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
} // validated`,ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tx=`vec3 transformedNormal = objectNormal;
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
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vx=`#ifdef USE_GRADIENTMAP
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
}`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mx=`uniform bool receiveShadow;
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
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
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
#endif`,Rx=`struct PhysicalMaterial {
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
}`,Cx=`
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zx=`#if defined( USE_POINTS_UV )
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
#endif`,kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qx=`#ifdef USE_NORMALMAP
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
#endif`,jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p_=`float getShadowMask() {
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
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,v_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,__=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`#include <common>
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
}`,N_=`#if DEPTH_PACKING == 3200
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
}`,B_=`#define DISTANCE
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
}`,O_=`#define DISTANCE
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`uniform float scale;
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
}`,V_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,W_=`uniform vec3 diffuse;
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
}`,q_=`#define LAMBERT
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
}`,X_=`#define LAMBERT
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
}`,Z_=`#define MATCAP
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
}`,Y_=`#define MATCAP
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
}`,K_=`#define NORMAL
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
}`,$_=`#define NORMAL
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
}`,J_=`#define PHONG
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
}`,Q_=`#define PHONG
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
}`,j_=`#define STANDARD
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
}`,ey=`#define STANDARD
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
}`,ty=`#define TOON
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
}`,ny=`#define TOON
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
}`,iy=`uniform float size;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,ay=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,ly=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Pv,alphahash_pars_fragment:Iv,alphamap_fragment:Lv,alphamap_pars_fragment:Dv,alphatest_fragment:Uv,alphatest_pars_fragment:Fv,aomap_fragment:Nv,aomap_pars_fragment:Bv,batching_pars_vertex:Ov,batching_vertex:zv,begin_vertex:kv,beginnormal_vertex:Hv,bsdfs:Vv,iridescence_fragment:Gv,bumpmap_pars_fragment:Wv,clipping_planes_fragment:qv,clipping_planes_pars_fragment:Xv,clipping_planes_pars_vertex:Zv,clipping_planes_vertex:Yv,color_fragment:Kv,color_pars_fragment:$v,color_pars_vertex:Jv,color_vertex:Qv,common:jv,cube_uv_reflection_fragment:ex,defaultnormal_vertex:tx,displacementmap_pars_vertex:nx,displacementmap_vertex:ix,emissivemap_fragment:sx,emissivemap_pars_fragment:rx,colorspace_fragment:ax,colorspace_pars_fragment:ox,envmap_fragment:lx,envmap_common_pars_fragment:cx,envmap_pars_fragment:ux,envmap_pars_vertex:hx,envmap_physical_pars_fragment:bx,envmap_vertex:fx,fog_vertex:dx,fog_pars_vertex:px,fog_fragment:mx,fog_pars_fragment:gx,gradientmap_pars_fragment:vx,lightmap_pars_fragment:xx,lights_lambert_fragment:_x,lights_lambert_pars_fragment:yx,lights_pars_begin:Mx,lights_toon_fragment:Sx,lights_toon_pars_fragment:wx,lights_phong_fragment:Ex,lights_phong_pars_fragment:Tx,lights_physical_fragment:Ax,lights_physical_pars_fragment:Rx,lights_fragment_begin:Cx,lights_fragment_maps:Px,lights_fragment_end:Ix,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Ux,logdepthbuf_vertex:Fx,map_fragment:Nx,map_pars_fragment:Bx,map_particle_fragment:Ox,map_particle_pars_fragment:zx,metalnessmap_fragment:kx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Vx,morphcolor_vertex:Gx,morphnormal_vertex:Wx,morphtarget_pars_vertex:qx,morphtarget_vertex:Xx,normal_fragment_begin:Zx,normal_fragment_maps:Yx,normal_pars_fragment:Kx,normal_pars_vertex:$x,normal_vertex:Jx,normalmap_pars_fragment:Qx,clearcoat_normal_fragment_begin:jx,clearcoat_normal_fragment_maps:e_,clearcoat_pars_fragment:t_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:s_,premultiplied_alpha_fragment:r_,project_vertex:a_,dithering_fragment:o_,dithering_pars_fragment:l_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:h_,shadowmap_pars_vertex:f_,shadowmap_vertex:d_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:g_,skinning_vertex:v_,skinnormal_vertex:x_,specularmap_fragment:__,specularmap_pars_fragment:y_,tonemapping_fragment:M_,tonemapping_pars_fragment:b_,transmission_fragment:S_,transmission_pars_fragment:w_,uv_pars_fragment:E_,uv_pars_vertex:T_,uv_vertex:A_,worldpos_vertex:R_,background_vert:C_,background_frag:P_,backgroundCube_vert:I_,backgroundCube_frag:L_,cube_vert:D_,cube_frag:U_,depth_vert:F_,depth_frag:N_,distanceRGBA_vert:B_,distanceRGBA_frag:O_,equirect_vert:z_,equirect_frag:k_,linedashed_vert:H_,linedashed_frag:V_,meshbasic_vert:G_,meshbasic_frag:W_,meshlambert_vert:q_,meshlambert_frag:X_,meshmatcap_vert:Z_,meshmatcap_frag:Y_,meshnormal_vert:K_,meshnormal_frag:$_,meshphong_vert:J_,meshphong_frag:Q_,meshphysical_vert:j_,meshphysical_frag:ey,meshtoon_vert:ty,meshtoon_frag:ny,points_vert:iy,points_frag:sy,shadow_vert:ry,shadow_frag:ay,sprite_vert:oy,sprite_frag:ly},Ze={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Rs={basic:{uniforms:wi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:wi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:wi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:wi([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:wi([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:wi([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:wi([Ze.points,Ze.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:wi([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:wi([Ze.common,Ze.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:wi([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:wi([Ze.sprite,Ze.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:wi([Ze.common,Ze.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:wi([Ze.lights,Ze.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Rs.physical={uniforms:wi([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Qu={r:0,b:0,g:0},ra=new es,cy=new Fn;function uy(i,e,t,n,s,r,a){let o=new Vt(0),l=r===!0?0:1,u,h,m=null,d=0,f=null;function _(A){let E=A.isScene===!0?A.background:null;return E&&E.isTexture&&(E=(A.backgroundBlurriness>0?t:e).get(E)),E}function S(A){let E=!1,V=_(A);V===null?g(o,l):V&&V.isColor&&(g(V,1),E=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,a):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,E){let V=_(E);V&&(V.isCubeTexture||V.mapping===fl)?(h===void 0&&(h=new hn(new Za(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:sa(Rs.backgroundCube.uniforms),vertexShader:Rs.backgroundCube.vertexShader,fragmentShader:Rs.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(B,k,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ra.copy(E.backgroundRotation),ra.x*=-1,ra.y*=-1,ra.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(ra.y*=-1,ra.z*=-1),h.material.uniforms.envMap.value=V,h.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cy.makeRotationFromEuler(ra)),h.material.toneMapped=an.getTransfer(V.colorSpace)!==mn,(m!==V||d!==V.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,m=V,d=V.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):V&&V.isTexture&&(u===void 0&&(u=new hn(new Fi(2,2),new Wt({name:"BackgroundMaterial",uniforms:sa(Rs.background.uniforms),vertexShader:Rs.background.vertexShader,fragmentShader:Rs.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=V,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=an.getTransfer(V.colorSpace)!==mn,V.matrixAutoUpdate===!0&&V.updateMatrix(),u.material.uniforms.uvTransform.value.copy(V.matrix),(m!==V||d!==V.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,m=V,d=V.version,f=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null))}function g(A,E){A.getRGB(Qu,md(i)),n.buffers.color.setClear(Qu.r,Qu.g,Qu.b,E,a)}function D(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),l=E,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,g(o,l)},render:S,addToRenderList:v,dispose:D}}function hy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(w,P,pe,re,oe){let xe=!1,Z=m(re,pe,P);r!==Z&&(r=Z,u(r.object)),xe=f(w,re,pe,oe),xe&&_(w,re,pe,oe),oe!==null&&e.update(oe,i.ELEMENT_ARRAY_BUFFER),(xe||a)&&(a=!1,E(w,P,pe,re),oe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function l(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function m(w,P,pe){let re=pe.wireframe===!0,oe=n[w.id];oe===void 0&&(oe={},n[w.id]=oe);let xe=oe[P.id];xe===void 0&&(xe={},oe[P.id]=xe);let Z=xe[re];return Z===void 0&&(Z=d(l()),xe[re]=Z),Z}function d(w){let P=[],pe=[],re=[];for(let oe=0;oe<t;oe++)P[oe]=0,pe[oe]=0,re[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:pe,attributeDivisors:re,object:w,attributes:{},index:null}}function f(w,P,pe,re){let oe=r.attributes,xe=P.attributes,Z=0,Re=pe.getAttributes();for(let ne in Re)if(Re[ne].location>=0){let Oe=oe[ne],at=xe[ne];if(at===void 0&&(ne==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),ne==="instanceColor"&&w.instanceColor&&(at=w.instanceColor)),Oe===void 0||Oe.attribute!==at||at&&Oe.data!==at.data)return!0;Z++}return r.attributesNum!==Z||r.index!==re}function _(w,P,pe,re){let oe={},xe=P.attributes,Z=0,Re=pe.getAttributes();for(let ne in Re)if(Re[ne].location>=0){let Oe=xe[ne];Oe===void 0&&(ne==="instanceMatrix"&&w.instanceMatrix&&(Oe=w.instanceMatrix),ne==="instanceColor"&&w.instanceColor&&(Oe=w.instanceColor));let at={};at.attribute=Oe,Oe&&Oe.data&&(at.data=Oe.data),oe[ne]=at,Z++}r.attributes=oe,r.attributesNum=Z,r.index=re}function S(){let w=r.newAttributes;for(let P=0,pe=w.length;P<pe;P++)w[P]=0}function v(w){g(w,0)}function g(w,P){let pe=r.newAttributes,re=r.enabledAttributes,oe=r.attributeDivisors;pe[w]=1,re[w]===0&&(i.enableVertexAttribArray(w),re[w]=1),oe[w]!==P&&(i.vertexAttribDivisor(w,P),oe[w]=P)}function D(){let w=r.newAttributes,P=r.enabledAttributes;for(let pe=0,re=P.length;pe<re;pe++)P[pe]!==w[pe]&&(i.disableVertexAttribArray(pe),P[pe]=0)}function A(w,P,pe,re,oe,xe,Z){Z===!0?i.vertexAttribIPointer(w,P,pe,oe,xe):i.vertexAttribPointer(w,P,pe,re,oe,xe)}function E(w,P,pe,re){S();let oe=re.attributes,xe=pe.getAttributes(),Z=P.defaultAttributeValues;for(let Re in xe){let ne=xe[Re];if(ne.location>=0){let Be=oe[Re];if(Be===void 0&&(Re==="instanceMatrix"&&w.instanceMatrix&&(Be=w.instanceMatrix),Re==="instanceColor"&&w.instanceColor&&(Be=w.instanceColor)),Be!==void 0){let Oe=Be.normalized,at=Be.itemSize,zt=e.get(Be);if(zt===void 0)continue;let ln=zt.buffer,me=zt.type,Ue=zt.bytesPerElement,ft=me===i.INT||me===i.UNSIGNED_INT||Be.gpuType===_u;if(Be.isInterleavedBufferAttribute){let we=Be.data,st=we.stride,pt=Be.offset;if(we.isInstancedInterleavedBuffer){for(let Et=0;Et<ne.locationSize;Et++)g(ne.location+Et,we.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Et=0;Et<ne.locationSize;Et++)v(ne.location+Et);i.bindBuffer(i.ARRAY_BUFFER,ln);for(let Et=0;Et<ne.locationSize;Et++)A(ne.location+Et,at/ne.locationSize,me,Oe,st*Ue,(pt+at/ne.locationSize*Et)*Ue,ft)}else{if(Be.isInstancedBufferAttribute){for(let we=0;we<ne.locationSize;we++)g(ne.location+we,Be.meshPerAttribute);w.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Be.meshPerAttribute*Be.count)}else for(let we=0;we<ne.locationSize;we++)v(ne.location+we);i.bindBuffer(i.ARRAY_BUFFER,ln);for(let we=0;we<ne.locationSize;we++)A(ne.location+we,at/ne.locationSize,me,Oe,at*Ue,at/ne.locationSize*we*Ue,ft)}}else if(Z!==void 0){let Oe=Z[Re];if(Oe!==void 0)switch(Oe.length){case 2:i.vertexAttrib2fv(ne.location,Oe);break;case 3:i.vertexAttrib3fv(ne.location,Oe);break;case 4:i.vertexAttrib4fv(ne.location,Oe);break;default:i.vertexAttrib1fv(ne.location,Oe)}}}}D()}function V(){Y();for(let w in n){let P=n[w];for(let pe in P){let re=P[pe];for(let oe in re)h(re[oe].object),delete re[oe];delete P[pe]}delete n[w]}}function B(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let pe in P){let re=P[pe];for(let oe in re)h(re[oe].object),delete re[oe];delete P[pe]}delete n[w.id]}function k(w){for(let P in n){let pe=n[P];if(pe[w.id]===void 0)continue;let re=pe[w.id];for(let oe in re)h(re[oe].object),delete re[oe];delete pe[w.id]}}function Y(){R(),a=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:Y,resetDefaultState:R,dispose:V,releaseStatesOfGeometry:B,releaseStatesOfProgram:k,initAttributes:S,enableAttribute:v,disableUnusedAttributes:D}}function fy(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,m){m!==0&&(i.drawArraysInstanced(n,u,h,m),t.update(h,n,m))}function o(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,m);let f=0;for(let _=0;_<m;_++)f+=h[_];t.update(f,n,1)}function l(u,h,m,d){if(m===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<u.length;_++)a(u[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,d,0,m);let _=0;for(let S=0;S<m;S++)_+=h[S]*d[S];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let k=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(k){return!(k!==Ni&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(k){let Y=k===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==As&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==ns&&!Y)}function l(k){if(k==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let m=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),D=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),V=_>0,B=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:m,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:D,maxVaryings:A,maxFragmentUniforms:E,vertexTextures:V,maxSamples:B}}function py(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ji,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let f=m.length!==0||d||n!==0||s;return s=d,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){t=h(m,d,0)},this.setState=function(m,d,f){let _=m.clippingPlanes,S=m.clipIntersection,v=m.clipShadows,g=i.get(m);if(!s||_===null||_.length===0||r&&!v)r?h(null):u();else{let D=r?0:n,A=D*4,E=g.clippingState||null;l.value=E,E=h(_,d,A,f);for(let V=0;V!==A;++V)E[V]=t[V];g.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=D}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,d,f,_){let S=m!==null?m.length:0,v=null;if(S!==0){if(v=l.value,_!==!0||v===null){let g=f+S*4,D=d.matrixWorldInverse;o.getNormalMatrix(D),(v===null||v.length<g)&&(v=new Float32Array(g));for(let A=0,E=f;A!==S;++A,E+=4)a.copy(m[A]).applyMatrix4(D,o),a.normal.toArray(v,E),v[E+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,v}}function my(i){let e=new WeakMap;function t(a,o){return o===gu?a.mapping=ea:o===vu&&(a.mapping=ta),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===gu||o===vu)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new Lc(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var io=4,o0=[.125,.215,.35,.446,.526,.582],la=20,yd=new Qa,l0=new Vt,Md=null,bd=0,Sd=0,wd=!1,oa=(1+Math.sqrt(5))/2,no=1/oa,c0=[new G(-oa,no,0),new G(oa,no,0),new G(-no,0,oa),new G(no,0,oa),new G(0,oa,-no),new G(0,oa,no),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],th=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Md=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Md,bd,Sd),this._renderer.xr.enabled=wd,e.scissorTest=!1,ju(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ea||e.mapping===ta?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Md=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qi,minFilter:qi,generateMipmaps:!1,type:Pi,format:Ni,colorSpace:Yr,depthBuffer:!1},s=u0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=u0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gy(r)),this._blurMaterial=vy(r,e,t)}return s}_compileMaterial(e){let t=new hn(this._lodPlanes[0],e);this._renderer.compile(t,yd)}_sceneToCubeUV(e,t,n,s){let o=new Mi(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,d=h.toneMapping;h.getClearColor(l0),h.toneMapping=Ks,h.autoClear=!1;let f=new $r({name:"PMREM.Background",side:gi,depthWrite:!1,depthTest:!1}),_=new hn(new Za,f),S=!1,v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,S=!0):(f.color.copy(l0),S=!0);for(let g=0;g<6;g++){let D=g%3;D===0?(o.up.set(0,l[g],0),o.lookAt(u[g],0,0)):D===1?(o.up.set(0,0,l[g]),o.lookAt(0,u[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,u[g]));let A=this._cubeSize;ju(s,D*A,g>2?A:0,A,A),h.setRenderTarget(s),S&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=m,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ea||e.mapping===ta;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=f0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=h0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new hn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ju(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,yd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=c0[(s-r-1)%c0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,m=new hn(this._lodPlanes[s],u),d=u.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*la-1),S=r/_,v=isFinite(r)?1+Math.floor(h*S):la;v>la&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${la}`);let g=[],D=0;for(let k=0;k<la;++k){let Y=k/S,R=Math.exp(-Y*Y/2);g.push(R),k===0?D+=R:k<v&&(D+=2*R)}for(let k=0;k<g.length;k++)g[k]=g[k]/D;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:A}=this;d.dTheta.value=_,d.mipInt.value=A-n;let E=this._sizeLods[s],V=3*E*(s>A-io?s-A+io:0),B=4*(this._cubeSize-E);ju(t,V,B,3*E,2*E),l.setRenderTarget(t),l.render(m,yd)}};function gy(i){let e=[],t=[],n=[],s=i,r=i-io+1+o0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-io?l=o0[a-i+io-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),h=-u,m=1+u,d=[h,h,m,h,m,m,h,h,m,m,h,m],f=6,_=6,S=3,v=2,g=1,D=new Float32Array(S*_*f),A=new Float32Array(v*_*f),E=new Float32Array(g*_*f);for(let B=0;B<f;B++){let k=B%3*2/3-1,Y=B>2?0:-1,R=[k,Y,0,k+2/3,Y,0,k+2/3,Y+1,0,k,Y,0,k+2/3,Y+1,0,k,Y+1,0];D.set(R,S*_*B),A.set(d,v*_*B);let w=[B,B,B,B,B,B];E.set(w,g*_*B)}let V=new wn;V.setAttribute("position",new wt(D,S)),V.setAttribute("uv",new wt(A,v)),V.setAttribute("faceIndex",new wt(E,g)),e.push(V),s>io&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function u0(i,e,t){let n=new ii(i,e,t);return n.texture.mapping=fl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ju(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function vy(i,e,t){let n=new Float32Array(la),s=new G(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:la,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ud(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function h0(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ud(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function f0(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function Ud(){return`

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
	`}function xy(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===gu||l===vu,h=l===ea||l===ta;if(u||h){let m=e.get(o),d=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new th(i)),m=u?t.fromEquirectangular(o,m):t.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),m.texture;if(m!==void 0)return m.texture;{let f=o.image;return u&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new th(i)),m=u?t.fromEquirectangular(o):t.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),o.addEventListener("dispose",r),m.texture):null}}}return o}function s(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _y(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ia("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yy(i,e,t,n){let s={},r=new WeakMap;function a(m){let d=m.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(m,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(m){let d=m.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function u(m){let d=[],f=m.index,_=m.attributes.position,S=0;if(f!==null){let D=f.array;S=f.version;for(let A=0,E=D.length;A<E;A+=3){let V=D[A+0],B=D[A+1],k=D[A+2];d.push(V,B,B,k,k,V)}}else if(_!==void 0){let D=_.array;S=_.version;for(let A=0,E=D.length/3-1;A<E;A+=3){let V=A+0,B=A+1,k=A+2;d.push(V,B,B,k,k,V)}}else return;let v=new(pd(d)?qo:Wo)(d,1);v.version=S;let g=r.get(m);g&&e.remove(g),r.set(m,v)}function h(m){let d=r.get(m);if(d){let f=m.index;f!==null&&d.version<f.version&&u(m)}else u(m);return r.get(m)}return{get:o,update:l,getWireframeAttribute:h}}function My(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function u(d,f,_){_!==0&&(i.drawElementsInstanced(n,f,r,d*a,_),t.update(f,n,_))}function h(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let v=0;for(let g=0;g<_;g++)v+=f[g];t.update(v,n,1)}function m(d,f,_,S){if(_===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<d.length;g++)u(d[g]/a,f[g],S[g]);else{v.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,S,0,_);let g=0;for(let D=0;D<_;D++)g+=f[D]*S[D];t.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function by(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sy(i,e,t){let n=new WeakMap,s=new _n;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==m){let R=function(){k.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],D=o.morphAttributes.color||[],A=0;f===!0&&(A=1),_===!0&&(A=2),S===!0&&(A=3);let E=o.attributes.position.count*A,V=1;E>e.maxTextureSize&&(V=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let B=new Float32Array(E*V*4*m),k=new Go(B,E,V,m);k.type=ns,k.needsUpdate=!0;let Y=A*4;for(let w=0;w<m;w++){let P=v[w],pe=g[w],re=D[w],oe=E*V*4*w;for(let xe=0;xe<P.count;xe++){let Z=xe*Y;f===!0&&(s.fromBufferAttribute(P,xe),B[oe+Z+0]=s.x,B[oe+Z+1]=s.y,B[oe+Z+2]=s.z,B[oe+Z+3]=0),_===!0&&(s.fromBufferAttribute(pe,xe),B[oe+Z+4]=s.x,B[oe+Z+5]=s.y,B[oe+Z+6]=s.z,B[oe+Z+7]=0),S===!0&&(s.fromBufferAttribute(re,xe),B[oe+Z+8]=s.x,B[oe+Z+9]=s.y,B[oe+Z+10]=s.z,B[oe+Z+11]=re.itemSize===4?s.w:1)}}d={count:m,texture:k,size:new Le(E,V)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<u.length;S++)f+=u[S];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function wy(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,m=e.get(l,h);if(s.get(m)!==u&&(e.update(m),s.set(m,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return m}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var I0=new Si,d0=new Jo(1,1),L0=new Go,D0=new Pc,U0=new Zo,p0=[],m0=[],g0=new Float32Array(16),v0=new Float32Array(9),x0=new Float32Array(4);function ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=p0[s];if(r===void 0&&(r=new Float32Array(s),p0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ri(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ai(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ih(i,e){let t=m0[e];t===void 0&&(t=new Int32Array(e),m0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;i.uniform2fv(this.addr,e),ai(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ri(t,e))return;i.uniform3fv(this.addr,e),ai(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;i.uniform4fv(this.addr,e),ai(t,e)}}function Cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ri(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ai(t,e)}else{if(ri(t,n))return;x0.set(n),i.uniformMatrix2fv(this.addr,!1,x0),ai(t,n)}}function Py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ri(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ai(t,e)}else{if(ri(t,n))return;v0.set(n),i.uniformMatrix3fv(this.addr,!1,v0),ai(t,n)}}function Iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ri(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ai(t,e)}else{if(ri(t,n))return;g0.set(n),i.uniformMatrix4fv(this.addr,!1,g0),ai(t,n)}}function Ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;i.uniform2iv(this.addr,e),ai(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ri(t,e))return;i.uniform3iv(this.addr,e),ai(t,e)}}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;i.uniform4iv(this.addr,e),ai(t,e)}}function Ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;i.uniform2uiv(this.addr,e),ai(t,e)}}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ri(t,e))return;i.uniform3uiv(this.addr,e),ai(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;i.uniform4uiv(this.addr,e),ai(t,e)}}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(d0.compareFunction=fd,r=d0):r=I0,t.setTexture2D(e||r,s)}function Hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||D0,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||U0,s)}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||L0,s)}function Wy(i){switch(i){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Uy;case 35669:case 35673:return Fy;case 5125:return Ny;case 36294:return By;case 36295:return Oy;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function qy(i,e){i.uniform1fv(this.addr,e)}function Xy(i,e){let t=ro(e,this.size,2);i.uniform2fv(this.addr,t)}function Zy(i,e){let t=ro(e,this.size,3);i.uniform3fv(this.addr,t)}function Yy(i,e){let t=ro(e,this.size,4);i.uniform4fv(this.addr,t)}function Ky(i,e){let t=ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $y(i,e){let t=ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jy(i,e){let t=ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qy(i,e){i.uniform1iv(this.addr,e)}function jy(i,e){i.uniform2iv(this.addr,e)}function e1(i,e){i.uniform3iv(this.addr,e)}function t1(i,e){i.uniform4iv(this.addr,e)}function n1(i,e){i.uniform1uiv(this.addr,e)}function i1(i,e){i.uniform2uiv(this.addr,e)}function s1(i,e){i.uniform3uiv(this.addr,e)}function r1(i,e){i.uniform4uiv(this.addr,e)}function a1(i,e,t){let n=this.cache,s=e.length,r=ih(t,s);ri(n,r)||(i.uniform1iv(this.addr,r),ai(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||I0,r[a])}function o1(i,e,t){let n=this.cache,s=e.length,r=ih(t,s);ri(n,r)||(i.uniform1iv(this.addr,r),ai(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||D0,r[a])}function l1(i,e,t){let n=this.cache,s=e.length,r=ih(t,s);ri(n,r)||(i.uniform1iv(this.addr,r),ai(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||U0,r[a])}function c1(i,e,t){let n=this.cache,s=e.length,r=ih(t,s);ri(n,r)||(i.uniform1iv(this.addr,r),ai(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||L0,r[a])}function u1(i){switch(i){case 5126:return qy;case 35664:return Xy;case 35665:return Zy;case 35666:return Yy;case 35674:return Ky;case 35675:return $y;case 35676:return Jy;case 5124:case 35670:return Qy;case 35667:case 35671:return jy;case 35668:case 35672:return e1;case 35669:case 35673:return t1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return c1}}var Td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wy(t.type)}},Ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u1(t.type)}},Rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function _0(i,e){i.seq.push(e),i.map[e.id]=e}function h1(i,e,t){let n=i.name,s=n.length;for(Ed.lastIndex=0;;){let r=Ed.exec(n),a=Ed.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){_0(t,u===void 0?new Td(o,i,e):new Ad(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Rd(o),_0(t,m)),t=m}}}var so=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);h1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function y0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var f1=37297,d1=0;function p1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var M0=new qt;function m1(i){an._getMatrix(M0,an.workingColorSpace,i);let e=`mat3( ${M0.elements.map(t=>t.toFixed(4))} )`;switch(an.getTransfer(i)){case ko:return[e,"LinearTransferOETF"];case mn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function b0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+p1(i.getShaderSource(e),a)}else return s}function g1(i,e){let t=m1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function v1(i,e){let t;switch(e){case hu:t="Linear";break;case fu:t="Reinhard";break;case du:t="Cineon";break;case pu:t="ACESFilmic";break;case mu:t="AgX";break;case ja:t="Neutral";break;case zm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eh=new G;function x1(){an.getLuminanceCoefficients(eh);let i=eh.x.toFixed(4),e=eh.y.toFixed(4),t=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function y1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _l(i){return i!==""}function S0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function w0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(i){return i.replace(b1,w1)}var S1=new Map;function w1(i,e){let t=Jt[e];if(t===void 0){let n=S1.get(e);if(n!==void 0)t=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cd(t)}var E1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E0(i){return i.replace(E1,T1)}function T1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function T0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function A1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ym?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ts&&(e="SHADOWMAP_TYPE_VSM"),e}function R1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ea:case ta:e="ENVMAP_TYPE_CUBE";break;case fl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function C1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ta&&(e="ENVMAP_MODE_REFRACTION"),e}function P1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ed:e="ENVMAP_BLENDING_MULTIPLY";break;case Bm:e="ENVMAP_BLENDING_MIX";break;case Om:e="ENVMAP_BLENDING_ADD";break}return e}function I1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function L1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=A1(t),u=R1(t),h=C1(t),m=P1(t),d=I1(t),f=_1(t),_=y1(r),S=s.createProgram(),v,g,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_l).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_l).join(`
`),g.length>0&&(g+=`
`)):(v=[T0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),g=[T0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ks?"#define TONE_MAPPING":"",t.toneMapping!==Ks?Jt.tonemapping_pars_fragment:"",t.toneMapping!==Ks?v1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,g1("linearToOutputTexel",t.outputColorSpace),x1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_l).join(`
`)),a=Cd(a),a=S0(a,t),a=w0(a,t),o=Cd(o),o=S0(o,t),o=w0(o,t),a=E0(a),o=E0(o),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=D+v+a,E=D+g+o,V=y0(s,s.VERTEX_SHADER,A),B=y0(s,s.FRAGMENT_SHADER,E);s.attachShader(S,V),s.attachShader(S,B),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function k(P){if(i.debug.checkShaderErrors){let pe=s.getProgramInfoLog(S).trim(),re=s.getShaderInfoLog(V).trim(),oe=s.getShaderInfoLog(B).trim(),xe=!0,Z=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(xe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,V,B);else{let Re=b0(s,V,"vertex"),ne=b0(s,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+pe+`
`+Re+`
`+ne)}else pe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",pe):(re===""||oe==="")&&(Z=!1);Z&&(P.diagnostics={runnable:xe,programLog:pe,vertexShader:{log:re,prefix:v},fragmentShader:{log:oe,prefix:g}})}s.deleteShader(V),s.deleteShader(B),Y=new so(s,S),R=M1(s,S)}let Y;this.getUniforms=function(){return Y===void 0&&k(this),Y};let R;this.getAttributes=function(){return R===void 0&&k(this),R};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,f1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d1++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=V,this.fragmentShader=B,this}var D1=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Id(e),t.set(e,n)),n}},Id=class{constructor(e){this.id=D1++,this.code=e,this.usedTimes=0}};function U1(i,e,t,n,s,r,a){let o=new Xa,l=new Pd,u=new Set,h=[],m=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(R){return u.add(R),R===0?"uv":`uv${R}`}function v(R,w,P,pe,re){let oe=pe.fog,xe=re.geometry,Z=R.isMeshStandardMaterial?pe.environment:null,Re=(R.isMeshStandardMaterial?t:e).get(R.envMap||Z),ne=Re&&Re.mapping===fl?Re.image.height:null,Be=_[R.type];R.precision!==null&&(f=s.getMaxPrecision(R.precision),f!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",f,"instead."));let Oe=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,at=Oe!==void 0?Oe.length:0,zt=0;xe.morphAttributes.position!==void 0&&(zt=1),xe.morphAttributes.normal!==void 0&&(zt=2),xe.morphAttributes.color!==void 0&&(zt=3);let ln,me,Ue,ft;if(Be){let cn=Rs[Be];ln=cn.vertexShader,me=cn.fragmentShader}else ln=R.vertexShader,me=R.fragmentShader,l.update(R),Ue=l.getVertexShaderID(R),ft=l.getFragmentShaderID(R);let we=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),pt=re.isInstancedMesh===!0,Et=re.isBatchedMesh===!0,Pt=!!R.map,ye=!!R.matcap,Ee=!!Re,I=!!R.aoMap,mt=!!R.lightMap,Se=!!R.bumpMap,ze=!!R.normalMap,De=!!R.displacementMap,Tt=!!R.emissiveMap,Ke=!!R.metalnessMap,T=!!R.roughnessMap,M=R.anisotropy>0,K=R.clearcoat>0,he=R.dispersion>0,Me=R.iridescence>0,fe=R.sheen>0,ut=R.transmission>0,Ne=M&&!!R.anisotropyMap,nt=K&&!!R.clearcoatMap,Kt=K&&!!R.clearcoatNormalMap,be=K&&!!R.clearcoatRoughnessMap,Ve=Me&&!!R.iridescenceMap,ke=Me&&!!R.iridescenceThicknessMap,Mt=fe&&!!R.sheenColorMap,Qe=fe&&!!R.sheenRoughnessMap,en=!!R.specularMap,Gt=!!R.specularColorMap,yn=!!R.specularIntensityMap,z=ut&&!!R.transmissionMap,Ge=ut&&!!R.thicknessMap,le=!!R.gradientMap,ve=!!R.alphaMap,We=R.alphaTest>0,qe=!!R.alphaHash,Bt=!!R.extensions,Mn=Ks;R.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Mn=i.toneMapping);let Yn={shaderID:Be,shaderType:R.type,shaderName:R.name,vertexShader:ln,fragmentShader:me,defines:R.defines,customVertexShaderID:Ue,customFragmentShaderID:ft,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:f,batching:Et,batchingColor:Et&&re._colorsTexture!==null,instancing:pt,instancingColor:pt&&re.instanceColor!==null,instancingMorph:pt&&re.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Yr,alphaToCoverage:!!R.alphaToCoverage,map:Pt,matcap:ye,envMap:Ee,envMapMode:Ee&&Re.mapping,envMapCubeUVHeight:ne,aoMap:I,lightMap:mt,bumpMap:Se,normalMap:ze,displacementMap:d&&De,emissiveMap:Tt,normalMapObjectSpace:ze&&R.normalMapType===Wm,normalMapTangentSpace:ze&&R.normalMapType===Gm,metalnessMap:Ke,roughnessMap:T,anisotropy:M,anisotropyMap:Ne,clearcoat:K,clearcoatMap:nt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:be,dispersion:he,iridescence:Me,iridescenceMap:Ve,iridescenceThicknessMap:ke,sheen:fe,sheenColorMap:Mt,sheenRoughnessMap:Qe,specularMap:en,specularColorMap:Gt,specularIntensityMap:yn,transmission:ut,transmissionMap:z,thicknessMap:Ge,gradientMap:le,opaque:R.transparent===!1&&R.blending===qr&&R.alphaToCoverage===!1,alphaMap:ve,alphaTest:We,alphaHash:qe,combine:R.combine,mapUv:Pt&&S(R.map.channel),aoMapUv:I&&S(R.aoMap.channel),lightMapUv:mt&&S(R.lightMap.channel),bumpMapUv:Se&&S(R.bumpMap.channel),normalMapUv:ze&&S(R.normalMap.channel),displacementMapUv:De&&S(R.displacementMap.channel),emissiveMapUv:Tt&&S(R.emissiveMap.channel),metalnessMapUv:Ke&&S(R.metalnessMap.channel),roughnessMapUv:T&&S(R.roughnessMap.channel),anisotropyMapUv:Ne&&S(R.anisotropyMap.channel),clearcoatMapUv:nt&&S(R.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&S(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&S(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&S(R.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&S(R.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&S(R.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&S(R.sheenRoughnessMap.channel),specularMapUv:en&&S(R.specularMap.channel),specularColorMapUv:Gt&&S(R.specularColorMap.channel),specularIntensityMapUv:yn&&S(R.specularIntensityMap.channel),transmissionMapUv:z&&S(R.transmissionMap.channel),thicknessMapUv:Ge&&S(R.thicknessMap.channel),alphaMapUv:ve&&S(R.alphaMap.channel),vertexTangents:!!xe.attributes.tangent&&(ze||M),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!xe.attributes.uv&&(Pt||ve),fog:!!oe,useFog:R.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:st,skinning:re.isSkinnedMesh===!0,morphTargets:xe.morphAttributes.position!==void 0,morphNormals:xe.morphAttributes.normal!==void 0,morphColors:xe.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:zt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mn,decodeVideoTexture:Pt&&R.map.isVideoTexture===!0&&an.getTransfer(R.map.colorSpace)===mn,decodeVideoTextureEmissive:Tt&&R.emissiveMap.isVideoTexture===!0&&an.getTransfer(R.emissiveMap.colorSpace)===mn,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===si,flipSided:R.side===gi,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Bt&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&R.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Yn.vertexUv1s=u.has(1),Yn.vertexUv2s=u.has(2),Yn.vertexUv3s=u.has(3),u.clear(),Yn}function g(R){let w=[];if(R.shaderID?w.push(R.shaderID):(w.push(R.customVertexShaderID),w.push(R.customFragmentShaderID)),R.defines!==void 0)for(let P in R.defines)w.push(P),w.push(R.defines[P]);return R.isRawShaderMaterial===!1&&(D(w,R),A(w,R),w.push(i.outputColorSpace)),w.push(R.customProgramCacheKey),w.join()}function D(R,w){R.push(w.precision),R.push(w.outputColorSpace),R.push(w.envMapMode),R.push(w.envMapCubeUVHeight),R.push(w.mapUv),R.push(w.alphaMapUv),R.push(w.lightMapUv),R.push(w.aoMapUv),R.push(w.bumpMapUv),R.push(w.normalMapUv),R.push(w.displacementMapUv),R.push(w.emissiveMapUv),R.push(w.metalnessMapUv),R.push(w.roughnessMapUv),R.push(w.anisotropyMapUv),R.push(w.clearcoatMapUv),R.push(w.clearcoatNormalMapUv),R.push(w.clearcoatRoughnessMapUv),R.push(w.iridescenceMapUv),R.push(w.iridescenceThicknessMapUv),R.push(w.sheenColorMapUv),R.push(w.sheenRoughnessMapUv),R.push(w.specularMapUv),R.push(w.specularColorMapUv),R.push(w.specularIntensityMapUv),R.push(w.transmissionMapUv),R.push(w.thicknessMapUv),R.push(w.combine),R.push(w.fogExp2),R.push(w.sizeAttenuation),R.push(w.morphTargetsCount),R.push(w.morphAttributeCount),R.push(w.numDirLights),R.push(w.numPointLights),R.push(w.numSpotLights),R.push(w.numSpotLightMaps),R.push(w.numHemiLights),R.push(w.numRectAreaLights),R.push(w.numDirLightShadows),R.push(w.numPointLightShadows),R.push(w.numSpotLightShadows),R.push(w.numSpotLightShadowsWithMaps),R.push(w.numLightProbes),R.push(w.shadowMapType),R.push(w.toneMapping),R.push(w.numClippingPlanes),R.push(w.numClipIntersection),R.push(w.depthPacking)}function A(R,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),R.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),R.push(o.mask)}function E(R){let w=_[R.type],P;if(w){let pe=Rs[w];P=Js.clone(pe.uniforms)}else P=R.uniforms;return P}function V(R,w){let P;for(let pe=0,re=h.length;pe<re;pe++){let oe=h[pe];if(oe.cacheKey===w){P=oe,++P.usedTimes;break}}return P===void 0&&(P=new L1(i,w,R,r),h.push(P)),P}function B(R){if(--R.usedTimes===0){let w=h.indexOf(R);h[w]=h[h.length-1],h.pop(),R.destroy()}}function k(R){l.remove(R)}function Y(){l.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:E,acquireProgram:V,releaseProgram:B,releaseShaderCache:k,programs:h,dispose:Y}}function F1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function N1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function A0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function R0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m,d,f,_,S,v){let g=i[e];return g===void 0?(g={id:m.id,object:m,geometry:d,material:f,groupOrder:_,renderOrder:m.renderOrder,z:S,group:v},i[e]=g):(g.id=m.id,g.object=m,g.geometry=d,g.material=f,g.groupOrder=_,g.renderOrder=m.renderOrder,g.z=S,g.group=v),e++,g}function o(m,d,f,_,S,v){let g=a(m,d,f,_,S,v);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function l(m,d,f,_,S,v){let g=a(m,d,f,_,S,v);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function u(m,d){t.length>1&&t.sort(m||N1),n.length>1&&n.sort(d||A0),s.length>1&&s.sort(d||A0)}function h(){for(let m=e,d=i.length;m<d;m++){let f=i[m];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function B1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new R0,i.set(n,[a])):s>=r.length?(a=new R0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function O1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Vt};break;case"SpotLight":t={position:new G,direction:new G,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":t={color:new Vt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k1=0;function H1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V1(i){let e=new O1,t=z1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new G);let s=new G,r=new Fn,a=new Fn;function o(u){let h=0,m=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,_=0,S=0,v=0,g=0,D=0,A=0,E=0,V=0,B=0,k=0;u.sort(H1);for(let R=0,w=u.length;R<w;R++){let P=u[R],pe=P.color,re=P.intensity,oe=P.distance,xe=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=pe.r*re,m+=pe.g*re,d+=pe.b*re;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(P.sh.coefficients[Z],re);k++}else if(P.isDirectionalLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Re=P.shadow,ne=t.get(P);ne.shadowIntensity=Re.intensity,ne.shadowBias=Re.bias,ne.shadowNormalBias=Re.normalBias,ne.shadowRadius=Re.radius,ne.shadowMapSize=Re.mapSize,n.directionalShadow[f]=ne,n.directionalShadowMap[f]=xe,n.directionalShadowMatrix[f]=P.shadow.matrix,D++}n.directional[f]=Z,f++}else if(P.isSpotLight){let Z=e.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(pe).multiplyScalar(re),Z.distance=oe,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,n.spot[S]=Z;let Re=P.shadow;if(P.map&&(n.spotLightMap[V]=P.map,V++,Re.updateMatrices(P),P.castShadow&&B++),n.spotLightMatrix[S]=Re.matrix,P.castShadow){let ne=t.get(P);ne.shadowIntensity=Re.intensity,ne.shadowBias=Re.bias,ne.shadowNormalBias=Re.normalBias,ne.shadowRadius=Re.radius,ne.shadowMapSize=Re.mapSize,n.spotShadow[S]=ne,n.spotShadowMap[S]=xe,E++}S++}else if(P.isRectAreaLight){let Z=e.get(P);Z.color.copy(pe).multiplyScalar(re),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),n.rectArea[v]=Z,v++}else if(P.isPointLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let Re=P.shadow,ne=t.get(P);ne.shadowIntensity=Re.intensity,ne.shadowBias=Re.bias,ne.shadowNormalBias=Re.normalBias,ne.shadowRadius=Re.radius,ne.shadowMapSize=Re.mapSize,ne.shadowCameraNear=Re.camera.near,ne.shadowCameraFar=Re.camera.far,n.pointShadow[_]=ne,n.pointShadowMap[_]=xe,n.pointShadowMatrix[_]=P.shadow.matrix,A++}n.point[_]=Z,_++}else if(P.isHemisphereLight){let Z=e.get(P);Z.skyColor.copy(P.color).multiplyScalar(re),Z.groundColor.copy(P.groundColor).multiplyScalar(re),n.hemi[g]=Z,g++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=d;let Y=n.hash;(Y.directionalLength!==f||Y.pointLength!==_||Y.spotLength!==S||Y.rectAreaLength!==v||Y.hemiLength!==g||Y.numDirectionalShadows!==D||Y.numPointShadows!==A||Y.numSpotShadows!==E||Y.numSpotMaps!==V||Y.numLightProbes!==k)&&(n.directional.length=f,n.spot.length=S,n.rectArea.length=v,n.point.length=_,n.hemi.length=g,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=D,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=E+V-B,n.spotLightMap.length=V,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=k,Y.directionalLength=f,Y.pointLength=_,Y.spotLength=S,Y.rectAreaLength=v,Y.hemiLength=g,Y.numDirectionalShadows=D,Y.numPointShadows=A,Y.numSpotShadows=E,Y.numSpotMaps=V,Y.numLightProbes=k,n.version=k1++)}function l(u,h){let m=0,d=0,f=0,_=0,S=0,v=h.matrixWorldInverse;for(let g=0,D=u.length;g<D;g++){let A=u[g];if(A.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),m++}else if(A.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),f++}else if(A.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),a.identity(),r.copy(A.matrixWorld),r.premultiply(v),a.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),d++}else if(A.isHemisphereLight){let E=n.hemi[S];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(v),S++}}}return{setup:o,setupView:l,state:n}}function C0(i){let e=new V1(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function G1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new C0(i),e.set(s,[o])):r>=a.length?(o=new C0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var W1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q1=`uniform sampler2D shadow_pass;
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
}`;function X1(i,e,t){let n=new Ko,s=new Le,r=new Le,a=new _n,o=new Wc({depthPacking:Vm}),l=new qc,u={},h=t.maxTextureSize,m={[ds]:gi,[gi]:ds,[si]:si},d=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:W1,fragmentShader:q1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new wn;_.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new hn(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jf;let g=this.type;this.render=function(B,k,Y){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||B.length===0)return;let R=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),pe=i.state;pe.setBlending(ps),pe.buffers.color.setClear(1,1,1,1),pe.buffers.depth.setTest(!0),pe.setScissorTest(!1);let re=g!==Ts&&this.type===Ts,oe=g===Ts&&this.type!==Ts;for(let xe=0,Z=B.length;xe<Z;xe++){let Re=B[xe],ne=Re.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",Re,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);let Be=ne.getFrameExtents();if(s.multiply(Be),r.copy(ne.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Be.x),s.x=r.x*Be.x,ne.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Be.y),s.y=r.y*Be.y,ne.mapSize.y=r.y)),ne.map===null||re===!0||oe===!0){let at=this.type!==Ts?{minFilter:bi,magFilter:bi}:{};ne.map!==null&&ne.map.dispose(),ne.map=new ii(s.x,s.y,at),ne.map.texture.name=Re.name+".shadowMap",ne.camera.updateProjectionMatrix()}i.setRenderTarget(ne.map),i.clear();let Oe=ne.getViewportCount();for(let at=0;at<Oe;at++){let zt=ne.getViewport(at);a.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),pe.viewport(a),ne.updateMatrices(Re,at),n=ne.getFrustum(),E(k,Y,ne.camera,Re,this.type)}ne.isPointLightShadow!==!0&&this.type===Ts&&D(ne,Y),ne.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(R,w,P)};function D(B,k){let Y=e.update(S);d.defines.VSM_SAMPLES!==B.blurSamples&&(d.defines.VSM_SAMPLES=B.blurSamples,f.defines.VSM_SAMPLES=B.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new ii(s.x,s.y)),d.uniforms.shadow_pass.value=B.map.texture,d.uniforms.resolution.value=B.mapSize,d.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(k,null,Y,d,S,null),f.uniforms.shadow_pass.value=B.mapPass.texture,f.uniforms.resolution.value=B.mapSize,f.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(k,null,Y,f,S,null)}function A(B,k,Y,R){let w=null,P=Y.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(P!==void 0)w=P;else if(w=Y.isPointLight===!0?l:o,i.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){let pe=w.uuid,re=k.uuid,oe=u[pe];oe===void 0&&(oe={},u[pe]=oe);let xe=oe[re];xe===void 0&&(xe=w.clone(),oe[re]=xe,k.addEventListener("dispose",V)),w=xe}if(w.visible=k.visible,w.wireframe=k.wireframe,R===Ts?w.side=k.shadowSide!==null?k.shadowSide:k.side:w.side=k.shadowSide!==null?k.shadowSide:m[k.side],w.alphaMap=k.alphaMap,w.alphaTest=k.alphaTest,w.map=k.map,w.clipShadows=k.clipShadows,w.clippingPlanes=k.clippingPlanes,w.clipIntersection=k.clipIntersection,w.displacementMap=k.displacementMap,w.displacementScale=k.displacementScale,w.displacementBias=k.displacementBias,w.wireframeLinewidth=k.wireframeLinewidth,w.linewidth=k.linewidth,Y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let pe=i.properties.get(w);pe.light=Y}return w}function E(B,k,Y,R,w){if(B.visible===!1)return;if(B.layers.test(k.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&w===Ts)&&(!B.frustumCulled||n.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,B.matrixWorld);let re=e.update(B),oe=B.material;if(Array.isArray(oe)){let xe=re.groups;for(let Z=0,Re=xe.length;Z<Re;Z++){let ne=xe[Z],Be=oe[ne.materialIndex];if(Be&&Be.visible){let Oe=A(B,Be,R,w);B.onBeforeShadow(i,B,k,Y,re,Oe,ne),i.renderBufferDirect(Y,null,re,Oe,B,ne),B.onAfterShadow(i,B,k,Y,re,Oe,ne)}}}else if(oe.visible){let xe=A(B,oe,R,w);B.onBeforeShadow(i,B,k,Y,re,xe,null),i.renderBufferDirect(Y,null,re,xe,B,null),B.onAfterShadow(i,B,k,Y,re,xe,null)}}let pe=B.children;for(let re=0,oe=pe.length;re<oe;re++)E(pe[re],k,Y,R,w)}function V(B){B.target.removeEventListener("dispose",V);for(let Y in u){let R=u[Y],w=B.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}var Z1={[su]:ru,[au]:cu,[ou]:uu,[Xr]:lu,[ru]:su,[cu]:au,[uu]:ou,[lu]:Xr};function Y1(i,e){function t(){let z=!1,Ge=new _n,le=null,ve=new _n(0,0,0,0);return{setMask:function(We){le!==We&&!z&&(i.colorMask(We,We,We,We),le=We)},setLocked:function(We){z=We},setClear:function(We,qe,Bt,Mn,Yn){Yn===!0&&(We*=Mn,qe*=Mn,Bt*=Mn),Ge.set(We,qe,Bt,Mn),ve.equals(Ge)===!1&&(i.clearColor(We,qe,Bt,Mn),ve.copy(Ge))},reset:function(){z=!1,le=null,ve.set(-1,0,0,0)}}}function n(){let z=!1,Ge=!1,le=null,ve=null,We=null;return{setReversed:function(qe){if(Ge!==qe){let Bt=e.get("EXT_clip_control");Ge?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let Mn=We;We=null,this.setClear(Mn)}Ge=qe},getReversed:function(){return Ge},setTest:function(qe){qe?we(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(qe){le!==qe&&!z&&(i.depthMask(qe),le=qe)},setFunc:function(qe){if(Ge&&(qe=Z1[qe]),ve!==qe){switch(qe){case su:i.depthFunc(i.NEVER);break;case ru:i.depthFunc(i.ALWAYS);break;case au:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case ou:i.depthFunc(i.EQUAL);break;case lu:i.depthFunc(i.GEQUAL);break;case cu:i.depthFunc(i.GREATER);break;case uu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=qe}},setLocked:function(qe){z=qe},setClear:function(qe){We!==qe&&(Ge&&(qe=1-qe),i.clearDepth(qe),We=qe)},reset:function(){z=!1,le=null,ve=null,We=null,Ge=!1}}}function s(){let z=!1,Ge=null,le=null,ve=null,We=null,qe=null,Bt=null,Mn=null,Yn=null;return{setTest:function(cn){z||(cn?we(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(cn){Ge!==cn&&!z&&(i.stencilMask(cn),Ge=cn)},setFunc:function(cn,Ei,Bi){(le!==cn||ve!==Ei||We!==Bi)&&(i.stencilFunc(cn,Ei,Bi),le=cn,ve=Ei,We=Bi)},setOp:function(cn,Ei,Bi){(qe!==cn||Bt!==Ei||Mn!==Bi)&&(i.stencilOp(cn,Ei,Bi),qe=cn,Bt=Ei,Mn=Bi)},setLocked:function(cn){z=cn},setClear:function(cn){Yn!==cn&&(i.clearStencil(cn),Yn=cn)},reset:function(){z=!1,Ge=null,le=null,ve=null,We=null,qe=null,Bt=null,Mn=null,Yn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,h={},m={},d=new WeakMap,f=[],_=null,S=!1,v=null,g=null,D=null,A=null,E=null,V=null,B=null,k=new Vt(0,0,0),Y=0,R=!1,w=null,P=null,pe=null,re=null,oe=null,xe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,Re=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(Re=parseFloat(/^WebGL (\d)/.exec(ne)[1]),Z=Re>=1):ne.indexOf("OpenGL ES")!==-1&&(Re=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),Z=Re>=2);let Be=null,Oe={},at=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),ln=new _n().fromArray(at),me=new _n().fromArray(zt);function Ue(z,Ge,le,ve){let We=new Uint8Array(4),qe=i.createTexture();i.bindTexture(z,qe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<le;Bt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Ge,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,We):i.texImage2D(Ge+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,We);return qe}let ft={};ft[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(Xr),Se(!1),ze($f),we(i.CULL_FACE),I(ps);function we(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function st(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function pt(z,Ge){return m[z]!==Ge?(i.bindFramebuffer(z,Ge),m[z]=Ge,z===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Ge),z===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Ge),!0):!1}function Et(z,Ge){let le=f,ve=!1;if(z){le=d.get(Ge),le===void 0&&(le=[],d.set(Ge,le));let We=z.textures;if(le.length!==We.length||le[0]!==i.COLOR_ATTACHMENT0){for(let qe=0,Bt=We.length;qe<Bt;qe++)le[qe]=i.COLOR_ATTACHMENT0+qe;le.length=We.length,ve=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,ve=!0);ve&&i.drawBuffers(le)}function Pt(z){return _!==z?(i.useProgram(z),_=z,!0):!1}let ye={[_r]:i.FUNC_ADD,[Mm]:i.FUNC_SUBTRACT,[bm]:i.FUNC_REVERSE_SUBTRACT};ye[Sm]=i.MIN,ye[wm]=i.MAX;let Ee={[Em]:i.ZERO,[iu]:i.ONE,[Tm]:i.SRC_COLOR,[Sc]:i.SRC_ALPHA,[Lm]:i.SRC_ALPHA_SATURATE,[Pm]:i.DST_COLOR,[Rm]:i.DST_ALPHA,[Am]:i.ONE_MINUS_SRC_COLOR,[Wa]:i.ONE_MINUS_SRC_ALPHA,[Im]:i.ONE_MINUS_DST_COLOR,[Cm]:i.ONE_MINUS_DST_ALPHA,[Dm]:i.CONSTANT_COLOR,[Um]:i.ONE_MINUS_CONSTANT_COLOR,[Fm]:i.CONSTANT_ALPHA,[Nm]:i.ONE_MINUS_CONSTANT_ALPHA};function I(z,Ge,le,ve,We,qe,Bt,Mn,Yn,cn){if(z===ps){S===!0&&(st(i.BLEND),S=!1);return}if(S===!1&&(we(i.BLEND),S=!0),z!==nu){if(z!==v||cn!==R){if((g!==_r||E!==_r)&&(i.blendEquation(i.FUNC_ADD),g=_r,E=_r),cn)switch(z){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Er:i.blendFunc(i.ONE,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Er:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}D=null,A=null,V=null,B=null,k.set(0,0,0),Y=0,v=z,R=cn}return}We=We||Ge,qe=qe||le,Bt=Bt||ve,(Ge!==g||We!==E)&&(i.blendEquationSeparate(ye[Ge],ye[We]),g=Ge,E=We),(le!==D||ve!==A||qe!==V||Bt!==B)&&(i.blendFuncSeparate(Ee[le],Ee[ve],Ee[qe],Ee[Bt]),D=le,A=ve,V=qe,B=Bt),(Mn.equals(k)===!1||Yn!==Y)&&(i.blendColor(Mn.r,Mn.g,Mn.b,Yn),k.copy(Mn),Y=Yn),v=z,R=!1}function mt(z,Ge){z.side===si?st(i.CULL_FACE):we(i.CULL_FACE);let le=z.side===gi;Ge&&(le=!le),Se(le),z.blending===qr&&z.transparent===!1?I(ps):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let ve=z.stencilWrite;o.setTest(ve),ve&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Tt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(z){w!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),w=z)}function ze(z){z!==xm?(we(i.CULL_FACE),z!==P&&(z===$f?i.cullFace(i.BACK):z===_m?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),P=z}function De(z){z!==pe&&(Z&&i.lineWidth(z),pe=z)}function Tt(z,Ge,le){z?(we(i.POLYGON_OFFSET_FILL),(re!==Ge||oe!==le)&&(i.polygonOffset(Ge,le),re=Ge,oe=le)):st(i.POLYGON_OFFSET_FILL)}function Ke(z){z?we(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function T(z){z===void 0&&(z=i.TEXTURE0+xe-1),Be!==z&&(i.activeTexture(z),Be=z)}function M(z,Ge,le){le===void 0&&(Be===null?le=i.TEXTURE0+xe-1:le=Be);let ve=Oe[le];ve===void 0&&(ve={type:void 0,texture:void 0},Oe[le]=ve),(ve.type!==z||ve.texture!==Ge)&&(Be!==le&&(i.activeTexture(le),Be=le),i.bindTexture(z,Ge||ft[z]),ve.type=z,ve.texture=Ge)}function K(){let z=Oe[Be];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function he(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ve(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(z){ln.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ln.copy(z))}function Qe(z){me.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),me.copy(z))}function en(z,Ge){let le=u.get(Ge);le===void 0&&(le=new WeakMap,u.set(Ge,le));let ve=le.get(z);ve===void 0&&(ve=i.getUniformBlockIndex(Ge,z.name),le.set(z,ve))}function Gt(z,Ge){let ve=u.get(Ge).get(z);l.get(Ge)!==ve&&(i.uniformBlockBinding(Ge,ve,z.__bindingPointIndex),l.set(Ge,ve))}function yn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Be=null,Oe={},m={},d=new WeakMap,f=[],_=null,S=!1,v=null,g=null,D=null,A=null,E=null,V=null,B=null,k=new Vt(0,0,0),Y=0,R=!1,w=null,P=null,pe=null,re=null,oe=null,ln.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:st,bindFramebuffer:pt,drawBuffers:Et,useProgram:Pt,setBlending:I,setMaterial:mt,setFlipSided:Se,setCullFace:ze,setLineWidth:De,setPolygonOffset:Tt,setScissorTest:Ke,activeTexture:T,bindTexture:M,unbindTexture:K,compressedTexImage2D:he,compressedTexImage3D:Me,texImage2D:Ve,texImage3D:ke,updateUBOMapping:en,uniformBlockBinding:Gt,texStorage2D:Kt,texStorage3D:be,texSubImage2D:fe,texSubImage3D:ut,compressedTexSubImage2D:Ne,compressedTexSubImage3D:nt,scissor:Mt,viewport:Qe,reset:yn}}function K1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Le,h=new WeakMap,m,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,M){return f?new OffscreenCanvas(T,M):qa("canvas")}function S(T,M,K){let he=1,Me=Ke(T);if((Me.width>K||Me.height>K)&&(he=K/Math.max(Me.width,Me.height)),he<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let fe=Math.floor(he*Me.width),ut=Math.floor(he*Me.height);m===void 0&&(m=_(fe,ut));let Ne=M?_(fe,ut):m;return Ne.width=fe,Ne.height=ut,Ne.getContext("2d").drawImage(T,0,0,fe,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+fe+"x"+ut+")."),Ne}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),T;return T}function v(T){return T.generateMipmaps}function g(T){i.generateMipmap(T)}function D(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,M,K,he,Me=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let fe=M;if(M===i.RED&&(K===i.FLOAT&&(fe=i.R32F),K===i.HALF_FLOAT&&(fe=i.R16F),K===i.UNSIGNED_BYTE&&(fe=i.R8)),M===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.R8UI),K===i.UNSIGNED_SHORT&&(fe=i.R16UI),K===i.UNSIGNED_INT&&(fe=i.R32UI),K===i.BYTE&&(fe=i.R8I),K===i.SHORT&&(fe=i.R16I),K===i.INT&&(fe=i.R32I)),M===i.RG&&(K===i.FLOAT&&(fe=i.RG32F),K===i.HALF_FLOAT&&(fe=i.RG16F),K===i.UNSIGNED_BYTE&&(fe=i.RG8)),M===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RG8UI),K===i.UNSIGNED_SHORT&&(fe=i.RG16UI),K===i.UNSIGNED_INT&&(fe=i.RG32UI),K===i.BYTE&&(fe=i.RG8I),K===i.SHORT&&(fe=i.RG16I),K===i.INT&&(fe=i.RG32I)),M===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),K===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),K===i.UNSIGNED_INT&&(fe=i.RGB32UI),K===i.BYTE&&(fe=i.RGB8I),K===i.SHORT&&(fe=i.RGB16I),K===i.INT&&(fe=i.RGB32I)),M===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),K===i.UNSIGNED_INT&&(fe=i.RGBA32UI),K===i.BYTE&&(fe=i.RGBA8I),K===i.SHORT&&(fe=i.RGBA16I),K===i.INT&&(fe=i.RGBA32I)),M===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),M===i.RGBA){let ut=Me?ko:an.getTransfer(he);K===i.FLOAT&&(fe=i.RGBA32F),K===i.HALF_FLOAT&&(fe=i.RGBA16F),K===i.UNSIGNED_BYTE&&(fe=ut===mn?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function E(T,M){let K;return T?M===null||M===Ar||M===na?K=i.DEPTH24_STENCIL8:M===ns?K=i.DEPTH32F_STENCIL8:M===eo&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ar||M===na?K=i.DEPTH_COMPONENT24:M===ns?K=i.DEPTH_COMPONENT32F:M===eo&&(K=i.DEPTH_COMPONENT16),K}function V(T,M){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==bi&&T.minFilter!==qi?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function B(T){let M=T.target;M.removeEventListener("dispose",B),Y(M),M.isVideoTexture&&h.delete(M)}function k(T){let M=T.target;M.removeEventListener("dispose",k),w(M)}function Y(T){let M=n.get(T);if(M.__webglInit===void 0)return;let K=T.source,he=d.get(K);if(he){let Me=he[M.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&R(T),Object.keys(he).length===0&&d.delete(K)}n.remove(T)}function R(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let K=T.source,he=d.get(K);delete he[M.__cacheKey],a.memory.textures--}function w(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(M.__webglFramebuffer[he]))for(let Me=0;Me<M.__webglFramebuffer[he].length;Me++)i.deleteFramebuffer(M.__webglFramebuffer[he][Me]);else i.deleteFramebuffer(M.__webglFramebuffer[he]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[he])}else{if(Array.isArray(M.__webglFramebuffer))for(let he=0;he<M.__webglFramebuffer.length;he++)i.deleteFramebuffer(M.__webglFramebuffer[he]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let he=0;he<M.__webglColorRenderbuffer.length;he++)M.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[he]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let K=T.textures;for(let he=0,Me=K.length;he<Me;he++){let fe=n.get(K[he]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(K[he])}n.remove(T)}let P=0;function pe(){P=0}function re(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function oe(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function xe(T,M){let K=n.get(T);if(T.isVideoTexture&&De(T),T.isRenderTargetTexture===!1&&T.version>0&&K.__version!==T.version){let he=T.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{me(K,T,M);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+M)}function Z(T,M){let K=n.get(T);if(T.version>0&&K.__version!==T.version){me(K,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+M)}function Re(T,M){let K=n.get(T);if(T.version>0&&K.__version!==T.version){me(K,T,M);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+M)}function ne(T,M){let K=n.get(T);if(T.version>0&&K.__version!==T.version){Ue(K,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+M)}let Be={[wc]:i.REPEAT,[xr]:i.CLAMP_TO_EDGE,[Ec]:i.MIRRORED_REPEAT},Oe={[bi]:i.NEAREST,[km]:i.NEAREST_MIPMAP_NEAREST,[dl]:i.NEAREST_MIPMAP_LINEAR,[qi]:i.LINEAR,[xu]:i.LINEAR_MIPMAP_NEAREST,[Tr]:i.LINEAR_MIPMAP_LINEAR},at={[qm]:i.NEVER,[Jm]:i.ALWAYS,[Xm]:i.LESS,[fd]:i.LEQUAL,[Zm]:i.EQUAL,[$m]:i.GEQUAL,[Ym]:i.GREATER,[Km]:i.NOTEQUAL};function zt(T,M){if(M.type===ns&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===qi||M.magFilter===xu||M.magFilter===dl||M.magFilter===Tr||M.minFilter===qi||M.minFilter===xu||M.minFilter===dl||M.minFilter===Tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Be[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Be[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Be[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Oe[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Oe[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,at[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bi||M.minFilter!==dl&&M.minFilter!==Tr||M.type===ns&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ln(T,M){let K=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",B));let he=M.source,Me=d.get(he);Me===void 0&&(Me={},d.set(he,Me));let fe=oe(M);if(fe!==T.__cacheKey){Me[fe]===void 0&&(Me[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),Me[fe].usedTimes++;let ut=Me[T.__cacheKey];ut!==void 0&&(Me[T.__cacheKey].usedTimes--,ut.usedTimes===0&&R(M)),T.__cacheKey=fe,T.__webglTexture=Me[fe].texture}return K}function me(T,M,K){let he=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(he=i.TEXTURE_3D);let Me=ln(T,M),fe=M.source;t.bindTexture(he,T.__webglTexture,i.TEXTURE0+K);let ut=n.get(fe);if(fe.version!==ut.__version||Me===!0){t.activeTexture(i.TEXTURE0+K);let Ne=an.getPrimaries(an.workingColorSpace),nt=M.colorSpace===$s?null:an.getPrimaries(M.colorSpace),Kt=M.colorSpace===$s||Ne===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let be=S(M.image,!1,s.maxTextureSize);be=Tt(M,be);let Ve=r.convert(M.format,M.colorSpace),ke=r.convert(M.type),Mt=A(M.internalFormat,Ve,ke,M.colorSpace,M.isVideoTexture);zt(he,M);let Qe,en=M.mipmaps,Gt=M.isVideoTexture!==!0,yn=ut.__version===void 0||Me===!0,z=fe.dataReady,Ge=V(M,be);if(M.isDepthTexture)Mt=E(M.format===Zr,M.type),yn&&(Gt?t.texStorage2D(i.TEXTURE_2D,1,Mt,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,Mt,be.width,be.height,0,Ve,ke,null));else if(M.isDataTexture)if(en.length>0){Gt&&yn&&t.texStorage2D(i.TEXTURE_2D,Ge,Mt,en[0].width,en[0].height);for(let le=0,ve=en.length;le<ve;le++)Qe=en[le],Gt?z&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Qe.width,Qe.height,Ve,ke,Qe.data):t.texImage2D(i.TEXTURE_2D,le,Mt,Qe.width,Qe.height,0,Ve,ke,Qe.data);M.generateMipmaps=!1}else Gt?(yn&&t.texStorage2D(i.TEXTURE_2D,Ge,Mt,be.width,be.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be.width,be.height,Ve,ke,be.data)):t.texImage2D(i.TEXTURE_2D,0,Mt,be.width,be.height,0,Ve,ke,be.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Gt&&yn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,Mt,en[0].width,en[0].height,be.depth);for(let le=0,ve=en.length;le<ve;le++)if(Qe=en[le],M.format!==Ni)if(Ve!==null)if(Gt){if(z)if(M.layerUpdates.size>0){let We=_d(Qe.width,Qe.height,M.format,M.type);for(let qe of M.layerUpdates){let Bt=Qe.data.subarray(qe*We/Qe.data.BYTES_PER_ELEMENT,(qe+1)*We/Qe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,qe,Qe.width,Qe.height,1,Ve,Bt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Qe.width,Qe.height,be.depth,Ve,Qe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Mt,Qe.width,Qe.height,be.depth,0,Qe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Qe.width,Qe.height,be.depth,Ve,ke,Qe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Mt,Qe.width,Qe.height,be.depth,0,Ve,ke,Qe.data)}else{Gt&&yn&&t.texStorage2D(i.TEXTURE_2D,Ge,Mt,en[0].width,en[0].height);for(let le=0,ve=en.length;le<ve;le++)Qe=en[le],M.format!==Ni?Ve!==null?Gt?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Qe.width,Qe.height,Ve,Qe.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Mt,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?z&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Qe.width,Qe.height,Ve,ke,Qe.data):t.texImage2D(i.TEXTURE_2D,le,Mt,Qe.width,Qe.height,0,Ve,ke,Qe.data)}else if(M.isDataArrayTexture)if(Gt){if(yn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,Mt,be.width,be.height,be.depth),z)if(M.layerUpdates.size>0){let le=_d(be.width,be.height,M.format,M.type);for(let ve of M.layerUpdates){let We=be.data.subarray(ve*le/be.data.BYTES_PER_ELEMENT,(ve+1)*le/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,be.width,be.height,1,Ve,ke,We)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ve,ke,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,be.width,be.height,be.depth,0,Ve,ke,be.data);else if(M.isData3DTexture)Gt?(yn&&t.texStorage3D(i.TEXTURE_3D,Ge,Mt,be.width,be.height,be.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ve,ke,be.data)):t.texImage3D(i.TEXTURE_3D,0,Mt,be.width,be.height,be.depth,0,Ve,ke,be.data);else if(M.isFramebufferTexture){if(yn)if(Gt)t.texStorage2D(i.TEXTURE_2D,Ge,Mt,be.width,be.height);else{let le=be.width,ve=be.height;for(let We=0;We<Ge;We++)t.texImage2D(i.TEXTURE_2D,We,Mt,le,ve,0,Ve,ke,null),le>>=1,ve>>=1}}else if(en.length>0){if(Gt&&yn){let le=Ke(en[0]);t.texStorage2D(i.TEXTURE_2D,Ge,Mt,le.width,le.height)}for(let le=0,ve=en.length;le<ve;le++)Qe=en[le],Gt?z&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ve,ke,Qe):t.texImage2D(i.TEXTURE_2D,le,Mt,Ve,ke,Qe);M.generateMipmaps=!1}else if(Gt){if(yn){let le=Ke(be);t.texStorage2D(i.TEXTURE_2D,Ge,Mt,le.width,le.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ve,ke,be)}else t.texImage2D(i.TEXTURE_2D,0,Mt,Ve,ke,be);v(M)&&g(he),ut.__version=fe.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Ue(T,M,K){if(M.image.length!==6)return;let he=ln(T,M),Me=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+K);let fe=n.get(Me);if(Me.version!==fe.__version||he===!0){t.activeTexture(i.TEXTURE0+K);let ut=an.getPrimaries(an.workingColorSpace),Ne=M.colorSpace===$s?null:an.getPrimaries(M.colorSpace),nt=M.colorSpace===$s||ut===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Kt=M.isCompressedTexture||M.image[0].isCompressedTexture,be=M.image[0]&&M.image[0].isDataTexture,Ve=[];for(let ve=0;ve<6;ve++)!Kt&&!be?Ve[ve]=S(M.image[ve],!0,s.maxCubemapSize):Ve[ve]=be?M.image[ve].image:M.image[ve],Ve[ve]=Tt(M,Ve[ve]);let ke=Ve[0],Mt=r.convert(M.format,M.colorSpace),Qe=r.convert(M.type),en=A(M.internalFormat,Mt,Qe,M.colorSpace),Gt=M.isVideoTexture!==!0,yn=fe.__version===void 0||he===!0,z=Me.dataReady,Ge=V(M,ke);zt(i.TEXTURE_CUBE_MAP,M);let le;if(Kt){Gt&&yn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,en,ke.width,ke.height);for(let ve=0;ve<6;ve++){le=Ve[ve].mipmaps;for(let We=0;We<le.length;We++){let qe=le[We];M.format!==Ni?Mt!==null?Gt?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,0,0,qe.width,qe.height,Mt,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,en,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,0,0,qe.width,qe.height,Mt,Qe,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,en,qe.width,qe.height,0,Mt,Qe,qe.data)}}}else{if(le=M.mipmaps,Gt&&yn){le.length>0&&Ge++;let ve=Ke(Ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,en,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(be){Gt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ve[ve].width,Ve[ve].height,Mt,Qe,Ve[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,en,Ve[ve].width,Ve[ve].height,0,Mt,Qe,Ve[ve].data);for(let We=0;We<le.length;We++){let Bt=le[We].image[ve].image;Gt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,0,0,Bt.width,Bt.height,Mt,Qe,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,en,Bt.width,Bt.height,0,Mt,Qe,Bt.data)}}else{Gt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Mt,Qe,Ve[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,en,Mt,Qe,Ve[ve]);for(let We=0;We<le.length;We++){let qe=le[We];Gt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,0,0,Mt,Qe,qe.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,en,Mt,Qe,qe.image[ve])}}}v(M)&&g(i.TEXTURE_CUBE_MAP),fe.__version=Me.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ft(T,M,K,he,Me,fe){let ut=r.convert(K.format,K.colorSpace),Ne=r.convert(K.type),nt=A(K.internalFormat,ut,Ne,K.colorSpace),Kt=n.get(M),be=n.get(K);if(be.__renderTarget=M,!Kt.__hasExternalTextures){let Ve=Math.max(1,M.width>>fe),ke=Math.max(1,M.height>>fe);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,fe,nt,Ve,ke,M.depth,0,ut,Ne,null):t.texImage2D(Me,fe,nt,Ve,ke,0,ut,Ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ze(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Me,be.__webglTexture,0,Se(M)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,Me,be.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(T,M,K){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let he=M.depthTexture,Me=he&&he.isDepthTexture?he.type:null,fe=E(M.stencilBuffer,Me),ut=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=Se(M);ze(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,fe,M.width,M.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,fe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,fe,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,T)}else{let he=M.textures;for(let Me=0;Me<he.length;Me++){let fe=he[Me],ut=r.convert(fe.format,fe.colorSpace),Ne=r.convert(fe.type),nt=A(fe.internalFormat,ut,Ne,fe.colorSpace),Kt=Se(M);K&&ze(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,nt,M.width,M.height):ze(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,nt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,nt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=n.get(M.depthTexture);he.__renderTarget=M,(!he.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),xe(M.depthTexture,0);let Me=he.__webglTexture,fe=Se(M);if(M.depthTexture.format===Wr)ze(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0);else if(M.depthTexture.format===Zr)ze(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function pt(T){let M=n.get(T),K=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let he=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),he){let Me=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,he.removeEventListener("dispose",Me)};he.addEventListener("dispose",Me),M.__depthDisposeCallback=Me}M.__boundDepthTexture=he}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");st(M.__webglFramebuffer,T)}else if(K){M.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[he]),M.__webglDepthbuffer[he]===void 0)M.__webglDepthbuffer[he]=i.createRenderbuffer(),we(M.__webglDepthbuffer[he],T,!1);else{let Me=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),we(M.__webglDepthbuffer,T,!1);else{let he=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(T,M,K){let he=n.get(T);M!==void 0&&ft(he.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&pt(T)}function Pt(T){let M=T.texture,K=n.get(T),he=n.get(M);T.addEventListener("dispose",k);let Me=T.textures,fe=T.isWebGLCubeRenderTarget===!0,ut=Me.length>1;if(ut||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=M.version,a.memory.textures++),fe){K.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(M.mipmaps&&M.mipmaps.length>0){K.__webglFramebuffer[Ne]=[];for(let nt=0;nt<M.mipmaps.length;nt++)K.__webglFramebuffer[Ne][nt]=i.createFramebuffer()}else K.__webglFramebuffer[Ne]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ne=0;Ne<M.mipmaps.length;Ne++)K.__webglFramebuffer[Ne]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Ne=0,nt=Me.length;Ne<nt;Ne++){let Kt=n.get(Me[Ne]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ze(T)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ne=0;Ne<Me.length;Ne++){let nt=Me[Ne];K.__webglColorRenderbuffer[Ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Ne]);let Kt=r.convert(nt.format,nt.colorSpace),be=r.convert(nt.type),Ve=A(nt.internalFormat,Kt,be,nt.colorSpace,T.isXRRenderTarget===!0),ke=Se(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ve,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,K.__webglColorRenderbuffer[Ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),we(K.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),zt(i.TEXTURE_CUBE_MAP,M);for(let Ne=0;Ne<6;Ne++)if(M.mipmaps&&M.mipmaps.length>0)for(let nt=0;nt<M.mipmaps.length;nt++)ft(K.__webglFramebuffer[Ne][nt],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,nt);else ft(K.__webglFramebuffer[Ne],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);v(M)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ut){for(let Ne=0,nt=Me.length;Ne<nt;Ne++){let Kt=Me[Ne],be=n.get(Kt);t.bindTexture(i.TEXTURE_2D,be.__webglTexture),zt(i.TEXTURE_2D,Kt),ft(K.__webglFramebuffer,T,Kt,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,0),v(Kt)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let Ne=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ne=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ne,he.__webglTexture),zt(Ne,M),M.mipmaps&&M.mipmaps.length>0)for(let nt=0;nt<M.mipmaps.length;nt++)ft(K.__webglFramebuffer[nt],T,M,i.COLOR_ATTACHMENT0,Ne,nt);else ft(K.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,Ne,0);v(M)&&g(Ne),t.unbindTexture()}T.depthBuffer&&pt(T)}function ye(T){let M=T.textures;for(let K=0,he=M.length;K<he;K++){let Me=M[K];if(v(Me)){let fe=D(T),ut=n.get(Me).__webglTexture;t.bindTexture(fe,ut),g(fe),t.unbindTexture()}}}let Ee=[],I=[];function mt(T){if(T.samples>0){if(ze(T)===!1){let M=T.textures,K=T.width,he=T.height,Me=i.COLOR_BUFFER_BIT,fe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(T),Ne=M.length>1;if(Ne)for(let nt=0;nt<M.length;nt++)t.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let nt=0;nt<M.length;nt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),Ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[nt]);let Kt=n.get(M[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,K,he,0,0,K,he,Me,i.NEAREST),l===!0&&(Ee.length=0,I.length=0,Ee.push(i.COLOR_ATTACHMENT0+nt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ee.push(fe),I.push(fe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ne)for(let nt=0;nt<M.length;nt++){t.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[nt]);let Kt=n.get(M[nt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,Kt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Se(T){return Math.min(s.maxSamples,T.samples)}function ze(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function De(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function Tt(T,M){let K=T.colorSpace,he=T.format,Me=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||K!==Yr&&K!==$s&&(an.getTransfer(K)===mn?(he!==Ni||Me!==As)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),M}function Ke(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=pe,this.setTexture2D=xe,this.setTexture2DArray=Z,this.setTexture3D=Re,this.setTextureCube=ne,this.rebindTextures=Et,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ze}function $1(i,e){function t(n,s=$s){let r,a=an.getTransfer(s);if(n===As)return i.UNSIGNED_BYTE;if(n===yu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nd)return i.BYTE;if(n===id)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===_u)return i.INT;if(n===Ar)return i.UNSIGNED_INT;if(n===ns)return i.FLOAT;if(n===Pi)return i.HALF_FLOAT;if(n===rd)return i.ALPHA;if(n===ad)return i.RGB;if(n===Ni)return i.RGBA;if(n===od)return i.LUMINANCE;if(n===ld)return i.LUMINANCE_ALPHA;if(n===Wr)return i.DEPTH_COMPONENT;if(n===Zr)return i.DEPTH_STENCIL;if(n===cd)return i.RED;if(n===bu)return i.RED_INTEGER;if(n===ud)return i.RG;if(n===Su)return i.RG_INTEGER;if(n===wu)return i.RGBA_INTEGER;if(n===pl||n===ml||n===gl||n===vl)if(a===mn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eu||n===Tu||n===Au||n===Ru)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Au)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ru)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cu||n===Pu||n===Iu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cu||n===Pu)return a===mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Iu)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lu||n===Du||n===Uu||n===Fu||n===Nu||n===Bu||n===Ou||n===zu||n===ku||n===Hu||n===Vu||n===Gu||n===Wu||n===qu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lu)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Du)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uu)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fu)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nu)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bu)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ou)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zu)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ku)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hu)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vu)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gu)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wu)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qu)return a===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===Xu||n===Zu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xl)return a===mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hd||n===Yu||n===Ku||n===$u)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ku)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$u)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===na?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var J1={type:"move"},yl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let S of e.hand.values()){let v=t.getJointPose(S,n),g=this._getHandJoint(u,S);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],d=h.position.distanceTo(m.position),f=.02,_=.005;u.inputState.pinching&&d>f+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(J1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Es;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j1=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Si,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:Q1,fragmentShader:j1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hn(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends Xs{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,m=null,d=null,f=null,_=null,S=new Ld,v=t.getContextAttributes(),g=null,D=null,A=[],E=[],V=new Le,B=null,k=new Mi;k.viewport=new _n;let Y=new Mi;Y.viewport=new _n;let R=[k,Y],w=new tu,P=null,pe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(me){let Ue=A[me];return Ue===void 0&&(Ue=new yl,A[me]=Ue),Ue.getTargetRaySpace()},this.getControllerGrip=function(me){let Ue=A[me];return Ue===void 0&&(Ue=new yl,A[me]=Ue),Ue.getGripSpace()},this.getHand=function(me){let Ue=A[me];return Ue===void 0&&(Ue=new yl,A[me]=Ue),Ue.getHandSpace()};function re(me){let Ue=E.indexOf(me.inputSource);if(Ue===-1)return;let ft=A[Ue];ft!==void 0&&(ft.update(me.inputSource,me.frame,u||a),ft.dispatchEvent({type:me.type,data:me.inputSource}))}function oe(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",oe),s.removeEventListener("inputsourceschange",xe);for(let me=0;me<A.length;me++){let Ue=E[me];Ue!==null&&(E[me]=null,A[me].disconnect(Ue))}P=null,pe=null,S.reset(),e.setRenderTarget(g),f=null,d=null,m=null,s=null,D=null,ln.stop(),n.isPresenting=!1,e.setPixelRatio(B),e.setSize(V.width,V.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(me){r=me,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(me){o=me,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(me){u=me},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(me){if(s=me,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",oe),s.addEventListener("inputsourceschange",xe),v.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(V),s.renderState.layers===void 0){let Ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),D=new ii(f.framebufferWidth,f.framebufferHeight,{format:Ni,type:As,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Ue=null,ft=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=v.stencil?Zr:Wr,ft=v.stencil?na:Ar);let st={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};m=new XRWebGLBinding(s,t),d=m.createProjectionLayer(st),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),D=new ii(d.textureWidth,d.textureHeight,{format:Ni,type:As,depthTexture:new Jo(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),ln.setContext(s),ln.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function xe(me){for(let Ue=0;Ue<me.removed.length;Ue++){let ft=me.removed[Ue],we=E.indexOf(ft);we>=0&&(E[we]=null,A[we].disconnect(ft))}for(let Ue=0;Ue<me.added.length;Ue++){let ft=me.added[Ue],we=E.indexOf(ft);if(we===-1){for(let pt=0;pt<A.length;pt++)if(pt>=E.length){E.push(ft),we=pt;break}else if(E[pt]===null){E[pt]=ft,we=pt;break}if(we===-1)break}let st=A[we];st&&st.connect(ft)}}let Z=new G,Re=new G;function ne(me,Ue,ft){Z.setFromMatrixPosition(Ue.matrixWorld),Re.setFromMatrixPosition(ft.matrixWorld);let we=Z.distanceTo(Re),st=Ue.projectionMatrix.elements,pt=ft.projectionMatrix.elements,Et=st[14]/(st[10]-1),Pt=st[14]/(st[10]+1),ye=(st[9]+1)/st[5],Ee=(st[9]-1)/st[5],I=(st[8]-1)/st[0],mt=(pt[8]+1)/pt[0],Se=Et*I,ze=Et*mt,De=we/(-I+mt),Tt=De*-I;if(Ue.matrixWorld.decompose(me.position,me.quaternion,me.scale),me.translateX(Tt),me.translateZ(De),me.matrixWorld.compose(me.position,me.quaternion,me.scale),me.matrixWorldInverse.copy(me.matrixWorld).invert(),st[10]===-1)me.projectionMatrix.copy(Ue.projectionMatrix),me.projectionMatrixInverse.copy(Ue.projectionMatrixInverse);else{let Ke=Et+De,T=Pt+De,M=Se-Tt,K=ze+(we-Tt),he=ye*Pt/T*Ke,Me=Ee*Pt/T*Ke;me.projectionMatrix.makePerspective(M,K,he,Me,Ke,T),me.projectionMatrixInverse.copy(me.projectionMatrix).invert()}}function Be(me,Ue){Ue===null?me.matrixWorld.copy(me.matrix):me.matrixWorld.multiplyMatrices(Ue.matrixWorld,me.matrix),me.matrixWorldInverse.copy(me.matrixWorld).invert()}this.updateCamera=function(me){if(s===null)return;let Ue=me.near,ft=me.far;S.texture!==null&&(S.depthNear>0&&(Ue=S.depthNear),S.depthFar>0&&(ft=S.depthFar)),w.near=Y.near=k.near=Ue,w.far=Y.far=k.far=ft,(P!==w.near||pe!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,pe=w.far),k.layers.mask=me.layers.mask|2,Y.layers.mask=me.layers.mask|4,w.layers.mask=k.layers.mask|Y.layers.mask;let we=me.parent,st=w.cameras;Be(w,we);for(let pt=0;pt<st.length;pt++)Be(st[pt],we);st.length===2?ne(w,k,Y):w.projectionMatrix.copy(k.projectionMatrix),Oe(me,w,we)};function Oe(me,Ue,ft){ft===null?me.matrix.copy(Ue.matrixWorld):(me.matrix.copy(ft.matrixWorld),me.matrix.invert(),me.matrix.multiply(Ue.matrixWorld)),me.matrix.decompose(me.position,me.quaternion,me.scale),me.updateMatrixWorld(!0),me.projectionMatrix.copy(Ue.projectionMatrix),me.projectionMatrixInverse.copy(Ue.projectionMatrixInverse),me.isPerspectiveCamera&&(me.fov=Ac*2*Math.atan(1/me.projectionMatrix.elements[5]),me.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(me){l=me,d!==null&&(d.fixedFoveation=me),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=me)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let at=null;function zt(me,Ue){if(h=Ue.getViewerPose(u||a),_=Ue,h!==null){let ft=h.views;f!==null&&(e.setRenderTargetFramebuffer(D,f.framebuffer),e.setRenderTarget(D));let we=!1;ft.length!==w.cameras.length&&(w.cameras.length=0,we=!0);for(let pt=0;pt<ft.length;pt++){let Et=ft[pt],Pt=null;if(f!==null)Pt=f.getViewport(Et);else{let Ee=m.getViewSubImage(d,Et);Pt=Ee.viewport,pt===0&&(e.setRenderTargetTextures(D,Ee.colorTexture,d.ignoreDepthValues?void 0:Ee.depthStencilTexture),e.setRenderTarget(D))}let ye=R[pt];ye===void 0&&(ye=new Mi,ye.layers.enable(pt),ye.viewport=new _n,R[pt]=ye),ye.matrix.fromArray(Et.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Et.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),pt===0&&(w.matrix.copy(ye.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),we===!0&&w.cameras.push(ye)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")){let pt=m.getDepthInformation(ft[0]);pt&&pt.isValid&&pt.texture&&S.init(e,pt,s.renderState)}}for(let ft=0;ft<A.length;ft++){let we=E[ft],st=A[ft];we!==null&&st!==void 0&&st.update(we,Ue,u||a)}at&&at(me,Ue),Ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ue}),_=null}let ln=new P0;ln.setAnimationLoop(zt),this.setAnimationLoop=function(me){at=me},this.dispose=function(){}}},aa=new es,eM=new Fn;function tM(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,md(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,D,A,E){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(v,g):g.isMeshToonMaterial?(r(v,g),m(v,g)):g.isMeshPhongMaterial?(r(v,g),h(v,g)):g.isMeshStandardMaterial?(r(v,g),d(v,g),g.isMeshPhysicalMaterial&&f(v,g,E)):g.isMeshMatcapMaterial?(r(v,g),_(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),S(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,D,A):g.isSpriteMaterial?u(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===gi&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===gi&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let D=e.get(g),A=D.envMap,E=D.envMapRotation;A&&(v.envMap.value=A,aa.copy(E),aa.x*=-1,aa.y*=-1,aa.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(aa.y*=-1,aa.z*=-1),v.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(aa)),v.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,D,A){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*D,v.scale.value=A*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function m(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function d(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function f(v,g,D){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gi&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=D.texture,v.transmissionSamplerSize.value.set(D.width,D.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,g){g.matcap&&(v.matcap.value=g.matcap)}function S(v,g){let D=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(D.matrixWorld),v.nearDistance.value=D.shadow.camera.near,v.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nM(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(D,A){let E=A.program;n.uniformBlockBinding(D,E)}function u(D,A){let E=s[D.id];E===void 0&&(_(D),E=h(D),s[D.id]=E,D.addEventListener("dispose",v));let V=A.program;n.updateUBOMapping(D,V);let B=e.render.frame;r[D.id]!==B&&(d(D),r[D.id]=B)}function h(D){let A=m();D.__bindingPointIndex=A;let E=i.createBuffer(),V=D.__size,B=D.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,V,B),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,E),E}function m(){for(let D=0;D<o;D++)if(a.indexOf(D)===-1)return a.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(D){let A=s[D.id],E=D.uniforms,V=D.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let B=0,k=E.length;B<k;B++){let Y=Array.isArray(E[B])?E[B]:[E[B]];for(let R=0,w=Y.length;R<w;R++){let P=Y[R];if(f(P,B,R,V)===!0){let pe=P.__offset,re=Array.isArray(P.value)?P.value:[P.value],oe=0;for(let xe=0;xe<re.length;xe++){let Z=re[xe],Re=S(Z);typeof Z=="number"||typeof Z=="boolean"?(P.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,pe+oe,P.__data)):Z.isMatrix3?(P.__data[0]=Z.elements[0],P.__data[1]=Z.elements[1],P.__data[2]=Z.elements[2],P.__data[3]=0,P.__data[4]=Z.elements[3],P.__data[5]=Z.elements[4],P.__data[6]=Z.elements[5],P.__data[7]=0,P.__data[8]=Z.elements[6],P.__data[9]=Z.elements[7],P.__data[10]=Z.elements[8],P.__data[11]=0):(Z.toArray(P.__data,oe),oe+=Re.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,pe,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(D,A,E,V){let B=D.value,k=A+"_"+E;if(V[k]===void 0)return typeof B=="number"||typeof B=="boolean"?V[k]=B:V[k]=B.clone(),!0;{let Y=V[k];if(typeof B=="number"||typeof B=="boolean"){if(Y!==B)return V[k]=B,!0}else if(Y.equals(B)===!1)return Y.copy(B),!0}return!1}function _(D){let A=D.uniforms,E=0,V=16;for(let k=0,Y=A.length;k<Y;k++){let R=Array.isArray(A[k])?A[k]:[A[k]];for(let w=0,P=R.length;w<P;w++){let pe=R[w],re=Array.isArray(pe.value)?pe.value:[pe.value];for(let oe=0,xe=re.length;oe<xe;oe++){let Z=re[oe],Re=S(Z),ne=E%V,Be=ne%Re.boundary,Oe=ne+Be;E+=Be,Oe!==0&&V-Oe<Re.storage&&(E+=V-Oe),pe.__data=new Float32Array(Re.storage/Float32Array.BYTES_PER_ELEMENT),pe.__offset=E,E+=Re.storage}}}let B=E%V;return B>0&&(E+=V-B),D.__size=E,D.__cache={},this}function S(D){let A={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(A.boundary=4,A.storage=4):D.isVector2?(A.boundary=8,A.storage=8):D.isVector3||D.isColor?(A.boundary=16,A.storage=12):D.isVector4?(A.boundary=16,A.storage=16):D.isMatrix3?(A.boundary=48,A.storage=48):D.isMatrix4?(A.boundary=64,A.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),A}function v(D){let A=D.target;A.removeEventListener("dispose",v);let E=a.indexOf(A.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let D in s)i.deleteBuffer(s[D]);a=[],s={},r={}}return{bind:l,update:u,dispose:g}}var nh=class{constructor(e={}){let{canvas:t=Qm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let _=new Uint32Array(4),S=new Int32Array(4),v=null,g=null,D=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mi,this.toneMapping=Ks,this.toneMappingExposure=1;let E=this,V=!1,B=0,k=0,Y=null,R=-1,w=null,P=new _n,pe=new _n,re=null,oe=new Vt(0),xe=0,Z=t.width,Re=t.height,ne=1,Be=null,Oe=null,at=new _n(0,0,Z,Re),zt=new _n(0,0,Z,Re),ln=!1,me=new Ko,Ue=!1,ft=!1,we=new Fn,st=new Fn,pt=new G,Et=new _n,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Ee(){return Y===null?ne:1}let I=n;function mt(b,W){return t.getContext(b,W)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",qe,!1),I===null){let W="webgl2";if(I=mt(W,b),I===null)throw mt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Se,ze,De,Tt,Ke,T,M,K,he,Me,fe,ut,Ne,nt,Kt,be,Ve,ke,Mt,Qe,en,Gt,yn,z;function Ge(){Se=new _y(I),Se.init(),Gt=new $1(I,Se),ze=new dy(I,Se,e,Gt),De=new Y1(I,Se),ze.reverseDepthBuffer&&d&&De.buffers.depth.setReversed(!0),Tt=new by(I),Ke=new F1,T=new K1(I,Se,De,Ke,ze,Gt,Tt),M=new my(E),K=new xy(E),he=new Cv(I),yn=new hy(I,he),Me=new yy(I,he,Tt,yn),fe=new wy(I,Me,he,Tt),Mt=new Sy(I,ze,T),be=new py(Ke),ut=new U1(E,M,K,Se,ze,yn,be),Ne=new tM(E,Ke),nt=new B1,Kt=new G1(Se),ke=new uy(E,M,K,De,fe,f,l),Ve=new X1(E,fe,ze),z=new nM(I,Tt,ze,De),Qe=new fy(I,Se,Tt),en=new My(I,Se,Tt),Tt.programs=ut.programs,E.capabilities=ze,E.extensions=Se,E.properties=Ke,E.renderLists=nt,E.shadowMap=Ve,E.state=De,E.info=Tt}Ge();let le=new Dd(E,I);this.xr=le,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=Se.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Se.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(b){b!==void 0&&(ne=b,this.setSize(Z,Re,!1))},this.getSize=function(b){return b.set(Z,Re)},this.setSize=function(b,W,te=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=b,Re=W,t.width=Math.floor(b*ne),t.height=Math.floor(W*ne),te===!0&&(t.style.width=b+"px",t.style.height=W+"px"),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(Z*ne,Re*ne).floor()},this.setDrawingBufferSize=function(b,W,te){Z=b,Re=W,ne=te,t.width=Math.floor(b*te),t.height=Math.floor(W*te),this.setViewport(0,0,b,W)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(at)},this.setViewport=function(b,W,te,j){b.isVector4?at.set(b.x,b.y,b.z,b.w):at.set(b,W,te,j),De.viewport(P.copy(at).multiplyScalar(ne).round())},this.getScissor=function(b){return b.copy(zt)},this.setScissor=function(b,W,te,j){b.isVector4?zt.set(b.x,b.y,b.z,b.w):zt.set(b,W,te,j),De.scissor(pe.copy(zt).multiplyScalar(ne).round())},this.getScissorTest=function(){return ln},this.setScissorTest=function(b){De.setScissorTest(ln=b)},this.setOpaqueSort=function(b){Be=b},this.setTransparentSort=function(b){Oe=b},this.getClearColor=function(b){return b.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(b=!0,W=!0,te=!0){let j=0;if(b){let X=!1;if(Y!==null){let Ce=Y.texture.format;X=Ce===wu||Ce===Su||Ce===bu}if(X){let Ce=Y.texture.type,Ye=Ce===As||Ce===Ar||Ce===eo||Ce===na||Ce===yu||Ce===Mu,$e=ke.getClearColor(),ot=ke.getClearAlpha(),gt=$e.r,yt=$e.g,ht=$e.b;Ye?(_[0]=gt,_[1]=yt,_[2]=ht,_[3]=ot,I.clearBufferuiv(I.COLOR,0,_)):(S[0]=gt,S[1]=yt,S[2]=ht,S[3]=ot,I.clearBufferiv(I.COLOR,0,S))}else j|=I.COLOR_BUFFER_BIT}W&&(j|=I.DEPTH_BUFFER_BIT),te&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),ke.dispose(),nt.dispose(),Kt.dispose(),Ke.dispose(),M.dispose(),K.dispose(),fe.dispose(),yn.dispose(),z.dispose(),ut.dispose(),le.dispose(),le.removeEventListener("sessionstart",lo),le.removeEventListener("sessionend",bl),Vn.stop()};function ve(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function We(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;let b=Tt.autoReset,W=Ve.enabled,te=Ve.autoUpdate,j=Ve.needsUpdate,X=Ve.type;Ge(),Tt.autoReset=b,Ve.enabled=W,Ve.autoUpdate=te,Ve.needsUpdate=j,Ve.type=X}function qe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Bt(b){let W=b.target;W.removeEventListener("dispose",Bt),Mn(W)}function Mn(b){Yn(b),Ke.remove(b)}function Yn(b){let W=Ke.get(b).programs;W!==void 0&&(W.forEach(function(te){ut.releaseProgram(te)}),b.isShaderMaterial&&ut.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,te,j,X,Ce){W===null&&(W=Pt);let Ye=X.isMesh&&X.matrixWorld.determinant()<0,$e=ss(b,W,te,j,X);De.setMaterial(j,Ye);let ot=te.index,gt=1;if(j.wireframe===!0){if(ot=Me.getWireframeAttribute(te),ot===void 0)return;gt=2}let yt=te.drawRange,ht=te.attributes.position,Xt=yt.start*gt,un=(yt.start+yt.count)*gt;Ce!==null&&(Xt=Math.max(Xt,Ce.start*gt),un=Math.min(un,(Ce.start+Ce.count)*gt)),ot!==null?(Xt=Math.max(Xt,0),un=Math.min(un,ot.count)):ht!=null&&(Xt=Math.max(Xt,0),un=Math.min(un,ht.count));let Wn=un-Xt;if(Wn<0||Wn===1/0)return;yn.setup(X,j,$e,te,ot);let Pn,Qt=Qe;if(ot!==null&&(Pn=he.get(ot),Qt=en,Qt.setIndex(Pn)),X.isMesh)j.wireframe===!0?(De.setLineWidth(j.wireframeLinewidth*Ee()),Qt.setMode(I.LINES)):Qt.setMode(I.TRIANGLES);else if(X.isLine){let xt=j.linewidth;xt===void 0&&(xt=1),De.setLineWidth(xt*Ee()),X.isLineSegments?Qt.setMode(I.LINES):X.isLineLoop?Qt.setMode(I.LINE_LOOP):Qt.setMode(I.LINE_STRIP)}else X.isPoints?Qt.setMode(I.POINTS):X.isSprite&&Qt.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Qt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))Qt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let xt=X._multiDrawStarts,gn=X._multiDrawCounts,jt=X._multiDrawCount,zi=ot?he.get(ot).bytesPerElement:1,Cs=Ke.get(j).currentProgram.getUniforms();for(let oi=0;oi<jt;oi++)Cs.setValue(I,"_gl_DrawID",oi),Qt.render(xt[oi]/zi,gn[oi])}else if(X.isInstancedMesh)Qt.renderInstances(Xt,Wn,X.count);else if(te.isInstancedBufferGeometry){let xt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,gn=Math.min(te.instanceCount,xt);Qt.renderInstances(Xt,Wn,gn)}else Qt.render(Xt,Wn)};function cn(b,W,te){b.transparent===!0&&b.side===si&&b.forceSinglePass===!1?(b.side=gi,b.needsUpdate=!0,bn(b,W,te),b.side=ds,b.needsUpdate=!0,bn(b,W,te),b.side=si):bn(b,W,te)}this.compile=function(b,W,te=null){te===null&&(te=b),g=Kt.get(te),g.init(W),A.push(g),te.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),b!==te&&b.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();let j=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ce=X.material;if(Ce)if(Array.isArray(Ce))for(let Ye=0;Ye<Ce.length;Ye++){let $e=Ce[Ye];cn($e,te,X),j.add($e)}else cn(Ce,te,X),j.add(Ce)}),A.pop(),g=null,j},this.compileAsync=function(b,W,te=null){let j=this.compile(b,W,te);return new Promise(X=>{function Ce(){if(j.forEach(function(Ye){Ke.get(Ye).currentProgram.isReady()&&j.delete(Ye)}),j.size===0){X(b);return}setTimeout(Ce,10)}Se.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Ei=null;function Bi(b){Ei&&Ei(b)}function lo(){Vn.stop()}function bl(){Vn.start()}let Vn=new P0;Vn.setAnimationLoop(Bi),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(b){Ei=b,le.setAnimationLoop(b),b===null?Vn.stop():Vn.start()},le.addEventListener("sessionstart",lo),le.addEventListener("sessionend",bl),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(W),W=le.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,W,Y),g=Kt.get(b,A.length),g.init(W),A.push(g),st.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),me.setFromProjectionMatrix(st),ft=this.localClippingEnabled,Ue=be.init(this.clippingPlanes,ft),v=nt.get(b,D.length),v.init(),D.push(v),le.enabled===!0&&le.isPresenting===!0){let Ce=E.xr.getDepthSensingMesh();Ce!==null&&ca(Ce,W,-1/0,E.sortObjects)}ca(b,W,0,E.sortObjects),v.finish(),E.sortObjects===!0&&v.sort(Be,Oe),ye=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ye&&ke.addToRenderList(v,b),this.info.render.frame++,Ue===!0&&be.beginShadows();let te=g.state.shadowsArray;Ve.render(te,b,W),Ue===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=v.opaque,X=v.transmissive;if(g.setupLights(),W.isArrayCamera){let Ce=W.cameras;if(X.length>0)for(let Ye=0,$e=Ce.length;Ye<$e;Ye++){let ot=Ce[Ye];wl(j,X,b,ot)}ye&&ke.render(b);for(let Ye=0,$e=Ce.length;Ye<$e;Ye++){let ot=Ce[Ye];Sl(v,b,ot,ot.viewport)}}else X.length>0&&wl(j,X,b,W),ye&&ke.render(b),Sl(v,b,W);Y!==null&&(T.updateMultisampleRenderTarget(Y),T.updateRenderTargetMipmap(Y)),b.isScene===!0&&b.onAfterRender(E,b,W),yn.resetDefaultState(),R=-1,w=null,A.pop(),A.length>0?(g=A[A.length-1],Ue===!0&&be.setGlobalState(E.clippingPlanes,g.state.camera)):g=null,D.pop(),D.length>0?v=D[D.length-1]:v=null};function ca(b,W,te,j){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)te=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||me.intersectsSprite(b)){j&&Et.setFromMatrixPosition(b.matrixWorld).applyMatrix4(st);let Ye=fe.update(b),$e=b.material;$e.visible&&v.push(b,Ye,$e,te,Et.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||me.intersectsObject(b))){let Ye=fe.update(b),$e=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Et.copy(b.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),Et.copy(Ye.boundingSphere.center)),Et.applyMatrix4(b.matrixWorld).applyMatrix4(st)),Array.isArray($e)){let ot=Ye.groups;for(let gt=0,yt=ot.length;gt<yt;gt++){let ht=ot[gt],Xt=$e[ht.materialIndex];Xt&&Xt.visible&&v.push(b,Ye,Xt,te,Et.z,ht)}}else $e.visible&&v.push(b,Ye,$e,te,Et.z,null)}}let Ce=b.children;for(let Ye=0,$e=Ce.length;Ye<$e;Ye++)ca(Ce[Ye],W,te,j)}function Sl(b,W,te,j){let X=b.opaque,Ce=b.transmissive,Ye=b.transparent;g.setupLightsView(te),Ue===!0&&be.setGlobalState(E.clippingPlanes,te),j&&De.viewport(P.copy(j)),X.length>0&&Oi(X,W,te),Ce.length>0&&Oi(Ce,W,te),Ye.length>0&&Oi(Ye,W,te),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function wl(b,W,te,j){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[j.id]===void 0&&(g.state.transmissionRenderTarget[j.id]=new ii(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?Pi:As,minFilter:Tr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:an.workingColorSpace}));let Ce=g.state.transmissionRenderTarget[j.id],Ye=j.viewport||P;Ce.setSize(Ye.z,Ye.w);let $e=E.getRenderTarget();E.setRenderTarget(Ce),E.getClearColor(oe),xe=E.getClearAlpha(),xe<1&&E.setClearColor(16777215,.5),E.clear(),ye&&ke.render(te);let ot=E.toneMapping;E.toneMapping=Ks;let gt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),g.setupLightsView(j),Ue===!0&&be.setGlobalState(E.clippingPlanes,j),Oi(b,te,j),T.updateMultisampleRenderTarget(Ce),T.updateRenderTargetMipmap(Ce),Se.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let ht=0,Xt=W.length;ht<Xt;ht++){let un=W[ht],Wn=un.object,Pn=un.geometry,Qt=un.material,xt=un.group;if(Qt.side===si&&Wn.layers.test(j.layers)){let gn=Qt.side;Qt.side=gi,Qt.needsUpdate=!0,ua(Wn,te,j,Pn,Qt,xt),Qt.side=gn,Qt.needsUpdate=!0,yt=!0}}yt===!0&&(T.updateMultisampleRenderTarget(Ce),T.updateRenderTargetMipmap(Ce))}E.setRenderTarget($e),E.setClearColor(oe,xe),gt!==void 0&&(j.viewport=gt),E.toneMapping=ot}function Oi(b,W,te){let j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Ce=b.length;X<Ce;X++){let Ye=b[X],$e=Ye.object,ot=Ye.geometry,gt=j===null?Ye.material:j,yt=Ye.group;$e.layers.test(te.layers)&&ua($e,W,te,ot,gt,yt)}}function ua(b,W,te,j,X,Ce){b.onBeforeRender(E,W,te,j,X,Ce),b.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(E,W,te,j,b,Ce),X.transparent===!0&&X.side===si&&X.forceSinglePass===!1?(X.side=gi,X.needsUpdate=!0,E.renderBufferDirect(te,W,j,X,b,Ce),X.side=ds,X.needsUpdate=!0,E.renderBufferDirect(te,W,j,X,b,Ce),X.side=si):E.renderBufferDirect(te,W,j,X,b,Ce),b.onAfterRender(E,W,te,j,X,Ce)}function bn(b,W,te){W.isScene!==!0&&(W=Pt);let j=Ke.get(b),X=g.state.lights,Ce=g.state.shadowsArray,Ye=X.state.version,$e=ut.getParameters(b,X.state,Ce,W,te),ot=ut.getProgramCacheKey($e),gt=j.programs;j.environment=b.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(b.isMeshStandardMaterial?K:M).get(b.envMap||j.environment),j.envMapRotation=j.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,gt===void 0&&(b.addEventListener("dispose",Bt),gt=new Map,j.programs=gt);let yt=gt.get(ot);if(yt!==void 0){if(j.currentProgram===yt&&j.lightsStateVersion===Ye)return je(b,$e),yt}else $e.uniforms=ut.getUniforms(b),b.onBeforeCompile($e,E),yt=ut.acquireProgram($e,ot),gt.set(ot,yt),j.uniforms=$e.uniforms;let ht=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ht.clippingPlanes=be.uniform),je(b,$e),j.needsLights=vi(b),j.lightsStateVersion=Ye,j.needsLights&&(ht.ambientLightColor.value=X.state.ambient,ht.lightProbe.value=X.state.probe,ht.directionalLights.value=X.state.directional,ht.directionalLightShadows.value=X.state.directionalShadow,ht.spotLights.value=X.state.spot,ht.spotLightShadows.value=X.state.spotShadow,ht.rectAreaLights.value=X.state.rectArea,ht.ltc_1.value=X.state.rectAreaLTC1,ht.ltc_2.value=X.state.rectAreaLTC2,ht.pointLights.value=X.state.point,ht.pointLightShadows.value=X.state.pointShadow,ht.hemisphereLights.value=X.state.hemi,ht.directionalShadowMap.value=X.state.directionalShadowMap,ht.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ht.spotShadowMap.value=X.state.spotShadowMap,ht.spotLightMatrix.value=X.state.spotLightMatrix,ht.spotLightMap.value=X.state.spotLightMap,ht.pointShadowMap.value=X.state.pointShadowMap,ht.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=yt,j.uniformsList=null,yt}function It(b){if(b.uniformsList===null){let W=b.currentProgram.getUniforms();b.uniformsList=so.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function je(b,W){let te=Ke.get(b);te.outputColorSpace=W.outputColorSpace,te.batching=W.batching,te.batchingColor=W.batchingColor,te.instancing=W.instancing,te.instancingColor=W.instancingColor,te.instancingMorph=W.instancingMorph,te.skinning=W.skinning,te.morphTargets=W.morphTargets,te.morphNormals=W.morphNormals,te.morphColors=W.morphColors,te.morphTargetsCount=W.morphTargetsCount,te.numClippingPlanes=W.numClippingPlanes,te.numIntersection=W.numClipIntersection,te.vertexAlphas=W.vertexAlphas,te.vertexTangents=W.vertexTangents,te.toneMapping=W.toneMapping}function ss(b,W,te,j,X){W.isScene!==!0&&(W=Pt),T.resetTextureUnits();let Ce=W.fog,Ye=j.isMeshStandardMaterial?W.environment:null,$e=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Yr,ot=(j.isMeshStandardMaterial?K:M).get(j.envMap||Ye),gt=j.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,yt=!!te.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ht=!!te.morphAttributes.position,Xt=!!te.morphAttributes.normal,un=!!te.morphAttributes.color,Wn=Ks;j.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Wn=E.toneMapping);let Pn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Qt=Pn!==void 0?Pn.length:0,xt=Ke.get(j),gn=g.state.lights;if(Ue===!0&&(ft===!0||b!==w)){let Jn=b===w&&j.id===R;be.setState(j,b,Jn)}let jt=!1;j.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==gn.state.version||xt.outputColorSpace!==$e||X.isBatchedMesh&&xt.batching===!1||!X.isBatchedMesh&&xt.batching===!0||X.isBatchedMesh&&xt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&xt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&xt.instancing===!1||!X.isInstancedMesh&&xt.instancing===!0||X.isSkinnedMesh&&xt.skinning===!1||!X.isSkinnedMesh&&xt.skinning===!0||X.isInstancedMesh&&xt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&xt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&xt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&xt.instancingMorph===!1&&X.morphTexture!==null||xt.envMap!==ot||j.fog===!0&&xt.fog!==Ce||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==be.numPlanes||xt.numIntersection!==be.numIntersection)||xt.vertexAlphas!==gt||xt.vertexTangents!==yt||xt.morphTargets!==ht||xt.morphNormals!==Xt||xt.morphColors!==un||xt.toneMapping!==Wn||xt.morphTargetsCount!==Qt)&&(jt=!0):(jt=!0,xt.__version=j.version);let zi=xt.currentProgram;jt===!0&&(zi=bn(j,W,X));let Cs=!1,oi=!1,In=!1,Te=zi.getUniforms(),Tn=xt.uniforms;if(De.useProgram(zi.program)&&(Cs=!0,oi=!0,In=!0),j.id!==R&&(R=j.id,oi=!0),Cs||w!==b){De.buffers.depth.getReversed()?(we.copy(b.projectionMatrix),e0(we),t0(we),Te.setValue(I,"projectionMatrix",we)):Te.setValue(I,"projectionMatrix",b.projectionMatrix),Te.setValue(I,"viewMatrix",b.matrixWorldInverse);let Qn=Te.map.cameraPosition;Qn!==void 0&&Qn.setValue(I,pt.setFromMatrixPosition(b.matrixWorld)),ze.logarithmicDepthBuffer&&Te.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Te.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,oi=!0,In=!0)}if(X.isSkinnedMesh){Te.setOptional(I,X,"bindMatrix"),Te.setOptional(I,X,"bindMatrixInverse");let Jn=X.skeleton;Jn&&(Jn.boneTexture===null&&Jn.computeBoneTexture(),Te.setValue(I,"boneTexture",Jn.boneTexture,T))}X.isBatchedMesh&&(Te.setOptional(I,X,"batchingTexture"),Te.setValue(I,"batchingTexture",X._matricesTexture,T),Te.setOptional(I,X,"batchingIdTexture"),Te.setValue(I,"batchingIdTexture",X._indirectTexture,T),Te.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&Te.setValue(I,"batchingColorTexture",X._colorsTexture,T));let Ti=te.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&Mt.update(X,te,zi),(oi||xt.receiveShadow!==X.receiveShadow)&&(xt.receiveShadow=X.receiveShadow,Te.setValue(I,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Tn.envMap.value=ot,Tn.flipEnvMap.value=ot.isCubeTexture&&ot.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(Tn.envMapIntensity.value=W.environmentIntensity),oi&&(Te.setValue(I,"toneMappingExposure",E.toneMappingExposure),xt.needsLights&&Gn(Tn,In),Ce&&j.fog===!0&&Ne.refreshFogUniforms(Tn,Ce),Ne.refreshMaterialUniforms(Tn,j,ne,Re,g.state.transmissionRenderTarget[b.id]),so.upload(I,It(xt),Tn,T)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(so.upload(I,It(xt),Tn,T),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Te.setValue(I,"center",X.center),Te.setValue(I,"modelViewMatrix",X.modelViewMatrix),Te.setValue(I,"normalMatrix",X.normalMatrix),Te.setValue(I,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Jn=j.uniformsGroups;for(let Qn=0,fa=Jn.length;Qn<fa;Qn++){let rs=Jn[Qn];z.update(rs,zi),z.bind(rs,zi)}}return zi}function Gn(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function vi(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(b,W,te){Ke.get(b.texture).__webglTexture=W,Ke.get(b.depthTexture).__webglTexture=te;let j=Ke.get(b);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=te===void 0,j.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,W){let te=Ke.get(b);te.__webglFramebuffer=W,te.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(b,W=0,te=0){Y=b,B=W,k=te;let j=!0,X=null,Ce=!1,Ye=!1;if(b){let ot=Ke.get(b);if(ot.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(I.FRAMEBUFFER,null),j=!1;else if(ot.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(ot.__hasExternalTextures)T.rebindTextures(b,Ke.get(b.texture).__webglTexture,Ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ht=b.depthTexture;if(ot.__boundDepthTexture!==ht){if(ht!==null&&Ke.has(ht)&&(b.width!==ht.image.width||b.height!==ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let gt=b.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(Ye=!0);let yt=Ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(yt[W])?X=yt[W][te]:X=yt[W],Ce=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?X=Ke.get(b).__webglMultisampledFramebuffer:Array.isArray(yt)?X=yt[te]:X=yt,P.copy(b.viewport),pe.copy(b.scissor),re=b.scissorTest}else P.copy(at).multiplyScalar(ne).floor(),pe.copy(zt).multiplyScalar(ne).floor(),re=ln;if(De.bindFramebuffer(I.FRAMEBUFFER,X)&&j&&De.drawBuffers(b,X),De.viewport(P),De.scissor(pe),De.setScissorTest(re),Ce){let ot=Ke.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+W,ot.__webglTexture,te)}else if(Ye){let ot=Ke.get(b.texture),gt=W||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.__webglTexture,te||0,gt)}R=-1},this.readRenderTargetPixels=function(b,W,te,j,X,Ce,Ye){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ye!==void 0&&($e=$e[Ye]),$e){De.bindFramebuffer(I.FRAMEBUFFER,$e);try{let ot=b.texture,gt=ot.format,yt=ot.type;if(!ze.textureFormatReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-j&&te>=0&&te<=b.height-X&&I.readPixels(W,te,j,X,Gt.convert(gt),Gt.convert(yt),Ce)}finally{let ot=Y!==null?Ke.get(Y).__webglFramebuffer:null;De.bindFramebuffer(I.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(b,W,te,j,X,Ce,Ye){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ye!==void 0&&($e=$e[Ye]),$e){let ot=b.texture,gt=ot.format,yt=ot.type;if(!ze.textureFormatReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=b.width-j&&te>=0&&te<=b.height-X){De.bindFramebuffer(I.FRAMEBUFFER,$e);let ht=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ht),I.bufferData(I.PIXEL_PACK_BUFFER,Ce.byteLength,I.STREAM_READ),I.readPixels(W,te,j,X,Gt.convert(gt),Gt.convert(yt),0);let Xt=Y!==null?Ke.get(Y).__webglFramebuffer:null;De.bindFramebuffer(I.FRAMEBUFFER,Xt);let un=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await jm(I,un,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ht),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ce),I.deleteBuffer(ht),I.deleteSync(un),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,W=null,te=0){b.isTexture!==!0&&(ia("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1]);let j=Math.pow(2,-te),X=Math.floor(b.image.width*j),Ce=Math.floor(b.image.height*j),Ye=W!==null?W.x:0,$e=W!==null?W.y:0;T.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,te,0,0,Ye,$e,X,Ce),De.unbindTexture()};let Cr=I.createFramebuffer(),ha=I.createFramebuffer();this.copyTextureToTexture=function(b,W,te=null,j=null,X=0,Ce=null){b.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,b=arguments[1],W=arguments[2],Ce=arguments[3]||0,te=null),Ce===null&&(X!==0?(ia("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=X,X=0):Ce=0);let Ye,$e,ot,gt,yt,ht,Xt,un,Wn,Pn=b.isCompressedTexture?b.mipmaps[Ce]:b.image;if(te!==null)Ye=te.max.x-te.min.x,$e=te.max.y-te.min.y,ot=te.isBox3?te.max.z-te.min.z:1,gt=te.min.x,yt=te.min.y,ht=te.isBox3?te.min.z:0;else{let Ti=Math.pow(2,-X);Ye=Math.floor(Pn.width*Ti),$e=Math.floor(Pn.height*Ti),b.isDataArrayTexture?ot=Pn.depth:b.isData3DTexture?ot=Math.floor(Pn.depth*Ti):ot=1,gt=0,yt=0,ht=0}j!==null?(Xt=j.x,un=j.y,Wn=j.z):(Xt=0,un=0,Wn=0);let Qt=Gt.convert(W.format),xt=Gt.convert(W.type),gn;W.isData3DTexture?(T.setTexture3D(W,0),gn=I.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(T.setTexture2DArray(W,0),gn=I.TEXTURE_2D_ARRAY):(T.setTexture2D(W,0),gn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,W.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,W.unpackAlignment);let jt=I.getParameter(I.UNPACK_ROW_LENGTH),zi=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Cs=I.getParameter(I.UNPACK_SKIP_PIXELS),oi=I.getParameter(I.UNPACK_SKIP_ROWS),In=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Pn.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Pn.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,gt),I.pixelStorei(I.UNPACK_SKIP_ROWS,yt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ht);let Te=b.isDataArrayTexture||b.isData3DTexture,Tn=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){let Ti=Ke.get(b),Jn=Ke.get(W),Qn=Ke.get(Ti.__renderTarget),fa=Ke.get(Jn.__renderTarget);De.bindFramebuffer(I.READ_FRAMEBUFFER,Qn.__webglFramebuffer),De.bindFramebuffer(I.DRAW_FRAMEBUFFER,fa.__webglFramebuffer);for(let rs=0;rs<ot;rs++)Te&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ke.get(b).__webglTexture,X,ht+rs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ke.get(W).__webglTexture,Ce,Wn+rs)),I.blitFramebuffer(gt,yt,Ye,$e,Xt,un,Ye,$e,I.DEPTH_BUFFER_BIT,I.NEAREST);De.bindFramebuffer(I.READ_FRAMEBUFFER,null),De.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||Ke.has(b)){let Ti=Ke.get(b),Jn=Ke.get(W);De.bindFramebuffer(I.READ_FRAMEBUFFER,Cr),De.bindFramebuffer(I.DRAW_FRAMEBUFFER,ha);for(let Qn=0;Qn<ot;Qn++)Te?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ti.__webglTexture,X,ht+Qn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ti.__webglTexture,X),Tn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Jn.__webglTexture,Ce,Wn+Qn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Jn.__webglTexture,Ce),X!==0?I.blitFramebuffer(gt,yt,Ye,$e,Xt,un,Ye,$e,I.COLOR_BUFFER_BIT,I.NEAREST):Tn?I.copyTexSubImage3D(gn,Ce,Xt,un,Wn+Qn,gt,yt,Ye,$e):I.copyTexSubImage2D(gn,Ce,Xt,un,gt,yt,Ye,$e);De.bindFramebuffer(I.READ_FRAMEBUFFER,null),De.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Tn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(gn,Ce,Xt,un,Wn,Ye,$e,ot,Qt,xt,Pn.data):W.isCompressedArrayTexture?I.compressedTexSubImage3D(gn,Ce,Xt,un,Wn,Ye,$e,ot,Qt,Pn.data):I.texSubImage3D(gn,Ce,Xt,un,Wn,Ye,$e,ot,Qt,xt,Pn):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ce,Xt,un,Ye,$e,Qt,xt,Pn.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ce,Xt,un,Pn.width,Pn.height,Qt,Pn.data):I.texSubImage2D(I.TEXTURE_2D,Ce,Xt,un,Ye,$e,Qt,xt,Pn);I.pixelStorei(I.UNPACK_ROW_LENGTH,jt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,zi),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Cs),I.pixelStorei(I.UNPACK_SKIP_ROWS,oi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,In),Ce===0&&W.generateMipmaps&&I.generateMipmap(gn),De.unbindTexture()},this.copyTextureToTexture3D=function(b,W,te=null,j=null,X=0){return b.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,j=arguments[1]||null,b=arguments[2],W=arguments[3],X=arguments[4]||0),ia('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,W,te,j,X)},this.initRenderTarget=function(b){Ke.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),De.unbindTexture()},this.resetState=function(){B=0,k=0,Y=null,De.reset(),yn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ws}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=an._getDrawingBufferColorSpace(e),t.unpackColorSpace=an._getUnpackColorSpace()}};var sh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Zi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},sM=new Qa(-1,1,1,-1,0,1),Fd=class extends wn{constructor(){super(),this.setAttribute("position",new Cn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Cn([0,2,0,0,2,0],2))}},rM=new Fd,Rr=class{constructor(e){this._mesh=new hn(rM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ao=class extends Zi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Js.clone(e.uniforms),this.material=new Wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Rr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ml=class extends Zi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rh=class extends Zi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ah=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Le);this._width=n.width,this._height=n.height,t=new ii(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ao(sh),this.copyPass.material.blending=ps,this.clock=new jr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ml!==void 0&&(a instanceof Ml?n=!0:a instanceof rh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var oh=class extends Zi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Vt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var F0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var oo=class i extends Zi{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Le(e.x,e.y):new Le(256,256),this.clearColor=new Vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ii(r,a,{type:Pi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){let d=new ii(r,a,{type:Pi});d.texture.name="UnrealBloomPass.h"+m,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new ii(r,a,{type:Pi});f.texture.name="UnrealBloomPass.v"+m,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=F0;this.highPassUniforms=Js.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new Le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=sh;this.copyUniforms=Js.clone(h.uniforms),this.blendMaterial=new Wt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Er,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Vt,this.oldClearAlpha=1,this.basic=new $r,this.fsQuad=new Rr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Wt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Le(.5,.5)},direction:{value:new Le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};oo.BlurDirectionX=new Le(1,0);oo.BlurDirectionY=new Le(0,1);var N0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var lh=class extends Zi{constructor(){super();let e=N0;this.uniforms=Js.clone(e.uniforms),this.material=new ll({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Rr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},an.getTransfer(this._outputColorSpace)===mn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===du?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ja&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=G,h=(c,p,x)=>new u(c,p,x),m=Math.PI*2,d=(c,p,x)=>Math.min(x,Math.max(p,c)),f=(c,p,x)=>{let y=d((x-c)/(p-c),0,1);return y*y*(3-2*y)},_=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),S=()=>{let c=0;for(let p=0;p<4;p++)c+=_();return(c-2)*.87},v=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new Vt().setRGB(c[0],c[1],c[2],mi));function g(c,p){c=d(c,0,1)*6;let x=Math.min(5,Math.floor(c));return(p||new Vt).copy(v[x]).lerp(v[x+1],c-x)}let D=new Vt(1,.97,.92),A=c=>1.47+.15*c,E=1.05,V={x:0,z:.34};function B(c){let p=[];for(let x=0;x<3;x++){let y=c+x*m/3;p.push([V.x+E*Math.cos(y),V.z+E*Math.sin(y)])}return p}function k(c,p,x,y,C,H){let q=-(c*x+p*y),O=C/H,$=1-O*O*(1-q*q);if($<0)return null;let ee=O*q-Math.sqrt($);return[O*c+ee*x,O*p+ee*y]}function Y(c,p){let x=B(c),y=-50,C=0,H=1,q=0,O=!1,$=[];for(let ee=0;ee<6;ee++){let ie=null;for(let ge=0;ge<3;ge++){let de=x[ge],_e=x[(ge+1)%3],Fe=_e[0]-de[0],Je=_e[1]-de[1],ct=H*Je-q*Fe;if(Math.abs(ct)<1e-9)continue;let et=((de[0]-y)*Je-(de[1]-C)*Fe)/ct,Ot=((de[0]-y)*q-(de[1]-C)*H)/ct;if(et>1e-6&&Ot>=0&&Ot<=1&&(!ie||et<ie.t)){let tt=Je,_t=-Fe,vt=Math.hypot(tt,_t);tt/=vt,_t/=vt;let rn=(de[0]+_e[0])/2-V.x,fn=(de[1]+_e[1])/2-V.z;tt*rn+_t*fn<0&&(tt=-tt,_t=-_t),ie={t:et,nx:tt,nz:_t,s:Ot,k:ge}}}if(!ie)return null;if(y+=H*ie.t,C+=q*ie.t,$.push([y,C,ie.s,ie.k]),O){let ge=k(H,q,-ie.nx,-ie.nz,p,1);if(ge)return{ein:$[0],aus:[y,C],d:ge};let de=H*ie.nx+q*ie.nz;H-=2*de*ie.nx,q-=2*de*ie.nz}else{let ge=k(H,q,ie.nx,ie.nz,1,p);if(!ge)return null;H=ge[0],q=ge[1],O=!0}}return null}let R=0,w=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let p=Y(c,A(.5));if(!p)continue;let x=Math.atan2(p.d[1],p.d[0]);x>.2&&x<w&&p.ein[2]>.3&&p.ein[2]<.7&&(w=x,R=c)}let P={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},pe=c=>d((c-P.geburt[0])/(P.geburt[1]-P.geburt[0]),0,1),re=P.bruch,oe=P.ideen[1]+8e-4,xe={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},Z=7,Re=l?.4:.25,ne=-22,Be=[28,45],Oe=60,at=-18.5,zt=-4.6,ln=-8.6,me=3.6,Ue=1.1,ft=c=>me*(1-.93*f(ln,zt,c)),we=ne+.8,st=at-.75,pt=st+.3,Et=2.6,Pt=8,ye=1.26,Ee=l?1.4:1.9,I=.55,mt=pt+Et+2.45,Se=c=>mt+c*ye,ze=8.6,De=1,Tt=.35,Ke=1.5,T=9.4,M=1,K=T+(Z-1)*M,he=c=>ze+(c-3)*De,Me=c=>Ke*(c-3)*(c-3)/9,fe=c=>2*Ke*(c-3)/(9*De),ut=c=>T+c*M,Ne=Math.ceil(Oe/Re)+1,nt=Math.ceil((K+2)/Re)+1,Kt=c=>c/(Z-1),be=[];for(let c=0;c<Z;c++)be.push(Y(R,A(Kt(c))));let Ve=be[0].ein[0],ke=[{s:Be[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:Be[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];ke.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=g(c.u)});let Mt=new Float32Array(Z),Qe=l?K+1.05:K+.15;function en(c,p,x){let y=ke[c];return p!==y.leit?0:c===ke.length-1?1-f(y.unten_s+.6,y.unten_s+3,x):1}let Gt=h(),yn=h(),z=[0,0,0,0];function Ge(c,p,x){let y=p.d[1]/p.d[0],C=p.aus[1],H=p.aus[0],q=he(c),O=ut(c),$=2*(H+(q-C)/y)-O,ee=Math.max(O-$,.5),ie=d((x-$)/ee,0,1);return x<=$?(z[0]=C+y*(x-H),z[1]=y):x>=O?(z[0]=q,z[1]=0):(z[0]=C+y*($-H)+y*(x-$-ee*ie*ie*ie*(1-.5*ie)),z[1]=y*(1-ie*ie*(3-2*ie))),z[2]=ie,z[3]=Me(c)*f($,O+1.5,x),z}function le(c,p,x,y,C){let H=x[c],q=f(1.5,6,p),O=(H.aus[0]+H.d[0]*p)*(1-q)+p*q,$=Ge(c,H,O),ee=$[0],ie=$[1],ge=$[2],de=$[3],_e=c===3?0:de/Me(c);y.set(ee,-O,de),C.set(1,ie,fe(c)*_e+.42*Math.sin(Math.PI*ge)).normalize();let Fe=c<Z-1?c+1:c-1;$=Ge(Fe,x[Fe],O);let Je=Math.max(.012,Math.hypot($[0]-ee,$[3]-de)/Math.sqrt(1+ie*ie)*.52),ct=Math.min(Je,Tt)*(1+(c===ke[0].leit?.78:.55)*Mt[c]*f(T-1.2,T-.2,p)),et=1-f(.8,1.15,Je/Tt);for(let _t=0;_t<ke.length;_t++){let vt=ke[_t],rn=_t===ke.length-1;if(p<vt.oben_s-7||!rn&&p>vt.unten_s+6.4)continue;let fn=f(vt.oben_s-7,vt.oben_s-.8,p)*(rn?1:1-f(vt.unten_s+.8,vt.unten_s+6.4,p)),Xe=0,$t=0;for(let Ae=0;Ae<Z;Ae++){let Rt=1+1.4*en(_t,Ae,p);Xe+=Rt,Ae<c&&($t+=Rt)}let kt=1+1.4*en(_t,c,p);Gt.set(ze+(($t+kt/2)/Xe-.5)*vt.b,-p,-.06),y.lerp(Gt,fn),yn.set(1,0,0),C.lerp(yn,fn).normalize(),ct+=(kt/Xe*vt.b/2*1.02-ct)*fn,et=Math.max(et,fn)}let Ot=ke[1].unten_s+.8,tt=d((p-Ot)/(Oe-.15-Ot),0,1);return tt>0&&(y.x+=(ze-y.x)*tt,y.z*=1-tt,ct=Math.max(.012,ct*(1-tt)*(1+1.8*tt))),[ct,et]}let ve=new Float32Array(Ne*Z*4),We=new Float32Array(Ne*Z*4),qe=h(),Bt=h(),Mn=be;function Yn(c,p){Mn=c;for(let x=0;x<Z;x++)for(let y=0;y<p;y++){let C=le(x,y*Re,c,qe,Bt),H=(x*Ne+y)*4;ve[H]=qe.x,ve[H+1]=qe.y,ve[H+2]=qe.z,ve[H+3]=C[0],We[H]=Bt.x,We[H+1]=Bt.y,We[H+2]=Bt.z,We[H+3]=C[1]}}Yn(be,Ne);function cn(c){let p=new Ya(c,Ne,Z,Ni,ns);return p.minFilter=p.magFilter=bi,p.needsUpdate=!0,p}let Ei=cn(ve),Bi=cn(We),lo=!1;function bl(c,p){let[x,y]=ke,C=1-Math.exp(-p*7),H=[f(Qe,Qe+.6,c)*(1-f(x.unten_s+2,x.unten_s+4,c)),f(x.unten_s+5.15,x.unten_s+5.75,c)*(1-f(y.unten_s+2,y.unten_s+4,c))],q=!1;[x.leit,y.leit].forEach((O,$)=>{let ee=Mt[O]+(H[$]-Mt[O])*C;Math.abs(H[$]-ee)<.002&&(ee=H[$]),ee!==Mt[O]&&(Mt[O]=ee,q=!0)}),je.uLeitA.value=Mt[x.leit],je.uLeitB.value=Mt[y.leit],(q||!lo)&&(lo=!0,Yn(Mn,Ne),Ei.needsUpdate=!0,Bi.needsUpdate=!0)}let Vn=new nh({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),ca=window.devicePixelRatio||1,Sl=Math.min(ca,l?1.5:2),wl=Math.min(ca,l?1:1.25),Oi=(function(){let c=[Sl];[1.5,1.25,1].forEach(y=>{y<c[c.length-1]-.01&&y>=wl-.01&&c.push(y)});let p=c.map(y=>({pr:y,schein:1,menge:1})),x=c[c.length-1];return p.push({pr:x,schein:.62,menge:1},{pr:x,schein:.62,menge:.55}),p})(),ua=1;Vn.setPixelRatio(Oi[0].pr),Vn.setClearColor(0,1);let bn=new Yo,It=new Mi(45,1,.05,300),je={uFront:{value:ne},uZeit:{value:0},uMaus:{value:new Le(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:v},tC:{value:Ei},tB:{value:Bi},uWelle0:{value:new _n(0,0,0,-99)},uWelle1:{value:new _n(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new _n(0,22,0,0)},uStrahlL:{value:new _n(0,0,0,0)},uRingL:{value:new _n(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},ss=(c,p)=>{let x={};return c.forEach(y=>{x[y]=je[y]}),Object.assign(x,p||{})},Gn={blending:Er,depthWrite:!1,depthTest:!1,transparent:!0},vi=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Cr=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,ha=`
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
      return mix(scharf, unscharf, w); }`,W=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${Ne}.0; const float NB = ${Z}.0; const float DS = ${Re.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${ke[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${ke[1].leit}.0))) * uLeitB) * smoothstep(${(T-1.2).toFixed(2)}, ${(T-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(T-1.2).toFixed(2)}, ${(T-.2).toFixed(2)}, s); }`;(function(){let c=Z*Ne*2,p=new Float32Array(c),x=new Float32Array(c),y=new Float32Array(c),C=[];for(let tt=0,_t=0;tt<Z;tt++)for(let vt=0;vt<Ne;vt++)for(let rn=0;rn<2;rn++,_t++)p[_t]=vt*Re,x[_t]=rn?1:-1,y[_t]=tt;for(let tt=0;tt<Z;tt++)for(let _t=0;_t<Ne-1;_t++){let vt=(tt*Ne+_t)*2;C.push(vt,vt+1,vt+2,vt+1,vt+3,vt+2)}let H=new wn;H.setAttribute("position",new wt(new Float32Array(c*3),3)),H.setAttribute("aS",new wt(p,1)),H.setAttribute("aU",new wt(x,1)),H.setAttribute("aI",new wt(y,1)),H.setIndex(C);let q=new hn(H,new Wt(Object.assign({side:si,uniforms:ss(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:vi+Cr+W+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:vi+`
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
          gl_FragColor = vec4(c, 1.0); }`},Gn)));q.frustumCulled=!1,q.renderOrder=3,bn.add(q),je.bandHell=q.material.uniforms.uHell;let O=l?900:2600,$=O*2,ee=new Float32Array($),ie=new Float32Array($),ge=new Float32Array($),de=new Float32Array($),_e=new Float32Array($),Fe=new Float32Array($);for(let tt=0;tt<O;tt++){let _t=Math.floor(_()*Z),vt=_()*Oe,rn=(_()*2-1)*.95,fn=1.6+_()*3.4,Xe=_()*100;for(let $t=0;$t<2;$t++){let kt=tt*2+$t;ee[kt]=_t,ie[kt]=vt,ge[kt]=rn,de[kt]=fn,_e[kt]=Xe,Fe[kt]=$t}}let Je=new wn;Je.setAttribute("position",new wt(new Float32Array($*3),3)),[["aI",ee],["aS0",ie],["aU",ge],["aV",de],["aK",_e],["aEnde",Fe]].forEach(tt=>Je.setAttribute(tt[0],new wt(tt[1],1)));let ct=tt=>new Wt(Object.assign({uniforms:ss(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:vi+Cr+W+ha+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Oe.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${tt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:tt?b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},Gn)),et=new Ys(Je,ct(!1)),Ot=new br(Je,ct(!0));et.frustumCulled=Ot.frustumCulled=!1,et.renderOrder=Ot.renderOrder=4,bn.add(et,Ot),je.flussGroesse=Ot.material.uniforms.uGroesse})();let te=(function(){let c=l?240:420,p=c*2,x=new Float32Array(p),y=new Float32Array(p),C=[],H=pt-.3,q=Ve+.02;for(let ie=0;ie<c;ie++)for(let ge=0;ge<2;ge++)x[ie*2+ge]=H+(q-H)*ie/(c-1),y[ie*2+ge]=ge?1:-1;for(let ie=0;ie<c-1;ie++){let ge=ie*2;C.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let O=new wn;O.setAttribute("position",new wt(new Float32Array(p*3),3)),O.setAttribute("aS",new wt(x,1)),O.setAttribute("aSeite",new wt(y,1)),O.setIndex(C);let $=[];for(let ie=0;ie<Pt;ie++)$.push(new _n(99,0,99,0));let ee=new hn(O,new Wt(Object.assign({side:si,uniforms:ss(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:$}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:vi+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Pt}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Pt}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},Gn)));return ee.frustumCulled=!1,ee.renderOrder=6,ee.visible=!1,bn.add(ee),ee})(),j=.46,X=h(1,0,0),Ce=h(0,Math.sin(j),-Math.cos(j)),Ye=h(0,Math.cos(j),Math.sin(j)),$e=l?.7:1.02,ot=.085,gt=new hn(new Fi(2*$e+1.8,2*$e+1.8),new Wt(Object.assign({side:si,uniforms:{uZeit:je.uZeit,uR:{value:$e},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:$e+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:vi+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},Gn)));gt.rotation.x=-Math.PI/2+j,gt.renderOrder=5,gt.frustumCulled=!1,gt.visible=!1,bn.add(gt);let yt=new hn(new Fi(1,1),new Wt(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Gn)));yt.renderOrder=11,yt.frustumCulled=!1,yt.visible=!1,bn.add(yt);let ht=new hn(new Fi(16,16),new Wt(Object.assign({side:si,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},Gn)));ht.rotation.x=-Math.PI/2+j,ht.renderOrder=8,ht.frustumCulled=!1,ht.visible=!1,bn.add(ht);let Xt=xe.linie.map((c,p)=>({text:c,j:p,seite:p%2?-1:1,p:[h(),h(),h(),h()],z:new _n,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),un=(function(){let c=l?56:90,p=Pt*c*2,x=new Float32Array(p),y=new Float32Array(p),C=new Float32Array(p),H=[];for(let ee=0,ie=0;ee<Pt;ee++)for(let ge=0;ge<c;ge++)for(let de=0;de<2;de++,ie++)x[ie]=ee,y[ie]=ge/(c-1),C[ie]=de?1:-1;for(let ee=0;ee<Pt;ee++)for(let ie=0;ie<c-1;ie++){let ge=(ee*c+ie)*2;H.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let q=new wn;q.setAttribute("position",new wt(new Float32Array(p*3),3)),q.setAttribute("aJ",new wt(x,1)),q.setAttribute("aT",new wt(y,1)),q.setAttribute("aSeite",new wt(C,1)),q.setIndex(H);let O=ee=>Xt.map(ie=>ie.p[ee]),$=new hn(q,new Wt(Object.assign({side:si,uniforms:ss(["uFront","uZeit"],{uP0:{value:O(0)},uP1:{value:O(1)},uP2:{value:O(2)},uP3:{value:O(3)},uZ:{value:Xt.map(ee=>ee.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${Pt}]; uniform vec3 uP1[${Pt}]; uniform vec3 uP2[${Pt}]; uniform vec3 uP3[${Pt}]; uniform vec4 uZ[${Pt}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:vi+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},Gn)));return $.frustumCulled=!1,$.renderOrder=6,$.visible=!1,bn.add($),$})();function Wn(c,p,x){let y=1-p,[C,H,q,O]=c.p;return x.set(y*y*y*C.x+3*y*y*p*H.x+3*y*p*p*q.x+p*p*p*O.x,y*y*y*C.y+3*y*y*p*H.y+3*y*p*p*q.y+p*p*p*O.y,y*y*y*C.z+3*y*y*p*H.z+3*y*p*p*q.z+p*p*p*O.z)}function Pn(c){Xt.forEach(function(p,x){let y=Se(x),C=(c?.98:1.5)+(c?.1:.2)*(x*7%3)/2,H=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][x]*(c?.45:1),q=(c?1.75:2.05)+.14*(x*5%3),[O,$,ee,ie]=p.p;ie.set(0,-(y-I),0),O.set(p.seite*C,ie.y+q,H),$.set(O.x*.42,O.y-.22,O.z*.42),ee.copy(ie),ee.y+=.95})}let Qt=uh();Qt.visible=!1;let xt=l?8:16,gn=14,jt=(function(){let c=xt*(gn+1)*2,p=new Float32Array(c*3),x=new Float32Array(c*3),y=new Float32Array(c),C=new Float32Array(c),H=new Float32Array(c),q=new Float32Array(c),O=[];for(let ge=0;ge<xt;ge++)for(let de=0;de<=gn;de++)for(let _e=0;_e<2;_e++){let Fe=(ge*(gn+1)+de)*2+_e;y[Fe]=_e?1:-1,C[Fe]=de/gn}for(let ge=0;ge<xt;ge++)for(let de=0;de<gn;de++){let _e=(ge*(gn+1)+de)*2;O.push(_e,_e+1,_e+2,_e+1,_e+3,_e+2)}let $=new wn;$.setAttribute("position",new wt(p,3).setUsage(is)),$.setAttribute("aTan",new wt(x,3).setUsage(is)),$.setAttribute("aSeite",new wt(y,1)),$.setAttribute("aK",new wt(C,1)),$.setAttribute("aA",new wt(H,1).setUsage(is)),$.setAttribute("aB",new wt(q,1).setUsage(is)),$.setIndex(O);let ee=new hn($,new Wt(Object.assign({side:si,uniforms:ss(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},Gn)));ee.frustumCulled=!1,ee.renderOrder=7,ee.visible=!1,bn.add(ee);let ie=[];for(let ge=xt-1;ge>=0;ge--)ie.push(ge);return{m:ee,g:$,pos:p,tan:x,aa:H,bb:q,frei:ie}})();function zi(){return jt.frei.length?jt.frei.pop():-1}function Cs(c){c.schweif>=0&&(jt.frei.push(c.schweif),c.schweif=-1)}let oi=[-1,-.9,1.5,1.6],In=l?88:156,Te=[],Tn=new wn,Ti=new Float32Array(In*6),Jn=new Float32Array(In*2),Qn=new Float32Array(In*2),fa=new Float32Array(In*2),rs=new Float32Array(In*2);(function(){let c=xe.ideen,p=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],x=[.24,.36,.48,.9],y=0,C=0;for(let q=0;q<In;q++){let O=(q+_()*.8)/In,$=!1,ee=O<.55?.26+.58*O/.55:.84+.145*(O-.55)/.45,ie,ge,de;if($)ie=p[q][0],ge=p[q][1],de=p[q][2];else{let $t=_()*m,kt=(.55+.45*_())*(.85+.75*ee);ie=Math.cos($t)*kt*(l?1:1.3),ge=Math.sin($t)*kt*(l?1.5:1),ge<.12&&(ge=.12+(.12-ge)*.7),de=S()*1}let _e=ee-.25*_()*_(),Fe=_()*m,Je=Math.acos(_()*2-1),ct=(l?1.3:1.75)+Math.pow(_(),.8)*(l?1.25:2.15),et=h(Math.sin(Je)*Math.cos(Fe)*ct*(l?.85:1.25),Math.cos(Je)*ct,Math.sin(Je)*Math.sin(Fe)*ct);et.y<0?et.y*=.4:l&&(et.y*=1.4);let Ot="",tt=ee>.84?.1+.04*_():.14+.04*_(),_t=_()*100,vt=_(),rn=Math.pow(_(),2.6),fn=.62+.45*vt+1*rn,Xe=.42+1.9*rn;Te.push({g:ee,auf:Math.max(0,ee-_e),reise:tt,ab:h(ie,ge,de),heim:h(),weit:et,k:_t,gr:fn,hell:Xe,text:Ot,versteckt:!$,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),fa[q*2+1]=1}Te.forEach(function(q){let O=q.k*.6180339%1;q.geb=d(Math.min(.74*O,.06+1.5*(q.g-q.reise)-.1),0,.74)}),Tn.setAttribute("position",new wt(Ti,3).setUsage(is)),Tn.setAttribute("aA",new wt(Jn,1).setUsage(is)),Tn.setAttribute("aG",new wt(Qn,1)),Tn.setAttribute("aEnde",new wt(fa,1)),Tn.setAttribute("aS",new wt(rs,1).setUsage(is));for(let q=0;q<In;q++)Qn[q*2]=Qn[q*2+1]=Te[q].gr;let H=new Float32Array(In*2);for(let q=0;q<In;q++)H[q*2]=H[q*2+1]=Te[q].k;Tn.setAttribute("aK",new wt(H,1))})();let ch=(function(){let c=y=>new Wt(Object.assign({uniforms:ss(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:vi+Cr+ha+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${y?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${y?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:y?b+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},Gn)),p=new br(Tn,c(!0)),x=new Ys(Tn,c(!1));return p.frustumCulled=x.frustumCulled=!1,p.renderOrder=x.renderOrder=7,bn.add(p,x),je.ideenGroesse=p.material.uniforms.uGroesse,{punkte:p,striche:x}})(),da=(function(){let c=l?3200:8200,p=new Float32Array(c*3),x=new Float32Array(c),y=new Float32Array(c),C=new Float32Array(c);for(let ie=0;ie<c;ie++){let ge=ne-12+_()*(Oe-ne+26),de=ge<3,_e=(de?5.2:5)+Math.pow(_(),.65)*17,Fe=_()*m;de&&Math.sin(Fe)*_e>1.2&&(Fe=-Fe),p.set([Math.cos(Fe)*_e+ze*f(1,9,ge),-ge,Math.sin(Fe)*_e],ie*3),x[ie]=_()*100,y[ie]=(.2+_()*.42)*(1+1.6*f(0,Oe,ge)),C[ie]=ge<0?0:f(0,20,ge)*(_()<.55?1:0)}let H=new wn;H.setAttribute("position",new wt(p,3)),H.setAttribute("aK",new wt(x,1)),H.setAttribute("aH",new wt(y,1)),H.setAttribute("aF",new wt(C,1));let q={value:1},O=()=>{let ie=new br(H,new Wt(Object.assign({uniforms:ss(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:q,uDa:{value:1}}),vertexShader:vi+Cr+ha+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Gn)));return ie.frustumCulled=!1,ie.renderOrder=1,bn.add(ie),ie},$=O(),ee=O();return ee.visible=!1,je.leereGroesse=q,{a:$,b:ee}})(),co=(function(){let c=l?1300:3400,p=l?8:20,x=l?260:620,y=c+p+x,C=new Float32Array(y*3),H=new Float32Array(y),q=new Float32Array(y),O=new Float32Array(y);for(let _e=0;_e<c;_e++){let Fe=_()<.2,Je=Fe?ne-5+_()*(pt+5-ne+5):ne-3+_()*(Ve+.5-ne+3),ct=Fe?3.8+_()*5.4:.3+3.3*_(),et=_()*m,Ot=Math.cos(et)*ct,tt=Math.sin(et)*ct;tt>.8&&Math.abs(Ot)<2.4&&(tt=-tt),C.set([Ot,-Je,tt],_e*3),H[_e]=_()*100,q[_e]=.35+.9*Math.pow(_(),2.2)}{let _e=(Je,ct)=>{let et=Math.sin(Je*12.9898+ct*78.233)*43758.5453;return et-Math.floor(et)},Fe=(we+st)/2;for(let Je=0;Je<p;Je++){let ct=c+Je,et=_e(Je,1)*2-1,Ot=_e(Je,2)*m,tt=Math.sqrt(1-et*et),_t=4.3+1.2*_e(Je,3),vt=tt*Math.cos(Ot),rn=tt*Math.sin(Ot)*.8,fn=et;fn>.55&&(fn=-fn),C.set([vt*_t,-Fe+rn*_t,fn*_t],ct*3),H[ct]=_e(Je,4)*100,q[ct]=4+3*_e(Je,5)}for(let Je=0;Je<x;Je++){let ct=c+p+Je,et=_e(Je,6)*m,Ot=(_e(Je,7)<.7?.17:.5)*Math.sqrt(_e(Je,8)),tt=pt+.2+_e(Je,9)*(Ve+.1-pt-.2);C.set([Math.cos(et)*Ot,-tt,Math.sin(et)*Ot],ct*3),H[ct]=_e(Je,10)*100,q[ct]=1,O[ct]=1}}let $=new wn;$.setAttribute("position",new wt(C,3)),$.setAttribute("aK",new wt(H,1)),$.setAttribute("aH",new wt(q,1)),$.setAttribute("aT",new wt(O,1));let ee={value:1},ie=()=>{let _e=new br($,new Wt(Object.assign({uniforms:ss(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:ee,uHell:{value:1}}),vertexShader:vi+Cr+ha+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(j).toFixed(4)}, ${Math.sin(j).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Gn)));return _e.frustumCulled=!1,_e.renderOrder=2,bn.add(_e),_e},ge=ie(),de=ie();return de.visible=!1,je.staubGroesse=ee,{a:ge,b:de}})(),pa=new hn(new ol(150,40,20),new Wt({side:gi,depthWrite:!1,depthTest:!1,blending:Er,transparent:!0,uniforms:ss(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:vi+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));pa.renderOrder=0,pa.frustumCulled=!1,bn.add(pa);function uh(){let c=new hn(new Fi(1,1),new Wt(Object.assign({uniforms:{uZeit:je.uZeit,uSp:je.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Le(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:vi+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Gn)));return c.frustumCulled=!1,c.renderOrder=9,bn.add(c),c}function hh(c,p,x,y,C){let H=c.material.uniforms,q=2*(y*3.2+36);H.uKern.value=x,H.uHof.value=y,H.uPx.value=q,c.position.copy(p),c.scale.setScalar(q*C)}let ma=uh(),El=uh(),Nd=h(ze,-Oe,0),Qs=1,ga=new Es;ga.position.set(V.z,-V.x,0);let va=B(R).map(c=>new Le(c[1]-V.z,-(c[0]-V.x))),Bd=(function(){let c=new $a(va),p=new al(c,{depth:2*Qs-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return p.translate(0,0,-Qs+.07),p.computeVertexNormals(),p})(),Od=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,fh=new ii(4,4,{type:Pi,depthBuffer:!1}),Pr=new Wt({transparent:!0,depthWrite:!1,depthTest:!1,side:ds,uniforms:{tHinter:{value:fh.texture},uAufl:{value:new Le(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new G},uZeit:je.uZeit,uSp:je.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:vi+Od+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),zd=new Wt(Object.assign({side:gi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Od+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},Gn)),uo=new hn(Bd,Pr),dh=new hn(Bd,zd);uo.renderOrder=12,dh.renderOrder=8;let ho=(function(){let c=[],p=[],x=[];for(let O=0;O<3;O++){let $=va[O],ee=va[(O+1)%3];x.push([$.x,$.y,Qs,ee.x,ee.y,Qs])}for(let O=0;O<3;O++){let $=va[O];x.push([$.x,$.y,Qs,$.x,$.y,-Qs])}for(let O=0;O<3;O++){let $=va[O],ee=va[(O+1)%3];x.push([$.x,$.y,-Qs,ee.x,ee.y,-Qs])}let y=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],C=[.18,.36,.54,.7,.7,.7,.82,.91,1];x.forEach((O,$)=>{let ee=$<3?y[$]:$<6?.54:[.7,.8,.9][$-6],ie=$<3?C[$]:$<6?.7:[.8,.9,1][$-6];c.push(...O),p.push(ee,ie)});let H=new wn;H.setAttribute("position",new Cn(c,3)),H.setAttribute("aL",new Cn(p,1));let q=new Ys(H,new Wt(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},Gn)));return q.renderOrder=13,q})();ga.add(dh,uo,ho),bn.add(ga);let xa=new wn,ph=new Float32Array((Z+1)*2*3),mh=new Float32Array((Z+1)*2*3),gh=new Float32Array((Z+1)*2),Tl=new Vt;{let c=[];for(let p=0;p<Z;p++){let x=p*2;c.push(x,x+1,x+2,x+1,x+3,x+2)}xa.setIndex(c);for(let p=0;p<=Z;p++)g((p-.5)/(Z-1),Tl).lerp(D,.35),mh.set([1,.97,.92],p*6),mh.set([Tl.r,Tl.g,Tl.b],p*6+3),gh[p*2]=0,gh[p*2+1]=1}xa.setAttribute("position",new wt(ph,3).setUsage(is)),xa.setAttribute("color",new wt(mh,3)),xa.setAttribute("aD",new wt(gh,1));let fo=new hn(xa,new Wt(Object.assign({side:si,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:je.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},Gn)));fo.frustumCulled=!1,fo.renderOrder=10,bn.add(fo);function kd(c){for(let x=0;x<=Z;x++){let y=c[Math.min(x,Z-1)],C=c[Math.max(x-1,0)],H=(x/Z-.5)*2*.07;ph.set([y.ein[1]+H,-y.ein[0],0],x*6);let q=(y.aus[1]+C.aus[1])/2,O=-(y.aus[0]+C.aus[0])/2,$=x===0?y.aus[1]-(c[1].aus[1]-y.aus[1])*.5:x===Z?C.aus[1]+(C.aus[1]-c[Z-2].aus[1])*.5:q,ee=x===0?-y.aus[0]+(c[1].aus[0]-y.aus[0])*.5:x===Z?-C.aus[0]-(C.aus[0]-c[Z-2].aus[0])*.5:O;ph.set([$,ee,0],x*6+3)}xa.attributes.position.needsUpdate=!0}kd(be),Pr.uniforms.uEin.value.set(be[0].ein[1],-be[0].ein[0],0);let js=h((be[0].aus[1]+be[Z-1].aus[1])/2,-(be[0].aus[0]+be[Z-1].aus[0])/2,0),Ps=new hn(new Fi(15,15),new Wt(Object.assign({uniforms:{uZeit:je.uZeit,uSp:je.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:vi+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},Gn)));Ps.position.copy(js),Ps.frustumCulled=!1,Ps.renderOrder=14,bn.add(Ps);let ms=new hn(new Fi(56,56),new Wt(Object.assign({side:si,uniforms:{uSp:je.uSp,uZeit:je.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:vi+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},Gn)));ms.position.copy(js),ms.frustumCulled=!1,ms.renderOrder=14,bn.add(ms);let Hd=[uo,Ps,ms];function B0(c){let p=[];for(let x=0;x<Z;x++)p.push(Y(c,A(Kt(x)))||be[x]);Yn(p,nt),Ei.needsUpdate=!0,Bi.needsUpdate=!0,kd(p)}let O0=new ul;function vh(c){let p=O0.load(c);return p.colorSpace=mi,p.anisotropy=4,p}let Al=new Ya(new Uint8Array([6,7,10,255]),1,1);Al.needsUpdate=!0,ke.forEach(function(c){let p=new Es;p.position.set(ze,-c.s,0),bn.add(p);let x=new hn(new Fi(c.b,c.h),new Wt({transparent:!0,depthWrite:!1,depthTest:!1,blending:nu,blendSrc:iu,blendDst:Wa,uniforms:{uBild:{value:Al},uBild2:{value:Al},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:je.uZeit,uSp:je.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:vi+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));x.renderOrder=15,x.frustumCulled=!1;let y=new hn(new Fi(c.b+5,c.h+5),new Wt(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new Le(c.b/(c.b+5),c.h/(c.h+5))},uZeit:je.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},Gn)));y.position.z=-.08,y.renderOrder=2,y.frustumCulled=!1,p.add(y,x);let C=new hn(ms.geometry,ms.material.clone());C.position.z=-.12,C.renderOrder=14,C.frustumCulled=!1,C.visible=!1,p.add(C),c.ring=C,c.moment=-99,c.gruppe=p,c.flaeche=x.material.uniforms,c.schein=y.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let Vd=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),_a=[],Rl=0,Cl=0,z0=vh(Vd[0]);ke[0].flaeche.uBild.value=z0;let k0=vh("/assets/img/ref-golf-film.webp");ke[1].flaeche.uBild.value=k0;let Ai=null,po=null;function H0(){Ai||(Ai=document.createElement("video"),Ai.muted=!0,Ai.loop=!0,Ai.playsInline=!0,Ai.setAttribute("playsinline",""),Ai.preload="auto",Ai.src="/assets/img/ref-golf-film.mp4",Ai.addEventListener("playing",function(){po||(po=new $o(Ai),po.colorSpace=mi,ke[1].flaeche.uBild2.value=po)}))}let V0=new ii(4,4,{type:Pi,samples:l?0:4}),Ir=new ah(Vn,V0);Ir.addPass(new oh(bn,It));let ki=new oo(new Le(256,256),.5,.6,.78);Ir.addPass(ki),(function(){let c=[1.36,2.45,3.53,4.6,5.7];ki.separableBlurMaterials.forEach(p=>p.dispose()),ki.separableBlurMaterials=c.map(function(p){let x=Math.ceil(p*3)+1,y=ki.getSeperableBlurMaterial(x),C=[];for(let H=0;H<x;H++)C.push(Math.exp(-.5*H*H/(p*p)));return y.uniforms.gaussianCoefficients.value=C,y}),ki.threshold=.6,ki.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=ki.compositeMaterial;ki.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Le(1,1))};let p=(C,H)=>`bik(blurTexture${C}, vUv, uTexel[${H}])`,x=C=>`texture2D(blurTexture${C}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${x(1)} + bloomFactors[1] * ${l?x(2):p(2,1)} + bloomFactors[2] * ${p(3,2)}
        + bloomFactors[3] * ${p(4,3)} + bloomFactors[4] * ${p(5,4)}); }`,c.needsUpdate=!0;let y=ki.setSize.bind(ki);ki.setSize=function(C,H){y(Math.max(8,Math.round(C*ua)),Math.max(8,Math.round(H*ua))),ki.renderTargetsVertical.forEach((q,O)=>{c.uniforms.uTexel.value[O].set(1/q.width,1/q.height)})}})(),Vn.toneMapping=ja,Vn.toneMappingExposure=1,Ir.addPass(new lh);let xh=new ao({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Ir.addPass(xh);function G0(c){let p=c==="p",x=p?4:8,y=null,C,H,q,O,$,ee,ie,ge,de,_e,Fe,Je=[],ct=!1,et=!1,Ot=!1,tt=0,_t=0;try{ct=sessionStorage.getItem("lw-ton")==="aus"}catch{}let vt=p?.8:.5,rn=()=>ct||Ot?0:vt*(1-.8*tt)*(1-.85*_t),fn=U=>440*Math.pow(2,(U-69)/12),Xe=0,$t=0,kt=0,Ae=0,Rt=0,Lt=0,Yt=0,Hn=0,rt=0;function Ln(U,F){let L=Math.floor(y.sampleRate*U),N=y.createBuffer(2,L,y.sampleRate);for(let J=0;J<2;J++){let Q=N.getChannelData(J);for(let ue=0;ue<L;ue++)Q[ue]=(Math.random()*2-1)*(F?Math.pow(1-ue/L,F):1)}return N}let Dn={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Nn=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],qn=["F","C","Dm","Bb"],$i={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Vi=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],Xn=60/76/4,tn=0,ui=0,Zn="Dm",hi=!0,ls=0,xi=0,Ss=0,Ji=[],Bs=[38,45,50,52,57,62,64,69],Dt=[38,45,50,54,57,62,64,69],dn=[38,45,50,54,57,62,66,69],on=[33,45,52,57,61,64,69,73],Sn=[dn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],on],pn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],ae=0,At=0,Un=0,sn=2.5,En=-1,Bn=0,An=0,fi=0,Ci=0,di=0,vn=0,St=p?Dn.Dm.pad:Bs;function bt(){let U=window.AudioContext||window.webkitAudioContext;if(!U)return!1;y=new U,C=y.createGain(),C.gain.value=0;let F=y.createDynamicsCompressor();F.threshold.value=-16,F.ratio.value=4,F.attack.value=.01,F.release.value=.3,q=y.createAnalyser(),q.fftSize=1024,C.connect(F),F.connect(q),q.connect(y.destination),H=y.createConvolver(),H.buffer=Ln(4.2,2.4);let L=y.createGain();L.gain.value=.55,H.connect(L),L.connect(C),$=y.createBiquadFilter(),$.type="lowpass",$.frequency.value=220,$.Q.value=.4,$.connect(C),$.connect(H),O=y.createGain(),O.gain.value=1,O.connect($),ee=y.createOscillator(),ee.frequency.value=5,ie=y.createGain(),ie.gain.value=0,ee.connect(ie),ie.connect(O.gain),ee.start();for(let Q=0;Q<x;Q++){let ue=y.createGain();ue.gain.value=0,ue.connect(O);let He=[-6,7].map(function(Ct){let Ut=y.createOscillator();return Ut.type="sawtooth",Ut.frequency.value=fn(St[Q]),Ut.detune.value=Ct+(Q-x/2)*1.3,Ut.connect(ue),Ut.start(),Ut}),Ie=y.createOscillator(),it=y.createGain();Ie.frequency.value=.05+Q*.021,it.gain.value=.008,Ie.connect(it),it.connect(ue.gain),Ie.start(),Je.push({g:ue,os:He})}Fe=Ln(2,0);let N=y.createBufferSource();N.buffer=Fe,N.loop=!0,de=y.createBiquadFilter(),de.type="bandpass",de.frequency.value=500,de.Q.value=.7,ge=y.createGain(),ge.gain.value=0,N.connect(de),de.connect(ge),ge.connect(C),ge.connect(H);let J=y.createBiquadFilter();return J.type="highpass",J.frequency.value=4200,_e=y.createGain(),_e.gain.value=0,N.connect(J),J.connect(_e),_e.connect(C),_e.connect(H),N.start(),!0}function dt(U,F,L){St=U,Je.forEach((N,J)=>N.os.forEach(Q=>Q.frequency.setTargetAtTime(fn(U[J]),L,F)))}function se(U,F,L){Je.forEach((N,J)=>N.g.gain.setTargetAtTime(U[J]||0,L,F))}function ce(U,F,L,N,J,Q,ue){if(!et||ct||!(F>0))return;let He=Math.max(y.currentTime,L||0),Ie=fn(U),it=N||1.6,Ct=J||.006,Ut=y.createGain();Ut.gain.setValueAtTime(1e-4,He),Ut.gain.exponentialRampToValueAtTime(F,He+Ct),Ut.gain.exponentialRampToValueAtTime(1e-4,He+Ct+it);let ni=y.createBiquadFilter();ni.type="lowpass",ni.frequency.value=Math.min(9e3,Ie*(Q||4)),ni.Q.value=.3,ni.connect(Ut);let zs=y.createOscillator();zs.type=ue||"triangle",zs.frequency.value=Ie,zs.connect(ni);let cs=y.createOscillator(),Or=y.createGain();cs.type="sine",cs.frequency.value=Ie*2,Or.gain.value=.16,cs.connect(Or),Or.connect(ni);let cf=Ut;if(y.createStereoPanner){let hf=y.createStereoPanner();hf.pan.value=Math.random()-.5,Ut.connect(hf),cf=hf}let uf=y.createGain();uf.gain.value=.55,cf.connect(uf),uf.connect(C),cf.connect(H),zs.start(He),cs.start(He),zs.stop(He+Ct+it+.1),cs.stop(He+Ct+it+.1)}function Pe(U,F,L,N){if(!et||ct||!(F>0))return;let J=Math.max(y.currentTime,L||0),Q=y.createOscillator(),ue=y.createGain();Q.type="sine",Q.frequency.value=fn(U),ue.gain.setValueAtTime(1e-4,J),ue.gain.exponentialRampToValueAtTime(F,J+.012),ue.gain.exponentialRampToValueAtTime(1e-4,J+N),Q.connect(ue),ue.connect(C),Q.start(J),Q.stop(J+N+.1)}function Ht(U,F,L,N,J,Q,ue){if(!et||ct||!(U>0))return;let He=Math.max(y.currentTime,F||0),Ie=ue||.01,it=y.createBufferSource(),Ct=y.createBiquadFilter(),Ut=y.createGain();it.buffer=Fe,it.loop=!0,Ct.type=N,Ct.frequency.value=J,Ct.Q.value=Q||.7,Ut.gain.setValueAtTime(1e-4,He),Ut.gain.exponentialRampToValueAtTime(U,He+Ie),Ut.gain.exponentialRampToValueAtTime(1e-4,He+Ie+L),it.connect(Ct),Ct.connect(Ut),Ut.connect(C),Ut.connect(H),it.start(He),it.stop(He+Ie+L+.1)}function xn(){if(ct||!y&&!bt())return!1;if(y.state==="suspended"&&y.resume(),!et){et=!0,C.gain.setTargetAtTime(rn(),y.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Li(){return Xe<=1?"Dm":Xe===2?"As":Xe===3?Nn[kt]:Xe===4?"Cs":qn[Math.floor(Math.max(0,Ss-1)/2)%4]}function Br(U){let F=ui%16;F===0&&Xe===5&&Ss++;let L=Li();(L!==Zn||hi)&&(Zn=L,hi=!1,dt(Dn[Zn].pad,.012,U));let N=Dn[Zn],J=1-Lt;if(Ji.length){let Q=Ji.shift();ce(Q[0],Q[1],U,Q[2]),Q[3]&&ce(Q[3],Q[1]*.5,U+Xn,Q[2])}else if(ls>0&&Xe<=2){ls--;let Q=d(Math.floor($t*Vi.length)+[0,1,0,2][xi++%4]-1,0,Vi.length-1);ce(Vi[Q],.05+.04*$t,U,1.1)}if(Xe===0)F%8===0&&Math.random()<.5&&ce(N.toene[Math.floor(Math.random()*4)],.04,U,2.6);else if(Xe===1)F%8===0&&!ls&&Math.random()<.5&&ce(N.toene[Math.floor(Math.random()*3)]-12,.04,U,2.4);else if(Xe===2)F%4===0&&ce(F%8?69:57,.03+.05*Rt,U,.9),F%8===0&&Pe(33,.08+.1*Rt,U,.8);else if(Xe===3||Xe===4){(F===0||F===8)&&Pe(N.pad[0]<34?N.pad[0]+12:N.pad[0],.12+.012*kt,U,1.4);let Q=Xe===4&&Ae>.5&&Yt>.2;if(Yt>.06?Q||F%2===0:F%4===0&&Math.random()<.6){let ue=xi++;ce(N.toene[[0,1,2,3,2,1][ue%6]]+(Xe===4&&ue%12>5?12:0),(.028+.03*Yt)*(1+.5*Ae),U,1)}Xe===4&&F%4===0&&Pe(36,.05+.12*Ae,U,.5)}else{(F===0||F===8||F===14)&&Pe(N.pad[0]+12,(F===14?.1:.16)*(.4+.6*J),U,1.3),(F===0||F===8)&&Yt>.05&&Pe(31,.16*Math.min(1,Yt*2)*J,U,.22);let Q=xi++;if((Yt>.06?F%2===0:F%4===0)&&ce(N.toene[[0,2,1,3,2,1,3,2][Q%8]]+(Q%16>7?12:0),(.022+.03*Yt)*(.3+.7*J),U,1.1),F===0||F===8){let ue=$i[Zn];ue&&ce(ue[Math.max(0,Ss-1)%2*2+(F?1:0)],.05*(.5+.5*J),U,2.6,.03,3)}}ui++}function Os(U,F){if(Hn+=U,Hn>.15){Hn=0;let L=Xe===0?240:Xe===1?240+420*$t:Xe===2?700+500*Rt:Xe===3?900+150*kt:Xe===4?2100+1500*Ae:500+2900*(1-.75*Lt),N=Xe<=1?.6+.3*$t:Xe===2?.95:Xe===3?.8+.04*kt:Xe===4?1.1+.2*Ae:1.15-.45*Lt;$.frequency.setTargetAtTime(L+2400*rt,F,.4),se([.1,.085,.075,.065].map(J=>J*N),.6,F)}for(tn<F-.5&&(tn=F+.02);tn<F+.14;)Br(tn),tn+=Xn}function ur(U,F){let L=Xe===4?f(.93,1,Ae):0;if(vn-=U,Xe===5){if(fi+=An,fi>1e3&&vn<=0){fi=0,ae=(ae+1)%Sn.length;let J=1-.7*Lt;Pe(Sn[ae][0]+12,.12*J,F,1.8),ce(Sn[ae][7]+12,.04*J,F,3,.08,3),rt=Math.max(rt,.25*J)}}else fi=0;Xe===5||Xe===3?(Ci+=An,Ci>130&&(Ci=0,ce(St[2+[0,2,1,3,2,4,3,5][di++%8]]+12,(.018+.03*Yt)*(1-.6*Lt)*(Xe===3?.7:1),F,1.8,.02,3))):Ci=0;let N=Xe<=2?Bs:Xe===3?kt>=5?dn:kt>=2?Dt:Bs:Xe===4?on:Sn[ae];if(N!==St&&dt(N,.015,F),Hn+=U,Hn>.12){Hn=0;let J=Xe===2||Xe===4?1:.72+.6*Yt,Q=[.085,.075,.07,.06,.055,.05,.045,.04],ue=Q.map(function(Ie,it){let Ct=Xe===0?it<2?.5:0:Xe===1?it<2?.5+.3*$t:d($t*7-(it-2),0,1)*.9:Xe===2?1+.15*Rt:Xe===3?1+.05*kt:Xe===4?(1.25+.35*Ae)*(1-.75*L):(1.2-.6*Lt)*(it>5?.8:1);return Ie*Ct*J});se(ue,Xe===4?.25:.4,F);let He=Xe===0?200:Xe===1?200+700*$t:Xe===2?950+400*Rt:Xe===3?1100+170*kt:Xe===4?(2400+2200*Ae)*(1-.6*L):600+2200*(1-.7*Lt);$.frequency.setTargetAtTime(He*.6*(.8+.55*Yt)+1300*rt,F,Xe===4?.2:.35),ie.gain.setTargetAtTime(Xe===4?.3*Ae*(1-L):0,F,.2),ee.frequency.setTargetAtTime(5+5*Ae,F,.3),_e.gain.setTargetAtTime(Xe===4?.02*Ae*(1-L):Xe===5?.005*(1-Lt):0,F,.3)}Xe===4&&(Un-=U,Un<=0&&(Un=.62-.36*Ae,Pe(33,(.06+.16*Ae)*(1-L),F,.28))),sn-=U,sn<=0&&Xe!==4&&Xe!==2&&(sn=Xe===5?2+Math.random()*3:3.5+Math.random()*4,ce(St[3+Math.floor(Math.random()*5)]+12,(Xe===5?.028:.018)*(1-.5*Lt),F,3.2,.12,3))}return{start:xn,laeuft:()=>et&&!ct,aus:()=>ct,schalte(){ct=!ct;try{sessionStorage.setItem("lw-ton",ct?"aus":"an")}catch{}return ct?(y&&C.gain.setTargetAtTime(0,y.currentTime,.15),et=!1):xn(),!ct},takt(U,F,L,N,J){if(!et||ct)return;let Q=y.currentTime;Math.abs((J||0)-tt)>.02&&(tt=J||0,Ot||C.gain.setTargetAtTime(rn(),Q,2.2)),Xe=N?5:F<P.ideen[0]?0:F<P.ring[0]?1:F<P.zuend?2:F<P.linie?3:4,F<P.loesungen-.02?kt=0:F>=P.linie&&(kt=8),F<P.ideen[0]?$t=0:F>=P.ring[0]&&($t=1),Ae=f(P.linie,re,F),Rt=f(P.ring[0],P.zuend,F),Lt=f(.84,.97,F);let ue=Math.min(1,Math.abs(L)*9);if(Yt+=(ue-Yt)*(1-Math.exp(-U*4)),rt*=Math.exp(-U*.55),ge.gain.setTargetAtTime(ue*(p?.06:.1),Q,.12),de.frequency.setTargetAtTime(350+ue*1500,Q,.2),!Bn){let He=document.querySelector(".lw-weg");Bn=Math.max(4e3,(He?He.offsetHeight:0)-innerHeight)}An=En<0?0:Math.abs(F-En)*Bn,En=F,p?Os(U,Q):ur(U,Q)},ereignis(U,F){if(!et||ct)return;let L=y.currentTime;if(p)if(U==="idee")$t=d(F,0,1);else if(U==="wunsch"){let N=d(Math.floor($t*Vi.length),0,Vi.length-1);Ht(.05,L,.035,"bandpass",2600,1,.003),ce(Vi[N],.095,L,2.2,.004),ce(Vi[N]+7,.045,L+.09,2.2)}else if(U==="ring")hi=!0,ce(69,.07,L,3,.05),ce(76,.04,L+.1,2.8,.05);else if(U==="enger")Ht(.035,L,1,"bandpass",1400,.8,2.2);else if(U==="zuenden2")Xe=3,kt=0,ui=0,tn=L+.03,hi=!0,Pe(34,.42,L,2.4),Pe(46,.2,L,2),Ht(.1,L,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((N,J)=>ce(N,.07,L+.035*J,3.4)),rt=.4;else if(U==="muendung"){kt=Math.max(kt,Math.min(8,F+1)),hi=!0;let N=Dn[Nn[kt]];ce(N.toene[3]+12,.055,L,2.6,.02),Pe(N.pad[0]<34?N.pad[0]+12:N.pad[0],.14,L,1.6)}else if(U==="bruch")Xe=5,Ss=0,ui=0,tn=L+.03,hi=!0,xi=0,Pe(29,.5,L,3.2),Pe(41,.3,L,2.8),Ht(.12,L,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((N,J)=>ce(N,.075,L+.03*J,4.2)),rt=1;else if(U==="bahn")Ji.length<4&&Ji.push([[65,67,69,72,74,77,81][F%7],.06,2.2]);else if(U==="werk"){let N=Dn[Zn];Pe(N.pad[0]+12,.25,L,2.2),Ht(.05,L,2,"highpass",2500,.5,.25),N.toene.concat([N.toene[0]+12,N.toene[2]+12]).forEach((J,Q)=>ce(J+12,.055,L+.04*Q,3.6)),rt=.5}else U==="welle"?Ji.length<3&&Ji.push([Dn[Zn].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):U==="zuenden"?(ce(74,.09,L,2.6),ce(81,.05,L+.12,2.4)):U==="funke"?(ce(62,.08,L,2.6),ce(69,.06,L+.14,2.6),ce(74,.05,L+.28,2.8)):U==="feld"?(ce(77,.04,L,2.4),ce(81,.03,L+.12,2.4)):U==="tipp"&&ce([72,74,77,79,81,84][F%6],.018,L,.7);else if(U==="idee")$t=d(F,0,1);else if(U==="wunsch"){let N=pn[d(Math.floor($t*pn.length),0,pn.length-1)];Ht(.05,L,.035,"bandpass",2600,1,.003),ce(N,.09,L,2.6,.006,3),ce(N+7,.04,L+.08,2.4,.01,3),O.gain.setTargetAtTime(1.18,L,.03),O.gain.setTargetAtTime(1,L+.09,.22)}else U==="ring"?(ce(69,.05,L,3.6,.45,2.5),ce(76,.03,L+.1,3.4,.5,2.5)):U==="enger"?Ht(.05,L,1,"bandpass",1400,.8,2.2):U==="zuenden2"?(Pe(26,.5,L,2.6),Pe(38,.3,L,2.2),Ht(.14,L,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((N,J)=>ce(N,.05,L+.02*J,4,.15,2.5)),rt=.5):U==="muendung"?(kt=Math.max(kt,Math.min(8,F+1)),ce([62,64,66,69,71,74,76,78][F%8],.055,L,3.2,.18,2.5),Pe(38,.1,L,1.6)):U==="bruch"?(Xe=5,ae=0,At=0,Pe(26,.6,L,3.6),Pe(38,.35,L,3.2),Ht(.07,L,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((N,J)=>ce(N,.05,L+.015*J,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(N=>ce(N[0],.075,L+N[1],N[2],.07,3.5)),rt=1):U==="bahn"?(ae=[0,2,1,3,0,2,3][F%7],vn=2.5,fi=0,Pe(Sn[ae][0]+12,.16,L,2),Ht(.03,L,1.2,"highpass",2200,.5,.15),ce([62,66,69,74,78,81,86][F%7],.06,L,2.8,.05,3),ce(Sn[ae][5]+12,.035,L+.12,2.6,.05,3),rt=Math.max(rt,.4)):U==="werk"?(ae=0,vn=4,fi=0,Pe(26,.42,L,3),Pe(38,.3,L,2.6),Ht(.05,L,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((N,J)=>ce(N,.045,L+.015*J,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(N=>ce(N[0],.06,L+N[1],N[2],.07,3.5)),rt=.8):U==="welle"?ce(St[4+Math.floor(Math.random()*4)]+12,.035,L,2.6,.06,2.5):U==="zuenden"?(ce(74,.06,L,2.8,.02,3),ce(81,.03,L+.1,2.6,.02,3)):U==="funke"?(ce(62,.05,L,3,.05,3),ce(69,.04,L+.15,3,.05,3),ce(74,.035,L+.3,3,.05,3)):U==="feld"?(ce(74,.03,L,2.4,.03,3),ce(81,.02,L+.12,2.4,.03,3)):U==="tipp"&&ce([74,76,78,81,83,86][F%6],.014,L,.7,.02,2.5)},ducke(U){Ot=U,y&&et&&C.gain.setTargetAtTime(rn(),y.currentTime,U?.25:.8)},pegel(){if(!q)return 0;let U=new Float32Array(q.fftSize);q.getFloatTimeDomainData(U);let F=0;for(let L=0;L<U.length;L++)F+=U[L]*U[L];return Math.sqrt(F/U.length)},zustand(){return y?y.state:"keiner"},leiser(){return tt},stille(U){Math.abs(U-_t)<.01||(_t=U,y&&et&&!Ot&&C.gain.setTargetAtTime(rn(),y.currentTime,.6))},stilleWert(){return _t}}}let Zt=r==="p"||r==="q"?G0(r):(function(c){let p=null,x,y,C,H,q=[],O,$,ee=!1,ie=!1,ge=!1,de=0,_e=0,Fe=0,Je=0,ct=1.5;try{ee=sessionStorage.getItem("lw-ton")==="aus"}catch{}let et=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],Ot=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],tt=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],_t=0,vt=null,rn=-1,fn=null,Xe=null,$t=0,kt=c==="r"||c==="s",Ae=.55,Rt=0,Lt=()=>ee||ge?0:Ae*(1-.8*de)*(1-.85*Rt)*(1-.75*$t);function Yt(U,F){let L=Math.floor(p.sampleRate*U),N=p.createBuffer(2,L,p.sampleRate);for(let J=0;J<2;J++){let Q=N.getChannelData(J);for(let ue=0;ue<L;ue++)Q[ue]=(Math.random()*2-1)*(F?Math.pow(1-ue/L,F):1)}return N}function Hn(){let U=window.AudioContext||window.webkitAudioContext;if(!U)return!1;p=new U,x=p.createGain(),x.gain.value=0;let F=p.createDynamicsCompressor();F.threshold.value=-16,F.ratio.value=4,F.attack.value=.01,F.release.value=.3,H=p.createAnalyser(),H.fftSize=1024,x.connect(F),F.connect(H),H.connect(p.destination),C=p.createConvolver(),C.buffer=Yt(3.8,2.6);let L=p.createGain();L.gain.value=.6,C.connect(L),L.connect(x),y=p.createBiquadFilter(),y.type="lowpass",y.frequency.value=230,y.Q.value=.5,y.connect(x),y.connect(C),et[0].forEach(function(J,Q){let ue=p.createGain();ue.gain.value=0,ue.connect(y);let He=[-7,6].map(function(Ct){let Ut=p.createOscillator();return Ut.type="sawtooth",Ut.frequency.value=J,Ut.detune.value=Ct+(Q-2)*1.5,Ut.connect(ue),Ut.start(),Ut}),Ie=p.createOscillator(),it=p.createGain();Ie.frequency.value=.05+Q*.023,it.gain.value=.012,Ie.connect(it),it.connect(ue.gain),Ie.start(),q.push({g:ue,os:He})});let N=p.createBufferSource();return N.buffer=Yt(2,0),N.loop=!0,$=p.createBiquadFilter(),$.type="bandpass",$.frequency.value=500,$.Q.value=.7,O=p.createGain(),O.gain.value=0,N.connect($),$.connect(O),O.connect(x),O.connect(C),N.start(),vt=Yt(.05,1.5),kt&&(fn=Yt(.3,2),Xe=Yt(2,0)),!0}function rt(U,F,L,N){if(!ie||ee)return;let J=p.currentTime+(L||0),Q=N||2.4,ue=p.createGain();ue.gain.setValueAtTime(0,J),ue.gain.linearRampToValueAtTime(F,J+.008),ue.gain.exponentialRampToValueAtTime(1e-4,J+Q);let He=p.createOscillator();He.type="sine",He.frequency.value=U,He.connect(ue);let Ie=p.createOscillator(),it=p.createGain();Ie.type="sine",Ie.frequency.value=U*2.76,it.gain.value=.22,Ie.connect(it),it.connect(ue);let Ct=ue;if(p.createStereoPanner){let ni=p.createStereoPanner();ni.pan.value=Math.random()*1.4-.7,ue.connect(ni),Ct=ni}let Ut=p.createGain();Ut.gain.value=.45,Ct.connect(Ut),Ut.connect(x),Ct.connect(C),He.start(J),Ie.start(J),He.stop(J+Q+.1),Ie.stop(J+Q+.1)}function Ln(U,F){if(!ie||ee)return;let L=p.currentTime;rt(U,F,0,1.1),U<900&&rt(U*2,F*.5,0,.8);let N=p.createBufferSource(),J=p.createBiquadFilter(),Q=p.createGain();N.buffer=vt,J.type="bandpass",J.frequency.value=2600,J.Q.value=1,Q.gain.setValueAtTime(F*1.1,L),Q.gain.exponentialRampToValueAtTime(1e-4,L+.04),N.connect(J),J.connect(Q),Q.connect(x),N.start(L)}let Dn=U=>440*Math.pow(2,(U-69)/12),Nn=U=>Math.max(p.currentTime,U||0),qn=[38,34,41,36],$i=[38,41,43,45],Vi=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],Xn=60/92/2,tn=0,ui=0,Zn=0,hi=0,ls=0,xi=0,Ss=0,Ji=-1,Bs=0,Dt=0,dn=0,on=0,Sn=0,pn=-1,ae=-1,At=0,Un=0,sn=0,En=0,Bn=0,An=0,fi=0,Ci=0,di=0;function vn(U,F){Fe=U;let L=Nn(F);q.forEach((N,J)=>N.os.forEach(function(Q){Q.frequency.cancelScheduledValues(L),Q.frequency.setTargetAtTime(et[U][J],L,.04)}))}function St(U,F,L,N,J,Q){if(!ie||ee||!(F>0))return;F*=2.8;let ue=Nn(L),He=Dn(U),Ie=J||.07,it=Math.max(.2,N||1.2),Ct=p.createGain();Ct.gain.setValueAtTime(1e-4,ue),Ct.gain.linearRampToValueAtTime(F,ue+Ie),Ct.gain.setTargetAtTime(F*.7,ue+Ie,.35),Ct.gain.setTargetAtTime(1e-4,ue+it,.18);let Ut=p.createBiquadFilter();Ut.type="lowpass",Ut.Q.value=.4,Ut.frequency.value=Math.min(Q?3200:2400,He*(Q||3.2)),Ut.connect(Ct),[[He,"sawtooth",.5],[He,"triangle",.6],[He/2,"triangle",.45]].forEach(function(zs){let cs=p.createOscillator(),Or=p.createGain();cs.type=zs[1],cs.frequency.value=zs[0],Or.gain.value=zs[2],cs.connect(Or),Or.connect(Ut),cs.start(ue),cs.stop(ue+it+1.3)});let ni=p.createGain();ni.gain.value=.5,Ct.connect(ni),ni.connect(x),Ct.connect(C)}function bt(U,F,L){if(!ie||ee||!(F>0))return;F*=1.3;let N=Nn(L),J=Dn(U),Q=p.createOscillator(),ue=p.createOscillator(),He=p.createGain(),Ie=p.createGain();Q.type="sine",Q.frequency.value=J,ue.type="sine",ue.frequency.value=J*2,He.gain.value=.5,ue.connect(He),He.connect(Ie),Q.connect(Ie),Ie.gain.setValueAtTime(1e-4,N),Ie.gain.exponentialRampToValueAtTime(F,N+.005),Ie.gain.exponentialRampToValueAtTime(1e-4,N+1.1);let it=p.createGain();it.gain.value=.4,Ie.connect(x),Ie.connect(it),it.connect(C),Q.start(N),ue.start(N),Q.stop(N+1.2),ue.stop(N+1.2);let Ct=p.createBufferSource(),Ut=p.createBiquadFilter(),ni=p.createGain();Ct.buffer=fn,Ut.type="lowpass",Ut.frequency.value=260,Ut.Q.value=.7,ni.gain.setValueAtTime(F*1.2,N),ni.gain.exponentialRampToValueAtTime(1e-4,N+.22),Ct.connect(Ut),Ut.connect(ni),ni.connect(x),Ct.start(N)}function dt(U,F,L){if(!ie||ee||!(F>0))return;F*=2.6;let N=Nn(L),J=Dn(U),Q=p.createGain(),ue=p.createBiquadFilter();Q.gain.setValueAtTime(1e-4,N),Q.gain.exponentialRampToValueAtTime(F,N+.01),Q.gain.exponentialRampToValueAtTime(1e-4,N+.24),ue.type="lowpass",ue.frequency.value=1e3,ue.Q.value=.5,ue.connect(Q),[[J,.6],[J*2,.3]].forEach(function(Ie){let it=p.createOscillator(),Ct=p.createGain();it.type="sawtooth",it.frequency.value=Ie[0],Ct.gain.value=Ie[1],it.connect(Ct),Ct.connect(ue),it.start(N),it.stop(N+.3)});let He=p.createGain();He.gain.value=.6,Q.connect(He),He.connect(x),Q.connect(C)}function se(U,F){if(!ie||ee||!(U>0))return;let L=Nn(F),N=p.createBufferSource(),J=p.createBiquadFilter(),Q=p.createGain();N.buffer=vt,J.type="bandpass",J.frequency.value=1500,J.Q.value=.6,Q.gain.setValueAtTime(U,L),Q.gain.exponentialRampToValueAtTime(1e-4,L+.045),N.connect(J),J.connect(Q),Q.connect(x),Q.connect(C),N.start(L)}function ce(U,F,L){if(!ie||ee)return;let N=Nn(F),J=p.createBufferSource(),Q=p.createBiquadFilter(),ue=p.createGain();J.buffer=Xe,J.loop=!0,Q.type="bandpass",Q.frequency.value=2600,Q.Q.value=.4,ue.gain.setValueAtTime(1e-4,N),ue.gain.exponentialRampToValueAtTime(U,N+L),ue.gain.exponentialRampToValueAtTime(1e-4,N+L+.08),J.connect(Q),Q.connect(ue),ue.connect(x),ue.connect(C),J.start(N),J.stop(N+L+.2)}function Pe(U,F,L,N,J,Q){Vi[U].forEach(function(ue){St(ue[0],N,F+ue[1]*L,ue[2]*L*.95),Q&&St(ue[0]-12,N*.85,F+ue[1]*L,ue[2]*L*.95,.06,5),J&&rt(Dn(ue[0]+12),N*.5,Math.max(0,F+ue[1]*L-p.currentTime),2.2)})}function Ht(U,F,L,N,J,Q){if(!Bs){let Ut=document.querySelector(".lw-weg");Bs=Math.max(4e3,(Ut?Ut.offsetHeight:0)-innerHeight)}let ue=Ji<0?0:F-Ji,He=Math.abs(ue)*Bs,Ie=ue>0;Ji=F,Ss=F,tn=N?5:F<P.ideen[0]?0:F<P.ring[0]?1:F<P.zuend?2:F<P.linie?3:4,F<P.loesungen-.02?ui=0:F>=P.linie&&(ui=8),F<P.ideen[0]?_t=0:F>=P.ring[0]&&(_t=1),Zn=tn===4?d((F-P.linie)/(re-P.linie),0,1):0,hi=f(.84,.97,F),ls+=(Q-ls)*(1-Math.exp(-U*4));let it=Math.min(1,ls*1.6);xi+=(it-xi)*(1-Math.exp(-U*(it>xi?5:.7))),c==="s"&&J<fi&&(xi=Math.max(xi,.85));let Ct=tn===4?f(.93,.985,Zn):0;if((Math.abs(Ct-$t)>.03||Ct===0!=($t===0))&&($t=Ct,ge||x.gain.setTargetAtTime(Lt(),J,.08)),c==="r")xn(He,Ie,J);else for(En<J-.5&&(En=J+.02);En<J+.14;)Li(En),En+=Xn}function xn(U,F,L){if(tn===0||tn===2)Fe!==0&&L>Un&&vn(0),At=0;else if(tn===1){let J=Math.min(3,Math.floor(_t*4));J!==At&&(At=J,vn(J),F&&(St(qn[J]+12,.05,0,2.8,.25),bt(qn[J],.12)))}let N=-1;if(tn===4&&Zn<.93&&(N=Math.min(31,Math.floor(Zn/.93*32))),N!==pn){if(N>=0&&F&&L-Sn>.05){Sn=L;let J=N>>3;J!==ae&&(ae=J,vn([0,2,1,0][J]),St([69,72,74,76][J],.06+.012*J,0,2.4,.12),bt($i[J],.22+.06*J)),dt($i[J]+(N%2?12:0),(.05+.05*Zn)*(N%4===0?1.3:1)),N%4===2&&bt($i[J],.08+.12*Zn),N===26&&ce(.05,0,1.2)}pn=N}if(tn!==4&&(ae=-1),(tn===3||tn===5)&&L>Un){Dt+=U;let J=tn===3?115:95*(1+1.5*hi);if(Dt>=J&&(Dt=0,L-Sn>.07)){Sn=L;let Q=dn%16,ue=1-.65*hi;tn===5&&Q===0&&dn>0&&(on=(on+1)%4,vn(on),bt(qn[on],.2*ue),hi<.3&&L-sn>1.7&&(sn=L,Pe(on,L+.02,.36,.06,!1))),dt(qn[Fe]+[0,12,7,12][Q%4],tn===3?.03+.03*ls:(.035+.045*ls)*ue),dn++}}else Dt=0}function Li(U){let F=Bn%8,L=(Bn>>3)%4;F===0&&L===0&&An++;let N=tn===0||tn===2||tn===4&&Zn>.55,J=N?0:L,Q=qn[J],ue=xi,He=1-.7*hi;if(F===0&&J!==Fe&&vn(J,U),tn===0)F===0&&bt(38,.05,U);else if(tn===1)F===0&&(bt(Q,.07+.1*ue,U),St(Q+12,.03+.02*_t,U,Xn*7,.3)),ue>.12&&dt(Q+(F%2?12:0),.02+.035*ue,U);else if(tn===2){let Ie=f(P.ring[0],P.zuend,Ss);F%2===0&&bt(F%4?45:38,.06+.2*Ie,U),dt(38+(F%2?12:0),.03+.05*Ie,U),F===0&&St(57,.04+.03*Ie,U,Xn*7,.2)}else if(tn===3)F===0?bt(Q,.16+.1*ue,U):F===4&&bt(Q,.07+.06*ue,U),dt(Q+(F%2?12:0),.03+.04*ue,U),F===0&&ui>=[1,3,5,7][L]&&Pe(L,U,Xn*2,.05+.03*ue+.004*ui,ui>=7);else if(tn===4){let Ie=Zn;if($t<.5){F===0||F===4||Ie>.5&&(F===3||F===6)?bt(Q,(F===0?.2:.12)+.14*Ie,U):Ie>.72&&bt(38,.05+.5*(Ie-.72),U),Ie>.84&&bt(38,.04+.45*(Ie-.72),U+Xn/2),dt(Q+(F%2?12:0),.045+.05*Ie,U),Ie>.3&&(se(.012+.035*Ie,U),se(.008+.025*Ie,U+Xn/2));let it=Math.min(3,Math.floor(Ie*4));if(it!==ae||F===0&&U-di>Xn*3.5){let Ct=it!==ae;ae=it,di=U,St([69,72,74,76][it],.06+.04*Ie,U,Xn*(Ct&&F?5:7.5),.1),it===3&&(St(64,.05,U,Xn*7.5,.12),St(57,.05,U,Xn*7.5,.12))}}}else{let Ie=(.25+.75*ue)*He,it=[.4,0,0,.16,.28,0,.2,0][F],Ct=An===1;it&&(hi<.6||F===0)&&bt(Q,it*Ie,U),Ct&&F===0&&bt(Q-12,.3*Ie,U),hi<.6&&dt(Q+(F%2?12:0),(.03+.05*ue)*He,U),F===0&&(An%2===1&&hi<.5?Pe(L,U,Xn*2,(.05+.05*ue)*He,!0,Ct):St(Q+24,(.035+.02*ue)*He,U,Xn*7.5,.25)),An%2===0&&(F===2||F===5)&&hi<.6&&rt(Ot[4+Bn*3%6],.03*Ie,Math.max(0,U-p.currentTime),2)}tn!==4&&(ae=-1),Bn++}function Br(U,F,L){if(U==="ring"?(St(45,.05,0,3.2,.3),St(52,.04,0,3.2,.3),bt(45,.22)):U==="muendung"&&(ui=Math.max(ui,Math.min(8,F+1))),U==="werk"&&(bt(38,.45),bt(26,.25),F===0?(vn(3),[48,55,64].forEach(N=>St(N,.06,0,3,.1))):(vn(0),[50,57,62].forEach(N=>St(N,.06,0,3,.1))),on=Fe,dn=1,sn=L),c==="r"){if(U==="zuenden2")ui=0,vn(0),bt(38,.45),bt(26,.28),Pe(0,L+.06,.3,.085,!0),sn=L;else if(U==="muendung"){let N=F%4;vn(N),bt(qn[N],F>=4?.3:.16),Pe(N,L+.03,.27,F>=4?.08:.06,F>=4),sn=L,dn=0}else if(U==="bruch"){tn=5,dn=0,on=0,Dt=0;let N=.7,J=4*N,Q=L+.3;Un=Q+4*J+2.5;for(let He=0;He<4;He++){let Ie=Q+He*J;vn(He,Ie),Pe(He,Ie,N,.1,!0),bt(qn[He],.42,Ie),bt(qn[He],.2,Ie+2*N),bt(qn[He],.14,Ie+3.5*N);for(let it=0;it<8;it++)dt(qn[He]+(it%2?12:0),.05,Ie+it*N/2)}let ue=Q+4*J;vn(0,ue),St(74,.11,ue,3.2),St(62,.08,ue,3.2),bt(38,.5,ue),bt(26,.3,ue),rt(Dn(86),.06,ue-p.currentTime,4)}}else if(U==="zuenden2")ui=0,tn=3,Bn=0,En=L+.03,bt(26,.28),Pe(0,L+.04,Xn*2,.08,!0);else if(U==="muendung"){let N=Math.max(L,En);N-Ci>Xn*.9&&(Ci=N,bt(qn[Fe],.14,N),dt(qn[Fe]+12,.07,N))}else if(U==="bruch"){let N=Xn*2,J=L+2*N;tn=5,Bn=0,An=0,En=J,xi=Math.max(xi,.9),fi=J+8*N,ae=-1,$t=0,ge||x.gain.setTargetAtTime(Lt(),L,.015),vn(0,L),[[38,.085,7],[45,.05,6],[50,.075,6],[57,.045,5],[62,.06,4],[65,.045,3.6],[69,.045,3.2],[74,.055,3.2]].forEach(Q=>St(Q[0],Q[1],L+.015,N*2.3,.045,Q[2])),bt(38,.45,L+.015),bt(38,.2,L+N),dt(38,.08,L+N),bt(45,.27,L+1.5*N),dt(45,.09,L+1.5*N),bt(45,.33,L+1.75*N),dt(50,.1,L+1.75*N),ce(.045,L+.9*N,1.05*N)}}function Os(){if(!p)return;let U=p.currentTime,F=[.17,.13,.1*_e,.085*_e,.07*_e];q.forEach((L,N)=>{L.g.gain.setTargetAtTime(F[N],U,1.4)}),y.frequency.setTargetAtTime(230+2500*Math.pow(_e,1.4),U,1)}function ur(){if(ee||!p&&!Hn())return!1;if(p.state==="suspended"&&p.resume(),!ie){ie=!0,x.gain.setTargetAtTime(Lt(),p.currentTime,.9),Os();try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}return{start:ur,laeuft:()=>ie&&!ee,aus:()=>ee,schalte(){ee=!ee;try{sessionStorage.setItem("lw-ton",ee?"aus":"an")}catch{}return ee?(p&&x.gain.setTargetAtTime(0,p.currentTime,.15),ie=!1):ur(),!ee},takt(U,F,L,N,J){if(!ie||ee)return;let Q=p.currentTime;Math.abs((J||0)-de)>.02&&(de=J||0,ge||x.gain.setTargetAtTime(Lt(),Q,2.2));let ue=N?(.35+.65*f(re+.005,.62,F))*(1-.72*f(.84,.97,F)):0;Math.abs(ue-_e)>.02&&(_e=ue,Os());let He=Math.min(1,Math.abs(L)*9);O.gain.setTargetAtTime(He*.16,Q,.12),$.frequency.setTargetAtTime(350+He*1500,Q,.2),kt&&Ht(U,F,L,N,Q,He);{let Ie=F>=P.eng[0]&&F<P.zuend?Math.floor((F-P.eng[0])/(P.zuend-P.eng[0])*6):-1;Ie>rn&&Ie>=0&&L>0&&(rt([587.33,698.46,783.99,880,1046.5,1174.66][Ie],.03+.006*Ie,0,1.3),kt&&bt(Ie%2?45:38,.1+.035*Ie)),rn=Ie}if(Je+=U,!kt&&Je>13&&(Je=0,Fe=(Fe+1)%et.length,q.forEach((Ie,it)=>Ie.os.forEach(Ct=>Ct.frequency.setTargetAtTime(et[Fe][it],Q,1.3)))),ct-=U*(1+He*2),ct<=0){ct=((N?.7:1.8)+Math.random()*(N?1.9:3.2))*(1+2.5*de);let Ie=N?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);rt(Ot[Ie]*(Fe===1&&!kt?.943874:1),(N?.05:.035)*(1-.5*de),0,3)}},ereignis(U,F){if(!ie||ee)return;let L=p.currentTime;if(kt&&Br(U,F,L),U==="bruch"){let N=p.createOscillator(),J=p.createGain();N.type="sine",N.frequency.setValueAtTime(96,L),N.frequency.exponentialRampToValueAtTime(30,L+1.5),J.gain.setValueAtTime(.9,L),J.gain.exponentialRampToValueAtTime(1e-4,L+2),N.connect(J),J.connect(x),N.start(L),N.stop(L+2.1);let Q=p.createBufferSource(),ue=p.createBiquadFilter(),He=p.createGain();Q.buffer=Yt(1.6,1.5),ue.type="lowpass",ue.frequency.setValueAtTime(8e3,L),ue.frequency.exponentialRampToValueAtTime(160,L+1.4),He.gain.value=.4,Q.connect(ue),ue.connect(He),He.connect(x),He.connect(C),Q.start(L),[587.33,880,1174.66,1318.51,1396.91,2093,2349.32].forEach((Ie,it)=>rt(Ie,.11,.03+it*.07,4.5)),_e=.5,Os()}else if(U==="werk"){let N=p.createOscillator(),J=p.createGain();N.type="sine",N.frequency.setValueAtTime(110,L),N.frequency.exponentialRampToValueAtTime(41,L+1.2),J.gain.setValueAtTime(.55,L),J.gain.exponentialRampToValueAtTime(1e-4,L+1.6),N.connect(J),J.connect(x),N.start(L),N.stop(L+1.7);let Q=p.createBufferSource(),ue=p.createBiquadFilter(),He=p.createGain();Q.buffer=Yt(1.3,1.8),ue.type="lowpass",ue.frequency.setValueAtTime(400,L),ue.frequency.exponentialRampToValueAtTime(5200,L+.5),He.gain.value=.16,Q.connect(ue),ue.connect(He),He.connect(x),He.connect(C),Q.start(L),(F?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((Ie,it)=>rt(Ie,.1-it*.012,.04+it*.09,4.2))}else if(U==="ring"){rt(1174.66,.075,0,3.6),rt(2349.32,.04,.02,3),rt(1760,.035,.09,3.2);let N=p.createBufferSource(),J=p.createBiquadFilter(),Q=p.createGain();N.buffer=Yt(1.1,1.6),J.type="bandpass",J.Q.value=1.1,J.frequency.value=1500,Q.gain.setValueAtTime(1e-4,L),Q.gain.exponentialRampToValueAtTime(.04,L+.12),Q.gain.exponentialRampToValueAtTime(1e-4,L+1),N.connect(J),J.connect(Q),Q.connect(x),Q.connect(C),N.start(L)}else if(U==="enger")rt(587.33,.03,.1,2);else if(U==="zuenden2"){let N=p.createOscillator(),J=p.createOscillator(),Q=p.createGain();N.type="sine",J.type="sine",N.frequency.value=65.41,J.frequency.value=130.81;let ue=p.createGain();ue.gain.value=.3,J.connect(ue),ue.connect(Q),Q.gain.setValueAtTime(1e-4,L),Q.gain.exponentialRampToValueAtTime(.4,L+.02),Q.gain.exponentialRampToValueAtTime(1e-4,L+1.4),N.connect(Q),Q.connect(x),Q.connect(C),N.start(L),J.start(L),N.stop(L+1.5),J.stop(L+1.5);let He=p.createBufferSource(),Ie=p.createBiquadFilter(),it=p.createGain();He.buffer=Yt(.7,3),Ie.type="lowpass",Ie.frequency.value=1500,Ie.Q.value=.5,it.gain.value=.13,He.connect(Ie),Ie.connect(it),it.connect(x),it.connect(C),He.start(L),[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]].forEach((Ct,Ut)=>rt(Ct[0],Ct[1],.02+Ut*.045,4.2))}else if(U==="muendung"){let N=Ot[2+F%8];rt(N,.05,0,3.4),rt(N*1.5,.018,.06,2.6);let J=p.createOscillator(),Q=p.createGain();J.type="sine",J.frequency.value=N/4,Q.gain.setValueAtTime(1e-4,L),Q.gain.exponentialRampToValueAtTime(.07,L+.12),Q.gain.exponentialRampToValueAtTime(1e-4,L+1.6),J.connect(Q),Q.connect(x),J.start(L),J.stop(L+1.7)}else if(U==="zuenden")rt(1174.66,.11,0,3.6),rt(2349.32,.035,.015,2.2),rt(1760,.045,.11,3.2);else if(U==="welle")rt(Ot[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(U==="tipp")rt(Ot[4+F%9],.016,0,.8);else if(U==="funke")rt(1174.66,.09,0,3),rt(1760,.06,.12,3.4);else if(U==="feld")rt(1174.66,.045,0,2.6),rt(1760,.03,.12,2.8);else if(U==="bahn")rt(Ot[2+F%7],.04,0,2.2);else if(U==="idee")_t=d(F,0,1);else if(U==="wunsch"){let N=tt[Math.min(tt.length-1,Math.floor(_t*tt.length))];Ln(N,.13),rt(N*1.5,.04,.07,2.2)}},ducke(U){ge=U,p&&ie&&x.gain.setTargetAtTime(Lt(),p.currentTime,U?.25:.8)},pegel(){if(!H)return 0;let U=new Float32Array(H.fftSize);H.getFloatTimeDomainData(U);let F=0;for(let L=0;L<U.length;L++)F+=U[L]*U[L];return Math.sqrt(F/U.length)},zustand(){return p?p.state:"keiner"},leiser(){return de},stille(U){Math.abs(U-Rt)<.01||(Rt=U,p&&ie&&!ge&&x.gain.setTargetAtTime(Lt(),p.currentTime,.6))},stilleWert(){return Rt}}})(r);function Is(c){let p=c.length,x=[];for(let y=0;y<p;y++){let C=c[Math.max(0,y-1)],H=c[Math.min(p-1,y+1)],q=(H[1]-C[1])/(H[0]-C[0]);if(y>0&&y<p-1){let O=(c[y][1]-C[1])/(c[y][0]-C[0]),$=(H[1]-c[y][1])/(H[0]-c[y][0]);q=O*$<=0?0:Math.sign(O)*Math.min(Math.abs(q),3*Math.abs(O),3*Math.abs($))}x.push(q)}return function(y){let C=0;for(;C<p-2&&y>c[C+1][0];)C++;let H=c[C],q=c[C+1],O=q[0]-H[0],$=d((y-H[0])/O,0,1),ee=$*$,ie=ee*$;return(2*ie-3*ee+1)*H[1]+(ie-2*ee+$)*O*x[C]+(-2*ie+3*ee)*q[1]+(ie-ee)*O*x[C+1]}}let W0=1.35,Gd=.25,_h=[5,5],yh=null,mo=null,Wd=null,qd=null,Xd=null,Zd=null,Yd=null,Kd=null,$d=null,ya=45,q0=112;function X0(){let c=It.aspect,p=Math.tan(ya*Math.PI/360),x=c<.8;_h=ke.map(Fe=>Math.max(Fe.b/((x?.94:.7)*2*p*c),Fe.h/(.62*2*p)));let[y,C]=ke,H=_h,q=Oe,O=P,$=x?1.25:1;mo=Is([[0,ne],[O.auftakt,ne+.1],[O.ideen[0],we],[.106,we+(st-we)*.205],[.13,we+(st-we)*.494],[.152,we+(st-we)*.759],[O.ideen[1],st],[O.zuend,pt],[O.schuss,pt+Et],[O.loesungen,pt+Et+.55],[O.linie,Se(Pt-1)+.35],[.32,-2.3],[.347,-1.15],[O.eintritt,Ve-.05],[O.bruch,0],[.378,3.4],[.392,5.2],[O.faecher,7.6],[O.lenken[0],T],[O.lenken[1],K],[O.bahnen,K+2.2],[.62,y.oben_s-2.8],[O.werk1[0],y.oben_s],[O.werk1[1],y.unten_s+.4],[O.werk1[2],y.unten_s+1.3],[O.andere,y.unten_s+4.8],[.762,C.oben_s-3.85],[O.werk2[0],C.oben_s],[O.werk2[1],C.unten_s+.4],[O.werk2[2],C.unten_s+1.3],[.875,C.unten_s+5],[.915,q-2.5],[O.schluss,q],[.945,q+1.5],[1,q+3]]);let ee=x?.74:1,ie=[[0,.05,4.4],[O.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[O.ideen[1],.03,6.4],[.1815,-.02,5.95],[O.zuend,-.06,5],[O.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Fe=>[Fe[0],mo(Fe[0])-Fe[1]*2*Fe[2]*ee*p,Fe[2]*ee]),ge=Fe=>[Fe,mo(Fe)-W0];yh=Is(ie.map(Fe=>[Fe[0],Fe[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],ge(.408),ge(O.faecher),ge(O.lenken[0]),ge(O.lenken[1]),ge(O.bahnen),ge(.62),[.638,y.s-2.9],[O.werk1[1],y.s-.12],[O.werk1[2],y.s+.45],ge(O.andere),ge(.762),[.779,C.s-3],[O.werk2[1],C.s-.12],[O.werk2[2],C.s+.45],ge(.875),[.915,q-3.2],[.935,q-.1],[1,q]]));let de=x?(6*De+1.6)/(2*p*c):Math.max(d(innerHeight/(224*p)*.93,6.4,9.2),4.9/(p*c)),_e=6.2;q0=x?0:112,Wd=Is(ie.map(Fe=>[Fe[1],Fe[2]]).concat([[-3.3,6.3*ee],[-1.6,(x?5.3:6)*$],[-.4,(x?5.35:5.45)*$],[1.5,5.6*$],[4.2,de*.94],[6.5,de],[y.s-6.2,de],[y.s-1.6,H[0]],[y.s+.8,H[0]],[y.s+5.5,de],[C.s-6.5,de],[C.s-1.6,H[1]],[C.s+.8,H[1]],[q-2,_e],[q,_e]])),qd=Is([[ne-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[q,0]]),Xd=Is([[ne-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[y.s-5.5,.5],[y.s-1.2,0],[y.s+.8,0],[y.s+4.5,.5],[C.s-5.5,.5],[C.s-1.2,0],[C.s+.8,0],[C.s+4.5,.5],[q-6,.5],[q-1,0],[q,0]]),Zd=Is([[ne-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[y.s-5.5,1.5],[y.s-1.2,0],[y.s+.8,0],[y.s+4.5,1.5],[C.s-5.5,1.5],[C.s-1.2,0],[C.s+.8,0],[C.s+4.5,1.5],[q-6,1.5],[q-1,0],[q,0]]),Zl=kp(),Yd=Is([[ne-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,ze],[q,ze]]),Kd=Is([[ne-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,ze],[q,ze]]),$d=Is([[ne-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[y.s-4,.42],[y.s-1.2,.24],[y.s+.8,.24],[y.s+5,.42],[C.s-4,.42],[C.s-1.2,.24],[C.s+.8,.24],[C.s+5,.42],[q-3,.4],[q-.5,.17],[q,.17]]),Gd=.04*2*4.5*ee*p*c,je.uRadK.value=x?.85:1,Pn(x),sg()}let Yi=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(c=>{let p=c.getAttribute("data-lw-st").split(",");return{el:c,von:+p[0],bis:+p[1],ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(x=>({el:x,ab:+x.getAttribute("data-lw-ab")})),bleibt:c.querySelector(".lw-bleibt")}}),Jd=Yi.find(c=>c.ort==="anfrage"),Pl=Jd?Jd.von:.935;function Qd(c){let p=Yi.length?Yi[0].ort:"";return Yi.forEach(x=>{x.ort&&c>=x.von-.004&&(p=x.ort)}),p}let jd=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Il=e.querySelector(".lw-weg");function ep(){return Math.max(1,(Il?Il.offsetHeight:i.scrollHeight)-innerHeight)}function Z0(c,p){let x=innerHeight;Yi.forEach((y,C)=>{let H=1/Ch(y.von),q=1/Ch(y.bis),O=y.von<=0?1:f(y.von-.004*H,y.von+.012*H,c),$=y.bis>=1?1:1-f(y.bis-.012*q,y.bis+.004*q,c),ee=Math.min(O,$);if(ee<=0&&y.sicht===0&&!(y.bleibt&&c>y.bis&&c<y.bis+.06))return;let ie=ee;if(y.bleibt){let de=1-f(y.bis+.03*q,y.bis+.044*q,c),_e=Math.min(O,de);ie=Math.max(ee,_e);let Fe=ie>.001?ee/ie:0;y.el.style.setProperty("--lw-rest",Fe.toFixed(3)),y.el.style.setProperty("--lw-glanz",d((_e-ee)*1.4,0,1).toFixed(3))}y.sicht=ie,y.el.style.opacity=ie.toFixed(3);let ge=C===0?-f(0,P.auftakt*1.12,c)*.12*x:($-O)*.07*x+((y.von+y.bis)/2-c)*60;y.el.style.transform="translate3d("+(y.ort==="anfrage"?0:-p*9).toFixed(1)+"px,"+ge.toFixed(1)+"px,0)",y.el.classList.toggle("lw-da",ee>.6),y.spaet.forEach(de=>{de.el.style.opacity=(f(de.ab,de.ab+.014/Ch(de.ab),c)*(y.bleibt&&ie>.001?ee/ie:1)).toFixed(3)})}),jd.forEach(y=>{let C=+y.getAttribute("data-lw-sprung");y.setAttribute("aria-current",Math.abs(c-C)<.06?"true":"false")})}function Ll(c,p){window.scrollTo({top:Ph(c)*ep(),behavior:p?"auto":"smooth"})}Yi.forEach((c,p)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||Ll(p===0?0:(c.von+c.bis)/2,!0)})}),jd.forEach(c=>{c.addEventListener("click",function(){Ll(+c.getAttribute("data-lw-sprung"))})});let tp=document.querySelector("#menue [data-kontakt]");tp&&tp.addEventListener("click",function(c){c.preventDefault(),Ll(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let p=Qd(Math.max(0,Ft));p==="loesungen"&&!/\/[opqrs]\/?$/.test(c.getAttribute("href").split("#")[0])&&(p="linie"),c.href=c.getAttribute("href").split("#")[0]+(p&&p!=="anfang"?"#zu="+p:"")})});let go=e.querySelector(".lw-weiter"),Mh=go?go.querySelector("span"):null,np=performance.now(),bh=!1,Sh=0,aM=e.querySelector(".lw-start"),gs=null;function er(){let c=Zt.laeuft();i.classList.toggle("lw-ton-an",c),gs&&(gs.setAttribute("aria-pressed",c?"true":"false"),gs.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),gs.title=c?"Musik aus":"Musik an")}function wh(){i.classList.add("lw-gewaehlt"),Sh=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(gs=document.createElement("button"),gs.type="button",gs.className="rund lw-ton",gs.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(gs,c.firstChild),gs.addEventListener("click",function(){Zt.laeuft()||Zt.aus()?Zt.schalte():Zt.start(),er(),wh()}));let p=e.querySelector("[data-lw-los]"),x=e.querySelector("[data-lw-leise]");p&&p.addEventListener("click",function(){Zt.aus()?Zt.schalte():Zt.start(),er(),wh(),Zt.ereignis("funke"),je.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),x&&x.addEventListener("click",function(){Zt.aus()||Zt.schalte(),er(),wh()});let y="";try{y=sessionStorage.getItem("lw-ton")||""}catch{}if(y&&i.classList.add("lw-gewaehlt"),y==="an"){Zt.start();let C=function(){Zt.start(),er(),window.removeEventListener("pointerdown",C,!0),window.removeEventListener("keydown",C,!0)};window.addEventListener("pointerdown",C,!0),window.addEventListener("keydown",C,!0)}er()})();let Eh=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),jn=e.querySelector(".lw-live"),Th=jn?jn.querySelector("iframe"):null,Y0=jn?jn.querySelector("[data-lw-live-name]"):null,K0=jn?jn.querySelector("[data-lw-live-neu]"):null,Ki=!1;function ip(c){let p=ke[c],x=Eh[c];if(!jn||Ki)return;let y=x.getBoundingClientRect();jn.style.setProperty("--x",y.left+"px"),jn.style.setProperty("--y",y.top+"px"),jn.style.setProperty("--w",y.width+"px"),jn.style.setProperty("--h",y.height+"px"),Y0.textContent=p.name,K0.href=p.url.split("?")[0],Th.title="Website "+p.name,Th.src=p.url,jn.hidden=!1,jn.offsetWidth,jn.classList.add("lw-auf"),i.classList.add("lw-fest"),Ki=!0,Zt.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+p.name);let C=jn.querySelector("[data-lw-live-zu]");C&&C.focus()}function Dl(c){if(Ki){if(Ki=!1,jn.classList.remove("lw-auf"),i.classList.remove("lw-fest"),Zt.ducke(!1),setTimeout(function(){Ki||(jn.hidden=!0,Th.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}Jh.getDelta(),Sh=performance.now()+7e3}}if(Eh.forEach((c,p)=>{c.addEventListener("click",function(){Zt.start(),er(),ip(p)})}),jn){let c=jn.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){Dl(!1)})}window.addEventListener("popstate",function(){Dl(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&Ki&&Dl(!1)});let tr=e.querySelector("form"),Ma=0,$0=0;function J0(){if(!tr)return;let c=x=>{let y=tr.querySelector('[name="'+x+'"]');return y&&y.value.trim()?1:0},p=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");p>Ma&&Zt.ereignis("feld"),Ma=p,tr.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}tr&&(tr.addEventListener("input",function(){je.uPuls.value=Math.min(1,je.uPuls.value+.5),Zt.ereignis("tipp",$0++),J0()}),tr.addEventListener("focusin",function(){je.uPuls.value=Math.max(je.uPuls.value,.6),Zt.start(),er()}));let Ah=!1,nr=0,Ft=-1,vo=0,ei=0,ir=0,sr=0,Ls=0,rr=0,ar=!1,vs=null,sp=0,Lr=0,or=0,xo=0;window.addEventListener("wheel",function(c){!Ki&&c.deltaX&&(or=d(or+c.deltaX*.0018,-1,1)),!Ki&&Ft>.985&&c.deltaY&&(xs=d(xs+c.deltaY*.0011,0,1))},{passive:!0});let xs=0,Ul=null;window.addEventListener("touchstart",function(c){Ul=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(Ul===null||!c.touches[0]||Ft<.985)return;let p=c.touches[0].clientY;xs=d(xs+(Ul-p)*.0025,0,1),Ul=p},{passive:!0}),document.addEventListener("keydown",function(c){Ft<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?xs=d(xs+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(xs=d(xs-.15,0,1)))}),document.addEventListener("keydown",function(c){Ki||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?or=d(or-.55,-1,1):c.key==="ArrowRight"&&(or=d(or+.55,-1,1)))});let rp=1916,ap=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.4],[.193,.4],[.199,.05],[.207,.05],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Q0=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.4],[.193,.4],[.199,.05],[.207,.05],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],op=c=>p=>{let x=0;for(;x<c.length-2&&p>c[x+1][0];)x++;let y=c[x],C=c[x+1];return y[1]+(C[1]-y[1])*f(y[0],C[0],p)},Rh=op(l?Q0:ap),_s={r:rp/1400},Ds=4e3,ys=new Float64Array(Ds+1);{let c=1/Ds,p=C=>{let H=0,q=C(0);for(let O=1;O<=Ds;O++){let $=C(O*c);H+=(q+$)*c/2,q=$}return H};_s.f=1+(_s.r-1)/p(op(ap));let x=0,y=Rh(0);for(let C=1;C<=Ds;C++){let H=Rh(C*c);x+=(y+H)*c/2,y=H,ys[C]=x}if(l){_s.r=1+(_s.f-1)*x;let C=_s.r*1400-rp;if(Il&&C>.5){let H=document.createElement("div");H.style.height=C.toFixed(1)+"vh",Il.appendChild(H)}}for(let C=0;C<=Ds;C++)ys[C]=C*c+(_s.f-1)*ys[C]}function Ch(c){return 1+(_s.f-1)*Rh(c)}function Ph(c){let p=d(c,0,1)*Ds,x=Math.min(Ds-1,Math.floor(p));return d((ys[x]+(ys[x+1]-ys[x])*(p-x))/_s.r,0,1)}function j0(c){let p=d(c,0,1)*_s.r,x=0,y=Ds;for(;y-x>1;){let C=x+y>>1;ys[C]<=p?x=C:y=C}return d((x+(p-ys[x])/Math.max(1e-12,ys[y]-ys[x]))/Ds,0,1)}function Fl(){nr=vs!==null?vs:j0(d((window.scrollY||i.scrollTop)/ep(),0,1))}window.addEventListener("scroll",function(){Fl(),np=performance.now(),(window.scrollY||0)>30&&(bh=!0,nr>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Us=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let p=c.clientX/innerWidth*2-1,x=c.clientY/innerHeight*2-1;if(sp+=Math.hypot(p-ir,x-sr),ir=p,sr=x,ar=!0,Ah=c.pointerType==="mouse",Us&&c.pointerType==="mouse"){Us.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",Us.classList.add("lw-an");let y=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Us.classList.toggle("lw-tauchen",!!(y&&y.hasAttribute("data-lw-tauch"))),Us.classList.toggle("lw-klick",!!(y&&!y.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){ar=!1,Us&&Us.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(ar=!1)});let Nl=new hl,oM=h(),as=h(),lp=new ji,ba=h();function eg(c,p,x){return Nl.setFromCamera({x:c,y:-p},It),It.getWorldDirection(as),lp.setFromNormalAndCoplanarPoint(as,ba),Nl.ray.intersectPlane(lp,x)}window.addEventListener("pointerdown",function(c){if(Ki)return;let p=c.target;if(p&&p.closest&&p.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let x=eg(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,h());x&&(je.uWelle1.value.set(x.x,x.y,x.z,je.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!Zt.aus()&&(Zt.start(),er()),Zt.ereignis("welle"))});let cp=e.querySelector(".lw-buehne");function Ih(){let c=cp.clientWidth||innerWidth,p=cp.clientHeight||innerHeight,x=c/p;Vn.setSize(c,p,!1),Ir.setPixelRatio(Vn.getPixelRatio()),Ir.setSize(c,p);let y=Vn.getPixelRatio();fh.setSize(Math.max(2,Math.round(c*y*(l?.5:.75))),Math.max(2,Math.round(p*y*(l?.5:.75)))),Pr.uniforms.uAufl.value.set(c*y,p*y),It.aspect=x,ya=x>=1.25?45:d(2*Math.atan(Math.tan(27*Math.PI/180)/x)*180/Math.PI,45,92),It.fov=ya,It.updateProjectionMatrix();let C=p*y;je.uSeit.value=x,je.uTanH.value=Math.tan(ya*Math.PI/360),je.uBildPx.value=C,je.leereGroesse.value=C*.012,je.staubGroesse.value=C*.014,je.ideenGroesse.value=C*.028,je.flussGroesse.value=C*.01,X0(),Ft=-1,Sa.forEach(H=>{H.breit=0})}let up=e.querySelector(".lw-schilder"),Sa=[],_o=h();function Bl(c,p){let x=document.createElement("span");x.className="lw-schild"+(p?" "+p:""),x.innerHTML=c,up&&up.appendChild(x);let y={el:x,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(C,H,q){let O=d(C||0,0,1),$=1;if(y.k=1,O>.004){_o.copy(y.ort).applyMatrix4(It.matrixWorldInverse);let ee=-_o.z;if(ee<.3)O=0;else{O*=f(y.nah*.5,y.nah,ee)*(1-f(y.fern*.7,y.fern,ee)),$=y.fest?1:d(5.5/ee,y.kMin||.55,y.kMax||1.3),y.zug&&($*=1-.3*y.zug),y.k=$,_o.applyMatrix4(It.projectionMatrix),y.breit||(y.breit=Math.max(x.offsetWidth,y.platz?y.platz.offsetWidth:0)||1);let ie=y.breit*$/2;y.x=y.randX?y.randX>0?innerWidth-16-ie:16+ie:d((_o.x*.5+.5)*innerWidth+(H||0)+y.seite*(ie+y.luft),ie+10,innerWidth-ie-10),y.y=(-_o.y*.5+.5)*innerHeight+(q||0)+y.hoch,O*=f(l?112:64,l?150:104,y.y)}}if(O<=.004){y.da&&(y.da=!1,x.style.opacity="0",x.style.visibility="hidden");return}y.da||(y.da=!0,x.style.visibility="visible"),x.style.opacity=O.toFixed(3),x.style.transform="translate3d("+y.x.toFixed(1)+"px,"+y.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+$.toFixed(3)+")"}};return Sa.push(y),y}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Sa.forEach(c=>{c.breit=0})});let Ol=e.querySelector(".lw-satzpunkt"),wa=Yi.length?Yi[0].el:null,zn=h(),yo=h(),lM=h(),li=h(),Dr=0,cM=0,uM=0,hM=0,tg=-1,Ur=0,fM=0,hp=0,fp=0,dp=0,lr=h(),pp=h(),dM=h(),Ii=h(),mp=h(),Ea=new $n,gp=new $n;function pM(c,p){if(Dr<.3)return-1;let x=-1,y=l?38:26;for(let C=0;C<In;C++){let H=Te[C];if(H.sx<-900)continue;let q=Math.hypot(H.sx-c,H.sy-p);q<y&&(y=q,x=C)}return x}let ng=null,mM=6,zl=-9,Lh=.5,Dh=2.2,kl=-1,vp=0,Uh=!1,xp=0,_p=0,gM=null,Ta=-9,Fh=-99,Nh=0,yp=.8,ig=.02,Mp=.095,ci=0,os=0,Fr=0,Hl=$e,Nr=null,Ms=-99,Bh=-99,Oh=null,bp=new $n,Sp=new $n,zh=h(),wp=new $n,Mo=0,Aa=0,kh=-9,Ep=!1,bo=h(0,-pt,0),So=0,wo=0;function Tp(c,p){let x=f(ne+.05,ne+.7,c)*(1-f(we+.9,st-.45,c));return p.set(Math.sin((c-ne)*1.9)*Gd*x,-c,0)}function vM(c,p,x){Nl.setFromCamera({x:c/innerWidth*2-1,y:-(p/innerHeight*2-1)},It);let y=Nl.ray;return Math.abs(y.direction.z)<1e-5?null:x.copy(y.direction).multiplyScalar(-y.origin.z/y.direction.z).add(y.origin)}function sg(){Te.forEach(function(c){Tp(we+(st-we)*c.g,c.heim).add(c.ab)})}let Eo=Bl(xe.funke,l?"lw-marke lw-mittig":"lw-marke");l?Eo.hoch=30:(Eo.seite=1,Eo.luft=20),Eo.wo=function(){return Eo.ort.copy(zn),f(P.funke[0]+.001,P.funke[0]+.012,Ft)*(1-f(P.funke[1]-.01,P.funke[1]+.001,Ft))};function Vl(c,p){let x=Bl(c,"lw-wunsch");return x.kMin=.98,l?(x.seite=p?1:-1,x.luft=-22,x.hoch=-19,x.kMax=1):(x.seite=p?1:-1,x.luft=13,x.el.classList.add(p?"lw-nach-rechts":"lw-nach-links")),x}let Ap=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',rg=xe.fest.slice(),Gl=[];function ag(){let c=rg.shift();if(!c){let p=xe.versteckt.filter(x=>Gl.indexOf(x)<0);c=p[Math.floor(Math.random()*p.length)]||xe.versteckt[0]}return Gl.push(c),Gl.length>10&&Gl.shift(),c}let og=[];for(let c=0;c<6;c++){let p=Vl("",!0);p.el.classList.add("lw-versteckt"),p.pt=-1,p.a=0,p.ziel=0,p.rechts=null,p.wo=function(){if(p.pt<0||p.a<.004)return 0;let x=Te[p.pt];p.ort.copy(x.ort);let y=x.sx>=innerWidth/2;return y!==p.rechts&&(p.rechts=y,p.seite=y?1:-1,p.breit=0,l||(p.el.classList.toggle("lw-nach-rechts",y),p.el.classList.toggle("lw-nach-links",!y))),p.a},og.push(p)}let ti=Te.map((c,p)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,p)),Hh=(function(){let c=xe.versteckt.slice();for(let p=c.length-1;p>0;p--){let x=Math.floor(_()*(p+1)),y=c[p];c[p]=c[x],c[x]=y}return xe.fest.concat(c).map(function(p){let x=Vl(Ap(p),!0);x.el.classList.add("lw-versteckt"),x.text=p,x.id=null,x.hoch0=x.hoch;let y=null;return x.wo=function(){let C=x.id;return!C||C.lbl<.004?(y=null,x.zug=0,0):(x.ort.copy(C.ort),y===null&&(y=C.sx>=Ri||C.sx<-900,x.seite=l?0:y?1:-1,x.breit=0,l||(x.el.classList.toggle("lw-nach-rechts",y),x.el.classList.toggle("lw-nach-links",!y)),x.el.classList.remove("lw-plopp"),x.el.offsetWidth,x.el.classList.add("lw-plopp")),x.hoch=x.hoch0+(C.schieb||0),x.zug=C.zug||0,C.lbl*(C.dimm===void 0?1:C.dimm)*f(Hi-8,Hi-34,C.sy+x.hoch+12))},x})})(),Wl=()=>Hh.find(c=>!c.id)||Hh.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||Hh.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,p)=>(c.id.seit||0)-(p.id.seit||0))[0];function lg(c){if(c.schild)return!0;let p=Wl();return p?(p.id&&(p.id.schild=null,p.id.spruch=null),p.id=c,c.schild=p,c.spruch=p.text,!0):!1}Te.forEach(function(c){if(!c.text)return;let p=Vl(c.text,c.ab.x>0);if(!c.versteckt){p.wo=function(){return p.ort.copy(c.ort),c.sicht};return}p.el.classList.add("lw-versteckt");let x=null,y=!1;p.wo=function(){if(c.sicht<.004)return y=!1,0;y||(y=!0,p.el.innerHTML=Ap(ag()),p.breit=0),p.ort.copy(c.ort);let C=c.sx>=innerWidth/2;return C!==x&&(x=C,p.seite=C?1:-1,p.breit=0,l||(p.el.classList.toggle("lw-nach-rechts",C),p.el.classList.toggle("lw-nach-links",!C))),c.sicht}});let Ri=0,Fs=0,Vh=Yi.find(c=>c.ort==="ideen")||null,Rp=Vh?Vh.el.querySelector("h2"):null,Hi=600,cg=["funke","linie","loesungen"].map(c=>Yi.find(p=>p.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function ug(){let c=Rp?Rp.getBoundingClientRect().top-(Vh.sicht<.5?innerHeight*.075:0):innerHeight*.74;cg.forEach(p=>{p.s.sicht>.03&&(c=Math.min(c,p.h2.getBoundingClientRect().top))}),Hi=c}function Gh(c,p){let x=innerWidth,y=innerHeight;if(c.sx<-900)return!1;let C=c.schild||Wl(),H=(C&&(C.breit||C.el.offsetWidth)||230)*d(5.5/Math.max(.5,je.uFokus.value-c.nah),.98,1.3);if(l)return(p?c.vz<.3||c.nah<.35||c.sy<172||c.sy>Hi-60:c.vz<.1||c.sy<120||c.sy>Hi-26)?!1:!(Math.abs(c.sy-19-Fs)<32&&Math.abs(d(c.sx,H/2+10,x-H/2-10)-Ri)<H/2+22);if(p){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(y*.69,Hi-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>Hi-30||c.sx<8||c.sx>x-8)return!1;let q=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=Ri;if((q?x-c.sx:c.sx)<13+H+(p?18:0))return!1;let O=q?c.sx:c.sx-13-H,$=q?c.sx+13+H:c.sx;return!(Math.abs(c.sy-Fs)<34&&Ri>O-26&&Ri<$+26)}function hg(c){let p=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=Hi-26&&c.sx>20&&c.sx<p-20;if(c.sy<80||c.sy>Hi-30||c.sx<8||c.sx>p-8)return!1;let x=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?p-c.sx:c.sx)>=13+x*.9}let Cp=new $n,Wh=h(),Pp=h(),To=h();function fg(c){let p=Ur;if(p<.05)return 1.5;Pp.set(Ii.x/p,Ii.y/p,0),Wh.copy(c.weit).applyQuaternion(Ea);let x=innerHeight/(2*Math.tan(It.fov*Math.PI/360)),y=je.uFokus.value,C=Math.max(.01,Wh.length()),H=0;for(let q=1;q<=6;q++){let O=q*.25;Cp.setFromAxisAngle(Pp,p*O),To.copy(Wh).applyQuaternion(Cp);let $=x/Math.max(1,y-To.z),ee=Ri+To.x*$,ie=Fs-To.y*$;if(To.z/C<.06||ie<96||ie>Hi-36||ee<40||ee>innerWidth-40)break;H=O}return H}function dg(c){let p=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>Hi-56)return!1;if(l)return!0;let x=c.schild||Wl(),y=(x&&(x.breit||x.el.offsetWidth)||230)*1.06,C=c.sx>=Ri;if((C?p-c.sx:c.sx)<13+y+10)return!1;let H=C?c.sx:c.sx-13-y,q=C?c.sx+13+y:c.sx;return!(Math.abs(c.sy-Fs)<34&&Ri>H-26&&Ri<q+26)}function pg(c){let p=c.schild||Wl(),x=(p&&p.breit||230)*1.1,y=c.sx>=Ri,C=l?d(c.sx,x/2+10,innerWidth-x/2-10)-x/2:y?c.sx:c.sx-15-x,H=C+x+(l?0:15),q=c.sy+(l?-19:0);for(let O=0;O<ti.length;O++){let $=Te[ti[O]];if($===c||!($.zeigen&&$.t===0||$.lbl>.02)||$.sx<-900)continue;if(Math.abs($.sy-c.sy)<26&&Math.abs($.sx-c.sx)<70)return!1;let ee=$.schild;if(!ee)continue;let ie=(ee.breit||230)*(ee.k||1)/2,ge=ee.da?ee.x:$.sx+(ee.seite||0)*(ie+13),de=ee.da?ee.y:$.sy;if(Math.abs(de-q)<42&&C<ge+ie+16&&H>ge-ie-16)return!1}return!0}function Ip(c){let p=c.schild;if(!p||c.sx<-900)return 0;let x=(p.breit||230)*(p.k||1)/2,y=(p.seite||0)*(x+(p.luft||13));for(let C=0;C<ti.length;C++){let H=Te[ti[C]];if(H===c||!(H.lbl>.03)||!H.schild||!H.schild.da)continue;let q=H.schild,O=q.breit*(q.k||1)/2;for(let $=1;$<=5;$++){let ee=$/6,ie=c.sx+(Ri-c.sx)*ee+y,ge=c.sy+(Fs-c.sy)*ee+(p.hoch||0);if(Math.abs(ie-q.x)<x+O+10&&Math.abs(ge-q.y)<30)return 0}}return 1}Xt.forEach(function(c,p){let x=Vl(c.text,c.seite>0),y=Se(p),C=p===0,H=p===Pt-1;x.el.classList.add("lw-antwort","lw-zufluss"),c.schild=x,l?(x.randX=c.seite,x.hoch=-34,x.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(x.luft=6,x.hoch=2),x.wo=function(){let q=je.uFront.value,O=q-y;return!(Ft>P.zuend)||O<-Ee-ye||O>1.6?0:(x.ort.copy(c.p[0]),l?(C?f(-Ee+.05,-Ee+.3,O):f(-ye-.02,-ye+.08,O))*(1-(H?f(.25,.5,O):f(-.08,.02,O))):f(-Ee,-Ee+.28,O)*(1-f(.9,1.3,O)))}});let mg=1.9,Lp=.14,gg=.96,vg=2.2,Dp=.995,qh=c=>Dp-Mp-c*ig,Up=-9,Fp=0;function xg(c,p,x){let y=Math.tan(It.fov*Math.PI/360),C=d(x,ne,Ve);Tp(C,yo),It.getWorldDirection(as);let H=2*Math.max(.5,li.copy(yo).sub(It.position).dot(as))*y/innerHeight,q=1-f(we+.9,st-.45,C);yo.x+=Ls*20*H*q*Lr,yo.y-=rr*12*H*q*Lr,zn.copy(yo),kn.copy(zn).project(It),Ri=(kn.x*.5+.5)*innerWidth,Fs=(-kn.y*.5+.5)*innerHeight;let O=ma.material.uniforms,$=1,ee=0,ie=2.4,ge=p*.045/P.auftakt,de=Math.exp(-Math.pow((ge-.036)/.0055,2));_p<.034&&ge>=.034&&ge<.05&&ei>0&&(Zt.ereignis("zuenden"),zl=lt,Lh=lt*7.31%1),_p=ge,ge<.05?($=f(.031,.037,ge),ee=0,ie=2.4,Ol&&(Ol.style.opacity=(1-f(.016,.025,ge)).toFixed(3)),wa&&(wa.style.setProperty("--lw-weg",f(.004,.026,ge).toFixed(3)),wa.style.setProperty("--lw-fort",f(.002,.012,ge).toFixed(3))),Uh=!1):Uh||(Uh=!0,Ol&&(Ol.style.opacity="0"),wa&&(wa.style.setProperty("--lw-weg","1"),wa.style.setProperty("--lw-fort","1")));let _e=(x-we)/(st-we),Fe=pe(p),Je=Fe>0&&p<oe;Nh=_e;let ct=!Je&&p>=oe?In:0,et=0,Ot=0,tt=0,_t=!1;{let Dt=d((p-P.ring[0])/(P.ring[1]-P.ring[0]),0,1);Fr=1-(1-Dt)*(1-Dt)*(1-Dt)}{let Dt=d((p-P.eng[0])/(P.zuend-P.eng[0]),0,1);ci=Dt*Dt*(.55+.45*Dt)}if(os=f(P.zuend-.003,P.zuend+.0015,p),Hl=(ot+($e-ot)*Math.pow(1-ci,1.25))*(.1+.9*Fr),Je){let Dt=je.uZug.value*.18/(st-we),dn=f(.03,.4,Math.abs(je.uZug.value)),on=f(.3,1,Fe)*(1-f(oe-.0035,oe-4e-4,p));Dr=f(oi[0],oi[1],_e)*(1-f(oi[2],oi[3],_e));{let pn=ar?ir-hp:0,ae=ar?sr-fp:0;hp=ir,fp=sr;let At=Math.abs(pn)<.4&&Math.abs(ae)<.4?1:0,Un=1-Math.exp(-c*5),sn=Math.max(c,.008),En=1-Math.exp(-c*9);So+=(ir-So)*En,wo+=(sr-wo)*En;let Bn=Math.max(Math.abs(So),Math.abs(wo)),An=Math.hypot(So,wo)||1,fi=mg*Math.pow(d((Bn-Lp)/(gg-Lp),0,1),vg)*Lr*(Ah?1:0),Ci=(-(pn/sn)*1.35*At-So/An*fi-xo*1+(l?.3:.03))*on,di=(-(ae/sn)*1.35*At-wo/An*fi-d(ei*22,-.5,.5)*on*(1-f(.45,.62,_e)))*on;Ii.x+=(di-Ii.x)*Un,Ii.y+=(Ci-Ii.y)*Un;{let St=Math.hypot(Ii.x,Ii.y);St>3.4&&Ii.multiplyScalar(3.4/St)}let vn=Math.hypot(Ii.x,Ii.y);vn>1e-5&&(mp.set(Ii.x/vn,Ii.y/vn,0),gp.setFromAxisAngle(mp,vn*c),Ea.premultiply(gp).normalize(),dp+=vn*c),Ur=vn}It.getWorldDirection(as),pp.copy(It.position).sub(zn).normalize(),zh.set(0,-x,0),bp.copy(wp).invert().premultiply(cr),wp.copy(cr);let Sn=jt;for(let pn=0;pn<In;pn++){let ae=Te[pn],At=d((_e-(ae.g-ae.reise))/ae.reise,0,1);At>0&&!ae.los&&(ae.flugMit=!!(ae.zeigen&&ae.schild));let Un=At>0&&ae.flugMit,sn=Un?At*(.55+.45*At):At*At*(.3+.7*At);if(ae.eFlug=sn,At>0&&At<1){(ae.eAlt===null||ae.eAlt===void 0)&&(ae.eAlt=sn,ae.ev=0,ae.bew=0);let St=(sn-ae.eAlt)/Math.max(c,.001),bt=Math.sign(ae.ev)*f(.05,.25,Math.abs(ae.ev));ae.eAlt=sn,ae.ev+=(St-ae.ev)*(1-Math.exp(-c*6)),ae.bew+=(bt-ae.bew)*(1-Math.exp(-c*(bt*ae.bew>=0&&Math.abs(bt)>Math.abs(ae.bew)?7:4.5)))}else ae.eAlt=null,ae.ev=0,ae.bew=0;let En=f(ae.geb,ae.geb+.26,Fe);ae.eb=En;let Bn=.8+.2*Math.sin(lt*(.45+ae.k%.9)+ae.k)+.55*Math.pow(Math.max(0,Math.sin(lt*(.11+ae.k*7.7%.09)+ae.k*3.1)),60),An=En*(1-f(.88,1,At)),fi=.024*(1-sn);if(lr.copy(ae.heim),!ae.text||ae.versteckt){kn.copy(zn).addScaledVector(ae.weit,1+.6*(1-En)*(1-En)),lr.lerp(kn,Dr);let St=ae.weit.dot(pp),bt=St/Math.max(.01,ae.weit.length());ae.dvz=(ae.dvz||0)+((bt-(ae.vz||0))/Math.max(c,.001)-(ae.dvz||0))*(1-Math.exp(-c*4)),ae.vz=bt,ae.nah=St}if(At>0){if(ae.los||(ae.los=h().copy(lr),ae.tVor=At,ae.tBew=lt,At<.7&&(ae.flugMit||ae.hell>1.2)&&(ae.schweif=zi())),At>ae.tVor+1e-6&&(ae.tBew=lt),Un){let St=f(0,.4,At)*d((At-ae.tVor)/Math.max(c,.001)/.25,0,1);St>.001&&(Sp.identity().slerp(bp,St),ae.los.sub(zh).applyQuaternion(Sp).add(zh))}ae.tVor=At,lr.copy(ae.los)}else ae.los=null,ae.flugMit=!1;if((At<=0||At>=1)&&ae.schweif>=0){let St=ae.schweif*(gn+1)*2;for(let bt=0;bt<(gn+1)*2;bt++)Sn.aa[St+bt]=0;Cs(ae)}ae.t=At;let Ci=Math.exp(-Math.max(0,lt-ae.klick)*1.6),di=d(At-Dt/ae.reise,0,1);ae.ort.set(lr.x+Math.sin(lt*.33+ae.k)*fi,lr.y+Math.sin(lt*.29+ae.k*1.7)*fi,lr.z).lerp(zn,sn);{let St=Un?di*(.55+.45*di):di*di*(.3+.7*di);li.copy(lr).lerp(zn,St)}if(ae.schweif>=0&&ae.los){let St=Math.abs(ae.bew||0),bt=(ae.bew||0)<0,dt=(Un?.24:.17)*f(0,.7,St),se=An*f(0,.09,At)*(1-f(.8,.97,At))*(Un?.62:.2*Math.min(1.5,ae.hell))*f(0,.45,St),ce=(Un?7.5:4.2)*(l?.8:1);Ns.copy(zn).sub(ae.los).normalize();for(let Pe=0;Pe<=gn;Pe++){let Ht=(ae.schweif*(gn+1)+Pe)*2,xn=Pe*dt/gn,Li=bt?Math.min(1,sn+xn):Math.max(0,sn-xn);kn.copy(ae.los).lerp(zn,Li),Sn.pos.set([kn.x,kn.y,kn.z,kn.x,kn.y,kn.z],Ht*3),Sn.tan.set([Ns.x,Ns.y,Ns.z,Ns.x,Ns.y,Ns.z],Ht*3),Sn.aa[Ht]=Sn.aa[Ht+1]=(bt?sn+xn<1:sn>xn)?se:0,Sn.bb[Ht]=Sn.bb[Ht+1]=ce*(1-.82*Pe/gn)}_t=!0}An>.05?(kn.copy(ae.ort).project(It),ae.sx=(kn.x*.5+.5)*innerWidth,ae.sy=(-kn.y*.5+.5)*innerHeight):ae.sx=-999,ae.hov=ae.lbl,Ti.set([ae.ort.x,ae.ort.y,ae.ort.z,li.x,li.y,li.z],pn*6);let vn=ae.schweif>=0&&At>0?f(0,.12,At)*f(0,.5,Math.abs(ae.bew||0)):0;Jn[pn*2]=An*ae.hell*(Bn+1.3*sn)*(1+1.4*ae.hov+2.2*Ci+(Un?.9:.5)*vn),Jn[pn*2+1]=An*ae.hell*(At>0&&At<1?1:0)*dn*(ae.schweif>=0?.35:1),Qn[pn*2]=ae.gr*(1+.6*ae.hov+.9*Ci+(Un?.35:.15)*vn),rs[pn*2]=rs[pn*2+1]=Math.min(1,ae.hov*1.6+(Un?1:0)),ae.sicht=ae.versteckt?ae.hov*An:f(ae.auf,ae.auf+.07,_e)*(1-f(.55,.92,At)),ct+=f(0,.028,_e-ae.g);{let St=(_e-ae.g)/.06;St>0&&St<1&&(et+=Math.sin(St*Math.PI)*(1-St))}_e>=ae.g&&Ot++,At>=.94&&tt++}et=Math.min(et,1.1),Aa+=(et-Aa)*(1-Math.exp(-c*5)),et=Aa;{let pn=l?2:6,ae=1-Math.exp(-c*7),At=_e>yp,Un=innerWidth,sn=Ur<.5,En=sn?1.5:.7;ug(),_e<yp-.02&&Te.forEach(dt=>{dt.fin=!1}),ti.forEach(dt=>{let se=Te[dt];se.t>=.985?se.zeigen&&(se.zeigen=!1,se.sperre=lt+2):se.t>0&&se.t<.9&&ei<0&&se.flugMit&&!se.zeigen&&se.schild&&se.schild.id===se?(se.zeigen=!0,se.seit=lt,se.dimm=1):se.zeigen&&se.t===0&&!(At&&se.fin?se.sx>0&&se.sx<Un&&se.sy>60&&se.sy<Hi-24&&se.vz>-.3:lt-se.seit<En?hg(se):Gh(se,!1))&&(se.zeigen=!1,se.fin=!1,se.sperre=lt+1.2)}),_e<Ta-.02&&(Ta=-9);let Bn=-1,An=9;for(let dt=0;dt<In;dt++){let se=Te[dt],ce=se.g-se.reise;se.t===0&&ce>_e&&ce<An&&(An=ce,Bn=dt)}let fi=(dt,se)=>Ip(Te[se])-Ip(Te[dt])||Te[dt].seit-Te[se].seit,Ci=dt=>!ti.some(se=>Te[se].fin&&Te[se].finPlatz===dt&&(Te[se].zeigen||Te[se].t>0&&Te[se].t<1));if(At){let dt=ti.filter(se=>{let ce=Te[se];return ce.zeigen&&ce.t===0&&!ce.fin}).sort(fi);for(let se=dt.length-1;se>=0;se--){let ce=Te[dt[se]],Pe=0;for(;Pe<pn&&!(Ci(Pe)&&qh(Pe)>=_e+.003);)Pe++;let Ht=Pe<pn?qh(Pe):_e+.003,xn=Math.min(Mp,Dp-Ht);if(xn<.03){ce.zeigen=!1;continue}ce.g=Ht+xn,ce.reise=xn,ce.fin=!0,ce.finPlatz=Pe<pn?Pe:-1}}else if(Bn>=0&&!Te[Bn].zeigen&&An-_e<.03&&ei>0&&An-Ta>.055){let dt=ti.filter(ce=>Te[ce].t>0&&Te[ce].t<.985&&Te[ce].flugMit&&Te[ce].schild).map(ce=>Te[ce].schild.seite),se=ti.filter(ce=>{let Pe=Te[ce];return Pe.zeigen&&Pe.t===0&&Pe.lbl>.5&&lt-Pe.seit>.9&&(l?!dt.length:dt.indexOf(Pe.schild.seite)<0)}).sort(fi)[0];if(se!==void 0){let ce=Te[Bn],Pe=Te[se];[ce.g,Pe.g]=[Pe.g,ce.g],[ce.reise,Pe.reise]=[Pe.reise,ce.reise],Pe.reise=.17,Pe.g=An+.17,Ta=An}}let di=ti.filter(dt=>{let se=Te[dt];return se.zeigen&&se.t===0||se.lbl>.02&&(!l||se.t===0)}).length,vn=sn?Fe<.95?.4:.22:.14,St=!At;if(At)for(let dt=0;dt<pn;dt++)Ci(dt)&&qh(dt)>=_e+.03&&(St=!0);let bt=At&&!St&&di<2;if(bt&&(St=!0),di<pn&&St&&Fe>.2&&lt-kh>vn){let dt=ti.filter(se=>{let ce=Te[se];return!ce.zeigen&&ce.t===0&&ce.eb>.55&&!(ce.sperre>lt)&&(At&&!bt||ce.g-ce.reise-_e>(bt?.015:.035))&&(sn?Gh(ce,!0):dg(ce)&&(ce.dauer=fg(ce))>=(di<2?.5:.75))}).sort((se,ce)=>sn?Te[ce].nah-Te[se].nah:Te[ce].dauer-Te[se].dauer||Te[ce].nah-Te[se].nah);for(let se=0;se<dt.length&&di<pn&&lt-kh>vn;se++){let ce=Te[dt[se]];if(pg(ce)&&lg(ce)&&(ce.zeigen=!0,ce.seit=lt,ce.schieb=0,ce.dimm=1,ce.fin=bt,ce.finPlatz=-1,ce.vzMin=sn?.1:-.02,di++,kh=lt,Ur>.2&&lt-Up>.28&&(Up=lt,Zt.ereignis("tipp",dt[se])),!At)){let Pe=null;for(let Ht=0;Ht<In;Ht++){let xn=Te[Ht];!xn.zeigen&&xn.t===0&&(!Pe||xn.g-xn.reise>Pe.g-Pe.reise)&&(Pe=xn)}Pe&&Pe.g-Pe.reise>ce.g-ce.reise&&([ce.g,Pe.g]=[Pe.g,ce.g],[ce.reise,Pe.reise]=[Pe.reise,ce.reise])}}}Te.forEach(dt=>{dt.vorn=0}),ti.forEach(dt=>{let se=Te[dt];se.dimmZ=1,se.schiebZ=0});{let dt=ti.filter(se=>Te[se].lbl>.03&&Te[se].schild&&Te[se].schild.da);dt.forEach(se=>{let ce=Te[se],Pe=ce.schild,Ht=Pe.breit*(Pe.k||1)/2+14,xn=11*(Pe.k||1)+14;Math.abs(Ri-Pe.x)<Ht&&Math.abs(Fs-Pe.y)<xn&&(ce.dimmZ=0,ce.t>0&&(ce.wegF=!0))});for(let se=0;se<dt.length;se++)for(let ce=se+1;ce<dt.length;ce++){let Pe=Te[dt[se]],Ht=Te[dt[ce]],xn=Pe.schild,Li=Ht.schild,Br=xn.y-(Pe.schieb||0),Os=Li.y-(Ht.schieb||0),ur=Pe.t>0&&lt-(Pe.tBew||-9)<.4,U=Ht.t>0&&lt-(Ht.tBew||-9)<.4,F=ur||U;if(Math.abs(xn.x-Li.x)>(xn.breit*(xn.k||1)+Li.breit*(Li.k||1))/2+(F?34:12)||Math.abs(Br-Os)>=(F?62:44))continue;if(F){(ur&&U?Pe.t>Ht.t?Pe:Ht:ur?Ht:Pe).dimmZ=0;continue}let L=(44-Math.abs(Br-Os))/2,N=Br<=Os?Pe:Ht,J=N===Pe?Ht:Pe;if(N.schiebZ-=L,J.schiebZ+=L,Math.abs(xn.y-Li.y)<(sn?21:34)&&Math.abs(xn.x-Li.x)<(xn.breit*(xn.k||1)+Li.breit*(Li.k||1))/2+(sn?-4:10)){let Q=Pe.seit>Ht.seit?Pe:Ht;Q.dimmZ=0,sn||(Q.dimm=Math.min(Q.dimm===void 0?1:Q.dimm,.5))}}ti.forEach(se=>{let ce=Te[se];ce.t>0&&ce.wegF?ce.dimmZ=0:ce.t===0&&(ce.wegF=!1)})}Mo=0,ti.forEach(dt=>{let se=Te[dt];se.dimm=(se.dimm===void 0?1:se.dimm)+(se.dimmZ-(se.dimm===void 0?1:se.dimm))*(1-Math.exp(-c*(se.dimmZ<se.dimm?15:9))),se.schieb=(se.schieb||0)+(se.schiebZ-(se.schieb||0))*(1-Math.exp(-c*5));let ce=se.zeigen?(se.t>0?1:se.fin?f(-.35,-.05,se.vz):f(se.vzMin===void 0?.1:se.vzMin,(se.vzMin===void 0?.1:se.vzMin)+.2,se.vz))*f(.3,.7,Dr):0;if(se.lbl+=(ce-se.lbl)*ae,se.t>0){let Pe=se.sx>-900?Math.hypot(se.sx-Ri,se.sy-Fs):0;(se.d0===null||se.d0===void 0)&&(se.d0=Math.max(Pe,40));let Ht=Math.min(f(.08,.26,Pe/se.d0),f(22,58,Pe))*(1-f(.9,.975,se.t));Ht*=1-f(.15,.5,li.copy(se.ort).distanceTo(It.position)-zn.distanceTo(It.position)),se.lbl=Math.min(se.lbl,Ht),se.zug=1-Ht}else se.d0=null,se.zug=0;se.vorn=se.lbl,se.zeigen&&se.t>0&&(se.mit=!0),se.mit&&se.t<.985&&(Mo=Math.max(Mo,f(.8,.985,se.t))),se.mit&&se.t>=.95?(se.mit=!1,ei>0&&!se.wTon&&(se.wTon=!0,Fh=lt,Zt.ereignis("wunsch",dt))):se.t===0&&(se.mit=!1,se.wTon=!1)})}Tn.attributes.position.needsUpdate=!0,Tn.attributes.aA.needsUpdate=!0,Tn.attributes.aG.needsUpdate=!0,Tn.attributes.aS.needsUpdate=!0,ch.striche.material.uniforms.uStrich.value=dn,(_t||Sn.m.visible)&&["position","aTan","aA","aB"].forEach(pn=>{Sn.g.attributes[pn].needsUpdate=!0}),Sn.m.visible=_t,tt>kl&&kl>=0&&ei>0&&lt-vp>.075&&(vp=lt,Zt.ereignis("idee",tt/In)),kl=tt}else kl=_e<=-.02?0:In,Dr=0,tg=-1,Ta=-9,Mo=0,Ur=0,Ii.set(0,0,0),Aa*=Math.exp(-c*1.6),p<oe&&(Aa=0),et=Aa,jt.m.visible&&(jt.m.visible=!1,jt.aa.fill(0),Te.forEach(Cs)),ti.forEach(Dt=>{let dn=Te[Dt];dn.zeigen=!1,dn.lbl=0,dn.mit=!1,dn.zug=0});ch.punkte.visible=ch.striche.visible=Je;{let Dt=Je&&Dr>.5&&!l;Dt!==Ep&&(Ep=Dt,i.classList.toggle("lw-o-wolke",Dt))}Nr!==null&&Nr<P.ring[0]&&p>=P.ring[0]&&p<P.eng[0]&&ei>0&&(Bh=lt,Zt.ereignis("ring")),Nr!==null&&Nr<P.eng[0]+.003&&p>=P.eng[0]+.003&&ei>0&&Zt.ereignis("enger"),Nr!==null&&Nr<P.zuend&&p>=P.zuend&&ei>0&&(Ms=lt,je.uWelle0.value.set(bo.x,bo.y,bo.z,lt),Zt.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Nr=p;let vt=lt-Ms,rn=Ms>0&&vt>=0&&vt<4,fn=rn?(1-Math.exp(-vt*30))*Math.exp(-vt*3):0,Xe=lt-Bh,$t=Bh>0&&Xe>=0&&Xe<3&&p<P.zuend?(1-Math.exp(-Xe*20))*Math.exp(-Xe*2.4):0,kt=gt.material.uniforms;gt.visible=Fr>.002&&os<1&&p<P.zuend+.004,gt.visible&&(gt.position.copy(zn),kt.uR.value=Hl,kt.uB.value=(l?.019:.0165)*(1-.4*ci)+.005,kt.uA.value=f(0,.22,Fr)*(.8+2*ci*ci+.55*$t)*(1-os),kt.uEng.value=ci,kt.uInnen.value=.1*Fr+1.25*Math.pow(ci,1.5));let Ae=yt.material.uniforms;if(yt.visible=rn||ci>.02&&os<1,yt.visible){let Dt=rn?bo:zn,dn=2*Math.max(.5,li.copy(Dt).sub(It.position).dot(as))*y/innerHeight;yt.position.copy(Dt),Ae.uPx.value=l?620:900,yt.scale.setScalar(Ae.uPx.value*dn),Ae.uA.value=rn?vt:-1,Ae.uEng.value=ci*ci*(1-os)}if(ht.visible=rn&&vt<1,ht.visible){let Dt=ht.material.uniforms;ht.position.copy(bo),Dt.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-vt*4.5)),Dt.uB.value=.012+.03*vt,Dt.uA.value=Math.exp(-vt*5.5)*.55*(1-Math.exp(-vt*40))}let Rt=te.material.uniforms,Lt=p>P.zuend,Yt=0,Hn=-1,rt=0,Ln=0;if(Xt.forEach(function(Dt,dn){let on=Se(dn),Sn=Lt?d((x-(on-Ee))/Ee,0,1):0;Dt.z.set(Sn*Sn*(3-2*Sn)*.55+Sn*.45,f(on+.05,on+1.05,x),f(on-Ee+.3,on-.2,x)*(1-f(on+.9,on+2.7,x)),Lt?f(on-Ee,on-Ee+.32,x):0);let pn=Lt?f(on,on+.32,x):0;Yt+=pn,Oh!==null&&Oh<on&&x>=on&&ei>0&&Lt?(Dt.blitzZeit=lt,Dt.tAn=-99,Zt.ereignis("muendung",dn)):x<on-.05&&(Dt.blitzZeit=-99,Dt.tAn=-99);let ae=lt-Dt.blitzZeit,At=Dt.blitzZeit>0&&ae>=0&&ae<4,Un=At?Math.exp(-ae*2.1)*(1-Math.exp(-ae*16)):0,sn=on-I,En=At?sn+ae*2.6:99;if(Dt.blitz=Lt?.45*Math.exp(-Math.pow((x-on)/.38,2))+.9*Un:0,At&&En>=x-.05&&Dt.tAn<0&&(Dt.tAn=lt),Rt.uKom.value[dn].set(sn,pn,En,At?Math.exp(-ae*.9)*(1-Math.exp(-ae*25))*(1-f(x-.1,x+.3,En))*1.1:0),Dt.tAn>0){let Bn=lt-Dt.tAn;Bn<2.5&&(Ln=Math.max(Ln,(1-Math.exp(-Bn*14))*Math.exp(-Bn*2.4)))}Dt.blitz>rt&&(rt=Dt.blitz,Hn=dn)}),Oh=x,un.visible=Lt&&x>Se(0)-Ee-.05&&x<Se(Pt-1)+2.8,Qt.visible=rt>.01,Qt.visible){let Dt=Xt[Hn],dn=Qt.material.uniforms,on=2*Math.max(.5,li.copy(Dt.p[3]).sub(It.position).dot(as))*y/innerHeight;dn.uStark.value=Math.min(.9,.75*rt),dn.uUnruhe.value=.15,dn.uGlimm.value=0,dn.uSplit.value.set(9,0),dn.uBunt.value=0,dn.uWeich.value=1,hh(Qt,Dt.p[3],1.4+1.4*rt,(15+26*rt)*(l?.7:1),on)}let Dn=2*Math.max(.5,Math.hypot(It.position.x,It.position.z))*y/innerHeight;te.visible=p>=P.zuend-.001&&x>pt+.005&&x<30,te.visible&&(Rt.uKern.value=(l?1.3:1.55)*Dn,Rt.uEnde.value=x,Rt.uAn.value=1,Rt.uZuend.value=rn?Math.exp(-vt*5)*.6:0,Rt.uBreit.value=Math.min(1.8,((Rt.uKern.value*(1+Pt*Rt.uSchritt.value)*2.7+2*Dn)*2+4*Dn)*2.8*3.4));let Nn=ct/In,qn=f(pt,zt,x),$i=1-f(.5,.9,Nn),Vi=Math.abs(ei);Dh-=c,(Dh<=0||Vi>.02&&xp<=.02&&lt-zl>.7)&&$i>0&&$>.9&&(zl=lt,Lh=lt*7.31%1,Dh=3+lt*3.7%1*1.4),xp=Vi;let Xn=lt-zl;O.uSplit.value.set($i>0?Xn:9,Lh);let tn=lt-Fh,ui=Math.max(Mo,tn>=0&&tn<3.5?Math.exp(-tn*2.3):0)*1.45;O.uGlimm.value=(Math.exp(-Xn*5)*.55+Math.min(.6,Vi*7))*(.35+.65*$i)+et*.7+je.uPuls.value*.5+de*1.4+ui*1.05+$t*.9+ci*ci*(1-os)*.8+fn*1.2+Ln*.9,O.uGlimm.value+=.7*f(.92,1,Nn)*(1-os),O.uUnruhe.value=(1-.62*Nn)*(1-.5*qn)+ci*(1-os)*.5,O.uFlach.value=ee,O.uStark.value=$*(1-f(-.2,4,x)*.85);let Zn=f(P.zuend-.0015,P.zuend+.0025,p),hi=1-.5*Math.pow(ci,1.4),ls=f(.92,1,Nn)*(1-Zn),xi=(ge<.05?ie:2.4+4.6*Nn+.6*qn+et*.9)*(1+.9*de+.36*ui+.3*$t+.25*Ln),Ss=(13+37*Nn+14*qn)*(1+et*.12+1.5*de+.42*ui+.3*$t+.18*Ln)*(l?.65:1)*hi*(1+.3*ls),Ji=(2.2+.22*Yt)*(1+.35*Ln)*(l?.85:1),Bs=(13+1.6*Yt)*(1+.45*Ln+.35*fn)*(l?.75:1);hh(ma,zn,xi+(Ji-xi)*Zn,Ss+(Bs-Ss)*Zn,H),ma.visible=O.uStark.value>.002,O.uWarm.value=f(0,.3,Nn)*(1-Zn)*(1-.6*ci),je.uFunkeL.value.set(zn.x,zn.y,zn.z,O.uStark.value*(.6+.9*Nn+.5*$t+.5*ci*(1-os)+1.6*fn+.6*Ln)),je.uRingL.value.set(zn.x,zn.y,zn.z,Hl),je.uRingHell.value=gt.visible?f(0,.5,Fr)*(.35+2*ci)*(1-os):0,je.uStrahlL.value.set(pt,x,te.visible?(.42+.085*Yt)*(1+1.5*fn):0,Rt.uKern.value*(1+Rt.uSchritt.value*Yt)*2.7+2*Dn),Fp=Yt}ke.forEach(function(c){let p=c.b/2+.04,x=c.h/2+.04,y=[],C=[];[[0,x,p,x,0,.25],[p,x,p,-x,.25,.7],[p,-x,0,-x,.7,1]].forEach(O=>{[1,-1].forEach($=>{y.push(O[0]*$,O[1],0,O[2]*$,O[3],0),C.push(O[4],O[5])})});let H=new wn;H.setAttribute("position",new Cn(y,3)),H.setAttribute("aL",new Cn(C,1));let q=new Ys(H,ho.material.clone());q.renderOrder=16,q.frustumCulled=!1,c.gruppe.add(q),c.rahmen=q.material.uniforms});let Np=xe.farben.map(function(c,p){let x=Bl("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");x.fest=!0,x.platz=x.el.querySelector("i"),x.platzA=-1,x.sicht=0;let y={};return g(Kt(p)).getRGB(y,mi),x.el.style.setProperty("--lw-f","rgb("+[y.r,y.g,y.b].map(C=>Math.round((C*.42+.58)*255)).join(",")+")"),x.wo=function(){return x.sicht},x}),Ra=[],Xh=[],Bp=new Float32Array(Z),Zh=new Float32Array(Z),Yh=h(),ql=h(),kn=h(),Ns=h();for(let c=0;c<Z;c++)Ra.push(h()),Xh.push({x:0,y:0,w:0});let Ao=new wn,Op=new Float32Array(Z*6),Kh=new Float32Array(Z*2);Ao.setAttribute("position",new wt(Op,3).setUsage(is)),Ao.setAttribute("aA",new wt(Kh,1).setUsage(is));let Xl=new Ys(Ao,new Wt(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},Gn)));Xl.frustumCulled=!1,Xl.renderOrder=5,bn.add(Xl);let $h=-1,zp=0,Zl=1.4,Yl=null;function kp(){let c=Math.tan(ya*Math.PI/360),p=It.aspect<.8;!Yl&&tr&&(Yl=tr.closest(".lw-text"));let x=Yl?Yl.offsetTop:0;return(x>20?1-2*Math.max(p?120:96,x-(p?26:58))/innerHeight:p?.7:.53)*6.2*c}function _g(c,p){let x=Math.tan(It.fov*Math.PI/360),[y,C]=ke;if(p>4.7&&p<C.oben_s-3){It.getWorldDirection(as),Yh.setFromMatrixColumn(It.matrixWorld,0),ql.setFromMatrixColumn(It.matrixWorld,1);let ee=0;for(let de=0;de<Z;de++){let _e=Xh[de];le(de,p,Mn,Ra[de],Ns),_e.w=2*Math.max(.5,li.copy(Ra[de]).sub(It.position).dot(as))*x/innerHeight,li.copy(Ra[de]).project(It),_e.x=(li.x*.5+.5)*innerWidth,_e.y=(-li.y*.5+.5)*innerHeight,ee=Math.max(ee,_e.y),le(de,p+.85,Mn,kn,Ns),kn.project(It),Bp[de]=(kn.x*.5+.5)*innerWidth}let ie=ee+(l?46:70);for(let de=0;de<Z;de++)Zh[de]=d(Bp[de],70,innerWidth-70);let ge=1-f(K+2.6,K+4.2,p);for(let de=0;de<Z;de++){let _e=Np[de],Fe=Xh[de],Je=ut(de),ct=l?4.9+.5*de:5+.29*de,et,Ot;if(l)et=f(ct-.1,ct+.05,p)*(1-f(ct+.27,ct+.39,p))+f(Je-.83,Je-.63,p)*(de<Z-1?1-f(Je-.05,Je+.13,p):1-f(Je+.35,Je+.7,p)),Ot=f(Je-.83,Je-.63,p);else{et=f(Je-.95,Je-.45,p)*ge,Ot=f(Je-.4,Je-.15,p)*(de<Z-1?1-f(Je+M-.65,Je+M-.42,p):1)*(1-f(K+1.6,K+2.6,p));let vt=d(Math.round((p-T)/M),0,Z-1),rn=f(T-1.2,T-.7,p)*(1-f(K+.4,K+1.2,p));de!==vt&&(et*=1-.55*rn)}let tt=de===y.leit?f(Qe+.05,Qe+1.05,p)*(1-f(y.oben_s-3.9,y.oben_s-2.7,p)):de===C.leit?f(y.unten_s+5.2,y.unten_s+6.2,p)*(1-f(C.oben_s-3.9,C.oben_s-2.7,p)):0;et=Math.max(et,tt),Ot=Math.max(Ot,f(.5,1,tt));{let vt=tt>.02?de===y.leit?y.leitText:C.leitText:xe.farben[de][1];_e.platz.textContent!==vt&&(_e.el.classList.toggle("lw-leit",tt>.02),_e.platz.textContent=vt,_e.breit=Math.max(_e.el.offsetWidth,_e.platz.offsetWidth)+8||0)}_e.sicht=et,_e.ort.copy(Ra[de]).addScaledVector(Yh,(Zh[de]-Fe.x)*Fe.w).addScaledVector(ql,(Fe.y-ie)*Fe.w),Math.abs(Ot-_e.platzA)>.004&&(_e.platzA=Ot,_e.platz.style.opacity=Ot.toFixed(3));let _t=(ie-15-Fe.y-10)/Math.max(1,ie-Fe.y);li.copy(Ra[de]).addScaledVector(ql,-10*Fe.w),kn.copy(li).addScaledVector(Yh,(Zh[de]-Fe.x)*Fe.w*_t).addScaledVector(ql,-(ie-15-Fe.y-10)*Fe.w),Op.set([li.x,li.y,li.z,kn.x,kn.y,kn.z],de*6),Kh[de*2]=et*.22,Kh[de*2+1]=et*.8}Ao.attributes.position.needsUpdate=!0,Ao.attributes.aA.needsUpdate=!0}else for(let ee=0;ee<Z;ee++)Np[ee].sicht=0;Xl.visible=!1;let q=d(Math.floor((p-T)/M)+1,0,Z);q>$h&&$h>=0&&ei>0&&lt-zp>.09&&(zp=lt,Zt.ereignis("bahn",q-1)),$h=q;let O=f(Oe-1.5,Oe+1.2,p),$=El.material.uniforms;if(El.visible=O>.001,El.visible){It.getWorldDirection(as);let ee=2*Math.max(.5,li.copy(Nd).sub(It.position).dot(as))*x/innerHeight;Zl+=(kp()-Zl)*(1-Math.exp(-c*5)),$.uStark.value=O,$.uGlimm.value=je.uPuls.value*.7,$.uUnruhe.value=.8-.1*Ma,$.uBunt.value=.6+.1*Ma,hh(El,Nd,3.2+Ma*1.5+je.uPuls.value*1.2,(24+Ma*13)*(l?.7:1),ee)}}window.addEventListener("resize",Ih),Ih(),Fl();let Jh=new jr,Ro=R,Qh=!0,jh=!document.hidden,lt=0,Co=null,Kl=-99,ef=null,$l=0,Hp=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){jh=!document.hidden,jh&&(Jh.getDelta(),af(1500),Nt.letzt=0,requestAnimationFrame(rf))}),window.addEventListener("resize",function(){af(1500)});let tf=h(),bs=h(),Po=h(),nf=h(),cr=new $n,yg=new $n,Mg=new $n,bg=new es,sf=h(),Sg=new $n;function wg(c,p){let x=1-f(-1.5,1.5,c),y=p&&Ft<P.zuend?1-f(oe+.0015,P.zuend-.005,Ft):0,C=p?1-y:1;da.a.material.uniforms.uDa.value=C,da.b.visible=y>.002,da.b.material.uniforms.uDa.value=y,co.a.visible=x*C>.001,co.a.material.uniforms.uHell.value=x*C,co.b.visible=x*y>.002,co.b.material.uniforms.uHell.value=x*y,y>.002&&(sf.set(0,-c,0),[da.b,co.b].forEach(function(H){H.quaternion.copy(Ea),H.position.copy(sf).applyQuaternion(Ea).negate().add(sf)})),pa.quaternion.copy(p?Ea:Sg)}function rf(){if(!jh)return;requestAnimationFrame(rf);let c=Math.min(Jh.getDelta(),.05);if(Ki)return;lt+=c,Ft<0?(Ft=nr,vo=Ft):Ft+=(nr-Ft)*(1-Math.exp(-c*6.5)),Math.abs(nr-Ft)<2e-5&&(Ft=nr),ei+=((Ft-vo)/Math.max(c,.001)-ei)*(1-Math.exp(-c*8)),vo=Ft;let p=yh(Ft),x=mo(Ft);bl(x,Qh?9:c),$l+=((x-(ef===null?x:ef))/Math.max(c,.001)-$l)*(1-Math.exp(-c*10)),ef=x,je.uZug.value=d($l*.11,-1.3,1.3),je.uFront.value=x,je.uZeit.value=lt,xh.uniforms.uZeit.value=lt%10,je.uPuls.value*=Math.exp(-c*2.2),je.uFluss.value+=c*(.85+1.25*Math.max(0,$l)),je.uNebel.value=1-f(-3,2,x),pa.visible=je.uNebel.value>.001,Ls+=(ir-Ls)*(1-Math.exp(-c*3.5)),rr+=(sr-rr)*(1-Math.exp(-c*3.5)),Lr+=((ar?1:0)-Lr)*(1-Math.exp(-c*5)),je.uMausAn.value=Lr,ar&&je.uMaus.value.set(ir,-sr),or*=Math.exp(-c*1.4),xo+=(or-xo)*(1-Math.exp(-c*5));let y=d(Ls+xo,-1.4,1.4);Z0(Ft,y),Co===null?x>=0&&i.classList.add("lw-gebrochen"):Co<0&&x>=0?(Kl=lt,i.classList.add("lw-gebrochen"),je.uWelle0.value.set(js.x,js.y,js.z,lt),Zt.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):x<-.3&&Co>=-.3&&i.classList.remove("lw-gebrochen"),Co=x,Hp!==null&&(Kl=lt-Hp,je.uWelle0.value.set(js.x,js.y,js.z,Kl));let C=lt-Kl,H=C<6?Math.exp(-C*1.7):0,q=C<2?Math.exp(-C*11):0,O=C<3?Math.exp(-C*2.4)*(1-Math.exp(-C*22)):0,$=f(-2,-1.3,x),ee=f(-1.5,-1,x)*(1-f(14,22,x)),ie=.44*(1-f(-1.6,-.9,x)),ge=Math.exp(-Math.pow((x+.86)/.1,2));ho.material.uniforms.uZeichne.value=$,ho.material.uniforms.uAn.value=1-f(12,20,x)*.9+ge*1.5,ho.visible=$>0&&x<24,Pr.uniforms.uLicht.value=ee,zd.uniforms.uLicht.value=ee,Pr.uniforms.uBruch.value=H,Pr.uniforms.uGlut.value=f(Ve-2.5,Ve+.1,x)*(1-f(10,20,x)*.7)+H*1.2,Pr.uniforms.uFarbig.value=f(-.1,.3,x),uo.visible=dh.visible=ee>.002,fo.material.uniforms.uInnen.value=d((x-Ve)/-Ve,0,1)*1.15,fo.visible=x>Ve&&x<26;let de=f(-2,-1.3,x)*(1-f(.6,3.5,x)),_e=R+(Math.sin(lt*.5)*.012+Ls*.13)*de;Math.abs(_e-Ro)>1e-5&&(Ro+=(_e-Ro)*(1-Math.exp(-c*7)),B0(Ro)),ga.rotation.z=Ro-R+ie,ga.rotation.x=rr*.1*de,ga.rotation.y=Math.sin(lt*.3)*.03+Ls*.06*de,Ps.material.uniforms.uBruch.value=H,Ps.material.uniforms.uGrell.value=q,Ps.material.uniforms.uRest.value=f(-.05,.4,x)*(1-f(3,7,x)),Ps.visible=x>-.1&&x<8,ms.material.uniforms.uR.value=C*.16,ms.material.uniforms.uA.value=C<5?Math.exp(-C*1.1)*1.4:0,ms.visible=C<5,je.bandHell.value=1+H*.9;let Fe=-1,Je=-1,ct=0,et=0;if(ke.forEach((Ae,Rt)=>{let Lt=d((x-Ae.oben_s)/(Ae.unten_s+.4-Ae.oben_s),0,1),Yt=f(Ae.s+1,Ae.s+2.6,p),Hn=f(Ae.oben_s-2.2,Ae.oben_s-.3,x);Ae.auf=Lt,Ae.fern=Yt,Ae.flaeche.uAuf.value=Lt,Ae.schein.uAn.value=f(.1,1,Lt),Ae.rahmen.uZeichne.value=Hn,Ae.rahmen.uAn.value=1-.8*f(.05,.9,Lt),Ae.gruppe.visible=Hn>0&&p<Ae.s+9,Lt>.985&&Yt<.03&&(Fe=Rt),Lt>.3&&Yt<.6&&(Je=Rt),Lt>.985&&!Ae.fertig?(Ae.fertig=!0,Co!==null&&ei>1e-5&&(Ae.moment=lt,je.uWelle0.value.set(ze,-Ae.s,0,lt),je.uWelle1.value.set(ze,-Ae.s,0,lt),Zt.ereignis("werk",Rt))):Lt<.5&&(Ae.fertig=!1);let rt=lt-Ae.moment,Ln=rt<3?Math.exp(-rt*3.2)*(1-Math.exp(-rt*30)):0;Ae.flaeche.uBlitz.value=Ln,Ae.schein.uAn.value*=1+2.6*Ln,Ae.ring.visible=rt<4.5,Ae.ring.visible&&(Ae.ring.material.uniforms.uR.value=rt*.2+.12,Ae.ring.material.uniforms.uA.value=Math.exp(-rt*1.2)*1.1),ct=Math.max(ct,Ln),et=Math.max(et,rt<3?Math.exp(-rt*2.6)*(1-Math.exp(-rt*22)):0);let Dn=Fe===Rt?1:0;Ae.gruppe.rotation.y+=(Ls*.09*Dn-Ae.gruppe.rotation.y)*(1-Math.exp(-c*4)),Ae.gruppe.rotation.x+=(rr*.06*Dn-Ae.gruppe.rotation.x)*(1-Math.exp(-c*4))}),x>Be[0]-9&&!_a.length&&(_a=Vd.map(vh)),Fe===0&&_a.length){Cl+=c;let Ae=ke[0].flaeche;Cl>4.2?(Ae.uBild.value=_a[Rl],Rl=(Rl+1)%_a.length,Ae.uBild2.value=_a[Rl],Ae.uMisch.value=0,Cl=0):Ae.uBild2.value!==Al&&(Ae.uMisch.value=f(3,4.2,Cl))}if(x>Be[1]-12&&H0(),Ai){let Ae=ke[1].auf>.5&&ke[1].fern<.6;if(Ae&&Ai.paused){let Lt=Ai.play();Lt&&Lt.catch&&Lt.catch(function(){})}else!Ae&&!Ai.paused&&Ai.pause();let Rt=ke[1].flaeche;Rt.uMisch.value+=((po&&Ae?1:0)-Rt.uMisch.value)*(1-Math.exp(-c*3))}let Ot=Ms>0&&lt-Ms>=0&&lt-Ms<2?Math.exp(-(lt-Ms)*9)*.6:0;ki.strength=.5+.22*f(.3,1,Ft)+q*.9+H*.2+ct*.45+Ot*.5,xh.uniforms.uSaum.value=7e-4*f(-.5,.5,x)+H*.012+Math.min(.004,Math.abs(ei)*.02)*f(-.6,.4,x);let tt=$d(p),_t=lt-Ms,vt=Ms>0&&_t>=0&&_t<3?Math.exp(-_t*2.6)*(1-Math.exp(-_t*22)):0,rn=Wd(p)+O*1.3+et*.55+vt*.45,fn=qd(p)+y*.3*tt+Math.sin(lt*.17)*.015*tt,Xe=Xd(p)-rr*.5*tt+Math.sin(lt*.23)*.03*tt;if(bs.set(Kd(p)+Math.sin(fn)*rn,-p+Xe,Math.cos(fn)*rn),ba.set(Yd(p)+y*.42*tt,-p-Zd(p)-f(Oe-6,Oe-1,p)*Zl-rr*.2*tt,0),O>.001&&(bs.x+=Math.sin(C*41)*.05*O,bs.y+=Math.cos(C*53)*.05*O),vt>.001&&(bs.x+=Math.sin(_t*37)*.025*vt,bs.y+=Math.cos(_t*47)*.03*vt),l){let Ae=ke[0],Rt=f(Qe-.2,Qe+1.3,x)*(1-f(Ae.oben_s-7,Ae.oben_s-3.2,x))*1.05;bs.x-=Rt,ba.x-=Rt}{let Ae=f(.15,.85,pe(Ft)),Rt=Ft>=oe,Lt=Ae*Lr*(1-f(P.eng[0],P.zuend-.002,Ft));cr.identity(),nf.set(0,1,0),Ae>.001&&Ft<P.zuend&&(Po.set(0,-x,0),Rt||cr.slerp(yg.copy(Ea).invert(),Ae),cr.multiply(Mg.setFromEuler(bg.set(rr*.05*Lt,Ls*.07*Lt,0))),bs.sub(Po).applyQuaternion(cr).add(Po),ba.sub(Po).applyQuaternion(cr).add(Po),nf.applyQuaternion(cr)),wg(x,Rt)}It.position.copy(bs),It.up.copy(nf),It.lookAt(ba),pa.position.copy(bs),je.uFokus.value=bs.distanceTo(ba);let $t=f(P.zuend-.004,P.zuend+.004,Ft)*(1-f(re-.01,re+.02,Ft));It.rotateZ(d(ei*1.4,-.07,.07)*(1-.7*f(1,6,p))*(1-$t)-y*.055*tt*(1-.6*$t));let kt=ya+d(Math.abs(ei)*70,0,7)+O*6+et*3.5+vt*2.5;Math.abs(It.fov-kt)>.01&&(It.fov+=(kt-It.fov)*(1-Math.exp(-c*6)),It.updateProjectionMatrix()),It.updateMatrixWorld(),xg(c,Ft,x),_g(c,x);for(let Ae=0;Ae<Sa.length;Ae++){let Rt=Sa[Ae];Rt.wo&&Rt.zeige(Rt.wo())}if(Eh.forEach((Ae,Rt)=>{let Lt=ke[Rt],Yt=Je===Rt;if(Yt){Lt.gruppe.updateMatrixWorld();let Hn=1e9,rt=1e9,Ln=-1e9,Dn=-1e9;for(let Nn=0;Nn<4;Nn++){tf.set((Nn%2?.5:-.5)*Lt.b,(Nn<2?.5:-.5)*Lt.h,0).applyMatrix4(Lt.gruppe.matrixWorld).project(It);let qn=(tf.x*.5+.5)*innerWidth,$i=(-tf.y*.5+.5)*innerHeight;Hn=Math.min(Hn,qn),rt=Math.min(rt,$i),Ln=Math.max(Ln,qn),Dn=Math.max(Dn,$i)}Ae.style.left=Hn+"px",Ae.style.top=rt+"px",Ae.style.width=Ln-Hn+"px",Ae.style.height=Dn-rt+"px"}Ae.hidden===Yt&&(Ae.hidden=!Yt,!Yt&&Us&&Us.classList.remove("lw-tauchen"))}),go){let Ae=performance.now(),Rt=Ae-np,Lt=!bh&&Ft<.02,Yt=Ae<Sh&&Rt>250,Hn=Dr>.5&&Ft<oe,rt=(Lt||Yt||Rt>(Hn?900:1800)&&Ft<Pl-.04)&&!Ki&&Ft<Pl-.005;if(go.classList.toggle("lw-an",rt),go.classList.toggle("lw-gross",Lt||Yt||Hn&&Rt>2600),Mh){let Ln=Lt?"Nach unten scrollen":Je>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Mh.textContent!==Ln&&(Mh.textContent=Ln)}}Ft<Pl-.01&&(xs*=Math.exp(-c*.8)),Zt.stille(xs),Zt.takt(c,Ft,ei,x>=0,f(.86,Pl+.02,Ft)),uo.visible&&(Hd.forEach(Ae=>{Ae.userData.s=Ae.visible,Ae.visible=!1}),Vn.setRenderTarget(fh),Vn.clear(),Vn.render(bn,It),Vn.setRenderTarget(null),Hd.forEach(Ae=>{Ae.visible=Ae.userData.s})),Ir.render(c),Qh&&(Qh=!1,i.classList.add("lw-bereit")),Eg()}let Nt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0};function af(c){Nt.ruhBis=Math.max(Nt.ruhBis,performance.now()+c),Nt.t=0,Nt.n=0}function of(c){let p=Nt.stufe,x=Oi[p],y=Oi[c],C=performance.now();if(c>p&&C-Nt.hochZeit<2e4&&(Nt.gesperrt[p]=!0),c<p&&(Nt.hochZeit=C),Nt.stufe=c,Nt.gut=0,Nt.schlecht=0,Nt.wechsel++,i.setAttribute("data-lw-stufe",c),je.uMenge.value=y.menge,y.pr!==x.pr||y.schein!==x.schein){ua=y.schein,Vn.setPixelRatio(y.pr);let H=Ft;Ih(),Ft=H,vo=H}af(1500)}function Eg(){let c=performance.now(),p=Nt.letzt?(c-Nt.letzt)/1e3:0;if(Nt.letzt=c,!p||c<Nt.ruhBis){Nt.t=0,Nt.n=0;return}if(p>.2){Nt.t=0,Nt.n=0;return}if(Nt.t+=p,Nt.n++,Nt.t<2)return;let x=Nt.n/Nt.t;Nt.bps=x,Nt.t=0,Nt.n=0,x<30?(Nt.gut=0,++Nt.schlecht>=3&&Nt.stufe<Oi.length-1&&of(Nt.stufe+1)):x>50?(Nt.schlecht=0,++Nt.gut>=(l?8:5)&&Nt.stufe>0&&!Nt.gesperrt[Nt.stufe-1]&&of(Nt.stufe-1)):(Nt.schlecht=0,Nt.gut=0)}n.has("p")&&(vs=d(parseFloat(n.get("p"))||0,0,1),nr=vs);let lf=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Tg={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(lf&&vs===null){let c=Yi.find(p=>p.ort===lf[1])||Yi.find(p=>p.ort===Tg[lf[1]]);c&&c.von>0&&(Ll((c.von+c.bis)/2,!0),Fl(),bh=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Ft,ort:Qd(Math.max(0,Ft)),tau:yh(Math.max(0,Ft)),front:je.uFront.value,leicht:l,abstand:_h,ton:Zt.zustand(),pegel:Zt.pegel(),tonAn:Zt.laeuft(),leiser:Zt.leiser(),neigung:Ls+xo,sEin:Ve,funke:[zn.x,zn.y,zn.z],punktOk:ng}},wolke:function(){return Te.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return ti.map(c=>[+Te[c].vz.toFixed(2),+(Te[c].g-Te[c].reise).toFixed(3),+Te[c].t.toFixed(2),Math.round(Te[c].sx),Math.round(Te[c].sy),Te[c].zeigen?1:0,+Te[c].lbl.toFixed(2),+(Te[c].nah||0).toFixed(2),(Te[c].spruch||"").replace(/<[^>]+>/g,""),+(Te[c].bew||0).toFixed(2),Te[c].schweif])},wolkeStand:function(){return{g:(mo(Math.max(0,Ft))-we)/(st-we),geburt:pe(Math.max(0,Ft)),wunschLetzt:Ta,wunschAb:Fh,zeit:lt,roh:Ph(Math.max(0,Ft)),dehnF:_s.f}},roh:function(c){return Ph(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Ur.toFixed(2)};return ti.forEach(p=>{let x=Te[p];if(x.zeigen){c.zeigen++;return}if(x.t>0){c.fliegt++;return}if(x.sperre>lt){c.sperre++;return}if(!(x.g-x.reise-Nh>.035)){c.baldLos++;return}if(!Gh(x,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return ti.forEach(p=>{let x=Te[p],y=x.schild;if(!y||!y.da)return;let C=+y.el.style.opacity;if(!(C>.05))return;let H=y.el.getBoundingClientRect();c.push({text:(x.spruch||"").replace(/<[^>]+>/g,""),a:+C.toFixed(2),x0:Math.round(H.left),y0:Math.round(H.top),x1:Math.round(H.right),y1:Math.round(H.bottom),t:+x.t.toFixed(2),vz:+x.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(Hi),funke:[Math.round(Ri),Math.round(Fs)],tempo:+Ur.toFixed(3),g:+Nh.toFixed(3),winkel:+dp.toFixed(3),punkte:Te.filter(p=>p.sx>-900).length}},zuendung:function(){return{ringDa:+Fr.toFixed(3),kEng:+ci.toFixed(3),koll:+os.toFixed(3),rRing:+Hl.toFixed(3),ring:gt.visible,front:+je.uFront.value.toFixed(3),sZuend:pt,zuendZeit:Ms,strahl:te.visible,eingemuendet:+Fp.toFixed(2),funke:[ma.visible,+ma.material.uniforms.uStark.value.toFixed(3),+ma.scale.x.toFixed(4)],zufluesse:Xt.map(c=>[+Se(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:te.material.uniforms.uKom.value.map(c=>c.toArray().map(p=>+p.toFixed(2))),hand:Ft>=oe,umweltGedreht:da.b.visible?+da.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=Oi[Nt.stufe];return{stufe:Nt.stufe,von:Oi.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Nt.bps),wechsel:Nt.wechsel,gesperrt:Object.keys(Nt.gesperrt).join(",")}},stufe:function(c){return of(d(c|0,0,Oi.length-1)),Oi[Nt.stufe]},szene:bn,oeffne:ip,zu:Dl,klang:Zt,schild:Bl,schilder:Sa,kamera:It,zeiger:function(c,p){ir=c,sr=p,ar=!0,Ah=!0,sp+=.05},setze:function(c,p){if(c===null){vs=null,Fl();return}vs=d(+c||0,0,1),nr=vs,p&&(Ft=vs,vo=vs)}},requestAnimationFrame(rf)})();
