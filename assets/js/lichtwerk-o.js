/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var A0=0,Kd=1,R0=2;var $d=1,C0=2,hr=3,$s=0,Wi=1,Ui=2,Js=0,La=1,da=2,Jd=3,Qd=4,ju=5,oa=100,P0=101,I0=102,L0=103,D0=104,U0=200,eh=201,F0=202,N0=203,yu=204,Lo=205,B0=206,z0=207,O0=208,k0=209,H0=210,V0=211,G0=212,W0=213,q0=214,th=0,nh=1,ih=2,Da=3,sh=4,rh=5,ah=6,oh=7,jd=0,X0=1,Z0=2,Nr=0,lh=1,ch=2,uh=3,hh=4,Y0=5,fh=6,Vo=7;var ep=300,Ha=301,Va=302,dh=303,ph=304,nc=306,Mu=1e3,aa=1001,bu=1002,ss=1003,K0=1004;var ic=1005;var Ps=1006,mh=1007;var pa=1008;var fr=1009,tp=1010,np=1011,Go=1012,gh=1013,ma=1014,Hs=1015,rs=1016,vh=1017,xh=1018,Ga=1020,ip=35902,sp=1021,rp=1022,xs=1023,ap=1024,op=1025,Ia=1026,Ua=1027,lp=1028,_h=1029,cp=1030,yh=1031;var Mh=1033,sc=33776,rc=33777,ac=33778,oc=33779,bh=35840,Sh=35841,wh=35842,Eh=35843,Th=36196,Ah=37492,Rh=37496,Ch=37808,Ph=37809,Ih=37810,Lh=37811,Dh=37812,Uh=37813,Fh=37814,Nh=37815,Bh=37816,zh=37817,Oh=37818,kh=37819,Hh=37820,Vh=37821,lc=36492,Gh=36494,Wh=36495,up=36283,qh=36284,Xh=36285,Zh=36286;var Pl=2300,Su=2301,_u=2302,Bd=2400,zd=2401,Od=2402;var $0=3200,J0=3201;var Q0=0,j0=1,Br="",Di="srgb",Fa="srgb-linear",Il="linear",On="srgb";var Pa=7680;var kd=519,eg=512,tg=513,ng=514,hp=515,ig=516,sg=517,rg=518,ag=519,Hd=35044,Vs=35048;var fp="300 es",cr=2e3,Ll=2001,Dr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ts=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hd=Math.PI/180,wu=180/Math.PI;function Wo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ts[i&255]+ts[i>>8&255]+ts[i>>16&255]+ts[i>>24&255]+"-"+ts[e&255]+ts[e>>8&255]+"-"+ts[e>>16&15|64]+ts[e>>24&255]+"-"+ts[t&63|128]+ts[t>>8&255]+"-"+ts[t>>16&255]+ts[t>>24&255]+ts[n&255]+ts[n>>8&255]+ts[n>>16&255]+ts[n>>24&255]).toLowerCase()}function Rn(i,e,t){return Math.max(e,Math.min(t,i))}function d1(i,e){return(i%e+e)%e}function fd(i,e,t){return(1-t)*i+t*e}function bl(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ms(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rn(this.x,e.x,t.x),this.y=Rn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rn(this.x,e,t),this.y=Rn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],v=n[7],p=n[2],d=n[5],S=n[8],C=s[0],M=s[3],x=s[6],W=s[1],N=s[4],D=s[7],Q=s[2],X=s[5],J=s[8];return r[0]=a*C+o*W+l*Q,r[3]=a*M+o*N+l*X,r[6]=a*x+o*D+l*J,r[1]=u*C+h*W+v*Q,r[4]=u*M+h*N+v*X,r[7]=u*x+h*D+v*J,r[2]=p*C+d*W+S*Q,r[5]=p*M+d*N+S*X,r[8]=p*x+d*D+S*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],v=h*a-o*u,p=o*l-h*r,d=u*r-a*l,S=t*v+n*p+s*d;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/S;return e[0]=v*C,e[1]=(s*u-h*n)*C,e[2]=(o*n-s*a)*C,e[3]=p*C,e[4]=(h*t-s*l)*C,e[5]=(s*r-o*t)*C,e[6]=d*C,e[7]=(n*l-u*t)*C,e[8]=(a*t-n*r)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(dd.makeScale(e,t)),this}rotate(e){return this.premultiply(dd.makeRotation(-e)),this}translate(e,t){return this.premultiply(dd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dd=new _n;function dp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Do(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function og(){let i=Do("canvas");return i.style.display="block",i}var Jm={};function Wa(i){i in Jm||(Jm[i]=!0,console.warn(i))}function lg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function cg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ug(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Qm=new _n().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jm=new _n().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p1(){let i={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===On&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===On&&(s.r=Po(s.r),s.g=Po(s.g),s.b=Po(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Br?Il:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fa]:{primaries:e,whitePoint:n,transfer:Il,toXYZ:Qm,fromXYZ:jm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:e,whitePoint:n,transfer:On,toXYZ:Qm,fromXYZ:jm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),i}var Cn=p1();function Lr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Po(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vo,Eu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vo===void 0&&(vo=Do("canvas")),vo.width=e.width,vo.height=e.height;let n=vo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=vo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Do("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Lr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Lr(t[n]/255)*255):t[n]=Lr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},m1=0,Dl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Wo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pd(s[a].image)):r.push(pd(s[a]))}else r=pd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function pd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var g1=0,Gi=class i extends Dr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=aa,s=aa,r=Ps,a=pa,o=xs,l=fr,u=i.DEFAULT_ANISOTROPY,h=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Wo(),this.name="",this.source=new Dl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _n,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ep)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mu:e.x=e.x-Math.floor(e.x);break;case aa:e.x=e.x<0?0:1;break;case bu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mu:e.y=e.y-Math.floor(e.y);break;case aa:e.y=e.y<0?0:1;break;case bu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gi.DEFAULT_IMAGE=null;Gi.DEFAULT_MAPPING=ep;Gi.DEFAULT_ANISOTROPY=1;var Hn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],v=l[8],p=l[1],d=l[5],S=l[9],C=l[2],M=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(v-C)<.01&&Math.abs(S-M)<.01){if(Math.abs(h+p)<.1&&Math.abs(v+C)<.1&&Math.abs(S+M)<.1&&Math.abs(u+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let N=(u+1)/2,D=(d+1)/2,Q=(x+1)/2,X=(h+p)/4,J=(v+C)/4,ae=(S+M)/4;return N>D&&N>Q?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=X/n,r=J/n):D>Q?D<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(D),n=X/s,r=ae/s):Q<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(Q),n=J/r,s=ae/r),this.set(n,s,r,t),this}let W=Math.sqrt((M-S)*(M-S)+(v-C)*(v-C)+(p-h)*(p-h));return Math.abs(W)<.001&&(W=1),this.x=(M-S)/W,this.y=(v-C)/W,this.z=(p-h)/W,this.w=Math.acos((u+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rn(this.x,e.x,t.x),this.y=Rn(this.y,e.y,t.y),this.z=Rn(this.z,e.z,t.z),this.w=Rn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rn(this.x,e,t),this.y=Rn(this.y,e,t),this.z=Rn(this.z,e,t),this.w=Rn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tu=class extends Dr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Hn(0,0,e,t),this.scissorTest=!1,this.viewport=new Hn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ps,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Gi(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Dl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends Tu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ul=class extends Gi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ss,this.minFilter=ss,this.wrapR=aa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Au=class extends Gi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ss,this.minFilter=ss,this.wrapR=aa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],v=n[s+3],p=r[a+0],d=r[a+1],S=r[a+2],C=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=v;return}if(o===1){e[t+0]=p,e[t+1]=d,e[t+2]=S,e[t+3]=C;return}if(v!==C||l!==p||u!==d||h!==S){let M=1-o,x=l*p+u*d+h*S+v*C,W=x>=0?1:-1,N=1-x*x;if(N>Number.EPSILON){let Q=Math.sqrt(N),X=Math.atan2(Q,x*W);M=Math.sin(M*X)/Q,o=Math.sin(o*X)/Q}let D=o*W;if(l=l*M+p*D,u=u*M+d*D,h=h*M+S*D,v=v*M+C*D,M===1-o){let Q=1/Math.sqrt(l*l+u*u+h*h+v*v);l*=Q,u*=Q,h*=Q,v*=Q}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],v=r[a],p=r[a+1],d=r[a+2],S=r[a+3];return e[t]=o*S+h*v+l*d-u*p,e[t+1]=l*S+h*p+u*v-o*d,e[t+2]=u*S+h*d+o*p-l*v,e[t+3]=h*S-o*v-l*p-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),v=o(r/2),p=l(n/2),d=l(s/2),S=l(r/2);switch(a){case"XYZ":this._x=p*h*v+u*d*S,this._y=u*d*v-p*h*S,this._z=u*h*S+p*d*v,this._w=u*h*v-p*d*S;break;case"YXZ":this._x=p*h*v+u*d*S,this._y=u*d*v-p*h*S,this._z=u*h*S-p*d*v,this._w=u*h*v+p*d*S;break;case"ZXY":this._x=p*h*v-u*d*S,this._y=u*d*v+p*h*S,this._z=u*h*S+p*d*v,this._w=u*h*v-p*d*S;break;case"ZYX":this._x=p*h*v-u*d*S,this._y=u*d*v+p*h*S,this._z=u*h*S-p*d*v,this._w=u*h*v+p*d*S;break;case"YZX":this._x=p*h*v+u*d*S,this._y=u*d*v+p*h*S,this._z=u*h*S-p*d*v,this._w=u*h*v-p*d*S;break;case"XZY":this._x=p*h*v-u*d*S,this._y=u*d*v-p*h*S,this._z=u*h*S+p*d*v,this._w=u*h*v+p*d*S;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],v=t[10],p=n+o+v;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(n>o&&n>v){let d=2*Math.sqrt(1+n-o-v);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(o>v){let d=2*Math.sqrt(1+o-n-v);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+v-n-o);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),v=Math.sin((1-t)*h)/u,p=Math.sin(t*h)/u;return this._w=a*v+this._w*p,this._x=n*v+this._x*p,this._y=s*v+this._y*p,this._z=r*v+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ee=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(e0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(e0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),v=2*(r*n-a*t);return this.x=t+l*u+a*v-o*h,this.y=n+l*h+o*u-r*v,this.z=s+l*v+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rn(this.x,e.x,t.x),this.y=Rn(this.y,e.y,t.y),this.z=Rn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rn(this.x,e,t),this.y=Rn(this.y,e,t),this.z=Rn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return md.copy(this).projectOnVector(e),this.sub(md)}reflect(e){return this.sub(md.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},md=new ee,e0=new Ti,la=class{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zs):Zs.fromBufferAttribute(r,a),Zs.applyMatrix4(e.matrixWorld),this.expandByPoint(Zs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yc.copy(n.boundingBox)),Yc.applyMatrix4(e.matrixWorld),this.union(Yc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zs),Zs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sl),Kc.subVectors(this.max,Sl),xo.subVectors(e.a,Sl),_o.subVectors(e.b,Sl),yo.subVectors(e.c,Sl),jr.subVectors(_o,xo),ea.subVectors(yo,_o),Ta.subVectors(xo,yo);let t=[0,-jr.z,jr.y,0,-ea.z,ea.y,0,-Ta.z,Ta.y,jr.z,0,-jr.x,ea.z,0,-ea.x,Ta.z,0,-Ta.x,-jr.y,jr.x,0,-ea.y,ea.x,0,-Ta.y,Ta.x,0];return!gd(t,xo,_o,yo,Kc)||(t=[1,0,0,0,1,0,0,0,1],!gd(t,xo,_o,yo,Kc))?!1:($c.crossVectors(jr,ea),t=[$c.x,$c.y,$c.z],gd(t,xo,_o,yo,Kc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ar),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ar=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],Zs=new ee,Yc=new la,xo=new ee,_o=new ee,yo=new ee,jr=new ee,ea=new ee,Ta=new ee,Sl=new ee,Kc=new ee,$c=new ee,Aa=new ee;function gd(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Aa.fromArray(i,r);let o=s.x*Math.abs(Aa.x)+s.y*Math.abs(Aa.y)+s.z*Math.abs(Aa.z),l=e.dot(Aa),u=t.dot(Aa),h=n.dot(Aa);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var v1=new la,wl=new ee,vd=new ee,ca=class{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):v1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wl.subVectors(e,this.center);let t=wl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wl.copy(e.center).add(vd)),this.expandByPoint(wl.copy(e.center).sub(vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Rr=new ee,xd=new ee,Jc=new ee,ta=new ee,_d=new ee,Qc=new ee,yd=new ee,Na=class{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rr.copy(this.origin).addScaledVector(this.direction,t),Rr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xd.copy(e).add(t).multiplyScalar(.5),Jc.copy(t).sub(e).normalize(),ta.copy(this.origin).sub(xd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Jc),o=ta.dot(this.direction),l=-ta.dot(Jc),u=ta.lengthSq(),h=Math.abs(1-a*a),v,p,d,S;if(h>0)if(v=a*l-o,p=a*o-l,S=r*h,v>=0)if(p>=-S)if(p<=S){let C=1/h;v*=C,p*=C,d=v*(v+a*p+2*o)+p*(a*v+p+2*l)+u}else p=r,v=Math.max(0,-(a*p+o)),d=-v*v+p*(p+2*l)+u;else p=-r,v=Math.max(0,-(a*p+o)),d=-v*v+p*(p+2*l)+u;else p<=-S?(v=Math.max(0,-(-a*r+o)),p=v>0?-r:Math.min(Math.max(-r,-l),r),d=-v*v+p*(p+2*l)+u):p<=S?(v=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+u):(v=Math.max(0,-(a*r+o)),p=v>0?r:Math.min(Math.max(-r,-l),r),d=-v*v+p*(p+2*l)+u);else p=a>0?-r:r,v=Math.max(0,-(a*p+o)),d=-v*v+p*(p+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(xd).addScaledVector(Jc,p),d}intersectSphere(e,t){Rr.subVectors(e.center,this.origin);let n=Rr.dot(this.direction),s=Rr.dot(Rr)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,v=1/this.direction.z,p=this.origin;return u>=0?(n=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(n=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),v>=0?(o=(e.min.z-p.z)*v,l=(e.max.z-p.z)*v):(o=(e.max.z-p.z)*v,l=(e.min.z-p.z)*v),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Rr)!==null}intersectTriangle(e,t,n,s,r){_d.subVectors(t,e),Qc.subVectors(n,e),yd.crossVectors(_d,Qc);let a=this.direction.dot(yd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ta.subVectors(this.origin,e);let l=o*this.direction.dot(Qc.crossVectors(ta,Qc));if(l<0)return null;let u=o*this.direction.dot(_d.cross(ta));if(u<0||l+u>a)return null;let h=-o*ta.dot(yd);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class i{constructor(e,t,n,s,r,a,o,l,u,h,v,p,d,S,C,M){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,v,p,d,S,C,M)}set(e,t,n,s,r,a,o,l,u,h,v,p,d,S,C,M){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=u,x[6]=h,x[10]=v,x[14]=p,x[3]=d,x[7]=S,x[11]=C,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Mo.setFromMatrixColumn(e,0).length(),r=1/Mo.setFromMatrixColumn(e,1).length(),a=1/Mo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),v=Math.sin(r);if(e.order==="XYZ"){let p=a*h,d=a*v,S=o*h,C=o*v;t[0]=l*h,t[4]=-l*v,t[8]=u,t[1]=d+S*u,t[5]=p-C*u,t[9]=-o*l,t[2]=C-p*u,t[6]=S+d*u,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,d=l*v,S=u*h,C=u*v;t[0]=p+C*o,t[4]=S*o-d,t[8]=a*u,t[1]=a*v,t[5]=a*h,t[9]=-o,t[2]=d*o-S,t[6]=C+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,d=l*v,S=u*h,C=u*v;t[0]=p-C*o,t[4]=-a*v,t[8]=S+d*o,t[1]=d+S*o,t[5]=a*h,t[9]=C-p*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,d=a*v,S=o*h,C=o*v;t[0]=l*h,t[4]=S*u-d,t[8]=p*u+C,t[1]=l*v,t[5]=C*u+p,t[9]=d*u-S,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,d=a*u,S=o*l,C=o*u;t[0]=l*h,t[4]=C-p*v,t[8]=S*v+d,t[1]=v,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=d*v+S,t[10]=p-C*v}else if(e.order==="XZY"){let p=a*l,d=a*u,S=o*l,C=o*u;t[0]=l*h,t[4]=-v,t[8]=u*h,t[1]=p*v+C,t[5]=a*h,t[9]=d*v-S,t[2]=S*v-d,t[6]=o*h,t[10]=C*v+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(x1,e,_1)}lookAt(e,t,n){let s=this.elements;return Rs.subVectors(e,t),Rs.lengthSq()===0&&(Rs.z=1),Rs.normalize(),na.crossVectors(n,Rs),na.lengthSq()===0&&(Math.abs(n.z)===1?Rs.x+=1e-4:Rs.z+=1e-4,Rs.normalize(),na.crossVectors(n,Rs)),na.normalize(),jc.crossVectors(Rs,na),s[0]=na.x,s[4]=jc.x,s[8]=Rs.x,s[1]=na.y,s[5]=jc.y,s[9]=Rs.y,s[2]=na.z,s[6]=jc.z,s[10]=Rs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],v=n[5],p=n[9],d=n[13],S=n[2],C=n[6],M=n[10],x=n[14],W=n[3],N=n[7],D=n[11],Q=n[15],X=s[0],J=s[4],ae=s[8],B=s[12],P=s[1],L=s[5],Ae=s[9],me=s[13],ve=s[2],Ie=s[6],se=s[10],Xe=s[14],pe=s[3],et=s[7],tt=s[11],At=s[15];return r[0]=a*X+o*P+l*ve+u*pe,r[4]=a*J+o*L+l*Ie+u*et,r[8]=a*ae+o*Ae+l*se+u*tt,r[12]=a*B+o*me+l*Xe+u*At,r[1]=h*X+v*P+p*ve+d*pe,r[5]=h*J+v*L+p*Ie+d*et,r[9]=h*ae+v*Ae+p*se+d*tt,r[13]=h*B+v*me+p*Xe+d*At,r[2]=S*X+C*P+M*ve+x*pe,r[6]=S*J+C*L+M*Ie+x*et,r[10]=S*ae+C*Ae+M*se+x*tt,r[14]=S*B+C*me+M*Xe+x*At,r[3]=W*X+N*P+D*ve+Q*pe,r[7]=W*J+N*L+D*Ie+Q*et,r[11]=W*ae+N*Ae+D*se+Q*tt,r[15]=W*B+N*me+D*Xe+Q*At,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],v=e[6],p=e[10],d=e[14],S=e[3],C=e[7],M=e[11],x=e[15];return S*(+r*l*v-s*u*v-r*o*p+n*u*p+s*o*d-n*l*d)+C*(+t*l*d-t*u*p+r*a*p-s*a*d+s*u*h-r*l*h)+M*(+t*u*v-t*o*d-r*a*v+n*a*d+r*o*h-n*u*h)+x*(-s*o*h-t*l*v+t*o*p+s*a*v-n*a*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],v=e[9],p=e[10],d=e[11],S=e[12],C=e[13],M=e[14],x=e[15],W=v*M*u-C*p*u+C*l*d-o*M*d-v*l*x+o*p*x,N=S*p*u-h*M*u-S*l*d+a*M*d+h*l*x-a*p*x,D=h*C*u-S*v*u+S*o*d-a*C*d-h*o*x+a*v*x,Q=S*v*l-h*C*l-S*o*p+a*C*p+h*o*M-a*v*M,X=t*W+n*N+s*D+r*Q;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/X;return e[0]=W*J,e[1]=(C*p*r-v*M*r-C*s*d+n*M*d+v*s*x-n*p*x)*J,e[2]=(o*M*r-C*l*r+C*s*u-n*M*u-o*s*x+n*l*x)*J,e[3]=(v*l*r-o*p*r-v*s*u+n*p*u+o*s*d-n*l*d)*J,e[4]=N*J,e[5]=(h*M*r-S*p*r+S*s*d-t*M*d-h*s*x+t*p*x)*J,e[6]=(S*l*r-a*M*r-S*s*u+t*M*u+a*s*x-t*l*x)*J,e[7]=(a*p*r-h*l*r+h*s*u-t*p*u-a*s*d+t*l*d)*J,e[8]=D*J,e[9]=(S*v*r-h*C*r-S*n*d+t*C*d+h*n*x-t*v*x)*J,e[10]=(a*C*r-S*o*r+S*n*u-t*C*u-a*n*x+t*o*x)*J,e[11]=(h*o*r-a*v*r-h*n*u+t*v*u+a*n*d-t*o*d)*J,e[12]=Q*J,e[13]=(h*C*s-S*v*s+S*n*p-t*C*p-h*n*M+t*v*M)*J,e[14]=(S*o*s-a*C*s-S*n*l+t*C*l+a*n*M-t*o*M)*J,e[15]=(a*v*s-h*o*s+h*n*l-t*v*l-a*n*p+t*o*p)*J,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,v=o+o,p=r*u,d=r*h,S=r*v,C=a*h,M=a*v,x=o*v,W=l*u,N=l*h,D=l*v,Q=n.x,X=n.y,J=n.z;return s[0]=(1-(C+x))*Q,s[1]=(d+D)*Q,s[2]=(S-N)*Q,s[3]=0,s[4]=(d-D)*X,s[5]=(1-(p+x))*X,s[6]=(M+W)*X,s[7]=0,s[8]=(S+N)*J,s[9]=(M-W)*J,s[10]=(1-(p+C))*J,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Mo.set(s[0],s[1],s[2]).length(),a=Mo.set(s[4],s[5],s[6]).length(),o=Mo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ys.copy(this);let u=1/r,h=1/a,v=1/o;return Ys.elements[0]*=u,Ys.elements[1]*=u,Ys.elements[2]*=u,Ys.elements[4]*=h,Ys.elements[5]*=h,Ys.elements[6]*=h,Ys.elements[8]*=v,Ys.elements[9]*=v,Ys.elements[10]*=v,t.setFromRotationMatrix(Ys),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=cr){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),v=(t+e)/(t-e),p=(n+s)/(n-s),d,S;if(o===cr)d=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Ll)d=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=v,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=cr){let l=this.elements,u=1/(t-e),h=1/(n-s),v=1/(a-r),p=(t+e)*u,d=(n+s)*h,S,C;if(o===cr)S=(a+r)*v,C=-2*v;else if(o===Ll)S=r*v,C=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=C,l[14]=-S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mo=new ee,Ys=new li,x1=new ee(0,0,0),_1=new ee(1,1,1),na=new ee,jc=new ee,Rs=new ee,t0=new li,n0=new Ti,Os=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],v=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-v,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return t0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(t0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return n0.setFromEuler(this),this.setFromQuaternion(n0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Os.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y1=0,i0=new ee,bo=new Ti,Cr=new li,eu=new ee,El=new ee,M1=new ee,b1=new Ti,s0=new ee(1,0,0),r0=new ee(0,1,0),a0=new ee(0,0,1),o0={type:"added"},S1={type:"removed"},So={type:"childadded",child:null},Md={type:"childremoved",child:null},gs=class i extends Dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ee,t=new Os,n=new Ti,s=new ee(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new li},normalMatrix:{value:new _n}}),this.matrix=new li,this.matrixWorld=new li,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bo.setFromAxisAngle(e,t),this.quaternion.multiply(bo),this}rotateOnWorldAxis(e,t){return bo.setFromAxisAngle(e,t),this.quaternion.premultiply(bo),this}rotateX(e){return this.rotateOnAxis(s0,e)}rotateY(e){return this.rotateOnAxis(r0,e)}rotateZ(e){return this.rotateOnAxis(a0,e)}translateOnAxis(e,t){return i0.copy(e).applyQuaternion(this.quaternion),this.position.add(i0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(s0,e)}translateY(e){return this.translateOnAxis(r0,e)}translateZ(e){return this.translateOnAxis(a0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eu.copy(e):eu.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),El.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(El,eu,this.up):Cr.lookAt(eu,El,this.up),this.quaternion.setFromRotationMatrix(Cr),s&&(Cr.extractRotation(s.matrixWorld),bo.setFromRotationMatrix(Cr),this.quaternion.premultiply(bo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(o0),So.child=e,this.dispatchEvent(So),So.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S1),Md.child=e,this.dispatchEvent(Md),Md.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(o0),So.child=e,this.dispatchEvent(So),So.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,e,M1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,b1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let v=l[u];r(e.shapes,v)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),v=a(e.shapes),p=a(e.skeletons),d=a(e.animations),S=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),v.length>0&&(n.shapes=v),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),S.length>0&&(n.nodes=S)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};gs.DEFAULT_UP=new ee(0,1,0);gs.DEFAULT_MATRIX_AUTO_UPDATE=!0;gs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ks=new ee,Pr=new ee,bd=new ee,Ir=new ee,wo=new ee,Eo=new ee,l0=new ee,Sd=new ee,wd=new ee,Ed=new ee,Td=new Hn,Ad=new Hn,Rd=new Hn,ra=class i{constructor(e=new ee,t=new ee,n=new ee){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ks.subVectors(e,t),s.cross(Ks);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ks.subVectors(s,t),Pr.subVectors(n,t),bd.subVectors(e,t);let a=Ks.dot(Ks),o=Ks.dot(Pr),l=Ks.dot(bd),u=Pr.dot(Pr),h=Pr.dot(bd),v=a*u-o*o;if(v===0)return r.set(0,0,0),null;let p=1/v,d=(u*l-o*h)*p,S=(a*h-o*l)*p;return r.set(1-d-S,S,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ir)===null?!1:Ir.x>=0&&Ir.y>=0&&Ir.x+Ir.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ir.x),l.addScaledVector(a,Ir.y),l.addScaledVector(o,Ir.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Td.setScalar(0),Ad.setScalar(0),Rd.setScalar(0),Td.fromBufferAttribute(e,t),Ad.fromBufferAttribute(e,n),Rd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Td,r.x),a.addScaledVector(Ad,r.y),a.addScaledVector(Rd,r.z),a}static isFrontFacing(e,t,n,s){return Ks.subVectors(n,t),Pr.subVectors(e,t),Ks.cross(Pr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ks.subVectors(this.c,this.b),Pr.subVectors(this.a,this.b),Ks.cross(Pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;wo.subVectors(s,n),Eo.subVectors(r,n),Sd.subVectors(e,n);let l=wo.dot(Sd),u=Eo.dot(Sd);if(l<=0&&u<=0)return t.copy(n);wd.subVectors(e,s);let h=wo.dot(wd),v=Eo.dot(wd);if(h>=0&&v<=h)return t.copy(s);let p=l*v-h*u;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(wo,a);Ed.subVectors(e,r);let d=wo.dot(Ed),S=Eo.dot(Ed);if(S>=0&&d<=S)return t.copy(r);let C=d*u-l*S;if(C<=0&&u>=0&&S<=0)return o=u/(u-S),t.copy(n).addScaledVector(Eo,o);let M=h*S-d*v;if(M<=0&&v-h>=0&&d-S>=0)return l0.subVectors(r,s),o=(v-h)/(v-h+(d-S)),t.copy(s).addScaledVector(l0,o);let x=1/(M+C+p);return a=C*x,o=p*x,t.copy(n).addScaledVector(wo,a).addScaledVector(Eo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ia={h:0,s:0,l:0},tu={h:0,s:0,l:0};function Cd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var hn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Cn.workingColorSpace){if(e=d1(e,1),t=Rn(t,0,1),n=Rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Cd(a,r,e+1/3),this.g=Cd(a,r,e),this.b=Cd(a,r,e-1/3)}return Cn.toWorkingColorSpace(this,s),this}setStyle(e,t=Di){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Di){let n=hg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}copyLinearToSRGB(e){return this.r=Po(e.r),this.g=Po(e.g),this.b=Po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Di){return Cn.fromWorkingColorSpace(ns.copy(this),e),Math.round(Rn(ns.r*255,0,255))*65536+Math.round(Rn(ns.g*255,0,255))*256+Math.round(Rn(ns.b*255,0,255))}getHexString(e=Di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.fromWorkingColorSpace(ns.copy(this),t);let n=ns.r,s=ns.g,r=ns.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let v=a-o;switch(u=h<=.5?v/(a+o):v/(2-a-o),a){case n:l=(s-r)/v+(s<r?6:0);break;case s:l=(r-n)/v+2;break;case r:l=(n-s)/v+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=Cn.workingColorSpace){return Cn.fromWorkingColorSpace(ns.copy(this),t),e.r=ns.r,e.g=ns.g,e.b=ns.b,e}getStyle(e=Di){Cn.fromWorkingColorSpace(ns.copy(this),e);let t=ns.r,n=ns.g,s=ns.b;return e!==Di?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ia),this.setHSL(ia.h+e,ia.s+t,ia.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ia),e.getHSL(tu);let n=fd(ia.h,tu.h,t),s=fd(ia.s,tu.s,t),r=fd(ia.l,tu.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ns=new hn;hn.NAMES=hg;var w1=0,Ur=class extends Dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=Wo(),this.name="",this.type="Material",this.blending=La,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yu,this.blendDst=Lo,this.blendEquation=oa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new hn(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==La&&(n.blending=this.blending),this.side!==$s&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yu&&(n.blendSrc=this.blendSrc),this.blendDst!==Lo&&(n.blendDst=this.blendDst),this.blendEquation!==oa&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Da&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ba=class extends Ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new hn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Os,this.combine=jd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wi=new ee,nu=new Ye,Kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hd,this.updateRanges=[],this.gpuType=Hs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.applyMatrix3(e),this.setXY(t,nu.x,nu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix3(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix4(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyNormalMatrix(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.transformDirection(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bl(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ms(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bl(t,this.array)),t}setX(e,t){return this.normalized&&(t=ms(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bl(t,this.array)),t}setY(e,t){return this.normalized&&(t=ms(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bl(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ms(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bl(t,this.array)),t}setW(e,t){return this.normalized&&(t=ms(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ms(t,this.array),n=ms(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ms(t,this.array),n=ms(n,this.array),s=ms(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ms(t,this.array),n=ms(n,this.array),s=ms(s,this.array),r=ms(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hd&&(e.usage=this.usage),e}};var Fl=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Nl=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ni=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},E1=0,Bs=new li,Pd=new gs,To=new ee,Cs=new la,Tl=new la,Vi=new ee,Kn=class i extends Dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Wo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dp(e)?Nl:Fl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _n().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bs.makeRotationFromQuaternion(e),this.applyMatrix4(Bs),this}rotateX(e){return Bs.makeRotationX(e),this.applyMatrix4(Bs),this}rotateY(e){return Bs.makeRotationY(e),this.applyMatrix4(Bs),this}rotateZ(e){return Bs.makeRotationZ(e),this.applyMatrix4(Bs),this}translate(e,t,n){return Bs.makeTranslation(e,t,n),this.applyMatrix4(Bs),this}scale(e,t,n){return Bs.makeScale(e,t,n),this.applyMatrix4(Bs),this}lookAt(e){return Pd.lookAt(e),Pd.updateMatrix(),this.applyMatrix4(Pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(To).negate(),this.translate(To.x,To.y,To.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ni(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cs.setFromBufferAttribute(r),this.morphTargetsRelative?(Vi.addVectors(this.boundingBox.min,Cs.min),this.boundingBox.expandByPoint(Vi),Vi.addVectors(this.boundingBox.max,Cs.max),this.boundingBox.expandByPoint(Vi)):(this.boundingBox.expandByPoint(Cs.min),this.boundingBox.expandByPoint(Cs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let n=this.boundingSphere.center;if(Cs.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Tl.setFromBufferAttribute(o),this.morphTargetsRelative?(Vi.addVectors(Cs.min,Tl.min),Cs.expandByPoint(Vi),Vi.addVectors(Cs.max,Tl.max),Cs.expandByPoint(Vi)):(Cs.expandByPoint(Tl.min),Cs.expandByPoint(Tl.max))}Cs.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)Vi.fromBufferAttribute(o,u),l&&(To.fromBufferAttribute(e,u),Vi.add(To)),s=Math.max(s,n.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let ae=0;ae<n.count;ae++)o[ae]=new ee,l[ae]=new ee;let u=new ee,h=new ee,v=new ee,p=new Ye,d=new Ye,S=new Ye,C=new ee,M=new ee;function x(ae,B,P){u.fromBufferAttribute(n,ae),h.fromBufferAttribute(n,B),v.fromBufferAttribute(n,P),p.fromBufferAttribute(r,ae),d.fromBufferAttribute(r,B),S.fromBufferAttribute(r,P),h.sub(u),v.sub(u),d.sub(p),S.sub(p);let L=1/(d.x*S.y-S.x*d.y);isFinite(L)&&(C.copy(h).multiplyScalar(S.y).addScaledVector(v,-d.y).multiplyScalar(L),M.copy(v).multiplyScalar(d.x).addScaledVector(h,-S.x).multiplyScalar(L),o[ae].add(C),o[B].add(C),o[P].add(C),l[ae].add(M),l[B].add(M),l[P].add(M))}let W=this.groups;W.length===0&&(W=[{start:0,count:e.count}]);for(let ae=0,B=W.length;ae<B;++ae){let P=W[ae],L=P.start,Ae=P.count;for(let me=L,ve=L+Ae;me<ve;me+=3)x(e.getX(me+0),e.getX(me+1),e.getX(me+2))}let N=new ee,D=new ee,Q=new ee,X=new ee;function J(ae){Q.fromBufferAttribute(s,ae),X.copy(Q);let B=o[ae];N.copy(B),N.sub(Q.multiplyScalar(Q.dot(B))).normalize(),D.crossVectors(X,B);let L=D.dot(l[ae])<0?-1:1;a.setXYZW(ae,N.x,N.y,N.z,L)}for(let ae=0,B=W.length;ae<B;++ae){let P=W[ae],L=P.start,Ae=P.count;for(let me=L,ve=L+Ae;me<ve;me+=3)J(e.getX(me+0)),J(e.getX(me+1)),J(e.getX(me+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new ee,r=new ee,a=new ee,o=new ee,l=new ee,u=new ee,h=new ee,v=new ee;if(e)for(let p=0,d=e.count;p<d;p+=3){let S=e.getX(p+0),C=e.getX(p+1),M=e.getX(p+2);s.fromBufferAttribute(t,S),r.fromBufferAttribute(t,C),a.fromBufferAttribute(t,M),h.subVectors(a,r),v.subVectors(s,r),h.cross(v),o.fromBufferAttribute(n,S),l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,M),o.add(h),l.add(h),u.add(h),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(C,l.x,l.y,l.z),n.setXYZ(M,u.x,u.y,u.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),v.subVectors(s,r),h.cross(v),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vi.fromBufferAttribute(e,t),Vi.normalize(),e.setXYZ(t,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,v=o.normalized,p=new u.constructor(l.length*h),d=0,S=0;for(let C=0,M=l.length;C<M;C++){o.isInterleavedBufferAttribute?d=l[C]*o.data.stride+o.offset:d=l[C]*h;for(let x=0;x<h;x++)p[S++]=u[d++]}return new Kt(p,h,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,v=u.length;h<v;h++){let p=u[h],d=e(p,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let v=0,p=u.length;v<p;v++){let d=u[v];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],v=r[u];for(let p=0,d=v.length;p<d;p++)h.push(v[p].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let v=a[u];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},c0=new li,Ra=new Na,iu=new ca,u0=new ee,su=new ee,ru=new ee,au=new ee,Id=new ee,ou=new ee,h0=new ee,lu=new ee,Nn=class extends gs{constructor(e=new Kn,t=new Ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ou.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=o[l],v=r[l];h!==0&&(Id.fromBufferAttribute(v,e),a?ou.addScaledVector(Id,h):ou.addScaledVector(Id.sub(t),h))}t.add(ou)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),iu.copy(n.boundingSphere),iu.applyMatrix4(r),Ra.copy(e.ray).recast(e.near),!(iu.containsPoint(Ra.origin)===!1&&(Ra.intersectSphere(iu,u0)===null||Ra.origin.distanceToSquared(u0)>(e.far-e.near)**2))&&(c0.copy(r).invert(),Ra.copy(e.ray).applyMatrix4(c0),!(n.boundingBox!==null&&Ra.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ra)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,v=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,C=p.length;S<C;S++){let M=p[S],x=a[M.materialIndex],W=Math.max(M.start,d.start),N=Math.min(o.count,Math.min(M.start+M.count,d.start+d.count));for(let D=W,Q=N;D<Q;D+=3){let X=o.getX(D),J=o.getX(D+1),ae=o.getX(D+2);s=cu(this,x,e,n,u,h,v,X,J,ae),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let S=Math.max(0,d.start),C=Math.min(o.count,d.start+d.count);for(let M=S,x=C;M<x;M+=3){let W=o.getX(M),N=o.getX(M+1),D=o.getX(M+2);s=cu(this,a,e,n,u,h,v,W,N,D),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let S=0,C=p.length;S<C;S++){let M=p[S],x=a[M.materialIndex],W=Math.max(M.start,d.start),N=Math.min(l.count,Math.min(M.start+M.count,d.start+d.count));for(let D=W,Q=N;D<Q;D+=3){let X=D,J=D+1,ae=D+2;s=cu(this,x,e,n,u,h,v,X,J,ae),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let S=Math.max(0,d.start),C=Math.min(l.count,d.start+d.count);for(let M=S,x=C;M<x;M+=3){let W=M,N=M+1,D=M+2;s=cu(this,a,e,n,u,h,v,W,N,D),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}}};function T1(i,e,t,n,s,r,a,o){let l;if(e.side===Wi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===$s,o),l===null)return null;lu.copy(o),lu.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(lu);return u<t.near||u>t.far?null:{distance:u,point:lu.clone(),object:i}}function cu(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,su),i.getVertexPosition(l,ru),i.getVertexPosition(u,au);let h=T1(i,e,t,n,su,ru,au,h0);if(h){let v=new ee;ra.getBarycoord(h0,su,ru,au,v),s&&(h.uv=ra.getInterpolatedAttribute(s,o,l,u,v,new Ye)),r&&(h.uv1=ra.getInterpolatedAttribute(r,o,l,u,v,new Ye)),a&&(h.normal=ra.getInterpolatedAttribute(a,o,l,u,v,new ee),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c:u,normal:new ee,materialIndex:0};ra.getNormal(su,ru,au,p.normal),h.face=p,h.barycoord=v}return h}var Fo=class i extends Kn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],v=[],p=0,d=0;S("z","y","x",-1,-1,n,t,e,a,r,0),S("z","y","x",1,-1,n,t,-e,a,r,1),S("x","z","y",1,1,e,n,t,s,a,2),S("x","z","y",1,-1,e,n,-t,s,a,3),S("x","y","z",1,-1,e,t,n,s,r,4),S("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ni(u,3)),this.setAttribute("normal",new ni(h,3)),this.setAttribute("uv",new ni(v,2));function S(C,M,x,W,N,D,Q,X,J,ae,B){let P=D/J,L=Q/ae,Ae=D/2,me=Q/2,ve=X/2,Ie=J+1,se=ae+1,Xe=0,pe=0,et=new ee;for(let tt=0;tt<se;tt++){let At=tt*L-me;for(let un=0;un<Ie;un++){let Ln=un*P-Ae;et[C]=Ln*W,et[M]=At*N,et[x]=ve,u.push(et.x,et.y,et.z),et[C]=0,et[M]=0,et[x]=X>0?1:-1,h.push(et.x,et.y,et.z),v.push(un/J),v.push(1-tt/ae),Xe+=1}}for(let tt=0;tt<ae;tt++)for(let At=0;At<J;At++){let un=p+At+Ie*tt,Ln=p+At+Ie*(tt+1),Re=p+(At+1)+Ie*(tt+1),Qe=p+(At+1)+Ie*tt;l.push(un,Ln,Qe),l.push(Ln,Re,Qe),pe+=6}o.addGroup(d,pe,B),d+=pe,p+=Xe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function as(i){let e={};for(let t=0;t<i.length;t++){let n=qa(i[t]);for(let s in n)e[s]=n[s]}return e}function A1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Cn.workingColorSpace}var zr={clone:qa,merge:as},R1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R1,this.fragmentShader=C1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qa(e.uniforms),this.uniformsGroups=A1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Bl=class extends gs{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new li,this.projectionMatrix=new li,this.projectionMatrixInverse=new li,this.coordinateSystem=cr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},sa=new ee,f0=new Ye,d0=new Ye,is=class extends Bl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wu*2*Math.atan(Math.tan(hd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sa.x,sa.y).multiplyScalar(-e/sa.z),sa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sa.x,sa.y).multiplyScalar(-e/sa.z)}getViewSize(e,t){return this.getViewBounds(e,f0,d0),t.subVectors(d0,f0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ao=-90,Ro=1,Ru=class extends gs{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new is(Ao,Ro,e,t);s.layers=this.layers,this.add(s);let r=new is(Ao,Ro,e,t);r.layers=this.layers,this.add(r);let a=new is(Ao,Ro,e,t);a.layers=this.layers,this.add(a);let o=new is(Ao,Ro,e,t);o.layers=this.layers,this.add(o);let l=new is(Ao,Ro,e,t);l.layers=this.layers,this.add(l);let u=new is(Ao,Ro,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===cr)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ll)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,v=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let C=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=C,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(v,p,d),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},zl=class extends Gi{constructor(e,t,n,s,r,a,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:Ha,super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cu=class extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ps}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fo(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:qa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wi,blending:Js});r.uniforms.tEquirect.value=t;let a=new Nn(s,r),o=t.minFilter;return t.minFilter===pa&&(t.minFilter=Ps),new Ru(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Ol=class extends gs{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Os,this.environmentIntensity=1,this.environmentRotation=new Os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var No=class extends Gi{constructor(e=null,t=1,n=1,s,r,a,o,l,u=ss,h=ss,v,p){super(null,a,o,l,u,h,s,r,v,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ld=new ee,P1=new ee,I1=new _n,zs=class{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ld.subVectors(n,t).cross(P1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ld),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||I1.getNormalMatrix(e),s=this.coplanarPoint(Ld).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ca=new ca,uu=new ee,kl=class{constructor(e=new zs,t=new zs,n=new zs,s=new zs,r=new zs,a=new zs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=cr){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],h=s[5],v=s[6],p=s[7],d=s[8],S=s[9],C=s[10],M=s[11],x=s[12],W=s[13],N=s[14],D=s[15];if(n[0].setComponents(l-r,p-u,M-d,D-x).normalize(),n[1].setComponents(l+r,p+u,M+d,D+x).normalize(),n[2].setComponents(l+a,p+h,M+S,D+W).normalize(),n[3].setComponents(l-a,p-h,M-S,D-W).normalize(),n[4].setComponents(l-o,p-v,M-C,D-N).normalize(),t===cr)n[5].setComponents(l+o,p+v,M+C,D+N).normalize();else if(t===Ll)n[5].setComponents(o,v,C,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ca.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ca.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ca)}intersectsSprite(e){return Ca.center.set(0,0,0),Ca.radius=.7071067811865476,Ca.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ca)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(uu.x=s.normal.x>0?e.max.x:e.min.x,uu.y=s.normal.y>0?e.max.y:e.min.y,uu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(uu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pu=class extends Ur{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new hn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Iu=new ee,Lu=new ee,p0=new li,Al=new Na,hu=new ca,Dd=new ee,m0=new ee,Du=class extends gs{constructor(e=new Kn,t=new Pu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Iu.fromBufferAttribute(t,s-1),Lu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Iu.distanceTo(Lu);e.setAttribute("lineDistance",new ni(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hu.copy(n.boundingSphere),hu.applyMatrix4(s),hu.radius+=r,e.ray.intersectsSphere(hu)===!1)return;p0.copy(s).invert(),Al.copy(e.ray).applyMatrix4(p0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),S=Math.min(h.count,a.start+a.count);for(let C=d,M=S-1;C<M;C+=u){let x=h.getX(C),W=h.getX(C+1),N=fu(this,e,Al,l,x,W);N&&t.push(N)}if(this.isLineLoop){let C=h.getX(S-1),M=h.getX(d),x=fu(this,e,Al,l,C,M);x&&t.push(x)}}else{let d=Math.max(0,a.start),S=Math.min(p.count,a.start+a.count);for(let C=d,M=S-1;C<M;C+=u){let x=fu(this,e,Al,l,C,C+1);x&&t.push(x)}if(this.isLineLoop){let C=fu(this,e,Al,l,S-1,d);C&&t.push(C)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fu(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Iu.fromBufferAttribute(a,s),Lu.fromBufferAttribute(a,r),t.distanceSqToSegment(Iu,Lu,Dd,m0)>n)return;Dd.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Dd);if(!(l<e.near||l>e.far))return{distance:l,point:m0.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var g0=new ee,v0=new ee,Fr=class extends Du{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)g0.fromBufferAttribute(t,s),v0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+g0.distanceTo(v0);e.setAttribute("lineDistance",new ni(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Uu=class extends Ur{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new hn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},x0=new li,Vd=new Na,du=new ca,pu=new ee,ua=class extends gs{constructor(e=new Kn,t=new Uu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),du.copy(n.boundingSphere),du.applyMatrix4(s),du.radius+=r,e.ray.intersectsSphere(du)===!1)return;x0.copy(s).invert(),Vd.copy(e.ray).applyMatrix4(x0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,v=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let S=p,C=d;S<C;S++){let M=u.getX(S);pu.fromBufferAttribute(v,M),_0(pu,M,l,s,e,t,this)}}else{let p=Math.max(0,a.start),d=Math.min(v.count,a.start+a.count);for(let S=p,C=d;S<C;S++)pu.fromBufferAttribute(v,S),_0(pu,S,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _0(i,e,t,n,s,r,a){let o=Vd.distanceSqToPoint(i);if(o<t){let l=new ee;Vd.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ur=class extends gs{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bo=class extends Gi{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Ps,this.magFilter=r!==void 0?r:Ps,this.generateMipmaps=!1;let h=this;function v(){h.needsUpdate=!0,e.requestVideoFrameCallback(v)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(v)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Hl=class extends Gi{constructor(e,t,n,s,r,a,o,l,u,h=Ia){if(h!==Ia&&h!==Ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ia&&(n=ma),n===void 0&&h===Ua&&(n=Ga),super(null,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ss,this.minFilter=l!==void 0?l:ss,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Is=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ye:new ee);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new ee,s=[],r=[],a=[],o=new ee,l=new li;for(let d=0;d<=e;d++){let S=d/e;s[d]=this.getTangentAt(S,new ee)}r[0]=new ee,a[0]=new ee;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),v=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),v<=u&&(u=v,n.set(0,1,0)),p<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let S=Math.acos(Rn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,S))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Rn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let S=1;S<=e;S++)r[S].applyMatrix4(l.makeRotationAxis(s[S],d*S)),a[S].crossVectors(s[S],r[S])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zo=class extends Is{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),v=Math.sin(this.aRotation),p=l-this.aX,d=u-this.aY;l=p*h-d*v+this.aX,u=p*v+d*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fu=class extends zo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mp(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,v){let p=(a-r)/u-(o-r)/(u+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+v)+(l-o)/v;p*=h,d*=h,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var mu=new ee,Ud=new mp,Fd=new mp,Nd=new mp,Nu=class extends Is{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new ee){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(mu.subVectors(s[0],s[1]).add(s[0]),u=mu);let v=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(mu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,S=Math.pow(u.distanceToSquared(v),d),C=Math.pow(v.distanceToSquared(p),d),M=Math.pow(p.distanceToSquared(h),d);C<1e-4&&(C=1),S<1e-4&&(S=C),M<1e-4&&(M=C),Ud.initNonuniformCatmullRom(u.x,v.x,p.x,h.x,S,C,M),Fd.initNonuniformCatmullRom(u.y,v.y,p.y,h.y,S,C,M),Nd.initNonuniformCatmullRom(u.z,v.z,p.z,h.z,S,C,M)}else this.curveType==="catmullrom"&&(Ud.initCatmullRom(u.x,v.x,p.x,h.x,this.tension),Fd.initCatmullRom(u.y,v.y,p.y,h.y,this.tension),Nd.initCatmullRom(u.z,v.z,p.z,h.z,this.tension));return n.set(Ud.calc(l),Fd.calc(l),Nd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function y0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function L1(i,e){let t=1-i;return t*t*e}function D1(i,e){return 2*(1-i)*i*e}function U1(i,e){return i*i*e}function Rl(i,e,t,n){return L1(i,e)+D1(i,t)+U1(i,n)}function F1(i,e){let t=1-i;return t*t*t*e}function N1(i,e){let t=1-i;return 3*t*t*i*e}function B1(i,e){return 3*(1-i)*i*i*e}function z1(i,e){return i*i*i*e}function Cl(i,e,t,n,s){return F1(i,e)+N1(i,t)+B1(i,n)+z1(i,s)}var Vl=class extends Is{constructor(e=new Ye,t=new Ye,n=new Ye,s=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ye){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cl(e,s.x,r.x,a.x,o.x),Cl(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bu=class extends Is{constructor(e=new ee,t=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cl(e,s.x,r.x,a.x,o.x),Cl(e,s.y,r.y,a.y,o.y),Cl(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gl=class extends Is{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zu=class extends Is{constructor(e=new ee,t=new ee){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends Is{constructor(e=new Ye,t=new Ye,n=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ye){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Rl(e,s.x,r.x,a.x),Rl(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ou=class extends Is{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Rl(e,s.x,r.x,a.x),Rl(e,s.y,r.y,a.y),Rl(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends Is{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],v=s[a>s.length-3?s.length-1:a+2];return n.set(y0(o,l.x,u.x,h.x,v.x),y0(o,l.y,u.y,h.y,v.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ye().fromArray(s))}return this}},Gd=Object.freeze({__proto__:null,ArcCurve:Fu,CatmullRomCurve3:Nu,CubicBezierCurve:Vl,CubicBezierCurve3:Bu,EllipseCurve:zo,LineCurve:Gl,LineCurve3:zu,QuadraticBezierCurve:Wl,QuadraticBezierCurve3:Ou,SplineCurve:ql}),ku=class extends Is{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Gd[s.type]().fromJSON(s))}return this}},Xl=class extends ku{constructor(e){super(),this.type="Path",this.currentPoint=new Ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gl(this.currentPoint.clone(),new Ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Wl(this.currentPoint.clone(),new Ye(e,t),new Ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Vl(this.currentPoint.clone(),new Ye(e,t),new Ye(n,s),new Ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ql(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new zo(e,t,n,s,r,a,o,l);if(this.curves.length>0){let v=u.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Oo=class extends Xl{constructor(e){super(e),this.uuid=Wo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xl().fromJSON(s))}return this}},O1={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=fg(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,h,v,p,d;if(n&&(r=W1(i,e,r,t)),i.length>80*t){o=u=i[0],l=h=i[1];for(let S=t;S<s;S+=t)v=i[S],p=i[S+1],v<o&&(o=v),p<l&&(l=p),v>u&&(u=v),p>h&&(h=p);d=Math.max(u-o,h-l),d=d!==0?32767/d:0}return Zl(r,a,t,o,l,d,0),a}};function fg(i,e,t,n,s){let r,a;if(s===tx(i,e,t,n)>0)for(r=e;r<t;r+=n)a=M0(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=M0(r,i[r],i[r+1],a);return a&&Yh(a,a.next)&&(Kl(a),a=a.next),a}function za(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Yh(t,t.next)||di(t.prev,t,t.next)===0)){if(Kl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zl(i,e,t,n,s,r,a){if(!i)return;!a&&r&&K1(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?H1(i,n,s,r):k1(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),Kl(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=V1(za(i),e,t),Zl(i,e,t,n,s,r,2)):a===2&&G1(i,e,t,n,s,r):Zl(za(i),e,t,n,s,r,1);break}}}function k1(i){let e=i.prev,t=i,n=i.next;if(di(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,v=o<l?o<u?o:u:l<u?l:u,p=s>r?s>a?s:a:r>a?r:a,d=o>l?o>u?o:u:l>u?l:u,S=n.next;for(;S!==e;){if(S.x>=h&&S.x<=p&&S.y>=v&&S.y<=d&&Co(s,o,r,l,a,u,S.x,S.y)&&di(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function H1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(di(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,h=s.y,v=r.y,p=a.y,d=o<l?o<u?o:u:l<u?l:u,S=h<v?h<p?h:p:v<p?v:p,C=o>l?o>u?o:u:l>u?l:u,M=h>v?h>p?h:p:v>p?v:p,x=Wd(d,S,e,t,n),W=Wd(C,M,e,t,n),N=i.prevZ,D=i.nextZ;for(;N&&N.z>=x&&D&&D.z<=W;){if(N.x>=d&&N.x<=C&&N.y>=S&&N.y<=M&&N!==s&&N!==a&&Co(o,h,l,v,u,p,N.x,N.y)&&di(N.prev,N,N.next)>=0||(N=N.prevZ,D.x>=d&&D.x<=C&&D.y>=S&&D.y<=M&&D!==s&&D!==a&&Co(o,h,l,v,u,p,D.x,D.y)&&di(D.prev,D,D.next)>=0))return!1;D=D.nextZ}for(;N&&N.z>=x;){if(N.x>=d&&N.x<=C&&N.y>=S&&N.y<=M&&N!==s&&N!==a&&Co(o,h,l,v,u,p,N.x,N.y)&&di(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;D&&D.z<=W;){if(D.x>=d&&D.x<=C&&D.y>=S&&D.y<=M&&D!==s&&D!==a&&Co(o,h,l,v,u,p,D.x,D.y)&&di(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function V1(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Yh(s,r)&&dg(s,n,n.next,r)&&Yl(s,r)&&Yl(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Kl(n),Kl(n.next),n=i=r),n=n.next}while(n!==i);return za(n)}function G1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Q1(a,o)){let l=pg(a,o);a=za(a,a.next),l=za(l,l.next),Zl(a,e,t,n,s,r,0),Zl(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function W1(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=fg(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(J1(u));for(s.sort(q1),r=0;r<s.length;r++)t=X1(s[r],t);return t}function q1(i,e){return i.x-e.x}function X1(i,e){let t=Z1(i,e);if(!t)return e;let n=pg(t,i);return za(n,n.next),za(t,t.next)}function Z1(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let p=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>n&&(n=p,s=t.x<t.next.x?t:t.next,p===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0,v;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Co(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(v=Math.abs(a-t.y)/(r-t.x),Yl(t,i)&&(v<h||v===h&&(t.x>s.x||t.x===s.x&&Y1(s,t)))&&(s=t,h=v)),t=t.next;while(t!==o);return s}function Y1(i,e){return di(i.prev,i,e.prev)<0&&di(e.next,i,i.next)<0}function K1(i,e,t,n){let s=i;do s.z===0&&(s.z=Wd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$1(s)}function $1(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function Wd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function J1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Co(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Q1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!j1(i,e)&&(Yl(i,e)&&Yl(e,i)&&ex(i,e)&&(di(i.prev,i,e.prev)||di(i,e.prev,e))||Yh(i,e)&&di(i.prev,i,i.next)>0&&di(e.prev,e,e.next)>0)}function di(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Yh(i,e){return i.x===e.x&&i.y===e.y}function dg(i,e,t,n){let s=vu(di(i,e,t)),r=vu(di(i,e,n)),a=vu(di(t,n,i)),o=vu(di(t,n,e));return!!(s!==r&&a!==o||s===0&&gu(i,t,e)||r===0&&gu(i,n,e)||a===0&&gu(t,i,n)||o===0&&gu(t,e,n))}function gu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vu(i){return i>0?1:i<0?-1:0}function j1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&dg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yl(i,e){return di(i.prev,i,i.next)<0?di(i,e,i.next)>=0&&di(i,i.prev,e)>=0:di(i,e,i.prev)<0||di(i,i.next,e)<0}function ex(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function pg(i,e){let t=new qd(i.i,i.x,i.y),n=new qd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function M0(i,e,t,n){let s=new qd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qd(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function tx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Io=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];b0(e),S0(n,e);let a=e.length;t.forEach(b0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,S0(n,t[l]);let o=O1.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function b0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function S0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var $l=class i extends Kn{constructor(e=new Oo([new Ye(.5,.5),new Ye(-.5,.5),new Ye(-.5,-.5),new Ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new ni(s,3)),this.setAttribute("uv",new ni(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,S=t.bevelSize!==void 0?t.bevelSize:d-.1,C=t.bevelOffset!==void 0?t.bevelOffset:0,M=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,W=t.UVGenerator!==void 0?t.UVGenerator:nx,N,D=!1,Q,X,J,ae;x&&(N=x.getSpacedPoints(h),D=!0,p=!1,Q=x.computeFrenetFrames(h,!1),X=new ee,J=new ee,ae=new ee),p||(M=0,d=0,S=0,C=0);let B=o.extractPoints(u),P=B.shape,L=B.holes;if(!Io.isClockWise(P)){P=P.reverse();for(let Ue=0,Ge=L.length;Ue<Ge;Ue++){let z=L[Ue];Io.isClockWise(z)&&(L[Ue]=z.reverse())}}let me=Io.triangulateShape(P,L),ve=P;for(let Ue=0,Ge=L.length;Ue<Ge;Ue++){let z=L[Ue];P=P.concat(z)}function Ie(Ue,Ge,z){return Ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ue.clone().addScaledVector(Ge,z)}let se=P.length,Xe=me.length;function pe(Ue,Ge,z){let Ut,He,it,Je=Ue.x-Ge.x,Jt=Ue.y-Ge.y,mt=z.x-Ue.x,U=z.y-Ue.y,T=Je*Je+Jt*Jt,oe=Je*U-Jt*mt;if(Math.abs(oe)>Number.EPSILON){let we=Math.sqrt(T),Oe=Math.sqrt(mt*mt+U*U),Te=Ge.x-Jt/we,Pt=Ge.y+Je/we,je=z.x-U/Oe,Mt=z.y+mt/Oe,Mn=((je-Te)*U-(Mt-Pt)*mt)/(Je*U-Jt*mt);Ut=Te+Je*Mn-Ue.x,He=Pt+Jt*Mn-Ue.y;let ke=Ut*Ut+He*He;if(ke<=2)return new Ye(Ut,He);it=Math.sqrt(ke/2)}else{let we=!1;Je>Number.EPSILON?mt>Number.EPSILON&&(we=!0):Je<-Number.EPSILON?mt<-Number.EPSILON&&(we=!0):Math.sign(Jt)===Math.sign(U)&&(we=!0),we?(Ut=-Jt,He=Je,it=Math.sqrt(T)):(Ut=Je,He=Jt,it=Math.sqrt(T/2))}return new Ye(Ut/it,He/it)}let et=[];for(let Ue=0,Ge=ve.length,z=Ge-1,Ut=Ue+1;Ue<Ge;Ue++,z++,Ut++)z===Ge&&(z=0),Ut===Ge&&(Ut=0),et[Ue]=pe(ve[Ue],ve[z],ve[Ut]);let tt=[],At,un=et.concat();for(let Ue=0,Ge=L.length;Ue<Ge;Ue++){let z=L[Ue];At=[];for(let Ut=0,He=z.length,it=He-1,Je=Ut+1;Ut<He;Ut++,it++,Je++)it===He&&(it=0),Je===He&&(Je=0),At[Ut]=pe(z[Ut],z[it],z[Je]);tt.push(At),un=un.concat(At)}for(let Ue=0;Ue<M;Ue++){let Ge=Ue/M,z=d*Math.cos(Ge*Math.PI/2),Ut=S*Math.sin(Ge*Math.PI/2)+C;for(let He=0,it=ve.length;He<it;He++){let Je=Ie(ve[He],et[He],Ut);Ve(Je.x,Je.y,-z)}for(let He=0,it=L.length;He<it;He++){let Je=L[He];At=tt[He];for(let Jt=0,mt=Je.length;Jt<mt;Jt++){let U=Ie(Je[Jt],At[Jt],Ut);Ve(U.x,U.y,-z)}}}let Ln=S+C;for(let Ue=0;Ue<se;Ue++){let Ge=p?Ie(P[Ue],un[Ue],Ln):P[Ue];D?(J.copy(Q.normals[0]).multiplyScalar(Ge.x),X.copy(Q.binormals[0]).multiplyScalar(Ge.y),ae.copy(N[0]).add(J).add(X),Ve(ae.x,ae.y,ae.z)):Ve(Ge.x,Ge.y,0)}for(let Ue=1;Ue<=h;Ue++)for(let Ge=0;Ge<se;Ge++){let z=p?Ie(P[Ge],un[Ge],Ln):P[Ge];D?(J.copy(Q.normals[Ue]).multiplyScalar(z.x),X.copy(Q.binormals[Ue]).multiplyScalar(z.y),ae.copy(N[Ue]).add(J).add(X),Ve(ae.x,ae.y,ae.z)):Ve(z.x,z.y,v/h*Ue)}for(let Ue=M-1;Ue>=0;Ue--){let Ge=Ue/M,z=d*Math.cos(Ge*Math.PI/2),Ut=S*Math.sin(Ge*Math.PI/2)+C;for(let He=0,it=ve.length;He<it;He++){let Je=Ie(ve[He],et[He],Ut);Ve(Je.x,Je.y,v+z)}for(let He=0,it=L.length;He<it;He++){let Je=L[He];At=tt[He];for(let Jt=0,mt=Je.length;Jt<mt;Jt++){let U=Ie(Je[Jt],At[Jt],Ut);D?Ve(U.x,U.y+N[h-1].y,N[h-1].x+z):Ve(U.x,U.y,v+z)}}}Re(),Qe();function Re(){let Ue=s.length/3;if(p){let Ge=0,z=se*Ge;for(let Ut=0;Ut<Xe;Ut++){let He=me[Ut];Tt(He[2]+z,He[1]+z,He[0]+z)}Ge=h+M*2,z=se*Ge;for(let Ut=0;Ut<Xe;Ut++){let He=me[Ut];Tt(He[0]+z,He[1]+z,He[2]+z)}}else{for(let Ge=0;Ge<Xe;Ge++){let z=me[Ge];Tt(z[2],z[1],z[0])}for(let Ge=0;Ge<Xe;Ge++){let z=me[Ge];Tt(z[0]+se*h,z[1]+se*h,z[2]+se*h)}}n.addGroup(Ue,s.length/3-Ue,0)}function Qe(){let Ue=s.length/3,Ge=0;Lt(ve,Ge),Ge+=ve.length;for(let z=0,Ut=L.length;z<Ut;z++){let He=L[z];Lt(He,Ge),Ge+=He.length}n.addGroup(Ue,s.length/3-Ue,1)}function Lt(Ue,Ge){let z=Ue.length;for(;--z>=0;){let Ut=z,He=z-1;He<0&&(He=Ue.length-1);for(let it=0,Je=h+M*2;it<Je;it++){let Jt=se*it,mt=se*(it+1),U=Ge+Ut+Jt,T=Ge+He+Jt,oe=Ge+He+mt,we=Ge+Ut+mt;Dt(U,T,oe,we)}}}function Ve(Ue,Ge,z){l.push(Ue),l.push(Ge),l.push(z)}function Tt(Ue,Ge,z){$t(Ue),$t(Ge),$t(z);let Ut=s.length/3,He=W.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);nn(He[0]),nn(He[1]),nn(He[2])}function Dt(Ue,Ge,z,Ut){$t(Ue),$t(Ge),$t(Ut),$t(Ge),$t(z),$t(Ut);let He=s.length/3,it=W.generateSideWallUV(n,s,He-6,He-3,He-2,He-1);nn(it[0]),nn(it[1]),nn(it[3]),nn(it[1]),nn(it[2]),nn(it[3])}function $t(Ue){s.push(l[Ue*3+0]),s.push(l[Ue*3+1]),s.push(l[Ue*3+2])}function nn(Ue){r.push(Ue.x),r.push(Ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ix(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Gd[s.type]().fromJSON(s)),new i(n,e.options)}},nx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new Ye(r,a),new Ye(o,l),new Ye(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],v=e[n*3+2],p=e[s*3],d=e[s*3+1],S=e[s*3+2],C=e[r*3],M=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new Ye(a,1-l),new Ye(u,1-v),new Ye(p,1-S),new Ye(C,1-x)]:[new Ye(o,1-l),new Ye(h,1-v),new Ye(d,1-S),new Ye(M,1-x)]}};function ix(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vs=class i extends Kn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,v=e/o,p=t/l,d=[],S=[],C=[],M=[];for(let x=0;x<h;x++){let W=x*p-a;for(let N=0;N<u;N++){let D=N*v-r;S.push(D,-W,0),C.push(0,0,1),M.push(N/o),M.push(1-x/l)}}for(let x=0;x<l;x++)for(let W=0;W<o;W++){let N=W+u*x,D=W+u*(x+1),Q=W+1+u*(x+1),X=W+1+u*x;d.push(N,D,X),d.push(D,Q,X)}this.setIndex(d),this.setAttribute("position",new ni(S,3)),this.setAttribute("normal",new ni(C,3)),this.setAttribute("uv",new ni(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Jl=class i extends Kn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],v=new ee,p=new ee,d=[],S=[],C=[],M=[];for(let x=0;x<=n;x++){let W=[],N=x/n,D=0;x===0&&a===0?D=.5/t:x===n&&l===Math.PI&&(D=-.5/t);for(let Q=0;Q<=t;Q++){let X=Q/t;v.x=-e*Math.cos(s+X*r)*Math.sin(a+N*o),v.y=e*Math.cos(a+N*o),v.z=e*Math.sin(s+X*r)*Math.sin(a+N*o),S.push(v.x,v.y,v.z),p.copy(v).normalize(),C.push(p.x,p.y,p.z),M.push(X+D,1-N),W.push(u++)}h.push(W)}for(let x=0;x<n;x++)for(let W=0;W<t;W++){let N=h[x][W+1],D=h[x][W],Q=h[x+1][W],X=h[x+1][W+1];(x!==0||a>0)&&d.push(N,D,X),(x!==n-1||l<Math.PI)&&d.push(D,Q,X)}this.setIndex(d),this.setAttribute("position",new ni(S,3)),this.setAttribute("normal",new ni(C,3)),this.setAttribute("uv",new ni(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ql=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Hu=class extends Ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vu=class extends Ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xu(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function sx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Oa=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gu=class extends Oa{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bd,endingEnd:Bd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zd:r=e,o=2*t-n;break;case Od:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zd:a=e,l=2*n-t;break;case Od:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,v=this._offsetNext,p=this._weightPrev,d=this._weightNext,S=(n-t)/(s-t),C=S*S,M=C*S,x=-p*M+2*p*C-p*S,W=(1+p)*M+(-1.5-2*p)*C+(-.5+p)*S+1,N=(-1-d)*M+(1.5+d)*C+.5*S,D=d*M-d*C;for(let Q=0;Q!==o;++Q)r[Q]=x*a[h+Q]+W*a[u+Q]+N*a[l+Q]+D*a[v+Q];return r}},Wu=class extends Oa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),v=1-h;for(let p=0;p!==o;++p)r[p]=a[u+p]*v+a[l+p]*h;return r}},qu=class extends Oa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ks=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xu(t,this.TimeBufferType),this.values=xu(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xu(e.times,Array),values:xu(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pl:t=this.InterpolantFactoryMethodDiscrete;break;case Su:t=this.InterpolantFactoryMethodLinear;break;case _u:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pl;case this.InterpolantFactoryMethodLinear:return Su;case this.InterpolantFactoryMethodSmooth:return _u}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&sx(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_u,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let v=o*n,p=v-n,d=v+n;for(let S=0;S!==n;++S){let C=t[v+S];if(C!==t[p+S]||C!==t[d+S]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let v=o*n,p=a*n;for(let d=0;d!==n;++d)t[p+d]=t[v+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ks.prototype.TimeBufferType=Float32Array;ks.prototype.ValueBufferType=Float32Array;ks.prototype.DefaultInterpolation=Su;var ha=class extends ks{constructor(e,t,n){super(e,t,n)}};ha.prototype.ValueTypeName="bool";ha.prototype.ValueBufferType=Array;ha.prototype.DefaultInterpolation=Pl;ha.prototype.InterpolantFactoryMethodLinear=void 0;ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Xu=class extends ks{};Xu.prototype.ValueTypeName="color";var Zu=class extends ks{};Zu.prototype.ValueTypeName="number";var Yu=class extends Oa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)Ti.slerpFlat(r,0,a,u-o,a,u,l);return r}},jl=class extends ks{InterpolantFactoryMethodLinear(e){return new Yu(this.times,this.values,this.getValueSize(),e)}};jl.prototype.ValueTypeName="quaternion";jl.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends ks{constructor(e,t,n){super(e,t,n)}};fa.prototype.ValueTypeName="string";fa.prototype.ValueBufferType=Array;fa.prototype.DefaultInterpolation=Pl;fa.prototype.InterpolantFactoryMethodLinear=void 0;fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ku=class extends ks{};Ku.prototype.ValueTypeName="vector";var Xd={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$u=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,v){return u.push(h,v),this},this.removeHandler=function(h){let v=u.indexOf(h);return v!==-1&&u.splice(v,2),this},this.getHandler=function(h){for(let v=0,p=u.length;v<p;v+=2){let d=u[v],S=u[v+1];if(d.global&&(d.lastIndex=0),d.test(h))return S}return null}}},mg=new $u,ko=class{constructor(e){this.manager=e!==void 0?e:mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ju=class extends ko{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Xd.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Do("img");function l(){h(),Xd.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(v){h(),s&&s(v),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var ec=class extends ko{constructor(e){super(e)}load(e,t,n,s){let r=new Gi,a=new Ju(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Ho=class extends Bl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Qu=class extends is{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ka=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=w0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=w0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function w0(){return performance.now()}var gp="\\[\\]\\.:\\/",rx=new RegExp("["+gp+"]","g"),vp="[^"+gp+"]",ax="[^"+gp.replace("\\.","")+"]",ox=/((?:WC+[\/:])*)/.source.replace("WC",vp),lx=/(WCOD+)?/.source.replace("WCOD",ax),cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vp),ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vp),hx=new RegExp("^"+ox+lx+cx+ux+"$"),fx=["material","materials","bones","map"],Zd=class{constructor(e,t,n){let s=n||ti.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ti=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(e){let t=hx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ti.Composite=Zd;ti.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ti.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ti.prototype.GetterByBindingType=[ti.prototype._getValue_direct,ti.prototype._getValue_array,ti.prototype._getValue_arrayElement,ti.prototype._getValue_toArray];ti.prototype.SetterByBindingTypeAndVersioning=[[ti.prototype._setValue_direct,ti.prototype._setValue_direct_setNeedsUpdate,ti.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ti.prototype._setValue_array,ti.prototype._setValue_array_setNeedsUpdate,ti.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ti.prototype._setValue_arrayElement,ti.prototype._setValue_arrayElement_setNeedsUpdate,ti.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ti.prototype._setValue_fromArray,ti.prototype._setValue_fromArray_setNeedsUpdate,ti.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sb=new Float32Array(1);var E0=new li,tc=class{constructor(e,t,n=0,s=1/0){this.ray=new Na(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return E0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(E0),this}intersectObject(e,t=!0,n=[]){return Yd(e,this,n,t),n.sort(T0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Yd(e[s],this,n,t);return n.sort(T0),n}};function T0(i,e){return i.distance-e.distance}function Yd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Yd(r[a],e,t,!0)}}function xp(i,e,t,n){let s=dx(n);switch(t){case sp:return i*e;case ap:return i*e;case op:return i*e*2;case lp:return i*e/s.components*s.byteLength;case _h:return i*e/s.components*s.byteLength;case cp:return i*e*2/s.components*s.byteLength;case yh:return i*e*2/s.components*s.byteLength;case rp:return i*e*3/s.components*s.byteLength;case xs:return i*e*4/s.components*s.byteLength;case Mh:return i*e*4/s.components*s.byteLength;case sc:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ac:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sh:case Eh:return Math.max(i,16)*Math.max(e,8)/4;case bh:case wh:return Math.max(i,8)*Math.max(e,8)/2;case Th:case Ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lc:case Gh:case Wh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case up:case qh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xh:case Zh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dx(i){switch(i){case fr:case tp:return{byteLength:1,components:1};case Go:case np:case rs:return{byteLength:2,components:1};case vh:case xh:return{byteLength:2,components:4};case ma:case gh:case Hs:return{byteLength:4,components:1};case ip:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Og(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mx(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,v=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,h),o.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:v}}function n(o,l,u){let h=l.array,v=l.updateRanges;if(i.bindBuffer(u,o),v.length===0)i.bufferSubData(u,0,h);else{v.sort((d,S)=>d.start-S.start);let p=0;for(let d=1;d<v.length;d++){let S=v[p],C=v[d];C.start<=S.start+S.count+1?S.count=Math.max(S.count,C.start+C.count-S.start):(++p,v[p]=C)}v.length=p+1;for(let d=0,S=v.length;d<S;d++){let C=v[d];i.bufferSubData(u,C.start*h.BYTES_PER_ELEMENT,h,C.start,C.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bx=`#ifdef USE_AOMAP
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
#endif`,Sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wx=`#ifdef USE_BATCHING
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
#endif`,Ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cx=`#ifdef USE_IRIDESCENCE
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
#endif`,Px=`#ifdef USE_BUMPMAP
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ox=`#define PI 3.141592653589793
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
} // validated`,kx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i_=`#ifdef USE_GRADIENTMAP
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
}`,s_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o_=`uniform bool receiveShadow;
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
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d_=`PhysicalMaterial material;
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
#endif`,p_=`struct PhysicalMaterial {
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
}`,m_=`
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
#endif`,g_=`#if defined( RE_IndirectDiffuse )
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,__=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E_=`#if defined( USE_POINTS_UV )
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
#endif`,T_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`#ifdef USE_MORPHTARGETS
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
#endif`,L_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z_=`#ifdef USE_NORMALMAP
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
#endif`,O_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ey=`float getShadowMask() {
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
}`,ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,my=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gy=`uniform sampler2D t2D;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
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
}`,by=`#if DEPTH_PACKING == 3200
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
}`,Sy=`#define DISTANCE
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
}`,wy=`#define DISTANCE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#define LAMBERT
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
}`,Ly=`#define LAMBERT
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
}`,Dy=`#define MATCAP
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
}`,Uy=`#define MATCAP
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
}`,Fy=`#define NORMAL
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
}`,Ny=`#define NORMAL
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
}`,By=`#define PHONG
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
}`,zy=`#define PHONG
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
}`,Oy=`#define STANDARD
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
}`,ky=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Vy=`#define TOON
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
}`,Gy=`uniform float size;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,qy=`#include <common>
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
}`,Xy=`uniform vec3 color;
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
}`,Zy=`uniform float rotation;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Sn={alphahash_fragment:gx,alphahash_pars_fragment:vx,alphamap_fragment:xx,alphamap_pars_fragment:_x,alphatest_fragment:yx,alphatest_pars_fragment:Mx,aomap_fragment:bx,aomap_pars_fragment:Sx,batching_pars_vertex:wx,batching_vertex:Ex,begin_vertex:Tx,beginnormal_vertex:Ax,bsdfs:Rx,iridescence_fragment:Cx,bumpmap_pars_fragment:Px,clipping_planes_fragment:Ix,clipping_planes_pars_fragment:Lx,clipping_planes_pars_vertex:Dx,clipping_planes_vertex:Ux,color_fragment:Fx,color_pars_fragment:Nx,color_pars_vertex:Bx,color_vertex:zx,common:Ox,cube_uv_reflection_fragment:kx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Vx,displacementmap_vertex:Gx,emissivemap_fragment:Wx,emissivemap_pars_fragment:qx,colorspace_fragment:Xx,colorspace_pars_fragment:Zx,envmap_fragment:Yx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:$x,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:l_,envmap_vertex:Qx,fog_vertex:jx,fog_pars_vertex:e_,fog_fragment:t_,fog_pars_fragment:n_,gradientmap_pars_fragment:i_,lightmap_pars_fragment:s_,lights_lambert_fragment:r_,lights_lambert_pars_fragment:a_,lights_pars_begin:o_,lights_toon_fragment:c_,lights_toon_pars_fragment:u_,lights_phong_fragment:h_,lights_phong_pars_fragment:f_,lights_physical_fragment:d_,lights_physical_pars_fragment:p_,lights_fragment_begin:m_,lights_fragment_maps:g_,lights_fragment_end:v_,logdepthbuf_fragment:x_,logdepthbuf_pars_fragment:__,logdepthbuf_pars_vertex:y_,logdepthbuf_vertex:M_,map_fragment:b_,map_pars_fragment:S_,map_particle_fragment:w_,map_particle_pars_fragment:E_,metalnessmap_fragment:T_,metalnessmap_pars_fragment:A_,morphinstance_vertex:R_,morphcolor_vertex:C_,morphnormal_vertex:P_,morphtarget_pars_vertex:I_,morphtarget_vertex:L_,normal_fragment_begin:D_,normal_fragment_maps:U_,normal_pars_fragment:F_,normal_pars_vertex:N_,normal_vertex:B_,normalmap_pars_fragment:z_,clearcoat_normal_fragment_begin:O_,clearcoat_normal_fragment_maps:k_,clearcoat_pars_fragment:H_,iridescence_pars_fragment:V_,opaque_fragment:G_,packing:W_,premultiplied_alpha_fragment:q_,project_vertex:X_,dithering_fragment:Z_,dithering_pars_fragment:Y_,roughnessmap_fragment:K_,roughnessmap_pars_fragment:$_,shadowmap_pars_fragment:J_,shadowmap_pars_vertex:Q_,shadowmap_vertex:j_,shadowmask_pars_fragment:ey,skinbase_vertex:ty,skinning_pars_vertex:ny,skinning_vertex:iy,skinnormal_vertex:sy,specularmap_fragment:ry,specularmap_pars_fragment:ay,tonemapping_fragment:oy,tonemapping_pars_fragment:ly,transmission_fragment:cy,transmission_pars_fragment:uy,uv_pars_fragment:hy,uv_pars_vertex:fy,uv_vertex:dy,worldpos_vertex:py,background_vert:my,background_frag:gy,backgroundCube_vert:vy,backgroundCube_frag:xy,cube_vert:_y,cube_frag:yy,depth_vert:My,depth_frag:by,distanceRGBA_vert:Sy,distanceRGBA_frag:wy,equirect_vert:Ey,equirect_frag:Ty,linedashed_vert:Ay,linedashed_frag:Ry,meshbasic_vert:Cy,meshbasic_frag:Py,meshlambert_vert:Iy,meshlambert_frag:Ly,meshmatcap_vert:Dy,meshmatcap_frag:Uy,meshnormal_vert:Fy,meshnormal_frag:Ny,meshphong_vert:By,meshphong_frag:zy,meshphysical_vert:Oy,meshphysical_frag:ky,meshtoon_vert:Hy,meshtoon_frag:Vy,points_vert:Gy,points_frag:Wy,shadow_vert:qy,shadow_frag:Xy,sprite_vert:Zy,sprite_frag:Yy},ht={common:{diffuse:{value:new hn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _n}},envmap:{envMap:{value:null},envMapRotation:{value:new _n},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _n}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _n}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _n},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _n},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _n},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _n}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _n}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _n}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new hn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new hn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0},uvTransform:{value:new _n}},sprite:{diffuse:{value:new hn(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}}},dr={basic:{uniforms:as([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Sn.meshbasic_vert,fragmentShader:Sn.meshbasic_frag},lambert:{uniforms:as([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new hn(0)}}]),vertexShader:Sn.meshlambert_vert,fragmentShader:Sn.meshlambert_frag},phong:{uniforms:as([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new hn(0)},specular:{value:new hn(1118481)},shininess:{value:30}}]),vertexShader:Sn.meshphong_vert,fragmentShader:Sn.meshphong_frag},standard:{uniforms:as([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new hn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Sn.meshphysical_vert,fragmentShader:Sn.meshphysical_frag},toon:{uniforms:as([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new hn(0)}}]),vertexShader:Sn.meshtoon_vert,fragmentShader:Sn.meshtoon_frag},matcap:{uniforms:as([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Sn.meshmatcap_vert,fragmentShader:Sn.meshmatcap_frag},points:{uniforms:as([ht.points,ht.fog]),vertexShader:Sn.points_vert,fragmentShader:Sn.points_frag},dashed:{uniforms:as([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Sn.linedashed_vert,fragmentShader:Sn.linedashed_frag},depth:{uniforms:as([ht.common,ht.displacementmap]),vertexShader:Sn.depth_vert,fragmentShader:Sn.depth_frag},normal:{uniforms:as([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Sn.meshnormal_vert,fragmentShader:Sn.meshnormal_frag},sprite:{uniforms:as([ht.sprite,ht.fog]),vertexShader:Sn.sprite_vert,fragmentShader:Sn.sprite_frag},background:{uniforms:{uvTransform:{value:new _n},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Sn.background_vert,fragmentShader:Sn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _n}},vertexShader:Sn.backgroundCube_vert,fragmentShader:Sn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Sn.cube_vert,fragmentShader:Sn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Sn.equirect_vert,fragmentShader:Sn.equirect_frag},distanceRGBA:{uniforms:as([ht.common,ht.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Sn.distanceRGBA_vert,fragmentShader:Sn.distanceRGBA_frag},shadow:{uniforms:as([ht.lights,ht.fog,{color:{value:new hn(0)},opacity:{value:1}}]),vertexShader:Sn.shadow_vert,fragmentShader:Sn.shadow_frag}};dr.physical={uniforms:as([dr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _n},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _n},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _n},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _n},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _n},sheen:{value:0},sheenColor:{value:new hn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _n},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _n},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _n},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _n},attenuationDistance:{value:0},attenuationColor:{value:new hn(0)},specularColor:{value:new hn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _n},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _n},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _n}}]),vertexShader:Sn.meshphysical_vert,fragmentShader:Sn.meshphysical_frag};var Kh={r:0,b:0,g:0},Xa=new Os,Ky=new li;function $y(i,e,t,n,s,r,a){let o=new hn(0),l=r===!0?0:1,u,h,v=null,p=0,d=null;function S(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?t:e).get(D)),D}function C(N){let D=!1,Q=S(N);Q===null?x(o,l):Q&&Q.isColor&&(x(Q,1),D=!0);let X=i.xr.getEnvironmentBlendMode();X==="additive"?n.buffers.color.setClear(0,0,0,1,a):X==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||D)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(N,D){let Q=S(D);Q&&(Q.isCubeTexture||Q.mapping===nc)?(h===void 0&&(h=new Nn(new Fo(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:qa(dr.backgroundCube.uniforms),vertexShader:dr.backgroundCube.vertexShader,fragmentShader:dr.backgroundCube.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(X,J,ae){this.matrixWorld.copyPosition(ae.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xa.copy(D.backgroundRotation),Xa.x*=-1,Xa.y*=-1,Xa.z*=-1,Q.isCubeTexture&&Q.isRenderTargetTexture===!1&&(Xa.y*=-1,Xa.z*=-1),h.material.uniforms.envMap.value=Q,h.material.uniforms.flipEnvMap.value=Q.isCubeTexture&&Q.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(Xa)),h.material.toneMapped=Cn.getTransfer(Q.colorSpace)!==On,(v!==Q||p!==Q.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,v=Q,p=Q.version,d=i.toneMapping),h.layers.enableAll(),N.unshift(h,h.geometry,h.material,0,0,null)):Q&&Q.isTexture&&(u===void 0&&(u=new Nn(new vs(2,2),new gn({name:"BackgroundMaterial",uniforms:qa(dr.background.uniforms),vertexShader:dr.background.vertexShader,fragmentShader:dr.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=Q,u.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,u.material.toneMapped=Cn.getTransfer(Q.colorSpace)!==On,Q.matrixAutoUpdate===!0&&Q.updateMatrix(),u.material.uniforms.uvTransform.value.copy(Q.matrix),(v!==Q||p!==Q.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,v=Q,p=Q.version,d=i.toneMapping),u.layers.enableAll(),N.unshift(u,u.geometry,u.material,0,0,null))}function x(N,D){N.getRGB(Kh,pp(i)),n.buffers.color.setClear(Kh.r,Kh.g,Kh.b,D,a)}function W(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(N,D=1){o.set(N),l=D,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(N){l=N,x(o,l)},render:C,addToRenderList:M,dispose:W}}function Jy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(P,L,Ae,me,ve){let Ie=!1,se=v(me,Ae,L);r!==se&&(r=se,u(r.object)),Ie=d(P,me,Ae,ve),Ie&&S(P,me,Ae,ve),ve!==null&&e.update(ve,i.ELEMENT_ARRAY_BUFFER),(Ie||a)&&(a=!1,D(P,L,Ae,me),ve!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ve).buffer))}function l(){return i.createVertexArray()}function u(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function v(P,L,Ae){let me=Ae.wireframe===!0,ve=n[P.id];ve===void 0&&(ve={},n[P.id]=ve);let Ie=ve[L.id];Ie===void 0&&(Ie={},ve[L.id]=Ie);let se=Ie[me];return se===void 0&&(se=p(l()),Ie[me]=se),se}function p(P){let L=[],Ae=[],me=[];for(let ve=0;ve<t;ve++)L[ve]=0,Ae[ve]=0,me[ve]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:Ae,attributeDivisors:me,object:P,attributes:{},index:null}}function d(P,L,Ae,me){let ve=r.attributes,Ie=L.attributes,se=0,Xe=Ae.getAttributes();for(let pe in Xe)if(Xe[pe].location>=0){let tt=ve[pe],At=Ie[pe];if(At===void 0&&(pe==="instanceMatrix"&&P.instanceMatrix&&(At=P.instanceMatrix),pe==="instanceColor"&&P.instanceColor&&(At=P.instanceColor)),tt===void 0||tt.attribute!==At||At&&tt.data!==At.data)return!0;se++}return r.attributesNum!==se||r.index!==me}function S(P,L,Ae,me){let ve={},Ie=L.attributes,se=0,Xe=Ae.getAttributes();for(let pe in Xe)if(Xe[pe].location>=0){let tt=Ie[pe];tt===void 0&&(pe==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),pe==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor));let At={};At.attribute=tt,tt&&tt.data&&(At.data=tt.data),ve[pe]=At,se++}r.attributes=ve,r.attributesNum=se,r.index=me}function C(){let P=r.newAttributes;for(let L=0,Ae=P.length;L<Ae;L++)P[L]=0}function M(P){x(P,0)}function x(P,L){let Ae=r.newAttributes,me=r.enabledAttributes,ve=r.attributeDivisors;Ae[P]=1,me[P]===0&&(i.enableVertexAttribArray(P),me[P]=1),ve[P]!==L&&(i.vertexAttribDivisor(P,L),ve[P]=L)}function W(){let P=r.newAttributes,L=r.enabledAttributes;for(let Ae=0,me=L.length;Ae<me;Ae++)L[Ae]!==P[Ae]&&(i.disableVertexAttribArray(Ae),L[Ae]=0)}function N(P,L,Ae,me,ve,Ie,se){se===!0?i.vertexAttribIPointer(P,L,Ae,ve,Ie):i.vertexAttribPointer(P,L,Ae,me,ve,Ie)}function D(P,L,Ae,me){C();let ve=me.attributes,Ie=Ae.getAttributes(),se=L.defaultAttributeValues;for(let Xe in Ie){let pe=Ie[Xe];if(pe.location>=0){let et=ve[Xe];if(et===void 0&&(Xe==="instanceMatrix"&&P.instanceMatrix&&(et=P.instanceMatrix),Xe==="instanceColor"&&P.instanceColor&&(et=P.instanceColor)),et!==void 0){let tt=et.normalized,At=et.itemSize,un=e.get(et);if(un===void 0)continue;let Ln=un.buffer,Re=un.type,Qe=un.bytesPerElement,Lt=Re===i.INT||Re===i.UNSIGNED_INT||et.gpuType===gh;if(et.isInterleavedBufferAttribute){let Ve=et.data,Tt=Ve.stride,Dt=et.offset;if(Ve.isInstancedInterleavedBuffer){for(let $t=0;$t<pe.locationSize;$t++)x(pe.location+$t,Ve.meshPerAttribute);P.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let $t=0;$t<pe.locationSize;$t++)M(pe.location+$t);i.bindBuffer(i.ARRAY_BUFFER,Ln);for(let $t=0;$t<pe.locationSize;$t++)N(pe.location+$t,At/pe.locationSize,Re,tt,Tt*Qe,(Dt+At/pe.locationSize*$t)*Qe,Lt)}else{if(et.isInstancedBufferAttribute){for(let Ve=0;Ve<pe.locationSize;Ve++)x(pe.location+Ve,et.meshPerAttribute);P.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Ve=0;Ve<pe.locationSize;Ve++)M(pe.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,Ln);for(let Ve=0;Ve<pe.locationSize;Ve++)N(pe.location+Ve,At/pe.locationSize,Re,tt,At*Qe,At/pe.locationSize*Ve*Qe,Lt)}}else if(se!==void 0){let tt=se[Xe];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(pe.location,tt);break;case 3:i.vertexAttrib3fv(pe.location,tt);break;case 4:i.vertexAttrib4fv(pe.location,tt);break;default:i.vertexAttrib1fv(pe.location,tt)}}}}W()}function Q(){ae();for(let P in n){let L=n[P];for(let Ae in L){let me=L[Ae];for(let ve in me)h(me[ve].object),delete me[ve];delete L[Ae]}delete n[P]}}function X(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let Ae in L){let me=L[Ae];for(let ve in me)h(me[ve].object),delete me[ve];delete L[Ae]}delete n[P.id]}function J(P){for(let L in n){let Ae=n[L];if(Ae[P.id]===void 0)continue;let me=Ae[P.id];for(let ve in me)h(me[ve].object),delete me[ve];delete Ae[P.id]}}function ae(){B(),a=!0,r!==s&&(r=s,u(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:ae,resetDefaultState:B,dispose:Q,releaseStatesOfGeometry:X,releaseStatesOfProgram:J,initAttributes:C,enableAttribute:M,disableUnusedAttributes:W}}function Qy(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,v){v!==0&&(i.drawArraysInstanced(n,u,h,v),t.update(h,n,v))}function o(u,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,v);let d=0;for(let S=0;S<v;S++)d+=h[S];t.update(d,n,1)}function l(u,h,v,p){if(v===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let S=0;S<u.length;S++)a(u[S],h[S],p[S]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,h,0,p,0,v);let S=0;for(let C=0;C<v;C++)S+=h[C]*p[C];t.update(S,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function jy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let J=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(J.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(J){return!(J!==xs&&n.convert(J)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(J){let ae=J===rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(J!==fr&&n.convert(J)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&J!==Hs&&!ae)}function l(J){if(J==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";J="mediump"}return J==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let v=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),W=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),Q=S>0,X=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:v,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:S,maxTextureSize:C,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:W,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:Q,maxSamples:X}}function eM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new zs,o=new _n,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(v,p){let d=v.length!==0||p||n!==0||s;return s=p,n=v.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,p){t=h(v,p,0)},this.setState=function(v,p,d){let S=v.clippingPlanes,C=v.clipIntersection,M=v.clipShadows,x=i.get(v);if(!s||S===null||S.length===0||r&&!M)r?h(null):u();else{let W=r?0:n,N=W*4,D=x.clippingState||null;l.value=D,D=h(S,p,N,d);for(let Q=0;Q!==N;++Q)D[Q]=t[Q];x.clippingState=D,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=W}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(v,p,d,S){let C=v!==null?v.length:0,M=null;if(C!==0){if(M=l.value,S!==!0||M===null){let x=d+C*4,W=p.matrixWorldInverse;o.getNormalMatrix(W),(M===null||M.length<x)&&(M=new Float32Array(x));for(let N=0,D=d;N!==C;++N,D+=4)a.copy(v[N]).applyMatrix4(W,o),a.normal.toArray(M,D),M[D+3]=a.constant}l.value=M,l.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,M}}function tM(i){let e=new WeakMap;function t(a,o){return o===dh?a.mapping=Ha:o===ph&&(a.mapping=Va),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===dh||o===ph)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new Cu(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Xo=4,gg=[.125,.215,.35,.446,.526,.582],Ka=20,_p=new Ho,vg=new hn,yp=null,Mp=0,bp=0,Sp=!1,Ya=(1+Math.sqrt(5))/2,qo=1/Ya,xg=[new ee(-Ya,qo,0),new ee(Ya,qo,0),new ee(-qo,0,Ya),new ee(qo,0,Ya),new ee(0,Ya,-qo),new ee(0,Ya,qo),new ee(-1,1,-1),new ee(1,1,-1),new ee(-1,1,1),new ee(1,1,1)],Qh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){yp=this._renderer.getRenderTarget(),Mp=this._renderer.getActiveCubeFace(),bp=this._renderer.getActiveMipmapLevel(),Sp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yp,Mp,bp),this._renderer.xr.enabled=Sp,e.scissorTest=!1,$h(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ha||e.mapping===Va?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yp=this._renderer.getRenderTarget(),Mp=this._renderer.getActiveCubeFace(),bp=this._renderer.getActiveMipmapLevel(),Sp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ps,minFilter:Ps,generateMipmaps:!1,type:rs,format:xs,colorSpace:Fa,depthBuffer:!1},s=_g(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_g(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nM(r)),this._blurMaterial=iM(r,e,t)}return s}_compileMaterial(e){let t=new Nn(this._lodPlanes[0],e);this._renderer.compile(t,_p)}_sceneToCubeUV(e,t,n,s){let o=new is(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,v=h.autoClear,p=h.toneMapping;h.getClearColor(vg),h.toneMapping=Nr,h.autoClear=!1;let d=new Ba({name:"PMREM.Background",side:Wi,depthWrite:!1,depthTest:!1}),S=new Nn(new Fo,d),C=!1,M=e.background;M?M.isColor&&(d.color.copy(M),e.background=null,C=!0):(d.color.copy(vg),C=!0);for(let x=0;x<6;x++){let W=x%3;W===0?(o.up.set(0,l[x],0),o.lookAt(u[x],0,0)):W===1?(o.up.set(0,0,l[x]),o.lookAt(0,u[x],0)):(o.up.set(0,l[x],0),o.lookAt(0,0,u[x]));let N=this._cubeSize;$h(s,W*N,x>2?N:0,N,N),h.setRenderTarget(s),C&&h.render(S,o),h.render(e,o)}S.geometry.dispose(),S.material.dispose(),h.toneMapping=p,h.autoClear=v,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ha||e.mapping===Va;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yg());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Nn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;$h(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,_p)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=xg[(s-r-1)%xg.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,v=new Nn(this._lodPlanes[s],u),p=u.uniforms,d=this._sizeLods[n]-1,S=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ka-1),C=r/S,M=isFinite(r)?1+Math.floor(h*C):Ka;M>Ka&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Ka}`);let x=[],W=0;for(let J=0;J<Ka;++J){let ae=J/C,B=Math.exp(-ae*ae/2);x.push(B),J===0?W+=B:J<M&&(W+=2*B)}for(let J=0;J<x.length;J++)x[J]=x[J]/W;p.envMap.value=e.texture,p.samples.value=M,p.weights.value=x,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:N}=this;p.dTheta.value=S,p.mipInt.value=N-n;let D=this._sizeLods[s],Q=3*D*(s>N-Xo?s-N+Xo:0),X=4*(this._cubeSize-D);$h(t,Q,X,3*D,2*D),l.setRenderTarget(t),l.render(v,_p)}};function nM(i){let e=[],t=[],n=[],s=i,r=i-Xo+1+gg.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Xo?l=gg[a-i+Xo-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),h=-u,v=1+u,p=[h,h,v,h,v,v,h,h,v,v,h,v],d=6,S=6,C=3,M=2,x=1,W=new Float32Array(C*S*d),N=new Float32Array(M*S*d),D=new Float32Array(x*S*d);for(let X=0;X<d;X++){let J=X%3*2/3-1,ae=X>2?0:-1,B=[J,ae,0,J+2/3,ae,0,J+2/3,ae+1,0,J,ae,0,J+2/3,ae+1,0,J,ae+1,0];W.set(B,C*S*X),N.set(p,M*S*X);let P=[X,X,X,X,X,X];D.set(P,x*S*X)}let Q=new Kn;Q.setAttribute("position",new Kt(W,C)),Q.setAttribute("uv",new Kt(N,M)),Q.setAttribute("faceIndex",new Kt(D,x)),e.push(Q),s>Xo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _g(i,e,t){let n=new Ei(i,e,t);return n.texture.mapping=nc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $h(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function iM(i,e,t){let n=new Float32Array(Ka),s=new ee(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:Ka,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dp(),fragmentShader:`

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
		`,blending:Js,depthTest:!1,depthWrite:!1})}function yg(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dp(),fragmentShader:`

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
		`,blending:Js,depthTest:!1,depthWrite:!1})}function Mg(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Js,depthTest:!1,depthWrite:!1})}function Dp(){return`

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
	`}function sM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===dh||l===ph,h=l===Ha||l===Va;if(u||h){let v=e.get(o),p=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Qh(i)),v=u?t.fromEquirectangular(o,v):t.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),v.texture;if(v!==void 0)return v.texture;{let d=o.image;return u&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Qh(i)),v=u?t.fromEquirectangular(o):t.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),o.addEventListener("dispose",r),v.texture):null}}}return o}function s(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function rM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function aM(i,e,t,n){let s={},r=new WeakMap;function a(v){let p=v.target;p.index!==null&&e.remove(p.index);for(let S in p.attributes)e.remove(p.attributes[S]);p.removeEventListener("dispose",a),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(v,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(v){let p=v.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function u(v){let p=[],d=v.index,S=v.attributes.position,C=0;if(d!==null){let W=d.array;C=d.version;for(let N=0,D=W.length;N<D;N+=3){let Q=W[N+0],X=W[N+1],J=W[N+2];p.push(Q,X,X,J,J,Q)}}else if(S!==void 0){let W=S.array;C=S.version;for(let N=0,D=W.length/3-1;N<D;N+=3){let Q=N+0,X=N+1,J=N+2;p.push(Q,X,X,J,J,Q)}}else return;let M=new(dp(p)?Nl:Fl)(p,1);M.version=C;let x=r.get(v);x&&e.remove(x),r.set(v,M)}function h(v){let p=r.get(v);if(p){let d=v.index;d!==null&&p.version<d.version&&u(v)}else u(v);return r.get(v)}return{get:o,update:l,getWireframeAttribute:h}}function oM(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function u(p,d,S){S!==0&&(i.drawElementsInstanced(n,d,r,p*a,S),t.update(d,n,S))}function h(p,d,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,S);let M=0;for(let x=0;x<S;x++)M+=d[x];t.update(M,n,1)}function v(p,d,S,C){if(S===0)return;let M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<p.length;x++)u(p[x]/a,d[x],C[x]);else{M.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,C,0,S);let x=0;for(let W=0;W<S;W++)x+=d[W]*C[W];t.update(x,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=v}function lM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cM(i,e,t){let n=new WeakMap,s=new Hn;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==v){let B=function(){J.dispose(),n.delete(o),o.removeEventListener("dispose",B)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,C=o.morphAttributes.color!==void 0,M=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],W=o.morphAttributes.color||[],N=0;d===!0&&(N=1),S===!0&&(N=2),C===!0&&(N=3);let D=o.attributes.position.count*N,Q=1;D>e.maxTextureSize&&(Q=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let X=new Float32Array(D*Q*4*v),J=new Ul(X,D,Q,v);J.type=Hs,J.needsUpdate=!0;let ae=N*4;for(let P=0;P<v;P++){let L=M[P],Ae=x[P],me=W[P],ve=D*Q*4*P;for(let Ie=0;Ie<L.count;Ie++){let se=Ie*ae;d===!0&&(s.fromBufferAttribute(L,Ie),X[ve+se+0]=s.x,X[ve+se+1]=s.y,X[ve+se+2]=s.z,X[ve+se+3]=0),S===!0&&(s.fromBufferAttribute(Ae,Ie),X[ve+se+4]=s.x,X[ve+se+5]=s.y,X[ve+se+6]=s.z,X[ve+se+7]=0),C===!0&&(s.fromBufferAttribute(me,Ie),X[ve+se+8]=s.x,X[ve+se+9]=s.y,X[ve+se+10]=s.z,X[ve+se+11]=me.itemSize===4?s.w:1)}}p={count:v,texture:J,size:new Ye(D,Q)},n.set(o,p),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let C=0;C<u.length;C++)d+=u[C];let S=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",S),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function uM(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,v=e.get(l,h);if(s.get(v)!==u&&(e.update(v),s.set(v,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return v}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var kg=new Gi,bg=new Hl(1,1),Hg=new Ul,Vg=new Au,Gg=new zl,Sg=[],wg=[],Eg=new Float32Array(16),Tg=new Float32Array(9),Ag=new Float32Array(4);function Yo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Sg[s];if(r===void 0&&(r=new Float32Array(s),Sg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Fi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ni(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ef(i,e){let t=wg[e];t===void 0&&(t=new Int32Array(e),wg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fi(t,e))return;i.uniform2fv(this.addr,e),Ni(t,e)}}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fi(t,e))return;i.uniform3fv(this.addr,e),Ni(t,e)}}function pM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fi(t,e))return;i.uniform4fv(this.addr,e),Ni(t,e)}}function mM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ni(t,e)}else{if(Fi(t,n))return;Ag.set(n),i.uniformMatrix2fv(this.addr,!1,Ag),Ni(t,n)}}function gM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ni(t,e)}else{if(Fi(t,n))return;Tg.set(n),i.uniformMatrix3fv(this.addr,!1,Tg),Ni(t,n)}}function vM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ni(t,e)}else{if(Fi(t,n))return;Eg.set(n),i.uniformMatrix4fv(this.addr,!1,Eg),Ni(t,n)}}function xM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fi(t,e))return;i.uniform2iv(this.addr,e),Ni(t,e)}}function yM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fi(t,e))return;i.uniform3iv(this.addr,e),Ni(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fi(t,e))return;i.uniform4iv(this.addr,e),Ni(t,e)}}function bM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fi(t,e))return;i.uniform2uiv(this.addr,e),Ni(t,e)}}function wM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fi(t,e))return;i.uniform3uiv(this.addr,e),Ni(t,e)}}function EM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fi(t,e))return;i.uniform4uiv(this.addr,e),Ni(t,e)}}function TM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bg.compareFunction=hp,r=bg):r=kg,t.setTexture2D(e||r,s)}function AM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vg,s)}function RM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Gg,s)}function CM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hg,s)}function PM(i){switch(i){case 5126:return hM;case 35664:return fM;case 35665:return dM;case 35666:return pM;case 35674:return mM;case 35675:return gM;case 35676:return vM;case 5124:case 35670:return xM;case 35667:case 35671:return _M;case 35668:case 35672:return yM;case 35669:case 35673:return MM;case 5125:return bM;case 36294:return SM;case 36295:return wM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return AM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return CM}}function IM(i,e){i.uniform1fv(this.addr,e)}function LM(i,e){let t=Yo(e,this.size,2);i.uniform2fv(this.addr,t)}function DM(i,e){let t=Yo(e,this.size,3);i.uniform3fv(this.addr,t)}function UM(i,e){let t=Yo(e,this.size,4);i.uniform4fv(this.addr,t)}function FM(i,e){let t=Yo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function NM(i,e){let t=Yo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function BM(i,e){let t=Yo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zM(i,e){i.uniform1iv(this.addr,e)}function OM(i,e){i.uniform2iv(this.addr,e)}function kM(i,e){i.uniform3iv(this.addr,e)}function HM(i,e){i.uniform4iv(this.addr,e)}function VM(i,e){i.uniform1uiv(this.addr,e)}function GM(i,e){i.uniform2uiv(this.addr,e)}function WM(i,e){i.uniform3uiv(this.addr,e)}function qM(i,e){i.uniform4uiv(this.addr,e)}function XM(i,e,t){let n=this.cache,s=e.length,r=ef(t,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||kg,r[a])}function ZM(i,e,t){let n=this.cache,s=e.length,r=ef(t,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vg,r[a])}function YM(i,e,t){let n=this.cache,s=e.length,r=ef(t,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Gg,r[a])}function KM(i,e,t){let n=this.cache,s=e.length,r=ef(t,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hg,r[a])}function $M(i){switch(i){case 5126:return IM;case 35664:return LM;case 35665:return DM;case 35666:return UM;case 35674:return FM;case 35675:return NM;case 35676:return BM;case 5124:case 35670:return zM;case 35667:case 35671:return OM;case 35668:case 35672:return kM;case 35669:case 35673:return HM;case 5125:return VM;case 36294:return GM;case 36295:return WM;case 36296:return qM;case 35678:case 36198:case 36298:case 36306:case 35682:return XM;case 35679:case 36299:case 36307:return ZM;case 35680:case 36300:case 36308:case 36293:return YM;case 36289:case 36303:case 36311:case 36292:return KM}}var Ep=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=PM(t.type)}},Tp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$M(t.type)}},Ap=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},wp=/(\w+)(\])?(\[|\.)?/g;function Rg(i,e){i.seq.push(e),i.map[e.id]=e}function JM(i,e,t){let n=i.name,s=n.length;for(wp.lastIndex=0;;){let r=wp.exec(n),a=wp.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){Rg(t,u===void 0?new Ep(o,i,e):new Tp(o,i,e));break}else{let v=t.map[o];v===void 0&&(v=new Ap(o),Rg(t,v)),t=v}}}var Zo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);JM(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Cg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var QM=37297,jM=0;function e2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Pg=new _n;function t2(i){Cn._getMatrix(Pg,Cn.workingColorSpace,i);let e=`mat3( ${Pg.elements.map(t=>t.toFixed(4))} )`;switch(Cn.getTransfer(i)){case Il:return[e,"LinearTransferOETF"];case On:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ig(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+e2(i.getShaderSource(e),a)}else return s}function n2(i,e){let t=t2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function i2(i,e){let t;switch(e){case lh:t="Linear";break;case ch:t="Reinhard";break;case uh:t="Cineon";break;case hh:t="ACESFilmic";break;case fh:t="AgX";break;case Vo:t="Neutral";break;case Y0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jh=new ee;function s2(){Cn.getLuminanceCoefficients(Jh);let i=Jh.x.toFixed(4),e=Jh.y.toFixed(4),t=Jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cc).join(`
`)}function a2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function o2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function cc(i){return i!==""}function Lg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var l2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rp(i){return i.replace(l2,u2)}var c2=new Map;function u2(i,e){let t=Sn[e];if(t===void 0){let n=c2.get(e);if(n!==void 0)t=Sn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rp(t)}var h2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ug(i){return i.replace(h2,f2)}function f2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function d2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$d?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===C0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hr&&(e="SHADOWMAP_TYPE_VSM"),e}function p2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ha:case Va:e="ENVMAP_TYPE_CUBE";break;case nc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function m2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Va&&(e="ENVMAP_MODE_REFRACTION"),e}function g2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jd:e="ENVMAP_BLENDING_MULTIPLY";break;case X0:e="ENVMAP_BLENDING_MIX";break;case Z0:e="ENVMAP_BLENDING_ADD";break}return e}function v2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function x2(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=d2(t),u=p2(t),h=m2(t),v=g2(t),p=v2(t),d=r2(t),S=a2(r),C=s.createProgram(),M,x,W=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(cc).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(cc).join(`
`),x.length>0&&(x+=`
`)):(M=[Fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cc).join(`
`),x=[Fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+v:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nr?"#define TONE_MAPPING":"",t.toneMapping!==Nr?Sn.tonemapping_pars_fragment:"",t.toneMapping!==Nr?i2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Sn.colorspace_pars_fragment,n2("linearToOutputTexel",t.outputColorSpace),s2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cc).join(`
`)),a=Rp(a),a=Lg(a,t),a=Dg(a,t),o=Rp(o),o=Lg(o,t),o=Dg(o,t),a=Ug(a),o=Ug(o),t.isRawShaderMaterial!==!0&&(W=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",t.glslVersion===fp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let N=W+M+a,D=W+x+o,Q=Cg(s,s.VERTEX_SHADER,N),X=Cg(s,s.FRAGMENT_SHADER,D);s.attachShader(C,Q),s.attachShader(C,X),t.index0AttributeName!==void 0?s.bindAttribLocation(C,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(C,0,"position"),s.linkProgram(C);function J(L){if(i.debug.checkShaderErrors){let Ae=s.getProgramInfoLog(C).trim(),me=s.getShaderInfoLog(Q).trim(),ve=s.getShaderInfoLog(X).trim(),Ie=!0,se=!0;if(s.getProgramParameter(C,s.LINK_STATUS)===!1)if(Ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,C,Q,X);else{let Xe=Ig(s,Q,"vertex"),pe=Ig(s,X,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(C,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Ae+`
`+Xe+`
`+pe)}else Ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ae):(me===""||ve==="")&&(se=!1);se&&(L.diagnostics={runnable:Ie,programLog:Ae,vertexShader:{log:me,prefix:M},fragmentShader:{log:ve,prefix:x}})}s.deleteShader(Q),s.deleteShader(X),ae=new Zo(s,C),B=o2(s,C)}let ae;this.getUniforms=function(){return ae===void 0&&J(this),ae};let B;this.getAttributes=function(){return B===void 0&&J(this),B};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(C,QM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(C),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jM++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=Q,this.fragmentShader=X,this}var _2=0,Cp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pp(e),t.set(e,n)),n}},Pp=class{constructor(e){this.id=_2++,this.code=e,this.usedTimes=0}};function y2(i,e,t,n,s,r,a){let o=new Uo,l=new Cp,u=new Set,h=[],v=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(B){return u.add(B),B===0?"uv":`uv${B}`}function M(B,P,L,Ae,me){let ve=Ae.fog,Ie=me.geometry,se=B.isMeshStandardMaterial?Ae.environment:null,Xe=(B.isMeshStandardMaterial?t:e).get(B.envMap||se),pe=Xe&&Xe.mapping===nc?Xe.image.height:null,et=S[B.type];B.precision!==null&&(d=s.getMaxPrecision(B.precision),d!==B.precision&&console.warn("THREE.WebGLProgram.getParameters:",B.precision,"not supported, using",d,"instead."));let tt=Ie.morphAttributes.position||Ie.morphAttributes.normal||Ie.morphAttributes.color,At=tt!==void 0?tt.length:0,un=0;Ie.morphAttributes.position!==void 0&&(un=1),Ie.morphAttributes.normal!==void 0&&(un=2),Ie.morphAttributes.color!==void 0&&(un=3);let Ln,Re,Qe,Lt;if(et){let Dn=dr[et];Ln=Dn.vertexShader,Re=Dn.fragmentShader}else Ln=B.vertexShader,Re=B.fragmentShader,l.update(B),Qe=l.getVertexShaderID(B),Lt=l.getFragmentShaderID(B);let Ve=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Dt=me.isInstancedMesh===!0,$t=me.isBatchedMesh===!0,nn=!!B.map,Ue=!!B.matcap,Ge=!!Xe,z=!!B.aoMap,Ut=!!B.lightMap,He=!!B.bumpMap,it=!!B.normalMap,Je=!!B.displacementMap,Jt=!!B.emissiveMap,mt=!!B.metalnessMap,U=!!B.roughnessMap,T=B.anisotropy>0,oe=B.clearcoat>0,we=B.dispersion>0,Oe=B.iridescence>0,Te=B.sheen>0,Pt=B.transmission>0,je=T&&!!B.anisotropyMap,Mt=oe&&!!B.clearcoatMap,Mn=oe&&!!B.clearcoatNormalMap,ke=oe&&!!B.clearcoatRoughnessMap,ot=Oe&&!!B.iridescenceMap,nt=Oe&&!!B.iridescenceThicknessMap,Xt=Te&&!!B.sheenColorMap,xt=Te&&!!B.sheenRoughnessMap,An=!!B.specularMap,pn=!!B.specularColorMap,Vn=!!B.specularIntensityMap,K=Pt&&!!B.transmissionMap,lt=Pt&&!!B.thicknessMap,_e=!!B.gradientMap,Pe=!!B.alphaMap,ct=B.alphaTest>0,ut=!!B.alphaHash,ln=!!B.extensions,Xn=Nr;B.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(Xn=i.toneMapping);let bi={shaderID:et,shaderType:B.type,shaderName:B.name,vertexShader:Ln,fragmentShader:Re,defines:B.defines,customVertexShaderID:Qe,customFragmentShaderID:Lt,isRawShaderMaterial:B.isRawShaderMaterial===!0,glslVersion:B.glslVersion,precision:d,batching:$t,batchingColor:$t&&me._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&me.instanceColor!==null,instancingMorph:Dt&&me.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Ve===null?i.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:Fa,alphaToCoverage:!!B.alphaToCoverage,map:nn,matcap:Ue,envMap:Ge,envMapMode:Ge&&Xe.mapping,envMapCubeUVHeight:pe,aoMap:z,lightMap:Ut,bumpMap:He,normalMap:it,displacementMap:p&&Je,emissiveMap:Jt,normalMapObjectSpace:it&&B.normalMapType===j0,normalMapTangentSpace:it&&B.normalMapType===Q0,metalnessMap:mt,roughnessMap:U,anisotropy:T,anisotropyMap:je,clearcoat:oe,clearcoatMap:Mt,clearcoatNormalMap:Mn,clearcoatRoughnessMap:ke,dispersion:we,iridescence:Oe,iridescenceMap:ot,iridescenceThicknessMap:nt,sheen:Te,sheenColorMap:Xt,sheenRoughnessMap:xt,specularMap:An,specularColorMap:pn,specularIntensityMap:Vn,transmission:Pt,transmissionMap:K,thicknessMap:lt,gradientMap:_e,opaque:B.transparent===!1&&B.blending===La&&B.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ct,alphaHash:ut,combine:B.combine,mapUv:nn&&C(B.map.channel),aoMapUv:z&&C(B.aoMap.channel),lightMapUv:Ut&&C(B.lightMap.channel),bumpMapUv:He&&C(B.bumpMap.channel),normalMapUv:it&&C(B.normalMap.channel),displacementMapUv:Je&&C(B.displacementMap.channel),emissiveMapUv:Jt&&C(B.emissiveMap.channel),metalnessMapUv:mt&&C(B.metalnessMap.channel),roughnessMapUv:U&&C(B.roughnessMap.channel),anisotropyMapUv:je&&C(B.anisotropyMap.channel),clearcoatMapUv:Mt&&C(B.clearcoatMap.channel),clearcoatNormalMapUv:Mn&&C(B.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&C(B.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&C(B.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&C(B.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&C(B.sheenColorMap.channel),sheenRoughnessMapUv:xt&&C(B.sheenRoughnessMap.channel),specularMapUv:An&&C(B.specularMap.channel),specularColorMapUv:pn&&C(B.specularColorMap.channel),specularIntensityMapUv:Vn&&C(B.specularIntensityMap.channel),transmissionMapUv:K&&C(B.transmissionMap.channel),thicknessMapUv:lt&&C(B.thicknessMap.channel),alphaMapUv:Pe&&C(B.alphaMap.channel),vertexTangents:!!Ie.attributes.tangent&&(it||T),vertexColors:B.vertexColors,vertexAlphas:B.vertexColors===!0&&!!Ie.attributes.color&&Ie.attributes.color.itemSize===4,pointsUvs:me.isPoints===!0&&!!Ie.attributes.uv&&(nn||Pe),fog:!!ve,useFog:B.fog===!0,fogExp2:!!ve&&ve.isFogExp2,flatShading:B.flatShading===!0,sizeAttenuation:B.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Tt,skinning:me.isSkinnedMesh===!0,morphTargets:Ie.morphAttributes.position!==void 0,morphNormals:Ie.morphAttributes.normal!==void 0,morphColors:Ie.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:un,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:B.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xn,decodeVideoTexture:nn&&B.map.isVideoTexture===!0&&Cn.getTransfer(B.map.colorSpace)===On,decodeVideoTextureEmissive:Jt&&B.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(B.emissiveMap.colorSpace)===On,premultipliedAlpha:B.premultipliedAlpha,doubleSided:B.side===Ui,flipSided:B.side===Wi,useDepthPacking:B.depthPacking>=0,depthPacking:B.depthPacking||0,index0AttributeName:B.index0AttributeName,extensionClipCullDistance:ln&&B.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ln&&B.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:B.customProgramCacheKey()};return bi.vertexUv1s=u.has(1),bi.vertexUv2s=u.has(2),bi.vertexUv3s=u.has(3),u.clear(),bi}function x(B){let P=[];if(B.shaderID?P.push(B.shaderID):(P.push(B.customVertexShaderID),P.push(B.customFragmentShaderID)),B.defines!==void 0)for(let L in B.defines)P.push(L),P.push(B.defines[L]);return B.isRawShaderMaterial===!1&&(W(P,B),N(P,B),P.push(i.outputColorSpace)),P.push(B.customProgramCacheKey),P.join()}function W(B,P){B.push(P.precision),B.push(P.outputColorSpace),B.push(P.envMapMode),B.push(P.envMapCubeUVHeight),B.push(P.mapUv),B.push(P.alphaMapUv),B.push(P.lightMapUv),B.push(P.aoMapUv),B.push(P.bumpMapUv),B.push(P.normalMapUv),B.push(P.displacementMapUv),B.push(P.emissiveMapUv),B.push(P.metalnessMapUv),B.push(P.roughnessMapUv),B.push(P.anisotropyMapUv),B.push(P.clearcoatMapUv),B.push(P.clearcoatNormalMapUv),B.push(P.clearcoatRoughnessMapUv),B.push(P.iridescenceMapUv),B.push(P.iridescenceThicknessMapUv),B.push(P.sheenColorMapUv),B.push(P.sheenRoughnessMapUv),B.push(P.specularMapUv),B.push(P.specularColorMapUv),B.push(P.specularIntensityMapUv),B.push(P.transmissionMapUv),B.push(P.thicknessMapUv),B.push(P.combine),B.push(P.fogExp2),B.push(P.sizeAttenuation),B.push(P.morphTargetsCount),B.push(P.morphAttributeCount),B.push(P.numDirLights),B.push(P.numPointLights),B.push(P.numSpotLights),B.push(P.numSpotLightMaps),B.push(P.numHemiLights),B.push(P.numRectAreaLights),B.push(P.numDirLightShadows),B.push(P.numPointLightShadows),B.push(P.numSpotLightShadows),B.push(P.numSpotLightShadowsWithMaps),B.push(P.numLightProbes),B.push(P.shadowMapType),B.push(P.toneMapping),B.push(P.numClippingPlanes),B.push(P.numClipIntersection),B.push(P.depthPacking)}function N(B,P){o.disableAll(),P.supportsVertexTextures&&o.enable(0),P.instancing&&o.enable(1),P.instancingColor&&o.enable(2),P.instancingMorph&&o.enable(3),P.matcap&&o.enable(4),P.envMap&&o.enable(5),P.normalMapObjectSpace&&o.enable(6),P.normalMapTangentSpace&&o.enable(7),P.clearcoat&&o.enable(8),P.iridescence&&o.enable(9),P.alphaTest&&o.enable(10),P.vertexColors&&o.enable(11),P.vertexAlphas&&o.enable(12),P.vertexUv1s&&o.enable(13),P.vertexUv2s&&o.enable(14),P.vertexUv3s&&o.enable(15),P.vertexTangents&&o.enable(16),P.anisotropy&&o.enable(17),P.alphaHash&&o.enable(18),P.batching&&o.enable(19),P.dispersion&&o.enable(20),P.batchingColor&&o.enable(21),B.push(o.mask),o.disableAll(),P.fog&&o.enable(0),P.useFog&&o.enable(1),P.flatShading&&o.enable(2),P.logarithmicDepthBuffer&&o.enable(3),P.reverseDepthBuffer&&o.enable(4),P.skinning&&o.enable(5),P.morphTargets&&o.enable(6),P.morphNormals&&o.enable(7),P.morphColors&&o.enable(8),P.premultipliedAlpha&&o.enable(9),P.shadowMapEnabled&&o.enable(10),P.doubleSided&&o.enable(11),P.flipSided&&o.enable(12),P.useDepthPacking&&o.enable(13),P.dithering&&o.enable(14),P.transmission&&o.enable(15),P.sheen&&o.enable(16),P.opaque&&o.enable(17),P.pointsUvs&&o.enable(18),P.decodeVideoTexture&&o.enable(19),P.decodeVideoTextureEmissive&&o.enable(20),P.alphaToCoverage&&o.enable(21),B.push(o.mask)}function D(B){let P=S[B.type],L;if(P){let Ae=dr[P];L=zr.clone(Ae.uniforms)}else L=B.uniforms;return L}function Q(B,P){let L;for(let Ae=0,me=h.length;Ae<me;Ae++){let ve=h[Ae];if(ve.cacheKey===P){L=ve,++L.usedTimes;break}}return L===void 0&&(L=new x2(i,P,B,r),h.push(L)),L}function X(B){if(--B.usedTimes===0){let P=h.indexOf(B);h[P]=h[h.length-1],h.pop(),B.destroy()}}function J(B){l.remove(B)}function ae(){l.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:D,acquireProgram:Q,releaseProgram:X,releaseShaderCache:J,programs:h,dispose:ae}}function M2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function b2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ng(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(v,p,d,S,C,M){let x=i[e];return x===void 0?(x={id:v.id,object:v,geometry:p,material:d,groupOrder:S,renderOrder:v.renderOrder,z:C,group:M},i[e]=x):(x.id=v.id,x.object=v,x.geometry=p,x.material=d,x.groupOrder=S,x.renderOrder=v.renderOrder,x.z=C,x.group=M),e++,x}function o(v,p,d,S,C,M){let x=a(v,p,d,S,C,M);d.transmission>0?n.push(x):d.transparent===!0?s.push(x):t.push(x)}function l(v,p,d,S,C,M){let x=a(v,p,d,S,C,M);d.transmission>0?n.unshift(x):d.transparent===!0?s.unshift(x):t.unshift(x)}function u(v,p){t.length>1&&t.sort(v||b2),n.length>1&&n.sort(p||Ng),s.length>1&&s.sort(p||Ng)}function h(){for(let v=e,p=i.length;v<p;v++){let d=i[v];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function S2(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Bg,i.set(n,[a])):s>=r.length?(a=new Bg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function w2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ee,color:new hn};break;case"SpotLight":t={position:new ee,direction:new ee,color:new hn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new hn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new hn,groundColor:new hn};break;case"RectAreaLight":t={color:new hn,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return i[e.id]=t,t}}}function E2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var T2=0;function A2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R2(i){let e=new w2,t=E2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new ee);let s=new ee,r=new li,a=new li;function o(u){let h=0,v=0,p=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let d=0,S=0,C=0,M=0,x=0,W=0,N=0,D=0,Q=0,X=0,J=0;u.sort(A2);for(let B=0,P=u.length;B<P;B++){let L=u[B],Ae=L.color,me=L.intensity,ve=L.distance,Ie=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=Ae.r*me,v+=Ae.g*me,p+=Ae.b*me;else if(L.isLightProbe){for(let se=0;se<9;se++)n.probe[se].addScaledVector(L.sh.coefficients[se],me);J++}else if(L.isDirectionalLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Xe=L.shadow,pe=t.get(L);pe.shadowIntensity=Xe.intensity,pe.shadowBias=Xe.bias,pe.shadowNormalBias=Xe.normalBias,pe.shadowRadius=Xe.radius,pe.shadowMapSize=Xe.mapSize,n.directionalShadow[d]=pe,n.directionalShadowMap[d]=Ie,n.directionalShadowMatrix[d]=L.shadow.matrix,W++}n.directional[d]=se,d++}else if(L.isSpotLight){let se=e.get(L);se.position.setFromMatrixPosition(L.matrixWorld),se.color.copy(Ae).multiplyScalar(me),se.distance=ve,se.coneCos=Math.cos(L.angle),se.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),se.decay=L.decay,n.spot[C]=se;let Xe=L.shadow;if(L.map&&(n.spotLightMap[Q]=L.map,Q++,Xe.updateMatrices(L),L.castShadow&&X++),n.spotLightMatrix[C]=Xe.matrix,L.castShadow){let pe=t.get(L);pe.shadowIntensity=Xe.intensity,pe.shadowBias=Xe.bias,pe.shadowNormalBias=Xe.normalBias,pe.shadowRadius=Xe.radius,pe.shadowMapSize=Xe.mapSize,n.spotShadow[C]=pe,n.spotShadowMap[C]=Ie,D++}C++}else if(L.isRectAreaLight){let se=e.get(L);se.color.copy(Ae).multiplyScalar(me),se.halfWidth.set(L.width*.5,0,0),se.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=se,M++}else if(L.isPointLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),se.distance=L.distance,se.decay=L.decay,L.castShadow){let Xe=L.shadow,pe=t.get(L);pe.shadowIntensity=Xe.intensity,pe.shadowBias=Xe.bias,pe.shadowNormalBias=Xe.normalBias,pe.shadowRadius=Xe.radius,pe.shadowMapSize=Xe.mapSize,pe.shadowCameraNear=Xe.camera.near,pe.shadowCameraFar=Xe.camera.far,n.pointShadow[S]=pe,n.pointShadowMap[S]=Ie,n.pointShadowMatrix[S]=L.shadow.matrix,N++}n.point[S]=se,S++}else if(L.isHemisphereLight){let se=e.get(L);se.skyColor.copy(L.color).multiplyScalar(me),se.groundColor.copy(L.groundColor).multiplyScalar(me),n.hemi[x]=se,x++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=v,n.ambient[2]=p;let ae=n.hash;(ae.directionalLength!==d||ae.pointLength!==S||ae.spotLength!==C||ae.rectAreaLength!==M||ae.hemiLength!==x||ae.numDirectionalShadows!==W||ae.numPointShadows!==N||ae.numSpotShadows!==D||ae.numSpotMaps!==Q||ae.numLightProbes!==J)&&(n.directional.length=d,n.spot.length=C,n.rectArea.length=M,n.point.length=S,n.hemi.length=x,n.directionalShadow.length=W,n.directionalShadowMap.length=W,n.pointShadow.length=N,n.pointShadowMap.length=N,n.spotShadow.length=D,n.spotShadowMap.length=D,n.directionalShadowMatrix.length=W,n.pointShadowMatrix.length=N,n.spotLightMatrix.length=D+Q-X,n.spotLightMap.length=Q,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=J,ae.directionalLength=d,ae.pointLength=S,ae.spotLength=C,ae.rectAreaLength=M,ae.hemiLength=x,ae.numDirectionalShadows=W,ae.numPointShadows=N,ae.numSpotShadows=D,ae.numSpotMaps=Q,ae.numLightProbes=J,n.version=T2++)}function l(u,h){let v=0,p=0,d=0,S=0,C=0,M=h.matrixWorldInverse;for(let x=0,W=u.length;x<W;x++){let N=u[x];if(N.isDirectionalLight){let D=n.directional[v];D.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(M),v++}else if(N.isSpotLight){let D=n.spot[d];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(M),d++}else if(N.isRectAreaLight){let D=n.rectArea[S];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),a.identity(),r.copy(N.matrixWorld),r.premultiply(M),a.extractRotation(r),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),S++}else if(N.isPointLight){let D=n.point[p];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),p++}else if(N.isHemisphereLight){let D=n.hemi[C];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(M),C++}}}return{setup:o,setupView:l,state:n}}function zg(i){let e=new R2(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function C2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new zg(i),e.set(s,[o])):r>=a.length?(o=new zg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var P2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I2=`uniform sampler2D shadow_pass;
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
}`;function L2(i,e,t){let n=new kl,s=new Ye,r=new Ye,a=new Hn,o=new Hu({depthPacking:J0}),l=new Vu,u={},h=t.maxTextureSize,v={[$s]:Wi,[Wi]:$s,[Ui]:Ui},p=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:P2,fragmentShader:I2}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let S=new Kn;S.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new Nn(S,p),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$d;let x=this.type;this.render=function(X,J,ae){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||X.length===0)return;let B=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),Ae=i.state;Ae.setBlending(Js),Ae.buffers.color.setClear(1,1,1,1),Ae.buffers.depth.setTest(!0),Ae.setScissorTest(!1);let me=x!==hr&&this.type===hr,ve=x===hr&&this.type!==hr;for(let Ie=0,se=X.length;Ie<se;Ie++){let Xe=X[Ie],pe=Xe.shadow;if(pe===void 0){console.warn("THREE.WebGLShadowMap:",Xe,"has no shadow.");continue}if(pe.autoUpdate===!1&&pe.needsUpdate===!1)continue;s.copy(pe.mapSize);let et=pe.getFrameExtents();if(s.multiply(et),r.copy(pe.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,pe.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,pe.mapSize.y=r.y)),pe.map===null||me===!0||ve===!0){let At=this.type!==hr?{minFilter:ss,magFilter:ss}:{};pe.map!==null&&pe.map.dispose(),pe.map=new Ei(s.x,s.y,At),pe.map.texture.name=Xe.name+".shadowMap",pe.camera.updateProjectionMatrix()}i.setRenderTarget(pe.map),i.clear();let tt=pe.getViewportCount();for(let At=0;At<tt;At++){let un=pe.getViewport(At);a.set(r.x*un.x,r.y*un.y,r.x*un.z,r.y*un.w),Ae.viewport(a),pe.updateMatrices(Xe,At),n=pe.getFrustum(),D(J,ae,pe.camera,Xe,this.type)}pe.isPointLightShadow!==!0&&this.type===hr&&W(pe,ae),pe.needsUpdate=!1}x=this.type,M.needsUpdate=!1,i.setRenderTarget(B,P,L)};function W(X,J){let ae=e.update(C);p.defines.VSM_SAMPLES!==X.blurSamples&&(p.defines.VSM_SAMPLES=X.blurSamples,d.defines.VSM_SAMPLES=X.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),X.mapPass===null&&(X.mapPass=new Ei(s.x,s.y)),p.uniforms.shadow_pass.value=X.map.texture,p.uniforms.resolution.value=X.mapSize,p.uniforms.radius.value=X.radius,i.setRenderTarget(X.mapPass),i.clear(),i.renderBufferDirect(J,null,ae,p,C,null),d.uniforms.shadow_pass.value=X.mapPass.texture,d.uniforms.resolution.value=X.mapSize,d.uniforms.radius.value=X.radius,i.setRenderTarget(X.map),i.clear(),i.renderBufferDirect(J,null,ae,d,C,null)}function N(X,J,ae,B){let P=null,L=ae.isPointLight===!0?X.customDistanceMaterial:X.customDepthMaterial;if(L!==void 0)P=L;else if(P=ae.isPointLight===!0?l:o,i.localClippingEnabled&&J.clipShadows===!0&&Array.isArray(J.clippingPlanes)&&J.clippingPlanes.length!==0||J.displacementMap&&J.displacementScale!==0||J.alphaMap&&J.alphaTest>0||J.map&&J.alphaTest>0){let Ae=P.uuid,me=J.uuid,ve=u[Ae];ve===void 0&&(ve={},u[Ae]=ve);let Ie=ve[me];Ie===void 0&&(Ie=P.clone(),ve[me]=Ie,J.addEventListener("dispose",Q)),P=Ie}if(P.visible=J.visible,P.wireframe=J.wireframe,B===hr?P.side=J.shadowSide!==null?J.shadowSide:J.side:P.side=J.shadowSide!==null?J.shadowSide:v[J.side],P.alphaMap=J.alphaMap,P.alphaTest=J.alphaTest,P.map=J.map,P.clipShadows=J.clipShadows,P.clippingPlanes=J.clippingPlanes,P.clipIntersection=J.clipIntersection,P.displacementMap=J.displacementMap,P.displacementScale=J.displacementScale,P.displacementBias=J.displacementBias,P.wireframeLinewidth=J.wireframeLinewidth,P.linewidth=J.linewidth,ae.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let Ae=i.properties.get(P);Ae.light=ae}return P}function D(X,J,ae,B,P){if(X.visible===!1)return;if(X.layers.test(J.layers)&&(X.isMesh||X.isLine||X.isPoints)&&(X.castShadow||X.receiveShadow&&P===hr)&&(!X.frustumCulled||n.intersectsObject(X))){X.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,X.matrixWorld);let me=e.update(X),ve=X.material;if(Array.isArray(ve)){let Ie=me.groups;for(let se=0,Xe=Ie.length;se<Xe;se++){let pe=Ie[se],et=ve[pe.materialIndex];if(et&&et.visible){let tt=N(X,et,B,P);X.onBeforeShadow(i,X,J,ae,me,tt,pe),i.renderBufferDirect(ae,null,me,tt,X,pe),X.onAfterShadow(i,X,J,ae,me,tt,pe)}}}else if(ve.visible){let Ie=N(X,ve,B,P);X.onBeforeShadow(i,X,J,ae,me,Ie,null),i.renderBufferDirect(ae,null,me,Ie,X,null),X.onAfterShadow(i,X,J,ae,me,Ie,null)}}let Ae=X.children;for(let me=0,ve=Ae.length;me<ve;me++)D(Ae[me],J,ae,B,P)}function Q(X){X.target.removeEventListener("dispose",Q);for(let ae in u){let B=u[ae],P=X.target.uuid;P in B&&(B[P].dispose(),delete B[P])}}}var D2={[th]:nh,[ih]:ah,[sh]:oh,[Da]:rh,[nh]:th,[ah]:ih,[oh]:sh,[rh]:Da};function U2(i,e){function t(){let K=!1,lt=new Hn,_e=null,Pe=new Hn(0,0,0,0);return{setMask:function(ct){_e!==ct&&!K&&(i.colorMask(ct,ct,ct,ct),_e=ct)},setLocked:function(ct){K=ct},setClear:function(ct,ut,ln,Xn,bi){bi===!0&&(ct*=Xn,ut*=Xn,ln*=Xn),lt.set(ct,ut,ln,Xn),Pe.equals(lt)===!1&&(i.clearColor(ct,ut,ln,Xn),Pe.copy(lt))},reset:function(){K=!1,_e=null,Pe.set(-1,0,0,0)}}}function n(){let K=!1,lt=!1,_e=null,Pe=null,ct=null;return{setReversed:function(ut){if(lt!==ut){let ln=e.get("EXT_clip_control");lt?ln.clipControlEXT(ln.LOWER_LEFT_EXT,ln.ZERO_TO_ONE_EXT):ln.clipControlEXT(ln.LOWER_LEFT_EXT,ln.NEGATIVE_ONE_TO_ONE_EXT);let Xn=ct;ct=null,this.setClear(Xn)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?Ve(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(ut){_e!==ut&&!K&&(i.depthMask(ut),_e=ut)},setFunc:function(ut){if(lt&&(ut=D2[ut]),Pe!==ut){switch(ut){case th:i.depthFunc(i.NEVER);break;case nh:i.depthFunc(i.ALWAYS);break;case ih:i.depthFunc(i.LESS);break;case Da:i.depthFunc(i.LEQUAL);break;case sh:i.depthFunc(i.EQUAL);break;case rh:i.depthFunc(i.GEQUAL);break;case ah:i.depthFunc(i.GREATER);break;case oh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=ut}},setLocked:function(ut){K=ut},setClear:function(ut){ct!==ut&&(lt&&(ut=1-ut),i.clearDepth(ut),ct=ut)},reset:function(){K=!1,_e=null,Pe=null,ct=null,lt=!1}}}function s(){let K=!1,lt=null,_e=null,Pe=null,ct=null,ut=null,ln=null,Xn=null,bi=null;return{setTest:function(Dn){K||(Dn?Ve(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(Dn){lt!==Dn&&!K&&(i.stencilMask(Dn),lt=Dn)},setFunc:function(Dn,os,_s){(_e!==Dn||Pe!==os||ct!==_s)&&(i.stencilFunc(Dn,os,_s),_e=Dn,Pe=os,ct=_s)},setOp:function(Dn,os,_s){(ut!==Dn||ln!==os||Xn!==_s)&&(i.stencilOp(Dn,os,_s),ut=Dn,ln=os,Xn=_s)},setLocked:function(Dn){K=Dn},setClear:function(Dn){bi!==Dn&&(i.clearStencil(Dn),bi=Dn)},reset:function(){K=!1,lt=null,_e=null,Pe=null,ct=null,ut=null,ln=null,Xn=null,bi=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,h={},v={},p=new WeakMap,d=[],S=null,C=!1,M=null,x=null,W=null,N=null,D=null,Q=null,X=null,J=new hn(0,0,0),ae=0,B=!1,P=null,L=null,Ae=null,me=null,ve=null,Ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),se=!1,Xe=0,pe=i.getParameter(i.VERSION);pe.indexOf("WebGL")!==-1?(Xe=parseFloat(/^WebGL (\d)/.exec(pe)[1]),se=Xe>=1):pe.indexOf("OpenGL ES")!==-1&&(Xe=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),se=Xe>=2);let et=null,tt={},At=i.getParameter(i.SCISSOR_BOX),un=i.getParameter(i.VIEWPORT),Ln=new Hn().fromArray(At),Re=new Hn().fromArray(un);function Qe(K,lt,_e,Pe){let ct=new Uint8Array(4),ut=i.createTexture();i.bindTexture(K,ut),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ln=0;ln<_e;ln++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(lt+ln,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ut}let Lt={};Lt[i.TEXTURE_2D]=Qe(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=Qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=Qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=Qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ve(i.DEPTH_TEST),a.setFunc(Da),He(!1),it(Kd),Ve(i.CULL_FACE),z(Js);function Ve(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function Tt(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function Dt(K,lt){return v[K]!==lt?(i.bindFramebuffer(K,lt),v[K]=lt,K===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=lt),K===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function $t(K,lt){let _e=d,Pe=!1;if(K){_e=p.get(lt),_e===void 0&&(_e=[],p.set(lt,_e));let ct=K.textures;if(_e.length!==ct.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,ln=ct.length;ut<ln;ut++)_e[ut]=i.COLOR_ATTACHMENT0+ut;_e.length=ct.length,Pe=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(_e)}function nn(K){return S!==K?(i.useProgram(K),S=K,!0):!1}let Ue={[oa]:i.FUNC_ADD,[P0]:i.FUNC_SUBTRACT,[I0]:i.FUNC_REVERSE_SUBTRACT};Ue[L0]=i.MIN,Ue[D0]=i.MAX;let Ge={[U0]:i.ZERO,[eh]:i.ONE,[F0]:i.SRC_COLOR,[yu]:i.SRC_ALPHA,[H0]:i.SRC_ALPHA_SATURATE,[O0]:i.DST_COLOR,[B0]:i.DST_ALPHA,[N0]:i.ONE_MINUS_SRC_COLOR,[Lo]:i.ONE_MINUS_SRC_ALPHA,[k0]:i.ONE_MINUS_DST_COLOR,[z0]:i.ONE_MINUS_DST_ALPHA,[V0]:i.CONSTANT_COLOR,[G0]:i.ONE_MINUS_CONSTANT_COLOR,[W0]:i.CONSTANT_ALPHA,[q0]:i.ONE_MINUS_CONSTANT_ALPHA};function z(K,lt,_e,Pe,ct,ut,ln,Xn,bi,Dn){if(K===Js){C===!0&&(Tt(i.BLEND),C=!1);return}if(C===!1&&(Ve(i.BLEND),C=!0),K!==ju){if(K!==M||Dn!==B){if((x!==oa||D!==oa)&&(i.blendEquation(i.FUNC_ADD),x=oa,D=oa),Dn)switch(K){case La:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case da:i.blendFunc(i.ONE,i.ONE);break;case Jd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case La:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case da:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}W=null,N=null,Q=null,X=null,J.set(0,0,0),ae=0,M=K,B=Dn}return}ct=ct||lt,ut=ut||_e,ln=ln||Pe,(lt!==x||ct!==D)&&(i.blendEquationSeparate(Ue[lt],Ue[ct]),x=lt,D=ct),(_e!==W||Pe!==N||ut!==Q||ln!==X)&&(i.blendFuncSeparate(Ge[_e],Ge[Pe],Ge[ut],Ge[ln]),W=_e,N=Pe,Q=ut,X=ln),(Xn.equals(J)===!1||bi!==ae)&&(i.blendColor(Xn.r,Xn.g,Xn.b,bi),J.copy(Xn),ae=bi),M=K,B=!1}function Ut(K,lt){K.side===Ui?Tt(i.CULL_FACE):Ve(i.CULL_FACE);let _e=K.side===Wi;lt&&(_e=!_e),He(_e),K.blending===La&&K.transparent===!1?z(Js):z(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),a.setFunc(K.depthFunc),a.setTest(K.depthTest),a.setMask(K.depthWrite),r.setMask(K.colorWrite);let Pe=K.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(K.stencilWriteMask),o.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),o.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Jt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?Ve(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(K){P!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),P=K)}function it(K){K!==A0?(Ve(i.CULL_FACE),K!==L&&(K===Kd?i.cullFace(i.BACK):K===R0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),L=K}function Je(K){K!==Ae&&(se&&i.lineWidth(K),Ae=K)}function Jt(K,lt,_e){K?(Ve(i.POLYGON_OFFSET_FILL),(me!==lt||ve!==_e)&&(i.polygonOffset(lt,_e),me=lt,ve=_e)):Tt(i.POLYGON_OFFSET_FILL)}function mt(K){K?Ve(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function U(K){K===void 0&&(K=i.TEXTURE0+Ie-1),et!==K&&(i.activeTexture(K),et=K)}function T(K,lt,_e){_e===void 0&&(et===null?_e=i.TEXTURE0+Ie-1:_e=et);let Pe=tt[_e];Pe===void 0&&(Pe={type:void 0,texture:void 0},tt[_e]=Pe),(Pe.type!==K||Pe.texture!==lt)&&(et!==_e&&(i.activeTexture(_e),et=_e),i.bindTexture(K,lt||Lt[K]),Pe.type=K,Pe.texture=lt)}function oe(){let K=tt[et];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function we(){try{i.compressedTexImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Oe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Te(){try{i.texSubImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function je(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Mn(){try{i.texStorage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ke(){try{i.texStorage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ot(){try{i.texImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function nt(){try{i.texImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Xt(K){Ln.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),Ln.copy(K))}function xt(K){Re.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),Re.copy(K))}function An(K,lt){let _e=u.get(lt);_e===void 0&&(_e=new WeakMap,u.set(lt,_e));let Pe=_e.get(K);Pe===void 0&&(Pe=i.getUniformBlockIndex(lt,K.name),_e.set(K,Pe))}function pn(K,lt){let Pe=u.get(lt).get(K);l.get(lt)!==Pe&&(i.uniformBlockBinding(lt,Pe,K.__bindingPointIndex),l.set(lt,Pe))}function Vn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,tt={},v={},p=new WeakMap,d=[],S=null,C=!1,M=null,x=null,W=null,N=null,D=null,Q=null,X=null,J=new hn(0,0,0),ae=0,B=!1,P=null,L=null,Ae=null,me=null,ve=null,Ln.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ve,disable:Tt,bindFramebuffer:Dt,drawBuffers:$t,useProgram:nn,setBlending:z,setMaterial:Ut,setFlipSided:He,setCullFace:it,setLineWidth:Je,setPolygonOffset:Jt,setScissorTest:mt,activeTexture:U,bindTexture:T,unbindTexture:oe,compressedTexImage2D:we,compressedTexImage3D:Oe,texImage2D:ot,texImage3D:nt,updateUBOMapping:An,uniformBlockBinding:pn,texStorage2D:Mn,texStorage3D:ke,texSubImage2D:Te,texSubImage3D:Pt,compressedTexSubImage2D:je,compressedTexSubImage3D:Mt,scissor:Xt,viewport:xt,reset:Vn}}function F2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ye,h=new WeakMap,v,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(U,T){return d?new OffscreenCanvas(U,T):Do("canvas")}function C(U,T,oe){let we=1,Oe=mt(U);if((Oe.width>oe||Oe.height>oe)&&(we=oe/Math.max(Oe.width,Oe.height)),we<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Te=Math.floor(we*Oe.width),Pt=Math.floor(we*Oe.height);v===void 0&&(v=S(Te,Pt));let je=T?S(Te,Pt):v;return je.width=Te,je.height=Pt,je.getContext("2d").drawImage(U,0,0,Te,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Oe.width+"x"+Oe.height+") to ("+Te+"x"+Pt+")."),je}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Oe.width+"x"+Oe.height+")."),U;return U}function M(U){return U.generateMipmaps}function x(U){i.generateMipmap(U)}function W(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(U,T,oe,we,Oe=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Te=T;if(T===i.RED&&(oe===i.FLOAT&&(Te=i.R32F),oe===i.HALF_FLOAT&&(Te=i.R16F),oe===i.UNSIGNED_BYTE&&(Te=i.R8)),T===i.RED_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Te=i.R8UI),oe===i.UNSIGNED_SHORT&&(Te=i.R16UI),oe===i.UNSIGNED_INT&&(Te=i.R32UI),oe===i.BYTE&&(Te=i.R8I),oe===i.SHORT&&(Te=i.R16I),oe===i.INT&&(Te=i.R32I)),T===i.RG&&(oe===i.FLOAT&&(Te=i.RG32F),oe===i.HALF_FLOAT&&(Te=i.RG16F),oe===i.UNSIGNED_BYTE&&(Te=i.RG8)),T===i.RG_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Te=i.RG8UI),oe===i.UNSIGNED_SHORT&&(Te=i.RG16UI),oe===i.UNSIGNED_INT&&(Te=i.RG32UI),oe===i.BYTE&&(Te=i.RG8I),oe===i.SHORT&&(Te=i.RG16I),oe===i.INT&&(Te=i.RG32I)),T===i.RGB_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Te=i.RGB8UI),oe===i.UNSIGNED_SHORT&&(Te=i.RGB16UI),oe===i.UNSIGNED_INT&&(Te=i.RGB32UI),oe===i.BYTE&&(Te=i.RGB8I),oe===i.SHORT&&(Te=i.RGB16I),oe===i.INT&&(Te=i.RGB32I)),T===i.RGBA_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Te=i.RGBA8UI),oe===i.UNSIGNED_SHORT&&(Te=i.RGBA16UI),oe===i.UNSIGNED_INT&&(Te=i.RGBA32UI),oe===i.BYTE&&(Te=i.RGBA8I),oe===i.SHORT&&(Te=i.RGBA16I),oe===i.INT&&(Te=i.RGBA32I)),T===i.RGB&&oe===i.UNSIGNED_INT_5_9_9_9_REV&&(Te=i.RGB9_E5),T===i.RGBA){let Pt=Oe?Il:Cn.getTransfer(we);oe===i.FLOAT&&(Te=i.RGBA32F),oe===i.HALF_FLOAT&&(Te=i.RGBA16F),oe===i.UNSIGNED_BYTE&&(Te=Pt===On?i.SRGB8_ALPHA8:i.RGBA8),oe===i.UNSIGNED_SHORT_4_4_4_4&&(Te=i.RGBA4),oe===i.UNSIGNED_SHORT_5_5_5_1&&(Te=i.RGB5_A1)}return(Te===i.R16F||Te===i.R32F||Te===i.RG16F||Te===i.RG32F||Te===i.RGBA16F||Te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Te}function D(U,T){let oe;return U?T===null||T===ma||T===Ga?oe=i.DEPTH24_STENCIL8:T===Hs?oe=i.DEPTH32F_STENCIL8:T===Go&&(oe=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ma||T===Ga?oe=i.DEPTH_COMPONENT24:T===Hs?oe=i.DEPTH_COMPONENT32F:T===Go&&(oe=i.DEPTH_COMPONENT16),oe}function Q(U,T){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==ss&&U.minFilter!==Ps?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function X(U){let T=U.target;T.removeEventListener("dispose",X),ae(T),T.isVideoTexture&&h.delete(T)}function J(U){let T=U.target;T.removeEventListener("dispose",J),P(T)}function ae(U){let T=n.get(U);if(T.__webglInit===void 0)return;let oe=U.source,we=p.get(oe);if(we){let Oe=we[T.__cacheKey];Oe.usedTimes--,Oe.usedTimes===0&&B(U),Object.keys(we).length===0&&p.delete(oe)}n.remove(U)}function B(U){let T=n.get(U);i.deleteTexture(T.__webglTexture);let oe=U.source,we=p.get(oe);delete we[T.__cacheKey],a.memory.textures--}function P(U){let T=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let we=0;we<6;we++){if(Array.isArray(T.__webglFramebuffer[we]))for(let Oe=0;Oe<T.__webglFramebuffer[we].length;Oe++)i.deleteFramebuffer(T.__webglFramebuffer[we][Oe]);else i.deleteFramebuffer(T.__webglFramebuffer[we]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[we])}else{if(Array.isArray(T.__webglFramebuffer))for(let we=0;we<T.__webglFramebuffer.length;we++)i.deleteFramebuffer(T.__webglFramebuffer[we]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let we=0;we<T.__webglColorRenderbuffer.length;we++)T.__webglColorRenderbuffer[we]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[we]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let oe=U.textures;for(let we=0,Oe=oe.length;we<Oe;we++){let Te=n.get(oe[we]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(oe[we])}n.remove(U)}let L=0;function Ae(){L=0}function me(){let U=L;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),L+=1,U}function ve(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function Ie(U,T){let oe=n.get(U);if(U.isVideoTexture&&Je(U),U.isRenderTargetTexture===!1&&U.version>0&&oe.__version!==U.version){let we=U.image;if(we===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Re(oe,U,T);return}}t.bindTexture(i.TEXTURE_2D,oe.__webglTexture,i.TEXTURE0+T)}function se(U,T){let oe=n.get(U);if(U.version>0&&oe.__version!==U.version){Re(oe,U,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,oe.__webglTexture,i.TEXTURE0+T)}function Xe(U,T){let oe=n.get(U);if(U.version>0&&oe.__version!==U.version){Re(oe,U,T);return}t.bindTexture(i.TEXTURE_3D,oe.__webglTexture,i.TEXTURE0+T)}function pe(U,T){let oe=n.get(U);if(U.version>0&&oe.__version!==U.version){Qe(oe,U,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture,i.TEXTURE0+T)}let et={[Mu]:i.REPEAT,[aa]:i.CLAMP_TO_EDGE,[bu]:i.MIRRORED_REPEAT},tt={[ss]:i.NEAREST,[K0]:i.NEAREST_MIPMAP_NEAREST,[ic]:i.NEAREST_MIPMAP_LINEAR,[Ps]:i.LINEAR,[mh]:i.LINEAR_MIPMAP_NEAREST,[pa]:i.LINEAR_MIPMAP_LINEAR},At={[eg]:i.NEVER,[ag]:i.ALWAYS,[tg]:i.LESS,[hp]:i.LEQUAL,[ng]:i.EQUAL,[rg]:i.GEQUAL,[ig]:i.GREATER,[sg]:i.NOTEQUAL};function un(U,T){if(T.type===Hs&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ps||T.magFilter===mh||T.magFilter===ic||T.magFilter===pa||T.minFilter===Ps||T.minFilter===mh||T.minFilter===ic||T.minFilter===pa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,et[T.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,et[T.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,et[T.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,tt[T.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,tt[T.minFilter]),T.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,At[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ss||T.minFilter!==ic&&T.minFilter!==pa||T.type===Hs&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ln(U,T){let oe=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",X));let we=T.source,Oe=p.get(we);Oe===void 0&&(Oe={},p.set(we,Oe));let Te=ve(T);if(Te!==U.__cacheKey){Oe[Te]===void 0&&(Oe[Te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,oe=!0),Oe[Te].usedTimes++;let Pt=Oe[U.__cacheKey];Pt!==void 0&&(Oe[U.__cacheKey].usedTimes--,Pt.usedTimes===0&&B(T)),U.__cacheKey=Te,U.__webglTexture=Oe[Te].texture}return oe}function Re(U,T,oe){let we=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(we=i.TEXTURE_3D);let Oe=Ln(U,T),Te=T.source;t.bindTexture(we,U.__webglTexture,i.TEXTURE0+oe);let Pt=n.get(Te);if(Te.version!==Pt.__version||Oe===!0){t.activeTexture(i.TEXTURE0+oe);let je=Cn.getPrimaries(Cn.workingColorSpace),Mt=T.colorSpace===Br?null:Cn.getPrimaries(T.colorSpace),Mn=T.colorSpace===Br||je===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mn);let ke=C(T.image,!1,s.maxTextureSize);ke=Jt(T,ke);let ot=r.convert(T.format,T.colorSpace),nt=r.convert(T.type),Xt=N(T.internalFormat,ot,nt,T.colorSpace,T.isVideoTexture);un(we,T);let xt,An=T.mipmaps,pn=T.isVideoTexture!==!0,Vn=Pt.__version===void 0||Oe===!0,K=Te.dataReady,lt=Q(T,ke);if(T.isDepthTexture)Xt=D(T.format===Ua,T.type),Vn&&(pn?t.texStorage2D(i.TEXTURE_2D,1,Xt,ke.width,ke.height):t.texImage2D(i.TEXTURE_2D,0,Xt,ke.width,ke.height,0,ot,nt,null));else if(T.isDataTexture)if(An.length>0){pn&&Vn&&t.texStorage2D(i.TEXTURE_2D,lt,Xt,An[0].width,An[0].height);for(let _e=0,Pe=An.length;_e<Pe;_e++)xt=An[_e],pn?K&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,xt.width,xt.height,ot,nt,xt.data):t.texImage2D(i.TEXTURE_2D,_e,Xt,xt.width,xt.height,0,ot,nt,xt.data);T.generateMipmaps=!1}else pn?(Vn&&t.texStorage2D(i.TEXTURE_2D,lt,Xt,ke.width,ke.height),K&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke.width,ke.height,ot,nt,ke.data)):t.texImage2D(i.TEXTURE_2D,0,Xt,ke.width,ke.height,0,ot,nt,ke.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pn&&Vn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Xt,An[0].width,An[0].height,ke.depth);for(let _e=0,Pe=An.length;_e<Pe;_e++)if(xt=An[_e],T.format!==xs)if(ot!==null)if(pn){if(K)if(T.layerUpdates.size>0){let ct=xp(xt.width,xt.height,T.format,T.type);for(let ut of T.layerUpdates){let ln=xt.data.subarray(ut*ct/xt.data.BYTES_PER_ELEMENT,(ut+1)*ct/xt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,ut,xt.width,xt.height,1,ot,ln)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,xt.width,xt.height,ke.depth,ot,xt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,Xt,xt.width,xt.height,ke.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pn?K&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,xt.width,xt.height,ke.depth,ot,nt,xt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,Xt,xt.width,xt.height,ke.depth,0,ot,nt,xt.data)}else{pn&&Vn&&t.texStorage2D(i.TEXTURE_2D,lt,Xt,An[0].width,An[0].height);for(let _e=0,Pe=An.length;_e<Pe;_e++)xt=An[_e],T.format!==xs?ot!==null?pn?K&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,xt.width,xt.height,ot,xt.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,Xt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pn?K&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,xt.width,xt.height,ot,nt,xt.data):t.texImage2D(i.TEXTURE_2D,_e,Xt,xt.width,xt.height,0,ot,nt,xt.data)}else if(T.isDataArrayTexture)if(pn){if(Vn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Xt,ke.width,ke.height,ke.depth),K)if(T.layerUpdates.size>0){let _e=xp(ke.width,ke.height,T.format,T.type);for(let Pe of T.layerUpdates){let ct=ke.data.subarray(Pe*_e/ke.data.BYTES_PER_ELEMENT,(Pe+1)*_e/ke.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,ke.width,ke.height,1,ot,nt,ct)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ke.width,ke.height,ke.depth,ot,nt,ke.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,ke.width,ke.height,ke.depth,0,ot,nt,ke.data);else if(T.isData3DTexture)pn?(Vn&&t.texStorage3D(i.TEXTURE_3D,lt,Xt,ke.width,ke.height,ke.depth),K&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ke.width,ke.height,ke.depth,ot,nt,ke.data)):t.texImage3D(i.TEXTURE_3D,0,Xt,ke.width,ke.height,ke.depth,0,ot,nt,ke.data);else if(T.isFramebufferTexture){if(Vn)if(pn)t.texStorage2D(i.TEXTURE_2D,lt,Xt,ke.width,ke.height);else{let _e=ke.width,Pe=ke.height;for(let ct=0;ct<lt;ct++)t.texImage2D(i.TEXTURE_2D,ct,Xt,_e,Pe,0,ot,nt,null),_e>>=1,Pe>>=1}}else if(An.length>0){if(pn&&Vn){let _e=mt(An[0]);t.texStorage2D(i.TEXTURE_2D,lt,Xt,_e.width,_e.height)}for(let _e=0,Pe=An.length;_e<Pe;_e++)xt=An[_e],pn?K&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ot,nt,xt):t.texImage2D(i.TEXTURE_2D,_e,Xt,ot,nt,xt);T.generateMipmaps=!1}else if(pn){if(Vn){let _e=mt(ke);t.texStorage2D(i.TEXTURE_2D,lt,Xt,_e.width,_e.height)}K&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,nt,ke)}else t.texImage2D(i.TEXTURE_2D,0,Xt,ot,nt,ke);M(T)&&x(we),Pt.__version=Te.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Qe(U,T,oe){if(T.image.length!==6)return;let we=Ln(U,T),Oe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+oe);let Te=n.get(Oe);if(Oe.version!==Te.__version||we===!0){t.activeTexture(i.TEXTURE0+oe);let Pt=Cn.getPrimaries(Cn.workingColorSpace),je=T.colorSpace===Br?null:Cn.getPrimaries(T.colorSpace),Mt=T.colorSpace===Br||Pt===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Mn=T.isCompressedTexture||T.image[0].isCompressedTexture,ke=T.image[0]&&T.image[0].isDataTexture,ot=[];for(let Pe=0;Pe<6;Pe++)!Mn&&!ke?ot[Pe]=C(T.image[Pe],!0,s.maxCubemapSize):ot[Pe]=ke?T.image[Pe].image:T.image[Pe],ot[Pe]=Jt(T,ot[Pe]);let nt=ot[0],Xt=r.convert(T.format,T.colorSpace),xt=r.convert(T.type),An=N(T.internalFormat,Xt,xt,T.colorSpace),pn=T.isVideoTexture!==!0,Vn=Te.__version===void 0||we===!0,K=Oe.dataReady,lt=Q(T,nt);un(i.TEXTURE_CUBE_MAP,T);let _e;if(Mn){pn&&Vn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,An,nt.width,nt.height);for(let Pe=0;Pe<6;Pe++){_e=ot[Pe].mipmaps;for(let ct=0;ct<_e.length;ct++){let ut=_e[ct];T.format!==xs?Xt!==null?pn?K&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct,0,0,ut.width,ut.height,Xt,ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct,An,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pn?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct,0,0,ut.width,ut.height,Xt,xt,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct,An,ut.width,ut.height,0,Xt,xt,ut.data)}}}else{if(_e=T.mipmaps,pn&&Vn){_e.length>0&&lt++;let Pe=mt(ot[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,An,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(ke){pn?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ot[Pe].width,ot[Pe].height,Xt,xt,ot[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,An,ot[Pe].width,ot[Pe].height,0,Xt,xt,ot[Pe].data);for(let ct=0;ct<_e.length;ct++){let ln=_e[ct].image[Pe].image;pn?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct+1,0,0,ln.width,ln.height,Xt,xt,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct+1,An,ln.width,ln.height,0,Xt,xt,ln.data)}}else{pn?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Xt,xt,ot[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,An,Xt,xt,ot[Pe]);for(let ct=0;ct<_e.length;ct++){let ut=_e[ct];pn?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct+1,0,0,Xt,xt,ut.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct+1,An,Xt,xt,ut.image[Pe])}}}M(T)&&x(i.TEXTURE_CUBE_MAP),Te.__version=Oe.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Lt(U,T,oe,we,Oe,Te){let Pt=r.convert(oe.format,oe.colorSpace),je=r.convert(oe.type),Mt=N(oe.internalFormat,Pt,je,oe.colorSpace),Mn=n.get(T),ke=n.get(oe);if(ke.__renderTarget=T,!Mn.__hasExternalTextures){let ot=Math.max(1,T.width>>Te),nt=Math.max(1,T.height>>Te);Oe===i.TEXTURE_3D||Oe===i.TEXTURE_2D_ARRAY?t.texImage3D(Oe,Te,Mt,ot,nt,T.depth,0,Pt,je,null):t.texImage2D(Oe,Te,Mt,ot,nt,0,Pt,je,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),it(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,Oe,ke.__webglTexture,0,He(T)):(Oe===i.TEXTURE_2D||Oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,Oe,ke.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(U,T,oe){if(i.bindRenderbuffer(i.RENDERBUFFER,U),T.depthBuffer){let we=T.depthTexture,Oe=we&&we.isDepthTexture?we.type:null,Te=D(T.stencilBuffer,Oe),Pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,je=He(T);it(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,Te,T.width,T.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Te,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Te,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,U)}else{let we=T.textures;for(let Oe=0;Oe<we.length;Oe++){let Te=we[Oe],Pt=r.convert(Te.format,Te.colorSpace),je=r.convert(Te.type),Mt=N(Te.internalFormat,Pt,je,Te.colorSpace),Mn=He(T);oe&&it(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mn,Mt,T.width,T.height):it(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mn,Mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let we=n.get(T.depthTexture);we.__renderTarget=T,(!we.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Ie(T.depthTexture,0);let Oe=we.__webglTexture,Te=He(T);if(T.depthTexture.format===Ia)it(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Oe,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Oe,0);else if(T.depthTexture.format===Ua)it(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Oe,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Oe,0);else throw new Error("Unknown depthTexture format")}function Dt(U){let T=n.get(U),oe=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let we=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),we){let Oe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,we.removeEventListener("dispose",Oe)};we.addEventListener("dispose",Oe),T.__depthDisposeCallback=Oe}T.__boundDepthTexture=we}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(oe)throw new Error("target.depthTexture not supported in Cube render targets");Tt(T.__webglFramebuffer,U)}else if(oe){T.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[we]),T.__webglDepthbuffer[we]===void 0)T.__webglDepthbuffer[we]=i.createRenderbuffer(),Ve(T.__webglDepthbuffer[we],U,!1);else{let Oe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,Te)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ve(T.__webglDepthbuffer,U,!1);else{let we=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,Oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(U,T,oe){let we=n.get(U);T!==void 0&&Lt(we.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),oe!==void 0&&Dt(U)}function nn(U){let T=U.texture,oe=n.get(U),we=n.get(T);U.addEventListener("dispose",J);let Oe=U.textures,Te=U.isWebGLCubeRenderTarget===!0,Pt=Oe.length>1;if(Pt||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=T.version,a.memory.textures++),Te){oe.__webglFramebuffer=[];for(let je=0;je<6;je++)if(T.mipmaps&&T.mipmaps.length>0){oe.__webglFramebuffer[je]=[];for(let Mt=0;Mt<T.mipmaps.length;Mt++)oe.__webglFramebuffer[je][Mt]=i.createFramebuffer()}else oe.__webglFramebuffer[je]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){oe.__webglFramebuffer=[];for(let je=0;je<T.mipmaps.length;je++)oe.__webglFramebuffer[je]=i.createFramebuffer()}else oe.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let je=0,Mt=Oe.length;je<Mt;je++){let Mn=n.get(Oe[je]);Mn.__webglTexture===void 0&&(Mn.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&it(U)===!1){oe.__webglMultisampledFramebuffer=i.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let je=0;je<Oe.length;je++){let Mt=Oe[je];oe.__webglColorRenderbuffer[je]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,oe.__webglColorRenderbuffer[je]);let Mn=r.convert(Mt.format,Mt.colorSpace),ke=r.convert(Mt.type),ot=N(Mt.internalFormat,Mn,ke,Mt.colorSpace,U.isXRRenderTarget===!0),nt=He(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,ot,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+je,i.RENDERBUFFER,oe.__webglColorRenderbuffer[je])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(oe.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(oe.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),un(i.TEXTURE_CUBE_MAP,T);for(let je=0;je<6;je++)if(T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)Lt(oe.__webglFramebuffer[je][Mt],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Mt);else Lt(oe.__webglFramebuffer[je],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0);M(T)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pt){for(let je=0,Mt=Oe.length;je<Mt;je++){let Mn=Oe[je],ke=n.get(Mn);t.bindTexture(i.TEXTURE_2D,ke.__webglTexture),un(i.TEXTURE_2D,Mn),Lt(oe.__webglFramebuffer,U,Mn,i.COLOR_ATTACHMENT0+je,i.TEXTURE_2D,0),M(Mn)&&x(i.TEXTURE_2D)}t.unbindTexture()}else{let je=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(je=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(je,we.__webglTexture),un(je,T),T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)Lt(oe.__webglFramebuffer[Mt],U,T,i.COLOR_ATTACHMENT0,je,Mt);else Lt(oe.__webglFramebuffer,U,T,i.COLOR_ATTACHMENT0,je,0);M(T)&&x(je),t.unbindTexture()}U.depthBuffer&&Dt(U)}function Ue(U){let T=U.textures;for(let oe=0,we=T.length;oe<we;oe++){let Oe=T[oe];if(M(Oe)){let Te=W(U),Pt=n.get(Oe).__webglTexture;t.bindTexture(Te,Pt),x(Te),t.unbindTexture()}}}let Ge=[],z=[];function Ut(U){if(U.samples>0){if(it(U)===!1){let T=U.textures,oe=U.width,we=U.height,Oe=i.COLOR_BUFFER_BIT,Te=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(U),je=T.length>1;if(je)for(let Mt=0;Mt<T.length;Mt++)t.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Oe|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Oe|=i.STENCIL_BUFFER_BIT)),je){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Mt]);let Mn=n.get(T[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mn,0)}i.blitFramebuffer(0,0,oe,we,0,0,oe,we,Oe,i.NEAREST),l===!0&&(Ge.length=0,z.length=0,Ge.push(i.COLOR_ATTACHMENT0+Mt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ge.push(Te),z.push(Te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),je)for(let Mt=0;Mt<T.length;Mt++){t.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Mt]);let Mn=n.get(T[Mt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Mn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let T=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function He(U){return Math.min(s.maxSamples,U.samples)}function it(U){let T=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Je(U){let T=a.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function Jt(U,T){let oe=U.colorSpace,we=U.format,Oe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||oe!==Fa&&oe!==Br&&(Cn.getTransfer(oe)===On?(we!==xs||Oe!==fr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",oe)),T}function mt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(u.width=U.naturalWidth||U.width,u.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(u.width=U.displayWidth,u.height=U.displayHeight):(u.width=U.width,u.height=U.height),u}this.allocateTextureUnit=me,this.resetTextureUnits=Ae,this.setTexture2D=Ie,this.setTexture2DArray=se,this.setTexture3D=Xe,this.setTextureCube=pe,this.rebindTextures=$t,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=it}function N2(i,e){function t(n,s=Br){let r,a=Cn.getTransfer(s);if(n===fr)return i.UNSIGNED_BYTE;if(n===vh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ip)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tp)return i.BYTE;if(n===np)return i.SHORT;if(n===Go)return i.UNSIGNED_SHORT;if(n===gh)return i.INT;if(n===ma)return i.UNSIGNED_INT;if(n===Hs)return i.FLOAT;if(n===rs)return i.HALF_FLOAT;if(n===sp)return i.ALPHA;if(n===rp)return i.RGB;if(n===xs)return i.RGBA;if(n===ap)return i.LUMINANCE;if(n===op)return i.LUMINANCE_ALPHA;if(n===Ia)return i.DEPTH_COMPONENT;if(n===Ua)return i.DEPTH_STENCIL;if(n===lp)return i.RED;if(n===_h)return i.RED_INTEGER;if(n===cp)return i.RG;if(n===yh)return i.RG_INTEGER;if(n===Mh)return i.RGBA_INTEGER;if(n===sc||n===rc||n===ac||n===oc)if(a===On)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ac)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bh||n===Sh||n===wh||n===Eh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Th||n===Ah||n===Rh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Th||n===Ah)return a===On?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rh)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Uh||n===Fh||n===Nh||n===Bh||n===zh||n===Oh||n===kh||n===Hh||n===Vh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ch)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ph)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ih)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lh)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dh)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uh)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fh)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nh)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bh)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zh)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oh)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kh)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hh)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vh)return a===On?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===Gh||n===Wh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return a===On?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===up||n===qh||n===Xh||n===Zh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ga?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var B2={type:"move"},uc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ur,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ur,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ur,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let C of e.hand.values()){let M=t.getJointPose(C,n),x=this._getHandJoint(u,C);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}let h=u.joints["index-finger-tip"],v=u.joints["thumb-tip"],p=h.position.distanceTo(v.position),d=.02,S=.005;u.inputState.pinching&&p>d+S?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=d-S&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ur;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},z2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O2=`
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

}`,Ip=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Gi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:z2,fragmentShader:O2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nn(new vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lp=class extends Dr{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,v=null,p=null,d=null,S=null,C=new Ip,M=t.getContextAttributes(),x=null,W=null,N=[],D=[],Q=new Ye,X=null,J=new is;J.viewport=new Hn;let ae=new is;ae.viewport=new Hn;let B=[J,ae],P=new Qu,L=null,Ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Re){let Qe=N[Re];return Qe===void 0&&(Qe=new uc,N[Re]=Qe),Qe.getTargetRaySpace()},this.getControllerGrip=function(Re){let Qe=N[Re];return Qe===void 0&&(Qe=new uc,N[Re]=Qe),Qe.getGripSpace()},this.getHand=function(Re){let Qe=N[Re];return Qe===void 0&&(Qe=new uc,N[Re]=Qe),Qe.getHandSpace()};function me(Re){let Qe=D.indexOf(Re.inputSource);if(Qe===-1)return;let Lt=N[Qe];Lt!==void 0&&(Lt.update(Re.inputSource,Re.frame,u||a),Lt.dispatchEvent({type:Re.type,data:Re.inputSource}))}function ve(){s.removeEventListener("select",me),s.removeEventListener("selectstart",me),s.removeEventListener("selectend",me),s.removeEventListener("squeeze",me),s.removeEventListener("squeezestart",me),s.removeEventListener("squeezeend",me),s.removeEventListener("end",ve),s.removeEventListener("inputsourceschange",Ie);for(let Re=0;Re<N.length;Re++){let Qe=D[Re];Qe!==null&&(D[Re]=null,N[Re].disconnect(Qe))}L=null,Ae=null,C.reset(),e.setRenderTarget(x),d=null,p=null,v=null,s=null,W=null,Ln.stop(),n.isPresenting=!1,e.setPixelRatio(X),e.setSize(Q.width,Q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Re){r=Re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Re){o=Re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Re){u=Re},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return v},this.getFrame=function(){return S},this.getSession=function(){return s},this.setSession=async function(Re){if(s=Re,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",me),s.addEventListener("selectstart",me),s.addEventListener("selectend",me),s.addEventListener("squeeze",me),s.addEventListener("squeezestart",me),s.addEventListener("squeezeend",me),s.addEventListener("end",ve),s.addEventListener("inputsourceschange",Ie),M.xrCompatible!==!0&&await t.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(Q),s.renderState.layers===void 0){let Qe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Qe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),W=new Ei(d.framebufferWidth,d.framebufferHeight,{format:xs,type:fr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let Qe=null,Lt=null,Ve=null;M.depth&&(Ve=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Qe=M.stencil?Ua:Ia,Lt=M.stencil?Ga:ma);let Tt={colorFormat:t.RGBA8,depthFormat:Ve,scaleFactor:r};v=new XRWebGLBinding(s,t),p=v.createProjectionLayer(Tt),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),W=new Ei(p.textureWidth,p.textureHeight,{format:xs,type:fr,depthTexture:new Hl(p.textureWidth,p.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Qe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}W.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),Ln.setContext(s),Ln.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function Ie(Re){for(let Qe=0;Qe<Re.removed.length;Qe++){let Lt=Re.removed[Qe],Ve=D.indexOf(Lt);Ve>=0&&(D[Ve]=null,N[Ve].disconnect(Lt))}for(let Qe=0;Qe<Re.added.length;Qe++){let Lt=Re.added[Qe],Ve=D.indexOf(Lt);if(Ve===-1){for(let Dt=0;Dt<N.length;Dt++)if(Dt>=D.length){D.push(Lt),Ve=Dt;break}else if(D[Dt]===null){D[Dt]=Lt,Ve=Dt;break}if(Ve===-1)break}let Tt=N[Ve];Tt&&Tt.connect(Lt)}}let se=new ee,Xe=new ee;function pe(Re,Qe,Lt){se.setFromMatrixPosition(Qe.matrixWorld),Xe.setFromMatrixPosition(Lt.matrixWorld);let Ve=se.distanceTo(Xe),Tt=Qe.projectionMatrix.elements,Dt=Lt.projectionMatrix.elements,$t=Tt[14]/(Tt[10]-1),nn=Tt[14]/(Tt[10]+1),Ue=(Tt[9]+1)/Tt[5],Ge=(Tt[9]-1)/Tt[5],z=(Tt[8]-1)/Tt[0],Ut=(Dt[8]+1)/Dt[0],He=$t*z,it=$t*Ut,Je=Ve/(-z+Ut),Jt=Je*-z;if(Qe.matrixWorld.decompose(Re.position,Re.quaternion,Re.scale),Re.translateX(Jt),Re.translateZ(Je),Re.matrixWorld.compose(Re.position,Re.quaternion,Re.scale),Re.matrixWorldInverse.copy(Re.matrixWorld).invert(),Tt[10]===-1)Re.projectionMatrix.copy(Qe.projectionMatrix),Re.projectionMatrixInverse.copy(Qe.projectionMatrixInverse);else{let mt=$t+Je,U=nn+Je,T=He-Jt,oe=it+(Ve-Jt),we=Ue*nn/U*mt,Oe=Ge*nn/U*mt;Re.projectionMatrix.makePerspective(T,oe,we,Oe,mt,U),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert()}}function et(Re,Qe){Qe===null?Re.matrixWorld.copy(Re.matrix):Re.matrixWorld.multiplyMatrices(Qe.matrixWorld,Re.matrix),Re.matrixWorldInverse.copy(Re.matrixWorld).invert()}this.updateCamera=function(Re){if(s===null)return;let Qe=Re.near,Lt=Re.far;C.texture!==null&&(C.depthNear>0&&(Qe=C.depthNear),C.depthFar>0&&(Lt=C.depthFar)),P.near=ae.near=J.near=Qe,P.far=ae.far=J.far=Lt,(L!==P.near||Ae!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,Ae=P.far),J.layers.mask=Re.layers.mask|2,ae.layers.mask=Re.layers.mask|4,P.layers.mask=J.layers.mask|ae.layers.mask;let Ve=Re.parent,Tt=P.cameras;et(P,Ve);for(let Dt=0;Dt<Tt.length;Dt++)et(Tt[Dt],Ve);Tt.length===2?pe(P,J,ae):P.projectionMatrix.copy(J.projectionMatrix),tt(Re,P,Ve)};function tt(Re,Qe,Lt){Lt===null?Re.matrix.copy(Qe.matrixWorld):(Re.matrix.copy(Lt.matrixWorld),Re.matrix.invert(),Re.matrix.multiply(Qe.matrixWorld)),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.updateMatrixWorld(!0),Re.projectionMatrix.copy(Qe.projectionMatrix),Re.projectionMatrixInverse.copy(Qe.projectionMatrixInverse),Re.isPerspectiveCamera&&(Re.fov=wu*2*Math.atan(1/Re.projectionMatrix.elements[5]),Re.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(Re){l=Re,p!==null&&(p.fixedFoveation=Re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Re)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(P)};let At=null;function un(Re,Qe){if(h=Qe.getViewerPose(u||a),S=Qe,h!==null){let Lt=h.views;d!==null&&(e.setRenderTargetFramebuffer(W,d.framebuffer),e.setRenderTarget(W));let Ve=!1;Lt.length!==P.cameras.length&&(P.cameras.length=0,Ve=!0);for(let Dt=0;Dt<Lt.length;Dt++){let $t=Lt[Dt],nn=null;if(d!==null)nn=d.getViewport($t);else{let Ge=v.getViewSubImage(p,$t);nn=Ge.viewport,Dt===0&&(e.setRenderTargetTextures(W,Ge.colorTexture,p.ignoreDepthValues?void 0:Ge.depthStencilTexture),e.setRenderTarget(W))}let Ue=B[Dt];Ue===void 0&&(Ue=new is,Ue.layers.enable(Dt),Ue.viewport=new Hn,B[Dt]=Ue),Ue.matrix.fromArray($t.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray($t.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(nn.x,nn.y,nn.width,nn.height),Dt===0&&(P.matrix.copy(Ue.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ve===!0&&P.cameras.push(Ue)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let Dt=v.getDepthInformation(Lt[0]);Dt&&Dt.isValid&&Dt.texture&&C.init(e,Dt,s.renderState)}}for(let Lt=0;Lt<N.length;Lt++){let Ve=D[Lt],Tt=N[Lt];Ve!==null&&Tt!==void 0&&Tt.update(Ve,Qe,u||a)}At&&At(Re,Qe),Qe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Qe}),S=null}let Ln=new Og;Ln.setAnimationLoop(un),this.setAnimationLoop=function(Re){At=Re},this.dispose=function(){}}},Za=new Os,k2=new li;function H2(i,e){function t(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function n(M,x){x.color.getRGB(M.fogColor.value,pp(i)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function s(M,x,W,N,D){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(M,x):x.isMeshToonMaterial?(r(M,x),v(M,x)):x.isMeshPhongMaterial?(r(M,x),h(M,x)):x.isMeshStandardMaterial?(r(M,x),p(M,x),x.isMeshPhysicalMaterial&&d(M,x,D)):x.isMeshMatcapMaterial?(r(M,x),S(M,x)):x.isMeshDepthMaterial?r(M,x):x.isMeshDistanceMaterial?(r(M,x),C(M,x)):x.isMeshNormalMaterial?r(M,x):x.isLineBasicMaterial?(a(M,x),x.isLineDashedMaterial&&o(M,x)):x.isPointsMaterial?l(M,x,W,N):x.isSpriteMaterial?u(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,t(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,t(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,t(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Wi&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,t(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Wi&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,t(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,t(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);let W=e.get(x),N=W.envMap,D=W.envMapRotation;N&&(M.envMap.value=N,Za.copy(D),Za.x*=-1,Za.y*=-1,Za.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Za.y*=-1,Za.z*=-1),M.envMapRotation.value.setFromMatrix4(k2.makeRotationFromEuler(Za)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,M.aoMapTransform))}function a(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,t(x.map,M.mapTransform))}function o(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function l(M,x,W,N){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*W,M.scale.value=N*.5,x.map&&(M.map.value=x.map,t(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,t(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function u(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,t(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,t(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function h(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function v(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function p(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function d(M,x,W){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Wi&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=W.texture,M.transmissionSamplerSize.value.set(W.width,W.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,M.specularIntensityMapTransform))}function S(M,x){x.matcap&&(M.matcap.value=x.matcap)}function C(M,x){let W=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(W.matrixWorld),M.nearDistance.value=W.shadow.camera.near,M.farDistance.value=W.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V2(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(W,N){let D=N.program;n.uniformBlockBinding(W,D)}function u(W,N){let D=s[W.id];D===void 0&&(S(W),D=h(W),s[W.id]=D,W.addEventListener("dispose",M));let Q=N.program;n.updateUBOMapping(W,Q);let X=e.render.frame;r[W.id]!==X&&(p(W),r[W.id]=X)}function h(W){let N=v();W.__bindingPointIndex=N;let D=i.createBuffer(),Q=W.__size,X=W.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,Q,X),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,N,D),D}function v(){for(let W=0;W<o;W++)if(a.indexOf(W)===-1)return a.push(W),W;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(W){let N=s[W.id],D=W.uniforms,Q=W.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let X=0,J=D.length;X<J;X++){let ae=Array.isArray(D[X])?D[X]:[D[X]];for(let B=0,P=ae.length;B<P;B++){let L=ae[B];if(d(L,X,B,Q)===!0){let Ae=L.__offset,me=Array.isArray(L.value)?L.value:[L.value],ve=0;for(let Ie=0;Ie<me.length;Ie++){let se=me[Ie],Xe=C(se);typeof se=="number"||typeof se=="boolean"?(L.__data[0]=se,i.bufferSubData(i.UNIFORM_BUFFER,Ae+ve,L.__data)):se.isMatrix3?(L.__data[0]=se.elements[0],L.__data[1]=se.elements[1],L.__data[2]=se.elements[2],L.__data[3]=0,L.__data[4]=se.elements[3],L.__data[5]=se.elements[4],L.__data[6]=se.elements[5],L.__data[7]=0,L.__data[8]=se.elements[6],L.__data[9]=se.elements[7],L.__data[10]=se.elements[8],L.__data[11]=0):(se.toArray(L.__data,ve),ve+=Xe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Ae,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(W,N,D,Q){let X=W.value,J=N+"_"+D;if(Q[J]===void 0)return typeof X=="number"||typeof X=="boolean"?Q[J]=X:Q[J]=X.clone(),!0;{let ae=Q[J];if(typeof X=="number"||typeof X=="boolean"){if(ae!==X)return Q[J]=X,!0}else if(ae.equals(X)===!1)return ae.copy(X),!0}return!1}function S(W){let N=W.uniforms,D=0,Q=16;for(let J=0,ae=N.length;J<ae;J++){let B=Array.isArray(N[J])?N[J]:[N[J]];for(let P=0,L=B.length;P<L;P++){let Ae=B[P],me=Array.isArray(Ae.value)?Ae.value:[Ae.value];for(let ve=0,Ie=me.length;ve<Ie;ve++){let se=me[ve],Xe=C(se),pe=D%Q,et=pe%Xe.boundary,tt=pe+et;D+=et,tt!==0&&Q-tt<Xe.storage&&(D+=Q-tt),Ae.__data=new Float32Array(Xe.storage/Float32Array.BYTES_PER_ELEMENT),Ae.__offset=D,D+=Xe.storage}}}let X=D%Q;return X>0&&(D+=Q-X),W.__size=D,W.__cache={},this}function C(W){let N={boundary:0,storage:0};return typeof W=="number"||typeof W=="boolean"?(N.boundary=4,N.storage=4):W.isVector2?(N.boundary=8,N.storage=8):W.isVector3||W.isColor?(N.boundary=16,N.storage=12):W.isVector4?(N.boundary=16,N.storage=16):W.isMatrix3?(N.boundary=48,N.storage=48):W.isMatrix4?(N.boundary=64,N.storage=64):W.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",W),N}function M(W){let N=W.target;N.removeEventListener("dispose",M);let D=a.indexOf(N.__bindingPointIndex);a.splice(D,1),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function x(){for(let W in s)i.deleteBuffer(s[W]);a=[],s={},r={}}return{bind:l,update:u,dispose:x}}var jh=class{constructor(e={}){let{canvas:t=og(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let S=new Uint32Array(4),C=new Int32Array(4),M=null,x=null,W=[],N=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Di,this.toneMapping=Nr,this.toneMappingExposure=1;let D=this,Q=!1,X=0,J=0,ae=null,B=-1,P=null,L=new Hn,Ae=new Hn,me=null,ve=new hn(0),Ie=0,se=t.width,Xe=t.height,pe=1,et=null,tt=null,At=new Hn(0,0,se,Xe),un=new Hn(0,0,se,Xe),Ln=!1,Re=new kl,Qe=!1,Lt=!1,Ve=new li,Tt=new li,Dt=new ee,$t=new Hn,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function Ge(){return ae===null?pe:1}let z=n;function Ut(R,te){return t.getContext(R,te)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",ut,!1),z===null){let te="webgl2";if(z=Ut(te,R),z===null)throw Ut(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let He,it,Je,Jt,mt,U,T,oe,we,Oe,Te,Pt,je,Mt,Mn,ke,ot,nt,Xt,xt,An,pn,Vn,K;function lt(){He=new rM(z),He.init(),pn=new N2(z,He),it=new jy(z,He,e,pn),Je=new U2(z,He),it.reverseDepthBuffer&&p&&Je.buffers.depth.setReversed(!0),Jt=new lM(z),mt=new M2,U=new F2(z,He,Je,mt,it,pn,Jt),T=new tM(D),oe=new sM(D),we=new mx(z),Vn=new Jy(z,we),Oe=new aM(z,we,Jt,Vn),Te=new uM(z,Oe,we,Jt),Xt=new cM(z,it,U),ke=new eM(mt),Pt=new y2(D,T,oe,He,it,Vn,ke),je=new H2(D,mt),Mt=new S2,Mn=new C2(He),nt=new $y(D,T,oe,Je,Te,d,l),ot=new L2(D,Te,it),K=new V2(z,Jt,it,Je),xt=new Qy(z,He,Jt),An=new oM(z,He,Jt),Jt.programs=Pt.programs,D.capabilities=it,D.extensions=He,D.properties=mt,D.renderLists=Mt,D.shadowMap=ot,D.state=Je,D.info=Jt}lt();let _e=new Lp(D,z);this.xr=_e,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=He.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=He.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(R){R!==void 0&&(pe=R,this.setSize(se,Xe,!1))},this.getSize=function(R){return R.set(se,Xe)},this.setSize=function(R,te,de=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}se=R,Xe=te,t.width=Math.floor(R*pe),t.height=Math.floor(te*pe),de===!0&&(t.style.width=R+"px",t.style.height=te+"px"),this.setViewport(0,0,R,te)},this.getDrawingBufferSize=function(R){return R.set(se*pe,Xe*pe).floor()},this.setDrawingBufferSize=function(R,te,de){se=R,Xe=te,pe=de,t.width=Math.floor(R*de),t.height=Math.floor(te*de),this.setViewport(0,0,R,te)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(At)},this.setViewport=function(R,te,de,fe){R.isVector4?At.set(R.x,R.y,R.z,R.w):At.set(R,te,de,fe),Je.viewport(L.copy(At).multiplyScalar(pe).round())},this.getScissor=function(R){return R.copy(un)},this.setScissor=function(R,te,de,fe){R.isVector4?un.set(R.x,R.y,R.z,R.w):un.set(R,te,de,fe),Je.scissor(Ae.copy(un).multiplyScalar(pe).round())},this.getScissorTest=function(){return Ln},this.setScissorTest=function(R){Je.setScissorTest(Ln=R)},this.setOpaqueSort=function(R){et=R},this.setTransparentSort=function(R){tt=R},this.getClearColor=function(R){return R.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(R=!0,te=!0,de=!0){let fe=0;if(R){let ie=!1;if(ae!==null){let Ze=ae.texture.format;ie=Ze===Mh||Ze===yh||Ze===_h}if(ie){let Ze=ae.texture.type,ft=Ze===fr||Ze===ma||Ze===Go||Ze===Ga||Ze===vh||Ze===xh,gt=nt.getClearColor(),Rt=nt.getClearAlpha(),Bt=gt.r,Vt=gt.g,It=gt.b;ft?(S[0]=Bt,S[1]=Vt,S[2]=It,S[3]=Rt,z.clearBufferuiv(z.COLOR,0,S)):(C[0]=Bt,C[1]=Vt,C[2]=It,C[3]=Rt,z.clearBufferiv(z.COLOR,0,C))}else fe|=z.COLOR_BUFFER_BIT}te&&(fe|=z.DEPTH_BUFFER_BIT),de&&(fe|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",ut,!1),nt.dispose(),Mt.dispose(),Mn.dispose(),mt.dispose(),T.dispose(),oe.dispose(),Te.dispose(),Vn.dispose(),K.dispose(),Pt.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Jo),_e.removeEventListener("sessionend",fc),ii.stop()};function Pe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Q=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),Q=!1;let R=Jt.autoReset,te=ot.enabled,de=ot.autoUpdate,fe=ot.needsUpdate,ie=ot.type;lt(),Jt.autoReset=R,ot.enabled=te,ot.autoUpdate=de,ot.needsUpdate=fe,ot.type=ie}function ut(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ln(R){let te=R.target;te.removeEventListener("dispose",ln),Xn(te)}function Xn(R){bi(R),mt.remove(R)}function bi(R){let te=mt.get(R).programs;te!==void 0&&(te.forEach(function(de){Pt.releaseProgram(de)}),R.isShaderMaterial&&Pt.releaseShaderCache(R))}this.renderBufferDirect=function(R,te,de,fe,ie,Ze){te===null&&(te=nn);let ft=ie.isMesh&&ie.matrixWorld.determinant()<0,gt=Gs(R,te,de,fe,ie);Je.setMaterial(fe,ft);let Rt=de.index,Bt=1;if(fe.wireframe===!0){if(Rt=Oe.getWireframeAttribute(de),Rt===void 0)return;Bt=2}let Vt=de.drawRange,It=de.attributes.position,yn=Vt.start*Bt,Un=(Vt.start+Vt.count)*Bt;Ze!==null&&(yn=Math.max(yn,Ze.start*Bt),Un=Math.min(Un,(Ze.start+Ze.count)*Bt)),Rt!==null?(yn=Math.max(yn,0),Un=Math.min(Un,Rt.count)):It!=null&&(yn=Math.max(yn,0),Un=Math.min(Un,It.count));let vi=Un-yn;if(vi<0||vi===1/0)return;Vn.setup(ie,fe,gt,de,Rt);let si,wn=xt;if(Rt!==null&&(si=we.get(Rt),wn=An,wn.setIndex(si)),ie.isMesh)fe.wireframe===!0?(Je.setLineWidth(fe.wireframeLinewidth*Ge()),wn.setMode(z.LINES)):wn.setMode(z.TRIANGLES);else if(ie.isLine){let Ot=fe.linewidth;Ot===void 0&&(Ot=1),Je.setLineWidth(Ot*Ge()),ie.isLineSegments?wn.setMode(z.LINES):ie.isLineLoop?wn.setMode(z.LINE_LOOP):wn.setMode(z.LINE_STRIP)}else ie.isPoints?wn.setMode(z.POINTS):ie.isSprite&&wn.setMode(z.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)wn.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))wn.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Ot=ie._multiDrawStarts,kn=ie._multiDrawCounts,En=ie._multiDrawCount,Ms=Rt?we.get(Rt).bytesPerElement:1,mr=mt.get(fe).currentProgram.getUniforms();for(let Bi=0;Bi<En;Bi++)mr.setValue(z,"_gl_DrawID",Bi),wn.render(Ot[Bi]/Ms,kn[Bi])}else if(ie.isInstancedMesh)wn.renderInstances(yn,vi,ie.count);else if(de.isInstancedBufferGeometry){let Ot=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,kn=Math.min(de.instanceCount,Ot);wn.renderInstances(yn,vi,kn)}else wn.render(yn,vi)};function Dn(R,te,de){R.transparent===!0&&R.side===Ui&&R.forceSinglePass===!1?(R.side=Wi,R.needsUpdate=!0,Gn(R,te,de),R.side=$s,R.needsUpdate=!0,Gn(R,te,de),R.side=Ui):Gn(R,te,de)}this.compile=function(R,te,de=null){de===null&&(de=R),x=Mn.get(de),x.init(te),N.push(x),de.traverseVisible(function(ie){ie.isLight&&ie.layers.test(te.layers)&&(x.pushLight(ie),ie.castShadow&&x.pushShadow(ie))}),R!==de&&R.traverseVisible(function(ie){ie.isLight&&ie.layers.test(te.layers)&&(x.pushLight(ie),ie.castShadow&&x.pushShadow(ie))}),x.setupLights();let fe=new Set;return R.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ze=ie.material;if(Ze)if(Array.isArray(Ze))for(let ft=0;ft<Ze.length;ft++){let gt=Ze[ft];Dn(gt,de,ie),fe.add(gt)}else Dn(Ze,de,ie),fe.add(Ze)}),N.pop(),x=null,fe},this.compileAsync=function(R,te,de=null){let fe=this.compile(R,te,de);return new Promise(ie=>{function Ze(){if(fe.forEach(function(ft){mt.get(ft).currentProgram.isReady()&&fe.delete(ft)}),fe.size===0){ie(R);return}setTimeout(Ze,10)}He.get("KHR_parallel_shader_compile")!==null?Ze():setTimeout(Ze,10)})};let os=null;function _s(R){os&&os(R)}function Jo(){ii.stop()}function fc(){ii.start()}let ii=new Og;ii.setAnimationLoop(_s),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(R){os=R,_e.setAnimationLoop(R),R===null?ii.stop():ii.start()},_e.addEventListener("sessionstart",Jo),_e.addEventListener("sessionend",fc),this.render=function(R,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(te),te=_e.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,te,ae),x=Mn.get(R,N.length),x.init(te),N.push(x),Tt.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),Re.setFromProjectionMatrix(Tt),Lt=this.localClippingEnabled,Qe=ke.init(this.clippingPlanes,Lt),M=Mt.get(R,W.length),M.init(),W.push(M),_e.enabled===!0&&_e.isPresenting===!0){let Ze=D.xr.getDepthSensingMesh();Ze!==null&&$a(Ze,te,-1/0,D.sortObjects)}$a(R,te,0,D.sortObjects),M.finish(),D.sortObjects===!0&&M.sort(et,tt),Ue=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Ue&&nt.addToRenderList(M,R),this.info.render.frame++,Qe===!0&&ke.beginShadows();let de=x.state.shadowsArray;ot.render(de,R,te),Qe===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=M.opaque,ie=M.transmissive;if(x.setupLights(),te.isArrayCamera){let Ze=te.cameras;if(ie.length>0)for(let ft=0,gt=Ze.length;ft<gt;ft++){let Rt=Ze[ft];pc(fe,ie,R,Rt)}Ue&&nt.render(R);for(let ft=0,gt=Ze.length;ft<gt;ft++){let Rt=Ze[ft];dc(M,R,Rt,Rt.viewport)}}else ie.length>0&&pc(fe,ie,R,te),Ue&&nt.render(R),dc(M,R,te);ae!==null&&(U.updateMultisampleRenderTarget(ae),U.updateRenderTargetMipmap(ae)),R.isScene===!0&&R.onAfterRender(D,R,te),Vn.resetDefaultState(),B=-1,P=null,N.pop(),N.length>0?(x=N[N.length-1],Qe===!0&&ke.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,W.pop(),W.length>0?M=W[W.length-1]:M=null};function $a(R,te,de,fe){if(R.visible===!1)return;if(R.layers.test(te.layers)){if(R.isGroup)de=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(te);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Re.intersectsSprite(R)){fe&&$t.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);let ft=Te.update(R),gt=R.material;gt.visible&&M.push(R,ft,gt,de,$t.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Re.intersectsObject(R))){let ft=Te.update(R),gt=R.material;if(fe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),$t.copy(R.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),$t.copy(ft.boundingSphere.center)),$t.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(gt)){let Rt=ft.groups;for(let Bt=0,Vt=Rt.length;Bt<Vt;Bt++){let It=Rt[Bt],yn=gt[It.materialIndex];yn&&yn.visible&&M.push(R,ft,yn,de,$t.z,It)}}else gt.visible&&M.push(R,ft,gt,de,$t.z,null)}}let Ze=R.children;for(let ft=0,gt=Ze.length;ft<gt;ft++)$a(Ze[ft],te,de,fe)}function dc(R,te,de,fe){let ie=R.opaque,Ze=R.transmissive,ft=R.transparent;x.setupLightsView(de),Qe===!0&&ke.setGlobalState(D.clippingPlanes,de),fe&&Je.viewport(L.copy(fe)),ie.length>0&&ys(ie,te,de),Ze.length>0&&ys(Ze,te,de),ft.length>0&&ys(ft,te,de),Je.buffers.depth.setTest(!0),Je.buffers.depth.setMask(!0),Je.buffers.color.setMask(!0),Je.setPolygonOffset(!1)}function pc(R,te,de,fe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[fe.id]===void 0&&(x.state.transmissionRenderTarget[fe.id]=new Ei(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?rs:fr,minFilter:pa,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Cn.workingColorSpace}));let Ze=x.state.transmissionRenderTarget[fe.id],ft=fe.viewport||L;Ze.setSize(ft.z,ft.w);let gt=D.getRenderTarget();D.setRenderTarget(Ze),D.getClearColor(ve),Ie=D.getClearAlpha(),Ie<1&&D.setClearColor(16777215,.5),D.clear(),Ue&&nt.render(de);let Rt=D.toneMapping;D.toneMapping=Nr;let Bt=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),x.setupLightsView(fe),Qe===!0&&ke.setGlobalState(D.clippingPlanes,fe),ys(R,de,fe),U.updateMultisampleRenderTarget(Ze),U.updateRenderTargetMipmap(Ze),He.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let It=0,yn=te.length;It<yn;It++){let Un=te[It],vi=Un.object,si=Un.geometry,wn=Un.material,Ot=Un.group;if(wn.side===Ui&&vi.layers.test(fe.layers)){let kn=wn.side;wn.side=Wi,wn.needsUpdate=!0,pr(vi,de,fe,si,wn,Ot),wn.side=kn,wn.needsUpdate=!0,Vt=!0}}Vt===!0&&(U.updateMultisampleRenderTarget(Ze),U.updateRenderTargetMipmap(Ze))}D.setRenderTarget(gt),D.setClearColor(ve,Ie),Bt!==void 0&&(fe.viewport=Bt),D.toneMapping=Rt}function ys(R,te,de){let fe=te.isScene===!0?te.overrideMaterial:null;for(let ie=0,Ze=R.length;ie<Ze;ie++){let ft=R[ie],gt=ft.object,Rt=ft.geometry,Bt=fe===null?ft.material:fe,Vt=ft.group;gt.layers.test(de.layers)&&pr(gt,te,de,Rt,Bt,Vt)}}function pr(R,te,de,fe,ie,Ze){R.onBeforeRender(D,te,de,fe,ie,Ze),R.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ie.onBeforeRender(D,te,de,fe,R,Ze),ie.transparent===!0&&ie.side===Ui&&ie.forceSinglePass===!1?(ie.side=Wi,ie.needsUpdate=!0,D.renderBufferDirect(de,te,fe,ie,R,Ze),ie.side=$s,ie.needsUpdate=!0,D.renderBufferDirect(de,te,fe,ie,R,Ze),ie.side=Ui):D.renderBufferDirect(de,te,fe,ie,R,Ze),R.onAfterRender(D,te,de,fe,ie,Ze)}function Gn(R,te,de){te.isScene!==!0&&(te=nn);let fe=mt.get(R),ie=x.state.lights,Ze=x.state.shadowsArray,ft=ie.state.version,gt=Pt.getParameters(R,ie.state,Ze,te,de),Rt=Pt.getProgramCacheKey(gt),Bt=fe.programs;fe.environment=R.isMeshStandardMaterial?te.environment:null,fe.fog=te.fog,fe.envMap=(R.isMeshStandardMaterial?oe:T).get(R.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&R.envMap===null?te.environmentRotation:R.envMapRotation,Bt===void 0&&(R.addEventListener("dispose",ln),Bt=new Map,fe.programs=Bt);let Vt=Bt.get(Rt);if(Vt!==void 0){if(fe.currentProgram===Vt&&fe.lightsStateVersion===ft)return _t(R,gt),Vt}else gt.uniforms=Pt.getUniforms(R),R.onBeforeCompile(gt,D),Vt=Pt.acquireProgram(gt,Rt),Bt.set(Rt,Vt),fe.uniforms=gt.uniforms;let It=fe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(It.clippingPlanes=ke.uniform),_t(R,gt),fe.needsLights=qi(R),fe.lightsStateVersion=ft,fe.needsLights&&(It.ambientLightColor.value=ie.state.ambient,It.lightProbe.value=ie.state.probe,It.directionalLights.value=ie.state.directional,It.directionalLightShadows.value=ie.state.directionalShadow,It.spotLights.value=ie.state.spot,It.spotLightShadows.value=ie.state.spotShadow,It.rectAreaLights.value=ie.state.rectArea,It.ltc_1.value=ie.state.rectAreaLTC1,It.ltc_2.value=ie.state.rectAreaLTC2,It.pointLights.value=ie.state.point,It.pointLightShadows.value=ie.state.pointShadow,It.hemisphereLights.value=ie.state.hemi,It.directionalShadowMap.value=ie.state.directionalShadowMap,It.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,It.spotShadowMap.value=ie.state.spotShadowMap,It.spotLightMatrix.value=ie.state.spotLightMatrix,It.spotLightMap.value=ie.state.spotLightMap,It.pointShadowMap.value=ie.state.pointShadowMap,It.pointShadowMatrix.value=ie.state.pointShadowMatrix),fe.currentProgram=Vt,fe.uniformsList=null,Vt}function en(R){if(R.uniformsList===null){let te=R.currentProgram.getUniforms();R.uniformsList=Zo.seqWithValue(te.seq,R.uniforms)}return R.uniformsList}function _t(R,te){let de=mt.get(R);de.outputColorSpace=te.outputColorSpace,de.batching=te.batching,de.batchingColor=te.batchingColor,de.instancing=te.instancing,de.instancingColor=te.instancingColor,de.instancingMorph=te.instancingMorph,de.skinning=te.skinning,de.morphTargets=te.morphTargets,de.morphNormals=te.morphNormals,de.morphColors=te.morphColors,de.morphTargetsCount=te.morphTargetsCount,de.numClippingPlanes=te.numClippingPlanes,de.numIntersection=te.numClipIntersection,de.vertexAlphas=te.vertexAlphas,de.vertexTangents=te.vertexTangents,de.toneMapping=te.toneMapping}function Gs(R,te,de,fe,ie){te.isScene!==!0&&(te=nn),U.resetTextureUnits();let Ze=te.fog,ft=fe.isMeshStandardMaterial?te.environment:null,gt=ae===null?D.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Fa,Rt=(fe.isMeshStandardMaterial?oe:T).get(fe.envMap||ft),Bt=fe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,Vt=!!de.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),It=!!de.morphAttributes.position,yn=!!de.morphAttributes.normal,Un=!!de.morphAttributes.color,vi=Nr;fe.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(vi=D.toneMapping);let si=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,wn=si!==void 0?si.length:0,Ot=mt.get(fe),kn=x.state.lights;if(Qe===!0&&(Lt===!0||R!==P)){let Ai=R===P&&fe.id===B;ke.setState(fe,R,Ai)}let En=!1;fe.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==kn.state.version||Ot.outputColorSpace!==gt||ie.isBatchedMesh&&Ot.batching===!1||!ie.isBatchedMesh&&Ot.batching===!0||ie.isBatchedMesh&&Ot.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Ot.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Ot.instancing===!1||!ie.isInstancedMesh&&Ot.instancing===!0||ie.isSkinnedMesh&&Ot.skinning===!1||!ie.isSkinnedMesh&&Ot.skinning===!0||ie.isInstancedMesh&&Ot.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ot.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ot.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ot.instancingMorph===!1&&ie.morphTexture!==null||Ot.envMap!==Rt||fe.fog===!0&&Ot.fog!==Ze||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ke.numPlanes||Ot.numIntersection!==ke.numIntersection)||Ot.vertexAlphas!==Bt||Ot.vertexTangents!==Vt||Ot.morphTargets!==It||Ot.morphNormals!==yn||Ot.morphColors!==Un||Ot.toneMapping!==vi||Ot.morphTargetsCount!==wn)&&(En=!0):(En=!0,Ot.__version=fe.version);let Ms=Ot.currentProgram;En===!0&&(Ms=Gn(fe,te,ie));let mr=!1,Bi=!1,ri=!1,We=Ms.getUniforms(),Qn=Ot.uniforms;if(Je.useProgram(Ms.program)&&(mr=!0,Bi=!0,ri=!0),fe.id!==B&&(B=fe.id,Bi=!0),mr||P!==R){Je.buffers.depth.getReversed()?(Ve.copy(R.projectionMatrix),cg(Ve),ug(Ve),We.setValue(z,"projectionMatrix",Ve)):We.setValue(z,"projectionMatrix",R.projectionMatrix),We.setValue(z,"viewMatrix",R.matrixWorldInverse);let Ri=We.map.cameraPosition;Ri!==void 0&&Ri.setValue(z,Dt.setFromMatrixPosition(R.matrixWorld)),it.logarithmicDepthBuffer&&We.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&We.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),P!==R&&(P=R,Bi=!0,ri=!0)}if(ie.isSkinnedMesh){We.setOptional(z,ie,"bindMatrix"),We.setOptional(z,ie,"bindMatrixInverse");let Ai=ie.skeleton;Ai&&(Ai.boneTexture===null&&Ai.computeBoneTexture(),We.setValue(z,"boneTexture",Ai.boneTexture,U))}ie.isBatchedMesh&&(We.setOptional(z,ie,"batchingTexture"),We.setValue(z,"batchingTexture",ie._matricesTexture,U),We.setOptional(z,ie,"batchingIdTexture"),We.setValue(z,"batchingIdTexture",ie._indirectTexture,U),We.setOptional(z,ie,"batchingColorTexture"),ie._colorsTexture!==null&&We.setValue(z,"batchingColorTexture",ie._colorsTexture,U));let ls=de.morphAttributes;if((ls.position!==void 0||ls.normal!==void 0||ls.color!==void 0)&&Xt.update(ie,de,Ms),(Bi||Ot.receiveShadow!==ie.receiveShadow)&&(Ot.receiveShadow=ie.receiveShadow,We.setValue(z,"receiveShadow",ie.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(Qn.envMap.value=Rt,Qn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&te.environment!==null&&(Qn.envMapIntensity.value=te.environmentIntensity),Bi&&(We.setValue(z,"toneMappingExposure",D.toneMappingExposure),Ot.needsLights&&gi(Qn,ri),Ze&&fe.fog===!0&&je.refreshFogUniforms(Qn,Ze),je.refreshMaterialUniforms(Qn,fe,pe,Xe,x.state.transmissionRenderTarget[R.id]),Zo.upload(z,en(Ot),Qn,U)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Zo.upload(z,en(Ot),Qn,U),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&We.setValue(z,"center",ie.center),We.setValue(z,"modelViewMatrix",ie.modelViewMatrix),We.setValue(z,"normalMatrix",ie.normalMatrix),We.setValue(z,"modelMatrix",ie.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let Ai=fe.uniformsGroups;for(let Ri=0,Qa=Ai.length;Ri<Qa;Ri++){let Ws=Ai[Ri];K.update(Ws,Ms),K.bind(Ws,Ms)}}return Ms}function gi(R,te){R.ambientLightColor.needsUpdate=te,R.lightProbe.needsUpdate=te,R.directionalLights.needsUpdate=te,R.directionalLightShadows.needsUpdate=te,R.pointLights.needsUpdate=te,R.pointLightShadows.needsUpdate=te,R.spotLights.needsUpdate=te,R.spotLightShadows.needsUpdate=te,R.rectAreaLights.needsUpdate=te,R.hemisphereLights.needsUpdate=te}function qi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(R,te,de){mt.get(R.texture).__webglTexture=te,mt.get(R.depthTexture).__webglTexture=de;let fe=mt.get(R);fe.__hasExternalTextures=!0,fe.__autoAllocateDepthBuffer=de===void 0,fe.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),fe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,te){let de=mt.get(R);de.__webglFramebuffer=te,de.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(R,te=0,de=0){ae=R,X=te,J=de;let fe=!0,ie=null,Ze=!1,ft=!1;if(R){let Rt=mt.get(R);if(Rt.__useDefaultFramebuffer!==void 0)Je.bindFramebuffer(z.FRAMEBUFFER,null),fe=!1;else if(Rt.__webglFramebuffer===void 0)U.setupRenderTarget(R);else if(Rt.__hasExternalTextures)U.rebindTextures(R,mt.get(R.texture).__webglTexture,mt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let It=R.depthTexture;if(Rt.__boundDepthTexture!==It){if(It!==null&&mt.has(It)&&(R.width!==It.image.width||R.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(R)}}let Bt=R.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(ft=!0);let Vt=mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Vt[te])?ie=Vt[te][de]:ie=Vt[te],Ze=!0):R.samples>0&&U.useMultisampledRTT(R)===!1?ie=mt.get(R).__webglMultisampledFramebuffer:Array.isArray(Vt)?ie=Vt[de]:ie=Vt,L.copy(R.viewport),Ae.copy(R.scissor),me=R.scissorTest}else L.copy(At).multiplyScalar(pe).floor(),Ae.copy(un).multiplyScalar(pe).floor(),me=Ln;if(Je.bindFramebuffer(z.FRAMEBUFFER,ie)&&fe&&Je.drawBuffers(R,ie),Je.viewport(L),Je.scissor(Ae),Je.setScissorTest(me),Ze){let Rt=mt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+te,Rt.__webglTexture,de)}else if(ft){let Rt=mt.get(R.texture),Bt=te||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Rt.__webglTexture,de||0,Bt)}B=-1},this.readRenderTargetPixels=function(R,te,de,fe,ie,Ze,ft){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt){Je.bindFramebuffer(z.FRAMEBUFFER,gt);try{let Rt=R.texture,Bt=Rt.format,Vt=Rt.type;if(!it.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=R.width-fe&&de>=0&&de<=R.height-ie&&z.readPixels(te,de,fe,ie,pn.convert(Bt),pn.convert(Vt),Ze)}finally{let Rt=ae!==null?mt.get(ae).__webglFramebuffer:null;Je.bindFramebuffer(z.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(R,te,de,fe,ie,Ze,ft){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt){let Rt=R.texture,Bt=Rt.format,Vt=Rt.type;if(!it.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(te>=0&&te<=R.width-fe&&de>=0&&de<=R.height-ie){Je.bindFramebuffer(z.FRAMEBUFFER,gt);let It=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,It),z.bufferData(z.PIXEL_PACK_BUFFER,Ze.byteLength,z.STREAM_READ),z.readPixels(te,de,fe,ie,pn.convert(Bt),pn.convert(Vt),0);let yn=ae!==null?mt.get(ae).__webglFramebuffer:null;Je.bindFramebuffer(z.FRAMEBUFFER,yn);let Un=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await lg(z,Un,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,It),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ze),z.deleteBuffer(It),z.deleteSync(Un),Ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,te=null,de=0){R.isTexture!==!0&&(Wa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),te=arguments[0]||null,R=arguments[1]);let fe=Math.pow(2,-de),ie=Math.floor(R.image.width*fe),Ze=Math.floor(R.image.height*fe),ft=te!==null?te.x:0,gt=te!==null?te.y:0;U.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,de,0,0,ft,gt,ie,Ze),Je.unbindTexture()};let va=z.createFramebuffer(),Ja=z.createFramebuffer();this.copyTextureToTexture=function(R,te,de=null,fe=null,ie=0,Ze=null){R.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture function signature has changed."),fe=arguments[0]||null,R=arguments[1],te=arguments[2],Ze=arguments[3]||0,de=null),Ze===null&&(ie!==0?(Wa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ze=ie,ie=0):Ze=0);let ft,gt,Rt,Bt,Vt,It,yn,Un,vi,si=R.isCompressedTexture?R.mipmaps[Ze]:R.image;if(de!==null)ft=de.max.x-de.min.x,gt=de.max.y-de.min.y,Rt=de.isBox3?de.max.z-de.min.z:1,Bt=de.min.x,Vt=de.min.y,It=de.isBox3?de.min.z:0;else{let ls=Math.pow(2,-ie);ft=Math.floor(si.width*ls),gt=Math.floor(si.height*ls),R.isDataArrayTexture?Rt=si.depth:R.isData3DTexture?Rt=Math.floor(si.depth*ls):Rt=1,Bt=0,Vt=0,It=0}fe!==null?(yn=fe.x,Un=fe.y,vi=fe.z):(yn=0,Un=0,vi=0);let wn=pn.convert(te.format),Ot=pn.convert(te.type),kn;te.isData3DTexture?(U.setTexture3D(te,0),kn=z.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(U.setTexture2DArray(te,0),kn=z.TEXTURE_2D_ARRAY):(U.setTexture2D(te,0),kn=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,te.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,te.unpackAlignment);let En=z.getParameter(z.UNPACK_ROW_LENGTH),Ms=z.getParameter(z.UNPACK_IMAGE_HEIGHT),mr=z.getParameter(z.UNPACK_SKIP_PIXELS),Bi=z.getParameter(z.UNPACK_SKIP_ROWS),ri=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,si.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,si.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Bt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Vt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,It);let We=R.isDataArrayTexture||R.isData3DTexture,Qn=te.isDataArrayTexture||te.isData3DTexture;if(R.isDepthTexture){let ls=mt.get(R),Ai=mt.get(te),Ri=mt.get(ls.__renderTarget),Qa=mt.get(Ai.__renderTarget);Je.bindFramebuffer(z.READ_FRAMEBUFFER,Ri.__webglFramebuffer),Je.bindFramebuffer(z.DRAW_FRAMEBUFFER,Qa.__webglFramebuffer);for(let Ws=0;Ws<Rt;Ws++)We&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,mt.get(R).__webglTexture,ie,It+Ws),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,mt.get(te).__webglTexture,Ze,vi+Ws)),z.blitFramebuffer(Bt,Vt,ft,gt,yn,Un,ft,gt,z.DEPTH_BUFFER_BIT,z.NEAREST);Je.bindFramebuffer(z.READ_FRAMEBUFFER,null),Je.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ie!==0||R.isRenderTargetTexture||mt.has(R)){let ls=mt.get(R),Ai=mt.get(te);Je.bindFramebuffer(z.READ_FRAMEBUFFER,va),Je.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ja);for(let Ri=0;Ri<Rt;Ri++)We?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ls.__webglTexture,ie,It+Ri):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ls.__webglTexture,ie),Qn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ai.__webglTexture,Ze,vi+Ri):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ai.__webglTexture,Ze),ie!==0?z.blitFramebuffer(Bt,Vt,ft,gt,yn,Un,ft,gt,z.COLOR_BUFFER_BIT,z.NEAREST):Qn?z.copyTexSubImage3D(kn,Ze,yn,Un,vi+Ri,Bt,Vt,ft,gt):z.copyTexSubImage2D(kn,Ze,yn,Un,Bt,Vt,ft,gt);Je.bindFramebuffer(z.READ_FRAMEBUFFER,null),Je.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Qn?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(kn,Ze,yn,Un,vi,ft,gt,Rt,wn,Ot,si.data):te.isCompressedArrayTexture?z.compressedTexSubImage3D(kn,Ze,yn,Un,vi,ft,gt,Rt,wn,si.data):z.texSubImage3D(kn,Ze,yn,Un,vi,ft,gt,Rt,wn,Ot,si):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ze,yn,Un,ft,gt,wn,Ot,si.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ze,yn,Un,si.width,si.height,wn,si.data):z.texSubImage2D(z.TEXTURE_2D,Ze,yn,Un,ft,gt,wn,Ot,si);z.pixelStorei(z.UNPACK_ROW_LENGTH,En),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ms),z.pixelStorei(z.UNPACK_SKIP_PIXELS,mr),z.pixelStorei(z.UNPACK_SKIP_ROWS,Bi),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ri),Ze===0&&te.generateMipmaps&&z.generateMipmap(kn),Je.unbindTexture()},this.copyTextureToTexture3D=function(R,te,de=null,fe=null,ie=0){return R.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),de=arguments[0]||null,fe=arguments[1]||null,R=arguments[2],te=arguments[3],ie=arguments[4]||0),Wa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,te,de,fe,ie)},this.initRenderTarget=function(R){mt.get(R).__webglFramebuffer===void 0&&U.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?U.setTextureCube(R,0):R.isData3DTexture?U.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?U.setTexture2DArray(R,0):U.setTexture2D(R,0),Je.unbindTexture()},this.resetState=function(){X=0,J=0,ae=null,Je.reset(),Vn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}};var tf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ls=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},W2=new Ho(-1,1,1,-1,0,1),Up=class extends Kn{constructor(){super(),this.setAttribute("position",new ni([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ni([0,2,0,0,2,0],2))}},q2=new Up,ga=class{constructor(e){this._mesh=new Nn(q2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,W2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ko=class extends Ls{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof gn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=zr.clone(e.uniforms),this.material=new gn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ga(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var hc=class extends Ls{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},nf=class extends Ls{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var sf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ye);this._width=n.width,this._height=n.height,t=new Ei(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rs}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ko(tf),this.copyPass.material.blending=Js,this.clock=new ka}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}hc!==void 0&&(a instanceof hc?n=!0:a instanceof nf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var rf=class extends Ls{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new hn}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Wg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new hn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var $o=class i extends Ls{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ye(e.x,e.y):new Ye(256,256),this.clearColor=new hn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ei(r,a,{type:rs}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){let p=new Ei(r,a,{type:rs});p.texture.name="UnrealBloomPass.h"+v,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new Ei(r,a,{type:rs});d.texture.name="UnrealBloomPass.v"+v,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Wg;this.highPassUniforms=zr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new Ye(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new ee(1,1,1),new ee(1,1,1),new ee(1,1,1),new ee(1,1,1),new ee(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=tf;this.copyUniforms=zr.clone(h.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:da,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new hn,this.oldClearAlpha=1,this.basic=new Ba,this.fsQuad=new ga(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ye(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ye(.5,.5)},direction:{value:new Ye(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new gn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};$o.BlurDirectionX=new Ye(1,0);$o.BlurDirectionY=new Ye(0,1);var qg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var af=class extends Ls{constructor(){super();let e=qg;this.uniforms=zr.clone(e.uniforms),this.material=new Ql({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ga(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Cn.getTransfer(this._outputColorSpace)===On&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ch?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vo&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=ee,h=(c,f,_)=>new u(c,f,_),v=Math.PI*2,p=(c,f,_)=>Math.min(_,Math.max(f,c)),d=(c,f,_)=>{let b=p((_-c)/(f-c),0,1);return b*b*(3-2*b)},S=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),C=()=>{let c=0;for(let f=0;f<4;f++)c+=S();return(c-2)*.87},M=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new hn().setRGB(c[0],c[1],c[2],Di));function x(c,f){c=p(c,0,1)*6;let _=Math.min(5,Math.floor(c));return(f||new hn).copy(M[_]).lerp(M[_+1],c-_)}let W=new hn(1,.97,.92),N=c=>1.47+.15*c,D=1.05,Q={x:0,z:.34};function X(c){let f=[];for(let _=0;_<3;_++){let b=c+_*v/3;f.push([Q.x+D*Math.cos(b),Q.z+D*Math.sin(b)])}return f}function J(c,f,_,b,I,q){let Z=-(c*_+f*b),G=I/q,re=1-G*G*(1-Z*Z);if(re<0)return null;let le=G*Z-Math.sqrt(re);return[G*c+le*_,G*f+le*b]}function ae(c,f){let _=X(c),b=-50,I=0,q=1,Z=0,G=!1,re=[];for(let le=0;le<6;le++){let ue=null;for(let Me=0;Me<3;Me++){let be=_[Me],Ce=_[(Me+1)%3],Ne=Ce[0]-be[0],at=Ce[1]-be[1],st=q*at-Z*Ne;if(Math.abs(st)<1e-9)continue;let dt=((be[0]-b)*at-(be[1]-I)*Ne)/st,tn=((be[0]-b)*Z-(be[1]-I)*q)/st;if(dt>1e-6&&tn>=0&&tn<=1&&(!ue||dt<ue.t)){let rt=at,Ke=-Ne,qe=Math.hypot(rt,Ke);rt/=qe,Ke/=qe;let St=(be[0]+Ce[0])/2-Q.x,wt=(be[1]+Ce[1])/2-Q.z;rt*St+Ke*wt<0&&(rt=-rt,Ke=-Ke),ue={t:dt,nx:rt,nz:Ke,s:tn,k:Me}}}if(!ue)return null;if(b+=q*ue.t,I+=Z*ue.t,re.push([b,I,ue.s,ue.k]),G){let Me=J(q,Z,-ue.nx,-ue.nz,f,1);if(Me)return{ein:re[0],aus:[b,I],d:Me};let be=q*ue.nx+Z*ue.nz;q-=2*be*ue.nx,Z-=2*be*ue.nz}else{let Me=J(q,Z,ue.nx,ue.nz,1,f);if(!Me)return null;q=Me[0],Z=Me[1],G=!0}}return null}let B=0,P=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let f=ae(c,N(.5));if(!f)continue;let _=Math.atan2(f.d[1],f.d[0]);_>.2&&_<P&&f.ein[2]>.3&&f.ein[2]<.7&&(P=_,B=c)}let L={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},Ae=c=>p((c-L.geburt[0])/(L.geburt[1]-L.geburt[0]),0,1),me=L.bruch,ve=L.ideen[1]+8e-4,Ie={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},se=7,Xe=l?.4:.25,pe=-22,et=[28,45],tt=60,At=-18.5,un=-4.6,Ln=-8.6,Re=3.6,Qe=1.1,Lt=c=>Re*(1-.93*d(Ln,un,c)),Ve=pe+.8,Tt=At-.75,Dt=Tt+.3,$t=2.6,nn=8,Ue=1.26,Ge=l?1.4:1.9,z=.55,Ut=Dt+$t+2.45,He=c=>Ut+c*Ue,it=8.6,Je=1,Jt=.35,mt=1.5,U=9.4,T=1,oe=U+(se-1)*T,we=c=>it+(c-3)*Je,Oe=c=>mt*(c-3)*(c-3)/9,Te=c=>2*mt*(c-3)/(9*Je),Pt=c=>U+c*T,je=Math.ceil(tt/Xe)+1,Mt=Math.ceil((oe+2)/Xe)+1,Mn=c=>c/(se-1),ke=[];for(let c=0;c<se;c++)ke.push(ae(B,N(Mn(c))));let ot=ke[0].ein[0],nt=[{s:et[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:et[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];nt.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=x(c.u)});let Xt=new Float32Array(se),xt=l?oe+1.05:oe+.15;function An(c,f,_){let b=nt[c];return f!==b.leit?0:c===nt.length-1?1-d(b.unten_s+.6,b.unten_s+3,_):1}let pn=h(),Vn=h(),K=[0,0,0,0];function lt(c,f,_){let b=f.d[1]/f.d[0],I=f.aus[1],q=f.aus[0],Z=we(c),G=Pt(c),re=2*(q+(Z-I)/b)-G,le=Math.max(G-re,.5),ue=p((_-re)/le,0,1);return _<=re?(K[0]=I+b*(_-q),K[1]=b):_>=G?(K[0]=Z,K[1]=0):(K[0]=I+b*(re-q)+b*(_-re-le*ue*ue*ue*(1-.5*ue)),K[1]=b*(1-ue*ue*(3-2*ue))),K[2]=ue,K[3]=Oe(c)*d(re,G+1.5,_),K}function _e(c,f,_,b,I){let q=_[c],Z=d(1.5,6,f),G=(q.aus[0]+q.d[0]*f)*(1-Z)+f*Z,re=lt(c,q,G),le=re[0],ue=re[1],Me=re[2],be=re[3],Ce=c===3?0:be/Oe(c);b.set(le,-G,be),I.set(1,ue,Te(c)*Ce+.42*Math.sin(Math.PI*Me)).normalize();let Ne=c<se-1?c+1:c-1;re=lt(Ne,_[Ne],G);let at=Math.max(.012,Math.hypot(re[0]-le,re[3]-be)/Math.sqrt(1+ue*ue)*.52),st=Math.min(at,Jt)*(1+(c===nt[0].leit?.78:.55)*Xt[c]*d(U-1.2,U-.2,f)),dt=1-d(.8,1.15,at/Jt);for(let Ke=0;Ke<nt.length;Ke++){let qe=nt[Ke],St=Ke===nt.length-1;if(f<qe.oben_s-7||!St&&f>qe.unten_s+6.4)continue;let wt=d(qe.oben_s-7,qe.oben_s-.8,f)*(St?1:1-d(qe.unten_s+.8,qe.unten_s+6.4,f)),he=0,Wt=0;for(let Le=0;Le<se;Le++){let Ft=1+1.4*An(Ke,Le,f);he+=Ft,Le<c&&(Wt+=Ft)}let kt=1+1.4*An(Ke,c,f);pn.set(it+((Wt+kt/2)/he-.5)*qe.b,-f,-.06),b.lerp(pn,wt),Vn.set(1,0,0),I.lerp(Vn,wt).normalize(),st+=(kt/he*qe.b/2*1.02-st)*wt,dt=Math.max(dt,wt)}let tn=nt[1].unten_s+.8,rt=p((f-tn)/(tt-.15-tn),0,1);return rt>0&&(b.x+=(it-b.x)*rt,b.z*=1-rt,st=Math.max(.012,st*(1-rt)*(1+1.8*rt))),[st,dt]}let Pe=new Float32Array(je*se*4),ct=new Float32Array(je*se*4),ut=h(),ln=h(),Xn=ke;function bi(c,f){Xn=c;for(let _=0;_<se;_++)for(let b=0;b<f;b++){let I=_e(_,b*Xe,c,ut,ln),q=(_*je+b)*4;Pe[q]=ut.x,Pe[q+1]=ut.y,Pe[q+2]=ut.z,Pe[q+3]=I[0],ct[q]=ln.x,ct[q+1]=ln.y,ct[q+2]=ln.z,ct[q+3]=I[1]}}bi(ke,je);function Dn(c){let f=new No(c,je,se,xs,Hs);return f.minFilter=f.magFilter=ss,f.needsUpdate=!0,f}let os=Dn(Pe),_s=Dn(ct),Jo=!1;function fc(c,f){let[_,b]=nt,I=1-Math.exp(-f*7),q=[d(xt,xt+.6,c)*(1-d(_.unten_s+2,_.unten_s+4,c)),d(_.unten_s+5.15,_.unten_s+5.75,c)*(1-d(b.unten_s+2,b.unten_s+4,c))],Z=!1;[_.leit,b.leit].forEach((G,re)=>{let le=Xt[G]+(q[re]-Xt[G])*I;Math.abs(q[re]-le)<.002&&(le=q[re]),le!==Xt[G]&&(Xt[G]=le,Z=!0)}),_t.uLeitA.value=Xt[_.leit],_t.uLeitB.value=Xt[b.leit],(Z||!Jo)&&(Jo=!0,bi(Xn,je),os.needsUpdate=!0,_s.needsUpdate=!0)}let ii=new jh({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),$a=window.devicePixelRatio||1,dc=Math.min($a,l?1.5:2),pc=Math.min($a,l?1:1.25),ys=(function(){let c=[dc];[1.5,1.25,1].forEach(b=>{b<c[c.length-1]-.01&&b>=pc-.01&&c.push(b)});let f=c.map(b=>({pr:b,schein:1,menge:1})),_=c[c.length-1];return f.push({pr:_,schein:.62,menge:1},{pr:_,schein:.62,menge:.55}),f})(),pr=1;ii.setPixelRatio(ys[0].pr),ii.setClearColor(0,1);let Gn=new Ol,en=new is(45,1,.05,300),_t={uFront:{value:pe},uZeit:{value:0},uMaus:{value:new Ye(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:M},tC:{value:os},tB:{value:_s},uWelle0:{value:new Hn(0,0,0,-99)},uWelle1:{value:new Hn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new Hn(0,22,0,0)},uStrahlL:{value:new Hn(0,0,0,0)},uRingL:{value:new Hn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},Gs=(c,f)=>{let _={};return c.forEach(b=>{_[b]=_t[b]}),Object.assign(_,f||{})},gi={blending:da,depthWrite:!1,depthTest:!1,transparent:!0},qi=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,va=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Ja=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,R=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,te=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${je}.0; const float NB = ${se}.0; const float DS = ${Xe.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${nt[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${nt[1].leit}.0))) * uLeitB) * smoothstep(${(U-1.2).toFixed(2)}, ${(U-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(U-1.2).toFixed(2)}, ${(U-.2).toFixed(2)}, s); }`;(function(){let c=se*je*2,f=new Float32Array(c),_=new Float32Array(c),b=new Float32Array(c),I=[];for(let rt=0,Ke=0;rt<se;rt++)for(let qe=0;qe<je;qe++)for(let St=0;St<2;St++,Ke++)f[Ke]=qe*Xe,_[Ke]=St?1:-1,b[Ke]=rt;for(let rt=0;rt<se;rt++)for(let Ke=0;Ke<je-1;Ke++){let qe=(rt*je+Ke)*2;I.push(qe,qe+1,qe+2,qe+1,qe+3,qe+2)}let q=new Kn;q.setAttribute("position",new Kt(new Float32Array(c*3),3)),q.setAttribute("aS",new Kt(f,1)),q.setAttribute("aU",new Kt(_,1)),q.setAttribute("aI",new Kt(b,1)),q.setIndex(I);let Z=new Nn(q,new gn(Object.assign({side:Ui,uniforms:Gs(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:qi+va+te+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:qi+`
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
          gl_FragColor = vec4(c, 1.0); }`},gi)));Z.frustumCulled=!1,Z.renderOrder=3,Gn.add(Z),_t.bandHell=Z.material.uniforms.uHell;let G=l?900:2600,re=G*2,le=new Float32Array(re),ue=new Float32Array(re),Me=new Float32Array(re),be=new Float32Array(re),Ce=new Float32Array(re),Ne=new Float32Array(re);for(let rt=0;rt<G;rt++){let Ke=Math.floor(S()*se),qe=S()*tt,St=(S()*2-1)*.95,wt=1.6+S()*3.4,he=S()*100;for(let Wt=0;Wt<2;Wt++){let kt=rt*2+Wt;le[kt]=Ke,ue[kt]=qe,Me[kt]=St,be[kt]=wt,Ce[kt]=he,Ne[kt]=Wt}}let at=new Kn;at.setAttribute("position",new Kt(new Float32Array(re*3),3)),[["aI",le],["aS0",ue],["aU",Me],["aV",be],["aK",Ce],["aEnde",Ne]].forEach(rt=>at.setAttribute(rt[0],new Kt(rt[1],1)));let st=rt=>new gn(Object.assign({uniforms:Gs(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:qi+va+te+Ja+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${tt.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${rt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:rt?R+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},gi)),dt=new Fr(at,st(!1)),tn=new ua(at,st(!0));dt.frustumCulled=tn.frustumCulled=!1,dt.renderOrder=tn.renderOrder=4,Gn.add(dt,tn),_t.flussGroesse=tn.material.uniforms.uGroesse})();let de=(function(){let c=l?240:420,f=c*2,_=new Float32Array(f),b=new Float32Array(f),I=[],q=Dt-.3,Z=ot+.02;for(let ue=0;ue<c;ue++)for(let Me=0;Me<2;Me++)_[ue*2+Me]=q+(Z-q)*ue/(c-1),b[ue*2+Me]=Me?1:-1;for(let ue=0;ue<c-1;ue++){let Me=ue*2;I.push(Me,Me+1,Me+2,Me+1,Me+3,Me+2)}let G=new Kn;G.setAttribute("position",new Kt(new Float32Array(f*3),3)),G.setAttribute("aS",new Kt(_,1)),G.setAttribute("aSeite",new Kt(b,1)),G.setIndex(I);let re=[];for(let ue=0;ue<nn;ue++)re.push(new Hn(99,0,99,0));let le=new Nn(G,new gn(Object.assign({side:Ui,uniforms:Gs(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:re}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:qi+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${nn}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${nn}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(Dt-.06).toFixed(3)}, ${(Dt+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},gi)));return le.frustumCulled=!1,le.renderOrder=6,le.visible=!1,Gn.add(le),le})(),fe=.46,ie=h(1,0,0),Ze=h(0,Math.sin(fe),-Math.cos(fe)),ft=h(0,Math.cos(fe),Math.sin(fe)),gt=l?.7:1.02,Rt=.085,Bt=new Nn(new vs(2*gt+1.8,2*gt+1.8),new gn(Object.assign({side:Ui,uniforms:{uZeit:_t.uZeit,uR:{value:gt},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:gt+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:qi+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},gi)));Bt.rotation.x=-Math.PI/2+fe,Bt.renderOrder=5,Bt.frustumCulled=!1,Bt.visible=!1,Gn.add(Bt);let Vt=new Nn(new vs(1,1),new gn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},gi)));Vt.renderOrder=11,Vt.frustumCulled=!1,Vt.visible=!1,Gn.add(Vt);let It=new Nn(new vs(16,16),new gn(Object.assign({side:Ui,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},gi)));It.rotation.x=-Math.PI/2+fe,It.renderOrder=8,It.frustumCulled=!1,It.visible=!1,Gn.add(It);let yn=Ie.linie.map((c,f)=>({text:c,j:f,seite:f%2?-1:1,p:[h(),h(),h(),h()],z:new Hn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Un=(function(){let c=l?56:90,f=nn*c*2,_=new Float32Array(f),b=new Float32Array(f),I=new Float32Array(f),q=[];for(let le=0,ue=0;le<nn;le++)for(let Me=0;Me<c;Me++)for(let be=0;be<2;be++,ue++)_[ue]=le,b[ue]=Me/(c-1),I[ue]=be?1:-1;for(let le=0;le<nn;le++)for(let ue=0;ue<c-1;ue++){let Me=(le*c+ue)*2;q.push(Me,Me+1,Me+2,Me+1,Me+3,Me+2)}let Z=new Kn;Z.setAttribute("position",new Kt(new Float32Array(f*3),3)),Z.setAttribute("aJ",new Kt(_,1)),Z.setAttribute("aT",new Kt(b,1)),Z.setAttribute("aSeite",new Kt(I,1)),Z.setIndex(q);let G=le=>yn.map(ue=>ue.p[le]),re=new Nn(Z,new gn(Object.assign({side:Ui,uniforms:Gs(["uFront","uZeit"],{uP0:{value:G(0)},uP1:{value:G(1)},uP2:{value:G(2)},uP3:{value:G(3)},uZ:{value:yn.map(le=>le.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${nn}]; uniform vec3 uP1[${nn}]; uniform vec3 uP2[${nn}]; uniform vec3 uP3[${nn}]; uniform vec4 uZ[${nn}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:qi+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},gi)));return re.frustumCulled=!1,re.renderOrder=6,re.visible=!1,Gn.add(re),re})();function vi(c,f,_){let b=1-f,[I,q,Z,G]=c.p;return _.set(b*b*b*I.x+3*b*b*f*q.x+3*b*f*f*Z.x+f*f*f*G.x,b*b*b*I.y+3*b*b*f*q.y+3*b*f*f*Z.y+f*f*f*G.y,b*b*b*I.z+3*b*b*f*q.z+3*b*f*f*Z.z+f*f*f*G.z)}function si(c){yn.forEach(function(f,_){let b=He(_),I=(c?.98:1.5)+(c?.1:.2)*(_*7%3)/2,q=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][_]*(c?.45:1),Z=(c?1.75:2.05)+.14*(_*5%3),[G,re,le,ue]=f.p;ue.set(0,-(b-z),0),G.set(f.seite*I,ue.y+Z,q),re.set(G.x*.42,G.y-.22,G.z*.42),le.copy(ue),le.y+=.95})}let wn=lf();wn.visible=!1;let Ot=l?8:16,kn=14,En=(function(){let c=Ot*(kn+1)*2,f=new Float32Array(c*3),_=new Float32Array(c*3),b=new Float32Array(c),I=new Float32Array(c),q=new Float32Array(c),Z=new Float32Array(c),G=[];for(let Me=0;Me<Ot;Me++)for(let be=0;be<=kn;be++)for(let Ce=0;Ce<2;Ce++){let Ne=(Me*(kn+1)+be)*2+Ce;b[Ne]=Ce?1:-1,I[Ne]=be/kn}for(let Me=0;Me<Ot;Me++)for(let be=0;be<kn;be++){let Ce=(Me*(kn+1)+be)*2;G.push(Ce,Ce+1,Ce+2,Ce+1,Ce+3,Ce+2)}let re=new Kn;re.setAttribute("position",new Kt(f,3).setUsage(Vs)),re.setAttribute("aTan",new Kt(_,3).setUsage(Vs)),re.setAttribute("aSeite",new Kt(b,1)),re.setAttribute("aK",new Kt(I,1)),re.setAttribute("aA",new Kt(q,1).setUsage(Vs)),re.setAttribute("aB",new Kt(Z,1).setUsage(Vs)),re.setIndex(G);let le=new Nn(re,new gn(Object.assign({side:Ui,uniforms:Gs(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},gi)));le.frustumCulled=!1,le.renderOrder=7,le.visible=!1,Gn.add(le);let ue=[];for(let Me=Ot-1;Me>=0;Me--)ue.push(Me);return{m:le,g:re,pos:f,tan:_,aa:q,bb:Z,frei:ue}})();function Ms(){return En.frei.length?En.frei.pop():-1}function mr(c){c.schweif>=0&&(En.frei.push(c.schweif),c.schweif=-1)}let Bi=[-1,-.9,1.5,1.6],ri=l?88:156,We=[],Qn=new Kn,ls=new Float32Array(ri*6),Ai=new Float32Array(ri*2),Ri=new Float32Array(ri*2),Qa=new Float32Array(ri*2),Ws=new Float32Array(ri*2);(function(){let c=Ie.ideen,f=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],_=[.24,.36,.48,.9],b=0,I=0;for(let Z=0;Z<ri;Z++){let G=(Z+S()*.8)/ri,re=!1,le=G<.55?.26+.58*G/.55:.84+.145*(G-.55)/.45,ue,Me,be;if(re)ue=f[Z][0],Me=f[Z][1],be=f[Z][2];else{let Wt=S()*v,kt=(.55+.45*S())*(.85+.75*le);ue=Math.cos(Wt)*kt*(l?1:1.3),Me=Math.sin(Wt)*kt*(l?1.5:1),Me<.12&&(Me=.12+(.12-Me)*.7),be=C()*1}let Ce=le-.25*S()*S(),Ne=S()*v,at=Math.acos(S()*2-1),st=(l?1.3:1.75)+Math.pow(S(),.8)*(l?1.25:2.15),dt=h(Math.sin(at)*Math.cos(Ne)*st*(l?.85:1.25),Math.cos(at)*st,Math.sin(at)*Math.sin(Ne)*st);dt.y<0?dt.y*=.4:l&&(dt.y*=1.4);let tn="",rt=le>.84?.1+.04*S():.14+.04*S(),Ke=S()*100,qe=S(),St=Math.pow(S(),2.6),wt=.62+.45*qe+1*St,he=.42+1.9*St;We.push({g:le,auf:Math.max(0,le-Ce),reise:rt,ab:h(ue,Me,be),heim:h(),weit:dt,k:Ke,gr:wt,hell:he,text:tn,versteckt:!re,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Qa[Z*2+1]=1}We.forEach(function(Z){let G=Z.k*.6180339%1;Z.geb=p(Math.min(.74*G,.06+1.5*(Z.g-Z.reise)-.1),0,.74)}),Qn.setAttribute("position",new Kt(ls,3).setUsage(Vs)),Qn.setAttribute("aA",new Kt(Ai,1).setUsage(Vs)),Qn.setAttribute("aG",new Kt(Ri,1)),Qn.setAttribute("aEnde",new Kt(Qa,1)),Qn.setAttribute("aS",new Kt(Ws,1).setUsage(Vs));for(let Z=0;Z<ri;Z++)Ri[Z*2]=Ri[Z*2+1]=We[Z].gr;let q=new Float32Array(ri*2);for(let Z=0;Z<ri;Z++)q[Z*2]=q[Z*2+1]=We[Z].k;Qn.setAttribute("aK",new Kt(q,1))})();let of=(function(){let c=b=>new gn(Object.assign({uniforms:Gs(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:qi+va+Ja+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${b?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${b?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:b?R+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},gi)),f=new ua(Qn,c(!0)),_=new Fr(Qn,c(!1));return f.frustumCulled=_.frustumCulled=!1,f.renderOrder=_.renderOrder=7,Gn.add(f,_),_t.ideenGroesse=f.material.uniforms.uGroesse,{punkte:f,striche:_}})(),ja=(function(){let c=l?3200:8200,f=new Float32Array(c*3),_=new Float32Array(c),b=new Float32Array(c),I=new Float32Array(c);for(let ue=0;ue<c;ue++){let Me=pe-12+S()*(tt-pe+26),be=Me<3,Ce=(be?5.2:5)+Math.pow(S(),.65)*17,Ne=S()*v;be&&Math.sin(Ne)*Ce>1.2&&(Ne=-Ne),f.set([Math.cos(Ne)*Ce+it*d(1,9,Me),-Me,Math.sin(Ne)*Ce],ue*3),_[ue]=S()*100,b[ue]=(.2+S()*.42)*(1+1.6*d(0,tt,Me)),I[ue]=Me<0?0:d(0,20,Me)*(S()<.55?1:0)}let q=new Kn;q.setAttribute("position",new Kt(f,3)),q.setAttribute("aK",new Kt(_,1)),q.setAttribute("aH",new Kt(b,1)),q.setAttribute("aF",new Kt(I,1));let Z={value:1},G=()=>{let ue=new ua(q,new gn(Object.assign({uniforms:Gs(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:Z,uDa:{value:1}}),vertexShader:qi+va+Ja+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:R+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},gi)));return ue.frustumCulled=!1,ue.renderOrder=1,Gn.add(ue),ue},re=G(),le=G();return le.visible=!1,_t.leereGroesse=Z,{a:re,b:le}})(),Qo=(function(){let c=l?1300:3400,f=l?8:20,_=l?260:620,b=c+f+_,I=new Float32Array(b*3),q=new Float32Array(b),Z=new Float32Array(b),G=new Float32Array(b);for(let Ce=0;Ce<c;Ce++){let Ne=S()<.2,at=Ne?pe-5+S()*(Dt+5-pe+5):pe-3+S()*(ot+.5-pe+3),st=Ne?3.8+S()*5.4:.3+3.3*S(),dt=S()*v,tn=Math.cos(dt)*st,rt=Math.sin(dt)*st;rt>.8&&Math.abs(tn)<2.4&&(rt=-rt),I.set([tn,-at,rt],Ce*3),q[Ce]=S()*100,Z[Ce]=.35+.9*Math.pow(S(),2.2)}{let Ce=(at,st)=>{let dt=Math.sin(at*12.9898+st*78.233)*43758.5453;return dt-Math.floor(dt)},Ne=(Ve+Tt)/2;for(let at=0;at<f;at++){let st=c+at,dt=Ce(at,1)*2-1,tn=Ce(at,2)*v,rt=Math.sqrt(1-dt*dt),Ke=4.3+1.2*Ce(at,3),qe=rt*Math.cos(tn),St=rt*Math.sin(tn)*.8,wt=dt;wt>.55&&(wt=-wt),I.set([qe*Ke,-Ne+St*Ke,wt*Ke],st*3),q[st]=Ce(at,4)*100,Z[st]=4+3*Ce(at,5)}for(let at=0;at<_;at++){let st=c+f+at,dt=Ce(at,6)*v,tn=(Ce(at,7)<.7?.17:.5)*Math.sqrt(Ce(at,8)),rt=Dt+.2+Ce(at,9)*(ot+.1-Dt-.2);I.set([Math.cos(dt)*tn,-rt,Math.sin(dt)*tn],st*3),q[st]=Ce(at,10)*100,Z[st]=1,G[st]=1}}let re=new Kn;re.setAttribute("position",new Kt(I,3)),re.setAttribute("aK",new Kt(q,1)),re.setAttribute("aH",new Kt(Z,1)),re.setAttribute("aT",new Kt(G,1));let le={value:1},ue=()=>{let Ce=new ua(re,new gn(Object.assign({uniforms:Gs(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:le,uHell:{value:1}}),vertexShader:qi+va+Ja+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(fe).toFixed(4)}, ${Math.sin(fe).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:R+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},gi)));return Ce.frustumCulled=!1,Ce.renderOrder=2,Gn.add(Ce),Ce},Me=ue(),be=ue();return be.visible=!1,_t.staubGroesse=le,{a:Me,b:be}})(),eo=new Nn(new Jl(150,40,20),new gn({side:Wi,depthWrite:!1,depthTest:!1,blending:da,transparent:!0,uniforms:Gs(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:qi+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));eo.renderOrder=0,eo.frustumCulled=!1,Gn.add(eo);function lf(){let c=new Nn(new vs(1,1),new gn(Object.assign({uniforms:{uZeit:_t.uZeit,uSp:_t.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Ye(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:qi+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},gi)));return c.frustumCulled=!1,c.renderOrder=9,Gn.add(c),c}function cf(c,f,_,b,I){let q=c.material.uniforms,Z=2*(b*3.2+36);q.uKern.value=_,q.uHof.value=b,q.uPx.value=Z,c.position.copy(f),c.scale.setScalar(Z*I)}let to=lf(),mc=lf(),Fp=h(it,-tt,0),Or=1,no=new ur;no.position.set(Q.z,-Q.x,0);let io=X(B).map(c=>new Ye(c[1]-Q.z,-(c[0]-Q.x))),Np=(function(){let c=new Oo(io),f=new $l(c,{depth:2*Or-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return f.translate(0,0,-Or+.07),f.computeVertexNormals(),f})(),Bp=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,uf=new Ei(4,4,{type:rs,depthBuffer:!1}),xa=new gn({transparent:!0,depthWrite:!1,depthTest:!1,side:$s,uniforms:{tHinter:{value:uf.texture},uAufl:{value:new Ye(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new ee},uZeit:_t.uZeit,uSp:_t.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:qi+Bp+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),zp=new gn(Object.assign({side:Wi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Bp+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},gi)),jo=new Nn(Np,xa),hf=new Nn(Np,zp);jo.renderOrder=12,hf.renderOrder=8;let el=(function(){let c=[],f=[],_=[];for(let G=0;G<3;G++){let re=io[G],le=io[(G+1)%3];_.push([re.x,re.y,Or,le.x,le.y,Or])}for(let G=0;G<3;G++){let re=io[G];_.push([re.x,re.y,Or,re.x,re.y,-Or])}for(let G=0;G<3;G++){let re=io[G],le=io[(G+1)%3];_.push([re.x,re.y,-Or,le.x,le.y,-Or])}let b=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],I=[.18,.36,.54,.7,.7,.7,.82,.91,1];_.forEach((G,re)=>{let le=re<3?b[re]:re<6?.54:[.7,.8,.9][re-6],ue=re<3?I[re]:re<6?.7:[.8,.9,1][re-6];c.push(...G),f.push(le,ue)});let q=new Kn;q.setAttribute("position",new ni(c,3)),q.setAttribute("aL",new ni(f,1));let Z=new Fr(q,new gn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},gi)));return Z.renderOrder=13,Z})();no.add(hf,jo,el),Gn.add(no);let so=new Kn,ff=new Float32Array((se+1)*2*3),df=new Float32Array((se+1)*2*3),pf=new Float32Array((se+1)*2),gc=new hn;{let c=[];for(let f=0;f<se;f++){let _=f*2;c.push(_,_+1,_+2,_+1,_+3,_+2)}so.setIndex(c);for(let f=0;f<=se;f++)x((f-.5)/(se-1),gc).lerp(W,.35),df.set([1,.97,.92],f*6),df.set([gc.r,gc.g,gc.b],f*6+3),pf[f*2]=0,pf[f*2+1]=1}so.setAttribute("position",new Kt(ff,3).setUsage(Vs)),so.setAttribute("color",new Kt(df,3)),so.setAttribute("aD",new Kt(pf,1));let tl=new Nn(so,new gn(Object.assign({side:Ui,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:_t.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},gi)));tl.frustumCulled=!1,tl.renderOrder=10,Gn.add(tl);function Op(c){for(let _=0;_<=se;_++){let b=c[Math.min(_,se-1)],I=c[Math.max(_-1,0)],q=(_/se-.5)*2*.07;ff.set([b.ein[1]+q,-b.ein[0],0],_*6);let Z=(b.aus[1]+I.aus[1])/2,G=-(b.aus[0]+I.aus[0])/2,re=_===0?b.aus[1]-(c[1].aus[1]-b.aus[1])*.5:_===se?I.aus[1]+(I.aus[1]-c[se-2].aus[1])*.5:Z,le=_===0?-b.aus[0]+(c[1].aus[0]-b.aus[0])*.5:_===se?-I.aus[0]-(I.aus[0]-c[se-2].aus[0])*.5:G;ff.set([re,le,0],_*6+3)}so.attributes.position.needsUpdate=!0}Op(ke),xa.uniforms.uEin.value.set(ke[0].ein[1],-ke[0].ein[0],0);let kr=h((ke[0].aus[1]+ke[se-1].aus[1])/2,-(ke[0].aus[0]+ke[se-1].aus[0])/2,0),gr=new Nn(new vs(15,15),new gn(Object.assign({uniforms:{uZeit:_t.uZeit,uSp:_t.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:qi+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},gi)));gr.position.copy(kr),gr.frustumCulled=!1,gr.renderOrder=14,Gn.add(gr);let Qs=new Nn(new vs(56,56),new gn(Object.assign({side:Ui,uniforms:{uSp:_t.uSp,uZeit:_t.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:qi+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},gi)));Qs.position.copy(kr),Qs.frustumCulled=!1,Qs.renderOrder=14,Gn.add(Qs);let kp=[jo,gr,Qs];function Xg(c){let f=[];for(let _=0;_<se;_++)f.push(ae(c,N(Mn(_)))||ke[_]);bi(f,Mt),os.needsUpdate=!0,_s.needsUpdate=!0,Op(f)}let Zg=new ec,vc=null;function Yg(){return vc||(vc=new Promise(function(c){try{let f=navigator.userAgent,_=/^((?!chrome|android).)*safari/i.test(f),b=_?+(f.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||_&&b<17){c(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(I){let q=document.createElement("canvas");q.width=1,q.height=2;let Z=q.getContext("2d");Z.drawImage(I,0,0);let G=Z.getImageData(0,0,1,1).data;c(G[2]>200&&G[0]<50)},function(){c(!1)})}catch{c(!1)}}),vc)}function xc(c,f){let _=new Gi;_.colorSpace=Di,_.anisotropy=4;let b=function(){let Z=function(){try{ii.initTexture(_)}catch{}};window.requestIdleCallback?requestIdleCallback(Z,{timeout:1500}):setTimeout(Z,60)},I=function(){Zg.load(c,function(Z){_.image=Z.image,_.flipY=!0,_.needsUpdate=!0,b()})},q=function(){Yg().then(function(Z){if(!Z){I();return}fetch(c).then(function(G){if(!G.ok)throw new Error(G.status);return G.blob()}).then(function(G){return createImageBitmap(G,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(G){_.image=G,_.flipY=!1,_.needsUpdate=!0,b()}).catch(I)})};return f>0?setTimeout(q,f):q(),_}let _c=new No(new Uint8Array([6,7,10,255]),1,1);_c.needsUpdate=!0,nt.forEach(function(c){let f=new ur;f.position.set(it,-c.s,0),Gn.add(f);let _=new Nn(new vs(c.b,c.h),new gn({transparent:!0,depthWrite:!1,depthTest:!1,blending:ju,blendSrc:eh,blendDst:Lo,uniforms:{uBild:{value:_c},uBild2:{value:_c},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:_t.uZeit,uSp:_t.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:qi+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));_.renderOrder=15,_.frustumCulled=!1;let b=new Nn(new vs(c.b+5,c.h+5),new gn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new Ye(c.b/(c.b+5),c.h/(c.h+5))},uZeit:_t.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},gi)));b.position.z=-.08,b.renderOrder=2,b.frustumCulled=!1,f.add(b,_);let I=new Nn(Qs.geometry,Qs.material.clone());I.position.z=-.12,I.renderOrder=14,I.frustumCulled=!1,I.visible=!1,f.add(I),c.ring=I,c.moment=-99,c.gruppe=f,c.flaeche=_.material.uniforms,c.schein=b.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let mf=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),Hr=[],yc=0,Mc=0,Kg=xc(mf[0]);nt[0].flaeche.uBild.value=Kg;let $g=xc("/assets/img/ref-golf-film.webp");nt[1].flaeche.uBild.value=$g;let Fn=null,js=null,vr=r==="z2"?17.72:-1;function Jg(){Fn||(Fn=document.createElement("video"),Fn.muted=!0,Fn.loop=!0,Fn.playsInline=!0,Fn.setAttribute("playsinline",""),Fn.preload="auto",Fn.src="/assets/img/ref-golf-film.mp4",Fn.addEventListener("playing",function(){js||(js=new Bo(Fn),js.colorSpace=Di,nt[1].flaeche.uBild2.value=js)}),vr>=0&&(Fn.addEventListener("loadeddata",function(){Fn.paused&&(Fn.currentTime=vr)},{once:!0}),Fn.load(),Fn.addEventListener("seeked",function(){js||(js=new Bo(Fn),js.colorSpace=Di,nt[1].flaeche.uBild2.value=js),js.needsUpdate=!0})))}let Qg=new Ei(4,4,{type:rs,samples:l?0:4}),_a=new sf(ii,Qg);_a.addPass(new rf(Gn,en));let bs=new $o(new Ye(256,256),.5,.6,.78);_a.addPass(bs),(function(){let c=[1.36,2.45,3.53,4.6,5.7];bs.separableBlurMaterials.forEach(f=>f.dispose()),bs.separableBlurMaterials=c.map(function(f){let _=Math.ceil(f*3)+1,b=bs.getSeperableBlurMaterial(_),I=[];for(let q=0;q<_;q++)I.push(Math.exp(-.5*q*q/(f*f)));return b.uniforms.gaussianCoefficients.value=I,b}),bs.threshold=.6,bs.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=bs.compositeMaterial;bs.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Ye(1,1))};let f=(I,q)=>`bik(blurTexture${I}, vUv, uTexel[${q}])`,_=I=>`texture2D(blurTexture${I}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${_(1)} + bloomFactors[1] * ${l?_(2):f(2,1)} + bloomFactors[2] * ${f(3,2)}
        + bloomFactors[3] * ${f(4,3)} + bloomFactors[4] * ${f(5,4)}); }`,c.needsUpdate=!0;let b=bs.setSize.bind(bs);bs.setSize=function(I,q){b(Math.max(8,Math.round(I*pr)),Math.max(8,Math.round(q*pr))),bs.renderTargetsVertical.forEach((Z,G)=>{c.uniforms.uTexel.value[G].set(1/Z.width,1/Z.height)})}})(),ii.toneMapping=Vo,ii.toneMappingExposure=1,_a.addPass(new af);let gf=new Ko({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});_a.addPass(gf);function jg(c){let f=c==="p",_=f?4:8,b=null,I,q,Z,G,re,le,ue,Me,be,Ce,Ne,at=[],st=!1,dt=!1,tn=!1,rt=0,Ke=0;try{st=sessionStorage.getItem("lw-ton")==="aus"}catch{}let qe=f?.8:.5,St=()=>st||tn?0:qe*(1-.8*rt)*(1-.85*Ke),wt=ze=>440*Math.pow(2,(ze-69)/12),he=0,Wt=0,kt=0,Le=0,Ft=0,sn=0,Zt=0,cn=0,vn=0;function $n(ze,Ee){let ye=Math.floor(b.sampleRate*ze),Fe=b.createBuffer(2,ye,b.sampleRate);for(let $=0;$<2;$++){let vt=Fe.getChannelData($);for(let In=0;In<ye;In++)vt[In]=(Math.random()*2-1)*(Ee?Math.pow(1-In/ye,Ee):1)}return Fe}let ci={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},xi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],_i=["F","C","Dm","Bb"],Xi={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},ki=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],Qt=60/76/4,Es=0,Ts=0,jn="Dm",Ds=!0,Hi=0,wr=0,zt=0,or=[],Pn=[38,45,50,52,57,62,64,69],qt=[38,45,50,54,57,62,64,69],Nt=[38,45,50,54,57,62,66,69],Wn=[33,45,52,57,61,64,69,73],ai=[Nt,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Wn],V=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],H=0,Be=0,bn=0,Yt=2.5,ui=-1,Ht=0,qn=0,Si=0,Ki=0,yi=0,oi=0,xn=f?ci.Dm.pad:Pn;function ei(){let ze=window.AudioContext||window.webkitAudioContext;if(!ze)return!1;b=(function(){try{return new ze(l?{latencyHint:"playback"}:{})}catch{return new ze}})(),I=b.createGain(),I.gain.value=0;let Ee=b.createDynamicsCompressor();Ee.threshold.value=-16,Ee.ratio.value=4,Ee.attack.value=.01,Ee.release.value=.3,Z=b.createAnalyser(),Z.fftSize=1024,I.connect(Ee),Ee.connect(Z),Z.connect(b.destination),q=b.createConvolver(),q.buffer=$n(4.2,2.4);let ye=b.createGain();ye.gain.value=.55,q.connect(ye),ye.connect(I),re=b.createBiquadFilter(),re.type="lowpass",re.frequency.value=220,re.Q.value=.4,re.connect(I),re.connect(q),G=b.createGain(),G.gain.value=1,G.connect(re),le=b.createOscillator(),le.frequency.value=5,ue=b.createGain(),ue.gain.value=0,le.connect(ue),ue.connect(G.gain),le.start();for(let vt=0;vt<_;vt++){let In=b.createGain();In.gain.value=0,In.connect(G);let Zn=[-6,7].map(function(fi){let fn=b.createOscillator();return fn.type="sawtooth",fn.frequency.value=wt(xn[vt]),fn.detune.value=fi+(vt-_/2)*1.3,fn.connect(In),fn.start(),fn}),$i=b.createOscillator(),Mi=b.createGain();$i.frequency.value=.05+vt*.021,Mi.gain.value=.008,$i.connect(Mi),Mi.connect(In.gain),$i.start(),at.push({g:In,os:Zn})}Ne=$n(2,0);let Fe=b.createBufferSource();Fe.buffer=Ne,Fe.loop=!0,be=b.createBiquadFilter(),be.type="bandpass",be.frequency.value=500,be.Q.value=.7,Me=b.createGain(),Me.gain.value=0,Fe.connect(be),be.connect(Me),Me.connect(I),Me.connect(q);let $=b.createBiquadFilter();return $.type="highpass",$.frequency.value=4200,Ce=b.createGain(),Ce.gain.value=0,Fe.connect($),$.connect(Ce),Ce.connect(I),Ce.connect(q),Fe.start(),!0}function jt(ze,Ee,ye){xn=ze,at.forEach((Fe,$)=>Fe.os.forEach(vt=>vt.frequency.setTargetAtTime(wt(ze[$]),ye,Ee)))}function ne(ze,Ee,ye){at.forEach((Fe,$)=>Fe.g.gain.setTargetAtTime(ze[$]||0,ye,Ee))}function xe(ze,Ee,ye,Fe,$,vt,In){if(!dt||st||!(Ee>0))return;let Zn=Math.max(b.currentTime,ye||0),$i=wt(ze),Mi=Fe||1.6,fi=$||.006,fn=b.createGain();fn.gain.setValueAtTime(1e-4,Zn),fn.gain.exponentialRampToValueAtTime(Ee,Zn+fi),fn.gain.exponentialRampToValueAtTime(1e-4,Zn+fi+Mi);let Er=b.createBiquadFilter();Er.type="lowpass",Er.frequency.value=Math.min(9e3,$i*(vt||4)),Er.Q.value=.3,Er.connect(fn);let ce=b.createOscillator();ce.type=In||"triangle",ce.frequency.value=$i,ce.connect(Er);let yt=b.createOscillator(),Bn=b.createGain();yt.type="sine",yt.frequency.value=$i*2,Bn.gain.value=.16,yt.connect(Bn),Bn.connect(Er);let Us=fn;if(b.createStereoPanner){let Ml=b.createStereoPanner();Ml.pan.value=Math.random()-.5,fn.connect(Ml),Us=Ml}let Ji=b.createGain();Ji.gain.value=.55,Us.connect(Ji),Ji.connect(I),Us.connect(q),ce.start(Zn),yt.start(Zn),ce.stop(Zn+fi+Mi+.1),yt.stop(Zn+fi+Mi+.1)}function $e(ze,Ee,ye,Fe){if(!dt||st||!(Ee>0))return;let $=Math.max(b.currentTime,ye||0),vt=b.createOscillator(),In=b.createGain();vt.type="sine",vt.frequency.value=wt(ze),In.gain.setValueAtTime(1e-4,$),In.gain.exponentialRampToValueAtTime(Ee,$+.012),In.gain.exponentialRampToValueAtTime(1e-4,$+Fe),vt.connect(In),In.connect(I),vt.start($),vt.stop($+Fe+.1)}function rn(ze,Ee,ye,Fe,$,vt,In){if(!dt||st||!(ze>0))return;let Zn=Math.max(b.currentTime,Ee||0),$i=In||.01,Mi=b.createBufferSource(),fi=b.createBiquadFilter(),fn=b.createGain();Mi.buffer=Ne,Mi.loop=!0,fi.type=Fe,fi.frequency.value=$,fi.Q.value=vt||.7,fn.gain.setValueAtTime(1e-4,Zn),fn.gain.exponentialRampToValueAtTime(ze,Zn+$i),fn.gain.exponentialRampToValueAtTime(1e-4,Zn+$i+ye),Mi.connect(fi),fi.connect(fn),fn.connect(I),fn.connect(q),Mi.start(Zn),Mi.stop(Zn+$i+ye+.1)}function bt(){if(st||!b&&!ei())return!1;if(b.state==="suspended"&&b.resume(),!dt){dt=!0,I.gain.setTargetAtTime(St(),b.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Et(){return he<=1?"Dm":he===2?"As":he===3?xi[kt]:he===4?"Cs":_i[Math.floor(Math.max(0,zt-1)/2)%4]}function on(ze){let Ee=Ts%16;Ee===0&&he===5&&zt++;let ye=Et();(ye!==jn||Ds)&&(jn=ye,Ds=!1,jt(ci[jn].pad,.012,ze));let Fe=ci[jn],$=1-sn;if(or.length){let vt=or.shift();xe(vt[0],vt[1],ze,vt[2]),vt[3]&&xe(vt[3],vt[1]*.5,ze+Qt,vt[2])}else if(Hi>0&&he<=2){Hi--;let vt=p(Math.floor(Wt*ki.length)+[0,1,0,2][wr++%4]-1,0,ki.length-1);xe(ki[vt],.05+.04*Wt,ze,1.1)}if(he===0)Ee%8===0&&Math.random()<.5&&xe(Fe.toene[Math.floor(Math.random()*4)],.04,ze,2.6);else if(he===1)Ee%8===0&&!Hi&&Math.random()<.5&&xe(Fe.toene[Math.floor(Math.random()*3)]-12,.04,ze,2.4);else if(he===2)Ee%4===0&&xe(Ee%8?69:57,.03+.05*Ft,ze,.9),Ee%8===0&&$e(33,.08+.1*Ft,ze,.8);else if(he===3||he===4){(Ee===0||Ee===8)&&$e(Fe.pad[0]<34?Fe.pad[0]+12:Fe.pad[0],.12+.012*kt,ze,1.4);let vt=he===4&&Le>.5&&Zt>.2;if(Zt>.06?vt||Ee%2===0:Ee%4===0&&Math.random()<.6){let In=wr++;xe(Fe.toene[[0,1,2,3,2,1][In%6]]+(he===4&&In%12>5?12:0),(.028+.03*Zt)*(1+.5*Le),ze,1)}he===4&&Ee%4===0&&$e(36,.05+.12*Le,ze,.5)}else{(Ee===0||Ee===8||Ee===14)&&$e(Fe.pad[0]+12,(Ee===14?.1:.16)*(.4+.6*$),ze,1.3),(Ee===0||Ee===8)&&Zt>.05&&$e(31,.16*Math.min(1,Zt*2)*$,ze,.22);let vt=wr++;if((Zt>.06?Ee%2===0:Ee%4===0)&&xe(Fe.toene[[0,2,1,3,2,1,3,2][vt%8]]+(vt%16>7?12:0),(.022+.03*Zt)*(.3+.7*$),ze,1.1),Ee===0||Ee===8){let In=Xi[jn];In&&xe(In[Math.max(0,zt-1)%2*2+(Ee?1:0)],.05*(.5+.5*$),ze,2.6,.03,3)}}Ts++}function hi(ze,Ee){if(cn+=ze,cn>.15){cn=0;let ye=he===0?240:he===1?240+420*Wt:he===2?700+500*Ft:he===3?900+150*kt:he===4?2100+1500*Le:500+2900*(1-.75*sn),Fe=he<=1?.6+.3*Wt:he===2?.95:he===3?.8+.04*kt:he===4?1.1+.2*Le:1.15-.45*sn;re.frequency.setTargetAtTime(ye+2400*vn,Ee,.4),ne([.1,.085,.075,.065].map($=>$*Fe),.6,Ee)}for(Es<Ee-.5&&(Es=Ee+.02);Es<Ee+.14;)on(Es),Es+=Qt}function Li(ze,Ee){let ye=he===4?d(.93,1,Le):0;if(oi-=ze,he===5){if(Si+=qn,Si>1e3&&oi<=0){Si=0,H=(H+1)%ai.length;let $=1-.7*sn;$e(ai[H][0]+12,.12*$,Ee,1.8),xe(ai[H][7]+12,.04*$,Ee,3,.08,3),vn=Math.max(vn,.25*$)}}else Si=0;he===5||he===3?(Ki+=qn,Ki>130&&(Ki=0,xe(xn[2+[0,2,1,3,2,4,3,5][yi++%8]]+12,(.018+.03*Zt)*(1-.6*sn)*(he===3?.7:1),Ee,1.8,.02,3))):Ki=0;let Fe=he<=2?Pn:he===3?kt>=5?Nt:kt>=2?qt:Pn:he===4?Wn:ai[H];if(Fe!==xn&&jt(Fe,.015,Ee),cn+=ze,cn>.12){cn=0;let $=he===2||he===4?1:.72+.6*Zt,vt=[.085,.075,.07,.06,.055,.05,.045,.04],In=vt.map(function($i,Mi){let fi=he===0?Mi<2?.5:0:he===1?Mi<2?.5+.3*Wt:p(Wt*7-(Mi-2),0,1)*.9:he===2?1+.15*Ft:he===3?1+.05*kt:he===4?(1.25+.35*Le)*(1-.75*ye):(1.2-.6*sn)*(Mi>5?.8:1);return $i*fi*$});ne(In,he===4?.25:.4,Ee);let Zn=he===0?200:he===1?200+700*Wt:he===2?950+400*Ft:he===3?1100+170*kt:he===4?(2400+2200*Le)*(1-.6*ye):600+2200*(1-.7*sn);re.frequency.setTargetAtTime(Zn*.6*(.8+.55*Zt)+1300*vn,Ee,he===4?.2:.35),ue.gain.setTargetAtTime(he===4?.3*Le*(1-ye):0,Ee,.2),le.frequency.setTargetAtTime(5+5*Le,Ee,.3),Ce.gain.setTargetAtTime(he===4?.02*Le*(1-ye):he===5?.005*(1-sn):0,Ee,.3)}he===4&&(bn-=ze,bn<=0&&(bn=.62-.36*Le,$e(33,(.06+.16*Le)*(1-ye),Ee,.28))),Yt-=ze,Yt<=0&&he!==4&&he!==2&&(Yt=he===5?2+Math.random()*3:3.5+Math.random()*4,xe(xn[3+Math.floor(Math.random()*5)]+12,(he===5?.028:.018)*(1-.5*sn),Ee,3.2,.12,3))}return{start:bt,laeuft:()=>dt&&!st,aus:()=>st,schalte(){st=!st;try{sessionStorage.setItem("lw-ton",st?"aus":"an")}catch{}return st?(b&&I.gain.setTargetAtTime(0,b.currentTime,.15),dt=!1):bt(),!st},takt(ze,Ee,ye,Fe,$){if(!dt||st)return;let vt=b.currentTime;Math.abs(($||0)-rt)>.02&&(rt=$||0,tn||I.gain.setTargetAtTime(St(),vt,2.2)),he=Fe?5:Ee<L.ideen[0]?0:Ee<L.ring[0]?1:Ee<L.zuend?2:Ee<L.linie?3:4,Ee<L.loesungen-.02?kt=0:Ee>=L.linie&&(kt=8),Ee<L.ideen[0]?Wt=0:Ee>=L.ring[0]&&(Wt=1),Le=d(L.linie,me,Ee),Ft=d(L.ring[0],L.zuend,Ee),sn=d(.84,.97,Ee);let In=Math.min(1,Math.abs(ye)*9);if(Zt+=(In-Zt)*(1-Math.exp(-ze*4)),vn*=Math.exp(-ze*.55),Me.gain.setTargetAtTime(In*(f?.06:.1),vt,.12),be.frequency.setTargetAtTime(350+In*1500,vt,.2),!Ht){let Zn=document.querySelector(".lw-weg");Ht=Math.max(4e3,(Zn?Zn.offsetHeight:0)-innerHeight)}qn=ui<0?0:Math.abs(Ee-ui)*Ht,ui=Ee,f?hi(ze,vt):Li(ze,vt)},ereignis(ze,Ee){if(!dt||st)return;let ye=b.currentTime;if(f)if(ze==="idee")Wt=p(Ee,0,1);else if(ze==="wunsch"){let Fe=p(Math.floor(Wt*ki.length),0,ki.length-1);rn(.05,ye,.035,"bandpass",2600,1,.003),xe(ki[Fe],.095,ye,2.2,.004),xe(ki[Fe]+7,.045,ye+.09,2.2)}else if(ze==="ring")Ds=!0,xe(69,.07,ye,3,.05),xe(76,.04,ye+.1,2.8,.05);else if(ze==="enger")rn(.035,ye,1,"bandpass",1400,.8,2.2);else if(ze==="zuenden2")he=3,kt=0,Ts=0,Es=ye+.03,Ds=!0,$e(34,.42,ye,2.4),$e(46,.2,ye,2),rn(.1,ye,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((Fe,$)=>xe(Fe,.07,ye+.035*$,3.4)),vn=.4;else if(ze==="muendung"){kt=Math.max(kt,Math.min(8,Ee+1)),Ds=!0;let Fe=ci[xi[kt]];xe(Fe.toene[3]+12,.055,ye,2.6,.02),$e(Fe.pad[0]<34?Fe.pad[0]+12:Fe.pad[0],.14,ye,1.6)}else if(ze==="bruch")he=5,zt=0,Ts=0,Es=ye+.03,Ds=!0,wr=0,$e(29,.5,ye,3.2),$e(41,.3,ye,2.8),rn(.12,ye,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((Fe,$)=>xe(Fe,.075,ye+.03*$,4.2)),vn=1;else if(ze==="bahn")or.length<4&&or.push([[65,67,69,72,74,77,81][Ee%7],.06,2.2]);else if(ze==="werk"){let Fe=ci[jn];$e(Fe.pad[0]+12,.25,ye,2.2),rn(.05,ye,2,"highpass",2500,.5,.25),Fe.toene.concat([Fe.toene[0]+12,Fe.toene[2]+12]).forEach(($,vt)=>xe($+12,.055,ye+.04*vt,3.6)),vn=.5}else ze==="welle"?or.length<3&&or.push([ci[jn].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):ze==="zuenden"?(xe(74,.09,ye,2.6),xe(81,.05,ye+.12,2.4)):ze==="funke"?(xe(62,.08,ye,2.6),xe(69,.06,ye+.14,2.6),xe(74,.05,ye+.28,2.8)):ze==="feld"?(xe(77,.04,ye,2.4),xe(81,.03,ye+.12,2.4)):ze==="tipp"&&xe([72,74,77,79,81,84][Ee%6],.018,ye,.7);else if(ze==="idee")Wt=p(Ee,0,1);else if(ze==="wunsch"){let Fe=V[p(Math.floor(Wt*V.length),0,V.length-1)];rn(.05,ye,.035,"bandpass",2600,1,.003),xe(Fe,.09,ye,2.6,.006,3),xe(Fe+7,.04,ye+.08,2.4,.01,3),G.gain.setTargetAtTime(1.18,ye,.03),G.gain.setTargetAtTime(1,ye+.09,.22)}else ze==="ring"?(xe(69,.05,ye,3.6,.45,2.5),xe(76,.03,ye+.1,3.4,.5,2.5)):ze==="enger"?rn(.05,ye,1,"bandpass",1400,.8,2.2):ze==="zuenden2"?($e(26,.5,ye,2.6),$e(38,.3,ye,2.2),rn(.14,ye,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((Fe,$)=>xe(Fe,.05,ye+.02*$,4,.15,2.5)),vn=.5):ze==="muendung"?(kt=Math.max(kt,Math.min(8,Ee+1)),xe([62,64,66,69,71,74,76,78][Ee%8],.055,ye,3.2,.18,2.5),$e(38,.1,ye,1.6)):ze==="bruch"?(he=5,H=0,Be=0,$e(26,.6,ye,3.6),$e(38,.35,ye,3.2),rn(.07,ye,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Fe,$)=>xe(Fe,.05,ye+.015*$,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(Fe=>xe(Fe[0],.075,ye+Fe[1],Fe[2],.07,3.5)),vn=1):ze==="bahn"?(H=[0,2,1,3,0,2,3][Ee%7],oi=2.5,Si=0,$e(ai[H][0]+12,.16,ye,2),rn(.03,ye,1.2,"highpass",2200,.5,.15),xe([62,66,69,74,78,81,86][Ee%7],.06,ye,2.8,.05,3),xe(ai[H][5]+12,.035,ye+.12,2.6,.05,3),vn=Math.max(vn,.4)):ze==="werk"?(H=0,oi=4,Si=0,$e(26,.42,ye,3),$e(38,.3,ye,2.6),rn(.05,ye,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Fe,$)=>xe(Fe,.045,ye+.015*$,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(Fe=>xe(Fe[0],.06,ye+Fe[1],Fe[2],.07,3.5)),vn=.8):ze==="welle"?xe(xn[4+Math.floor(Math.random()*4)]+12,.035,ye,2.6,.06,2.5):ze==="zuenden"?(xe(74,.06,ye,2.8,.02,3),xe(81,.03,ye+.1,2.6,.02,3)):ze==="funke"?(xe(62,.05,ye,3,.05,3),xe(69,.04,ye+.15,3,.05,3),xe(74,.035,ye+.3,3,.05,3)):ze==="feld"?(xe(74,.03,ye,2.4,.03,3),xe(81,.02,ye+.12,2.4,.03,3)):ze==="tipp"&&xe([74,76,78,81,83,86][Ee%6],.014,ye,.7,.02,2.5)},ducke(ze){tn=ze,b&&dt&&I.gain.setTargetAtTime(St(),b.currentTime,ze?.25:.8)},pegel(){if(!Z)return 0;let ze=new Float32Array(Z.fftSize);Z.getFloatTimeDomainData(ze);let Ee=0;for(let ye=0;ye<ze.length;ye++)Ee+=ze[ye]*ze[ye];return Math.sqrt(Ee/ze.length)},zustand(){return b?b.state:"keiner"},leiser(){return rt},stille(ze){Math.abs(ze-Ke)<.01||(Ke=ze,b&&dt&&!tn&&I.gain.setTargetAtTime(St(),b.currentTime,.6))},stilleWert(){return Ke}}}let mn=r==="p"||r==="q"?jg(r):(function(c){let f=null,_,b,I,q,Z=[],G,re,le=!1,ue=!1,Me=!1,be=0,Ce=0,Ne=0,at=0,st=1.5;try{le=sessionStorage.getItem("lw-ton")==="aus"}catch{}let dt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],tn=c==="x"||c==="y",rt=c==="v"||c==="w"||tn,Ke=c==="z"||c==="zz",qe=c==="zz",St=/^z[1-4]$/.test(c),wt=St?+c[1]:0,he=c==="x"||Ke?"t":c==="y"?"w":St?["t","u","w","v"][wt-1]:c,Wt=c==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:c==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:he==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:he==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:he==="t"?[dt[2],dt[3],dt[0],dt[1]]:he==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:dt,kt=he==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:he==="u"||he==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Le=he==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:he==="u"||he==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],Ft=he==="t"?41:he==="w"?40:38,sn=he==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:he==="u"||he==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Zt=1,cn=0,vn=null,$n=-1,ci=null,xi=null,_i=0,Xi=c==="s"||c==="t"||c==="u"||rt||Ke||St,ki=c==="r"||Xi,Qt=1,Es=.55,Ts=0,jn=()=>le||Me?0:Es*(1-.8*be)*(1-.85*Ts)*(1-.75*_i),Ds={};function Hi(g,y){let m=g+"/"+(y||0);if(Ds[m])return Ds[m];let w=Math.floor(f.sampleRate*g),E=Ds[m]=f.createBuffer(2,w,f.sampleRate);for(let A=0;A<2;A++){let F=E.getChannelData(A);for(let k=0;k<w;k++)F[k]=(Math.random()*2-1)*(y?Math.pow(1-k/w,y):1)}return E}function wr(){let g=window.AudioContext||window.webkitAudioContext;if(!g)return!1;f=(function(){try{return new g(l?{latencyHint:"playback"}:{})}catch{return new g}})(),_=f.createGain(),_.gain.value=0;let y=f.createDynamicsCompressor();y.threshold.value=-16,y.ratio.value=4,y.attack.value=.01,y.release.value=.3,q=f.createAnalyser(),q.fftSize=1024,_.connect(y),y.connect(q),q.connect(f.destination),I=f.createConvolver(),I.buffer=Hi(l?2.4:3.8,2.6);let m=f.createGain();m.gain.value=.6,I.connect(m),m.connect(_),b=f.createBiquadFilter(),b.type="lowpass",b.frequency.value=230,b.Q.value=.5,b.connect(_),b.connect(I),Wt[0].forEach(function(E,A){let F=f.createGain();F.gain.value=0,F.connect(b);let k=[-7,6].map(function(Se){let ge=f.createOscillator();return ge.type="sawtooth",ge.frequency.value=E,ge.detune.value=Se+(A-2)*1.5,ge.connect(F),ge.start(),ge}),Y=f.createOscillator(),j=f.createGain();Y.frequency.value=.05+A*.023,j.gain.value=.012,Y.connect(j),j.connect(F.gain),Y.start(),Z.push({g:F,os:k})});let w=f.createBufferSource();return w.buffer=Hi(2,0),w.loop=!0,re=f.createBiquadFilter(),re.type="bandpass",re.frequency.value=500,re.Q.value=.7,G=f.createGain(),G.gain.value=0,w.connect(re),re.connect(G),G.connect(_),G.connect(I),w.start(),vn=Hi(.05,1.5),ki&&(ci=Hi(.3,2),xi=Hi(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(E=>Hi(E[0],E[1])),!0}function zt(g,y,m,w,E){if(!ue||le)return;let A=f.currentTime+(m||0),F=w||2.4;g*=Qt;let k=f.createGain();k.gain.setValueAtTime(0,A),k.gain.linearRampToValueAtTime(y,A+.008),k.gain.exponentialRampToValueAtTime(1e-4,A+F);let Y=f.createOscillator();Y.type="sine",Y.frequency.value=g,Y.connect(k);let j=f.createOscillator(),Se=f.createGain();j.type="sine",j.frequency.value=g*2.76,Se.gain.value=.22,j.connect(Se),Se.connect(k);let ge=k;E&&(ge=f.createGain(),k.connect(ge),E.push({g:ge,von:A,bis:A+F}));let O=ge;if(f.createStereoPanner){let pt=f.createStereoPanner();pt.pan.value=Math.random()*1.4-.7,ge.connect(pt),O=pt}let De=f.createGain();De.gain.value=.45,O.connect(De),De.connect(_),O.connect(I),Y.start(A),j.start(A),Y.stop(A+F+.1),j.stop(A+F+.1)}function or(g,y){if(!ue||le)return;let m=f.currentTime;zt(g,y,0,1.1),g<900&&zt(g*2,y*.5,0,.8);let w=f.createBufferSource(),E=f.createBiquadFilter(),A=f.createGain();w.buffer=vn,E.type="bandpass",E.frequency.value=2600,E.Q.value=1,A.gain.setValueAtTime(y*1.1,m),A.gain.exponentialRampToValueAtTime(1e-4,m+.04),w.connect(E),E.connect(A),A.connect(_),w.start(m)}let Pn=g=>440*Math.pow(2,(g-69)/12)*Qt,qt=g=>Math.max(f.currentTime,g||0),Nt=St?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][wt-1]:he==="v"?[43,40,36,38]:he==="w"?[45,49,50,52]:he==="t"?[41,36,38,34]:he==="u"?[38,36,43,45]:[38,34,41,36],Wn=[38,41,43,45],ai=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],V=60/(St?[92,100,112,76][wt-1]:he==="u"?104:he==="w"?80:92)/2,H=0,Be=0,bn=0,Yt=0,ui=0,Ht=0,qn=0,Si=-1,Ki=0,yi=0,oi=0,xn=0,ei=0,jt=-1,ne=-1,xe=0,$e=0,rn=0,bt=0,Et=0,on=0,hi=0,Li=0,ze=0,Ee=[],ye=!1;function Fe(g,y){Ne=g;let m=qt(y);Z.forEach((w,E)=>w.os.forEach(function(A){A.frequency.cancelScheduledValues(m),A.frequency.setTargetAtTime(Wt[g][E]*Qt,m,.04)}))}function $(g,y,m,w,E,A){if(Ee.length>40){let pt=f?f.currentTime:0;Ee=Ee.filter(dn=>dn.bis>pt)}if(!ue||le||!(y>0))return;y*=2.8;let F=qt(m),k=Pn(g),Y=E||.07,j=Math.max(.2,w||1.2),Se=f.createGain();Se.gain.setValueAtTime(1e-4,F),Se.gain.linearRampToValueAtTime(y,F+Y),Se.gain.setTargetAtTime(y*.7,F+Y,.35),Se.gain.setTargetAtTime(1e-4,F+j,.18);let ge=f.createBiquadFilter();ge.type="lowpass",ge.Q.value=.4,ge.frequency.value=Math.min(A?3200:2400,k*(A||3.2)),ge.connect(Se),[[k,"sawtooth",.5],[k,"triangle",.6],[k/2,"triangle",.45]].forEach(function(pt){let dn=f.createOscillator(),Tn=f.createGain();dn.type=pt[1],dn.frequency.value=pt[0],Tn.gain.value=pt[2],dn.connect(Tn),Tn.connect(ge),dn.start(F),dn.stop(F+j+1.3)});let O=f.createGain();Se.connect(O),Ee.push({g:O,von:F,bis:F+j+1.4});let De=f.createGain();De.gain.value=.5,O.connect(De),De.connect(_),O.connect(I)}function vt(g){Ee.forEach(y=>{y.bis>g&&y.g.gain.setTargetAtTime(0,g,.045)}),Ee=[]}let In=l?.45:.25,Zn=[],$i=0,Mi=-9;function fi(g,y,m){if(!(y<f.currentTime+.03)&&(Zn.push({g,von:y,bis:m}),Zn.length>120)){let w=f.currentTime;Zn=Zn.filter(E=>E.von>w)}}function fn(g){Zn.forEach(function(y){y.von>g+.012&&(y.g.gain.cancelScheduledValues(g),y.g.gain.setValueAtTime(0,g))}),Zn=[],Ee=Ee.filter(function(y){return y.von>g+.012?(y.g.gain.cancelScheduledValues(g),y.g.gain.setValueAtTime(0,g),!1):!0})}function Er(g){for(bt<g-.5&&(bt=g+.02);bt<g-.06;)Et%8===0&&(Et>>3)%4===0&&on++,Et++,bt+=V;for(;bt<g+In;)(St?c1:Ke?e1:tn?Jv:rt?Yv:c==="t"?Gv:c==="u"?qv:kv)(bt),bt+=V}function ce(g,y,m){if(!ue||le||!(y>0))return;y*=1.3;let w=qt(m),E=Pn(g),A=f.createOscillator(),F=f.createOscillator(),k=f.createGain(),Y=f.createGain();A.type="sine",A.frequency.value=E,F.type="sine",F.frequency.value=E*2,k.gain.value=.5,F.connect(k),k.connect(Y),A.connect(Y),Y.gain.setValueAtTime(1e-4,w),Y.gain.exponentialRampToValueAtTime(y,w+.005),Y.gain.exponentialRampToValueAtTime(1e-4,w+1.1);let j=f.createGain();j.gain.value=.4,Y.connect(_),Y.connect(j),j.connect(I),A.start(w),F.start(w),A.stop(w+1.2),F.stop(w+1.2);let Se=f.createBufferSource(),ge=f.createBiquadFilter(),O=f.createGain();Se.buffer=ci,ge.type="lowpass",ge.frequency.value=260,ge.Q.value=.7,O.gain.setValueAtTime(y*1.2,w),O.gain.exponentialRampToValueAtTime(1e-4,w+.22),Se.connect(ge),ge.connect(O),O.connect(_),Se.start(w),fi(Y,w,w+1.2),fi(O,w,w+.3)}function yt(g,y,m){if(!ue||le||!(y>0))return;y*=2.6;let w=qt(m),E=Pn(g),A=f.createGain(),F=f.createBiquadFilter();A.gain.setValueAtTime(1e-4,w),A.gain.exponentialRampToValueAtTime(y,w+.01),A.gain.exponentialRampToValueAtTime(1e-4,w+.24),F.type="lowpass",F.frequency.value=1e3,F.Q.value=.5,F.connect(A),[[E,.6],[E*2,.3]].forEach(function(Y){let j=f.createOscillator(),Se=f.createGain();j.type="sawtooth",j.frequency.value=Y[0],Se.gain.value=Y[1],j.connect(Se),Se.connect(F),j.start(w),j.stop(w+.3)});let k=f.createGain();k.gain.value=.6,A.connect(k),k.connect(_),A.connect(I),fi(A,w,w+.3)}function Bn(g,y){if(!ue||le||!(g>0))return;let m=qt(y),w=f.createBufferSource(),E=f.createBiquadFilter(),A=f.createGain();w.buffer=vn,E.type="bandpass",E.frequency.value=1500,E.Q.value=.6,A.gain.setValueAtTime(g,m),A.gain.exponentialRampToValueAtTime(1e-4,m+.045),w.connect(E),E.connect(A),A.connect(_),A.connect(I),w.start(m),fi(A,m,m+.1)}function Us(g,y,m){if(!ue||le)return;let w=qt(y),E=f.createBufferSource(),A=f.createBiquadFilter(),F=f.createGain();E.buffer=xi,E.loop=!0,A.type="bandpass",A.frequency.value=2600,A.Q.value=.4,F.gain.setValueAtTime(1e-4,w),F.gain.exponentialRampToValueAtTime(g,w+m),F.gain.exponentialRampToValueAtTime(1e-4,w+m+.08),E.connect(A),A.connect(F),F.connect(_),F.connect(I),E.start(w),E.stop(w+m+.2)}function Ji(g,y,m,w,E,A,F){(F||ai)[g].forEach(function(k){$(k[0],w,y+k[1]*m,k[2]*m*.95),A&&$(k[0]-12,w*.55,y+k[1]*m,k[2]*m*.95,.06,4.2),E&&zt(Pn(k[0]+12)/Qt,w*.5,Math.max(0,y+k[1]*m-f.currentTime),2.2,Ee)})}function Ml(g,y,m,w,E,A){if(!Ki){let ge=document.querySelector(".lw-weg");Ki=Math.max(4e3,(ge?ge.offsetHeight:0)-innerHeight)}let F=Si<0?0:y-Si,k=Math.abs(F)*Ki,Y=F>0;Si=y,qn=y,H=w?5:y<L.ideen[0]?0:y<L.ring[0]?1:y<L.zuend?2:y<L.linie?3:4,y<L.loesungen-.02?Be=0:y>=L.linie&&(Be=8),y<L.ideen[0]?cn=0:y>=L.ring[0]&&(cn=1),bn=H===4?p((y-L.linie)/(me-L.linie),0,1):0,Yt=d(.84,.97,y),ui+=(A-ui)*(1-Math.exp(-g*4));let j=Math.min(1,ui*1.6);Ht+=(j-Ht)*(1-Math.exp(-g*(j>Ht?5:.7))),Xi&&E<hi&&(Ht=Math.max(Ht,.7));let Se=H===4&&!Xi?d(.93,.985,bn):0;(Math.abs(Se-_i)>.03||Se===0!=(_i===0))&&(_i=Se,Me||_.gain.setTargetAtTime(jn(),E,.08)),c==="r"?Ov(k,Y,E):Er(E)}function Ov(g,y,m){if(H===0||H===2)Ne!==0&&m>$e&&Fe(0),xe=0;else if(H===1){let E=Math.min(3,Math.floor(cn*4));E!==xe&&(xe=E,Fe(E),y&&($(Nt[E]+12,.05,0,2.8,.25),ce(Nt[E],.12)))}let w=-1;if(H===4&&bn<.93&&(w=Math.min(31,Math.floor(bn/.93*32))),w!==jt){if(w>=0&&y&&m-ei>.05){ei=m;let E=w>>3;E!==ne&&(ne=E,Fe([0,2,1,0][E]),$([69,72,74,76][E],.06+.012*E,0,2.4,.12),ce(Wn[E],.22+.06*E)),yt(Wn[E]+(w%2?12:0),(.05+.05*bn)*(w%4===0?1.3:1)),w%4===2&&ce(Wn[E],.08+.12*bn),w===26&&Us(.05,0,1.2)}jt=w}if(H!==4&&(ne=-1),(H===3||H===5)&&m>$e){yi+=g;let E=H===3?115:95*(1+1.5*Yt);if(yi>=E&&(yi=0,m-ei>.07)){ei=m;let A=oi%16,F=1-.65*Yt;H===5&&A===0&&oi>0&&(xn=(xn+1)%4,Fe(xn),ce(Nt[xn],.2*F),Yt<.3&&m-rn>1.7&&(rn=m,Ji(xn,m+.02,.36,.06,!1))),yt(Nt[Ne]+[0,12,7,12][A%4],H===3?.03+.03*ui:(.035+.045*ui)*F),oi++}}else yi=0}function kv(g){let y=Et%8,m=(Et>>3)%4;y===0&&m===0&&on++;let w=H===0||H===2||H===4&&bn>.55,E=w?0:m,A=Nt[E],F=Ht,k=1-.7*Yt;if(y===0&&E!==Ne&&Fe(E,g),H===0)y===0&&ce(38,.04,g);else if(H===1)y===0&&(ce(A,.07+.1*F,g),$(A+12,.023+.016*cn,g,V*7,.3)),F>.12&&yt(A+(y%2?12:0),.02+.035*F,g);else if(H===2){let Y=d(L.ring[0],L.zuend,qn);y%2===0&&ce(y%4?45:38,.06+.2*Y,g),yt(38+(y%2?12:0),.03+.05*Y,g),y===0&&$(57,.04+.03*Y,g,V*7,.2)}else if(H===3)y===0?ce(A,.16+.1*F,g):y===4&&ce(A,.07+.06*F,g),yt(A+(y%2?12:0),.03+.04*F,g),y===0&&Be>=[1,3,5,7][m]&&Ji(m,g,V*2,.05+.03*F+.004*Be,Be>=7);else if(H===4){let Y=bn;if(_i<.5){y===0||y===4||Y>.5&&(y===3||y===6)?ce(A,(y===0?.2:.12)+.14*Y,g):Y>.72&&ce(38,.05+.5*(Y-.72),g),Y>.84&&ce(38,.04+.45*(Y-.72),g+V/2),yt(A+(y%2?12:0),.045+.05*Y,g),Y>.3&&(Bn(.012+.035*Y,g),Bn(.008+.025*Y,g+V/2));let j=Math.min(3,Math.floor(Y*4));if(j!==ne||y===0&&g-ze>V*3.5){let Se=j!==ne;ne=j,ze=g,$([69,72,74,76][j],.06+.04*Y,g,V*(Se&&y?5:7.5),.1),j===3&&($(64,.05,g,V*7.5,.12),$(57,.05,g,V*7.5,.12))}}}else{let Y=(.25+.75*F)*k,j=[.4,0,0,.16,.28,0,.2,0][y],Se=on===1&&ye,ge=Math.abs(g-Mi)>.05;j&&ge&&(Yt<.6||y===0)&&ce(A,j*Y,g),Se&&y===0&&ce(A-12,.19*Y,g),Yt<.6&&ge&&yt(A+(y%2?12:0),(.03+.05*F)*k,g),y===0&&(on%2===1&&Yt<.5?Ji(m,g,V*2,(.05+.05*F)*k,!0,Se):$(A+24,(.035+.02*F)*k,g,V*7.5,.25)),on%2===0&&(y===2||y===5)&&Yt<.6&&zt(kt[4+Et*3%6],.03*Y,Math.max(0,g-f.currentTime),2)}H!==4&&(ne=-1),Et++}let Ea=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],qc=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],Hv=[69,67,74,76],Vv=[[66,67,71,74],[69,72,74,76]],Xc=[0,7,12,0,7,12,0,7],ad=[1.4,.8,.85,1.25,.8,.85,1.25,.8],Zc=0;function od(g){let y=Math.max(g,bt);for(;y-V>g+.01;)y-=V;if(y-Li>V*.9){Li=y;let m=Nt[Ne]||Nt[0];ce(m>46?m-12:m,.14,y),yt(m+12,.07,y)}}function Fs(g,y){let m=f.createBufferSource(),w=f.createBiquadFilter(),E=f.createGain();m.buffer=Hi(1.3,1.8),w.type="highpass",w.frequency.value=3200,w.Q.value=.5,E.gain.setValueAtTime(1e-4,g),E.gain.exponentialRampToValueAtTime(y,g+.03),E.gain.exponentialRampToValueAtTime(1e-4,g+1.25),m.connect(w),w.connect(E),E.connect(_),E.connect(I),m.start(g)}function Gv(g){let y=Et%8,m=(Et>>3)%4;y===0&&m===0&&on++,Qt!==1&&H!==5&&y===0&&(Qt=1,Ne=-1);let w=H===0||H===2?0:H===4&&bn>.55?1:m,E=Nt[w],A=Ht,F=1-.7*Yt;if(y===0&&w!==Ne&&Fe(w,g),H===0)y===0&&ce(41,.04,g);else if(H===1)y===0&&(ce(E,.07+.1*A,g),$(E+12,.023+.016*cn,g,V*7,.3),$(E+19,.011+.01*cn,g,V*7,.4)),A>.12&&yt(E+(y%2?12:0),.02+.035*A,g);else if(H===2){let k=d(L.ring[0],L.zuend,qn);y%2===0&&ce(y%4?36:41,.06+.2*k,g),yt(41+(y%2?12:0),.03+.05*k,g),y===0&&$(60,.04+.03*k,g,V*7,.2)}else if(H===3)y===0?ce(E,.16+.1*A,g):y===4&&ce(E,.07+.06*A,g),yt(E+[0,12,7,12][y%4],.03+.04*A,g),y===0&&Be>=[1,3,5,7][m]&&Ji(m,g,V*2,.05+.03*A+.004*Be,Be>=7,!1,Ea);else if(H===4){let k=bn;y===0||y===4||k>.5&&(y===3||y===6)?ce(E,(y===0?.2:.12)+.14*k,g):k>.72&&ce(36,.05+.5*(k-.72),g),k>.84&&ce(36,.04+.45*(k-.72),g+V/2),yt(E+(y%2?12:0),.045+.05*k,g),k>.3&&(Bn(.012+.035*k,g),Bn(.008+.025*k,g+V/2));let Y=Math.min(3,Math.floor(k*4));if(Y!==ne||y===0&&g-ze>V*3.5){let j=Y!==ne;ne=Y,ze=g,$([67,72,74,76][Y],.06+.04*k,g,V*(j&&y?5:7.5),.1),Y===3&&($(72,.042,g,V*7.5,.12),$(67,.042,g,V*7.5,.12),$(60,.036,g,V*7.5,.12))}}else{let k=(.25+.75*A)*F,Y=[.42,0,0,.14,.28,0,.2,.1][y],j=on===1&&ye,Se=on%2===1;Y&&(Yt<.6||y===0)&&ce(E,Y*k,g),j&&y===0&&ce(E-12,.19*k,g),Yt<.6&&yt(E+[0,12,7,12][y%4],(.03+.05*A)*F,g),y===0&&(Yt<.5?($(E+12,(.026+.02*A)*F,g,V*7.5,.2,4.5),Ji(m,g,V*2,(.05+.05*A)*F,Se||j,!Se||j,Se?Ea:qc)):$(E+24,(.035+.02*A)*F,g,V*7.5,.25))}H!==4&&(ne=-1),Et++}function Wv(g,y,m){let w=V*2;if(g==="ring")$(48,.05,0,3.2,.3),$(55,.04,0,3.2,.3),ce(48,.22);else if(g==="muendung")Be=Math.max(Be,Math.min(8,y+1)),od(m);else if(g==="zuenden2")Qt=1,fn(m),Be=0,H=3,Et=0,bt=m+.03,ce(29,.28),Ji(0,m+.04,w,.08,!0,!1,Ea);else if(g==="bruch"){let E=m+2*w;Qt=1,fn(m),vt(m),H=5,Et=0,on=0,ye=!0,bt=E,Ht=Math.max(Ht,.8),hi=E+8*w,ne=-1,_i=0,Me||_.gain.setTargetAtTime(jn(),m,.015),Fe(0,m),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(A=>$(A[0],A[1],m+.015,w*2.3,.045,A[2])),ce(41,.3,m+.015),ce(41,.15,m+w),yt(41,.07,m+w),ce(48,.2,m+1.5*w),yt(48,.08,m+1.5*w),ce(48,.25,m+1.75*w),yt(53,.09,m+1.75*w),Us(.035,m+.9*w,1.05*w)}else if(g==="werk"){let E=m+2*w;fn(m),vt(m),Qt=y?Math.pow(2,2/12):1,Et=0,on=0,ye=!0,bt=E,Ht=Math.max(Ht,.7),hi=E+8*w,Fe(0,m),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(A=>$(A[0],A[1],m+.012,w*2.2,.04,A[2])),ce(41,.4,m+.012),ce(29,.2,m+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(A=>zt(Pn(A[0])/Qt,A[1],.015,4.5)),Fs(m,.06),ce(36,.14,m+w),ce(36,.19,m+1.5*w),yt(48,.07,m+1.5*w),ce(36,.25,m+1.75*w),yt(48,.09,m+1.75*w),Us(.03,m+.9*w,1.05*w)}}function qv(g){let y=Et%8,m=(Et>>3)%4;y===0&&m===0&&on++;let w=H===0||H===2||H===4&&bn>.55,E=w?0:m,A=Nt[E],F=Ht,k=1-.7*Yt,Y=y===0||y===3||y===6;if(y===0&&E!==Ne&&Fe(E,g),H===0)y===0&&ce(38,.04,g);else if(H===1)y===0&&(ce(A,.07+.1*F,g),$(A+12,.022+.015*cn,g,V*7,.3),$(A+19,.013+.012*cn,g,V*7,.4)),F>.12&&Qr(A,.018+.03*F,g,y);else if(H===2){let j=d(L.ring[0],L.zuend,qn);Y&&ce(38,.06+.2*j,g),Qr(38,.03+.045*j,g,y),y===0&&($(57,.04+.03*j,g,V*7,.2),$(50,.03+.02*j,g,V*7,.2))}else if(H===3){if(y===0?ce(A,.16+.1*F,g):Y&&ce(A,.06+.06*F,g),Qr(A,.028+.038*F,g,y,Be>=5),y===0&&Be>=[1,3,5,7][m]){let j=Hv[m];$(j,.045+.03*F+.004*Be,g,V*7.5,.2,4),$(j-12,.03+.015*F,g,V*7.5,.25,4),Be>=7&&zt(Pn(j+12)/Qt,.03,Math.max(0,g-f.currentTime),2.6,Ee)}}else if(H===4){let j=bn;Y?ce(A,(y===0?.2:.11)+.14*j,g):j>.72&&ce(38,.05+.5*(j-.72),g),j>.84&&ce(38,.04+.45*(j-.72),g+V/2),Qr(A,.04+.045*j,g,y,j>.4),j>.3&&(Bn(.012+.035*j,g),Bn(.008+.025*j,g+V/2));let Se=Math.min(3,Math.floor(j*4));if(Se!==ne||y===0&&g-ze>V*3.5){let ge=Se!==ne;ne=Se,ze=g,$([69,71,74,76][Se],.06+.04*j,g,V*(ge&&y?5:7.5),.1),Se===3&&($(69,.05,g,V*7.5,.12),$(62,.05,g,V*7.5,.12))}}else{let j=(.25+.75*F)*k,Se=[.44,0,0,.24,0,0,.3,0][y],ge=on===1&&ye,O=ge||Zc>0;if(Se&&(Yt<.6||y===0)&&ce(A,Se*j,g),y===0&&(ge||F>.5)&&ce(A-12,.17*j,g),Yt<.6&&(Qr(A,(.03+.045*F)*k,g,y,O||F>.35),F>.3&&y%2&&Bn(.008+.02*F,g)),y===0){let De=Vv[(on+1)%2][m],pt=(.05+.045*F)*k;Yt<.5?($(De,pt,g,V*7.6,.16,4),$(De-12,pt*.6,g,V*7.6,.2,4.2),$(A+12,pt*.5,g,V*7.6,.25,4.5),(O||on%2===0)&&zt(Pn(De+12)/Qt,pt*.5,Math.max(0,g-f.currentTime),3,Ee)):$(A+24,(.035+.02*F)*k,g,V*7.5,.25)}}H!==4&&(ne=-1),Et++}function Xv(g,y,m){let w=V*2;if(g==="ring")$(45,.05,0,3.2,.3),$(52,.04,0,3.2,.3),ce(45,.22);else if(g==="muendung")Be=Math.max(Be,Math.min(8,y+1)),od(m);else if(g==="zuenden2")fn(m),Be=0,H=3,Et=0,bt=m+.03,Zc=0,ce(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(E=>$(E[0],E[1],m+.04,w*3.4,.08,4));else if(g==="bruch"){let E=m+2*w;fn(m),vt(m),H=5,Et=0,on=0,ye=!0,Zc=0,bt=E,Ht=Math.max(Ht,.8),hi=E+8*w,ne=-1,_i=0,Me||_.gain.setTargetAtTime(jn(),m,.015),Fe(0,m),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(A=>$(A[0],A[1],m+.015,w*2.3,.045,A[2])),ce(38,.3,m+.015),yt(50,.06,m+w),yt(57,.075,m+1.5*w),yt(62,.09,m+1.75*w),Bn(.03,m+1.5*w),Bn(.04,m+1.75*w),Us(.035,m+.9*w,1.05*w)}else if(g==="werk"){let E=m+2*w;fn(m),vt(m),Et=0,on=0,ye=!0,Zc=y?1:0,bt=E,Ht=Math.max(Ht,.7),hi=E+8*w,Fe(0,m),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(A=>$(A[0],A[1],m+.012,w*2.6,.03,A[2])),ce(38,.42,m+.012),ce(26,.24,m+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(A=>zt(Pn(A[0])/Qt,A[1],.015,5)),Fs(m,.055),Bn(.025,m+1.5*w),Bn(.035,m+1.75*w),Us(.03,m+.8*w,1.15*w)}}let Yn=rt?c==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;Yn&&!Yn.episch&&(Yn.episch=Yn.sanft);let Gm=L.werk1[0]+.68*(L.werk1[1]-L.werk1[0]),Wm=L.werk2[0]+.68*(L.werk2[1]-L.werk2[0]),Jn=0,Qi=g=>g>46?g-12:g,Zv=g=>g.map(y=>[y[0]-12,y[1],y[2]]);function ld(){let g=qn;if(g<L.werk1[0]-.01?Jn=0:g>L.werk2[1]+.012?Jn=2:g>L.werk1[1]+.012?Jn=g<L.werk2[0]-.01?1:Math.max(1,Jn):Jn=Math.min(1,Jn),H<2)return{m:H,e:0};if(H<4)return{m:2,e:0};if(H===4)return{m:3,e:bn,halt:bn>.86};if(Jn===0){let y=p((g-me)/(Gm-me),0,1);return{m:4,e:.4+.6*y,halt:y>.9}}if(Jn===1){let y=p((g-L.werk1[2])/(Wm-L.werk1[2]),0,1);return y>.08?{m:4,e:.4+.56*y,halt:y>.82}:{m:5,e:0}}return{m:5,e:0}}function us(g,y,m,w){if(Ee.length>60){let ge=f?f.currentTime:0;Ee=Ee.filter(O=>O.bis>ge)}if(!ue||le||!(y>0))return;y*=2.2;let E=qt(m),A=Pn(g),F=Math.max(.3,w||1.2),k=f.createGain(),Y=f.createBiquadFilter();k.gain.setValueAtTime(1e-4,E),k.gain.linearRampToValueAtTime(y,E+.014),k.gain.setTargetAtTime(y*.28,E+.014,.32),k.gain.setTargetAtTime(1e-4,E+F,.22),Y.type="lowpass",Y.Q.value=.3,Y.frequency.value=Math.min(1900,A*3.6),Y.connect(k),[[A,"triangle",.75],[A,"sine",.4],[A*2,"sine",.16]].forEach(function(ge){let O=f.createOscillator(),De=f.createGain();O.type=ge[1],O.frequency.value=ge[0],De.gain.value=ge[2],O.connect(De),De.connect(Y),O.start(E),O.stop(E+F+1.4)});let j=f.createGain();k.connect(j),Ee.push({g:j,von:E,bis:E+F+1.4});let Se=f.createGain();Se.gain.value=.55,j.connect(Se),Se.connect(_),j.connect(I)}function ps(g,y,m,w,E,A,F){let k=V*2;g.forEach(function(Y){let j=y+Y[1]*k,Se=Y[2]*k*.95;w===1?us(Y[0],m,j,Se+.4):$(Y[0],m,j,Se,.07,F),E&&$(Y[0]-12,m*E,j,Se,.06,4.2),A&&zt(Pn(Y[0]+12)/Qt,m*A,Math.max(0,j-f.currentTime),2.2,Ee)})}function Yv(g){let y=Et%8,m=(Et>>3)%8,w=m%4;y===0&&m===0&&on++;let E=ld(),A=Ht,F=1-.7*Yt,k=c==="v",Y=H===5?Yn.hub:1;Qt!==Y&&y===0&&(Qt=Y,Ne=-1);let j=E.m<2?0:E.halt?Yn.dom:(E.m===4||E.m===3&&E.e>.6?Yn.epischF:Yn.sanftF)[w],Se=Nt[j],ge=Qi(Se);if(y===0&&j!==Ne&&Fe(j,g),y===0){let O=E.m<2?1:E.m===2?.85:E.m===3?.9+.25*E.e:E.m===4?.6+.55*E.e:.42;Math.abs(O-Zt)>.04&&(Zt=O,As(E.m===5?.5:1.1))}if(E.m===0)y===0&&ce(ge,.04,g);else if(E.m===1)y===0&&(ce(ge,.06+.08*A,g),$(Se+12,.02+.014*cn,g,V*7,.3),$(Se+19,.01+.01*cn,g,V*7,.4));else if(E.m===2||E.m===5){let O=E.m===2&&H===3,De=E.m===5?.5*F:H===2?1.1:.74+.035*Be,pt=(.5+.5*A)*De;y===0&&($(Se+12,.022*pt,g,V*7.6,.3,3.6),O&&ce(ge,(.05+.07*A)*De,g),k?ps(Yn.sanft[m],g,(.044+.03*A)*De,0,0,O&&Be>=4?.4:0,3.2):ps(Yn.sanft[m],g,(.052+.03*A)*De,1,0,0)),k?(A>.1||O)&&yt(Se+[0,7,12,7,12,7,12,7][y],(.012+.028*A)*De,g):(y%2===0&&Yn.tasten[j].forEach(dn=>us(dn,(.014+.012*A)*De*(y===0?1.2:.85),g,V*1.8)),O&&Be>=4&&A>.1&&yt(Se+(y%2?12:0),(.008+.02*A)*De,g))}else if(E.m===3){let O=E.e,De=(.5+.5*A)*(1.15+.5*O),pt=1-d(.15,.55,O);y===0||y===4||O>.6&&(y===3||y===6)?ce(ge,((y===0?.1:.06)+.16*O)*De,g):E.halt&&ce(ge,(.05+.5*(O-.72))*De,g),O>.93&&ce(ge,(.04+.45*(O-.72))*De,g+V/2),yt(Se+(y%2?12:0),(.028+.06*O)*De,g),O>.5&&(Bn((.008+.03*O)*De,g),O>.8&&Bn((.006+.02*O)*De,g+V/2)),!k&&y%2===0&&!E.halt&&Yn.tasten[j].forEach(dn=>us(dn,.02*De*(y===0?1.2:.85),g,V*1.8)),y===0&&($(Se+12,(.03+.03*O)*De,g,V*7.6,.25,4),E.halt?Yn.halt.forEach((dn,Tn)=>$(dn,(.045+.04*O)*De*(Tn===2?1:.8),g,V*7.6,.1)):k?(pt>.05&&ps(Yn.sanft[m],g,(.04+.025*A)*pt,0,0,0,3.2),O>.6?ps(Yn.episch[w],g,(.03+.05*O)*De,0,.5,0):O>.3?ps(Zv(Yn.episch[w%2]),g,(.036+.04*O)*De,0,0,0,4):w%2===0&&ps([[50,0,1],[55,1,3]],g,(.034+.03*O)*De,0,0,0,4)):(ps(Yn.sanft[m],g,.056*De,1,0,0),O>.45?ps(Yn.sanft[m],g,(.02+.05*O)*De,0,O>.7?.5:0,0):O>.12&&ps([[Yn.sanft[m][0][0]-12,0,2]],g,(.03+.03*O)*De,0,0,0,4)))}else{let O=E.e,De=on===1&&ye,pt=(.3+.7*A)*(.6+O),dn=[1,0,0,O>.45?.45:0,.6,0,O>.45?.5:0,O>.7?.3:0][y];E.halt?(ce(ge,(y===0?.2:.06+.3*(O-.5))*pt,g),O>.93&&ce(ge,(.05+.3*(O-.5))*pt,g+V/2)):dn&&ce(ge,.34*dn*pt,g),y===0&&(De||O>.7)&&ge-12>=28&&ce(ge-12,.16*pt,g),yt(Se+(y%2?12:0),(.03+.05*O)*pt,g),O>.55&&yt(Se+12+[0,7,12,7][y%4],(.018+.03*O)*pt,g),O>.8&&yt(Se+(y%2?0:12),(.02+.03*O)*pt,g+V/2),O>.6&&(y%2&&Bn((.01+.03*O)*pt,g),O>.85&&Bn((.008+.02*O)*pt,g+V/2)),!k&&y%2===0&&Yn.tasten[j].forEach(Tn=>us(Tn,.02*pt,g,V*1.8)),y===0&&($(Se+12,(.026+.02*O)*pt,g,V*7.6,.2,4.5),E.halt?Yn.halt.forEach((Tn,es)=>{$(Tn,(.045+.035*O)*pt,g,V*7.6,.1),es===2&&$(Tn+12,(.03+.03*O)*pt,g,V*7.6,.1)}):ps(Yn.episch[m],g,(.05+.05*O)*pt,0,De||O>.5?.55:0,De||O>.66?.5:0))}Et++}function Kv(g,y,m){let w=V*2,E=Yn.klang,A=Qi(Nt[0]);g==="ring"?(fn(m),vt(m),Et=0,on=0,bt=m+.03,Fe(0,m),Yn.tasten&&E.slice(0,6).forEach((F,k)=>us(F,.034,m+.03+k*.09,3)),E.slice(0,6).forEach((F,k)=>$(F,(.06-.004*k)*(Yn.tasten?.6:1),m+.02+k*.06,w*4.5,.35,3.8)),ce(A,.28,m+.02)):g==="muendung"?(Be=Math.max(Be,Math.min(8,y+1)),od(m)):g==="zuenden2"?(Qt=1,fn(m),vt(m),Be=0,H=3,Et=0,on=0,bt=m+.03,Fe(0,m),ce(A,.24,m+.02),$(E[0],.042,m+.02,w*4,.12,4),$(E[1],.03,m+.02,w*4,.12,4)):g==="bruch"?(fn(m),vt(m),Qt=Yn.hub,H=5,Jn=0,Et=0,on=0,ye=!0,bt=m+.02,Ht=Math.max(Ht,.8),hi=m+8*w,ne=-1,_i=0,Me||_.gain.setTargetAtTime(jn(),m,.015),Fe(0,m),[[E[0],.034,5.5],[E[1],.024,5],[E[2],.032,5],[E[3],.026,4.5],[E[4],.024,4]].forEach(F=>$(F[0],F[1],m+.015,w*3.2,.045,F[2])),A-12>=28&&ce(A-12,.2,m+.015),Fs(m,.04)):g==="werk"&&(fn(m),vt(m),Jn=y+1,Et=0,on=0,ye=!1,bt=m+4*w,hi=0,Zt=.42,As(.45),Fe(0,m),E.forEach((F,k)=>$(F,[.042,.03,.042,.034,.034,.04,.034,.03,.034][k],m+.012,w*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][k])),ce(A,.46,m+.012),A-12>=28&&ce(A-12,.26,m+.012),Yn.glocken.forEach((F,k)=>zt(Pn(F)/Qt,[.09,.075,.065,.05][k],.015,5)),Fs(m,.065))}let zn=!tn&&!Ke?null:c!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Ea.concat(qc)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},qm=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],go=-99;function cd(g,y,m,w,E){let A=zn.tasten[g],F=[A[0],A[1],A[2],A[1],A[0]+12,A[1],A[2],A[1]][y],k=m*(y===0?1.25:y===4?1.1:.8);us(F,k,w,V*2.4),E>0&&us(F+12,k*E*.7,w,V*2)}function Xm(g,y,m,w,E){let A=qm[y%4][m];if(A<0||!(w>0))return;let F=zn.tasten[g],k=[F[0]+24,F[1]+24,F[2]+24,F[0]+36,F[1]+36][A];zt(Pn(k)/Qt,w,Math.max(0,E-f.currentTime),2.6,Ee),us(k-12,w*(m%4===0?.55:.4),E,V*3)}function $v(g,y){let m=Math.max(y,bt);for(;m-V>y+.01;)m-=V;if(m<Li+V*.9&&(m=Li+V),m>y+V*6)return;Li=m;let w=zn.lsg[Math.max(0,Math.min(7,g))],E=Math.max(0,m-f.currentTime);us(w,.09,m,1.7),us(w-12,.04,m,1.5),zt(Pn(w+12)/Qt,.075,E,3.2),zt(Pn(w+19)/Qt,.028,E+V,2.4),g>=7&&zt(Pn(w+24)/Qt,.03,E+2*V,3.2),ce(Qi(Nt[Ne]||Nt[0]),.06,m)}function Jv(g){let y=Et%8,m=(Et>>3)%8,w=m%4;y===0&&m===0&&on++;let E=ld(),A=Ht,F=1-.7*Yt,k=H===5?zn.hub:1;Qt!==k&&y===0&&(Qt=k,Ne=-1);let Y=E.m===3&&E.e>.55,j=E.m<2?0:E.halt||Y?zn.dom:zn.folge[w],Se=Nt[j],ge=Qi(Se);if(y===0&&j!==Ne&&Fe(j,g),y===0){let O=E.m<2?.5:E.m===2?.3:E.m===3?.3+.25*E.e:E.m===4?.32+.28*E.e:.1;Math.abs(O-Zt)>.03&&(Zt=O,As(E.m===5?.5:1.1))}if(E.m===0)y===0&&ce(ge,.04,g);else if(E.m===1)y===0&&(ce(ge,.05+.07*A,g),$(Se+12,.018+.012*cn,g,V*7,.3,3.4)),y%2===0&&cn>.3&&us(zn.tasten[0][(y>>1)%3],.01+.014*cn,g,V*2.4);else if(E.m===2){let O=H===3,De=O?.82+.04*Be:.9,pt=(.6+.4*A)*De;cd(j,y,(.02+.012*A)*De,g,0),y===0&&($(Se+12,.02*pt,g,V*7.6,.3,3.4),O&&ce(ge,(.05+.06*A)*De,g),ps(zn.mel[m],g,(.056+.028*A)*De,zn.wie,zn.wie?O&&Be>=4?.35:0:O&&Be>=6?.4:0,zn.wie||O&&Be>=3?.4:.22,3.2)),O&&Be>=2&&yt(Se+(y%2?12:0),(.006+.004*Be+.016*A)*De,g),O&&Be>=5&&y===4&&ce(ge,.045*De,g)}else if(E.m===3){let O=E.e,De=(.55+.45*A)*(1.15+.75*O)*(zn.wie?1.35:1);if(y===0||y===4||O>.5&&(y===3||y===6)?ce(ge,((y===0?.12:.07)+.16*O)*De,g):O>.72&&ce(ge,(.04+.5*(O-.72))*De,g),O>.86&&ce(ge,(.04+.45*(O-.72))*De,g+V/2),yt(Se+(y%2?12:0),(.03+.06*O)*De,g),O>.4&&yt(Se+12+[0,7,12,7][y%4],(.012+.035*O)*De,g),O>.82&&yt(Se+(y%2?0:12),(.02+.03*O)*De,g+V/2),O>.3&&(Bn((.01+.03*O)*De,g),O>.6&&Bn((.006+.022*O)*De,g+V/2)),cd(j,y,(.022+.014*O)*De,g,O>.3?O:0),!Y)y===0&&($(Se+12,(.03+.03*O)*De,g,V*7.6,.25,3.8),ps(zn.mel[m],g,(.06+.04*O)*De,zn.wie,zn.wie?0:.3+.5*O,.4,3.4),zn.wie&&O>.15&&ps(zn.mel[m],g,(.02+.07*O)*De,0,O>.35?.5:0,0,3.4));else{let pt=Math.min(3,Math.floor((O-.55)/.45*4));if(pt!==ne||y===0&&g-ze>V*3.5){let dn=pt!==ne,Tn=V*(dn&&y?5:7.5),es=zn.steig[pt];ne=pt,ze=g,$(es,(.065+.045*O)*De,g,Tn,.1),$(es-12,(.04+.03*O)*De,g,Tn,.1,4.2),dn&&zt(Pn(es+12)/Qt,.04,Math.max(0,g-f.currentTime),2.4,Ee),pt>=2&&$(zn.halt[0]-12,.04*De,g,Tn,.12,4),pt===3&&zn.halt.forEach(f1=>$(f1,.044*De,g,Tn,.12))}}}else if(E.m===4){let O=E.e,De=on===1&&ye,pt=(.3+.7*A)*(.75+1.25*O),dn=[1,0,0,O>.45?.45:0,.6,0,O>.45?.5:0,O>.7?.3:0][y];E.halt?(ce(ge,(y===0?.2:.06+.3*(O-.5))*pt,g),O>.93&&ce(ge,(.05+.3*(O-.5))*pt,g+V/2)):dn&&ce(ge,.34*dn*pt,g),y===0&&(De||O>.7)&&ge-12>=28&&ce(ge-12,.16*pt,g),yt(Se+(y%2?12:0),(.03+.05*O)*pt,g),O>.55&&yt(Se+12+[0,7,12,7][y%4],(.018+.03*O)*pt,g),O>.8&&yt(Se+(y%2?0:12),(.02+.03*O)*pt,g+V/2),O>.6&&(y%2&&Bn((.01+.03*O)*pt,g),O>.85&&Bn((.008+.02*O)*pt,g+V/2)),E.halt||cd(j,y,.026*pt,g,.7),y===0&&($(Se+12,(.02+.014*O)*pt,g,V*7.6,.2,3.6),E.halt?zn.halt.forEach((Tn,es)=>{$(Tn,(.045+.035*O)*pt,g,V*7.6,.1),es===2&&$(Tn+12,(.03+.03*O)*pt,g,V*7.6,.1)}):ps(zn.mel[m],g,(.052+.05*O)*pt,0,De||O>.5?.55:.25,De||O>.66?.5:.28))}else{let O=d(0,8*V,g-go),De=(.62+.38*A)*F*(.4+.6*O);Xm(j,m,y,.085*De,g),y===0&&($(Se+12,.019*De,g,V*7.6,.4,3.2),us(zn.tasten[j][0],.032*De,g,V*6),us(zn.tasten[j][2],.022*De,g,V*6))}Y||(ne=-1),Et++}function Qv(g,y,m){let w=V*2,E=zn.klang,A=Qi(Nt[0]);g==="ring"?(fn(m),vt(m),Et=0,on=0,bt=m+2*w,Fe(0,m),E.slice(1,8).forEach((F,k)=>us(F,(zn.wie?.05:.04)+.003*k,m+.03+k*.085,3.2)),zt(Pn(E[8])/Qt,.055,.03+7*.085,3.4),E.slice(0,5).forEach((F,k)=>$(F,.034-.003*k,m+.02+k*.06,w*4,.35,3.6)),ce(A,.26,m+.02)):g==="muendung"?(Be=Math.max(Be,Math.min(8,y+1)),$v(y,m)):g==="zuenden2"?(Qt=1,fn(m),vt(m),Be=0,H=3,Et=0,on=0,bt=m+.03,Fe(0,m),ce(A,.22,m+.02),$(E[0],.036,m+.02,w*4,.12,3.8),$(E[1],.026,m+.02,w*4,.12,3.8)):g==="bruch"?(fn(m),vt(m),Qt=zn.hub,H=5,Jn=0,Et=0,on=0,ye=!0,bt=m+.02,Ht=Math.max(Ht,.8),hi=m+8*w,ne=-1,_i=0,Me||_.gain.setTargetAtTime(jn(),m,.015),Fe(0,m),[[E[0],.034,5],[E[1],.024,4.6],[E[2],.032,4.6],[E[3],.026,4.2],[E[4],.024,4]].forEach(F=>$(F[0],F[1],m+.015,w*3.2,.045,F[2])),A-12>=28&&ce(A-12,.2,m+.015),Fs(m,.04)):g==="werk"&&(fn(m),vt(m),Jn=y+1,Et=0,on=0,ye=!1,bt=m+2*w,hi=0,go=m,Zt=.1,As(.45),Fe(0,m),E.forEach((F,k)=>$(F,[.04,.028,.04,.034,.034,.04,.034,.03,.034][k],m+.012,w*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][k])),ce(A,.46,m+.012),A-12>=28&&ce(A-12,.26,m+.012),zn.glocken.forEach((F,k)=>zt(Pn(F)/Qt,[.09,.075,.065,.05][k],.015,5)),Fs(m,.065))}let Zm=Math.pow(2,2/12);function jv(g,y){let m=Math.max(y,bt);for(;m-V>y+.01;)m-=V;if(m<Li+V*.9&&(m=Li+V),m>y+V*6)return;Li=m;let w=zn.lsg[Math.max(0,Math.min(7,g))],E=Math.max(0,m-f.currentTime);$(w,.062,m,.9,.025,5),$(w-12,.03,m,.8,.03,4.4),zt(Pn(w+12)/Qt,.07,E,2.8),g>=7&&zt(Pn(w+19)/Qt,.03,E+V,2.6),ce(Qi(Nt[Ne]||Nt[0]),.09,m)}function e1(g){let y=Et%8,m=(Et>>3)%8,w=m%4;y===0&&m===0&&on++;let E=ld(),A=Ht,F=1-.7*Yt,k=H===5&&Jn>=2?Zm:1;Qt!==k&&y===0&&(Qt=k,Ne=-1);let Y=H===4&&bn>.55,j=H===5&&E.m===4&&E.halt,Se=H===0||H===2?0:Y||j?1:w,ge=Nt[Se];if(y===0&&Se!==Ne&&Fe(Se,g),y===0){let O=H<4?.45:H===4?.4+.22*bn:E.m===4?.34+(qe?.32:.22)*E.e:.12;Math.abs(O-Zt)>.03&&(Zt=O,As(E.m===5?.5:1.1))}if(H===0)y===0&&ce(41,.04,g);else if(H===1)y===0&&(ce(ge,.07+.1*A,g),$(ge+12,.023+.016*cn,g,V*7,.3),$(ge+19,.011+.01*cn,g,V*7,.4)),A>.12&&yt(ge+(y%2?12:0),.02+.035*A,g);else if(H===2){let O=d(L.ring[0],L.zuend,qn);y%2===0&&ce(y%4?36:41,.06+.2*O,g),yt(41+(y%2?12:0),.03+.05*O,g),y===0&&$(60,.04+.03*O,g,V*7,.2)}else if(H===3){let O=.86+.035*Be;y===0?ce(ge,(.14+.1*A)*O,g):y===4&&ce(ge,(.06+.06*A)*O,g),yt(ge+[0,12,7,12][y%4],(.028+.04*A)*O,g),y===0&&($(ge+12,.02*O,g,V*7.5,.25,3.6),Ji(w,g,V*2,(.056+.03*A)*O,m===0||Be>=3,qe&&Be>=6,Ea))}else if(H===4){let O=bn,De=qe?1.08+.32*O:1;y===0||y===4||O>.5&&(y===3||y===6)?ce(ge,((y===0?.2:.12)+.14*O)*De,g):O>.72&&ce(36,(.05+.5*(O-.72))*De,g),O>.84&&ce(36,(.04+.45*(O-.72))*De,g+V/2),yt(ge+(y%2?12:0),(.045+.05*O)*De,g),O>.3&&(Bn(.012+.035*O,g),Bn(.008+.025*O,g+V/2)),qe&&O>.4&&yt(ge+12+[0,7,12,7][y%4],(.018+.04*O)*De,g+V/2);let pt=Math.min(3,Math.floor(O*4));if(pt!==ne||y===0&&g-ze>V*3.5){let dn=pt!==ne,Tn=V*(dn&&y?5:7.5),es=[67,72,74,76][pt];ne=pt,ze=g,$(es,(.06+.04*O)*De,g,Tn,.1),qe&&($(es-12,(.04+.03*O)*De,g,Tn,.1,4.4),pt>=1&&$(48,.04*De,g,Tn,.12,4.6),dn&&ce(36,.3*De,g)),pt===3&&($(72,.042*De,g,Tn,.12),$(67,.042*De,g,Tn,.12),$(60,.036*De,g,Tn,.12),qe&&$(79,.03*De,g,Tn,.12))}}else if(E.m===4){let O=E.e,De=on===1&&ye&&m<4,pt=m<4,dn=(.3+.7*A)*F*(qe?.82+.78*O:.72+.62*O),Tn=[.42,0,0,O>.5?.22:.14,.28,0,.2,O>.7?.24:.1][y];j?(ce(36,(y===0?.22:.06+.34*(O-.5))*dn,g),(O>.93||qe)&&ce(36,(.04+.3*(O-.5))*dn,g+V/2)):Tn&&ce(ge,Tn*1.1*dn,g),y===0&&!j&&(De||O>.7||qe)&&ce(ge-12,.17*dn,g),yt(ge+[0,12,7,12][y%4],(.03+.05*O)*dn,g),O>(qe?.5:.62)&&yt(ge+12+[0,7,12,7][y%4],(.016+.03*O)*dn,g+V/2),O>.6&&(y%2&&Bn((.01+.03*O)*dn,g),O>.85&&Bn((.008+.02*O)*dn,g+V/2)),y===0&&($(ge+12,(.026+.02*O)*dn,g,V*7.5,.2,4.5),qe&&$(ge+19,(.014+.014*O)*dn,g,V*7.5,.25,4.2),j?([60,64,67].forEach(es=>$(es,(.045+.035*O)*dn,g,V*7.5,.1)),$(76,(.03+.03*O)*dn,g,V*7.5,.1),qe&&$(79,(.024+.02*O)*dn,g,V*7.5,.1)):Ji(w,g,V*2,(.05+.042*O)*dn,pt||De,!pt||De||qe&&O>.5,pt?Ea:qc))}else{let O=d(0,8*V,g-go),De=(.62+.38*A)*F*(.4+.6*O);Xm(Se,m,y,(qe?.078:.068)*De,g),y===0&&($(ge+12,.021*De,g,V*7.6,.4,3.2),$(ge+24,.011*De,g,V*7.6,.5,3.2))}H!==4&&(ne=-1),Et++}function t1(g,y,m){let w=V*2;if(g==="ring")zn.klang.slice(0,6).forEach((E,A)=>us(E,.034,m+.03+A*.09,3)),zn.klang.slice(0,6).forEach((E,A)=>$(E,(.05-.004*A)*.7,m+.02+A*.06,w*4,.35,3.8)),ce(41,.26,m+.02);else if(g==="muendung")Be=Math.max(Be,Math.min(8,y+1)),jv(y,m);else if(g==="zuenden2")Qt=1,fn(m),vt(m),Be=0,H=3,Et=0,on=0,bt=m+.03,Ht=Math.max(Ht,.7),hi=m+4*w,ce(29,.28,m+.02);else if(g==="bruch"){let E=m+(qe?4:2)*w;if(Qt=1,fn(m),vt(m),H=5,Jn=0,Et=0,on=0,ye=!0,bt=E,Ht=Math.max(Ht,qe?.85:.8),hi=E+8*w,ne=-1,_i=0,Me||_.gain.setTargetAtTime(jn(),m,.015),Fe(0,m),!qe)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(A=>$(A[0],A[1],m+.015,w*2.3,.045,A[2])),ce(41,.3,m+.015),ce(41,.15,m+w),yt(41,.07,m+w),ce(48,.2,m+1.5*w),yt(48,.08,m+1.5*w),ce(48,.25,m+1.75*w),yt(53,.09,m+1.75*w),Us(.035,m+.9*w,1.05*w);else{Zt=.66,As(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(F=>$(F[0],F[1],m+.015,w*1.8,.045,F[2])),ce(41,.34,m+.015),ce(29,.22,m+.015),Fs(m,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(F){let k=m+F[1]*w;$(F[0],F[3],k,F[2]*w*.95,.04,4.6),$(F[0]-12,F[3]*.6,k,F[2]*w*.95,.05,4.6),ce(F[0]===60?36:41,.2+.06*F[1],k),yt(F[0]-24,.07,k)}),$(53,.04,m+2*w,w*.95,.05,5),$(41,.04,m+2*w,w*.95,.05,5.5);let A=m+3*w;Fe(1,A),$(72,.09,A,w*.98,.04,4.4),$(60,.05,A,w*.98,.05,4.6),[36,48,55,64].forEach(F=>$(F,.04,A,w*.98,.05,5));for(let F=0;F<4;F++)ce(36,.14+.07*F,A+F*V/2),yt(36+(F%2?12:0),.06+.012*F,A+F*V/2);Us(.04,A+.05,w*.9)}}else g==="werk"&&(fn(m),vt(m),Jn=y+1,Qt=y?Zm:1,Et=0,on=0,ye=!1,bt=m+2*w,hi=0,go=m,Zt=.12,As(.45),Fe(0,m),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(E=>$(E[0],E[1]*(qe?1.12:1),m+.012,w*2.6,.04,E[2])),ce(41,.42,m+.012),ce(29,.22,m+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(E=>zt(Pn(E[0])/Qt,E[1],.015,4.5)),Fs(m,.06))}let Zi=St?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:Ea.concat(qc)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][wt-1]:null;function ji(g,y,m){let w=Zi.pc[g],E=[];for(let A=y;A<=m;A++)w.indexOf((A%12+12)%12)>=0&&E.push(A);return E}function Ym(g,y,m,w){let E=Zi.pc[g];return ji(g,y,m).filter(A=>A>=50||(A%12+12)%12===E[0]||(A%12+12)%12===E[2]).slice(0,w)}function Ns(g,y,m,w,E){if(Ee.length>80){let dn=f?f.currentTime:0;Ee=Ee.filter(Tn=>Tn.bis>dn)}if(!ue||le||!(y>0))return;y*=1.5;let A=qt(m),F=Pn(g),k=E||.25,Y=Math.max(.4,w||2),j=f.createGain();j.gain.setValueAtTime(1e-4,A),j.gain.linearRampToValueAtTime(y,A+k),j.gain.setTargetAtTime(1e-4,A+Y,.4);let Se=f.createBiquadFilter();Se.type="lowpass",Se.frequency.value=Math.min(2800,F*5),Se.Q.value=.3;let ge=f.createBiquadFilter();ge.type="peaking",ge.frequency.value=780,ge.Q.value=1.4,ge.gain.value=7;let O=f.createBiquadFilter();O.type="peaking",O.frequency.value=1180,O.Q.value=1.8,O.gain.value=5,Se.connect(ge),ge.connect(O),O.connect(j),(l?[-7,7]:[-10,0,10]).forEach(function(dn){let Tn=f.createOscillator(),es=f.createGain();Tn.type="sawtooth",Tn.frequency.value=F,Tn.detune.value=dn,es.gain.value=l?.5:.36,Tn.connect(es),es.connect(Se),Tn.start(A),Tn.stop(A+Y+1.8)});let De=f.createGain();j.connect(De),Ee.push({g:De,von:A,bis:A+Y+1.8});let pt=f.createGain();pt.gain.value=.45,De.connect(pt),pt.connect(_),De.connect(I)}function hs(g,y){if(!ue||le||!(g>0))return;g*=1.5;let m=qt(y),w=f.createOscillator(),E=f.createGain();w.type="sine",w.frequency.value=Pn(Zi.tr),E.gain.setValueAtTime(1e-4,m),E.gain.exponentialRampToValueAtTime(g,m+.006),E.gain.exponentialRampToValueAtTime(1e-4,m+.95);let A=f.createGain();A.gain.value=.3,w.connect(E),E.connect(_),E.connect(A),A.connect(I),w.start(m),w.stop(m+1);let F=f.createBufferSource(),k=f.createBiquadFilter(),Y=f.createGain();F.buffer=ci,k.type="lowpass",k.frequency.value=520,k.Q.value=.6,Y.gain.setValueAtTime(g*.9,m),Y.gain.exponentialRampToValueAtTime(1e-4,m+.28),F.connect(k),k.connect(Y),Y.connect(_),Y.connect(A),F.start(m),fi(E,m,m+1),fi(Y,m,m+.3)}function lr(g,y,m,w){if(!ue||le||!(g>0))return;let E=qt(y),A=m||2.6,F=f.createBufferSource(),k=f.createBiquadFilter(),Y=f.createBiquadFilter(),j=f.createGain();F.buffer=xi,F.loop=!0,k.type="highpass",k.frequency.value=3e3,Y.type="lowpass",Y.frequency.value=8e3,j.gain.setValueAtTime(1e-4,E),w?(j.gain.exponentialRampToValueAtTime(g,E+w),j.gain.exponentialRampToValueAtTime(1e-4,E+w+.08)):(j.gain.exponentialRampToValueAtTime(g,E+.012),j.gain.exponentialRampToValueAtTime(1e-4,E+A)),F.connect(k),k.connect(Y),Y.connect(j),j.connect(_),j.connect(I),F.start(E),F.stop(E+(w?w+.2:A+.1)),fi(j,E,E+(w||A))}function Tr(g,y,m,w){if(!ue||le||!(y>0))return;y*=2;let E=qt(m),A=Pn(g),F=f.createGain(),k=f.createBiquadFilter();F.gain.setValueAtTime(1e-4,E),F.gain.exponentialRampToValueAtTime(y,E+.006),F.gain.exponentialRampToValueAtTime(y*.25,E+.11),F.gain.exponentialRampToValueAtTime(1e-4,E+V*.9),k.type="lowpass",k.Q.value=2,k.frequency.value=Math.min(3e3,500+2400*(w||.3)),k.connect(F),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(Se){let ge=f.createOscillator(),O=f.createGain();ge.type=Se[0],ge.frequency.value=A,ge.detune.value=Se[1],O.gain.value=Se[2],ge.connect(O),O.connect(k),ge.start(E),ge.stop(E+V+.1)});let Y=f.createGain();Y.gain.value=.5,F.connect(Y),Y.connect(_);let j=f.createGain();j.gain.value=.5,F.connect(j),j.connect(I),fi(F,E,E+V)}function n1(g,y,m){let w=f.createBufferSource(),E=f.createBiquadFilter(),A=f.createGain();w.buffer=xi,w.loop=!0,E.type="bandpass",E.frequency.value=1500,E.Q.value=.5,A.gain.setValueAtTime(1e-4,g),A.gain.exponentialRampToValueAtTime(m,y),A.gain.exponentialRampToValueAtTime(1e-4,y+.06),w.connect(E),E.connect(A),A.connect(_),A.connect(I),w.start(g),w.stop(y+.15)}function i1(g,y){let m=bt;for(;m-V>y+.14;)m-=V;for(;m<y+.14;)m+=V;if(m<Li+2*V&&(m=Li+2*V),m>y+6*V)return;Li=m;let w=Math.max(0,Et+Math.round((m-bt)/V)),E=H===3?(w>>3)%4:Ne>=0&&Ne<4?Ne:0,A=ji(E,55,86),F=A[Math.min(A.length-1,g)],k=Nt[E],Y=Zi.stil;n1(y,m,.028+.004*g),ce(Qi(k),.1+.01*g,m),Y!=="weite"&&hs(.08+.012*g,m),Ns(F,.05+.004*g,m,V*6,.03),Ns(F-12,.024,m,V*6,.05),$(F,.03+.003*g,m,V*3,.05,3),Y==="trailer"&&$(Qi(k)+12,.05,m,V*2.5,.03,3.4),Y==="puls"&&(Tr(F,.05,m,.6),Tr(F-12,.035,m+V,.4)),Fs(m,.012+.002*g)}function Qr(g,y,m,w,E,A){let F=Zi.stil;if(F==="trailer")yt(w+12+Xc[y],E*ad[y],g),A&&yt(w+12+Xc[y],E*.5,g+V/2);else if(F==="puls"){let k=ji(m,57,76),Y=.25+Math.min(.45,E*8);Tr(k[[0,1,2,1,3,2,1,2][y]%k.length],E*(y%4===0?1.25:1),g,Y),A&&Tr(k[[2,3,1,3,4,3,2,0][y]%k.length],E*.7,g+V/2,Y)}else F==="weite"?(yt(w+[12,19,24,19][y%4],E*.9,g),A&&y%2===0&&yt(w+24,E*.4,g+V/2)):(yt(w+[0,12,7,12][y%4],E,g),A&&yt(w+12+[0,7,12,7][y%4],E*.55,g+V/2))}function Km(g,y,m,w,E){let A=V*2;Zi.mel[g%8].forEach(function(F){let k=y+F[1]*A,Y=F[2]*A*.95,j=F[0]+Zi.okt;$(j,m,k,Y,.06,Zi.hf),w&&$(j-12,m*w,k,Y,.06,4.2),E&&$(j+12,m*E,k,Y,.08,3),Zi.stil==="puls"&&E&&Tr(F[0],m*.5,k,.5)})}function s1(g,y,m,w,E,A){let F=.8+.03*Be,k=Qi(E);if(y===0?ce(k,(.12+.08*A)*F,g):y===4&&Be>=2&&ce(k,(.05+.05*A)*F,g),Be>=4&&y===0&&hs(.08*F,g),Be>=6&&y===4&&hs(.05*F,g),Qr(g,y,w,E,(.012+.0035*Be+.014*A)*F,Be>=5),Be>=6&&y%2&&Bn(.008+.002*Be,g),y===0){let Y=ji(w,55,86),j=Math.min(Be,l?3:6);for(let Se=Math.max(0,Be-j);Se<Be;Se++)Ns(Y[Math.min(Y.length-1,Se)],.012+.0015*Be,g,V*7.6,.2);$(E+12,.018*F,g,V*7.5,.25,3.4),Km(m,g,(.042+.022*A)*F,Be>=7?.4:0,0)}}function r1(g,y,m){let w=Zi.dom,E=Nt[w],A=Qi(E),F=1+.7*m,k=Zi.stil;if((y%2===0||m>.35)&&ce(A,((y===0?.16:y%2?.05:.09)+.14*m)*F,g),m>.62&&ce(A,(.03+.3*(m-.62))*F,g+V/2),m>.86&&(ce(A,(.03+.3*(m-.62))*F,g+V/4),ce(A,(.03+.3*(m-.62))*F,g+3*V/4)),(y===0||m>.3&&y===4||m>.7&&y%2===0)&&hs((.1+.14*m)*F,g),yt(E+(y%2?12:0),(.03+.05*m)*F,g),m>.3&&yt(E+12+[0,7,12,7][y%4],(.014+.035*m)*F,g+V/2),k==="puls"){let j=ji(w,57,76);Tr(j[y%j.length],(.02+.04*m)*F,g,.3+.6*m),m>.4&&Tr(j[(y+2)%j.length],(.015+.03*m)*F,g+V/2,.3+.6*m)}m>.25&&(Bn((.008+.03*m)*F,g),m>.55&&Bn((.006+.022*m)*F,g+V/2));let Y=Math.min(3,Math.floor(m*4));if(Y!==ne||y===0&&g-ze>V*3.5){let j=Y!==ne,Se=V*(j&&y?5:7.5),ge=Zi.steig[Y];ne=Y,ze=g,$(ge,(.055+.04*m)*F,g,Se,.08,3.6),$(ge-12,(.035+.03*m)*F,g,Se,.08,4),j&&(ce(A,.22*F,g),hs(.16*F,g))}y===0&&(ji(w,55,84).slice(0,l?3:6).forEach((j,Se)=>Ns(j,(.014+.03*m)*(1-.06*Se),g,V*7.8,.15)),$(E,(.03+.03*m)*F,g,V*7.6,.1,4.2),m>.5&&lr(.008+.045*(m-.5),g,0,V*7.9))}function a1(g,y,m,w,E,A){let F=Nt[w],k=Qi(F),Y=Zi.stil,j=(.6+.4*Ht)*(1.05+.6*E)*(A?1.2:1),Se=Y==="puls"?[1,0,.75,0,1,0,.75,0]:Y==="trailer"?[1,0,0,.6,0,0,.8,0]:Y==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];Se[y]&&hs(.16*Se[y]*j,g),Y==="trailer"&&E>.7&&y===7&&(hs(.07*j,g),hs(.1*j,g+V/2));let ge=[.32,0,0,.12,.22,0,.16,.1][y];Y==="puls"?y%4===2&&ce(k,.12*j,g):ge&&ce(k,ge*j,g),y===0&&k-12>=28&&ce(k-12,(A?.2:.12)*j,g),Qr(g,y,w,F,(.03+.03*E)*j,!0),(Y==="puls"||E>.6)&&y%2&&Bn((.01+.02*E)*j,g),y===0&&(ji(w,55,84).slice(0,l?3:6).forEach((O,De)=>Ns(O,(.018+.022*E)*j*(1-.06*De),g,V*7.8,.12)),$(F,(.035+.02*E)*j,g,V*7.6,.1,4.4),$(F+7,(.02+.012*E)*j,g,V*7.6,.12,4),Y==="trailer"&&m%2===0&&$(k,.05*j,g,V*3,.03,3.2),Km(m,g,(.055+.035*E)*j,.55,E>.55||A?.3:0),m%4===0&&lr((A&&m===0?.045:.02)*j,g,2.4)),y===6&&m%4===3&&lr(.012+.02*E,g,0,V*1.9)}function o1(g,y,m,w,E){let A=d(0,8*V,g-go),F=(.62+.38*Ht)*(1-.7*Yt)*(.4+.6*A),k=qm[m%4][y];if(k>=0){let Y=ji(w,74,92);zt(Pn(Y[k%Y.length])/Qt,.055*F,Math.max(0,g-f.currentTime),2.6,Ee)}y===0&&($(E+12,.018*F,g,V*7.6,.4,3.2),ji(w,60,72).slice(0,3).forEach(Y=>Ns(Y,.011*F,g,V*7.6,.5))),Zi.stil==="puls"&&y%2===0&&Tr(ji(w,57,70)[(y>>1)%3],.012*F,g,.2)}function l1(){let g=qn;if(g<L.werk1[0]-.01?Jn=0:g>L.werk2[1]+.012?Jn=2:g>L.werk1[1]+.012?Jn=g<L.werk2[0]-.01?1:Math.max(1,Jn):Jn=Math.min(1,Jn),H<4)return{m:H,e:0,bau:-1};if(H===4)return{m:3,e:bn,bau:bn};if(Jn===0){let y=p((g-me)/(Gm-me),0,1);return{m:4,e:.6+.4*Math.min(1,y/.7),bau:y>.7?(y-.7)/.3:-1}}if(Jn===1&&g>L.werk1[2]){let y=p((g-L.werk1[2])/(Wm-L.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,y/.45),bau:y>.45?(y-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let ud=-1;function c1(g){let y=l1();Et%8===0&&y.m===6&&ud===5&&(Et=0,on=0,hs(.2,g),ce(Qi(Nt[0]),.2,g),lr(.03,g,2.4)),ud=y.m;let m=Et%8,w=(Et>>3)%8,E=w%4,A=Ht;m===0&&w===0&&on++,Qt!==1&&m===0&&(Qt=1,Ne=-1);let F=H===0||H===2?0:y.bau>=0?Zi.dom:E,k=Nt[F];if(m===0){let Y=H<3?.4:H===3?.3:y.m===3?.3+.25*y.e:y.m===4||y.m===6?.3+.2*y.e:.1;Math.abs(Y-Zt)>.03&&(Zt=Y,As(y.m===5?.5:1.1))}if(m===0&&F!==Ne&&Fe(F,g),H===0)m===0&&ce(Qi(Nt[0]),.04,g);else if(H===1)m===0&&(ce(Qi(k),.06+.08*A,g),$(k+12,.02+.014*cn,g,V*7,.3,3.2),Ns(k+24,.008+.01*cn,g,V*7.6,.5)),A>.12&&m%2===0&&yt(k+12,.015+.025*A,g);else if(H===2){let Y=d(L.ring[0],L.zuend,qn),j=Nt[Zi.dom];m%2===0&&ce(Qi(m%4?j:k),.06+.18*Y,g),yt(k+(m%2?12:0),.025+.045*Y,g),m===0&&($(k+19,.035+.03*Y,g,V*7,.2,3.2),Ns(k+24,.012+.015*Y,g,V*7.6,.4))}else H===3?s1(g,m,w,F,k,A):y.bau>=0?r1(g,m,y.bau):y.m===4||y.m===6?a1(g,m,w,F,y.e,on===1&&ye&&w<4):o1(g,m,w,F,k);y.bau<0&&(ne=-1),Et++}function u1(g,y,m){let w=V*2,E=Zi.stil,A=Nt[0],F=Qi(A),k=F-12>=28?F-12:F;if(g==="ring")ji(0,A+12,A+36).slice(0,6).forEach((Y,j)=>{$(Y,.032-.003*j,m+.02+j*.07,w*3.5,.3,3.4),Ns(Y+12,.022,m+.05+j*.09,w*3.5,.4)}),ce(F,.24,m+.02),Fs(m+.02,.02);else if(g==="muendung")Be=Math.max(Be,Math.min(8,y+1)),i1(Math.min(7,y),m);else if(g==="zuenden2")Qt=1,fn(m),vt(m),Be=0,H=3,Et=0,on=0,bt=m+.03,Ht=Math.max(Ht,.7),hi=m+4*w,ce(k,.28,m+.02),hs(.16,m+.02);else if(g==="bruch"){let Y=E==="puls"?1:E==="trailer"?2:4,j=m+Y*w,Se=m+.015;if(Qt=1,fn(m),vt(m),H=5,Jn=0,Et=0,on=0,ye=!0,bt=j,Ht=Math.max(Ht,.85),hi=j+8*w,ne=-1,_i=0,Me||_.gain.setTargetAtTime(jn(),m,.015),Fe(0,m),Zt=.6,As(.25),Ym(0,k,A+40,l?7:10).forEach((ge,O)=>$(ge,O<2?.042:.03,Se,w*Math.max(1.6,Y*.95),.04,ge<50?5:4)),ji(0,A+12,A+40).slice(0,l?4:7).forEach(ge=>Ns(ge,.03,Se,w*Math.max(1.5,Y*.95),.04)),hs(.5,Se),ce(F,.36,Se),k!==F&&ce(k,.24,Se),lr(.07,Se,3.4),Fs(m,.05),E==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(O){let De=m+O[1]*w;$(O[0],O[3],De,O[2]*w*.95,.04,4.6),$(O[0]-12,O[3]*.6,De,O[2]*w*.95,.05,4.6),ce(O[0]===60?36:41,.2+.06*O[1],De),hs(.12+.04*O[1],De)});let ge=m+3*w;Fe(1,ge),$(72,.09,ge,w*.98,.04,4.4),$(60,.05,ge,w*.98,.05,4.6),[36,48,55,64].forEach(O=>$(O,.04,ge,w*.98,.05,5)),ji(1,55,79).forEach(O=>Ns(O,.022,ge,w*.98,.06));for(let O=0;O<4;O++)ce(36,.14+.07*O,ge+O*V/2),yt(36+(O%2?12:0),.06+.012*O,ge+O*V/2);lr(.05,ge+.02,0,w*.95)}else if(E==="trailer"){[F,F+7,F+12].forEach(ge=>$(ge,.06,Se,w*1.9,.05,3));for(let ge=0;ge<4;ge++)hs(.1+.05*ge,m+w+ge*V/2),ce(F,.1+.05*ge,m+w+ge*V/2);lr(.05,m+w,0,w*.97)}else if(E==="puls")ji(0,57,76).slice(0,2).forEach((ge,O)=>Tr(ge,.05,m+w/2+O*V/2,.7)),hs(.14,m+w/2),lr(.035,m+.1,0,w*.85);else{for(let ge=0;ge<18;ge++)ce(F,.05+.016*ge,m+w+ge*V/3);$(A+12,.05,m+w,w*3,.3,4),$(A+19,.04,m+w,w*3,.3,4),lr(.06,m+w,0,w*2.97)}}else if(g==="werk"){fn(m),vt(m),Jn=y+1,Qt=1,Et=0,on=0,ye=!1,bt=m+2*w,hi=0,go=m,Zt=.12,As(.45),ne=-1,ud=5,Fe(0,m);let Y=m+.012;Ym(0,A,A+40,l?7:10).forEach(j=>$(j,.03,Y,w*2.6,.04,j<50?5:3.8)),ji(0,A+12,A+36).slice(0,l?3:5).forEach(j=>Ns(j,.022,Y,w*2.2,.04)),hs(.42,Y),ce(F,.36,Y),k!==F&&ce(k,.2,Y),lr(.05,Y,3),ji(0,76,92).slice(0,4).forEach((j,Se)=>zt(Pn(j)/Qt,[.08,.066,.056,.045][Se],.015,4.5)),Fs(m,.06)}}function h1(g,y,m){if(St){u1(g,y,m);return}if(Ke){t1(g,y,m);return}if(tn){Qv(g,y,m);return}if(rt){Kv(g,y,m);return}if(c==="t"){Wv(g,y,m);return}if(c==="u"){Xv(g,y,m);return}if(g==="ring"?($(45,.05,0,3.2,.3),$(52,.04,0,3.2,.3),ce(45,.22)):g==="muendung"&&(Be=Math.max(Be,Math.min(8,y+1))),g==="werk"&&c==="r"&&(ce(38,.45),ce(26,.25),y===0?(Fe(3),[48,55,64].forEach(w=>$(w,.06,0,3,.1))):(Fe(0),[50,57,62].forEach(w=>$(w,.06,0,3,.1))),xn=Ne,oi=1,rn=m),c==="r"){if(g==="zuenden2")Be=0,Fe(0),ce(38,.45),ce(26,.28),Ji(0,m+.06,.3,.085,!0),rn=m;else if(g==="muendung"){let w=y%4;Fe(w),ce(Nt[w],y>=4?.3:.16),Ji(w,m+.03,.27,y>=4?.08:.06,y>=4),rn=m,oi=0}else if(g==="bruch"){H=5,oi=0,xn=0,yi=0;let w=.7,E=4*w,A=m+.3;$e=A+4*E+2.5;for(let k=0;k<4;k++){let Y=A+k*E;Fe(k,Y),Ji(k,Y,w,.1,!0),ce(Nt[k],.42,Y),ce(Nt[k],.2,Y+2*w),ce(Nt[k],.14,Y+3.5*w);for(let j=0;j<8;j++)yt(Nt[k]+(j%2?12:0),.05,Y+j*w/2)}let F=A+4*E;Fe(0,F),$(74,.11,F,3.2),$(62,.08,F,3.2),ce(38,.5,F),ce(26,.3,F),zt(Pn(86),.06,F-f.currentTime,4)}}else if(g==="zuenden2")fn(m),Be=0,H=3,Et=0,bt=m+.03,ce(26,.28),Ji(0,m+.04,V*2,.08,!0);else if(g==="muendung"){let w=Math.max(m,bt);for(;w-V>m+.01;)w-=V;w-Li>V*.9&&(Li=w,ce(Nt[Ne],.14,w),yt(Nt[Ne]+12,.07,w))}else if(g==="bruch"){let w=V*2,E=m+2*w;fn(m),H=5,Et=0,on=0,ye=!0,bt=E,Ht=Math.max(Ht,.8),hi=E+8*w,ne=-1,vt(m),_i=0,Me||_.gain.setTargetAtTime(jn(),m,.015),Fe(0,m),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(A=>$(A[0],A[1],m+.015,w*2.3,.045,A[2])),ce(38,.3,m+.015),ce(38,.15,m+w),yt(38,.07,m+w),ce(45,.2,m+1.5*w),yt(45,.08,m+1.5*w),ce(45,.25,m+1.75*w),yt(50,.09,m+1.75*w),Us(.035,m+.9*w,1.05*w)}else if(g==="werk"){let w=V*2,E=Nt[Ne]||38,A=0;for(let F=bt-V;F>m+.012;F-=V)A++;fn(m),vt(m);for(let F=1;F<=A;F++)(Et-F)%32===0&&on--;Et=Math.max(0,Et-A),bt=m+.012,Mi=bt,ye=!1,Ht=Math.max(Ht,.6),hi=m+4*w,[[E,.05,5.5],[E+12,.06,5],[E+19,.05,5],[E+24,.06,4],[E+31,.045,3.4],[E+36,.05,3.2]].forEach(F=>$(F[0],F[1],m+.012,w*2.1,.04,F[2])),ce(E,.4,m+.012),ce(E-12,.2,m+.012),[[E+36,.085],[E+43,.07],[E+48,.055]].forEach((F,k)=>zt(Pn(F[0]),F[1],.015+k*.012,4.2));{let F=f.createBufferSource(),k=f.createBiquadFilter(),Y=f.createGain();F.buffer=Hi(1.3,1.8),k.type="highpass",k.frequency.value=2600,k.Q.value=.5,Y.gain.setValueAtTime(1e-4,m),Y.gain.exponentialRampToValueAtTime(.055,m+.03),Y.gain.exponentialRampToValueAtTime(1e-4,m+1.2),F.connect(k),k.connect(Y),Y.connect(_),Y.connect(I),F.start(m)}}}function As(g){if(!f)return;let y=f.currentTime,m=[.17,.13,.1*Ce,.085*Ce,.07*Ce];Z.forEach((w,E)=>{w.g.gain.setTargetAtTime(m[E]*Zt,y,g||1.4)}),b.frequency.setTargetAtTime(230+2500*Math.pow(Ce,1.4),y,1)}function $m(){if(le||!f&&!wr())return!1;if(f.state==="suspended"&&f.resume(),!ue){ue=!0,_.gain.setTargetAtTime(jn(),f.currentTime,.9),As();try{sessionStorage.setItem("lw-ton","an")}catch{}}return Xi&&!$i&&($i=setInterval(function(){ue&&!le&&!Me&&!document.hidden&&f.state==="running"&&Si>=0&&Er(f.currentTime)},90)),!0}return{start:$m,laeuft:()=>ue&&!le,aus:()=>le,voraus:()=>f&&Xi?+(bt-f.currentTime).toFixed(3):null,schalte(){le=!le;try{sessionStorage.setItem("lw-ton",le?"aus":"an")}catch{}return le?(f&&_.gain.setTargetAtTime(0,f.currentTime,.15),ue=!1):$m(),!le},takt(g,y,m,w,E){if(!ue||le)return;let A=f.currentTime;Math.abs((E||0)-be)>.02&&(be=E||0,Me||_.gain.setTargetAtTime(jn(),A,2.2));let F=(tn?.55:Ke||St?.62:1)*(w?(.35+.65*d(me+.005,.62,y))*(1-.72*d(.84,.97,y))*((rt||Ke||St)&&Jn?.5:1):rt&&y>=L.ring[0]?.2+.12*d(L.linie,me,y):0);Math.abs(F-Ce)>.02&&(Ce=F,As());let k=Math.min(1,Math.abs(m)*9);G.gain.setTargetAtTime(k*.16,A,.12),re.frequency.setTargetAtTime(350+k*1500,A,.2),ki&&Ml(g,y,m,w,A,k);{let Y=y>=L.eng[0]&&y<L.zuend?Math.floor((y-L.eng[0])/(L.zuend-L.eng[0])*6):-1;Y>$n&&Y>=0&&m>0&&(zt(Le[Y],.03+.006*Y,0,1.3),ki&&ce(Y%2?Ft+7:Ft,.1+.035*Y)),$n=Y}if(at+=g,!ki&&at>13&&(at=0,Ne=(Ne+1)%Wt.length,Z.forEach((Y,j)=>Y.os.forEach(Se=>Se.frequency.setTargetAtTime(Wt[Ne][j],A,1.3)))),st-=g*(1+k*2),st<=0){st=((w?.7:1.8)+Math.random()*(w?1.9:3.2))*(1+2.5*be);let Y=w?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);(rt||Ke||St)&&y>=L.ring[0]||zt(kt[Y]*(Ne===1&&!ki?.943874:1),(w?.05:.035)*(1-.5*be),0,3)}},ereignis(g,y){if(!ue||le)return;let m=f.currentTime;if(ki&&h1(g,y,m),g==="bruch"){let w=f.createOscillator(),E=f.createGain();w.type="sine",w.frequency.setValueAtTime(96,m),w.frequency.exponentialRampToValueAtTime(30,m+1.5);let A=rt||St?.36:Xi?.6:1;E.gain.setValueAtTime(.9*A,m),E.gain.exponentialRampToValueAtTime(1e-4,m+2),w.connect(E),E.connect(_),w.start(m),w.stop(m+2.1);let F=f.createBufferSource(),k=f.createBiquadFilter(),Y=f.createGain();F.buffer=Hi(1.6,1.5),k.type="lowpass",k.frequency.setValueAtTime(8e3,m),k.frequency.exponentialRampToValueAtTime(160,m+1.4),Y.gain.value=.4*A,F.connect(k),k.connect(Y),Y.connect(_),Y.connect(I),F.start(m),(he==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:he==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:c==="u"||c==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((j,Se)=>zt(j,(rt?.07:.11)*(A<1?.7:1),.03+Se*.07,4.5)),Ce=.5,As()}else if(g==="werk"&&!Xi){let w=f.createOscillator(),E=f.createGain();w.type="sine",w.frequency.setValueAtTime(110,m),w.frequency.exponentialRampToValueAtTime(41,m+1.2),E.gain.setValueAtTime(.55,m),E.gain.exponentialRampToValueAtTime(1e-4,m+1.6),w.connect(E),E.connect(_),w.start(m),w.stop(m+1.7);let A=f.createBufferSource(),F=f.createBiquadFilter(),k=f.createGain();A.buffer=Hi(1.3,1.8),F.type="lowpass",F.frequency.setValueAtTime(400,m),F.frequency.exponentialRampToValueAtTime(5200,m+.5),k.gain.value=.16,A.connect(F),F.connect(k),k.connect(_),k.connect(I),A.start(m),(c==="s"?y?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:y?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((Y,j)=>zt(Y,.1-j*.012,.04+j*.09,4.2))}else if(g==="ring"){he==="w"?(zt(1318.51,.075,0,3.6),zt(2637.02,.03,.02,3),zt(1760,.035,.09,3.2)):(zt(1174.66,.075,0,3.6),zt(2349.32,.04,.02,3),zt(1760,.035,.09,3.2));let w=f.createBufferSource(),E=f.createBiquadFilter(),A=f.createGain();w.buffer=Hi(1.1,1.6),E.type="bandpass",E.Q.value=1.1,E.frequency.value=1500,A.gain.setValueAtTime(1e-4,m),A.gain.exponentialRampToValueAtTime(.04,m+.12),A.gain.exponentialRampToValueAtTime(1e-4,m+1),w.connect(E),E.connect(A),A.connect(_),A.connect(I),w.start(m)}else if(g==="enger")zt(he==="w"?659.25:587.33,.03,.1,2);else if(g==="zuenden2"){let w=f.createOscillator(),E=f.createOscillator(),A=f.createGain();w.type="sine",E.type="sine",w.frequency.value=he==="v"?98:he==="w"?110:c==="z2"?73.42:65.41,E.frequency.value=w.frequency.value*2;let F=f.createGain();F.gain.value=.3,E.connect(F),F.connect(A),A.gain.setValueAtTime(1e-4,m),A.gain.exponentialRampToValueAtTime(.4,m+.02),A.gain.exponentialRampToValueAtTime(1e-4,m+1.4),w.connect(A),A.connect(_),A.connect(I),w.start(m),E.start(m),w.stop(m+1.5),E.stop(m+1.5);let k=f.createBufferSource(),Y=f.createBiquadFilter(),j=f.createGain();k.buffer=Hi(.7,3),Y.type="lowpass",Y.frequency.value=1500,Y.Q.value=.5,j.gain.value=.13,k.connect(Y),Y.connect(j),j.connect(_),j.connect(I),k.start(m),(he==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((Se,ge)=>zt(Se[0],Se[1],.02+ge*.045,4.2))}else if(g==="muendung"&&!tn&&!Ke&&!St){let w=kt[2+y%8];zt(w,.05,0,3.4),zt(w*1.5,.018,.06,2.6);let E=f.createOscillator(),A=f.createGain();E.type="sine",E.frequency.value=w/4,A.gain.setValueAtTime(1e-4,m),A.gain.exponentialRampToValueAtTime(.07,m+.12),A.gain.exponentialRampToValueAtTime(1e-4,m+1.6),E.connect(A),A.connect(_),E.start(m),E.stop(m+1.7)}else if(g==="zuenden")zt(1174.66,.11,0,3.6),zt(2349.32,.035,.015,2.2),zt(1760,.045,.11,3.2);else if(g==="welle")zt(kt[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(g==="tipp")zt(kt[4+y%9],.016,0,.8);else if(g==="funke")zt(1174.66,.09,0,3),zt(1760,.06,.12,3.4);else if(g==="feld")zt(1174.66,.045,0,2.6),zt(1760,.03,.12,2.8);else if(g==="bahn")zt(kt[2+y%7],.04,0,2.2);else if(g==="idee")cn=p(y,0,1);else if(g==="wunsch"){let w=sn[Math.min(sn.length-1,Math.floor(cn*sn.length))];or(w,.13),zt(w*1.5,.04,.07,2.2)}},ducke(g){Me=g,f&&ue&&_.gain.setTargetAtTime(jn(),f.currentTime,g?Xi?.7:.25:.8)},pegel(){if(!q)return 0;let g=new Float32Array(q.fftSize);q.getFloatTimeDomainData(g);let y=0;for(let m=0;m<g.length;m++)y+=g[m]*g[m];return Math.sqrt(y/g.length)},zustand(){return f?f.state:"keiner"},messer(){return q},leiser(){return be},stille(g){Math.abs(g-Ts)<.01||(Ts=g,f&&ue&&!Me&&_.gain.setTargetAtTime(jn(),f.currentTime,.6))},stilleWert(){return Ts}}})(r);function xr(c){let f=c.length,_=[];for(let b=0;b<f;b++){let I=c[Math.max(0,b-1)],q=c[Math.min(f-1,b+1)],Z=(q[1]-I[1])/(q[0]-I[0]);if(b>0&&b<f-1){let G=(c[b][1]-I[1])/(c[b][0]-I[0]),re=(q[1]-c[b][1])/(q[0]-c[b][0]);Z=G*re<=0?0:Math.sign(G)*Math.min(Math.abs(Z),3*Math.abs(G),3*Math.abs(re))}_.push(Z)}return function(b){let I=0;for(;I<f-2&&b>c[I+1][0];)I++;let q=c[I],Z=c[I+1],G=Z[0]-q[0],re=p((b-q[0])/G,0,1),le=re*re,ue=le*re;return(2*ue-3*le+1)*q[1]+(ue-2*le+re)*G*_[I]+(-2*ue+3*le)*Z[1]+(ue-le)*G*_[I+1]}}let ev=1.35,Hp=.25,vf=[5,5],xf=null,nl=null,Vp=null,Gp=null,Wp=null,qp=null,Xp=null,Zp=null,Yp=null,ro=45,tv=112;function nv(){let c=en.aspect,f=Math.tan(ro*Math.PI/360),_=c<.8;vf=nt.map(Ne=>Math.max(Ne.b/((_?.94:.7)*2*f*c),Ne.h/(.62*2*f)));let[b,I]=nt,q=vf,Z=tt,G=L,re=_?1.25:1;nl=xr([[0,pe],[G.auftakt,pe+.1],[G.ideen[0],Ve],[.106,Ve+(Tt-Ve)*.205],[.13,Ve+(Tt-Ve)*.494],[.152,Ve+(Tt-Ve)*.759],[G.ideen[1],Tt],[G.zuend,Dt],[G.schuss,Dt+$t],[G.loesungen,Dt+$t+.55],[G.linie,He(nn-1)+.35],[.32,-2.3],[.347,-1.15],[G.eintritt,ot-.05],[G.bruch,0],[.378,3.4],[.392,5.2],[G.faecher,7.6],[G.lenken[0],U],[G.lenken[1],oe],[G.bahnen,oe+2.2],[.62,b.oben_s-2.8],[G.werk1[0],b.oben_s],[G.werk1[1],b.unten_s+.4],[G.werk1[2],b.unten_s+1.3],[G.andere,b.unten_s+4.8],[.762,I.oben_s-3.85],[G.werk2[0],I.oben_s],[G.werk2[1],I.unten_s+.4],[G.werk2[2],I.unten_s+1.3],[.875,I.unten_s+5],[.915,Z-2.5],[G.schluss,Z],[.945,Z+1.5],[1,Z+3]]);let le=_?.74:1,ue=[[0,.05,4.4],[G.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[G.ideen[1],.03,6.4],[.1815,-.02,5.95],[G.zuend,-.06,5],[G.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Ne=>[Ne[0],nl(Ne[0])-Ne[1]*2*Ne[2]*le*f,Ne[2]*le]),Me=Ne=>[Ne,nl(Ne)-ev];xf=xr(ue.map(Ne=>[Ne[0],Ne[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],Me(.408),Me(G.faecher),Me(G.lenken[0]),Me(G.lenken[1]),Me(G.bahnen),Me(.62),[.638,b.s-2.9],[G.werk1[1],b.s-.12],[G.werk1[2],b.s+.45],Me(G.andere),Me(.762),[.779,I.s-3],[G.werk2[1],I.s-.12],[G.werk2[2],I.s+.45],Me(.875),[.915,Z-3.2],[.935,Z-.1],[1,Z]]));let be=_?(6*Je+1.6)/(2*f*c):Math.max(p(innerHeight/(224*f)*.93,6.4,9.2),4.9/(f*c)),Ce=6.2;tv=_?0:112,Vp=xr(ue.map(Ne=>[Ne[1],Ne[2]]).concat([[-3.3,6.3*le],[-1.6,(_?5.3:6)*re],[-.4,(_?5.35:5.45)*re],[1.5,5.6*re],[4.2,be*.94],[6.5,be],[b.s-6.2,be],[b.s-1.6,q[0]],[b.s+.8,q[0]],[b.s+5.5,be],[I.s-6.5,be],[I.s-1.6,q[1]],[I.s+.8,q[1]],[Z-2,Ce],[Z,Ce]])),Gp=xr([[pe-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[Z,0]]),Wp=xr([[pe-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[b.s-5.5,.5],[b.s-1.2,0],[b.s+.8,0],[b.s+4.5,.5],[I.s-5.5,.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,.5],[Z-6,.5],[Z-1,0],[Z,0]]),qp=xr([[pe-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[b.s-5.5,1.5],[b.s-1.2,0],[b.s+.8,0],[b.s+4.5,1.5],[I.s-5.5,1.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,1.5],[Z-6,1.5],[Z-1,0],[Z,0]]),Oc=Hm(),Xp=xr([[pe-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,it],[Z,it]]),Zp=xr([[pe-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,it],[Z,it]]),Yp=xr([[pe-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[b.s-4,.42],[b.s-1.2,.24],[b.s+.8,.24],[b.s+5,.42],[I.s-4,.42],[I.s-1.2,.24],[I.s+.8,.24],[I.s+5,.42],[Z-3,.4],[Z-.5,.17],[Z,.17]]),Hp=.04*2*4.5*le*f*c,_t.uRadK.value=_?.85:1,si(_),gv()}let Yi=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(c=>{let f=c.getAttribute("data-lw-st").split(",");return{el:c,von:+f[0],bis:+f[1],ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(_=>({el:_,ab:+_.getAttribute("data-lw-ab")})),bleibt:c.querySelector(".lw-bleibt")}}),Kp=Yi.find(c=>c.ort==="anfrage"),bc=Kp?Kp.von:.935;function $p(c){let f=Yi.length?Yi[0].ort:"";return Yi.forEach(_=>{_.ort&&c>=_.von-.004&&(f=_.ort)}),f}l&&Yi.forEach(c=>{c.daV=!1,c.el.style.visibility="hidden"});let Jp=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Sc=e.querySelector(".lw-weg"),ao=0;function Qp(){return ao||(ao=Math.max(1,(Sc?Sc.offsetHeight:i.scrollHeight)-innerHeight)),ao}window.addEventListener("resize",function(){ao=0}),window.addEventListener("load",function(){ao=0});let il=1,iv=0;function sv(){if(il>Yi.length||iv++%3)return;let c=il>1?Yi[il-1]:null,f=Yi[il]||null;c&&!(c.sicht>0)&&(c.el.style.opacity="0",l&&(c.el.style.visibility="hidden")),f&&!(f.sicht>0)&&(f.el.style.visibility="visible",f.el.style.opacity=".012"),il++}let jp=-9,em=-9,tm=0;function rv(c,f){let _=innerHeight;Math.abs(c-jp)<1e-6&&Math.abs(f-em)<.004&&_===tm||(jp=c,em=f,tm=_,Yi.forEach((b,I)=>{let q=b.dv||(b.dv=1/Af(b.von)),Z=b.db||(b.db=1/Af(b.bis)),G=b.von<=0?1:d(b.von-.004*q,b.von+.012*q,c),re=b.bis>=1?1:1-d(b.bis-.012*Z,b.bis+.004*Z,c),le=Math.min(G,re);if(le<=0&&b.sicht===0&&!(b.bleibt&&c>b.bis&&c<b.bis+.06))return;let ue=le;if(b.bleibt){let be=1-d(b.bis+.03*Z,b.bis+.044*Z,c),Ce=Math.min(G,be);ue=Math.max(le,Ce);let Ne=ue>.001?le/ue:0;b.el.style.setProperty("--lw-rest",Ne.toFixed(3)),b.el.style.setProperty("--lw-glanz",p((Ce-le)*1.4,0,1).toFixed(3))}if(b.sicht=ue,b.el.style.opacity=ue.toFixed(3),l){let be=ue>.001;be!==b.daV&&(b.daV=be,b.el.style.visibility=be?"":"hidden")}let Me=I===0?-d(0,L.auftakt*1.12,c)*.12*_:(re-G)*.07*_+((b.von+b.bis)/2-c)*60;b.el.style.transform="translate3d("+(b.ort==="anfrage"?0:-f*9).toFixed(1)+"px,"+Me.toFixed(1)+"px,0)",b.el.classList.toggle("lw-da",le>.6),b.spaet.forEach(be=>{be.el.style.opacity=(d(be.ab,be.ab+.014/Af(be.ab),c)*(b.bleibt&&ue>.001?le/ue:1)).toFixed(3)})}),Jp.forEach(b=>{let I=+b.getAttribute("data-lw-sprung");b.setAttribute("aria-current",Math.abs(c-I)<.06?"true":"false")}))}function wc(c,f){window.scrollTo({top:Rf(c)*Qp(),behavior:f?"auto":"smooth"})}Yi.forEach((c,f)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||wc(f===0?0:(c.von+c.bis)/2,!0)})}),Jp.forEach(c=>{c.addEventListener("click",function(){wc(+c.getAttribute("data-lw-sprung"))})});let nm=document.querySelector("#menue [data-kontakt]");nm&&nm.addEventListener("click",function(c){c.preventDefault(),wc(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let f=$p(Math.max(0,an));f==="loesungen"&&!/\/lichtwerk\/([o-z]{1,2}\d?\/)?$/.test(c.getAttribute("href").split("#")[0])&&(f="linie"),c.href=c.getAttribute("href").split("#")[0]+(f&&f!=="anfang"?"#zu="+f:"")})});let sl=e.querySelector(".lw-weiter"),_f=sl?sl.querySelector("span"):null,im=performance.now(),yf=!1,Mf=0,X2=e.querySelector(".lw-start"),er=null;function Vr(){let c=mn.laeuft();i.classList.toggle("lw-ton-an",c),er&&(er.setAttribute("aria-pressed",c?"true":"false"),er.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),er.title=c?"Musik aus":"Musik an")}function bf(){i.classList.add("lw-gewaehlt"),Mf=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(er=document.createElement("button"),er.type="button",er.className="rund lw-ton",er.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(er,c.firstChild),er.addEventListener("click",function(){mn.laeuft()||mn.aus()?mn.schalte():mn.start(),Vr(),bf()}));let f=e.querySelector("[data-lw-los]"),_=e.querySelector("[data-lw-leise]");f&&f.addEventListener("click",function(){mn.aus()?mn.schalte():mn.start(),Vr(),bf(),mn.ereignis("funke"),_t.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),_&&_.addEventListener("click",function(){mn.aus()||mn.schalte(),Vr(),bf()});let b="";try{b=sessionStorage.getItem("lw-ton")||""}catch{}if(b&&i.classList.add("lw-gewaehlt"),b==="an"){mn.start();let I=function(){mn.start(),Vr(),window.removeEventListener("pointerdown",I,!0),window.removeEventListener("keydown",I,!0)};window.addEventListener("pointerdown",I,!0),window.addEventListener("keydown",I,!0)}Vr()})();let Sf=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Ci=e.querySelector(".lw-live"),wf=Ci?Ci.querySelector("iframe"):null,av=Ci?Ci.querySelector("[data-lw-live-name]"):null,ov=Ci?Ci.querySelector("[data-lw-live-neu]"):null,Ss=!1;function sm(c){let f=nt[c],_=Sf[c];if(!Ci||Ss)return;let b=_.getBoundingClientRect();Ci.style.setProperty("--x",b.left+"px"),Ci.style.setProperty("--y",b.top+"px"),Ci.style.setProperty("--w",b.width+"px"),Ci.style.setProperty("--h",b.height+"px"),av.textContent=f.name,ov.href=f.url.split("?")[0],wf.title="Website "+f.name,wf.src=f.url,Ci.hidden=!1,Ci.offsetWidth,Ci.classList.add("lw-auf"),i.classList.add("lw-fest"),Ss=!0,mn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+f.name);let I=Ci.querySelector("[data-lw-live-zu]");I&&I.focus()}function Ec(c){if(Ss){if(Ss=!1,Ci.classList.remove("lw-auf"),i.classList.remove("lw-fest"),mn.ducke(!1),setTimeout(function(){Ss||(Ci.hidden=!0,wf.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}$f.getDelta(),Mf=performance.now()+7e3}}if(Sf.forEach((c,f)=>{c.addEventListener("click",function(){mn.start(),Vr(),sm(f)})}),Ci){let c=Ci.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){Ec(!1)})}window.addEventListener("popstate",function(){Ec(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&Ss&&Ec(!1)});let Gr=e.querySelector("form"),oo=0,lv=0;function cv(){if(!Gr)return;let c=_=>{let b=Gr.querySelector('[name="'+_+'"]');return b&&b.value.trim()?1:0},f=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");f>oo&&mn.ereignis("feld"),oo=f,Gr.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}Gr&&(Gr.addEventListener("input",function(){_t.uPuls.value=Math.min(1,_t.uPuls.value+.5),mn.ereignis("tipp",lv++),cv()}),Gr.addEventListener("focusin",function(){_t.uPuls.value=Math.max(_t.uPuls.value,.6),mn.start(),Vr()}));let Ef=!1,Wr=0,an=-1,rl=0,Pi=0,qr=0,Xr=0,_r=0,Zr=0,Yr=!1,tr=null,rm=0,ya=0,Kr=0,al=0;window.addEventListener("wheel",function(c){!Ss&&c.deltaX&&(Kr=p(Kr+c.deltaX*.0018,-1,1)),!Ss&&an>.985&&c.deltaY&&(nr=p(nr+c.deltaY*.0011,0,1))},{passive:!0});let nr=0,Tc=null;window.addEventListener("touchstart",function(c){Tc=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(Tc===null||!c.touches[0]||an<.985)return;let f=c.touches[0].clientY;nr=p(nr+(Tc-f)*.0025,0,1),Tc=f},{passive:!0}),document.addEventListener("keydown",function(c){an<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?nr=p(nr+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(nr=p(nr-.15,0,1)))}),document.addEventListener("keydown",function(c){Ss||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?Kr=p(Kr-.55,-1,1):c.key==="ArrowRight"&&(Kr=p(Kr+.55,-1,1)))});let am=1960,om=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],uv=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],lm=c=>f=>{let _=0;for(;_<c.length-2&&f>c[_+1][0];)_++;let b=c[_],I=c[_+1];return b[1]+(I[1]-b[1])*d(b[0],I[0],f)},Tf=lm(l?uv:om),ir={r:am/1400},yr=4e3,sr=new Float64Array(yr+1);{let c=1/yr,f=I=>{let q=0,Z=I(0);for(let G=1;G<=yr;G++){let re=I(G*c);q+=(Z+re)*c/2,Z=re}return q};ir.f=1+(ir.r-1)/f(lm(om));let _=0,b=Tf(0);for(let I=1;I<=yr;I++){let q=Tf(I*c);_+=(b+q)*c/2,b=q,sr[I]=_}if(l){ir.r=1+(ir.f-1)*_;let I=ir.r*1400-am;if(Sc&&I>.5){let q=document.createElement("div");q.style.height=I.toFixed(1)+"vh",Sc.appendChild(q),ao=0}}for(let I=0;I<=yr;I++)sr[I]=I*c+(ir.f-1)*sr[I]}function Af(c){return 1+(ir.f-1)*Tf(c)}function Rf(c){let f=p(c,0,1)*yr,_=Math.min(yr-1,Math.floor(f));return p((sr[_]+(sr[_+1]-sr[_])*(f-_))/ir.r,0,1)}function hv(c){let f=p(c,0,1)*ir.r,_=0,b=yr;for(;b-_>1;){let I=_+b>>1;sr[I]<=f?_=I:b=I}return p((_+(f-sr[_])/Math.max(1e-12,sr[b]-sr[_]))/yr,0,1)}function Ac(){Wr=tr!==null?tr:hv(p((window.scrollY||i.scrollTop)/Qp(),0,1))}window.addEventListener("scroll",function(){Ac(),im=performance.now(),(window.scrollY||0)>30&&(yf=!0,Wr>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Mr=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let f=c.clientX/innerWidth*2-1,_=c.clientY/innerHeight*2-1;if(rm+=Math.hypot(f-qr,_-Xr),qr=f,Xr=_,Yr=!0,Ef=c.pointerType==="mouse",Mr&&c.pointerType==="mouse"){Mr.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",Mr.classList.add("lw-an");let b=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Mr.classList.toggle("lw-tauchen",!!(b&&b.hasAttribute("data-lw-tauch"))),Mr.classList.toggle("lw-klick",!!(b&&!b.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Yr=!1,Mr&&Mr.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(Yr=!1)});let Rc=new tc,Z2=h(),qs=h(),cm=new zs,lo=h();function fv(c,f,_){return Rc.setFromCamera({x:c,y:-f},en),en.getWorldDirection(qs),cm.setFromNormalAndCoplanarPoint(qs,lo),Rc.ray.intersectPlane(cm,_)}window.addEventListener("pointerdown",function(c){if(Ss)return;let f=c.target;if(f&&f.closest&&f.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let _=fv(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,h());_&&(_t.uWelle1.value.set(_.x,_.y,_.z,_t.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!mn.aus()&&(mn.start(),Vr()),mn.ereignis("welle"))});let um=e.querySelector(".lw-buehne"),fs={w:0,h:0,pr:0,sch:0};function Cf(){let c=um.clientWidth||innerWidth,f=um.clientHeight||innerHeight,_=c/f,b=ii.getPixelRatio(),I=f;l&&fs.w===c&&fs.pr===b&&fs.sch===pr&&Math.abs(f-fs.h)<fs.h*.22&&(I=fs.h),(fs.w!==c||fs.h!==I||fs.pr!==b||fs.sch!==pr)&&(fs.w=c,fs.h=I,fs.pr=b,fs.sch=pr,ii.setSize(c,I,!1),_a.setPixelRatio(b),_a.setSize(c,I),uf.setSize(Math.max(2,Math.round(c*b*(l?.5:.75))),Math.max(2,Math.round(I*b*(l?.5:.75))))),xa.uniforms.uAufl.value.set(c*b,I*b),en.aspect=_,ro=_>=1.25?45:p(2*Math.atan(Math.tan(27*Math.PI/180)/_)*180/Math.PI,45,92),en.fov=ro,en.updateProjectionMatrix();let q=I*b;_t.uSeit.value=_,_t.uTanH.value=Math.tan(ro*Math.PI/360),_t.uBildPx.value=q,_t.leereGroesse.value=q*.012,_t.staubGroesse.value=q*.014,_t.ideenGroesse.value=q*.028,_t.flussGroesse.value=q*.01,nv(),an=-1,co.forEach(Z=>{Z.breit=0})}let hm=e.querySelector(".lw-schilder"),co=[],ol=h();function Cc(c,f){let _=document.createElement("span");_.className="lw-schild"+(f?" "+f:""),_.innerHTML=c,hm&&hm.appendChild(_);let b={el:_,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(I,q,Z){let G=p(I||0,0,1),re=1;if(b.k=1,G>.004){ol.copy(b.ort).applyMatrix4(en.matrixWorldInverse);let le=-ol.z;if(le<.3)G=0;else{G*=d(b.nah*.5,b.nah,le)*(1-d(b.fern*.7,b.fern,le)),re=b.fest?1:p(5.5/le,b.kMin||.55,b.kMax||1.3),b.zug&&(re*=1-.3*b.zug),b.k=re,ol.applyMatrix4(en.projectionMatrix),b.breit||(b.breit=Math.max(_.offsetWidth,b.platz?b.platz.offsetWidth:0)||1);let ue=b.breit*re/2;b.x=b.randX?b.randX>0?innerWidth-16-ue:16+ue:p((ol.x*.5+.5)*innerWidth+(q||0)+b.seite*(ue+b.luft),ue+10,innerWidth-ue-10),b.y=(-ol.y*.5+.5)*innerHeight+(Z||0)+b.hoch,G*=d(l?112:64,l?150:104,b.y)}}if(G<=.004){b.da&&(b.da=!1,_.style.opacity="0",_.style.visibility="hidden");return}b.da||(b.da=!0,_.style.visibility="visible"),_.style.opacity=G.toFixed(3),_.style.transform="translate3d("+b.x.toFixed(1)+"px,"+b.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+re.toFixed(3)+")"}};return co.push(b),b}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){co.forEach(c=>{c.breit=0})});let Pc=e.querySelector(".lw-satzpunkt"),uo=Yi.length?Yi[0].el:null,pi=h(),ll=h(),Y2=h(),zi=h(),Ma=0,K2=0,$2=0,J2=0,dv=-1,ba=0,Q2=0,fm=0,dm=0,pm=0,$r=h(),mm=h(),j2=h(),ds=h(),gm=h(),ho=new Ti,vm=new Ti;function eb(c,f){if(Ma<.3)return-1;let _=-1,b=l?38:26;for(let I=0;I<ri;I++){let q=We[I];if(q.sx<-900)continue;let Z=Math.hypot(q.sx-c,q.sy-f);Z<b&&(b=Z,_=I)}return _}let pv=null,tb=6,Ic=-9,Pf=.5,If=2.2,Lc=-1,xm=0,Lf=!1,_m=0,ym=0,nb=null,fo=-9,Df=-99,Uf=0,Mm=.8,mv=.02,bm=.095,Oi=0,Xs=0,Sa=0,Dc=gt,wa=null,rr=-99,Ff=-99,Nf=null,Sm=new Ti,wm=new Ti,Bf=h(),Em=new Ti,cl=0,po=0,zf=-9,Tm=!1,ul=h(0,-Dt,0),hl=0,fl=0;function Am(c,f){let _=d(pe+.05,pe+.7,c)*(1-d(Ve+.9,Tt-.45,c));return f.set(Math.sin((c-pe)*1.9)*Hp*_,-c,0)}function ib(c,f,_){Rc.setFromCamera({x:c/innerWidth*2-1,y:-(f/innerHeight*2-1)},en);let b=Rc.ray;return Math.abs(b.direction.z)<1e-5?null:_.copy(b.direction).multiplyScalar(-b.origin.z/b.direction.z).add(b.origin)}function gv(){We.forEach(function(c){Am(Ve+(Tt-Ve)*c.g,c.heim).add(c.ab)})}let dl=Cc(Ie.funke,l?"lw-marke lw-mittig":"lw-marke");l?dl.hoch=30:(dl.seite=1,dl.luft=20),dl.wo=function(){return dl.ort.copy(pi),d(L.funke[0]+.001,L.funke[0]+.012,an)*(1-d(L.funke[1]-.01,L.funke[1]+.001,an))};function Uc(c,f){let _=Cc(c,"lw-wunsch");return _.kMin=.98,l?(_.seite=f?1:-1,_.luft=-22,_.hoch=-19,_.kMax=1):(_.seite=f?1:-1,_.luft=13,_.el.classList.add(f?"lw-nach-rechts":"lw-nach-links")),_}let Rm=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',vv=Ie.fest.slice(),Fc=[];function xv(){let c=vv.shift();if(!c){let f=Ie.versteckt.filter(_=>Fc.indexOf(_)<0);c=f[Math.floor(Math.random()*f.length)]||Ie.versteckt[0]}return Fc.push(c),Fc.length>10&&Fc.shift(),c}let _v=[];for(let c=0;c<6;c++){let f=Uc("",!0);f.el.classList.add("lw-versteckt"),f.pt=-1,f.a=0,f.ziel=0,f.rechts=null,f.wo=function(){if(f.pt<0||f.a<.004)return 0;let _=We[f.pt];f.ort.copy(_.ort);let b=_.sx>=innerWidth/2;return b!==f.rechts&&(f.rechts=b,f.seite=b?1:-1,f.breit=0,l||(f.el.classList.toggle("lw-nach-rechts",b),f.el.classList.toggle("lw-nach-links",!b))),f.a},_v.push(f)}let Ii=We.map((c,f)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,f)),Of=(function(){let c=Ie.versteckt.slice();for(let f=c.length-1;f>0;f--){let _=Math.floor(S()*(f+1)),b=c[f];c[f]=c[_],c[_]=b}return Ie.fest.concat(c).map(function(f){let _=Uc(Rm(f),!0);_.el.classList.add("lw-versteckt"),_.text=f,_.id=null,_.hoch0=_.hoch;let b=null;return _.wo=function(){let I=_.id;return!I||I.lbl<.004?(b=null,_.zug=0,0):(_.ort.copy(I.ort),b===null&&(b=I.sx>=cs||I.sx<-900,_.seite=l?0:b?1:-1,_.breit=0,l||(_.el.classList.toggle("lw-nach-rechts",b),_.el.classList.toggle("lw-nach-links",!b)),_.el.classList.remove("lw-plopp"),_.el.offsetWidth,_.el.classList.add("lw-plopp")),_.hoch=_.hoch0+(I.schieb||0),_.zug=I.zug||0,I.lbl*(I.dimm===void 0?1:I.dimm)*d(ws-8,ws-34,I.sy+_.hoch+12))},_})})(),Nc=()=>Of.find(c=>!c.id)||Of.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||Of.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,f)=>(c.id.seit||0)-(f.id.seit||0))[0];function yv(c){if(c.schild)return!0;let f=Nc();return f?(f.id&&(f.id.schild=null,f.id.spruch=null),f.id=c,c.schild=f,c.spruch=f.text,!0):!1}We.forEach(function(c){if(!c.text)return;let f=Uc(c.text,c.ab.x>0);if(!c.versteckt){f.wo=function(){return f.ort.copy(c.ort),c.sicht};return}f.el.classList.add("lw-versteckt");let _=null,b=!1;f.wo=function(){if(c.sicht<.004)return b=!1,0;b||(b=!0,f.el.innerHTML=Rm(xv()),f.breit=0),f.ort.copy(c.ort);let I=c.sx>=innerWidth/2;return I!==_&&(_=I,f.seite=I?1:-1,f.breit=0,l||(f.el.classList.toggle("lw-nach-rechts",I),f.el.classList.toggle("lw-nach-links",!I))),c.sicht}});let cs=0,br=0,kf=Yi.find(c=>c.ort==="ideen")||null,Cm=kf?kf.el.querySelector("h2"):null,ws=600,Mv=["funke","linie","loesungen"].map(c=>Yi.find(f=>f.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function bv(){let c=Cm?Cm.getBoundingClientRect().top-(kf.sicht<.5?innerHeight*.075:0):innerHeight*.74;Mv.forEach(f=>{f.s.sicht>.03&&(c=Math.min(c,f.h2.getBoundingClientRect().top))}),ws=c}function Hf(c,f){let _=innerWidth,b=innerHeight;if(c.sx<-900)return!1;let I=c.schild||Nc(),q=(I&&(I.breit||I.el.offsetWidth)||230)*p(5.5/Math.max(.5,_t.uFokus.value-c.nah),.98,1.3);if(l)return(f?c.vz<.3||c.nah<.35||c.sy<172||c.sy>ws-60:c.vz<.1||c.sy<120||c.sy>ws-26)?!1:!(Math.abs(c.sy-19-br)<32&&Math.abs(p(c.sx,q/2+10,_-q/2-10)-cs)<q/2+22);if(f){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(b*.69,ws-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>ws-30||c.sx<8||c.sx>_-8)return!1;let Z=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=cs;if((Z?_-c.sx:c.sx)<13+q+(f?18:0))return!1;let G=Z?c.sx:c.sx-13-q,re=Z?c.sx+13+q:c.sx;return!(Math.abs(c.sy-br)<34&&cs>G-26&&cs<re+26)}function Sv(c){let f=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=ws-26&&c.sx>20&&c.sx<f-20;if(c.sy<80||c.sy>ws-30||c.sx<8||c.sx>f-8)return!1;let _=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?f-c.sx:c.sx)>=13+_*.9}let Pm=new Ti,Vf=h(),Im=h(),pl=h();function wv(c){let f=ba;if(f<.05)return 1.5;Im.set(ds.x/f,ds.y/f,0),Vf.copy(c.weit).applyQuaternion(ho);let _=innerHeight/(2*Math.tan(en.fov*Math.PI/360)),b=_t.uFokus.value,I=Math.max(.01,Vf.length()),q=0;for(let Z=1;Z<=6;Z++){let G=Z*.25;Pm.setFromAxisAngle(Im,f*G),pl.copy(Vf).applyQuaternion(Pm);let re=_/Math.max(1,b-pl.z),le=cs+pl.x*re,ue=br-pl.y*re;if(pl.z/I<.06||ue<96||ue>ws-36||le<40||le>innerWidth-40)break;q=G}return q}function Ev(c){let f=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>ws-56)return!1;if(l)return!0;let _=c.schild||Nc(),b=(_&&(_.breit||_.el.offsetWidth)||230)*1.06,I=c.sx>=cs;if((I?f-c.sx:c.sx)<13+b+10)return!1;let q=I?c.sx:c.sx-13-b,Z=I?c.sx+13+b:c.sx;return!(Math.abs(c.sy-br)<34&&cs>q-26&&cs<Z+26)}function Tv(c){let f=c.schild||Nc(),_=(f&&f.breit||230)*1.1,b=c.sx>=cs,I=l?p(c.sx,_/2+10,innerWidth-_/2-10)-_/2:b?c.sx:c.sx-15-_,q=I+_+(l?0:15),Z=c.sy+(l?-19:0);for(let G=0;G<Ii.length;G++){let re=We[Ii[G]];if(re===c||!(re.zeigen&&re.t===0||re.lbl>.02)||re.sx<-900)continue;if(Math.abs(re.sy-c.sy)<26&&Math.abs(re.sx-c.sx)<70)return!1;let le=re.schild;if(!le)continue;let ue=(le.breit||230)*(le.k||1)/2,Me=le.da?le.x:re.sx+(le.seite||0)*(ue+13),be=le.da?le.y:re.sy;if(Math.abs(be-Z)<42&&I<Me+ue+16&&q>Me-ue-16)return!1}return!0}function Lm(c){let f=c.schild;if(!f||c.sx<-900)return 0;let _=(f.breit||230)*(f.k||1)/2,b=(f.seite||0)*(_+(f.luft||13));for(let I=0;I<Ii.length;I++){let q=We[Ii[I]];if(q===c||!(q.lbl>.03)||!q.schild||!q.schild.da)continue;let Z=q.schild,G=Z.breit*(Z.k||1)/2;for(let re=1;re<=5;re++){let le=re/6,ue=c.sx+(cs-c.sx)*le+b,Me=c.sy+(br-c.sy)*le+(f.hoch||0);if(Math.abs(ue-Z.x)<_+G+10&&Math.abs(Me-Z.y)<30)return 0}}return 1}yn.forEach(function(c,f){let _=Uc(c.text,c.seite>0),b=He(f),I=f===0,q=f===nn-1;_.el.classList.add("lw-antwort","lw-zufluss"),c.schild=_,l?(_.randX=c.seite,_.hoch=-34,_.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(_.luft=6,_.hoch=2),_.wo=function(){let Z=_t.uFront.value,G=Z-b;return!(an>L.zuend)||G<-Ge-Ue||G>1.6?0:(_.ort.copy(c.p[0]),l?(I?d(-Ge+.05,-Ge+.3,G):d(-Ue-.02,-Ue+.08,G))*(1-(q?d(.25,.5,G):d(-.08,.02,G))):d(-Ge,-Ge+.28,G)*(1-d(.9,1.3,G)))}});let Av=1.9,Dm=.14,Rv=.96,Cv=2.2,Um=.995,Gf=c=>Um-bm-c*mv,Fm=-9,Nm=0;function Pv(c,f,_){let b=Math.tan(en.fov*Math.PI/360),I=p(_,pe,ot);Am(I,ll),en.getWorldDirection(qs);let q=2*Math.max(.5,zi.copy(ll).sub(en.position).dot(qs))*b/innerHeight,Z=1-d(Ve+.9,Tt-.45,I);ll.x+=_r*20*q*Z*ya,ll.y-=Zr*12*q*Z*ya,pi.copy(ll),mi.copy(pi).project(en),cs=(mi.x*.5+.5)*innerWidth,br=(-mi.y*.5+.5)*innerHeight;let G=to.material.uniforms,re=1,le=0,ue=2.4,Me=f*.045/L.auftakt,be=Math.exp(-Math.pow((Me-.036)/.0055,2));ym<.034&&Me>=.034&&Me<.05&&Pi>0&&(mn.ereignis("zuenden"),Ic=Ct,Pf=Ct*7.31%1),ym=Me,Me<.05?(re=d(.031,.037,Me),le=0,ue=2.4,Pc&&(Pc.style.opacity=(1-d(.016,.025,Me)).toFixed(3)),uo&&(uo.style.setProperty("--lw-weg",d(.004,.026,Me).toFixed(3)),uo.style.setProperty("--lw-fort",d(.002,.012,Me).toFixed(3))),Lf=!1):Lf||(Lf=!0,Pc&&(Pc.style.opacity="0"),uo&&(uo.style.setProperty("--lw-weg","1"),uo.style.setProperty("--lw-fort","1")));let Ce=(_-Ve)/(Tt-Ve),Ne=Ae(f),at=Ne>0&&f<ve;Uf=Ce;let st=!at&&f>=ve?ri:0,dt=0,tn=0,rt=0,Ke=!1;{let qt=p((f-L.ring[0])/(L.ring[1]-L.ring[0]),0,1);Sa=1-(1-qt)*(1-qt)*(1-qt)}{let qt=p((f-L.eng[0])/(L.zuend-L.eng[0]),0,1);Oi=qt*qt*(.55+.45*qt)}if(Xs=d(L.zuend-.003,L.zuend+.0015,f),Dc=(Rt+(gt-Rt)*Math.pow(1-Oi,1.25))*(.1+.9*Sa),at){let qt=_t.uZug.value*.18/(Tt-Ve),Nt=d(.03,.4,Math.abs(_t.uZug.value)),Wn=d(.3,1,Ne)*(1-d(ve-.0035,ve-4e-4,f));Ma=d(Bi[0],Bi[1],Ce)*(1-d(Bi[2],Bi[3],Ce));{let V=Yr?qr-fm:0,H=Yr?Xr-dm:0;fm=qr,dm=Xr;let Be=Math.abs(V)<.4&&Math.abs(H)<.4?1:0,bn=1-Math.exp(-c*5),Yt=Math.max(c,.008),ui=1-Math.exp(-c*9);hl+=(qr-hl)*ui,fl+=(Xr-fl)*ui;let Ht=Math.max(Math.abs(hl),Math.abs(fl)),qn=Math.hypot(hl,fl)||1,Si=Av*Math.pow(p((Ht-Dm)/(Rv-Dm),0,1),Cv)*ya*(Ef?1:0),Ki=(-(V/Yt)*1.35*Be-hl/qn*Si-al*1+(l?.3:.03))*Wn,yi=(-(H/Yt)*1.35*Be-fl/qn*Si-p(Pi*22,-.5,.5)*Wn*(1-d(.45,.62,Ce)))*Wn;ds.x+=(yi-ds.x)*bn,ds.y+=(Ki-ds.y)*bn;{let xn=Math.hypot(ds.x,ds.y);xn>3.4&&ds.multiplyScalar(3.4/xn)}let oi=Math.hypot(ds.x,ds.y);oi>1e-5&&(gm.set(ds.x/oi,ds.y/oi,0),vm.setFromAxisAngle(gm,oi*c),ho.premultiply(vm).normalize(),pm+=oi*c),ba=oi}en.getWorldDirection(qs),mm.copy(en.position).sub(pi).normalize(),Bf.set(0,-_,0),Sm.copy(Em).invert().premultiply(Jr),Em.copy(Jr);let ai=En;for(let V=0;V<ri;V++){let H=We[V],Be=p((Ce-(H.g-H.reise))/H.reise,0,1);Be>0&&!H.los&&(H.flugMit=!!(H.zeigen&&H.schild));let bn=Be>0&&H.flugMit,Yt=bn?Be*(.55+.45*Be):Be*Be*(.3+.7*Be);if(H.eFlug=Yt,Be>0&&Be<1){(H.eAlt===null||H.eAlt===void 0)&&(H.eAlt=Yt,H.ev=0,H.bew=0);let xn=(Yt-H.eAlt)/Math.max(c,.001),ei=Math.sign(H.ev)*d(.05,.25,Math.abs(H.ev));H.eAlt=Yt,H.ev+=(xn-H.ev)*(1-Math.exp(-c*6)),H.bew+=(ei-H.bew)*(1-Math.exp(-c*(ei*H.bew>=0&&Math.abs(ei)>Math.abs(H.bew)?7:4.5)))}else H.eAlt=null,H.ev=0,H.bew=0;let ui=d(H.geb,H.geb+.26,Ne);H.eb=ui;let Ht=.8+.2*Math.sin(Ct*(.45+H.k%.9)+H.k)+.55*Math.pow(Math.max(0,Math.sin(Ct*(.11+H.k*7.7%.09)+H.k*3.1)),60),qn=ui*(1-d(.88,1,Be)),Si=.024*(1-Yt);if($r.copy(H.heim),!H.text||H.versteckt){mi.copy(pi).addScaledVector(H.weit,1+.6*(1-ui)*(1-ui)),$r.lerp(mi,Ma);let xn=H.weit.dot(mm),ei=xn/Math.max(.01,H.weit.length());H.dvz=(H.dvz||0)+((ei-(H.vz||0))/Math.max(c,.001)-(H.dvz||0))*(1-Math.exp(-c*4)),H.vz=ei,H.nah=xn}if(Be>0){if(H.los||(H.los=h().copy($r),H.tVor=Be,H.tBew=Ct,Be<.7&&(H.flugMit||H.hell>1.2)&&(H.schweif=Ms())),Be>H.tVor+1e-6&&(H.tBew=Ct),bn){let xn=d(0,.4,Be)*p((Be-H.tVor)/Math.max(c,.001)/.25,0,1);xn>.001&&(wm.identity().slerp(Sm,xn),H.los.sub(Bf).applyQuaternion(wm).add(Bf))}H.tVor=Be,$r.copy(H.los)}else H.los=null,H.flugMit=!1;if((Be<=0||Be>=1)&&H.schweif>=0){let xn=H.schweif*(kn+1)*2;for(let ei=0;ei<(kn+1)*2;ei++)ai.aa[xn+ei]=0;mr(H)}H.t=Be;let Ki=Math.exp(-Math.max(0,Ct-H.klick)*1.6),yi=p(Be-qt/H.reise,0,1);H.ort.set($r.x+Math.sin(Ct*.33+H.k)*Si,$r.y+Math.sin(Ct*.29+H.k*1.7)*Si,$r.z).lerp(pi,Yt);{let xn=bn?yi*(.55+.45*yi):yi*yi*(.3+.7*yi);zi.copy($r).lerp(pi,xn)}if(H.schweif>=0&&H.los){let xn=Math.abs(H.bew||0),ei=(H.bew||0)<0,jt=(bn?.24:.17)*d(0,.7,xn),ne=qn*d(0,.09,Be)*(1-d(.8,.97,Be))*(bn?.62:.2*Math.min(1.5,H.hell))*d(0,.45,xn),xe=(bn?7.5:4.2)*(l?.8:1);Sr.copy(pi).sub(H.los).normalize();for(let $e=0;$e<=kn;$e++){let rn=(H.schweif*(kn+1)+$e)*2,bt=$e*jt/kn,Et=ei?Math.min(1,Yt+bt):Math.max(0,Yt-bt);mi.copy(H.los).lerp(pi,Et),ai.pos.set([mi.x,mi.y,mi.z,mi.x,mi.y,mi.z],rn*3),ai.tan.set([Sr.x,Sr.y,Sr.z,Sr.x,Sr.y,Sr.z],rn*3),ai.aa[rn]=ai.aa[rn+1]=(ei?Yt+bt<1:Yt>bt)?ne:0,ai.bb[rn]=ai.bb[rn+1]=xe*(1-.82*$e/kn)}Ke=!0}qn>.05?(mi.copy(H.ort).project(en),H.sx=(mi.x*.5+.5)*innerWidth,H.sy=(-mi.y*.5+.5)*innerHeight):H.sx=-999,H.hov=H.lbl,ls.set([H.ort.x,H.ort.y,H.ort.z,zi.x,zi.y,zi.z],V*6);let oi=H.schweif>=0&&Be>0?d(0,.12,Be)*d(0,.5,Math.abs(H.bew||0)):0;Ai[V*2]=qn*H.hell*(Ht+1.3*Yt)*(1+1.4*H.hov+2.2*Ki+(bn?.9:.5)*oi),Ai[V*2+1]=qn*H.hell*(Be>0&&Be<1?1:0)*Nt*(H.schweif>=0?.35:1),Ri[V*2]=H.gr*(1+.6*H.hov+.9*Ki+(bn?.35:.15)*oi),Ws[V*2]=Ws[V*2+1]=Math.min(1,H.hov*1.6+(bn?1:0)),H.sicht=H.versteckt?H.hov*qn:d(H.auf,H.auf+.07,Ce)*(1-d(.55,.92,Be)),st+=d(0,.028,Ce-H.g);{let xn=(Ce-H.g)/.06;xn>0&&xn<1&&(dt+=Math.sin(xn*Math.PI)*(1-xn))}Ce>=H.g&&tn++,Be>=.94&&rt++}dt=Math.min(dt,1.1),po+=(dt-po)*(1-Math.exp(-c*5)),dt=po;{let V=l?2:6,H=1-Math.exp(-c*7),Be=Ce>Mm,bn=innerWidth,Yt=ba<.5,ui=Yt?1.5:.7;bv(),Ce<Mm-.02&&We.forEach(jt=>{jt.fin=!1}),Ii.forEach(jt=>{let ne=We[jt];ne.t>=.985?ne.zeigen&&(ne.zeigen=!1,ne.sperre=Ct+2):ne.t>0&&ne.t<.9&&Pi<0&&ne.flugMit&&!ne.zeigen&&ne.schild&&ne.schild.id===ne?(ne.zeigen=!0,ne.seit=Ct,ne.dimm=1):ne.zeigen&&ne.t===0&&!(Be&&ne.fin?ne.sx>0&&ne.sx<bn&&ne.sy>60&&ne.sy<ws-24&&ne.vz>-.3:Ct-ne.seit<ui?Sv(ne):Hf(ne,!1))&&(ne.zeigen=!1,ne.fin=!1,ne.sperre=Ct+1.2)}),Ce<fo-.02&&(fo=-9);let Ht=-1,qn=9;for(let jt=0;jt<ri;jt++){let ne=We[jt],xe=ne.g-ne.reise;ne.t===0&&xe>Ce&&xe<qn&&(qn=xe,Ht=jt)}let Si=(jt,ne)=>Lm(We[ne])-Lm(We[jt])||We[jt].seit-We[ne].seit,Ki=jt=>!Ii.some(ne=>We[ne].fin&&We[ne].finPlatz===jt&&(We[ne].zeigen||We[ne].t>0&&We[ne].t<1));if(Be){let jt=Ii.filter(ne=>{let xe=We[ne];return xe.zeigen&&xe.t===0&&!xe.fin}).sort(Si);for(let ne=jt.length-1;ne>=0;ne--){let xe=We[jt[ne]],$e=0;for(;$e<V&&!(Ki($e)&&Gf($e)>=Ce+.003);)$e++;let rn=$e<V?Gf($e):Ce+.003,bt=Math.min(bm,Um-rn);if(bt<.03){xe.zeigen=!1;continue}xe.g=rn+bt,xe.reise=bt,xe.fin=!0,xe.finPlatz=$e<V?$e:-1}}else if(Ht>=0&&!We[Ht].zeigen&&qn-Ce<.03&&Pi>0&&qn-fo>.055){let jt=Ii.filter(xe=>We[xe].t>0&&We[xe].t<.985&&We[xe].flugMit&&We[xe].schild).map(xe=>We[xe].schild.seite),ne=Ii.filter(xe=>{let $e=We[xe];return $e.zeigen&&$e.t===0&&$e.lbl>.5&&Ct-$e.seit>.9&&(l?!jt.length:jt.indexOf($e.schild.seite)<0)}).sort(Si)[0];if(ne!==void 0){let xe=We[Ht],$e=We[ne];[xe.g,$e.g]=[$e.g,xe.g],[xe.reise,$e.reise]=[$e.reise,xe.reise],$e.reise=.17,$e.g=qn+.17,fo=qn}}let yi=Ii.filter(jt=>{let ne=We[jt];return ne.zeigen&&ne.t===0||ne.lbl>.02&&(!l||ne.t===0)}).length,oi=Yt?Ne<.95?.4:.22:.14,xn=!Be;if(Be)for(let jt=0;jt<V;jt++)Ki(jt)&&Gf(jt)>=Ce+.03&&(xn=!0);let ei=Be&&!xn&&yi<2;if(ei&&(xn=!0),yi<V&&xn&&Ne>.2&&Ct-zf>oi){let jt=Ii.filter(ne=>{let xe=We[ne];return!xe.zeigen&&xe.t===0&&xe.eb>.55&&!(xe.sperre>Ct)&&(Be&&!ei||xe.g-xe.reise-Ce>(ei?.015:.035))&&(Yt?Hf(xe,!0):Ev(xe)&&(xe.dauer=wv(xe))>=(yi<2?.5:.75))}).sort((ne,xe)=>Yt?We[xe].nah-We[ne].nah:We[xe].dauer-We[ne].dauer||We[xe].nah-We[ne].nah);for(let ne=0;ne<jt.length&&yi<V&&Ct-zf>oi;ne++){let xe=We[jt[ne]];if(Tv(xe)&&yv(xe)&&(xe.zeigen=!0,xe.seit=Ct,xe.schieb=0,xe.dimm=1,xe.fin=ei,xe.finPlatz=-1,xe.vzMin=Yt?.1:-.02,yi++,zf=Ct,ba>.2&&Ct-Fm>.28&&(Fm=Ct,mn.ereignis("tipp",jt[ne])),!Be)){let $e=null;for(let rn=0;rn<ri;rn++){let bt=We[rn];!bt.zeigen&&bt.t===0&&(!$e||bt.g-bt.reise>$e.g-$e.reise)&&($e=bt)}$e&&$e.g-$e.reise>xe.g-xe.reise&&([xe.g,$e.g]=[$e.g,xe.g],[xe.reise,$e.reise]=[$e.reise,xe.reise])}}}We.forEach(jt=>{jt.vorn=0}),Ii.forEach(jt=>{let ne=We[jt];ne.dimmZ=1,ne.schiebZ=0});{let jt=Ii.filter(ne=>We[ne].lbl>.03&&We[ne].schild&&We[ne].schild.da);jt.forEach(ne=>{let xe=We[ne],$e=xe.schild,rn=$e.breit*($e.k||1)/2+14,bt=11*($e.k||1)+14;Math.abs(cs-$e.x)<rn&&Math.abs(br-$e.y)<bt&&(xe.dimmZ=0,xe.t>0&&(xe.wegF=!0))});for(let ne=0;ne<jt.length;ne++)for(let xe=ne+1;xe<jt.length;xe++){let $e=We[jt[ne]],rn=We[jt[xe]],bt=$e.schild,Et=rn.schild,on=bt.y-($e.schieb||0),hi=Et.y-(rn.schieb||0),Li=$e.t>0&&Ct-($e.tBew||-9)<.4,ze=rn.t>0&&Ct-(rn.tBew||-9)<.4,Ee=Li||ze;if(Math.abs(bt.x-Et.x)>(bt.breit*(bt.k||1)+Et.breit*(Et.k||1))/2+(Ee?34:12)||Math.abs(on-hi)>=(Ee?62:44))continue;if(Ee){(Li&&ze?$e.t>rn.t?$e:rn:Li?rn:$e).dimmZ=0;continue}let ye=(44-Math.abs(on-hi))/2,Fe=on<=hi?$e:rn,$=Fe===$e?rn:$e;if(Fe.schiebZ-=ye,$.schiebZ+=ye,Math.abs(bt.y-Et.y)<(Yt?21:34)&&Math.abs(bt.x-Et.x)<(bt.breit*(bt.k||1)+Et.breit*(Et.k||1))/2+(Yt?-4:10)){let vt=$e.seit>rn.seit?$e:rn;vt.dimmZ=0,Yt||(vt.dimm=Math.min(vt.dimm===void 0?1:vt.dimm,.5))}}Ii.forEach(ne=>{let xe=We[ne];xe.t>0&&xe.wegF?xe.dimmZ=0:xe.t===0&&(xe.wegF=!1)})}cl=0,Ii.forEach(jt=>{let ne=We[jt];ne.dimm=(ne.dimm===void 0?1:ne.dimm)+(ne.dimmZ-(ne.dimm===void 0?1:ne.dimm))*(1-Math.exp(-c*(ne.dimmZ<ne.dimm?15:9))),ne.schieb=(ne.schieb||0)+(ne.schiebZ-(ne.schieb||0))*(1-Math.exp(-c*5));let xe=ne.zeigen?(ne.t>0?1:ne.fin?d(-.35,-.05,ne.vz):d(ne.vzMin===void 0?.1:ne.vzMin,(ne.vzMin===void 0?.1:ne.vzMin)+.2,ne.vz))*d(.3,.7,Ma):0;if(ne.lbl+=(xe-ne.lbl)*H,ne.t>0){let $e=ne.sx>-900?Math.hypot(ne.sx-cs,ne.sy-br):0;(ne.d0===null||ne.d0===void 0)&&(ne.d0=Math.max($e,40));let rn=Math.min(d(.08,.26,$e/ne.d0),d(22,58,$e))*(1-d(.9,.975,ne.t));rn*=1-d(.15,.5,zi.copy(ne.ort).distanceTo(en.position)-pi.distanceTo(en.position)),ne.lbl=Math.min(ne.lbl,rn),ne.zug=1-rn}else ne.d0=null,ne.zug=0;ne.vorn=ne.lbl,ne.zeigen&&ne.t>0&&(ne.mit=!0),ne.mit&&ne.t<.985&&(cl=Math.max(cl,d(.8,.985,ne.t))),ne.mit&&ne.t>=.95?(ne.mit=!1,Pi>0&&!ne.wTon&&(ne.wTon=!0,Df=Ct,mn.ereignis("wunsch",jt))):ne.t===0&&(ne.mit=!1,ne.wTon=!1)})}Qn.attributes.position.needsUpdate=!0,Qn.attributes.aA.needsUpdate=!0,Qn.attributes.aG.needsUpdate=!0,Qn.attributes.aS.needsUpdate=!0,of.striche.material.uniforms.uStrich.value=Nt,(Ke||ai.m.visible)&&["position","aTan","aA","aB"].forEach(V=>{ai.g.attributes[V].needsUpdate=!0}),ai.m.visible=Ke,rt>Lc&&Lc>=0&&Pi>0&&Ct-xm>.075&&(xm=Ct,mn.ereignis("idee",rt/ri)),Lc=rt}else Lc=Ce<=-.02?0:ri,Ma=0,dv=-1,fo=-9,cl=0,ba=0,ds.set(0,0,0),po*=Math.exp(-c*1.6),f<ve&&(po=0),dt=po,En.m.visible&&(En.m.visible=!1,En.aa.fill(0),We.forEach(mr)),Ii.forEach(qt=>{let Nt=We[qt];Nt.zeigen=!1,Nt.lbl=0,Nt.mit=!1,Nt.zug=0});of.punkte.visible=of.striche.visible=at;{let qt=at&&Ma>.5&&!l;qt!==Tm&&(Tm=qt,i.classList.toggle("lw-o-wolke",qt))}wa!==null&&wa<L.ring[0]&&f>=L.ring[0]&&f<L.eng[0]&&Pi>0&&(Ff=Ct,mn.ereignis("ring")),wa!==null&&wa<L.eng[0]+.003&&f>=L.eng[0]+.003&&Pi>0&&mn.ereignis("enger"),wa!==null&&wa<L.zuend&&f>=L.zuend&&Pi>0&&(rr=Ct,_t.uWelle0.value.set(ul.x,ul.y,ul.z,Ct),mn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),wa=f;let qe=Ct-rr,St=rr>0&&qe>=0&&qe<4,wt=St?(1-Math.exp(-qe*30))*Math.exp(-qe*3):0,he=Ct-Ff,Wt=Ff>0&&he>=0&&he<3&&f<L.zuend?(1-Math.exp(-he*20))*Math.exp(-he*2.4):0,kt=Bt.material.uniforms;Bt.visible=Sa>.002&&Xs<1&&f<L.zuend+.004,Bt.visible&&(Bt.position.copy(pi),kt.uR.value=Dc,kt.uB.value=(l?.019:.0165)*(1-.4*Oi)+.005,kt.uA.value=d(0,.22,Sa)*(.8+2*Oi*Oi+.55*Wt)*(1-Xs),kt.uEng.value=Oi,kt.uInnen.value=.1*Sa+1.25*Math.pow(Oi,1.5));let Le=Vt.material.uniforms;if(Vt.visible=St||Oi>.02&&Xs<1,Vt.visible){let qt=St?ul:pi,Nt=2*Math.max(.5,zi.copy(qt).sub(en.position).dot(qs))*b/innerHeight;Vt.position.copy(qt),Le.uPx.value=l?620:900,Vt.scale.setScalar(Le.uPx.value*Nt),Le.uA.value=St?qe:-1,Le.uEng.value=Oi*Oi*(1-Xs)}if(It.visible=St&&qe<1,It.visible){let qt=It.material.uniforms;It.position.copy(ul),qt.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-qe*4.5)),qt.uB.value=.012+.03*qe,qt.uA.value=Math.exp(-qe*5.5)*.55*(1-Math.exp(-qe*40))}let Ft=de.material.uniforms,sn=f>L.zuend,Zt=0,cn=-1,vn=0,$n=0;if(yn.forEach(function(qt,Nt){let Wn=He(Nt),ai=sn?p((_-(Wn-Ge))/Ge,0,1):0;qt.z.set(ai*ai*(3-2*ai)*.55+ai*.45,d(Wn+.05,Wn+1.05,_),d(Wn-Ge+.3,Wn-.2,_)*(1-d(Wn+.9,Wn+2.7,_)),sn?d(Wn-Ge,Wn-Ge+.32,_):0);let V=sn?d(Wn,Wn+.32,_):0;Zt+=V,Nf!==null&&Nf<Wn&&_>=Wn&&Pi>0&&sn?(qt.blitzZeit=Ct,qt.tAn=-99,mn.ereignis("muendung",Nt)):_<Wn-.05&&(qt.blitzZeit=-99,qt.tAn=-99);let H=Ct-qt.blitzZeit,Be=qt.blitzZeit>0&&H>=0&&H<4,bn=Be?Math.exp(-H*2.1)*(1-Math.exp(-H*16)):0,Yt=Wn-z,ui=Be?Yt+H*2.6:99;if(qt.blitz=sn?.45*Math.exp(-Math.pow((_-Wn)/.38,2))+.9*bn:0,Be&&ui>=_-.05&&qt.tAn<0&&(qt.tAn=Ct),Ft.uKom.value[Nt].set(Yt,V,ui,Be?Math.exp(-H*.9)*(1-Math.exp(-H*25))*(1-d(_-.1,_+.3,ui))*1.1:0),qt.tAn>0){let Ht=Ct-qt.tAn;Ht<2.5&&($n=Math.max($n,(1-Math.exp(-Ht*14))*Math.exp(-Ht*2.4)))}qt.blitz>vn&&(vn=qt.blitz,cn=Nt)}),Nf=_,Un.visible=sn&&_>He(0)-Ge-.05&&_<He(nn-1)+2.8,wn.visible=vn>.01,wn.visible){let qt=yn[cn],Nt=wn.material.uniforms,Wn=2*Math.max(.5,zi.copy(qt.p[3]).sub(en.position).dot(qs))*b/innerHeight;Nt.uStark.value=Math.min(.9,.75*vn),Nt.uUnruhe.value=.15,Nt.uGlimm.value=0,Nt.uSplit.value.set(9,0),Nt.uBunt.value=0,Nt.uWeich.value=1,cf(wn,qt.p[3],1.4+1.4*vn,(15+26*vn)*(l?.7:1),Wn)}let ci=2*Math.max(.5,Math.hypot(en.position.x,en.position.z))*b/innerHeight;de.visible=f>=L.zuend-.001&&_>Dt+.005&&_<30,de.visible&&(Ft.uKern.value=(l?1.3:1.55)*ci,Ft.uEnde.value=_,Ft.uAn.value=1,Ft.uZuend.value=St?Math.exp(-qe*5)*.6:0,Ft.uBreit.value=Math.min(1.8,((Ft.uKern.value*(1+nn*Ft.uSchritt.value)*2.7+2*ci)*2+4*ci)*2.8*3.4));let xi=st/ri,_i=d(Dt,un,_),Xi=1-d(.5,.9,xi),ki=Math.abs(Pi);If-=c,(If<=0||ki>.02&&_m<=.02&&Ct-Ic>.7)&&Xi>0&&re>.9&&(Ic=Ct,Pf=Ct*7.31%1,If=3+Ct*3.7%1*1.4),_m=ki;let Qt=Ct-Ic;G.uSplit.value.set(Xi>0?Qt:9,Pf);let Es=Ct-Df,Ts=Math.max(cl,Es>=0&&Es<3.5?Math.exp(-Es*2.3):0)*1.45;G.uGlimm.value=(Math.exp(-Qt*5)*.55+Math.min(.6,ki*7))*(.35+.65*Xi)+dt*.7+_t.uPuls.value*.5+be*1.4+Ts*1.05+Wt*.9+Oi*Oi*(1-Xs)*.8+wt*1.2+$n*.9,G.uGlimm.value+=.7*d(.92,1,xi)*(1-Xs),G.uUnruhe.value=(1-.62*xi)*(1-.5*_i)+Oi*(1-Xs)*.5,G.uFlach.value=le,G.uStark.value=re*(1-d(-.2,4,_)*.85);let jn=d(L.zuend-.0015,L.zuend+.0025,f),Ds=1-.5*Math.pow(Oi,1.4),Hi=d(.92,1,xi)*(1-jn),wr=(Me<.05?ue:2.4+4.6*xi+.6*_i+dt*.9)*(1+.9*be+.36*Ts+.3*Wt+.25*$n),zt=(13+37*xi+14*_i)*(1+dt*.12+1.5*be+.42*Ts+.3*Wt+.18*$n)*(l?.65:1)*Ds*(1+.3*Hi),or=(2.2+.22*Zt)*(1+.35*$n)*(l?.85:1),Pn=(13+1.6*Zt)*(1+.45*$n+.35*wt)*(l?.75:1);cf(to,pi,wr+(or-wr)*jn,zt+(Pn-zt)*jn,q),to.visible=G.uStark.value>.002,G.uWarm.value=d(0,.3,xi)*(1-jn)*(1-.6*Oi),_t.uFunkeL.value.set(pi.x,pi.y,pi.z,G.uStark.value*(.6+.9*xi+.5*Wt+.5*Oi*(1-Xs)+1.6*wt+.6*$n)),_t.uRingL.value.set(pi.x,pi.y,pi.z,Dc),_t.uRingHell.value=Bt.visible?d(0,.5,Sa)*(.35+2*Oi)*(1-Xs):0,_t.uStrahlL.value.set(Dt,_,de.visible?(.42+.085*Zt)*(1+1.5*wt):0,Ft.uKern.value*(1+Ft.uSchritt.value*Zt)*2.7+2*ci),Nm=Zt}nt.forEach(function(c){let f=c.b/2+.04,_=c.h/2+.04,b=[],I=[];[[0,_,f,_,0,.25],[f,_,f,-_,.25,.7],[f,-_,0,-_,.7,1]].forEach(G=>{[1,-1].forEach(re=>{b.push(G[0]*re,G[1],0,G[2]*re,G[3],0),I.push(G[4],G[5])})});let q=new Kn;q.setAttribute("position",new ni(b,3)),q.setAttribute("aL",new ni(I,1));let Z=new Fr(q,el.material.clone());Z.renderOrder=16,Z.frustumCulled=!1,c.gruppe.add(Z),c.rahmen=Z.material.uniforms});let Bm=Ie.farben.map(function(c,f){let _=Cc("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");_.fest=!0,_.platz=_.el.querySelector("i"),_.platzA=-1,_.sicht=0;let b={};return x(Mn(f)).getRGB(b,Di),_.el.style.setProperty("--lw-f","rgb("+[b.r,b.g,b.b].map(I=>Math.round((I*.42+.58)*255)).join(",")+")"),_.wo=function(){return _.sicht},_}),mo=[],Wf=[],zm=new Float32Array(se),qf=new Float32Array(se),Xf=h(),Bc=h(),mi=h(),Sr=h();for(let c=0;c<se;c++)mo.push(h()),Wf.push({x:0,y:0,w:0});let ml=new Kn,Om=new Float32Array(se*6),Zf=new Float32Array(se*2);ml.setAttribute("position",new Kt(Om,3).setUsage(Vs)),ml.setAttribute("aA",new Kt(Zf,1).setUsage(Vs));let zc=new Fr(ml,new gn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},gi)));zc.frustumCulled=!1,zc.renderOrder=5,Gn.add(zc);let Yf=-1,km=0,Oc=1.4,kc=null;function Hm(){let c=Math.tan(ro*Math.PI/360),f=en.aspect<.8;!kc&&Gr&&(kc=Gr.closest(".lw-text"));let _=kc?kc.offsetTop:0;return(_>20?1-2*Math.max(f?120:96,_-(f?26:58))/innerHeight:f?.7:.53)*6.2*c}function Iv(c,f){let _=Math.tan(en.fov*Math.PI/360),[b,I]=nt;if(f>4.7&&f<I.oben_s-3){en.getWorldDirection(qs),Xf.setFromMatrixColumn(en.matrixWorld,0),Bc.setFromMatrixColumn(en.matrixWorld,1);let le=0;for(let be=0;be<se;be++){let Ce=Wf[be];_e(be,f,Xn,mo[be],Sr),Ce.w=2*Math.max(.5,zi.copy(mo[be]).sub(en.position).dot(qs))*_/innerHeight,zi.copy(mo[be]).project(en),Ce.x=(zi.x*.5+.5)*innerWidth,Ce.y=(-zi.y*.5+.5)*innerHeight,le=Math.max(le,Ce.y),_e(be,f+.85,Xn,mi,Sr),mi.project(en),zm[be]=(mi.x*.5+.5)*innerWidth}let ue=le+(l?46:70);for(let be=0;be<se;be++)qf[be]=p(zm[be],70,innerWidth-70);let Me=1-d(oe+2.6,oe+4.2,f);for(let be=0;be<se;be++){let Ce=Bm[be],Ne=Wf[be],at=Pt(be),st=l?4.9+.5*be:5+.29*be,dt,tn;if(l)dt=d(at-.83,at-.63,f)*(be<se-1?1-d(at-.05,at+.13,f):1-d(at+.35,at+.7,f)),tn=d(at-.83,at-.63,f);else{dt=d(at-.95,at-.45,f)*Me,tn=d(at-.4,at-.15,f)*(be<se-1?1-d(at+T-.65,at+T-.42,f):1)*(1-d(oe+1.6,oe+2.6,f));let qe=p(Math.round((f-U)/T),0,se-1),St=d(U-1.2,U-.7,f)*(1-d(oe+.4,oe+1.2,f));be!==qe&&(dt*=1-.55*St)}let rt=be===b.leit?d(xt+.05,xt+1.05,f)*(1-d(b.oben_s-3.9,b.oben_s-2.7,f)):be===I.leit?d(b.unten_s+5.2,b.unten_s+6.2,f)*(1-d(I.oben_s-3.9,I.oben_s-2.7,f)):0;dt=Math.max(dt,rt),tn=Math.max(tn,d(.5,1,rt));{let qe=rt>.02?be===b.leit?b.leitText:I.leitText:Ie.farben[be][1];Ce.platz.textContent!==qe&&(Ce.el.classList.toggle("lw-leit",rt>.02),Ce.platz.textContent=qe,Ce.breit=Math.max(Ce.el.offsetWidth,Ce.platz.offsetWidth)+8||0)}Ce.sicht=dt,Ce.ort.copy(mo[be]).addScaledVector(Xf,(qf[be]-Ne.x)*Ne.w).addScaledVector(Bc,(Ne.y-ue)*Ne.w),Math.abs(tn-Ce.platzA)>.004&&(Ce.platzA=tn,Ce.platz.style.opacity=tn.toFixed(3));let Ke=(ue-15-Ne.y-10)/Math.max(1,ue-Ne.y);zi.copy(mo[be]).addScaledVector(Bc,-10*Ne.w),mi.copy(zi).addScaledVector(Xf,(qf[be]-Ne.x)*Ne.w*Ke).addScaledVector(Bc,-(ue-15-Ne.y-10)*Ne.w),Om.set([zi.x,zi.y,zi.z,mi.x,mi.y,mi.z],be*6),Zf[be*2]=dt*.22,Zf[be*2+1]=dt*.8}ml.attributes.position.needsUpdate=!0,ml.attributes.aA.needsUpdate=!0}else for(let le=0;le<se;le++)Bm[le].sicht=0;zc.visible=!1;let Z=p(Math.floor((f-U)/T)+1,0,se);Z>Yf&&Yf>=0&&Pi>0&&Ct-km>.09&&(km=Ct,mn.ereignis("bahn",Z-1)),Yf=Z;let G=d(tt-1.5,tt+1.2,f),re=mc.material.uniforms;if(mc.visible=G>.001,mc.visible){en.getWorldDirection(qs);let le=2*Math.max(.5,zi.copy(Fp).sub(en.position).dot(qs))*_/innerHeight;Oc+=(Hm()-Oc)*(1-Math.exp(-c*5)),re.uStark.value=G,re.uGlimm.value=_t.uPuls.value*.7,re.uUnruhe.value=.8-.1*oo,re.uBunt.value=.6+.1*oo,cf(mc,Fp,3.2+oo*1.5+_t.uPuls.value*1.2,(24+oo*13)*(l?.7:1),le)}}window.addEventListener("resize",Cf),Cf(),Ac();let gl=r==="z"||r==="z1"||r==="z3"?1:r==="zz"||r==="z2"||r==="z4"?2:0,vl=null,Hc=-1,Kf=gl?(function(){let c=document.createElement("canvas"),f=c.getContext("2d");if(!f)return null;let _=getComputedStyle(t).zIndex;c.setAttribute("aria-hidden","true"),c.className="lw-funken",c.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(_==="auto"?"":"z-index:"+_),t.insertAdjacentElement("afterend",c);let b=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],I=b.map(function(Ke){let qe=document.createElement("canvas"),St=96,wt=St/2,he=qe.getContext("2d");qe.width=qe.height=St;let Wt=function(kt,Le,Ft,sn,Zt){let cn=he.createRadialGradient(0,0,0,0,0,Ft);cn.addColorStop(0,sn),cn.addColorStop(.3,Zt),cn.addColorStop(1,"rgba(0,0,0,0)"),he.save(),he.translate(wt,wt),he.scale(kt,Le),he.fillStyle=cn,he.beginPath(),he.arc(0,0,Ft,0,6.2832),he.fill(),he.restore()};return he.globalCompositeOperation="lighter",Wt(1,1,wt*.5,"#ffffff",Ke),Wt(1,.085,wt,"#ffffff",Ke),Wt(.085,1,wt,"#ffffff",Ke),qe}),q=[],Z=1,G=0,re=0,le=!0,ue=0,Me=Math.random(),be=0,Ce=0,Ne=0,at=function(){Z=Math.min(l?1.25:1.5,window.devicePixelRatio||1),G=innerWidth,re=innerHeight,c.width=Math.round(G*Z),c.height=Math.round(re*Z),le=!0};at(),window.addEventListener("resize",at);let st=(Ke,qe)=>Ke+(qe-Ke)*Math.random(),dt=(gl===2?120:64)*(l?.6:1),tn=gl===2?1.3:1;function rt(Ke,qe){let St=Ke[2]-Ke[0],wt=Ke[3]-Ke[1],he=qe%1*2*(St+wt);return he<St?[he-St/2,-wt/2]:he<St+wt?[St/2,he-St-wt/2]:he<2*St+wt?[St/2-(he-St-wt),wt/2]:[-St/2,wt/2-(he-2*St-wt)]}return{stoss(Ke){let qe=Ke[2]-Ke[0],St=Ke[3]-Ke[1],wt=Math.hypot(qe,St)/2;Ce=(Ke[0]+Ke[2])/2,Ne=(Ke[1]+Ke[3])/2;for(let he=0;he<dt;he++){let Wt=Math.random()*6.2832,kt=st(.42,1.12)*wt*(Math.random()<.2?1.2:1),Le=st(1.7,2.6);q.push({x:Math.cos(Wt)*qe*.04,y:Math.sin(Wt)*St*.04,vx:Math.cos(Wt)*kt*Le,vy:Math.sin(Wt)*kt*Le*.8-st(0,30),zug:Le,fall:st(18,46)*tn,r:st(8,17)*(Math.random()<.14?1.6:1)*tn*(l?.8:1),alt:-st(0,.12),leben:st(1.3,2.5),f:he%b.length,ph:Math.random()*6.28,fl:st(7,15),a:st(.65,1)})}},bild(Ke,qe,St){if(qe&&(Ce=(qe[0]+qe[2])/2,Ne=(qe[1]+qe[3])/2),qe&&St){if(ue-=Ke,ue<=0){ue=(gl===2?.1:.2)*st(.5,1.5);let wt;if(Math.random()<.45){let he=Math.random()*6.2832,Wt=l?12.5:14.4,kt=Math.min(qe[2]-qe[0],Wt*22)/2+st(6,22),Le=Wt*1.25+st(6,16);wt=[Math.cos(he)*kt,(qe[3]-qe[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-Wt*1.25+Math.sin(he)*Le]}else wt=rt(qe,Math.random());q.push({x:wt[0],y:wt[1],vx:wt[0]*.012,vy:wt[1]*.012-4,zug:1,fall:0,r:st(8,15)*tn*(l?.8:1),alt:0,leben:st(1,1.7),f:Math.floor(Math.random()*b.length),ph:Math.random()*6.28,fl:st(5,9),a:st(.6,.95)})}if(gl===2&&(Me=(Me+Ke/4.4)%1,be-=Ke,be<=0)){be=.014;let wt=rt(qe,Me);q.push({x:wt[0],y:wt[1],vx:0,vy:0,zug:1,fall:0,r:st(9,15),alt:0,leben:st(.4,.7),f:Math.random()<.5?7:Math.floor(Me*7),ph:0,fl:0,a:.85})}}if(!q.length){le||(f.setTransform(1,0,0,1,0,0),f.clearRect(0,0,c.width,c.height),le=!0);return}le=!1,f.setTransform(Z,0,0,Z,0,0),f.clearRect(0,0,G,re),f.globalCompositeOperation="lighter",q.length>320&&q.splice(0,q.length-320);for(let wt=q.length-1;wt>=0;wt--){let he=q[wt];if(he.alt+=Ke,he.alt>=he.leben){q.splice(wt,1);continue}if(he.alt<0)continue;let Wt=Math.exp(-Ke*he.zug);he.vx*=Wt,he.vy=he.vy*Wt+he.fall*Ke,he.x+=he.vx*Ke,he.y+=he.vy*Ke;let kt=he.alt/he.leben,Le=he.a*Math.min(1,he.alt*14)*(kt>.55?1-(kt-.55)/.45:1)*(he.fl?.62+.38*Math.sin(he.ph+he.alt*he.fl):1),Ft=he.r*(1-.35*kt);Le<=.01||(f.globalAlpha=Le,f.drawImage(I[he.f],Ce+he.x-Ft,Ne+he.y-Ft,Ft*2,Ft*2))}f.globalAlpha=1}}})():null,$f=new ka,xl=B,Jf=!0,Qf=!document.hidden,Ct=0,_l=null,Vc=-99,jf=null,Gc=0,Vm=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){Qf=!document.hidden,Qf&&($f.getDelta(),Wc(1500),Gt.letzt=0,requestAnimationFrame(id))}),window.addEventListener("resize",function(){Wc(1500)});let ed=h(),ar=h(),yl=h(),td=h(),Jr=new Ti,Lv=new Ti,Dv=new Ti,Uv=new Os,nd=h(),Fv=new Ti;function Nv(c,f){let _=1-d(-1.5,1.5,c),b=f&&an<L.zuend?1-d(ve+.0015,L.zuend-.005,an):0,I=f?1-b:1;ja.a.material.uniforms.uDa.value=I,ja.b.visible=b>.002,ja.b.material.uniforms.uDa.value=b,Qo.a.visible=_*I>.001,Qo.a.material.uniforms.uHell.value=_*I,Qo.b.visible=_*b>.002,Qo.b.material.uniforms.uHell.value=_*b,b>.002&&(nd.set(0,-c,0),[ja.b,Qo.b].forEach(function(q){q.quaternion.copy(ho),q.position.copy(nd).applyQuaternion(ho).negate().add(nd)})),eo.quaternion.copy(f?ho:Fv)}function id(){if(!Qf)return;requestAnimationFrame(id);let c=Math.min($f.getDelta(),.05);if(Ss)return;Ct+=c,an<0?(an=Wr,rl=an):an+=(Wr-an)*(1-Math.exp(-c*6.5)),Math.abs(Wr-an)<2e-5&&(an=Wr),Pi+=((an-rl)/Math.max(c,.001)-Pi)*(1-Math.exp(-c*8)),rl=an;let f=xf(an),_=nl(an);fc(_,Jf?9:c),Gc+=((_-(jf===null?_:jf))/Math.max(c,.001)-Gc)*(1-Math.exp(-c*10)),jf=_,_t.uZug.value=p(Gc*.11,-1.3,1.3),_t.uFront.value=_,_t.uZeit.value=Ct,gf.uniforms.uZeit.value=Ct%10,_t.uPuls.value*=Math.exp(-c*2.2),_t.uFluss.value+=c*(.85+1.25*Math.max(0,Gc)),_t.uNebel.value=1-d(-3,2,_),eo.visible=_t.uNebel.value>.001,_r+=(qr-_r)*(1-Math.exp(-c*3.5)),Zr+=(Xr-Zr)*(1-Math.exp(-c*3.5)),ya+=((Yr?1:0)-ya)*(1-Math.exp(-c*5)),_t.uMausAn.value=ya,Yr&&_t.uMaus.value.set(qr,-Xr),Kr*=Math.exp(-c*1.4),al+=(Kr-al)*(1-Math.exp(-c*5));let b=p(_r+al,-1.4,1.4);rv(an,b),sv(),_l===null?_>=0&&i.classList.add("lw-gebrochen"):_l<0&&_>=0?(Vc=Ct,i.classList.add("lw-gebrochen"),_t.uWelle0.value.set(kr.x,kr.y,kr.z,Ct),mn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):_<-.3&&_l>=-.3&&i.classList.remove("lw-gebrochen"),_l=_,Vm!==null&&(Vc=Ct-Vm,_t.uWelle0.value.set(kr.x,kr.y,kr.z,Vc));let I=Ct-Vc,q=I<6?Math.exp(-I*1.7):0,Z=I<2?Math.exp(-I*11):0,G=I<3?Math.exp(-I*2.4)*(1-Math.exp(-I*22)):0,re=d(-2,-1.3,_),le=d(-1.5,-1,_)*(1-d(14,22,_)),ue=.44*(1-d(-1.6,-.9,_)),Me=Math.exp(-Math.pow((_+.86)/.1,2));el.material.uniforms.uZeichne.value=re,el.material.uniforms.uAn.value=1-d(12,20,_)*.9+Me*1.5,el.visible=re>0&&_<24,xa.uniforms.uLicht.value=le,zp.uniforms.uLicht.value=le,xa.uniforms.uBruch.value=q,xa.uniforms.uGlut.value=d(ot-2.5,ot+.1,_)*(1-d(10,20,_)*.7)+q*1.2,xa.uniforms.uFarbig.value=d(-.1,.3,_),jo.visible=hf.visible=le>.002,tl.material.uniforms.uInnen.value=p((_-ot)/-ot,0,1)*1.15,tl.visible=_>ot&&_<26;let be=d(-2,-1.3,_)*(1-d(.6,3.5,_)),Ce=B+(Math.sin(Ct*.5)*.012+_r*.13)*be;Math.abs(Ce-xl)>1e-5&&(xl+=(Ce-xl)*(1-Math.exp(-c*7)),Xg(xl)),no.rotation.z=xl-B+ue,no.rotation.x=Zr*.1*be,no.rotation.y=Math.sin(Ct*.3)*.03+_r*.06*be,gr.material.uniforms.uBruch.value=q,gr.material.uniforms.uGrell.value=Z,gr.material.uniforms.uRest.value=d(-.05,.4,_)*(1-d(3,7,_)),gr.visible=_>-.1&&_<8,Qs.material.uniforms.uR.value=I*.16,Qs.material.uniforms.uA.value=I<5?Math.exp(-I*1.1)*1.4:0,Qs.visible=I<5,_t.bandHell.value=1+q*.9;let Ne=-1,at=-1,st=0,dt=0;if(nt.forEach((Le,Ft)=>{let sn=p((_-Le.oben_s)/(Le.unten_s+.4-Le.oben_s),0,1),Zt=d(Le.s+1,Le.s+2.6,f),cn=d(Le.oben_s-2.2,Le.oben_s-.3,_);Le.auf=sn,Le.fern=Zt,Le.flaeche.uAuf.value=sn,Le.schein.uAn.value=d(.1,1,sn),Le.rahmen.uZeichne.value=cn,Le.rahmen.uAn.value=1-.8*d(.05,.9,sn),Le.gruppe.visible=cn>0&&f<Le.s+9,sn>.985&&Zt<.03&&(Ne=Ft),sn>.3&&Zt<.6&&(at=Ft),sn>.805&&!Le.fertig?(Le.fertig=!0,_l!==null&&Pi>1e-5&&(Le.moment=Ct,_t.uWelle0.value.set(it,-Le.s,0,Ct),_t.uWelle1.value.set(it,-Le.s,0,Ct),mn.ereignis("werk",Ft),Hc=Ft)):sn<.5&&(Le.fertig=!1);let vn=Ct-Le.moment,$n=vn<3?Math.exp(-vn*3.2)*(1-Math.exp(-vn*30)):0;Le.flaeche.uBlitz.value=$n,Le.schein.uAn.value*=1+2.6*$n,Le.ring.visible=vn<4.5,Le.ring.visible&&(Le.ring.material.uniforms.uR.value=vn*.2+.12,Le.ring.material.uniforms.uA.value=Math.exp(-vn*1.2)*1.1),st=Math.max(st,$n),dt=Math.max(dt,vn<3?Math.exp(-vn*2.6)*(1-Math.exp(-vn*22)):0);let ci=Ne===Ft?1:0;Le.gruppe.rotation.y+=(_r*.09*ci-Le.gruppe.rotation.y)*(1-Math.exp(-c*4)),Le.gruppe.rotation.x+=(Zr*.06*ci-Le.gruppe.rotation.x)*(1-Math.exp(-c*4))}),_>et[0]-9&&!Hr.length&&(Hr=mf.map(Le=>xc(Le,0))),Ne===0&&Hr.length){Mc+=c;let Le=nt[0].flaeche;Mc>4.2?(Le.uBild.value=Hr[yc],yc=(yc+1)%Hr.length,Le.uBild2.value=Hr[yc],Le.uMisch.value=0,Mc=0):Le.uBild2.value!==_c&&(Le.uMisch.value=d(3,4.2,Mc))}if(_>et[1]-12&&Jg(),Fn){let Le=nt[1].auf>.5&&nt[1].fern<.6,Ft=vr<0||nt[1].fertig;if(Le&&Ft&&Fn.paused){vr>=0&&Fn.currentTime<vr-.3&&(Fn.currentTime=vr);let Zt=Fn.play();Zt&&Zt.catch&&Zt.catch(function(){})}else(!Le||!Ft)&&!Fn.paused&&Fn.pause();vr>=0&&!nt[1].fertig&&Fn.paused&&Fn.readyState>=1&&!Fn.seeking&&Math.abs(Fn.currentTime-vr)>.05&&(Fn.currentTime=vr);let sn=nt[1].flaeche;sn.uMisch.value+=((js&&Le?1:0)-sn.uMisch.value)*(1-Math.exp(-c*3))}let tn=rr>0&&Ct-rr>=0&&Ct-rr<2?Math.exp(-(Ct-rr)*9)*.6:0;bs.strength=.5+.22*d(.3,1,an)+Z*.9+q*.2+st*.45+tn*.5,gf.uniforms.uSaum.value=7e-4*d(-.5,.5,_)+q*.012+Math.min(.004,Math.abs(Pi)*.02)*d(-.6,.4,_);let rt=Yp(f),Ke=Ct-rr,qe=rr>0&&Ke>=0&&Ke<3?Math.exp(-Ke*2.6)*(1-Math.exp(-Ke*22)):0,St=Vp(f)+G*1.3+dt*.55+qe*.45,wt=Gp(f)+b*.3*rt+Math.sin(Ct*.17)*.015*rt,he=Wp(f)-Zr*.5*rt+Math.sin(Ct*.23)*.03*rt;if(ar.set(Zp(f)+Math.sin(wt)*St,-f+he,Math.cos(wt)*St),lo.set(Xp(f)+b*.42*rt,-f-qp(f)-d(tt-6,tt-1,f)*Oc-Zr*.2*rt,0),G>.001&&(ar.x+=Math.sin(I*41)*.05*G,ar.y+=Math.cos(I*53)*.05*G),qe>.001&&(ar.x+=Math.sin(Ke*37)*.025*qe,ar.y+=Math.cos(Ke*47)*.03*qe),l){let Le=nt[0],Ft=d(xt-.2,xt+1.3,_)*(1-d(Le.oben_s-7,Le.oben_s-3.2,_))*1.05;ar.x-=Ft,lo.x-=Ft}{let Le=d(.15,.85,Ae(an)),Ft=an>=ve,sn=Le*ya*(1-d(L.eng[0],L.zuend-.002,an));Jr.identity(),td.set(0,1,0),Le>.001&&an<L.zuend&&(yl.set(0,-_,0),Ft||Jr.slerp(Lv.copy(ho).invert(),Le),Jr.multiply(Dv.setFromEuler(Uv.set(Zr*.05*sn,_r*.07*sn,0))),ar.sub(yl).applyQuaternion(Jr).add(yl),lo.sub(yl).applyQuaternion(Jr).add(yl),td.applyQuaternion(Jr)),Nv(_,Ft)}en.position.copy(ar),en.up.copy(td),en.lookAt(lo),eo.position.copy(ar),_t.uFokus.value=ar.distanceTo(lo);let Wt=d(L.zuend-.004,L.zuend+.004,an)*(1-d(me-.01,me+.02,an));en.rotateZ(p(Pi*1.4,-.07,.07)*(1-.7*d(1,6,f))*(1-Wt)-b*.055*rt*(1-.6*Wt));let kt=ro+p(Math.abs(Pi)*70,0,7)+G*6+dt*3.5+qe*2.5;Math.abs(en.fov-kt)>.01&&(en.fov+=(kt-en.fov)*(1-Math.exp(-c*6)),en.updateProjectionMatrix()),en.updateMatrixWorld(),Pv(c,an,_),Iv(c,_);for(let Le=0;Le<co.length;Le++){let Ft=co[Le];Ft.wo&&Ft.zeige(Ft.wo())}if(vl=null,Sf.forEach((Le,Ft)=>{let sn=nt[Ft],Zt=at===Ft;if(Zt){sn.gruppe.updateMatrixWorld();let cn=1e9,vn=1e9,$n=-1e9,ci=-1e9;for(let xi=0;xi<4;xi++){ed.set((xi%2?.5:-.5)*sn.b,(xi<2?.5:-.5)*sn.h,0).applyMatrix4(sn.gruppe.matrixWorld).project(en);let _i=(ed.x*.5+.5)*innerWidth,Xi=(-ed.y*.5+.5)*innerHeight;cn=Math.min(cn,_i),vn=Math.min(vn,Xi),$n=Math.max($n,_i),ci=Math.max(ci,Xi)}Le.style.left=cn+"px",Le.style.top=vn+"px",Le.style.width=$n-cn+"px",Le.style.height=ci-vn+"px",vl=[cn,vn,$n,ci]}Le.hidden===Zt&&(Le.hidden=!Zt,!Zt&&Mr&&Mr.classList.remove("lw-tauchen"))}),Kf&&(Hc>=0&&(vl&&at===Hc&&Kf.stoss(vl),Hc=-1),Kf.bild(c,vl,at>=0&&nt[at].fertig&&!Ss)),sl){let Le=performance.now(),Ft=Le-im,sn=!yf&&an<.02,Zt=Le<Mf&&Ft>250,cn=Ma>.5&&an<ve,vn=(sn||Zt||Ft>(cn?900:1800)&&an<bc-.04)&&!Ss&&an<bc-.005;if(sl.classList.toggle("lw-an",vn),sl.classList.toggle("lw-gross",sn||Zt||cn&&Ft>2600),_f){let $n=sn?"Nach unten scrollen":at>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";_f.textContent!==$n&&(_f.textContent=$n)}}an<bc-.01&&(nr*=Math.exp(-c*.8)),mn.stille(nr),mn.takt(c,an,Pi,_>=0,d(.86,bc+.02,an)),jo.visible&&(kp.forEach(Le=>{Le.userData.s=Le.visible,Le.visible=!1}),ii.setRenderTarget(uf),ii.clear(),ii.render(Gn,en),ii.setRenderTarget(null),kp.forEach(Le=>{Le.visible=Le.userData.s})),_a.render(c),Jf&&(Jf=!1,i.classList.add("lw-bereit"),Wc(l?5e3:3500),setTimeout(function(){Hr.length||(Hr=mf.map((Ft,sn)=>xc(Ft,sn*450)))},3200)),Bv()}let Gt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function Wc(c){Gt.ruhBis=Math.max(Gt.ruhBis,performance.now()+c),Gt.t=0,Gt.n=0}function sd(c){let f=Gt.stufe,_=ys[f],b=ys[c],I=performance.now();if(c>f&&I-Gt.hochZeit<2e4&&(Gt.gesperrt[f]=!0),c<f&&(Gt.hochZeit=I),Gt.stufe=c,Gt.gut=0,Gt.schlecht=0,Gt.wechsel++,i.setAttribute("data-lw-stufe",c),_t.uMenge.value=b.menge,b.pr!==_.pr||b.schein!==_.schein){pr=b.schein,ii.setPixelRatio(b.pr);let q=an;Cf(),an=q,rl=q}Wc(1500)}function Bv(){let c=performance.now(),f=Gt.letzt?(c-Gt.letzt)/1e3:0;if(Gt.letzt=c,!f||c<Gt.ruhBis){Gt.t=0,Gt.n=0;return}if(f>.2){Gt.t=0,Gt.n=0;return}if(Gt.t+=f,Gt.n++,Gt.t<2)return;let _=Gt.n/Gt.t;Gt.bps=_,Gt.t=0,Gt.n=0,Gt.pruef&&(_<Gt.pruef*1.1&&(Gt.fest=!0),Gt.pruef=0),_<(l?42:30)?(Gt.gut=0,++Gt.schlecht>=(l?2:3)&&Gt.stufe<ys.length-1&&!Gt.fest&&(sd(Gt.stufe+1),Gt.pruef=_)):_>50?(Gt.schlecht=0,++Gt.gut>=(l?8:5)&&Gt.stufe>0&&!Gt.gesperrt[Gt.stufe-1]&&(Gt.fest=!1,sd(Gt.stufe-1))):(Gt.schlecht=0,Gt.gut=0)}n.has("p")&&(tr=p(parseFloat(n.get("p"))||0,0,1),Wr=tr);let rd=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),zv={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(rd&&tr===null){let c=Yi.find(f=>f.ort===rd[1])||Yi.find(f=>f.ort===zv[rd[1]]);c&&c.von>0&&(wc((c.von+c.bis)/2,!0),Ac(),yf=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:an,ort:$p(Math.max(0,an)),tau:xf(Math.max(0,an)),front:_t.uFront.value,leicht:l,abstand:vf,ton:mn.zustand(),pegel:mn.pegel(),voraus:mn.voraus?mn.voraus():null,tonAn:mn.laeuft(),leiser:mn.leiser(),neigung:_r+al,sEin:ot,funke:[pi.x,pi.y,pi.z],punktOk:pv,film:Fn?+Fn.currentTime.toFixed(2):null,filmLaeuft:Fn?!Fn.paused:null}},wolke:function(){return We.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Ii.map(c=>[+We[c].vz.toFixed(2),+(We[c].g-We[c].reise).toFixed(3),+We[c].t.toFixed(2),Math.round(We[c].sx),Math.round(We[c].sy),We[c].zeigen?1:0,+We[c].lbl.toFixed(2),+(We[c].nah||0).toFixed(2),(We[c].spruch||"").replace(/<[^>]+>/g,""),+(We[c].bew||0).toFixed(2),We[c].schweif])},wolkeStand:function(){return{g:(nl(Math.max(0,an))-Ve)/(Tt-Ve),geburt:Ae(Math.max(0,an)),wunschLetzt:fo,wunschAb:Df,zeit:Ct,roh:Rf(Math.max(0,an)),dehnF:ir.f}},roh:function(c){return Rf(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+ba.toFixed(2)};return Ii.forEach(f=>{let _=We[f];if(_.zeigen){c.zeigen++;return}if(_.t>0){c.fliegt++;return}if(_.sperre>Ct){c.sperre++;return}if(!(_.g-_.reise-Uf>.035)){c.baldLos++;return}if(!Hf(_,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return Ii.forEach(f=>{let _=We[f],b=_.schild;if(!b||!b.da)return;let I=+b.el.style.opacity;if(!(I>.05))return;let q=b.el.getBoundingClientRect();c.push({text:(_.spruch||"").replace(/<[^>]+>/g,""),a:+I.toFixed(2),x0:Math.round(q.left),y0:Math.round(q.top),x1:Math.round(q.right),y1:Math.round(q.bottom),t:+_.t.toFixed(2),vz:+_.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(ws),funke:[Math.round(cs),Math.round(br)],tempo:+ba.toFixed(3),g:+Uf.toFixed(3),winkel:+pm.toFixed(3),punkte:We.filter(f=>f.sx>-900).length}},zuendung:function(){return{ringDa:+Sa.toFixed(3),kEng:+Oi.toFixed(3),koll:+Xs.toFixed(3),rRing:+Dc.toFixed(3),ring:Bt.visible,front:+_t.uFront.value.toFixed(3),sZuend:Dt,zuendZeit:rr,strahl:de.visible,eingemuendet:+Nm.toFixed(2),funke:[to.visible,+to.material.uniforms.uStark.value.toFixed(3),+to.scale.x.toFixed(4)],zufluesse:yn.map(c=>[+He(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:de.material.uniforms.uKom.value.map(c=>c.toArray().map(f=>+f.toFixed(2))),hand:an>=ve,umweltGedreht:ja.b.visible?+ja.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=ys[Gt.stufe];return{stufe:Gt.stufe,von:ys.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Gt.bps),wechsel:Gt.wechsel,gesperrt:Object.keys(Gt.gesperrt).join(",")}},stufe:function(c){return sd(p(c|0,0,ys.length-1)),ys[Gt.stufe]},szene:Gn,oeffne:sm,zu:Ec,klang:mn,schild:Cc,schilder:co,kamera:en,zeiger:function(c,f){qr=c,Xr=f,Yr=!0,Ef=!0,rm+=.05},setze:function(c,f){if(c===null){tr=null,Ac();return}tr=p(+c||0,0,1),Wr=tr,f&&(an=tr,rl=tr)}},(function(){let f=[],_=[],b=null;try{Gn.traverse(function(I){I.visible||(f.push(I),I.visible=!0),I.frustumCulled&&(_.push(I),I.frustumCulled=!1)}),b=new Ei(32,32,{type:rs}),ii.setRenderTarget(b),ii.render(Gn,en)}catch(I){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",I)}finally{try{ii.setRenderTarget(null),b&&b.dispose()}catch{}f.forEach(function(I){I.visible=!1}),_.forEach(function(I){I.frustumCulled=!0})}})(),requestAnimationFrame(id)})();
