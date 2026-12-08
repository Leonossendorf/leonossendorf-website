/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-n.src.js */
var Qd=0,Uh=1,jd=2;var Fh=1,ep=2,Pi=3,vi=0,Tn=1,An=2,_i=0,Xs=1,er=2,Nh=3,Bh=4,jl=5,Ss=100,tp=101,np=102,ip=103,sp=104,rp=200,ec=201,ap=202,op=203,yl=204,Or=205,lp=206,cp=207,up=208,hp=209,fp=210,dp=211,pp=212,mp=213,gp=214,tc=0,nc=1,ic=2,qs=3,sc=4,rc=5,ac=6,oc=7,Oh=0,vp=1,xp=2,Qi=0,lc=1,cc=2,uc=3,hc=4,_p=5,fc=6,Zr=7;var zh=300,tr=301,nr=302,dc=303,pc=304,no=306,Ml=1e3,bs=1001,bl=1002,Ln=1003,yp=1004;var io=1005;var Qn=1006,mc=1007;var Cs=1008;var Ii=1009,kh=1010,Hh=1011,Yr=1012,gc=1013,Ps=1014,oi=1015,zn=1016,vc=1017,xc=1018,ir=1020,Vh=35902,Gh=1021,Wh=1022,Wn=1023,Xh=1024,qh=1025,Ws=1026,Zs=1027,Zh=1028,_c=1029,Yh=1030,yc=1031;var Mc=1033,so=33776,ro=33777,ao=33778,oo=33779,bc=35840,Sc=35841,wc=35842,Ec=35843,Tc=36196,Ac=37492,Rc=37496,Cc=37808,Pc=37809,Ic=37810,Lc=37811,Dc=37812,Uc=37813,Fc=37814,Nc=37815,Bc=37816,Oc=37817,zc=37818,kc=37819,Hc=37820,Vc=37821,lo=36492,Gc=36494,Wc=36495,Kh=36283,Xc=36284,qc=36285,Zc=36286;var Pa=2300,Sl=2301,_l=2302,bh=2400,Sh=2401,wh=2402;var Mp=3200,bp=3201;var Sp=0,wp=1,ji="",wn="srgb",Ys="srgb-linear",Ia="linear",Xt="srgb";var Gs=7680;var Eh=519,Ep=512,Tp=513,Ap=514,$h=515,Rp=516,Cp=517,Pp=518,Ip=519,Th=35044,es=35048;var Jh="300 es",Ri=2e3,La=2001,Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $u=Math.PI/180,wl=180/Math.PI;function Kr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function jm(i,e){return(i%e+e)%e}function Ju(i,e,t){return(1-t)*i+t*e}function ba(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],p=n[5],_=n[8],b=s[0],g=s[3],m=s[6],L=s[1],R=s[4],E=s[7],V=s[2],F=s[5],N=s[8];return r[0]=a*b+o*L+l*V,r[3]=a*g+o*R+l*F,r[6]=a*m+o*E+l*N,r[1]=c*b+f*L+d*V,r[4]=c*g+f*R+d*F,r[7]=c*m+f*E+d*N,r[2]=h*b+p*L+_*V,r[5]=h*g+p*R+_*F,r[8]=h*m+p*E+_*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,h=o*l-f*r,p=c*r-a*l,_=t*d+n*h+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=d*b,e[1]=(s*c-f*n)*b,e[2]=(o*n-s*a)*b,e[3]=h*b,e[4]=(f*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qu.makeScale(e,t)),this}rotate(e){return this.premultiply(Qu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qu=new yt;function Qh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lp(){let i=zr("canvas");return i.style.display="block",i}var bd={};function sr(i){i in bd||(bd[i]=!0,console.warn(i))}function Dp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Up(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Sd=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let i={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xt&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Ia:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ys]:{primaries:e,whitePoint:n,transfer:Ia,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:n,transfer:Xt,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}var Ft=eg();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,El=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Sr===void 0&&(Sr=zr("canvas")),Sr.width=e.width,Sr.height=e.height;let n=Sr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Sr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tg=0,Da=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ju(s[a].image)):r.push(ju(s[a]))}else r=ju(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ju(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ng=0,Dn=class i extends Ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bs,s=bs,r=Qn,a=Cs,o=Wn,l=Ii,c=i.DEFAULT_ANISOTROPY,f=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Kr(),this.name="",this.source=new Da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ml:e.x=e.x-Math.floor(e.x);break;case bs:e.x=e.x<0?0:1;break;case bl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ml:e.y=e.y-Math.floor(e.y);break;case bs:e.y=e.y<0?0:1;break;case bl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=zh;Dn.DEFAULT_ANISOTROPY=1;var Kt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],h=l[1],p=l[5],_=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-b)<.01&&Math.abs(_-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+b)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,E=(p+1)/2,V=(m+1)/2,F=(f+h)/4,N=(d+b)/4,G=(_+g)/4;return R>E&&R>V?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=F/n,r=N/n):E>V?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=F/s,r=G/s):V<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(V),n=N/r,s=G/r),this.set(n,s,r,t),this}let L=Math.sqrt((g-_)*(g-_)+(d-b)*(d-b)+(h-f)*(h-f));return Math.abs(L)<.001&&(L=1),this.x=(g-_)/L,this.y=(d-b)/L,this.z=(h-f)/L,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends Ki{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Da(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ua=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],h=r[a+0],p=r[a+1],_=r[a+2],b=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=_,e[t+3]=b;return}if(d!==b||l!==h||c!==p||f!==_){let g=1-o,m=l*h+c*p+f*_+d*b,L=m>=0?1:-1,R=1-m*m;if(R>Number.EPSILON){let V=Math.sqrt(R),F=Math.atan2(V,m*L);g=Math.sin(g*F)/V,o=Math.sin(o*F)/V}let E=o*L;if(l=l*g+h*E,c=c*g+p*E,f=f*g+_*E,d=d*g+b*E,g===1-o){let V=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=V,c*=V,f*=V,d*=V}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[a],h=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+f*d+l*p-c*h,e[t+1]=l*_+f*h+c*d-o*p,e[t+2]=c*_+f*p+o*h-l*d,e[t+3]=f*_-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),d=o(r/2),h=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*f*d+c*p*_,this._y=c*p*d-h*f*_,this._z=c*f*_+h*p*d,this._w=c*f*d-h*p*_;break;case"YXZ":this._x=h*f*d+c*p*_,this._y=c*p*d-h*f*_,this._z=c*f*_-h*p*d,this._w=c*f*d+h*p*_;break;case"ZXY":this._x=h*f*d-c*p*_,this._y=c*p*d+h*f*_,this._z=c*f*_+h*p*d,this._w=c*f*d-h*p*_;break;case"ZYX":this._x=h*f*d-c*p*_,this._y=c*p*d+h*f*_,this._z=c*f*_-h*p*d,this._w=c*f*d+h*p*_;break;case"YZX":this._x=h*f*d+c*p*_,this._y=c*p*d+h*f*_,this._z=c*f*_-h*p*d,this._w=c*f*d-h*p*_;break;case"XZY":this._x=h*f*d-c*p*_,this._y=c*p*d-h*f*_,this._z=c*f*_+h*p*d,this._w=c*f*d+h*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-t)*f)/c,h=Math.sin(t*f)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),f=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*f,this.y=n+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eh.copy(this).projectOnVector(e),this.sub(eh)}reflect(e){return this.sub(eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new k,Ed=new vn,ws=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sa),Ko.subVectors(this.max,Sa),wr.subVectors(e.a,Sa),Er.subVectors(e.b,Sa),Tr.subVectors(e.c,Sa),ms.subVectors(Er,wr),gs.subVectors(Tr,Er),zs.subVectors(wr,Tr);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-zs.z,zs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,zs.z,0,-zs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-zs.y,zs.x,0];return!th(t,wr,Er,Tr,Ko)||(t=[1,0,0,0,1,0,0,0,1],!th(t,wr,Er,Tr,Ko))?!1:($o.crossVectors(ms,gs),t=[$o.x,$o.y,$o.z],th(t,wr,Er,Tr,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gi=[new k,new k,new k,new k,new k,new k,new k,new k],pi=new k,Yo=new ws,wr=new k,Er=new k,Tr=new k,ms=new k,gs=new k,zs=new k,Sa=new k,Ko=new k,$o=new k,ks=new k;function th(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ks.fromArray(i,r);let o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=e.dot(ks),c=t.dot(ks),f=n.dot(ks);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var ig=new ws,wa=new k,nh=new k,Es=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ig.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(nh)),this.expandByPoint(wa.copy(e.center).sub(nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wi=new k,ih=new k,Jo=new k,vs=new k,sh=new k,Qo=new k,rh=new k,Ks=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ih.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(ih);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Jo),o=vs.dot(this.direction),l=-vs.dot(Jo),c=vs.lengthSq(),f=Math.abs(1-a*a),d,h,p,_;if(f>0)if(d=a*l-o,h=a*o-l,_=r*f,d>=0)if(h>=-_)if(h<=_){let b=1/f;d*=b,h*=b,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ih).addScaledVector(Jo,h),p}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){sh.subVectors(t,e),Qo.subVectors(n,e),rh.crossVectors(sh,Qo);let a=this.direction.dot(rh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vs.subVectors(this.origin,e);let l=o*this.direction.dot(Qo.crossVectors(vs,Qo));if(l<0)return null;let c=o*this.direction.dot(sh.cross(vs));if(c<0||l+c>a)return null;let f=-o*vs.dot(rh);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class i{constructor(e,t,n,s,r,a,o,l,c,f,d,h,p,_,b,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,f,d,h,p,_,b,g)}set(e,t,n,s,r,a,o,l,c,f,d,h,p,_,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=d,m[14]=h,m[3]=p,m[7]=_,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ar.setFromMatrixColumn(e,0).length(),r=1/Ar.setFromMatrixColumn(e,1).length(),a=1/Ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*f,p=a*d,_=o*f,b=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=p+_*c,t[5]=h-b*c,t[9]=-o*l,t[2]=b-h*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,p=l*d,_=c*f,b=c*d;t[0]=h+b*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-_,t[6]=b+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,p=l*d,_=c*f,b=c*d;t[0]=h-b*o,t[4]=-a*d,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*f,t[9]=b-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,p=a*d,_=o*f,b=o*d;t[0]=l*f,t[4]=_*c-p,t[8]=h*c+b,t[1]=l*d,t[5]=b*c+h,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,_=o*l,b=o*c;t[0]=l*f,t[4]=b-h*d,t[8]=_*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*d+_,t[10]=h-b*d}else if(e.order==="XZY"){let h=a*l,p=a*c,_=o*l,b=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=h*d+b,t[5]=a*f,t[9]=p*d-_,t[2]=_*d-p,t[6]=o*f,t[10]=b*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sg,e,rg)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),xs.crossVectors(n,$n),xs.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),xs.crossVectors(n,$n)),xs.normalize(),jo.crossVectors($n,xs),s[0]=xs.x,s[4]=jo.x,s[8]=$n.x,s[1]=xs.y,s[5]=jo.y,s[9]=$n.y,s[2]=xs.z,s[6]=jo.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],p=n[13],_=n[2],b=n[6],g=n[10],m=n[14],L=n[3],R=n[7],E=n[11],V=n[15],F=s[0],N=s[4],G=s[8],A=s[12],w=s[1],D=s[5],ue=s[9],J=s[13],X=s[2],de=s[6],j=s[10],Me=s[14],ee=s[3],ce=s[7],Re=s[11],He=s[15];return r[0]=a*F+o*w+l*X+c*ee,r[4]=a*N+o*D+l*de+c*ce,r[8]=a*G+o*ue+l*j+c*Re,r[12]=a*A+o*J+l*Me+c*He,r[1]=f*F+d*w+h*X+p*ee,r[5]=f*N+d*D+h*de+p*ce,r[9]=f*G+d*ue+h*j+p*Re,r[13]=f*A+d*J+h*Me+p*He,r[2]=_*F+b*w+g*X+m*ee,r[6]=_*N+b*D+g*de+m*ce,r[10]=_*G+b*ue+g*j+m*Re,r[14]=_*A+b*J+g*Me+m*He,r[3]=L*F+R*w+E*X+V*ee,r[7]=L*N+R*D+E*de+V*ce,r[11]=L*G+R*ue+E*j+V*Re,r[15]=L*A+R*J+E*Me+V*He,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],h=e[10],p=e[14],_=e[3],b=e[7],g=e[11],m=e[15];return _*(+r*l*d-s*c*d-r*o*h+n*c*h+s*o*p-n*l*p)+b*(+t*l*p-t*c*h+r*a*h-s*a*p+s*c*f-r*l*f)+g*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*f-n*c*f)+m*(-s*o*f-t*l*d+t*o*h+s*a*d-n*a*h+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],h=e[10],p=e[11],_=e[12],b=e[13],g=e[14],m=e[15],L=d*g*c-b*h*c+b*l*p-o*g*p-d*l*m+o*h*m,R=_*h*c-f*g*c-_*l*p+a*g*p+f*l*m-a*h*m,E=f*b*c-_*d*c+_*o*p-a*b*p-f*o*m+a*d*m,V=_*d*l-f*b*l-_*o*h+a*b*h+f*o*g-a*d*g,F=t*L+n*R+s*E+r*V;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/F;return e[0]=L*N,e[1]=(b*h*r-d*g*r-b*s*p+n*g*p+d*s*m-n*h*m)*N,e[2]=(o*g*r-b*l*r+b*s*c-n*g*c-o*s*m+n*l*m)*N,e[3]=(d*l*r-o*h*r-d*s*c+n*h*c+o*s*p-n*l*p)*N,e[4]=R*N,e[5]=(f*g*r-_*h*r+_*s*p-t*g*p-f*s*m+t*h*m)*N,e[6]=(_*l*r-a*g*r-_*s*c+t*g*c+a*s*m-t*l*m)*N,e[7]=(a*h*r-f*l*r+f*s*c-t*h*c-a*s*p+t*l*p)*N,e[8]=E*N,e[9]=(_*d*r-f*b*r-_*n*p+t*b*p+f*n*m-t*d*m)*N,e[10]=(a*b*r-_*o*r+_*n*c-t*b*c-a*n*m+t*o*m)*N,e[11]=(f*o*r-a*d*r-f*n*c+t*d*c+a*n*p-t*o*p)*N,e[12]=V*N,e[13]=(f*b*s-_*d*s+_*n*h-t*b*h-f*n*g+t*d*g)*N,e[14]=(_*o*s-a*b*s-_*n*l+t*b*l+a*n*g-t*o*g)*N,e[15]=(a*d*s-f*o*s+f*n*l-t*d*l-a*n*h+t*o*h)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,d=o+o,h=r*c,p=r*f,_=r*d,b=a*f,g=a*d,m=o*d,L=l*c,R=l*f,E=l*d,V=n.x,F=n.y,N=n.z;return s[0]=(1-(b+m))*V,s[1]=(p+E)*V,s[2]=(_-R)*V,s[3]=0,s[4]=(p-E)*F,s[5]=(1-(h+m))*F,s[6]=(g+L)*F,s[7]=0,s[8]=(_+R)*N,s[9]=(g-L)*N,s[10]=(1-(h+b))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ar.set(s[0],s[1],s[2]).length(),a=Ar.set(s[4],s[5],s[6]).length(),o=Ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mi.copy(this);let c=1/r,f=1/a,d=1/o;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=f,mi.elements[5]*=f,mi.elements[6]*=f,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,t.setFromRotationMatrix(mi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Ri){let l=this.elements,c=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),p,_;if(o===Ri)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===La)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ri){let l=this.elements,c=1/(t-e),f=1/(n-s),d=1/(a-r),h=(t+e)*c,p=(n+s)*f,_,b;if(o===Ri)_=(a+r)*d,b=-2*d;else if(o===La)_=r*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=b,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ar=new k,mi=new en,sg=new k(0,0,0),rg=new k(1,1,1),xs=new k,jo=new k,$n=new k,Td=new en,Ad=new vn,ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ag=0,Rd=new k,Rr=new vn,Xi=new en,el=new k,Ea=new k,og=new k,lg=new vn,Cd=new k(1,0,0),Pd=new k(0,1,0),Id=new k(0,0,1),Ld={type:"added"},cg={type:"removed"},Cr={type:"childadded",child:null},ah={type:"childremoved",child:null},Gn=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new ri,n=new vn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new yt}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Rd.copy(e).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?el.copy(e):el.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ea,el,this.up):Xi.lookAt(el,Ea,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(Xi),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ld),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cg),ah.child=e,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ld),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,lg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Gn.DEFAULT_UP=new k(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new k,qi=new k,oh=new k,Zi=new k,Pr=new k,Ir=new k,Dd=new k,lh=new k,ch=new k,uh=new k,hh=new Kt,fh=new Kt,dh=new Kt,Ms=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gi.subVectors(s,t),qi.subVectors(n,t),oh.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(qi),l=gi.dot(oh),c=qi.dot(qi),f=qi.dot(oh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-o*f)*h,_=(a*f-o*l)*h;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return hh.setScalar(0),fh.setScalar(0),dh.setScalar(0),hh.fromBufferAttribute(e,t),fh.fromBufferAttribute(e,n),dh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hh,r.x),a.addScaledVector(fh,r.y),a.addScaledVector(dh,r.z),a}static isFrontFacing(e,t,n,s){return gi.subVectors(n,t),qi.subVectors(e,t),gi.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),gi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Pr.subVectors(s,n),Ir.subVectors(r,n),lh.subVectors(e,n);let l=Pr.dot(lh),c=Ir.dot(lh);if(l<=0&&c<=0)return t.copy(n);ch.subVectors(e,s);let f=Pr.dot(ch),d=Ir.dot(ch);if(f>=0&&d<=f)return t.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(Pr,a);uh.subVectors(e,r);let p=Pr.dot(uh),_=Ir.dot(uh);if(_>=0&&p<=_)return t.copy(r);let b=p*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Ir,o);let g=f*_-p*d;if(g<=0&&d-f>=0&&p-_>=0)return Dd.subVectors(r,s),o=(d-f)/(d-f+(p-_)),t.copy(s).addScaledVector(Dd,o);let m=1/(g+b+h);return a=b*m,o=h*m,t.copy(n).addScaledVector(Pr,a).addScaledVector(Ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},tl={h:0,s:0,l:0};function ph(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var vt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ft.workingColorSpace){if(e=jm(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ph(a,r,e+1/3),this.g=ph(a,r,e),this.b=ph(a,r,e-1/3)}return Ft.toWorkingColorSpace(this,s),this}setStyle(e,t=wn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let n=Np[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return Ft.fromWorkingColorSpace(Pn.copy(this),e),Math.round(Lt(Pn.r*255,0,255))*65536+Math.round(Lt(Pn.g*255,0,255))*256+Math.round(Lt(Pn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(Pn.copy(this),t);let n=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=wn){Ft.fromWorkingColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,s=Pn.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_s),this.setHSL(_s.h+e,_s.s+t,_s.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_s),e.getHSL(tl);let n=Ju(_s.h,tl.h,t),s=Ju(_s.s,tl.s,t),r=Ju(_s.l,tl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new vt;vt.NAMES=Np;var ug=0,$i=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=Xs,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=Or,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yl&&(n.blendSrc=this.blendSrc),this.blendDst!==Or&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$s=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pn=new k,nl=new be,dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nl.fromBufferAttribute(this,t),nl.applyMatrix3(e),this.setXY(t,nl.x,nl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ba(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ba(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ba(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ba(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ba(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array),s=Vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array),s=Vn(s,this.array),r=Vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Th&&(e.usage=this.usage),e}};var Fa=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Na=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var an=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},hg=0,ii=new en,mh=new Gn,Lr=new k,Jn=new ws,Ta=new ws,Sn=new k,Jt=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qh(e)?Na:Fa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new an(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors(Jn.min,Ta.min),Jn.expandByPoint(Sn),Sn.addVectors(Jn.max,Ta.max),Jn.expandByPoint(Sn)):(Jn.expandByPoint(Ta.min),Jn.expandByPoint(Ta.max))}Jn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Sn.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(e,c),Sn.add(Lr)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let G=0;G<n.count;G++)o[G]=new k,l[G]=new k;let c=new k,f=new k,d=new k,h=new be,p=new be,_=new be,b=new k,g=new k;function m(G,A,w){c.fromBufferAttribute(n,G),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,w),h.fromBufferAttribute(r,G),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,w),f.sub(c),d.sub(c),p.sub(h),_.sub(h);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(b.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(D),o[G].add(b),o[A].add(b),o[w].add(b),l[G].add(g),l[A].add(g),l[w].add(g))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let G=0,A=L.length;G<A;++G){let w=L[G],D=w.start,ue=w.count;for(let J=D,X=D+ue;J<X;J+=3)m(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let R=new k,E=new k,V=new k,F=new k;function N(G){V.fromBufferAttribute(s,G),F.copy(V);let A=o[G];R.copy(A),R.sub(V.multiplyScalar(V.dot(A))).normalize(),E.crossVectors(F,A);let D=E.dot(l[G])<0?-1:1;a.setXYZW(G,R.x,R.y,R.z,D)}for(let G=0,A=L.length;G<A;++G){let w=L[G],D=w.start,ue=w.count;for(let J=D,X=D+ue;J<X;J+=3)N(e.getX(J+0)),N(e.getX(J+1)),N(e.getX(J+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,f=new k,d=new k;if(e)for(let h=0,p=e.count;h<p;h+=3){let _=e.getX(h+0),b=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),p=0,_=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*f;for(let m=0;m<f;m++)h[_++]=c[p++]}return new dt(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,p=d.length;h<p;h++)f.push(d[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ud=new en,Hs=new Ks,il=new Es,Fd=new k,sl=new k,rl=new k,al=new k,gh=new k,ol=new k,Nd=new k,ll=new k,Zt=class extends Gn{constructor(e=new Jt,t=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ol.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],d=r[l];f!==0&&(gh.fromBufferAttribute(d,e),a?ol.addScaledVector(gh,f):ol.addScaledVector(gh.sub(t),f))}t.add(ol)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),Hs.copy(e.ray).recast(e.near),!(il.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(il,Fd)===null||Hs.origin.distanceToSquared(Fd)>(e.far-e.near)**2))&&(Ud.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(Ud),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=h.length;_<b;_++){let g=h[_],m=a[g.materialIndex],L=Math.max(g.start,p.start),R=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let E=L,V=R;E<V;E+=3){let F=o.getX(E),N=o.getX(E+1),G=o.getX(E+2);s=cl(this,m,e,n,c,f,d,F,N,G),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let g=_,m=b;g<m;g+=3){let L=o.getX(g),R=o.getX(g+1),E=o.getX(g+2);s=cl(this,a,e,n,c,f,d,L,R,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=h.length;_<b;_++){let g=h[_],m=a[g.materialIndex],L=Math.max(g.start,p.start),R=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let E=L,V=R;E<V;E+=3){let F=E,N=E+1,G=E+2;s=cl(this,m,e,n,c,f,d,F,N,G),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let g=_,m=b;g<m;g+=3){let L=g,R=g+1,E=g+2;s=cl(this,a,e,n,c,f,d,L,R,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function fg(i,e,t,n,s,r,a,o){let l;if(e.side===Tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===vi,o),l===null)return null;ll.copy(o),ll.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ll);return c<t.near||c>t.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,sl),i.getVertexPosition(l,rl),i.getVertexPosition(c,al);let f=fg(i,e,t,n,sl,rl,al,Nd);if(f){let d=new k;Ms.getBarycoord(Nd,sl,rl,al,d),s&&(f.uv=Ms.getInterpolatedAttribute(s,o,l,c,d,new be)),r&&(f.uv1=Ms.getInterpolatedAttribute(r,o,l,c,d,new be)),a&&(f.normal=Ms.getInterpolatedAttribute(a,o,l,c,d,new k),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};Ms.getNormal(sl,rl,al,h.normal),f.face=h,f.barycoord=d}return f}var Hr=class i extends Jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],h=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new an(c,3)),this.setAttribute("normal",new an(f,3)),this.setAttribute("uv",new an(d,2));function _(b,g,m,L,R,E,V,F,N,G,A){let w=E/N,D=V/G,ue=E/2,J=V/2,X=F/2,de=N+1,j=G+1,Me=0,ee=0,ce=new k;for(let Re=0;Re<j;Re++){let He=Re*D-J;for(let it=0;it<de;it++){let Nt=it*w-ue;ce[b]=Nt*L,ce[g]=He*R,ce[m]=X,c.push(ce.x,ce.y,ce.z),ce[b]=0,ce[g]=0,ce[m]=F>0?1:-1,f.push(ce.x,ce.y,ce.z),d.push(it/N),d.push(1-Re/G),Me+=1}}for(let Re=0;Re<G;Re++)for(let He=0;He<N;He++){let it=h+He+de*Re,Nt=h+He+de*(Re+1),oe=h+(He+1)+de*(Re+1),Se=h+(He+1)+de*Re;l.push(it,Nt,Se),l.push(Nt,oe,Se),ee+=6}o.addGroup(p,ee,A),p+=ee,h+=Me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Un(i){let e={};for(let t=0;t<i.length;t++){let n=rr(i[t]);for(let s in n)e[s]=n[s]}return e}function dg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var ts={clone:rr,merge:Un},pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pg,this.fragmentShader=mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ba=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ys=new k,Bd=new be,Od=new be,In=class extends Ba{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($u*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wl*2*Math.atan(Math.tan($u*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,Bd,Od),t.subVectors(Od,Bd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($u*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dr=-90,Ur=1,Rl=class extends Gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(Dr,Ur,e,t);s.layers=this.layers,this.add(s);let r=new In(Dr,Ur,e,t);r.layers=this.layers,this.add(r);let a=new In(Dr,Ur,e,t);a.layers=this.layers,this.add(a);let o=new In(Dr,Ur,e,t);o.layers=this.layers,this.add(o);let l=new In(Dr,Ur,e,t);l.layers=this.layers,this.add(l);let c=new In(Dr,Ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(d,h,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Oa=class extends Dn{constructor(e,t,n,s,r,a,o,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:tr,super(e,t,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cl=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hr(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:_i});r.uniforms.tEquirect.value=t;let a=new Zt(s,r),o=t.minFilter;return t.minFilter===Cs&&(t.minFilter=Qn),new Rl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var za=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Vr=class extends Dn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ln,f=Ln,d,h){super(null,a,o,l,c,f,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vh=new k,gg=new k,vg=new yt,si=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vh.subVectors(n,t).cross(gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vg.getNormalMatrix(e),s=this.coplanarPoint(vh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new Es,ul=new k,ka=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],d=s[6],h=s[7],p=s[8],_=s[9],b=s[10],g=s[11],m=s[12],L=s[13],R=s[14],E=s[15];if(n[0].setComponents(l-r,h-c,g-p,E-m).normalize(),n[1].setComponents(l+r,h+c,g+p,E+m).normalize(),n[2].setComponents(l+a,h+f,g+_,E+L).normalize(),n[3].setComponents(l-a,h-f,g-_,E-L).normalize(),n[4].setComponents(l-o,h-d,g-b,E-R).normalize(),t===Ri)n[5].setComponents(l+o,h+d,g+b,E+R).normalize();else if(t===La)n[5].setComponents(o,d,b,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){return Vs.center.set(0,0,0),Vs.radius=.7071067811865476,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ul.x=s.normal.x>0?e.max.x:e.min.x,ul.y=s.normal.y>0?e.max.y:e.min.y,ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pl=class extends $i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Il=new k,Ll=new k,zd=new en,Aa=new Ks,hl=new Es,xh=new k,kd=new k,Dl=class extends Gn{constructor(e=new Jt,t=new Pl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Il.fromBufferAttribute(t,s-1),Ll.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Il.distanceTo(Ll);e.setAttribute("lineDistance",new an(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;zd.copy(s).invert(),Aa.copy(e.ray).applyMatrix4(zd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let p=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let b=p,g=_-1;b<g;b+=c){let m=f.getX(b),L=f.getX(b+1),R=fl(this,e,Aa,l,m,L);R&&t.push(R)}if(this.isLineLoop){let b=f.getX(_-1),g=f.getX(p),m=fl(this,e,Aa,l,b,g);m&&t.push(m)}}else{let p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let b=p,g=_-1;b<g;b+=c){let m=fl(this,e,Aa,l,b,b+1);m&&t.push(m)}if(this.isLineLoop){let b=fl(this,e,Aa,l,_-1,p);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fl(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Il.fromBufferAttribute(a,s),Ll.fromBufferAttribute(a,r),t.distanceSqToSegment(Il,Ll,xh,kd)>n)return;xh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(xh);if(!(l<e.near||l>e.far))return{distance:l,point:kd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Hd=new k,Vd=new k,Ji=class extends Dl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hd.fromBufferAttribute(t,s),Vd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hd.distanceTo(Vd);e.setAttribute("lineDistance",new an(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ul=class extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gd=new en,Ah=new Ks,dl=new Es,pl=new k,Ts=class extends Gn{constructor(e=new Jt,t=new Ul){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,e.ray.intersectsSphere(dl)===!1)return;Gd.copy(s).invert(),Ah.copy(e.ray).applyMatrix4(Gd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=h,b=p;_<b;_++){let g=c.getX(_);pl.fromBufferAttribute(d,g),Wd(pl,g,l,s,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=h,b=p;_<b;_++)pl.fromBufferAttribute(d,_),Wd(pl,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wd(i,e,t,n,s,r,a){let o=Ah.distanceSqToPoint(i);if(o<t){let l=new k;Ah.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ci=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ha=class extends Dn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Qn,this.magFilter=r!==void 0?r:Qn,this.generateMipmaps=!1;let f=this;function d(){f.needsUpdate=!0,e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Va=class extends Dn{constructor(e,t,n,s,r,a,o,l,c,f=Ws){if(f!==Ws&&f!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Ws&&(n=Ps),n===void 0&&f===Zs&&(n=ir),super(null,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ln,this.minFilter=l!==void 0?l:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],h=n[s+1]-f,p=(a-f)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new k,s=[],r=[],a=[],o=new k,l=new en;for(let p=0;p<=e;p++){let _=p/e;s[p]=this.getTangentAt(_,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Lt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Lt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gr=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*f-p*d+this.aX,c=h*d+p*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fl=class extends Gr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,d){let h=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+d)+(l-o)/d;h*=f,p*=f,s(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ml=new k,_h=new ef,yh=new ef,Mh=new ef,Nl=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(ml.subVectors(s[0],s[1]).add(s[0]),c=ml);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(ml.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ml),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),p),b=Math.pow(d.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(f),p);b<1e-4&&(b=1),_<1e-4&&(_=b),g<1e-4&&(g=b),_h.initNonuniformCatmullRom(c.x,d.x,h.x,f.x,_,b,g),yh.initNonuniformCatmullRom(c.y,d.y,h.y,f.y,_,b,g),Mh.initNonuniformCatmullRom(c.z,d.z,h.z,f.z,_,b,g)}else this.curveType==="catmullrom"&&(_h.initCatmullRom(c.x,d.x,h.x,f.x,this.tension),yh.initCatmullRom(c.y,d.y,h.y,f.y,this.tension),Mh.initCatmullRom(c.z,d.z,h.z,f.z,this.tension));return n.set(_h.calc(l),yh.calc(l),Mh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function xg(i,e){let t=1-i;return t*t*e}function _g(i,e){return 2*(1-i)*i*e}function yg(i,e){return i*i*e}function Ra(i,e,t,n){return xg(i,e)+_g(i,t)+yg(i,n)}function Mg(i,e){let t=1-i;return t*t*t*e}function bg(i,e){let t=1-i;return 3*t*t*i*e}function Sg(i,e){return 3*(1-i)*i*i*e}function wg(i,e){return i*i*i*e}function Ca(i,e,t,n,s){return Mg(i,e)+bg(i,t)+Sg(i,n)+wg(i,s)}var Ga=class extends jn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ca(e,s.x,r.x,a.x,o.x),Ca(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bl=class extends jn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ca(e,s.x,r.x,a.x,o.x),Ca(e,s.y,r.y,a.y,o.y),Ca(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends jn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends jn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends jn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ra(e,s.x,r.x,a.x),Ra(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends jn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ra(e,s.x,r.x,a.x),Ra(e,s.y,r.y,a.y),Ra(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Xd(o,l.x,c.x,f.x,d.x),Xd(o,l.y,c.y,f.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Rh=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Nl,CubicBezierCurve:Ga,CubicBezierCurve3:Bl,EllipseCurve:Gr,LineCurve:Wa,LineCurve3:Ol,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:zl,SplineCurve:qa}),kl=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Rh[s.type]().fromJSON(s))}return this}},Za=class extends kl{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wa(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Xa(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ga(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Gr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Wr=class extends Za{constructor(e){super(e),this.uuid=Kr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Za().fromJSON(s))}return this}},Eg={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Bp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,f,d,h,p;if(n&&(r=Pg(i,e,r,t)),i.length>80*t){o=c=i[0],l=f=i[1];for(let _=t;_<s;_+=t)d=i[_],h=i[_+1],d<o&&(o=d),h<l&&(l=h),d>c&&(c=d),h>f&&(f=h);p=Math.max(c-o,f-l),p=p!==0?32767/p:0}return Ya(r,a,t,o,l,p,0),a}};function Bp(i,e,t,n,s){let r,a;if(s===Hg(i,e,t,n)>0)for(r=e;r<t;r+=n)a=qd(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=qd(r,i[r],i[r+1],a);return a&&Yc(a,a.next)&&($a(a),a=a.next),a}function Js(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Yc(t,t.next)||nn(t.prev,t,t.next)===0)){if($a(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ya(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Fg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Ag(i,n,s,r):Tg(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),$a(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Rg(Js(i),e,t),Ya(i,e,t,n,s,r,2)):a===2&&Cg(i,e,t,n,s,r):Ya(Js(i),e,t,n,s,r,1);break}}}function Tg(i){let e=i.prev,t=i,n=i.next;if(nn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,f=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,h=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,_=n.next;for(;_!==e;){if(_.x>=f&&_.x<=h&&_.y>=d&&_.y<=p&&Fr(s,o,r,l,a,c,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Ag(i,e,t,n){let s=i.prev,r=i,a=i.next;if(nn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,d=r.y,h=a.y,p=o<l?o<c?o:c:l<c?l:c,_=f<d?f<h?f:h:d<h?d:h,b=o>l?o>c?o:c:l>c?l:c,g=f>d?f>h?f:h:d>h?d:h,m=Ch(p,_,e,t,n),L=Ch(b,g,e,t,n),R=i.prevZ,E=i.nextZ;for(;R&&R.z>=m&&E&&E.z<=L;){if(R.x>=p&&R.x<=b&&R.y>=_&&R.y<=g&&R!==s&&R!==a&&Fr(o,f,l,d,c,h,R.x,R.y)&&nn(R.prev,R,R.next)>=0||(R=R.prevZ,E.x>=p&&E.x<=b&&E.y>=_&&E.y<=g&&E!==s&&E!==a&&Fr(o,f,l,d,c,h,E.x,E.y)&&nn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;R&&R.z>=m;){if(R.x>=p&&R.x<=b&&R.y>=_&&R.y<=g&&R!==s&&R!==a&&Fr(o,f,l,d,c,h,R.x,R.y)&&nn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;E&&E.z<=L;){if(E.x>=p&&E.x<=b&&E.y>=_&&E.y<=g&&E!==s&&E!==a&&Fr(o,f,l,d,c,h,E.x,E.y)&&nn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Rg(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Yc(s,r)&&Op(s,n,n.next,r)&&Ka(s,r)&&Ka(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),$a(n),$a(n.next),n=i=r),n=n.next}while(n!==i);return Js(n)}function Cg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Og(a,o)){let l=zp(a,o);a=Js(a,a.next),l=Js(l,l.next),Ya(a,e,t,n,s,r,0),Ya(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Pg(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Bp(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Bg(c));for(s.sort(Ig),r=0;r<s.length;r++)t=Lg(s[r],t);return t}function Ig(i,e){return i.x-e.x}function Lg(i,e){let t=Dg(i,e);if(!t)return e;let n=zp(t,i);return Js(n,n.next),Js(t,t.next)}function Dg(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let h=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,s=t.x<t.next.x?t:t.next,h===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,f=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Fr(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),Ka(t,i)&&(d<f||d===f&&(t.x>s.x||t.x===s.x&&Ug(s,t)))&&(s=t,f=d)),t=t.next;while(t!==o);return s}function Ug(i,e){return nn(i.prev,i,e.prev)<0&&nn(e.next,i,i.next)<0}function Fg(i,e,t,n){let s=i;do s.z===0&&(s.z=Ch(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ng(s)}function Ng(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Ch(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Bg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Fr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Og(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!zg(i,e)&&(Ka(i,e)&&Ka(e,i)&&kg(i,e)&&(nn(i.prev,i,e.prev)||nn(i,e.prev,e))||Yc(i,e)&&nn(i.prev,i,i.next)>0&&nn(e.prev,e,e.next)>0)}function nn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Yc(i,e){return i.x===e.x&&i.y===e.y}function Op(i,e,t,n){let s=vl(nn(i,e,t)),r=vl(nn(i,e,n)),a=vl(nn(t,n,i)),o=vl(nn(t,n,e));return!!(s!==r&&a!==o||s===0&&gl(i,t,e)||r===0&&gl(i,n,e)||a===0&&gl(t,i,n)||o===0&&gl(t,e,n))}function gl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vl(i){return i>0?1:i<0?-1:0}function zg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Op(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ka(i,e){return nn(i.prev,i,i.next)<0?nn(i,e,i.next)>=0&&nn(i,i.prev,e)>=0:nn(i,e,i.prev)<0||nn(i,i.next,e)<0}function kg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zp(i,e){let t=new Ph(i.i,i.x,i.y),n=new Ph(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qd(i,e,t,n){let s=new Ph(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $a(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ph(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Br=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Zd(e),Yd(n,e);let a=e.length;t.forEach(Zd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Yd(n,t[l]);let o=Eg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Zd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ja=class i extends Jt{constructor(e=new Wr([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new an(s,3)),this.setAttribute("uv",new an(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:p-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,L=t.UVGenerator!==void 0?t.UVGenerator:Vg,R,E=!1,V,F,N,G;m&&(R=m.getSpacedPoints(f),E=!0,h=!1,V=m.computeFrenetFrames(f,!1),F=new k,N=new k,G=new k),h||(g=0,p=0,_=0,b=0);let A=o.extractPoints(c),w=A.shape,D=A.holes;if(!Br.isClockWise(w)){w=w.reverse();for(let fe=0,xe=D.length;fe<xe;fe++){let C=D[fe];Br.isClockWise(C)&&(D[fe]=C.reverse())}}let J=Br.triangulateShape(w,D),X=w;for(let fe=0,xe=D.length;fe<xe;fe++){let C=D[fe];w=w.concat(C)}function de(fe,xe,C){return xe||console.error("THREE.ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(xe,C)}let j=w.length,Me=J.length;function ee(fe,xe,C){let Je,pe,Fe,he=fe.x-xe.x,nt=fe.y-xe.y,Ue=C.x-fe.x,T=C.y-fe.y,y=he*he+nt*nt,Z=he*T-nt*Ue;if(Math.abs(Z)>Number.EPSILON){let ne=Math.sqrt(y),me=Math.sqrt(Ue*Ue+T*T),ae=xe.x-nt/ne,Ke=xe.y+he/ne,De=C.x-T/me,Ge=C.y+Ue/me,Mt=((De-ae)*T-(Ge-Ke)*Ue)/(he*T-nt*Ue);Je=ae+he*Mt-fe.x,pe=Ke+nt*Mt-fe.y;let ye=Je*Je+pe*pe;if(ye<=2)return new be(Je,pe);Fe=Math.sqrt(ye/2)}else{let ne=!1;he>Number.EPSILON?Ue>Number.EPSILON&&(ne=!0):he<-Number.EPSILON?Ue<-Number.EPSILON&&(ne=!0):Math.sign(nt)===Math.sign(T)&&(ne=!0),ne?(Je=-nt,pe=he,Fe=Math.sqrt(y)):(Je=he,pe=nt,Fe=Math.sqrt(y/2))}return new be(Je/Fe,pe/Fe)}let ce=[];for(let fe=0,xe=X.length,C=xe-1,Je=fe+1;fe<xe;fe++,C++,Je++)C===xe&&(C=0),Je===xe&&(Je=0),ce[fe]=ee(X[fe],X[C],X[Je]);let Re=[],He,it=ce.concat();for(let fe=0,xe=D.length;fe<xe;fe++){let C=D[fe];He=[];for(let Je=0,pe=C.length,Fe=pe-1,he=Je+1;Je<pe;Je++,Fe++,he++)Fe===pe&&(Fe=0),he===pe&&(he=0),He[Je]=ee(C[Je],C[Fe],C[he]);Re.push(He),it=it.concat(He)}for(let fe=0;fe<g;fe++){let xe=fe/g,C=p*Math.cos(xe*Math.PI/2),Je=_*Math.sin(xe*Math.PI/2)+b;for(let pe=0,Fe=X.length;pe<Fe;pe++){let he=de(X[pe],ce[pe],Je);we(he.x,he.y,-C)}for(let pe=0,Fe=D.length;pe<Fe;pe++){let he=D[pe];He=Re[pe];for(let nt=0,Ue=he.length;nt<Ue;nt++){let T=de(he[nt],He[nt],Je);we(T.x,T.y,-C)}}}let Nt=_+b;for(let fe=0;fe<j;fe++){let xe=h?de(w[fe],it[fe],Nt):w[fe];E?(N.copy(V.normals[0]).multiplyScalar(xe.x),F.copy(V.binormals[0]).multiplyScalar(xe.y),G.copy(R[0]).add(N).add(F),we(G.x,G.y,G.z)):we(xe.x,xe.y,0)}for(let fe=1;fe<=f;fe++)for(let xe=0;xe<j;xe++){let C=h?de(w[xe],it[xe],Nt):w[xe];E?(N.copy(V.normals[fe]).multiplyScalar(C.x),F.copy(V.binormals[fe]).multiplyScalar(C.y),G.copy(R[fe]).add(N).add(F),we(G.x,G.y,G.z)):we(C.x,C.y,d/f*fe)}for(let fe=g-1;fe>=0;fe--){let xe=fe/g,C=p*Math.cos(xe*Math.PI/2),Je=_*Math.sin(xe*Math.PI/2)+b;for(let pe=0,Fe=X.length;pe<Fe;pe++){let he=de(X[pe],ce[pe],Je);we(he.x,he.y,d+C)}for(let pe=0,Fe=D.length;pe<Fe;pe++){let he=D[pe];He=Re[pe];for(let nt=0,Ue=he.length;nt<Ue;nt++){let T=de(he[nt],He[nt],Je);E?we(T.x,T.y+R[f-1].y,R[f-1].x+C):we(T.x,T.y,d+C)}}}oe(),Se();function oe(){let fe=s.length/3;if(h){let xe=0,C=j*xe;for(let Je=0;Je<Me;Je++){let pe=J[Je];$e(pe[2]+C,pe[1]+C,pe[0]+C)}xe=f+g*2,C=j*xe;for(let Je=0;Je<Me;Je++){let pe=J[Je];$e(pe[0]+C,pe[1]+C,pe[2]+C)}}else{for(let xe=0;xe<Me;xe++){let C=J[xe];$e(C[2],C[1],C[0])}for(let xe=0;xe<Me;xe++){let C=J[xe];$e(C[0]+j*f,C[1]+j*f,C[2]+j*f)}}n.addGroup(fe,s.length/3-fe,0)}function Se(){let fe=s.length/3,xe=0;Oe(X,xe),xe+=X.length;for(let C=0,Je=D.length;C<Je;C++){let pe=D[C];Oe(pe,xe),xe+=pe.length}n.addGroup(fe,s.length/3-fe,1)}function Oe(fe,xe){let C=fe.length;for(;--C>=0;){let Je=C,pe=C-1;pe<0&&(pe=fe.length-1);for(let Fe=0,he=f+g*2;Fe<he;Fe++){let nt=j*Fe,Ue=j*(Fe+1),T=xe+Je+nt,y=xe+pe+nt,Z=xe+pe+Ue,ne=xe+Je+Ue;pt(T,y,Z,ne)}}}function we(fe,xe,C){l.push(fe),l.push(xe),l.push(C)}function $e(fe,xe,C){lt(fe),lt(xe),lt(C);let Je=s.length/3,pe=L.generateTopUV(n,s,Je-3,Je-2,Je-1);Dt(pe[0]),Dt(pe[1]),Dt(pe[2])}function pt(fe,xe,C,Je){lt(fe),lt(xe),lt(Je),lt(xe),lt(C),lt(Je);let pe=s.length/3,Fe=L.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);Dt(Fe[0]),Dt(Fe[1]),Dt(Fe[3]),Dt(Fe[1]),Dt(Fe[2]),Dt(Fe[3])}function lt(fe){s.push(l[fe*3+0]),s.push(l[fe*3+1]),s.push(l[fe*3+2])}function Dt(fe){r.push(fe.x),r.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Rh[s.type]().fromJSON(s)),new i(n,e.options)}},Vg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],f=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,f)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],d=e[n*3+2],h=e[s*3],p=e[s*3+1],_=e[s*3+2],b=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-d),new be(h,1-_),new be(b,1-m)]:[new be(o,1-l),new be(f,1-d),new be(p,1-_),new be(g,1-m)]}};function Gg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xi=class i extends Jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,d=e/o,h=t/l,p=[],_=[],b=[],g=[];for(let m=0;m<f;m++){let L=m*h-a;for(let R=0;R<c;R++){let E=R*d-r;_.push(E,-L,0),b.push(0,0,1),g.push(R/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let L=0;L<o;L++){let R=L+c*m,E=L+c*(m+1),V=L+1+c*(m+1),F=L+1+c*m;p.push(R,E,F),p.push(E,V,F)}this.setIndex(p),this.setAttribute("position",new an(_,3)),this.setAttribute("normal",new an(b,3)),this.setAttribute("uv",new an(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qa=class extends Rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Hl=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vl=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends Qs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sh:r=e,o=2*t-n;break;case wh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sh:a=e,l=2*n-t;break;case wh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),b=_*_,g=b*_,m=-h*g+2*h*b-h*_,L=(1+h)*g+(-1.5-2*h)*b+(-.5+h)*_+1,R=(-1-p)*g+(1.5+p)*b+.5*_,E=p*g-p*b;for(let V=0;V!==o;++V)r[V]=m*a[f+V]+L*a[c+V]+R*a[l+V]+E*a[d+V];return r}},Wl=class extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(s-t),d=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*f;return r}},Xl=class extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xl(t,this.TimeBufferType),this.values=xl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xl(e.times,Array),values:xl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case Sl:t=this.InterpolantFactoryMethodLinear;break;case _l:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Sl;case this.InterpolantFactoryMethodSmooth:return _l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Wg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_l,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let _=0;_!==n;++_){let b=t[d+_];if(b!==t[h+_]||b!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Sl;var As=class extends ai{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Pa;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends ai{};ql.prototype.ValueTypeName="color";var Zl=class extends ai{};Zl.prototype.ValueTypeName="number";var Yl=class extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ja=class extends ai{InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ai{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Pa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends ai{};Kl.prototype.ValueTypeName="vector";var Ih={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$l=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],_=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return _}return null}}},kp=new $l,Xr=class{constructor(e){this.manager=e!==void 0?e:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jl=class extends Xr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ih.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=zr("img");function l(){f(),Ih.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(d){f(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var eo=class extends Xr{constructor(e){super(e)}load(e,t,n,s){let r=new Dn,a=new Jl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var qr=class extends Ba{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ql=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},js=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Kd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Kd(){return performance.now()}var tf="\\[\\]\\.:\\/",Xg=new RegExp("["+tf+"]","g"),nf="[^"+tf+"]",qg="[^"+tf.replace("\\.","")+"]",Zg=/((?:WC+[\/:])*)/.source.replace("WC",nf),Yg=/(WCOD+)?/.source.replace("WCOD",qg),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),$g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),Jg=new RegExp("^"+Zg+Yg+Kg+$g+"$"),Qg=["material","materials","bones","map"],Lh=class{constructor(e,t,n){let s=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(e){let t=Jg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=Lh;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wy=new Float32Array(1);var $d=new en,to=class{constructor(e,t,n=0,s=1/0){this.ray=new Ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $d.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($d),this}intersectObject(e,t=!0,n=[]){return Dh(e,this,n,t),n.sort(Jd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Dh(e[s],this,n,t);return n.sort(Jd),n}};function Jd(i,e){return i.distance-e.distance}function Dh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Dh(r[a],e,t,!0)}}function sf(i,e,t,n){let s=jg(n);switch(t){case Gh:return i*e;case Xh:return i*e;case qh:return i*e*2;case Zh:return i*e/s.components*s.byteLength;case _c:return i*e/s.components*s.byteLength;case Yh:return i*e*2/s.components*s.byteLength;case yc:return i*e*2/s.components*s.byteLength;case Wh:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case Mc:return i*e*4/s.components*s.byteLength;case so:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:case Ec:return Math.max(i,16)*Math.max(e,8)/4;case bc:case wc:return Math.max(i,8)*Math.max(e,8)/2;case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lo:case Gc:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kh:case Xc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qc:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jg(i){switch(i){case Ii:case kh:return{byteLength:1,components:1};case Yr:case Hh:case zn:return{byteLength:2,components:1};case vc:case xc:return{byteLength:2,components:4};case Ps:case gc:case oi:return{byteLength:4,components:1};case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function um(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function t0(i){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let f=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,f);else{d.sort((p,_)=>p.start-_.start);let h=0;for(let p=1;p<d.length;p++){let _=d[h],b=d[p];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++h,d[h]=b)}d.length=h+1;for(let p=0,_=d.length;p<_;p++){let b=d[p];i.bufferSubData(c,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var n0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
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
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m0=`#ifdef USE_IRIDESCENCE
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
#endif`,g0=`#ifdef USE_BUMPMAP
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,T0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,A0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,ev=`struct PhysicalMaterial {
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
}`,tv=`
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
#endif`,nv=`#if defined( RE_IndirectDiffuse )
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
#endif`,iv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hv=`#if defined( USE_POINTS_UV )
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
#endif`,fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`#ifdef USE_MORPHTARGETS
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
#endif`,xv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wv=`#ifdef USE_NORMALMAP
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
#endif`,Ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kv=`float getShadowMask() {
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
}`,Hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,Xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,$v=`#ifdef USE_TRANSMISSION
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nx=`uniform sampler2D t2D;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`uniform float scale;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,vx=`#define LAMBERT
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
}`,xx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,yx=`#define MATCAP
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
}`,Mx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,Sx=`#define PHONG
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
}`,wx=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,Rx=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Lx=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:n0,alphahash_pars_fragment:i0,alphamap_fragment:s0,alphamap_pars_fragment:r0,alphatest_fragment:a0,alphatest_pars_fragment:o0,aomap_fragment:l0,aomap_pars_fragment:c0,batching_pars_vertex:u0,batching_vertex:h0,begin_vertex:f0,beginnormal_vertex:d0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:y0,color_fragment:M0,color_pars_fragment:b0,color_pars_vertex:S0,color_vertex:w0,common:E0,cube_uv_reflection_fragment:T0,defaultnormal_vertex:A0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:P0,emissivemap_pars_fragment:I0,colorspace_fragment:L0,colorspace_pars_fragment:D0,envmap_fragment:U0,envmap_common_pars_fragment:F0,envmap_pars_fragment:N0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:Y0,envmap_vertex:O0,fog_vertex:z0,fog_pars_vertex:k0,fog_fragment:H0,fog_pars_fragment:V0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:Z0,lights_toon_fragment:K0,lights_toon_pars_fragment:$0,lights_phong_fragment:J0,lights_phong_pars_fragment:Q0,lights_physical_fragment:j0,lights_physical_pars_fragment:ev,lights_fragment_begin:tv,lights_fragment_maps:nv,lights_fragment_end:iv,logdepthbuf_fragment:sv,logdepthbuf_pars_fragment:rv,logdepthbuf_pars_vertex:av,logdepthbuf_vertex:ov,map_fragment:lv,map_pars_fragment:cv,map_particle_fragment:uv,map_particle_pars_fragment:hv,metalnessmap_fragment:fv,metalnessmap_pars_fragment:dv,morphinstance_vertex:pv,morphcolor_vertex:mv,morphnormal_vertex:gv,morphtarget_pars_vertex:vv,morphtarget_vertex:xv,normal_fragment_begin:_v,normal_fragment_maps:yv,normal_pars_fragment:Mv,normal_pars_vertex:bv,normal_vertex:Sv,normalmap_pars_fragment:wv,clearcoat_normal_fragment_begin:Ev,clearcoat_normal_fragment_maps:Tv,clearcoat_pars_fragment:Av,iridescence_pars_fragment:Rv,opaque_fragment:Cv,packing:Pv,premultiplied_alpha_fragment:Iv,project_vertex:Lv,dithering_fragment:Dv,dithering_pars_fragment:Uv,roughnessmap_fragment:Fv,roughnessmap_pars_fragment:Nv,shadowmap_pars_fragment:Bv,shadowmap_pars_vertex:Ov,shadowmap_vertex:zv,shadowmask_pars_fragment:kv,skinbase_vertex:Hv,skinning_pars_vertex:Vv,skinning_vertex:Gv,skinnormal_vertex:Wv,specularmap_fragment:Xv,specularmap_pars_fragment:qv,tonemapping_fragment:Zv,tonemapping_pars_fragment:Yv,transmission_fragment:Kv,transmission_pars_fragment:$v,uv_pars_fragment:Jv,uv_pars_vertex:Qv,uv_vertex:jv,worldpos_vertex:ex,background_vert:tx,background_frag:nx,backgroundCube_vert:ix,backgroundCube_frag:sx,cube_vert:rx,cube_frag:ax,depth_vert:ox,depth_frag:lx,distanceRGBA_vert:cx,distanceRGBA_frag:ux,equirect_vert:hx,equirect_frag:fx,linedashed_vert:dx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:vx,meshlambert_frag:xx,meshmatcap_vert:_x,meshmatcap_frag:yx,meshnormal_vert:Mx,meshnormal_frag:bx,meshphong_vert:Sx,meshphong_frag:wx,meshphysical_vert:Ex,meshphysical_frag:Tx,meshtoon_vert:Ax,meshtoon_frag:Rx,points_vert:Cx,points_frag:Px,shadow_vert:Ix,shadow_frag:Lx,sprite_vert:Dx,sprite_frag:Ux},Be={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Li={basic:{uniforms:Un([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Un([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new vt(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Un([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Un([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Un([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new vt(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Un([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Un([Be.points,Be.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Un([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Un([Be.common,Be.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Un([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Un([Be.sprite,Be.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:Un([Be.common,Be.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:Un([Be.lights,Be.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Li.physical={uniforms:Un([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var Kc={r:0,b:0,g:0},ar=new ri,Fx=new en;function Nx(i,e,t,n,s,r,a){let o=new vt(0),l=r===!0?0:1,c,f,d=null,h=0,p=null;function _(R){let E=R.isScene===!0?R.background:null;return E&&E.isTexture&&(E=(R.backgroundBlurriness>0?t:e).get(E)),E}function b(R){let E=!1,V=_(R);V===null?m(o,l):V&&V.isColor&&(m(V,1),E=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(R,E){let V=_(E);V&&(V.isCubeTexture||V.mapping===no)?(f===void 0&&(f=new Zt(new Hr(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:rr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(F,N,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ar.copy(E.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),f.material.uniforms.envMap.value=V,f.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(ar)),f.material.toneMapped=Ft.getTransfer(V.colorSpace)!==Xt,(d!==V||h!==V.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,d=V,h=V.version,p=i.toneMapping),f.layers.enableAll(),R.unshift(f,f.geometry,f.material,0,0,null)):V&&V.isTexture&&(c===void 0&&(c=new Zt(new xi(2,2),new Rt({name:"BackgroundMaterial",uniforms:rr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=V,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(V.colorSpace)!==Xt,V.matrixAutoUpdate===!0&&V.updateMatrix(),c.material.uniforms.uvTransform.value.copy(V.matrix),(d!==V||h!==V.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=V,h=V.version,p=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function m(R,E){R.getRGB(Kc,jh(i)),n.buffers.color.setClear(Kc.r,Kc.g,Kc.b,E,a)}function L(){f!==void 0&&(f.geometry.dispose(),f.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(R,E=1){o.set(R),l=E,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,m(o,l)},render:b,addToRenderList:g,dispose:L}}function Bx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(w,D,ue,J,X){let de=!1,j=d(J,ue,D);r!==j&&(r=j,c(r.object)),de=p(w,J,ue,X),de&&_(w,J,ue,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(de||a)&&(a=!1,E(w,D,ue,J),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function f(w){return i.deleteVertexArray(w)}function d(w,D,ue){let J=ue.wireframe===!0,X=n[w.id];X===void 0&&(X={},n[w.id]=X);let de=X[D.id];de===void 0&&(de={},X[D.id]=de);let j=de[J];return j===void 0&&(j=h(l()),de[J]=j),j}function h(w){let D=[],ue=[],J=[];for(let X=0;X<t;X++)D[X]=0,ue[X]=0,J[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:ue,attributeDivisors:J,object:w,attributes:{},index:null}}function p(w,D,ue,J){let X=r.attributes,de=D.attributes,j=0,Me=ue.getAttributes();for(let ee in Me)if(Me[ee].location>=0){let Re=X[ee],He=de[ee];if(He===void 0&&(ee==="instanceMatrix"&&w.instanceMatrix&&(He=w.instanceMatrix),ee==="instanceColor"&&w.instanceColor&&(He=w.instanceColor)),Re===void 0||Re.attribute!==He||He&&Re.data!==He.data)return!0;j++}return r.attributesNum!==j||r.index!==J}function _(w,D,ue,J){let X={},de=D.attributes,j=0,Me=ue.getAttributes();for(let ee in Me)if(Me[ee].location>=0){let Re=de[ee];Re===void 0&&(ee==="instanceMatrix"&&w.instanceMatrix&&(Re=w.instanceMatrix),ee==="instanceColor"&&w.instanceColor&&(Re=w.instanceColor));let He={};He.attribute=Re,Re&&Re.data&&(He.data=Re.data),X[ee]=He,j++}r.attributes=X,r.attributesNum=j,r.index=J}function b(){let w=r.newAttributes;for(let D=0,ue=w.length;D<ue;D++)w[D]=0}function g(w){m(w,0)}function m(w,D){let ue=r.newAttributes,J=r.enabledAttributes,X=r.attributeDivisors;ue[w]=1,J[w]===0&&(i.enableVertexAttribArray(w),J[w]=1),X[w]!==D&&(i.vertexAttribDivisor(w,D),X[w]=D)}function L(){let w=r.newAttributes,D=r.enabledAttributes;for(let ue=0,J=D.length;ue<J;ue++)D[ue]!==w[ue]&&(i.disableVertexAttribArray(ue),D[ue]=0)}function R(w,D,ue,J,X,de,j){j===!0?i.vertexAttribIPointer(w,D,ue,X,de):i.vertexAttribPointer(w,D,ue,J,X,de)}function E(w,D,ue,J){b();let X=J.attributes,de=ue.getAttributes(),j=D.defaultAttributeValues;for(let Me in de){let ee=de[Me];if(ee.location>=0){let ce=X[Me];if(ce===void 0&&(Me==="instanceMatrix"&&w.instanceMatrix&&(ce=w.instanceMatrix),Me==="instanceColor"&&w.instanceColor&&(ce=w.instanceColor)),ce!==void 0){let Re=ce.normalized,He=ce.itemSize,it=e.get(ce);if(it===void 0)continue;let Nt=it.buffer,oe=it.type,Se=it.bytesPerElement,Oe=oe===i.INT||oe===i.UNSIGNED_INT||ce.gpuType===gc;if(ce.isInterleavedBufferAttribute){let we=ce.data,$e=we.stride,pt=ce.offset;if(we.isInstancedInterleavedBuffer){for(let lt=0;lt<ee.locationSize;lt++)m(ee.location+lt,we.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let lt=0;lt<ee.locationSize;lt++)g(ee.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let lt=0;lt<ee.locationSize;lt++)R(ee.location+lt,He/ee.locationSize,oe,Re,$e*Se,(pt+He/ee.locationSize*lt)*Se,Oe)}else{if(ce.isInstancedBufferAttribute){for(let we=0;we<ee.locationSize;we++)m(ee.location+we,ce.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let we=0;we<ee.locationSize;we++)g(ee.location+we);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let we=0;we<ee.locationSize;we++)R(ee.location+we,He/ee.locationSize,oe,Re,He*Se,He/ee.locationSize*we*Se,Oe)}}else if(j!==void 0){let Re=j[Me];if(Re!==void 0)switch(Re.length){case 2:i.vertexAttrib2fv(ee.location,Re);break;case 3:i.vertexAttrib3fv(ee.location,Re);break;case 4:i.vertexAttrib4fv(ee.location,Re);break;default:i.vertexAttrib1fv(ee.location,Re)}}}}L()}function V(){G();for(let w in n){let D=n[w];for(let ue in D){let J=D[ue];for(let X in J)f(J[X].object),delete J[X];delete D[ue]}delete n[w]}}function F(w){if(n[w.id]===void 0)return;let D=n[w.id];for(let ue in D){let J=D[ue];for(let X in J)f(J[X].object),delete J[X];delete D[ue]}delete n[w.id]}function N(w){for(let D in n){let ue=n[D];if(ue[w.id]===void 0)continue;let J=ue[w.id];for(let X in J)f(J[X].object),delete J[X];delete ue[w.id]}}function G(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:A,dispose:V,releaseStatesOfGeometry:F,releaseStatesOfProgram:N,initAttributes:b,enableAttribute:g,disableUnusedAttributes:L}}function Ox(i,e,t){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),t.update(f,n,1)}function a(c,f,d){d!==0&&(i.drawArraysInstanced(n,c,f,d),t.update(f,n,d))}function o(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let p=0;for(let _=0;_<d;_++)p+=f[_];t.update(p,n,1)}function l(c,f,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],f[_],h[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,f,0,h,0,d);let _=0;for(let b=0;b<d;b++)_+=f[b]*h[b];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==Wn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){let G=N===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Ii&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==oi&&!G)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),V=_>0,F=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:L,maxVaryings:R,maxFragmentUniforms:E,vertexTextures:V,maxSamples:F}}function kx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,o=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,p){let _=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?f(null):c();else{let L=r?0:n,R=L*4,E=m.clippingState||null;l.value=E,E=f(_,h,R,p);for(let V=0;V!==R;++V)E[V]=t[V];m.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=L}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,h,p,_){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=l.value,_!==!0||g===null){let m=p+b*4,L=h.matrixWorldInverse;o.getNormalMatrix(L),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,E=p;R!==b;++R,E+=4)a.copy(d[R]).applyMatrix4(L,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function Hx(i){let e=new WeakMap;function t(a,o){return o===dc?a.mapping=tr:o===pc&&(a.mapping=nr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===dc||o===pc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Cl(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Jr=4,Hp=[.125,.215,.35,.446,.526,.582],cr=20,rf=new qr,Vp=new vt,af=null,of=0,lf=0,cf=!1,lr=(1+Math.sqrt(5))/2,$r=1/lr,Gp=[new k(-lr,$r,0),new k(lr,$r,0),new k(-$r,0,lr),new k($r,0,lr),new k(0,lr,-$r),new k(0,lr,$r),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Qc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){af=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(af,of,lf),this._renderer.xr.enabled=cf,e.scissorTest=!1,$c(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===tr||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),af=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:zn,format:Wn,colorSpace:Ys,depthBuffer:!1},s=Wp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vx(r)),this._blurMaterial=Gx(r,e,t)}return s}_compileMaterial(e){let t=new Zt(this._lodPlanes[0],e);this._renderer.compile(t,rf)}_sceneToCubeUV(e,t,n,s){let o=new In(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Vp),f.toneMapping=Qi,f.autoClear=!1;let p=new $s({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),_=new Zt(new Hr,p),b=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,b=!0):(p.color.copy(Vp),b=!0);for(let m=0;m<6;m++){let L=m%3;L===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):L===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let R=this._cubeSize;$c(s,L*R,m>2?R:0,R,R),f.setRenderTarget(s),b&&f.render(_,o),f.render(e,o)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===tr||e.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;$c(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,rf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gp[(s-r-1)%Gp.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Zt(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*cr-1),b=r/_,g=isFinite(r)?1+Math.floor(f*b):cr;g>cr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${cr}`);let m=[],L=0;for(let N=0;N<cr;++N){let G=N/b,A=Math.exp(-G*G/2);m.push(A),N===0?L+=A:N<g&&(L+=2*A)}for(let N=0;N<m.length;N++)m[N]=m[N]/L;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:R}=this;h.dTheta.value=_,h.mipInt.value=R-n;let E=this._sizeLods[s],V=3*E*(s>R-Jr?s-R+Jr:0),F=4*(this._cubeSize-E);$c(t,V,F,3*E,2*E),l.setRenderTarget(t),l.render(d,rf)}};function Vx(i){let e=[],t=[],n=[],s=i,r=i-Jr+1+Hp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Jr?l=Hp[a-i+Jr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),f=-c,d=1+c,h=[f,f,d,f,d,d,f,f,d,d,f,d],p=6,_=6,b=3,g=2,m=1,L=new Float32Array(b*_*p),R=new Float32Array(g*_*p),E=new Float32Array(m*_*p);for(let F=0;F<p;F++){let N=F%3*2/3-1,G=F>2?0:-1,A=[N,G,0,N+2/3,G,0,N+2/3,G+1,0,N,G,0,N+2/3,G+1,0,N,G+1,0];L.set(A,b*_*F),R.set(h,g*_*F);let w=[F,F,F,F,F,F];E.set(w,m*_*F)}let V=new Jt;V.setAttribute("position",new dt(L,b)),V.setAttribute("uv",new dt(R,g)),V.setAttribute("faceIndex",new dt(E,m)),e.push(V),s>Jr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Wp(i,e,t){let n=new gn(i,e,t);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $c(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Gx(i,e,t){let n=new Float32Array(cr),s=new k(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_f(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Xp(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_f(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function qp(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function _f(){return`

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
	`}function Wx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===dc||l===pc,f=l===tr||l===nr;if(c||f){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Qc(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||f&&p&&s(p)?(t===null&&(t=new Qc(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Xx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function qx(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,_=d.attributes.position,b=0;if(p!==null){let L=p.array;b=p.version;for(let R=0,E=L.length;R<E;R+=3){let V=L[R+0],F=L[R+1],N=L[R+2];h.push(V,F,F,N,N,V)}}else if(_!==void 0){let L=_.array;b=_.version;for(let R=0,E=L.length/3-1;R<E;R+=3){let V=R+0,F=R+1,N=R+2;h.push(V,F,F,N,N,V)}}else return;let g=new(Qh(h)?Na:Fa)(h,1);g.version=b;let m=r.get(d);m&&e.remove(m),r.set(d,g)}function f(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function Zx(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,p){i.drawElements(n,p,r,h*a),t.update(p,n,1)}function c(h,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,h*a,_),t.update(p,n,_))}function f(h,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,_);let g=0;for(let m=0;m<_;m++)g+=p[m];t.update(g,n,1)}function d(h,p,_,b){if(_===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)c(h[m]/a,p[m],b[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,b,0,_);let m=0;for(let L=0;L<_;L++)m+=p[L]*b[L];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function Yx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Kx(i,e,t){let n=new WeakMap,s=new Kt;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let A=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],L=o.morphAttributes.color||[],R=0;p===!0&&(R=1),_===!0&&(R=2),b===!0&&(R=3);let E=o.attributes.position.count*R,V=1;E>e.maxTextureSize&&(V=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let F=new Float32Array(E*V*4*d),N=new Ua(F,E,V,d);N.type=oi,N.needsUpdate=!0;let G=R*4;for(let w=0;w<d;w++){let D=g[w],ue=m[w],J=L[w],X=E*V*4*w;for(let de=0;de<D.count;de++){let j=de*G;p===!0&&(s.fromBufferAttribute(D,de),F[X+j+0]=s.x,F[X+j+1]=s.y,F[X+j+2]=s.z,F[X+j+3]=0),_===!0&&(s.fromBufferAttribute(ue,de),F[X+j+4]=s.x,F[X+j+5]=s.y,F[X+j+6]=s.z,F[X+j+7]=0),b===!0&&(s.fromBufferAttribute(J,de),F[X+j+8]=s.x,F[X+j+9]=s.y,F[X+j+10]=s.z,F[X+j+11]=J.itemSize===4?s.w:1)}}h={count:d,texture:N,size:new be(E,V)},n.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function $x(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,d=e.get(l,f);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var hm=new Dn,Zp=new Va(1,1),fm=new Ua,dm=new Al,pm=new Oa,Yp=[],Kp=[],$p=new Float32Array(16),Jp=new Float32Array(9),Qp=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yp[s];if(r===void 0&&(r=new Float32Array(s),Yp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eu(i,e){let t=Kp[e];t===void 0&&(t=new Int32Array(e),Kp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function t_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Qp.set(n),i.uniformMatrix2fv(this.addr,!1,Qp),_n(t,n)}}function n_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Jp.set(n),i.uniformMatrix3fv(this.addr,!1,Jp),_n(t,n)}}function i_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;$p.set(n),i.uniformMatrix4fv(this.addr,!1,$p),_n(t,n)}}function s_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function l_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function f_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zp.compareFunction=$h,r=Zp):r=hm,t.setTexture2D(e||r,s)}function d_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dm,s)}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pm,s)}function m_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fm,s)}function g_(i){switch(i){case 5126:return Jx;case 35664:return Qx;case 35665:return jx;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return u_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function v_(i,e){i.uniform1fv(this.addr,e)}function x_(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function __(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function y_(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function M_(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function b_(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S_(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function w_(i,e){i.uniform1iv(this.addr,e)}function E_(i,e){i.uniform2iv(this.addr,e)}function T_(i,e){i.uniform3iv(this.addr,e)}function A_(i,e){i.uniform4iv(this.addr,e)}function R_(i,e){i.uniform1uiv(this.addr,e)}function C_(i,e){i.uniform2uiv(this.addr,e)}function P_(i,e){i.uniform3uiv(this.addr,e)}function I_(i,e){i.uniform4uiv(this.addr,e)}function L_(i,e,t){let n=this.cache,s=e.length,r=eu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||hm,r[a])}function D_(i,e,t){let n=this.cache,s=e.length,r=eu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||dm,r[a])}function U_(i,e,t){let n=this.cache,s=e.length,r=eu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||pm,r[a])}function F_(i,e,t){let n=this.cache,s=e.length,r=eu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fm,r[a])}function N_(i){switch(i){case 5126:return v_;case 35664:return x_;case 35665:return __;case 35666:return y_;case 35674:return M_;case 35675:return b_;case 35676:return S_;case 5124:case 35670:return w_;case 35667:case 35671:return E_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}var hf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g_(t.type)}},ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N_(t.type)}},df=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},uf=/(\w+)(\])?(\[|\.)?/g;function jp(i,e){i.seq.push(e),i.map[e.id]=e}function B_(i,e,t){let n=i.name,s=n.length;for(uf.lastIndex=0;;){let r=uf.exec(n),a=uf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jp(t,c===void 0?new hf(o,i,e):new ff(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new df(o),jp(t,d)),t=d}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);B_(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function em(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var O_=37297,z_=0;function k_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var tm=new yt;function H_(i){Ft._getMatrix(tm,Ft.workingColorSpace,i);let e=`mat3( ${tm.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(i)){case Ia:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+k_(i.getShaderSource(e),a)}else return s}function V_(i,e){let t=H_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function G_(i,e){let t;switch(e){case lc:t="Linear";break;case cc:t="Reinhard";break;case uc:t="Cineon";break;case hc:t="ACESFilmic";break;case fc:t="AgX";break;case Zr:t="Neutral";break;case _p:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jc=new k;function W_(){Ft.getLuminanceCoefficients(Jc);let i=Jc.x.toFixed(4),e=Jc.y.toFixed(4),t=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function q_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function co(i){return i!==""}function im(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function pf(i){return i.replace(Y_,$_)}var K_=new Map;function $_(i,e){let t=wt[e];if(t===void 0){let n=K_.get(e);if(n!==void 0)t=wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pf(t)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(i){return i.replace(J_,Q_)}function Q_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function am(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function j_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ep?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function ey(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case tr:case nr:e="ENVMAP_TYPE_CUBE";break;case no:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ty(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===nr&&(e="ENVMAP_MODE_REFRACTION"),e}function ny(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oh:e="ENVMAP_BLENDING_MULTIPLY";break;case vp:e="ENVMAP_BLENDING_MIX";break;case xp:e="ENVMAP_BLENDING_ADD";break}return e}function iy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function sy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=j_(t),c=ey(t),f=ty(t),d=ny(t),h=iy(t),p=X_(t),_=q_(r),b=s.createProgram(),g,m,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(co).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(co).join(`
`),m.length>0&&(m+=`
`)):(g=[am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),m=[am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?wt.tonemapping_pars_fragment:"",t.toneMapping!==Qi?G_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,V_("linearToOutputTexel",t.outputColorSpace),W_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),a=pf(a),a=im(a,t),a=sm(a,t),o=pf(o),o=im(o,t),o=sm(o,t),a=rm(a),o=rm(o),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let R=L+g+a,E=L+m+o,V=em(s,s.VERTEX_SHADER,R),F=em(s,s.FRAGMENT_SHADER,E);s.attachShader(b,V),s.attachShader(b,F),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function N(D){if(i.debug.checkShaderErrors){let ue=s.getProgramInfoLog(b).trim(),J=s.getShaderInfoLog(V).trim(),X=s.getShaderInfoLog(F).trim(),de=!0,j=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(de=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,V,F);else{let Me=nm(s,V,"vertex"),ee=nm(s,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+ue+`
`+Me+`
`+ee)}else ue!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ue):(J===""||X==="")&&(j=!1);j&&(D.diagnostics={runnable:de,programLog:ue,vertexShader:{log:J,prefix:g},fragmentShader:{log:X,prefix:m}})}s.deleteShader(V),s.deleteShader(F),G=new Qr(s,b),A=Z_(s,b)}let G;this.getUniforms=function(){return G===void 0&&N(this),G};let A;this.getAttributes=function(){return A===void 0&&N(this),A};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(b,O_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=V,this.fragmentShader=F,this}var ry=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gf(e),t.set(e,n)),n}},gf=class{constructor(e){this.id=ry++,this.code=e,this.usedTimes=0}};function ay(i,e,t,n,s,r,a){let o=new kr,l=new mf,c=new Set,f=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,w,D,ue,J){let X=ue.fog,de=J.geometry,j=A.isMeshStandardMaterial?ue.environment:null,Me=(A.isMeshStandardMaterial?t:e).get(A.envMap||j),ee=Me&&Me.mapping===no?Me.image.height:null,ce=_[A.type];A.precision!==null&&(p=s.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let Re=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,He=Re!==void 0?Re.length:0,it=0;de.morphAttributes.position!==void 0&&(it=1),de.morphAttributes.normal!==void 0&&(it=2),de.morphAttributes.color!==void 0&&(it=3);let Nt,oe,Se,Oe;if(ce){let Ht=Li[ce];Nt=Ht.vertexShader,oe=Ht.fragmentShader}else Nt=A.vertexShader,oe=A.fragmentShader,l.update(A),Se=l.getVertexShaderID(A),Oe=l.getFragmentShaderID(A);let we=i.getRenderTarget(),$e=i.state.buffers.depth.getReversed(),pt=J.isInstancedMesh===!0,lt=J.isBatchedMesh===!0,Dt=!!A.map,fe=!!A.matcap,xe=!!Me,C=!!A.aoMap,Je=!!A.lightMap,pe=!!A.bumpMap,Fe=!!A.normalMap,he=!!A.displacementMap,nt=!!A.emissiveMap,Ue=!!A.metalnessMap,T=!!A.roughnessMap,y=A.anisotropy>0,Z=A.clearcoat>0,ne=A.dispersion>0,me=A.iridescence>0,ae=A.sheen>0,Ke=A.transmission>0,De=y&&!!A.anisotropyMap,Ge=Z&&!!A.clearcoatMap,Mt=Z&&!!A.clearcoatNormalMap,ye=Z&&!!A.clearcoatRoughnessMap,qe=me&&!!A.iridescenceMap,at=me&&!!A.iridescenceThicknessMap,ht=ae&&!!A.sheenColorMap,Ze=ae&&!!A.sheenRoughnessMap,Pt=!!A.specularMap,xt=!!A.specularColorMap,Et=!!A.specularIntensityMap,U=Ke&&!!A.transmissionMap,re=Ke&&!!A.thicknessMap,O=!!A.gradientMap,le=!!A.alphaMap,Ae=A.alphaTest>0,Ce=!!A.alphaHash,mt=!!A.extensions,Yt=Qi;A.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Yt=i.toneMapping);let on={shaderID:ce,shaderType:A.type,shaderName:A.name,vertexShader:Nt,fragmentShader:oe,defines:A.defines,customVertexShaderID:Se,customFragmentShaderID:Oe,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:lt,batchingColor:lt&&J._colorsTexture!==null,instancing:pt,instancingColor:pt&&J.instanceColor!==null,instancingMorph:pt&&J.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Ys,alphaToCoverage:!!A.alphaToCoverage,map:Dt,matcap:fe,envMap:xe,envMapMode:xe&&Me.mapping,envMapCubeUVHeight:ee,aoMap:C,lightMap:Je,bumpMap:pe,normalMap:Fe,displacementMap:h&&he,emissiveMap:nt,normalMapObjectSpace:Fe&&A.normalMapType===wp,normalMapTangentSpace:Fe&&A.normalMapType===Sp,metalnessMap:Ue,roughnessMap:T,anisotropy:y,anisotropyMap:De,clearcoat:Z,clearcoatMap:Ge,clearcoatNormalMap:Mt,clearcoatRoughnessMap:ye,dispersion:ne,iridescence:me,iridescenceMap:qe,iridescenceThicknessMap:at,sheen:ae,sheenColorMap:ht,sheenRoughnessMap:Ze,specularMap:Pt,specularColorMap:xt,specularIntensityMap:Et,transmission:Ke,transmissionMap:U,thicknessMap:re,gradientMap:O,opaque:A.transparent===!1&&A.blending===Xs&&A.alphaToCoverage===!1,alphaMap:le,alphaTest:Ae,alphaHash:Ce,combine:A.combine,mapUv:Dt&&b(A.map.channel),aoMapUv:C&&b(A.aoMap.channel),lightMapUv:Je&&b(A.lightMap.channel),bumpMapUv:pe&&b(A.bumpMap.channel),normalMapUv:Fe&&b(A.normalMap.channel),displacementMapUv:he&&b(A.displacementMap.channel),emissiveMapUv:nt&&b(A.emissiveMap.channel),metalnessMapUv:Ue&&b(A.metalnessMap.channel),roughnessMapUv:T&&b(A.roughnessMap.channel),anisotropyMapUv:De&&b(A.anisotropyMap.channel),clearcoatMapUv:Ge&&b(A.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&b(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&b(A.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&b(A.iridescenceMap.channel),iridescenceThicknessMapUv:at&&b(A.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&b(A.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&b(A.sheenRoughnessMap.channel),specularMapUv:Pt&&b(A.specularMap.channel),specularColorMapUv:xt&&b(A.specularColorMap.channel),specularIntensityMapUv:Et&&b(A.specularIntensityMap.channel),transmissionMapUv:U&&b(A.transmissionMap.channel),thicknessMapUv:re&&b(A.thicknessMap.channel),alphaMapUv:le&&b(A.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(Fe||y),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!de.attributes.uv&&(Dt||le),fog:!!X,useFog:A.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:$e,skinning:J.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:He,morphTextureStride:it,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Dt&&A.map.isVideoTexture===!0&&Ft.getTransfer(A.map.colorSpace)===Xt,decodeVideoTextureEmissive:nt&&A.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(A.emissiveMap.colorSpace)===Xt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===An,flipSided:A.side===Tn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:mt&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&A.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return on.vertexUv1s=c.has(1),on.vertexUv2s=c.has(2),on.vertexUv3s=c.has(3),c.clear(),on}function m(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let D in A.defines)w.push(D),w.push(A.defines[D]);return A.isRawShaderMaterial===!1&&(L(w,A),R(w,A),w.push(i.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function L(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function R(A,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),A.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),A.push(o.mask)}function E(A){let w=_[A.type],D;if(w){let ue=Li[w];D=ts.clone(ue.uniforms)}else D=A.uniforms;return D}function V(A,w){let D;for(let ue=0,J=f.length;ue<J;ue++){let X=f[ue];if(X.cacheKey===w){D=X,++D.usedTimes;break}}return D===void 0&&(D=new sy(i,w,A,r),f.push(D)),D}function F(A){if(--A.usedTimes===0){let w=f.indexOf(A);f[w]=f[f.length-1],f.pop(),A.destroy()}}function N(A){l.remove(A)}function G(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:E,acquireProgram:V,releaseProgram:F,releaseShaderCache:N,programs:f,dispose:G}}function oy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ly(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function om(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,h,p,_,b,g){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:p,groupOrder:_,renderOrder:d.renderOrder,z:b,group:g},i[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=p,m.groupOrder=_,m.renderOrder=d.renderOrder,m.z=b,m.group=g),e++,m}function o(d,h,p,_,b,g){let m=a(d,h,p,_,b,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(d,h,p,_,b,g){let m=a(d,h,p,_,b,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(d,h){t.length>1&&t.sort(d||ly),n.length>1&&n.sort(h||om),s.length>1&&s.sort(h||om)}function f(){for(let d=e,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function cy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new lm,i.set(n,[a])):s>=r.length?(a=new lm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function uy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new vt};break;case"SpotLight":t={position:new k,direction:new k,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function hy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fy=0;function dy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function py(i){let e=new uy,t=hy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new en,a=new en;function o(c){let f=0,d=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,_=0,b=0,g=0,m=0,L=0,R=0,E=0,V=0,F=0,N=0;c.sort(dy);for(let A=0,w=c.length;A<w;A++){let D=c[A],ue=D.color,J=D.intensity,X=D.distance,de=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=ue.r*J,d+=ue.g*J,h+=ue.b*J;else if(D.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(D.sh.coefficients[j],J);N++}else if(D.isDirectionalLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Me=D.shadow,ee=t.get(D);ee.shadowIntensity=Me.intensity,ee.shadowBias=Me.bias,ee.shadowNormalBias=Me.normalBias,ee.shadowRadius=Me.radius,ee.shadowMapSize=Me.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=de,n.directionalShadowMatrix[p]=D.shadow.matrix,L++}n.directional[p]=j,p++}else if(D.isSpotLight){let j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(ue).multiplyScalar(J),j.distance=X,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[b]=j;let Me=D.shadow;if(D.map&&(n.spotLightMap[V]=D.map,V++,Me.updateMatrices(D),D.castShadow&&F++),n.spotLightMatrix[b]=Me.matrix,D.castShadow){let ee=t.get(D);ee.shadowIntensity=Me.intensity,ee.shadowBias=Me.bias,ee.shadowNormalBias=Me.normalBias,ee.shadowRadius=Me.radius,ee.shadowMapSize=Me.mapSize,n.spotShadow[b]=ee,n.spotShadowMap[b]=de,E++}b++}else if(D.isRectAreaLight){let j=e.get(D);j.color.copy(ue).multiplyScalar(J),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=j,g++}else if(D.isPointLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let Me=D.shadow,ee=t.get(D);ee.shadowIntensity=Me.intensity,ee.shadowBias=Me.bias,ee.shadowNormalBias=Me.normalBias,ee.shadowRadius=Me.radius,ee.shadowMapSize=Me.mapSize,ee.shadowCameraNear=Me.camera.near,ee.shadowCameraFar=Me.camera.far,n.pointShadow[_]=ee,n.pointShadowMap[_]=de,n.pointShadowMatrix[_]=D.shadow.matrix,R++}n.point[_]=j,_++}else if(D.isHemisphereLight){let j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(J),j.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[m]=j,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let G=n.hash;(G.directionalLength!==p||G.pointLength!==_||G.spotLength!==b||G.rectAreaLength!==g||G.hemiLength!==m||G.numDirectionalShadows!==L||G.numPointShadows!==R||G.numSpotShadows!==E||G.numSpotMaps!==V||G.numLightProbes!==N)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=g,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=L,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=E+V-F,n.spotLightMap.length=V,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=N,G.directionalLength=p,G.pointLength=_,G.spotLength=b,G.rectAreaLength=g,G.hemiLength=m,G.numDirectionalShadows=L,G.numPointShadows=R,G.numSpotShadows=E,G.numSpotMaps=V,G.numLightProbes=N,n.version=fy++)}function l(c,f){let d=0,h=0,p=0,_=0,b=0,g=f.matrixWorldInverse;for(let m=0,L=c.length;m<L;m++){let R=c[m];if(R.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(R.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(R.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(R.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(R.width*.5,0,0),E.halfHeight.set(0,R.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(R.isPointLight){let E=n.point[h];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(g),h++}else if(R.isHemisphereLight){let E=n.hemi[b];E.direction.setFromMatrixPosition(R.matrixWorld),E.direction.transformDirection(g),b++}}}return{setup:o,setupView:l,state:n}}function cm(i){let e=new py(i),t=[],n=[];function s(f){c.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function my(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new cm(i),e.set(s,[o])):r>=a.length?(o=new cm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`;function xy(i,e,t){let n=new ka,s=new be,r=new be,a=new Kt,o=new Hl({depthPacking:bp}),l=new Vl,c={},f=t.maxTextureSize,d={[vi]:Tn,[Tn]:vi,[An]:An},h=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:gy,fragmentShader:vy}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let _=new Jt;_.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Zt(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fh;let m=this.type;this.render=function(F,N,G){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||F.length===0)return;let A=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),ue=i.state;ue.setBlending(_i),ue.buffers.color.setClear(1,1,1,1),ue.buffers.depth.setTest(!0),ue.setScissorTest(!1);let J=m!==Pi&&this.type===Pi,X=m===Pi&&this.type!==Pi;for(let de=0,j=F.length;de<j;de++){let Me=F[de],ee=Me.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",Me,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);let ce=ee.getFrameExtents();if(s.multiply(ce),r.copy(ee.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ce.x),s.x=r.x*ce.x,ee.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ce.y),s.y=r.y*ce.y,ee.mapSize.y=r.y)),ee.map===null||J===!0||X===!0){let He=this.type!==Pi?{minFilter:Ln,magFilter:Ln}:{};ee.map!==null&&ee.map.dispose(),ee.map=new gn(s.x,s.y,He),ee.map.texture.name=Me.name+".shadowMap",ee.camera.updateProjectionMatrix()}i.setRenderTarget(ee.map),i.clear();let Re=ee.getViewportCount();for(let He=0;He<Re;He++){let it=ee.getViewport(He);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),ue.viewport(a),ee.updateMatrices(Me,He),n=ee.getFrustum(),E(N,G,ee.camera,Me,this.type)}ee.isPointLightShadow!==!0&&this.type===Pi&&L(ee,G),ee.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,w,D)};function L(F,N){let G=e.update(b);h.defines.VSM_SAMPLES!==F.blurSamples&&(h.defines.VSM_SAMPLES=F.blurSamples,p.defines.VSM_SAMPLES=F.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new gn(s.x,s.y)),h.uniforms.shadow_pass.value=F.map.texture,h.uniforms.resolution.value=F.mapSize,h.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(N,null,G,h,b,null),p.uniforms.shadow_pass.value=F.mapPass.texture,p.uniforms.resolution.value=F.mapSize,p.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(N,null,G,p,b,null)}function R(F,N,G,A){let w=null,D=G.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(D!==void 0)w=D;else if(w=G.isPointLight===!0?l:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let ue=w.uuid,J=N.uuid,X=c[ue];X===void 0&&(X={},c[ue]=X);let de=X[J];de===void 0&&(de=w.clone(),X[J]=de,N.addEventListener("dispose",V)),w=de}if(w.visible=N.visible,w.wireframe=N.wireframe,A===Pi?w.side=N.shadowSide!==null?N.shadowSide:N.side:w.side=N.shadowSide!==null?N.shadowSide:d[N.side],w.alphaMap=N.alphaMap,w.alphaTest=N.alphaTest,w.map=N.map,w.clipShadows=N.clipShadows,w.clippingPlanes=N.clippingPlanes,w.clipIntersection=N.clipIntersection,w.displacementMap=N.displacementMap,w.displacementScale=N.displacementScale,w.displacementBias=N.displacementBias,w.wireframeLinewidth=N.wireframeLinewidth,w.linewidth=N.linewidth,G.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let ue=i.properties.get(w);ue.light=G}return w}function E(F,N,G,A,w){if(F.visible===!1)return;if(F.layers.test(N.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===Pi)&&(!F.frustumCulled||n.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,F.matrixWorld);let J=e.update(F),X=F.material;if(Array.isArray(X)){let de=J.groups;for(let j=0,Me=de.length;j<Me;j++){let ee=de[j],ce=X[ee.materialIndex];if(ce&&ce.visible){let Re=R(F,ce,A,w);F.onBeforeShadow(i,F,N,G,J,Re,ee),i.renderBufferDirect(G,null,J,Re,F,ee),F.onAfterShadow(i,F,N,G,J,Re,ee)}}}else if(X.visible){let de=R(F,X,A,w);F.onBeforeShadow(i,F,N,G,J,de,null),i.renderBufferDirect(G,null,J,de,F,null),F.onAfterShadow(i,F,N,G,J,de,null)}}let ue=F.children;for(let J=0,X=ue.length;J<X;J++)E(ue[J],N,G,A,w)}function V(F){F.target.removeEventListener("dispose",V);for(let G in c){let A=c[G],w=F.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}var _y={[tc]:nc,[ic]:ac,[sc]:oc,[qs]:rc,[nc]:tc,[ac]:ic,[oc]:sc,[rc]:qs};function yy(i,e){function t(){let U=!1,re=new Kt,O=null,le=new Kt(0,0,0,0);return{setMask:function(Ae){O!==Ae&&!U&&(i.colorMask(Ae,Ae,Ae,Ae),O=Ae)},setLocked:function(Ae){U=Ae},setClear:function(Ae,Ce,mt,Yt,on){on===!0&&(Ae*=Yt,Ce*=Yt,mt*=Yt),re.set(Ae,Ce,mt,Yt),le.equals(re)===!1&&(i.clearColor(Ae,Ce,mt,Yt),le.copy(re))},reset:function(){U=!1,O=null,le.set(-1,0,0,0)}}}function n(){let U=!1,re=!1,O=null,le=null,Ae=null;return{setReversed:function(Ce){if(re!==Ce){let mt=e.get("EXT_clip_control");re?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT);let Yt=Ae;Ae=null,this.setClear(Yt)}re=Ce},getReversed:function(){return re},setTest:function(Ce){Ce?we(i.DEPTH_TEST):$e(i.DEPTH_TEST)},setMask:function(Ce){O!==Ce&&!U&&(i.depthMask(Ce),O=Ce)},setFunc:function(Ce){if(re&&(Ce=_y[Ce]),le!==Ce){switch(Ce){case tc:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case ac:i.depthFunc(i.GREATER);break;case oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Ce}},setLocked:function(Ce){U=Ce},setClear:function(Ce){Ae!==Ce&&(re&&(Ce=1-Ce),i.clearDepth(Ce),Ae=Ce)},reset:function(){U=!1,O=null,le=null,Ae=null,re=!1}}}function s(){let U=!1,re=null,O=null,le=null,Ae=null,Ce=null,mt=null,Yt=null,on=null;return{setTest:function(Ht){U||(Ht?we(i.STENCIL_TEST):$e(i.STENCIL_TEST))},setMask:function(Ht){re!==Ht&&!U&&(i.stencilMask(Ht),re=Ht)},setFunc:function(Ht,tn,Vt){(O!==Ht||le!==tn||Ae!==Vt)&&(i.stencilFunc(Ht,tn,Vt),O=Ht,le=tn,Ae=Vt)},setOp:function(Ht,tn,Vt){(Ce!==Ht||mt!==tn||Yt!==Vt)&&(i.stencilOp(Ht,tn,Vt),Ce=Ht,mt=tn,Yt=Vt)},setLocked:function(Ht){U=Ht},setClear:function(Ht){on!==Ht&&(i.clearStencil(Ht),on=Ht)},reset:function(){U=!1,re=null,O=null,le=null,Ae=null,Ce=null,mt=null,Yt=null,on=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,f={},d={},h=new WeakMap,p=[],_=null,b=!1,g=null,m=null,L=null,R=null,E=null,V=null,F=null,N=new vt(0,0,0),G=0,A=!1,w=null,D=null,ue=null,J=null,X=null,de=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,Me=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(Me=parseFloat(/^WebGL (\d)/.exec(ee)[1]),j=Me>=1):ee.indexOf("OpenGL ES")!==-1&&(Me=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),j=Me>=2);let ce=null,Re={},He=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),Nt=new Kt().fromArray(He),oe=new Kt().fromArray(it);function Se(U,re,O,le){let Ae=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(U,Ce),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<O;mt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(re+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Ce}let Oe={};Oe[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(qs),pe(!1),Fe(Uh),we(i.CULL_FACE),C(_i);function we(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function $e(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function pt(U,re){return d[U]!==re?(i.bindFramebuffer(U,re),d[U]=re,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function lt(U,re){let O=p,le=!1;if(U){O=h.get(re),O===void 0&&(O=[],h.set(re,O));let Ae=U.textures;if(O.length!==Ae.length||O[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,mt=Ae.length;Ce<mt;Ce++)O[Ce]=i.COLOR_ATTACHMENT0+Ce;O.length=Ae.length,le=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,le=!0);le&&i.drawBuffers(O)}function Dt(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let fe={[Ss]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};fe[ip]=i.MIN,fe[sp]=i.MAX;let xe={[rp]:i.ZERO,[ec]:i.ONE,[ap]:i.SRC_COLOR,[yl]:i.SRC_ALPHA,[fp]:i.SRC_ALPHA_SATURATE,[up]:i.DST_COLOR,[lp]:i.DST_ALPHA,[op]:i.ONE_MINUS_SRC_COLOR,[Or]:i.ONE_MINUS_SRC_ALPHA,[hp]:i.ONE_MINUS_DST_COLOR,[cp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[mp]:i.CONSTANT_ALPHA,[gp]:i.ONE_MINUS_CONSTANT_ALPHA};function C(U,re,O,le,Ae,Ce,mt,Yt,on,Ht){if(U===_i){b===!0&&($e(i.BLEND),b=!1);return}if(b===!1&&(we(i.BLEND),b=!0),U!==jl){if(U!==g||Ht!==A){if((m!==Ss||E!==Ss)&&(i.blendEquation(i.FUNC_ADD),m=Ss,E=Ss),Ht)switch(U){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.ONE,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}L=null,R=null,V=null,F=null,N.set(0,0,0),G=0,g=U,A=Ht}return}Ae=Ae||re,Ce=Ce||O,mt=mt||le,(re!==m||Ae!==E)&&(i.blendEquationSeparate(fe[re],fe[Ae]),m=re,E=Ae),(O!==L||le!==R||Ce!==V||mt!==F)&&(i.blendFuncSeparate(xe[O],xe[le],xe[Ce],xe[mt]),L=O,R=le,V=Ce,F=mt),(Yt.equals(N)===!1||on!==G)&&(i.blendColor(Yt.r,Yt.g,Yt.b,on),N.copy(Yt),G=on),g=U,A=!1}function Je(U,re){U.side===An?$e(i.CULL_FACE):we(i.CULL_FACE);let O=U.side===Tn;re&&(O=!O),pe(O),U.blending===Xs&&U.transparent===!1?C(_i):C(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let le=U.stencilWrite;o.setTest(le),le&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),nt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):$e(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(U){w!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),w=U)}function Fe(U){U!==Qd?(we(i.CULL_FACE),U!==D&&(U===Uh?i.cullFace(i.BACK):U===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$e(i.CULL_FACE),D=U}function he(U){U!==ue&&(j&&i.lineWidth(U),ue=U)}function nt(U,re,O){U?(we(i.POLYGON_OFFSET_FILL),(J!==re||X!==O)&&(i.polygonOffset(re,O),J=re,X=O)):$e(i.POLYGON_OFFSET_FILL)}function Ue(U){U?we(i.SCISSOR_TEST):$e(i.SCISSOR_TEST)}function T(U){U===void 0&&(U=i.TEXTURE0+de-1),ce!==U&&(i.activeTexture(U),ce=U)}function y(U,re,O){O===void 0&&(ce===null?O=i.TEXTURE0+de-1:O=ce);let le=Re[O];le===void 0&&(le={type:void 0,texture:void 0},Re[O]=le),(le.type!==U||le.texture!==re)&&(ce!==O&&(i.activeTexture(O),ce=O),i.bindTexture(U,re||Oe[U]),le.type=U,le.texture=re)}function Z(){let U=Re[ce];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ke(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(U){Nt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Nt.copy(U))}function Ze(U){oe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),oe.copy(U))}function Pt(U,re){let O=c.get(re);O===void 0&&(O=new WeakMap,c.set(re,O));let le=O.get(U);le===void 0&&(le=i.getUniformBlockIndex(re,U.name),O.set(U,le))}function xt(U,re){let le=c.get(re).get(U);l.get(re)!==le&&(i.uniformBlockBinding(re,le,U.__bindingPointIndex),l.set(re,le))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ce=null,Re={},d={},h=new WeakMap,p=[],_=null,b=!1,g=null,m=null,L=null,R=null,E=null,V=null,F=null,N=new vt(0,0,0),G=0,A=!1,w=null,D=null,ue=null,J=null,X=null,Nt.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:$e,bindFramebuffer:pt,drawBuffers:lt,useProgram:Dt,setBlending:C,setMaterial:Je,setFlipSided:pe,setCullFace:Fe,setLineWidth:he,setPolygonOffset:nt,setScissorTest:Ue,activeTexture:T,bindTexture:y,unbindTexture:Z,compressedTexImage2D:ne,compressedTexImage3D:me,texImage2D:qe,texImage3D:at,updateUBOMapping:Pt,uniformBlockBinding:xt,texStorage2D:Mt,texStorage3D:ye,texSubImage2D:ae,texSubImage3D:Ke,compressedTexSubImage2D:De,compressedTexSubImage3D:Ge,scissor:ht,viewport:Ze,reset:Et}}function My(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,f=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,y){return p?new OffscreenCanvas(T,y):zr("canvas")}function b(T,y,Z){let ne=1,me=Ue(T);if((me.width>Z||me.height>Z)&&(ne=Z/Math.max(me.width,me.height)),ne<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ae=Math.floor(ne*me.width),Ke=Math.floor(ne*me.height);d===void 0&&(d=_(ae,Ke));let De=y?_(ae,Ke):d;return De.width=ae,De.height=Ke,De.getContext("2d").drawImage(T,0,0,ae,Ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ae+"x"+Ke+")."),De}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),T;return T}function g(T){return T.generateMipmaps}function m(T){i.generateMipmap(T)}function L(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(T,y,Z,ne,me=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ae=y;if(y===i.RED&&(Z===i.FLOAT&&(ae=i.R32F),Z===i.HALF_FLOAT&&(ae=i.R16F),Z===i.UNSIGNED_BYTE&&(ae=i.R8)),y===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ae=i.R8UI),Z===i.UNSIGNED_SHORT&&(ae=i.R16UI),Z===i.UNSIGNED_INT&&(ae=i.R32UI),Z===i.BYTE&&(ae=i.R8I),Z===i.SHORT&&(ae=i.R16I),Z===i.INT&&(ae=i.R32I)),y===i.RG&&(Z===i.FLOAT&&(ae=i.RG32F),Z===i.HALF_FLOAT&&(ae=i.RG16F),Z===i.UNSIGNED_BYTE&&(ae=i.RG8)),y===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ae=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ae=i.RG16UI),Z===i.UNSIGNED_INT&&(ae=i.RG32UI),Z===i.BYTE&&(ae=i.RG8I),Z===i.SHORT&&(ae=i.RG16I),Z===i.INT&&(ae=i.RG32I)),y===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),Z===i.UNSIGNED_INT&&(ae=i.RGB32UI),Z===i.BYTE&&(ae=i.RGB8I),Z===i.SHORT&&(ae=i.RGB16I),Z===i.INT&&(ae=i.RGB32I)),y===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ae=i.RGBA32UI),Z===i.BYTE&&(ae=i.RGBA8I),Z===i.SHORT&&(ae=i.RGBA16I),Z===i.INT&&(ae=i.RGBA32I)),y===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),y===i.RGBA){let Ke=me?Ia:Ft.getTransfer(ne);Z===i.FLOAT&&(ae=i.RGBA32F),Z===i.HALF_FLOAT&&(ae=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ae=Ke===Xt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function E(T,y){let Z;return T?y===null||y===Ps||y===ir?Z=i.DEPTH24_STENCIL8:y===oi?Z=i.DEPTH32F_STENCIL8:y===Yr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ps||y===ir?Z=i.DEPTH_COMPONENT24:y===oi?Z=i.DEPTH_COMPONENT32F:y===Yr&&(Z=i.DEPTH_COMPONENT16),Z}function V(T,y){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ln&&T.minFilter!==Qn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function F(T){let y=T.target;y.removeEventListener("dispose",F),G(y),y.isVideoTexture&&f.delete(y)}function N(T){let y=T.target;y.removeEventListener("dispose",N),w(y)}function G(T){let y=n.get(T);if(y.__webglInit===void 0)return;let Z=T.source,ne=h.get(Z);if(ne){let me=ne[y.__cacheKey];me.usedTimes--,me.usedTimes===0&&A(T),Object.keys(ne).length===0&&h.delete(Z)}n.remove(T)}function A(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let Z=T.source,ne=h.get(Z);delete ne[y.__cacheKey],a.memory.textures--}function w(T){let y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(y.__webglFramebuffer[ne]))for(let me=0;me<y.__webglFramebuffer[ne].length;me++)i.deleteFramebuffer(y.__webglFramebuffer[ne][me]);else i.deleteFramebuffer(y.__webglFramebuffer[ne]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ne])}else{if(Array.isArray(y.__webglFramebuffer))for(let ne=0;ne<y.__webglFramebuffer.length;ne++)i.deleteFramebuffer(y.__webglFramebuffer[ne]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ne=0;ne<y.__webglColorRenderbuffer.length;ne++)y.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ne]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Z=T.textures;for(let ne=0,me=Z.length;ne<me;ne++){let ae=n.get(Z[ne]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove(Z[ne])}n.remove(T)}let D=0;function ue(){D=0}function J(){let T=D;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),D+=1,T}function X(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function de(T,y){let Z=n.get(T);if(T.isVideoTexture&&he(T),T.isRenderTargetTexture===!1&&T.version>0&&Z.__version!==T.version){let ne=T.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(Z,T,y);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+y)}function j(T,y){let Z=n.get(T);if(T.version>0&&Z.__version!==T.version){oe(Z,T,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+y)}function Me(T,y){let Z=n.get(T);if(T.version>0&&Z.__version!==T.version){oe(Z,T,y);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+y)}function ee(T,y){let Z=n.get(T);if(T.version>0&&Z.__version!==T.version){Se(Z,T,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+y)}let ce={[Ml]:i.REPEAT,[bs]:i.CLAMP_TO_EDGE,[bl]:i.MIRRORED_REPEAT},Re={[Ln]:i.NEAREST,[yp]:i.NEAREST_MIPMAP_NEAREST,[io]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[mc]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},He={[Ep]:i.NEVER,[Ip]:i.ALWAYS,[Tp]:i.LESS,[$h]:i.LEQUAL,[Ap]:i.EQUAL,[Pp]:i.GEQUAL,[Rp]:i.GREATER,[Cp]:i.NOTEQUAL};function it(T,y){if(y.type===oi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Qn||y.magFilter===mc||y.magFilter===io||y.magFilter===Cs||y.minFilter===Qn||y.minFilter===mc||y.minFilter===io||y.minFilter===Cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ce[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ce[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ce[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Re[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Re[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,He[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ln||y.minFilter!==io&&y.minFilter!==Cs||y.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Nt(T,y){let Z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",F));let ne=y.source,me=h.get(ne);me===void 0&&(me={},h.set(ne,me));let ae=X(y);if(ae!==T.__cacheKey){me[ae]===void 0&&(me[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),me[ae].usedTimes++;let Ke=me[T.__cacheKey];Ke!==void 0&&(me[T.__cacheKey].usedTimes--,Ke.usedTimes===0&&A(y)),T.__cacheKey=ae,T.__webglTexture=me[ae].texture}return Z}function oe(T,y,Z){let ne=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ne=i.TEXTURE_3D);let me=Nt(T,y),ae=y.source;t.bindTexture(ne,T.__webglTexture,i.TEXTURE0+Z);let Ke=n.get(ae);if(ae.version!==Ke.__version||me===!0){t.activeTexture(i.TEXTURE0+Z);let De=Ft.getPrimaries(Ft.workingColorSpace),Ge=y.colorSpace===ji?null:Ft.getPrimaries(y.colorSpace),Mt=y.colorSpace===ji||De===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let ye=b(y.image,!1,s.maxTextureSize);ye=nt(y,ye);let qe=r.convert(y.format,y.colorSpace),at=r.convert(y.type),ht=R(y.internalFormat,qe,at,y.colorSpace,y.isVideoTexture);it(ne,y);let Ze,Pt=y.mipmaps,xt=y.isVideoTexture!==!0,Et=Ke.__version===void 0||me===!0,U=ae.dataReady,re=V(y,ye);if(y.isDepthTexture)ht=E(y.format===Zs,y.type),Et&&(xt?t.texStorage2D(i.TEXTURE_2D,1,ht,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,ht,ye.width,ye.height,0,qe,at,null));else if(y.isDataTexture)if(Pt.length>0){xt&&Et&&t.texStorage2D(i.TEXTURE_2D,re,ht,Pt[0].width,Pt[0].height);for(let O=0,le=Pt.length;O<le;O++)Ze=Pt[O],xt?U&&t.texSubImage2D(i.TEXTURE_2D,O,0,0,Ze.width,Ze.height,qe,at,Ze.data):t.texImage2D(i.TEXTURE_2D,O,ht,Ze.width,Ze.height,0,qe,at,Ze.data);y.generateMipmaps=!1}else xt?(Et&&t.texStorage2D(i.TEXTURE_2D,re,ht,ye.width,ye.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye.width,ye.height,qe,at,ye.data)):t.texImage2D(i.TEXTURE_2D,0,ht,ye.width,ye.height,0,qe,at,ye.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){xt&&Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,ht,Pt[0].width,Pt[0].height,ye.depth);for(let O=0,le=Pt.length;O<le;O++)if(Ze=Pt[O],y.format!==Wn)if(qe!==null)if(xt){if(U)if(y.layerUpdates.size>0){let Ae=sf(Ze.width,Ze.height,y.format,y.type);for(let Ce of y.layerUpdates){let mt=Ze.data.subarray(Ce*Ae/Ze.data.BYTES_PER_ELEMENT,(Ce+1)*Ae/Ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,Ce,Ze.width,Ze.height,1,qe,mt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,Ze.width,Ze.height,ye.depth,qe,Ze.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,O,ht,Ze.width,Ze.height,ye.depth,0,Ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,Ze.width,Ze.height,ye.depth,qe,at,Ze.data):t.texImage3D(i.TEXTURE_2D_ARRAY,O,ht,Ze.width,Ze.height,ye.depth,0,qe,at,Ze.data)}else{xt&&Et&&t.texStorage2D(i.TEXTURE_2D,re,ht,Pt[0].width,Pt[0].height);for(let O=0,le=Pt.length;O<le;O++)Ze=Pt[O],y.format!==Wn?qe!==null?xt?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,O,0,0,Ze.width,Ze.height,qe,Ze.data):t.compressedTexImage2D(i.TEXTURE_2D,O,ht,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?U&&t.texSubImage2D(i.TEXTURE_2D,O,0,0,Ze.width,Ze.height,qe,at,Ze.data):t.texImage2D(i.TEXTURE_2D,O,ht,Ze.width,Ze.height,0,qe,at,Ze.data)}else if(y.isDataArrayTexture)if(xt){if(Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,ht,ye.width,ye.height,ye.depth),U)if(y.layerUpdates.size>0){let O=sf(ye.width,ye.height,y.format,y.type);for(let le of y.layerUpdates){let Ae=ye.data.subarray(le*O/ye.data.BYTES_PER_ELEMENT,(le+1)*O/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,ye.width,ye.height,1,qe,at,Ae)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,qe,at,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,ye.width,ye.height,ye.depth,0,qe,at,ye.data);else if(y.isData3DTexture)xt?(Et&&t.texStorage3D(i.TEXTURE_3D,re,ht,ye.width,ye.height,ye.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,qe,at,ye.data)):t.texImage3D(i.TEXTURE_3D,0,ht,ye.width,ye.height,ye.depth,0,qe,at,ye.data);else if(y.isFramebufferTexture){if(Et)if(xt)t.texStorage2D(i.TEXTURE_2D,re,ht,ye.width,ye.height);else{let O=ye.width,le=ye.height;for(let Ae=0;Ae<re;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,ht,O,le,0,qe,at,null),O>>=1,le>>=1}}else if(Pt.length>0){if(xt&&Et){let O=Ue(Pt[0]);t.texStorage2D(i.TEXTURE_2D,re,ht,O.width,O.height)}for(let O=0,le=Pt.length;O<le;O++)Ze=Pt[O],xt?U&&t.texSubImage2D(i.TEXTURE_2D,O,0,0,qe,at,Ze):t.texImage2D(i.TEXTURE_2D,O,ht,qe,at,Ze);y.generateMipmaps=!1}else if(xt){if(Et){let O=Ue(ye);t.texStorage2D(i.TEXTURE_2D,re,ht,O.width,O.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,qe,at,ye)}else t.texImage2D(i.TEXTURE_2D,0,ht,qe,at,ye);g(y)&&m(ne),Ke.__version=ae.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Se(T,y,Z){if(y.image.length!==6)return;let ne=Nt(T,y),me=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Z);let ae=n.get(me);if(me.version!==ae.__version||ne===!0){t.activeTexture(i.TEXTURE0+Z);let Ke=Ft.getPrimaries(Ft.workingColorSpace),De=y.colorSpace===ji?null:Ft.getPrimaries(y.colorSpace),Ge=y.colorSpace===ji||Ke===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let Mt=y.isCompressedTexture||y.image[0].isCompressedTexture,ye=y.image[0]&&y.image[0].isDataTexture,qe=[];for(let le=0;le<6;le++)!Mt&&!ye?qe[le]=b(y.image[le],!0,s.maxCubemapSize):qe[le]=ye?y.image[le].image:y.image[le],qe[le]=nt(y,qe[le]);let at=qe[0],ht=r.convert(y.format,y.colorSpace),Ze=r.convert(y.type),Pt=R(y.internalFormat,ht,Ze,y.colorSpace),xt=y.isVideoTexture!==!0,Et=ae.__version===void 0||ne===!0,U=me.dataReady,re=V(y,at);it(i.TEXTURE_CUBE_MAP,y);let O;if(Mt){xt&&Et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,re,Pt,at.width,at.height);for(let le=0;le<6;le++){O=qe[le].mipmaps;for(let Ae=0;Ae<O.length;Ae++){let Ce=O[Ae];y.format!==Wn?ht!==null?xt?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,0,0,Ce.width,Ce.height,ht,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,Pt,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,0,0,Ce.width,Ce.height,ht,Ze,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,Pt,Ce.width,Ce.height,0,ht,Ze,Ce.data)}}}else{if(O=y.mipmaps,xt&&Et){O.length>0&&re++;let le=Ue(qe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,re,Pt,le.width,le.height)}for(let le=0;le<6;le++)if(ye){xt?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,qe[le].width,qe[le].height,ht,Ze,qe[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Pt,qe[le].width,qe[le].height,0,ht,Ze,qe[le].data);for(let Ae=0;Ae<O.length;Ae++){let mt=O[Ae].image[le].image;xt?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,0,0,mt.width,mt.height,ht,Ze,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,Pt,mt.width,mt.height,0,ht,Ze,mt.data)}}else{xt?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ht,Ze,qe[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Pt,ht,Ze,qe[le]);for(let Ae=0;Ae<O.length;Ae++){let Ce=O[Ae];xt?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,0,0,ht,Ze,Ce.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,Pt,ht,Ze,Ce.image[le])}}}g(y)&&m(i.TEXTURE_CUBE_MAP),ae.__version=me.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Oe(T,y,Z,ne,me,ae){let Ke=r.convert(Z.format,Z.colorSpace),De=r.convert(Z.type),Ge=R(Z.internalFormat,Ke,De,Z.colorSpace),Mt=n.get(y),ye=n.get(Z);if(ye.__renderTarget=y,!Mt.__hasExternalTextures){let qe=Math.max(1,y.width>>ae),at=Math.max(1,y.height>>ae);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,ae,Ge,qe,at,y.depth,0,Ke,De,null):t.texImage2D(me,ae,Ge,qe,at,0,Ke,De,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,me,ye.__webglTexture,0,pe(y)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,me,ye.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(T,y,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let ne=y.depthTexture,me=ne&&ne.isDepthTexture?ne.type:null,ae=E(y.stencilBuffer,me),Ke=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=pe(y);Fe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,ae,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ae,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ae,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ke,i.RENDERBUFFER,T)}else{let ne=y.textures;for(let me=0;me<ne.length;me++){let ae=ne[me],Ke=r.convert(ae.format,ae.colorSpace),De=r.convert(ae.type),Ge=R(ae.internalFormat,Ke,De,ae.colorSpace),Mt=pe(y);Z&&Fe(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,Ge,y.width,y.height):Fe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,Ge,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ge,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(y.depthTexture);ne.__renderTarget=y,(!ne.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),de(y.depthTexture,0);let me=ne.__webglTexture,ae=pe(y);if(y.depthTexture.format===Ws)Fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(y.depthTexture.format===Zs)Fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function pt(T){let y=n.get(T),Z=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let ne=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ne){let me=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ne.removeEventListener("dispose",me)};ne.addEventListener("dispose",me),y.__depthDisposeCallback=me}y.__boundDepthTexture=ne}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");$e(y.__webglFramebuffer,T)}else if(Z){y.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ne]),y.__webglDepthbuffer[ne]===void 0)y.__webglDepthbuffer[ne]=i.createRenderbuffer(),we(y.__webglDepthbuffer[ne],T,!1);else{let me=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),we(y.__webglDepthbuffer,T,!1);else{let ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(T,y,Z){let ne=n.get(T);y!==void 0&&Oe(ne.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&pt(T)}function Dt(T){let y=T.texture,Z=n.get(T),ne=n.get(y);T.addEventListener("dispose",N);let me=T.textures,ae=T.isWebGLCubeRenderTarget===!0,Ke=me.length>1;if(Ke||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=y.version,a.memory.textures++),ae){Z.__webglFramebuffer=[];for(let De=0;De<6;De++)if(y.mipmaps&&y.mipmaps.length>0){Z.__webglFramebuffer[De]=[];for(let Ge=0;Ge<y.mipmaps.length;Ge++)Z.__webglFramebuffer[De][Ge]=i.createFramebuffer()}else Z.__webglFramebuffer[De]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){Z.__webglFramebuffer=[];for(let De=0;De<y.mipmaps.length;De++)Z.__webglFramebuffer[De]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ke)for(let De=0,Ge=me.length;De<Ge;De++){let Mt=n.get(me[De]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Fe(T)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let De=0;De<me.length;De++){let Ge=me[De];Z.__webglColorRenderbuffer[De]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[De]);let Mt=r.convert(Ge.format,Ge.colorSpace),ye=r.convert(Ge.type),qe=R(Ge.internalFormat,Mt,ye,Ge.colorSpace,T.isXRRenderTarget===!0),at=pe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,qe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Z.__webglColorRenderbuffer[De])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),we(Z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),it(i.TEXTURE_CUBE_MAP,y);for(let De=0;De<6;De++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ge=0;Ge<y.mipmaps.length;Ge++)Oe(Z.__webglFramebuffer[De][Ge],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Ge);else Oe(Z.__webglFramebuffer[De],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);g(y)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ke){for(let De=0,Ge=me.length;De<Ge;De++){let Mt=me[De],ye=n.get(Mt);t.bindTexture(i.TEXTURE_2D,ye.__webglTexture),it(i.TEXTURE_2D,Mt),Oe(Z.__webglFramebuffer,T,Mt,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,0),g(Mt)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let De=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(De=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(De,ne.__webglTexture),it(De,y),y.mipmaps&&y.mipmaps.length>0)for(let Ge=0;Ge<y.mipmaps.length;Ge++)Oe(Z.__webglFramebuffer[Ge],T,y,i.COLOR_ATTACHMENT0,De,Ge);else Oe(Z.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,De,0);g(y)&&m(De),t.unbindTexture()}T.depthBuffer&&pt(T)}function fe(T){let y=T.textures;for(let Z=0,ne=y.length;Z<ne;Z++){let me=y[Z];if(g(me)){let ae=L(T),Ke=n.get(me).__webglTexture;t.bindTexture(ae,Ke),m(ae),t.unbindTexture()}}}let xe=[],C=[];function Je(T){if(T.samples>0){if(Fe(T)===!1){let y=T.textures,Z=T.width,ne=T.height,me=i.COLOR_BUFFER_BIT,ae=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ke=n.get(T),De=y.length>1;if(De)for(let Ge=0;Ge<y.length;Ge++)t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let Ge=0;Ge<y.length;Ge++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),De){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ke.__webglColorRenderbuffer[Ge]);let Mt=n.get(y[Ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,Z,ne,0,0,Z,ne,me,i.NEAREST),l===!0&&(xe.length=0,C.length=0,xe.push(i.COLOR_ATTACHMENT0+Ge),T.depthBuffer&&T.resolveDepthBuffer===!1&&(xe.push(ae),C.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),De)for(let Ge=0;Ge<y.length;Ge++){t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,Ke.__webglColorRenderbuffer[Ge]);let Mt=n.get(y[Ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,Mt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function pe(T){return Math.min(s.maxSamples,T.samples)}function Fe(T){let y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function he(T){let y=a.render.frame;f.get(T)!==y&&(f.set(T,y),T.update())}function nt(T,y){let Z=T.colorSpace,ne=T.format,me=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||Z!==Ys&&Z!==ji&&(Ft.getTransfer(Z)===Xt?(ne!==Wn||me!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),y}function Ue(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=ue,this.setTexture2D=de,this.setTexture2DArray=j,this.setTexture3D=Me,this.setTextureCube=ee,this.rebindTextures=lt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Fe}function by(i,e){function t(n,s=ji){let r,a=Ft.getTransfer(s);if(n===Ii)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.BYTE;if(n===Hh)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===Ps)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Gh)return i.ALPHA;if(n===Wh)return i.RGB;if(n===Wn)return i.RGBA;if(n===Xh)return i.LUMINANCE;if(n===qh)return i.LUMINANCE_ALPHA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===Zs)return i.DEPTH_STENCIL;if(n===Zh)return i.RED;if(n===_c)return i.RED_INTEGER;if(n===Yh)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===Mc)return i.RGBA_INTEGER;if(n===so||n===ro||n===ao||n===oo)if(a===Xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===Sc||n===wc||n===Ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tc||n===Ac)return a===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uc||n===Fc||n===Nc||n===Bc||n===Oc||n===zc||n===kc||n===Hc||n===Vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lo||n===Gc||n===Wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lo)return a===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===Xc||n===qc||n===Zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Sy={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&h>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ey=`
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

}`,vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Dn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:wy,fragmentShader:Ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Zt(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends Ki{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,p=null,_=null,b=new vf,g=t.getContextAttributes(),m=null,L=null,R=[],E=[],V=new be,F=null,N=new In;N.viewport=new Kt;let G=new In;G.viewport=new Kt;let A=[N,G],w=new Ql,D=null,ue=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Se=R[oe];return Se===void 0&&(Se=new uo,R[oe]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(oe){let Se=R[oe];return Se===void 0&&(Se=new uo,R[oe]=Se),Se.getGripSpace()},this.getHand=function(oe){let Se=R[oe];return Se===void 0&&(Se=new uo,R[oe]=Se),Se.getHandSpace()};function J(oe){let Se=E.indexOf(oe.inputSource);if(Se===-1)return;let Oe=R[Se];Oe!==void 0&&(Oe.update(oe.inputSource,oe.frame,c||a),Oe.dispatchEvent({type:oe.type,data:oe.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",de);for(let oe=0;oe<R.length;oe++){let Se=E[oe];Se!==null&&(E[oe]=null,R[oe].disconnect(Se))}D=null,ue=null,b.reset(),e.setRenderTarget(m),p=null,h=null,d=null,s=null,L=null,Nt.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(V.width,V.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",de),g.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(V),s.renderState.layers===void 0){let Se={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),L=new gn(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Se=null,Oe=null,we=null;g.depth&&(we=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=g.stencil?Zs:Ws,Oe=g.stencil?ir:Ps);let $e={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=new XRWebGLBinding(s,t),h=d.createProjectionLayer($e),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),L=new gn(h.textureWidth,h.textureHeight,{format:Wn,type:Ii,depthTexture:new Va(h.textureWidth,h.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function de(oe){for(let Se=0;Se<oe.removed.length;Se++){let Oe=oe.removed[Se],we=E.indexOf(Oe);we>=0&&(E[we]=null,R[we].disconnect(Oe))}for(let Se=0;Se<oe.added.length;Se++){let Oe=oe.added[Se],we=E.indexOf(Oe);if(we===-1){for(let pt=0;pt<R.length;pt++)if(pt>=E.length){E.push(Oe),we=pt;break}else if(E[pt]===null){E[pt]=Oe,we=pt;break}if(we===-1)break}let $e=R[we];$e&&$e.connect(Oe)}}let j=new k,Me=new k;function ee(oe,Se,Oe){j.setFromMatrixPosition(Se.matrixWorld),Me.setFromMatrixPosition(Oe.matrixWorld);let we=j.distanceTo(Me),$e=Se.projectionMatrix.elements,pt=Oe.projectionMatrix.elements,lt=$e[14]/($e[10]-1),Dt=$e[14]/($e[10]+1),fe=($e[9]+1)/$e[5],xe=($e[9]-1)/$e[5],C=($e[8]-1)/$e[0],Je=(pt[8]+1)/pt[0],pe=lt*C,Fe=lt*Je,he=we/(-C+Je),nt=he*-C;if(Se.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(nt),oe.translateZ(he),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),$e[10]===-1)oe.projectionMatrix.copy(Se.projectionMatrix),oe.projectionMatrixInverse.copy(Se.projectionMatrixInverse);else{let Ue=lt+he,T=Dt+he,y=pe-nt,Z=Fe+(we-nt),ne=fe*Dt/T*Ue,me=xe*Dt/T*Ue;oe.projectionMatrix.makePerspective(y,Z,ne,me,Ue,T),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function ce(oe,Se){Se===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Se.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Se=oe.near,Oe=oe.far;b.texture!==null&&(b.depthNear>0&&(Se=b.depthNear),b.depthFar>0&&(Oe=b.depthFar)),w.near=G.near=N.near=Se,w.far=G.far=N.far=Oe,(D!==w.near||ue!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,ue=w.far),N.layers.mask=oe.layers.mask|2,G.layers.mask=oe.layers.mask|4,w.layers.mask=N.layers.mask|G.layers.mask;let we=oe.parent,$e=w.cameras;ce(w,we);for(let pt=0;pt<$e.length;pt++)ce($e[pt],we);$e.length===2?ee(w,N,G):w.projectionMatrix.copy(N.projectionMatrix),Re(oe,w,we)};function Re(oe,Se,Oe){Oe===null?oe.matrix.copy(Se.matrixWorld):(oe.matrix.copy(Oe.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Se.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Se.projectionMatrix),oe.projectionMatrixInverse.copy(Se.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=wl*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(oe){l=oe,h!==null&&(h.fixedFoveation=oe),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=oe)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(w)};let He=null;function it(oe,Se){if(f=Se.getViewerPose(c||a),_=Se,f!==null){let Oe=f.views;p!==null&&(e.setRenderTargetFramebuffer(L,p.framebuffer),e.setRenderTarget(L));let we=!1;Oe.length!==w.cameras.length&&(w.cameras.length=0,we=!0);for(let pt=0;pt<Oe.length;pt++){let lt=Oe[pt],Dt=null;if(p!==null)Dt=p.getViewport(lt);else{let xe=d.getViewSubImage(h,lt);Dt=xe.viewport,pt===0&&(e.setRenderTargetTextures(L,xe.colorTexture,h.ignoreDepthValues?void 0:xe.depthStencilTexture),e.setRenderTarget(L))}let fe=A[pt];fe===void 0&&(fe=new In,fe.layers.enable(pt),fe.viewport=new Kt,A[pt]=fe),fe.matrix.fromArray(lt.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(lt.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),pt===0&&(w.matrix.copy(fe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),we===!0&&w.cameras.push(fe)}let $e=s.enabledFeatures;if($e&&$e.includes("depth-sensing")){let pt=d.getDepthInformation(Oe[0]);pt&&pt.isValid&&pt.texture&&b.init(e,pt,s.renderState)}}for(let Oe=0;Oe<R.length;Oe++){let we=E[Oe],$e=R[Oe];we!==null&&$e!==void 0&&$e.update(we,Se,c||a)}He&&He(oe,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),_=null}let Nt=new um;Nt.setAnimationLoop(it),this.setAnimationLoop=function(oe){He=oe},this.dispose=function(){}}},or=new ri,Ty=new en;function Ay(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,jh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,L,R,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,L,R):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let L=e.get(m),R=L.envMap,E=L.envMapRotation;R&&(g.envMap.value=R,or.copy(E),or.x*=-1,or.y*=-1,or.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),g.envMapRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(or)),g.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,L,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*L,g.scale.value=R*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,L){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=L.texture,g.transmissionSamplerSize.value.set(L.width,L.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let L=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(L.matrixWorld),g.nearDistance.value=L.shadow.camera.near,g.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ry(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(L,R){let E=R.program;n.uniformBlockBinding(L,E)}function c(L,R){let E=s[L.id];E===void 0&&(_(L),E=f(L),s[L.id]=E,L.addEventListener("dispose",g));let V=R.program;n.updateUBOMapping(L,V);let F=e.render.frame;r[L.id]!==F&&(h(L),r[L.id]=F)}function f(L){let R=d();L.__bindingPointIndex=R;let E=i.createBuffer(),V=L.__size,F=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,V,F),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,E),E}function d(){for(let L=0;L<o;L++)if(a.indexOf(L)===-1)return a.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(L){let R=s[L.id],E=L.uniforms,V=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let F=0,N=E.length;F<N;F++){let G=Array.isArray(E[F])?E[F]:[E[F]];for(let A=0,w=G.length;A<w;A++){let D=G[A];if(p(D,F,A,V)===!0){let ue=D.__offset,J=Array.isArray(D.value)?D.value:[D.value],X=0;for(let de=0;de<J.length;de++){let j=J[de],Me=b(j);typeof j=="number"||typeof j=="boolean"?(D.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,ue+X,D.__data)):j.isMatrix3?(D.__data[0]=j.elements[0],D.__data[1]=j.elements[1],D.__data[2]=j.elements[2],D.__data[3]=0,D.__data[4]=j.elements[3],D.__data[5]=j.elements[4],D.__data[6]=j.elements[5],D.__data[7]=0,D.__data[8]=j.elements[6],D.__data[9]=j.elements[7],D.__data[10]=j.elements[8],D.__data[11]=0):(j.toArray(D.__data,X),X+=Me.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ue,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(L,R,E,V){let F=L.value,N=R+"_"+E;if(V[N]===void 0)return typeof F=="number"||typeof F=="boolean"?V[N]=F:V[N]=F.clone(),!0;{let G=V[N];if(typeof F=="number"||typeof F=="boolean"){if(G!==F)return V[N]=F,!0}else if(G.equals(F)===!1)return G.copy(F),!0}return!1}function _(L){let R=L.uniforms,E=0,V=16;for(let N=0,G=R.length;N<G;N++){let A=Array.isArray(R[N])?R[N]:[R[N]];for(let w=0,D=A.length;w<D;w++){let ue=A[w],J=Array.isArray(ue.value)?ue.value:[ue.value];for(let X=0,de=J.length;X<de;X++){let j=J[X],Me=b(j),ee=E%V,ce=ee%Me.boundary,Re=ee+ce;E+=ce,Re!==0&&V-Re<Me.storage&&(E+=V-Re),ue.__data=new Float32Array(Me.storage/Float32Array.BYTES_PER_ELEMENT),ue.__offset=E,E+=Me.storage}}}let F=E%V;return F>0&&(E+=V-F),L.__size=E,L.__cache={},this}function b(L){let R={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(R.boundary=4,R.storage=4):L.isVector2?(R.boundary=8,R.storage=8):L.isVector3||L.isColor?(R.boundary=16,R.storage=12):L.isVector4?(R.boundary=16,R.storage=16):L.isMatrix3?(R.boundary=48,R.storage=48):L.isMatrix4?(R.boundary=64,R.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),R}function g(L){let R=L.target;R.removeEventListener("dispose",g);let E=a.indexOf(R.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let L in s)i.deleteBuffer(s[L]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var jc=class{constructor(e={}){let{canvas:t=Lp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=new Uint32Array(4),b=new Int32Array(4),g=null,m=null,L=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=Qi,this.toneMappingExposure=1;let E=this,V=!1,F=0,N=0,G=null,A=-1,w=null,D=new Kt,ue=new Kt,J=null,X=new vt(0),de=0,j=t.width,Me=t.height,ee=1,ce=null,Re=null,He=new Kt(0,0,j,Me),it=new Kt(0,0,j,Me),Nt=!1,oe=new ka,Se=!1,Oe=!1,we=new en,$e=new en,pt=new k,lt=new Kt,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function xe(){return G===null?ee:1}let C=n;function Je(S,z){return t.getContext(S,z)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),C===null){let z="webgl2";if(C=Je(z,S),C===null)throw Je(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let pe,Fe,he,nt,Ue,T,y,Z,ne,me,ae,Ke,De,Ge,Mt,ye,qe,at,ht,Ze,Pt,xt,Et,U;function re(){pe=new Xx(C),pe.init(),xt=new by(C,pe),Fe=new zx(C,pe,e,xt),he=new yy(C,pe),Fe.reverseDepthBuffer&&h&&he.buffers.depth.setReversed(!0),nt=new Yx(C),Ue=new oy,T=new My(C,pe,he,Ue,Fe,xt,nt),y=new Hx(E),Z=new Wx(E),ne=new t0(C),Et=new Bx(C,ne),me=new qx(C,ne,nt,Et),ae=new $x(C,me,ne,nt),ht=new Kx(C,Fe,T),ye=new kx(Ue),Ke=new ay(E,y,Z,pe,Fe,Et,ye),De=new Ay(E,Ue),Ge=new cy,Mt=new my(pe),at=new Nx(E,y,Z,he,ae,p,l),qe=new xy(E,ae,Fe),U=new Ry(C,nt,Fe,he),Ze=new Ox(C,pe,nt),Pt=new Zx(C,pe,nt),nt.programs=Ke.programs,E.capabilities=Fe,E.extensions=pe,E.properties=Ue,E.renderLists=Ge,E.shadowMap=qe,E.state=he,E.info=nt}re();let O=new xf(E,C);this.xr=O,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=pe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=pe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(S){S!==void 0&&(ee=S,this.setSize(j,Me,!1))},this.getSize=function(S){return S.set(j,Me)},this.setSize=function(S,z,Q=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=S,Me=z,t.width=Math.floor(S*ee),t.height=Math.floor(z*ee),Q===!0&&(t.style.width=S+"px",t.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(j*ee,Me*ee).floor()},this.setDrawingBufferSize=function(S,z,Q){j=S,Me=z,ee=Q,t.width=Math.floor(S*Q),t.height=Math.floor(z*Q),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(He)},this.setViewport=function(S,z,Q,Y){S.isVector4?He.set(S.x,S.y,S.z,S.w):He.set(S,z,Q,Y),he.viewport(D.copy(He).multiplyScalar(ee).round())},this.getScissor=function(S){return S.copy(it)},this.setScissor=function(S,z,Q,Y){S.isVector4?it.set(S.x,S.y,S.z,S.w):it.set(S,z,Q,Y),he.scissor(ue.copy(it).multiplyScalar(ee).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(S){he.setScissorTest(Nt=S)},this.setOpaqueSort=function(S){ce=S},this.setTransparentSort=function(S){Re=S},this.getClearColor=function(S){return S.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(S=!0,z=!0,Q=!0){let Y=0;if(S){let H=!1;if(G!==null){let _e=G.texture.format;H=_e===Mc||_e===yc||_e===_c}if(H){let _e=G.texture.type,Pe=_e===Ii||_e===Ps||_e===Yr||_e===ir||_e===vc||_e===xc,Le=at.getClearColor(),q=at.getClearAlpha(),Qe=Le.r,ft=Le.g,tt=Le.b;Pe?(_[0]=Qe,_[1]=ft,_[2]=tt,_[3]=q,C.clearBufferuiv(C.COLOR,0,_)):(b[0]=Qe,b[1]=ft,b[2]=tt,b[3]=q,C.clearBufferiv(C.COLOR,0,b))}else Y|=C.COLOR_BUFFER_BIT}z&&(Y|=C.DEPTH_BUFFER_BIT),Q&&(Y|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),at.dispose(),Ge.dispose(),Mt.dispose(),Ue.dispose(),y.dispose(),Z.dispose(),ae.dispose(),Et.dispose(),U.dispose(),Ke.dispose(),O.dispose(),O.removeEventListener("sessionstart",fo),O.removeEventListener("sessionend",po),kn.stop()};function le(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;let S=nt.autoReset,z=qe.enabled,Q=qe.autoUpdate,Y=qe.needsUpdate,H=qe.type;re(),nt.autoReset=S,qe.enabled=z,qe.autoUpdate=Q,qe.needsUpdate=Y,qe.type=H}function Ce(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function mt(S){let z=S.target;z.removeEventListener("dispose",mt),Yt(z)}function Yt(S){on(S),Ue.remove(S)}function on(S){let z=Ue.get(S).programs;z!==void 0&&(z.forEach(function(Q){Ke.releaseProgram(Q)}),S.isShaderMaterial&&Ke.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,Q,Y,H,_e){z===null&&(z=Dt);let Pe=H.isMesh&&H.matrixWorld.determinant()<0,Le=vo(S,z,Q,Y,H);he.setMaterial(Y,Pe);let q=Q.index,Qe=1;if(Y.wireframe===!0){if(q=me.getWireframeAttribute(Q),q===void 0)return;Qe=2}let ft=Q.drawRange,tt=Q.attributes.position,Tt=ft.start*Qe,Bt=(ft.start+ft.count)*Qe;_e!==null&&(Tt=Math.max(Tt,_e.start*Qe),Bt=Math.min(Bt,(_e.start+_e.count)*Qe)),q!==null?(Tt=Math.max(Tt,0),Bt=Math.min(Bt,q.count)):tt!=null&&(Tt=Math.max(Tt,0),Bt=Math.min(Bt,tt.count));let jt=Bt-Tt;if(jt<0||jt===1/0)return;Et.setup(H,Y,Le,Q,q);let $t,Ut=Ze;if(q!==null&&($t=ne.get(q),Ut=Pt,Ut.setIndex($t)),H.isMesh)Y.wireframe===!0?(he.setLineWidth(Y.wireframeLinewidth*xe()),Ut.setMode(C.LINES)):Ut.setMode(C.TRIANGLES);else if(H.isLine){let st=Y.linewidth;st===void 0&&(st=1),he.setLineWidth(st*xe()),H.isLineSegments?Ut.setMode(C.LINES):H.isLineLoop?Ut.setMode(C.LINE_LOOP):Ut.setMode(C.LINE_STRIP)}else H.isPoints?Ut.setMode(C.POINTS):H.isSprite&&Ut.setMode(C.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ut.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))Ut.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let st=H._multiDrawStarts,hn=H._multiDrawCounts,zt=H._multiDrawCount,Hn=q?ne.get(q).bytesPerElement:1,Mi=Ue.get(Y).currentProgram.getUniforms();for(let En=0;En<zt;En++)Mi.setValue(C,"_gl_DrawID",En),Ut.render(st[En]/Hn,hn[En])}else if(H.isInstancedMesh)Ut.renderInstances(Tt,jt,H.count);else if(Q.isInstancedBufferGeometry){let st=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,hn=Math.min(Q.instanceCount,st);Ut.renderInstances(Tt,jt,hn)}else Ut.render(Tt,jt)};function Ht(S,z,Q){S.transparent===!0&&S.side===An&&S.forceSinglePass===!1?(S.side=Tn,S.needsUpdate=!0,ns(S,z,Q),S.side=vi,S.needsUpdate=!0,ns(S,z,Q),S.side=An):ns(S,z,Q)}this.compile=function(S,z,Q=null){Q===null&&(Q=S),m=Mt.get(Q),m.init(z),R.push(m),Q.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),S!==Q&&S.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let Y=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _e=H.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let Le=_e[Pe];Ht(Le,Q,H),Y.add(Le)}else Ht(_e,Q,H),Y.add(_e)}),R.pop(),m=null,Y},this.compileAsync=function(S,z,Q=null){let Y=this.compile(S,z,Q);return new Promise(H=>{function _e(){if(Y.forEach(function(Pe){Ue.get(Pe).currentProgram.isReady()&&Y.delete(Pe)}),Y.size===0){H(S);return}setTimeout(_e,10)}pe.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let tn=null;function Vt(S){tn&&tn(S)}function fo(){kn.stop()}function po(){kn.start()}let kn=new um;kn.setAnimationLoop(Vt),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(S){tn=S,O.setAnimationLoop(S),S===null?kn.stop():kn.start()},O.addEventListener("sessionstart",fo),O.addEventListener("sessionend",po),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(z),z=O.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,z,G),m=Mt.get(S,R.length),m.init(z),R.push(m),$e.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),oe.setFromProjectionMatrix($e),Oe=this.localClippingEnabled,Se=ye.init(this.clippingPlanes,Oe),g=Ge.get(S,L.length),g.init(),L.push(g),O.enabled===!0&&O.isPresenting===!0){let _e=E.xr.getDepthSensingMesh();_e!==null&&ur(_e,z,-1/0,E.sortObjects)}ur(S,z,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(ce,Re),fe=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,fe&&at.addToRenderList(g,S),this.info.render.frame++,Se===!0&&ye.beginShadows();let Q=m.state.shadowsArray;qe.render(Q,S,z),Se===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,H=g.transmissive;if(m.setupLights(),z.isArrayCamera){let _e=z.cameras;if(H.length>0)for(let Pe=0,Le=_e.length;Pe<Le;Pe++){let q=_e[Pe];mo(Y,H,S,q)}fe&&at.render(S);for(let Pe=0,Le=_e.length;Pe<Le;Pe++){let q=_e[Pe];Rn(g,S,q,q.viewport)}}else H.length>0&&mo(Y,H,S,z),fe&&at.render(S),Rn(g,S,z);G!==null&&(T.updateMultisampleRenderTarget(G),T.updateRenderTargetMipmap(G)),S.isScene===!0&&S.onAfterRender(E,S,z),Et.resetDefaultState(),A=-1,w=null,R.pop(),R.length>0?(m=R[R.length-1],Se===!0&&ye.setGlobalState(E.clippingPlanes,m.state.camera)):m=null,L.pop(),L.length>0?g=L[L.length-1]:g=null};function ur(S,z,Q,Y){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)Q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||oe.intersectsSprite(S)){Y&&lt.setFromMatrixPosition(S.matrixWorld).applyMatrix4($e);let Pe=ae.update(S),Le=S.material;Le.visible&&g.push(S,Pe,Le,Q,lt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||oe.intersectsObject(S))){let Pe=ae.update(S),Le=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),lt.copy(S.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),lt.copy(Pe.boundingSphere.center)),lt.applyMatrix4(S.matrixWorld).applyMatrix4($e)),Array.isArray(Le)){let q=Pe.groups;for(let Qe=0,ft=q.length;Qe<ft;Qe++){let tt=q[Qe],Tt=Le[tt.materialIndex];Tt&&Tt.visible&&g.push(S,Pe,Tt,Q,lt.z,tt)}}else Le.visible&&g.push(S,Pe,Le,Q,lt.z,null)}}let _e=S.children;for(let Pe=0,Le=_e.length;Pe<Le;Pe++)ur(_e[Pe],z,Q,Y)}function Rn(S,z,Q,Y){let H=S.opaque,_e=S.transmissive,Pe=S.transparent;m.setupLightsView(Q),Se===!0&&ye.setGlobalState(E.clippingPlanes,Q),Y&&he.viewport(D.copy(Y)),H.length>0&&Di(H,z,Q),_e.length>0&&Di(_e,z,Q),Pe.length>0&&Di(Pe,z,Q),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function mo(S,z,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new gn(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?zn:Ii,minFilter:Cs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));let _e=m.state.transmissionRenderTarget[Y.id],Pe=Y.viewport||D;_e.setSize(Pe.z,Pe.w);let Le=E.getRenderTarget();E.setRenderTarget(_e),E.getClearColor(X),de=E.getClearAlpha(),de<1&&E.setClearColor(16777215,.5),E.clear(),fe&&at.render(Q);let q=E.toneMapping;E.toneMapping=Qi;let Qe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),Se===!0&&ye.setGlobalState(E.clippingPlanes,Y),Di(S,Q,Y),T.updateMultisampleRenderTarget(_e),T.updateRenderTargetMipmap(_e),pe.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let tt=0,Tt=z.length;tt<Tt;tt++){let Bt=z[tt],jt=Bt.object,$t=Bt.geometry,Ut=Bt.material,st=Bt.group;if(Ut.side===An&&jt.layers.test(Y.layers)){let hn=Ut.side;Ut.side=Tn,Ut.needsUpdate=!0,Ls(jt,Q,Y,$t,Ut,st),Ut.side=hn,Ut.needsUpdate=!0,ft=!0}}ft===!0&&(T.updateMultisampleRenderTarget(_e),T.updateRenderTargetMipmap(_e))}E.setRenderTarget(Le),E.setClearColor(X,de),Qe!==void 0&&(Y.viewport=Qe),E.toneMapping=q}function Di(S,z,Q){let Y=z.isScene===!0?z.overrideMaterial:null;for(let H=0,_e=S.length;H<_e;H++){let Pe=S[H],Le=Pe.object,q=Pe.geometry,Qe=Y===null?Pe.material:Y,ft=Pe.group;Le.layers.test(Q.layers)&&Ls(Le,z,Q,q,Qe,ft)}}function Ls(S,z,Q,Y,H,_e){S.onBeforeRender(E,z,Q,Y,H,_e),S.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(E,z,Q,Y,S,_e),H.transparent===!0&&H.side===An&&H.forceSinglePass===!1?(H.side=Tn,H.needsUpdate=!0,E.renderBufferDirect(Q,z,Y,H,S,_e),H.side=vi,H.needsUpdate=!0,E.renderBufferDirect(Q,z,Y,H,S,_e),H.side=An):E.renderBufferDirect(Q,z,Y,H,S,_e),S.onAfterRender(E,z,Q,Y,H,_e)}function ns(S,z,Q){z.isScene!==!0&&(z=Dt);let Y=Ue.get(S),H=m.state.lights,_e=m.state.shadowsArray,Pe=H.state.version,Le=Ke.getParameters(S,H.state,_e,z,Q),q=Ke.getProgramCacheKey(Le),Qe=Y.programs;Y.environment=S.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(S.isMeshStandardMaterial?Z:y).get(S.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,Qe===void 0&&(S.addEventListener("dispose",mt),Qe=new Map,Y.programs=Qe);let ft=Qe.get(q);if(ft!==void 0){if(Y.currentProgram===ft&&Y.lightsStateVersion===Pe)return go(S,Le),ft}else Le.uniforms=Ke.getUniforms(S),S.onBeforeCompile(Le,E),ft=Ke.acquireProgram(Le,q),Qe.set(q,ft),Y.uniforms=Le.uniforms;let tt=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(tt.clippingPlanes=ye.uniform),go(S,Le),Y.needsLights=yi(S),Y.lightsStateVersion=Pe,Y.needsLights&&(tt.ambientLightColor.value=H.state.ambient,tt.lightProbe.value=H.state.probe,tt.directionalLights.value=H.state.directional,tt.directionalLightShadows.value=H.state.directionalShadow,tt.spotLights.value=H.state.spot,tt.spotLightShadows.value=H.state.spotShadow,tt.rectAreaLights.value=H.state.rectArea,tt.ltc_1.value=H.state.rectAreaLTC1,tt.ltc_2.value=H.state.rectAreaLTC2,tt.pointLights.value=H.state.point,tt.pointLightShadows.value=H.state.pointShadow,tt.hemisphereLights.value=H.state.hemi,tt.directionalShadowMap.value=H.state.directionalShadowMap,tt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,tt.spotShadowMap.value=H.state.spotShadowMap,tt.spotLightMatrix.value=H.state.spotLightMatrix,tt.spotLightMap.value=H.state.spotLightMap,tt.pointShadowMap.value=H.state.pointShadowMap,tt.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=ft,Y.uniformsList=null,ft}function na(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=Qr.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function go(S,z){let Q=Ue.get(S);Q.outputColorSpace=z.outputColorSpace,Q.batching=z.batching,Q.batchingColor=z.batchingColor,Q.instancing=z.instancing,Q.instancingColor=z.instancingColor,Q.instancingMorph=z.instancingMorph,Q.skinning=z.skinning,Q.morphTargets=z.morphTargets,Q.morphNormals=z.morphNormals,Q.morphColors=z.morphColors,Q.morphTargetsCount=z.morphTargetsCount,Q.numClippingPlanes=z.numClippingPlanes,Q.numIntersection=z.numClipIntersection,Q.vertexAlphas=z.vertexAlphas,Q.vertexTangents=z.vertexTangents,Q.toneMapping=z.toneMapping}function vo(S,z,Q,Y,H){z.isScene!==!0&&(z=Dt),T.resetTextureUnits();let _e=z.fog,Pe=Y.isMeshStandardMaterial?z.environment:null,Le=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ys,q=(Y.isMeshStandardMaterial?Z:y).get(Y.envMap||Pe),Qe=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ft=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),tt=!!Q.morphAttributes.position,Tt=!!Q.morphAttributes.normal,Bt=!!Q.morphAttributes.color,jt=Qi;Y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(jt=E.toneMapping);let $t=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ut=$t!==void 0?$t.length:0,st=Ue.get(Y),hn=m.state.lights;if(Se===!0&&(Oe===!0||S!==w)){let sn=S===w&&Y.id===A;ye.setState(Y,S,sn)}let zt=!1;Y.version===st.__version?(st.needsLights&&st.lightsStateVersion!==hn.state.version||st.outputColorSpace!==Le||H.isBatchedMesh&&st.batching===!1||!H.isBatchedMesh&&st.batching===!0||H.isBatchedMesh&&st.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&st.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&st.instancing===!1||!H.isInstancedMesh&&st.instancing===!0||H.isSkinnedMesh&&st.skinning===!1||!H.isSkinnedMesh&&st.skinning===!0||H.isInstancedMesh&&st.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&st.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&st.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&st.instancingMorph===!1&&H.morphTexture!==null||st.envMap!==q||Y.fog===!0&&st.fog!==_e||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==ye.numPlanes||st.numIntersection!==ye.numIntersection)||st.vertexAlphas!==Qe||st.vertexTangents!==ft||st.morphTargets!==tt||st.morphNormals!==Tt||st.morphColors!==Bt||st.toneMapping!==jt||st.morphTargetsCount!==Ut)&&(zt=!0):(zt=!0,st.__version=Y.version);let Hn=st.currentProgram;zt===!0&&(Hn=ns(Y,z,H));let Mi=!1,En=!1,Fi=!1,qt=Hn.getUniforms(),Fn=st.uniforms;if(he.useProgram(Hn.program)&&(Mi=!0,En=!0,Fi=!0),Y.id!==A&&(A=Y.id,En=!0),Mi||w!==S){he.buffers.depth.getReversed()?(we.copy(S.projectionMatrix),Up(we),Fp(we),qt.setValue(C,"projectionMatrix",we)):qt.setValue(C,"projectionMatrix",S.projectionMatrix),qt.setValue(C,"viewMatrix",S.matrixWorldInverse);let cn=qt.map.cameraPosition;cn!==void 0&&cn.setValue(C,pt.setFromMatrixPosition(S.matrixWorld)),Fe.logarithmicDepthBuffer&&qt.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&qt.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,En=!0,Fi=!0)}if(H.isSkinnedMesh){qt.setOptional(C,H,"bindMatrix"),qt.setOptional(C,H,"bindMatrixInverse");let sn=H.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),qt.setValue(C,"boneTexture",sn.boneTexture,T))}H.isBatchedMesh&&(qt.setOptional(C,H,"batchingTexture"),qt.setValue(C,"batchingTexture",H._matricesTexture,T),qt.setOptional(C,H,"batchingIdTexture"),qt.setValue(C,"batchingIdTexture",H._indirectTexture,T),qt.setOptional(C,H,"batchingColorTexture"),H._colorsTexture!==null&&qt.setValue(C,"batchingColorTexture",H._colorsTexture,T));let ln=Q.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&ht.update(H,Q,Hn),(En||st.receiveShadow!==H.receiveShadow)&&(st.receiveShadow=H.receiveShadow,qt.setValue(C,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Fn.envMap.value=q,Fn.flipEnvMap.value=q.isCubeTexture&&q.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Fn.envMapIntensity.value=z.environmentIntensity),En&&(qt.setValue(C,"toneMappingExposure",E.toneMappingExposure),st.needsLights&&Ui(Fn,Fi),_e&&Y.fog===!0&&De.refreshFogUniforms(Fn,_e),De.refreshMaterialUniforms(Fn,Y,ee,Me,m.state.transmissionRenderTarget[S.id]),Qr.upload(C,na(st),Fn,T)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Qr.upload(C,na(st),Fn,T),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&qt.setValue(C,"center",H.center),qt.setValue(C,"modelViewMatrix",H.modelViewMatrix),qt.setValue(C,"normalMatrix",H.normalMatrix),qt.setValue(C,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let sn=Y.uniformsGroups;for(let cn=0,hr=sn.length;cn<hr;cn++){let bi=sn[cn];U.update(bi,Hn),U.bind(bi,Hn)}}return Hn}function Ui(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function yi(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(S,z,Q){Ue.get(S.texture).__webglTexture=z,Ue.get(S.depthTexture).__webglTexture=Q;let Y=Ue.get(S);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=Q===void 0,Y.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,z){let Q=Ue.get(S);Q.__webglFramebuffer=z,Q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,Q=0){G=S,F=z,N=Q;let Y=!0,H=null,_e=!1,Pe=!1;if(S){let q=Ue.get(S);if(q.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(C.FRAMEBUFFER,null),Y=!1;else if(q.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(q.__hasExternalTextures)T.rebindTextures(S,Ue.get(S.texture).__webglTexture,Ue.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let tt=S.depthTexture;if(q.__boundDepthTexture!==tt){if(tt!==null&&Ue.has(tt)&&(S.width!==tt.image.width||S.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let Qe=S.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Pe=!0);let ft=Ue.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ft[z])?H=ft[z][Q]:H=ft[z],_e=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?H=Ue.get(S).__webglMultisampledFramebuffer:Array.isArray(ft)?H=ft[Q]:H=ft,D.copy(S.viewport),ue.copy(S.scissor),J=S.scissorTest}else D.copy(He).multiplyScalar(ee).floor(),ue.copy(it).multiplyScalar(ee).floor(),J=Nt;if(he.bindFramebuffer(C.FRAMEBUFFER,H)&&Y&&he.drawBuffers(S,H),he.viewport(D),he.scissor(ue),he.setScissorTest(J),_e){let q=Ue.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,q.__webglTexture,Q)}else if(Pe){let q=Ue.get(S.texture),Qe=z||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,q.__webglTexture,Q||0,Qe)}A=-1},this.readRenderTargetPixels=function(S,z,Q,Y,H,_e,Pe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Le=Le[Pe]),Le){he.bindFramebuffer(C.FRAMEBUFFER,Le);try{let q=S.texture,Qe=q.format,ft=q.type;if(!Fe.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-Y&&Q>=0&&Q<=S.height-H&&C.readPixels(z,Q,Y,H,xt.convert(Qe),xt.convert(ft),_e)}finally{let q=G!==null?Ue.get(G).__webglFramebuffer:null;he.bindFramebuffer(C.FRAMEBUFFER,q)}}},this.readRenderTargetPixelsAsync=async function(S,z,Q,Y,H,_e,Pe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Le=Le[Pe]),Le){let q=S.texture,Qe=q.format,ft=q.type;if(!Fe.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=S.width-Y&&Q>=0&&Q<=S.height-H){he.bindFramebuffer(C.FRAMEBUFFER,Le);let tt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.bufferData(C.PIXEL_PACK_BUFFER,_e.byteLength,C.STREAM_READ),C.readPixels(z,Q,Y,H,xt.convert(Qe),xt.convert(ft),0);let Tt=G!==null?Ue.get(G).__webglFramebuffer:null;he.bindFramebuffer(C.FRAMEBUFFER,Tt);let Bt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Dp(C,Bt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,_e),C.deleteBuffer(tt),C.deleteSync(Bt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,z=null,Q=0){S.isTexture!==!0&&(sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1]);let Y=Math.pow(2,-Q),H=Math.floor(S.image.width*Y),_e=Math.floor(S.image.height*Y),Pe=z!==null?z.x:0,Le=z!==null?z.y:0;T.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,Q,0,0,Pe,Le,H,_e),he.unbindTexture()};let au=C.createFramebuffer(),ou=C.createFramebuffer();this.copyTextureToTexture=function(S,z,Q=null,Y=null,H=0,_e=null){S.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,S=arguments[1],z=arguments[2],_e=arguments[3]||0,Q=null),_e===null&&(H!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=H,H=0):_e=0);let Pe,Le,q,Qe,ft,tt,Tt,Bt,jt,$t=S.isCompressedTexture?S.mipmaps[_e]:S.image;if(Q!==null)Pe=Q.max.x-Q.min.x,Le=Q.max.y-Q.min.y,q=Q.isBox3?Q.max.z-Q.min.z:1,Qe=Q.min.x,ft=Q.min.y,tt=Q.isBox3?Q.min.z:0;else{let ln=Math.pow(2,-H);Pe=Math.floor($t.width*ln),Le=Math.floor($t.height*ln),S.isDataArrayTexture?q=$t.depth:S.isData3DTexture?q=Math.floor($t.depth*ln):q=1,Qe=0,ft=0,tt=0}Y!==null?(Tt=Y.x,Bt=Y.y,jt=Y.z):(Tt=0,Bt=0,jt=0);let Ut=xt.convert(z.format),st=xt.convert(z.type),hn;z.isData3DTexture?(T.setTexture3D(z,0),hn=C.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(T.setTexture2DArray(z,0),hn=C.TEXTURE_2D_ARRAY):(T.setTexture2D(z,0),hn=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);let zt=C.getParameter(C.UNPACK_ROW_LENGTH),Hn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Mi=C.getParameter(C.UNPACK_SKIP_PIXELS),En=C.getParameter(C.UNPACK_SKIP_ROWS),Fi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,$t.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,$t.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Qe),C.pixelStorei(C.UNPACK_SKIP_ROWS,ft),C.pixelStorei(C.UNPACK_SKIP_IMAGES,tt);let qt=S.isDataArrayTexture||S.isData3DTexture,Fn=z.isDataArrayTexture||z.isData3DTexture;if(S.isDepthTexture){let ln=Ue.get(S),sn=Ue.get(z),cn=Ue.get(ln.__renderTarget),hr=Ue.get(sn.__renderTarget);he.bindFramebuffer(C.READ_FRAMEBUFFER,cn.__webglFramebuffer),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,hr.__webglFramebuffer);for(let bi=0;bi<q;bi++)qt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ue.get(S).__webglTexture,H,tt+bi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ue.get(z).__webglTexture,_e,jt+bi)),C.blitFramebuffer(Qe,ft,Pe,Le,Tt,Bt,Pe,Le,C.DEPTH_BUFFER_BIT,C.NEAREST);he.bindFramebuffer(C.READ_FRAMEBUFFER,null),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Ue.has(S)){let ln=Ue.get(S),sn=Ue.get(z);he.bindFramebuffer(C.READ_FRAMEBUFFER,au),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,ou);for(let cn=0;cn<q;cn++)qt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ln.__webglTexture,H,tt+cn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ln.__webglTexture,H),Fn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,sn.__webglTexture,_e,jt+cn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,sn.__webglTexture,_e),H!==0?C.blitFramebuffer(Qe,ft,Pe,Le,Tt,Bt,Pe,Le,C.COLOR_BUFFER_BIT,C.NEAREST):Fn?C.copyTexSubImage3D(hn,_e,Tt,Bt,jt+cn,Qe,ft,Pe,Le):C.copyTexSubImage2D(hn,_e,Tt,Bt,Qe,ft,Pe,Le);he.bindFramebuffer(C.READ_FRAMEBUFFER,null),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Fn?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(hn,_e,Tt,Bt,jt,Pe,Le,q,Ut,st,$t.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D(hn,_e,Tt,Bt,jt,Pe,Le,q,Ut,$t.data):C.texSubImage3D(hn,_e,Tt,Bt,jt,Pe,Le,q,Ut,st,$t):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,_e,Tt,Bt,Pe,Le,Ut,st,$t.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,_e,Tt,Bt,$t.width,$t.height,Ut,$t.data):C.texSubImage2D(C.TEXTURE_2D,_e,Tt,Bt,Pe,Le,Ut,st,$t);C.pixelStorei(C.UNPACK_ROW_LENGTH,zt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Hn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Mi),C.pixelStorei(C.UNPACK_SKIP_ROWS,En),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Fi),_e===0&&z.generateMipmaps&&C.generateMipmap(hn),he.unbindTexture()},this.copyTextureToTexture3D=function(S,z,Q=null,Y=null,H=0){return S.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,Y=arguments[1]||null,S=arguments[2],z=arguments[3],H=arguments[4]||0),sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,z,Q,Y,H)},this.initRenderTarget=function(S){Ue.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),he.unbindTexture()},this.resetState=function(){F=0,N=0,G=null,he.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};var tu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Py=new qr(-1,1,1,-1,0,1),yf=class extends Jt{constructor(){super(),this.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new an([0,2,0,0,2,0],2))}},Iy=new yf,Is=class{constructor(e){this._mesh=new Zt(Iy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Py)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ea=class extends ei{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Rt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ts.clone(e.uniforms),this.material=new Rt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Is(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ho=class extends ei{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},nu=class extends ei{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var iu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new be);this._width=n.width,this._height=n.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ea(tu),this.copyPass.material.blending=_i,this.clock=new js}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ho!==void 0&&(a instanceof ho?n=!0:a instanceof nu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var su=class extends ei{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new vt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var mm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ta=class i extends ei{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:zn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let h=new gn(r,a,{type:zn});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let p=new gn(r,a,{type:zn});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=mm;this.highPassUniforms=ts.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Rt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new be(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=tu;this.copyUniforms=ts.clone(f.uniforms),this.blendMaterial=new Rt({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:er,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new vt,this.oldClearAlpha=1,this.basic=new $s,this.fsQuad=new Is(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Rt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Rt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ta.BlurDirectionX=new be(1,0);ta.BlurDirectionY=new be(0,1);var gm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ru=class extends ei{constructor(){super();let e=gm;this.uniforms=ts.clone(e.uniforms),this.material=new Qa({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Is(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ft.getTransfer(this._outputColorSpace)===Xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zr&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"";function r(u){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",u)}if(i.classList.contains("ruhig")){r("ruhig");return}let a=null;try{a=document.createElement("canvas").getContext("webgl2")}catch{}if(!a){r("kein-webgl2");return}i.classList.add("lw-3d");let o=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),l=k,c=(u,v,x)=>new l(u,v,x),f=Math.PI*2,d=(u,v,x)=>Math.min(x,Math.max(v,u)),h=(u,v,x)=>{let M=d((x-u)/(v-u),0,1);return M*M*(3-2*M)},p=(()=>{let u=20261203;return()=>(u=u*1664525+1013904223>>>0,u/4294967296)})(),_=()=>{let u=0;for(let v=0;v<4;v++)u+=p();return(u-2)*.87},b=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(u=>new vt().setRGB(u[0],u[1],u[2],wn));function g(u,v){u=d(u,0,1)*6;let x=Math.min(5,Math.floor(u));return(v||new vt).copy(b[x]).lerp(b[x+1],u-x)}let m=new vt(1,.97,.92),L=u=>1.47+.15*u,R=1.05,E={x:0,z:.34};function V(u){let v=[];for(let x=0;x<3;x++){let M=u+x*f/3;v.push([E.x+R*Math.cos(M),E.z+R*Math.sin(M)])}return v}function F(u,v,x,M,I,K){let B=-(u*x+v*M),P=I/K,W=1-P*P*(1-B*B);if(W<0)return null;let $=P*B-Math.sqrt(W);return[P*u+$*x,P*v+$*M]}function N(u,v){let x=V(u),M=-50,I=0,K=1,B=0,P=!1,W=[];for(let $=0;$<6;$++){let te=null;for(let ge=0;ge<3;ge++){let ve=x[ge],Ee=x[(ge+1)%3],Ye=Ee[0]-ve[0],ut=Ee[1]-ve[1],kt=K*ut-B*Ye;if(Math.abs(kt)<1e-9)continue;let gt=((ve[0]-M)*ut-(ve[1]-I)*Ye)/kt,Ct=((ve[0]-M)*B-(ve[1]-I)*K)/kt;if(gt>1e-6&&Ct>=0&&Ct<=1&&(!te||gt<te.t)){let ot=ut,St=-Ye,_t=Math.hypot(ot,St);ot/=_t,St/=_t;let dn=(ve[0]+Ee[0])/2-E.x,Ot=(ve[1]+Ee[1])/2-E.z;ot*dn+St*Ot<0&&(ot=-ot,St=-St),te={t:gt,nx:ot,nz:St,s:Ct,k:ge}}}if(!te)return null;if(M+=K*te.t,I+=B*te.t,W.push([M,I,te.s,te.k]),P){let ge=F(K,B,-te.nx,-te.nz,v,1);if(ge)return{ein:W[0],aus:[M,I],d:ge};let ve=K*te.nx+B*te.nz;K-=2*ve*te.nx,B-=2*ve*te.nz}else{let ge=F(K,B,te.nx,te.nz,1,v);if(!ge)return null;K=ge[0],B=ge[1],P=!0}}return null}let G=0,A=9;for(let u=-Math.PI;u<Math.PI;u+=.002){let v=N(u,L(.5));if(!v)continue;let x=Math.atan2(v.d[1],v.d[0]);x>.2&&x<A&&v.ein[2]>.3&&v.ein[2]<.7&&(A=x,G=u)}let w={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],marke:.19,linie:.298,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},D=u=>d((u-w.geburt[0])/(w.geburt[1]-w.geburt[0]),0,1),ue=w.bruch,J={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Echte <em>Bilder</em> statt Stockfotos.","Edel, aber nicht steif.","Am liebsten mit <em>Film</em>.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Auf dem <em>Handy</em> genauso stark.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Einstieg, der sofort packt.","Euer Charakter auf jeder Seite.","Bilder, die eure Welt sp\xFCrbar machen.","Werte, die man sp\xFCrt, ohne sie zu lesen.","Bewegung, die Gef\xFChl erzeugt.","Wenige Worte, starke Wirkung.","Ein Weg, der von selbst zur Anfrage f\xFChrt.","Eine Website, die f\xFCr euch arbeitet."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},X=7,de=o?.4:.25,j=-22,Me=[28,45],ee=60,ce=-18.5,Re=j+.8,He=ce-.75,it=8.6,Nt=1,oe=.35,Se=1.5,Oe=9.4,we=1,$e=Oe+(X-1)*we,pt=u=>it+(u-3)*Nt,lt=u=>Se*(u-3)*(u-3)/9,Dt=u=>2*Se*(u-3)/(9*Nt),fe=u=>Oe+u*we,xe=Math.ceil(ee/de)+1,C=Math.ceil(($e+2)/de)+1,Je=u=>u/(X-1),pe=[];for(let u=0;u<X;u++)pe.push(N(G,L(Je(u))));let Fe=pe[0].ein[0],he=[{s:Me[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:Me[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];he.forEach(u=>{u.oben_s=u.s-u.h/2,u.unten_s=u.s+u.h/2,u.farbe=g(u.u)});let nt=new Float32Array(X),Ue=o?$e+1.05:$e+.15;function T(u,v,x){let M=he[u];return v!==M.leit?0:u===he.length-1?1-h(M.unten_s+.6,M.unten_s+3,x):1}let y=c(),Z=c(),ne=[0,0,0,0];function me(u,v,x){let M=v.d[1]/v.d[0],I=v.aus[1],K=v.aus[0],B=pt(u),P=fe(u),W=2*(K+(B-I)/M)-P,$=Math.max(P-W,.5),te=d((x-W)/$,0,1);return x<=W?(ne[0]=I+M*(x-K),ne[1]=M):x>=P?(ne[0]=B,ne[1]=0):(ne[0]=I+M*(W-K)+M*(x-W-$*te*te*te*(1-.5*te)),ne[1]=M*(1-te*te*(3-2*te))),ne[2]=te,ne[3]=lt(u)*h(W,P+1.5,x),ne}function ae(u,v,x,M,I){let K=x[u],B=h(1.5,6,v),P=(K.aus[0]+K.d[0]*v)*(1-B)+v*B,W=me(u,K,P),$=W[0],te=W[1],ge=W[2],ve=W[3],Ee=u===3?0:ve/lt(u);M.set($,-P,ve),I.set(1,te,Dt(u)*Ee+.42*Math.sin(Math.PI*ge)).normalize();let Ye=u<X-1?u+1:u-1;W=me(Ye,x[Ye],P);let ut=Math.max(.012,Math.hypot(W[0]-$,W[3]-ve)/Math.sqrt(1+te*te)*.52),kt=Math.min(ut,oe)*(1+.55*nt[u]*h(Oe-1.2,Oe-.2,v)),gt=1-h(.8,1.15,ut/oe);for(let St=0;St<he.length;St++){let _t=he[St],dn=St===he.length-1;if(v<_t.oben_s-7||!dn&&v>_t.unten_s+6.4)continue;let Ot=h(_t.oben_s-7,_t.oben_s-.8,v)*(dn?1:1-h(_t.unten_s+.8,_t.unten_s+6.4,v)),On=0,Te=0;for(let Xe=0;Xe<X;Xe++){let Ve=1+1.4*T(St,Xe,v);On+=Ve,Xe<u&&(Te+=Ve)}let Ie=1+1.4*T(St,u,v);y.set(it+((Te+Ie/2)/On-.5)*_t.b,-v,-.06),M.lerp(y,Ot),Z.set(1,0,0),I.lerp(Z,Ot).normalize(),kt+=(Ie/On*_t.b/2*1.02-kt)*Ot,gt=Math.max(gt,Ot)}let Ct=he[1].unten_s+.8,ot=d((v-Ct)/(ee-.15-Ct),0,1);return ot>0&&(M.x+=(it-M.x)*ot,M.z*=1-ot,kt=Math.max(.012,kt*(1-ot)*(1+1.8*ot))),[kt,gt]}let Ke=new Float32Array(xe*X*4),De=new Float32Array(xe*X*4),Ge=c(),Mt=c(),ye=pe;function qe(u,v){ye=u;for(let x=0;x<X;x++)for(let M=0;M<v;M++){let I=ae(x,M*de,u,Ge,Mt),K=(x*xe+M)*4;Ke[K]=Ge.x,Ke[K+1]=Ge.y,Ke[K+2]=Ge.z,Ke[K+3]=I[0],De[K]=Mt.x,De[K+1]=Mt.y,De[K+2]=Mt.z,De[K+3]=I[1]}}qe(pe,xe);function at(u){let v=new Vr(u,xe,X,Wn,oi);return v.minFilter=v.magFilter=Ln,v.needsUpdate=!0,v}let ht=at(Ke),Ze=at(De),Pt=!1;function xt(u,v){let[x,M]=he,I=1-Math.exp(-v*7),K=[h(Ue,Ue+.6,u)*(1-h(x.unten_s+2,x.unten_s+4,u)),h(x.unten_s+5.15,x.unten_s+5.75,u)*(1-h(M.unten_s+2,M.unten_s+4,u))],B=!1;[x.leit,M.leit].forEach((P,W)=>{let $=nt[P]+(K[W]-nt[P])*I;Math.abs(K[W]-$)<.002&&($=K[W]),$!==nt[P]&&(nt[P]=$,B=!0)}),O.uLeitA.value=nt[x.leit],O.uLeitB.value=nt[M.leit],(B||!Pt)&&(Pt=!0,qe(ye,xe),ht.needsUpdate=!0,Ze.needsUpdate=!0)}let Et=new jc({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"});Et.setPixelRatio(Math.min(window.devicePixelRatio||1,o?1.5:2)),Et.setClearColor(65794,1);let U=new za,re=new In(45,1,.05,300),O={uFront:{value:j},uZeit:{value:0},uMaus:{value:new be(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:b},tC:{value:ht},tB:{value:Ze},uWelle0:{value:new Kt(0,0,0,-99)},uWelle1:{value:new Kt(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0}},le=(u,v)=>{let x={};return u.forEach(M=>{x[M]=O[M]}),Object.assign(x,v||{})},Ae={blending:er,depthWrite:!1,depthTest:!1,transparent:!0},Ce=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,mt=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Yt=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc; varying float vGlut;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0; vGlut = 0.0;
      vKern = clamp(d * .15, .75 * max(s, 1.0), 2.4 * s);
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 64.0 * s);
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,on=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc; varying float vGlut;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k)) + vGlut * .045 * exp(-px / (4.5 * k))) * (1.0 - smoothstep(rs * .7, rs, px));   /* N: helle Punkte mit weichem Lichthof (vGlut) */
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      float b = 1.0 - smoothstep(c * .1, c, px), unscharf = b * b * 14.61 * k * k / (c * c);   /* im Quadrat: Der Rand l\xE4uft auch f\xFCrs Auge weich aus (nach der Gammakurve) */
      return mix(scharf, unscharf, w); }`,Ht=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${xe}.0; const float NB = ${X}.0; const float DS = ${de.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${he[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${he[1].leit}.0))) * uLeitB) * smoothstep(${(Oe-1.2).toFixed(2)}, ${(Oe-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(Oe-1.2).toFixed(2)}, ${(Oe-.2).toFixed(2)}, s); }`;(function(){let u=X*xe*2,v=new Float32Array(u),x=new Float32Array(u),M=new Float32Array(u),I=[];for(let ot=0,St=0;ot<X;ot++)for(let _t=0;_t<xe;_t++)for(let dn=0;dn<2;dn++,St++)v[St]=_t*de,x[St]=dn?1:-1,M[St]=ot;for(let ot=0;ot<X;ot++)for(let St=0;St<xe-1;St++){let _t=(ot*xe+St)*2;I.push(_t,_t+1,_t+2,_t+1,_t+3,_t+2)}let K=new Jt;K.setAttribute("position",new dt(new Float32Array(u*3),3)),K.setAttribute("aS",new dt(v,1)),K.setAttribute("aU",new dt(x,1)),K.setAttribute("aI",new dt(M,1)),K.setIndex(I);let B=new Zt(K,new Rt(Object.assign({side:An,uniforms:le(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:Ce+mt+Ht+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Ce+`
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
          gl_FragColor = vec4(c, 1.0); }`},Ae)));B.frustumCulled=!1,B.renderOrder=3,U.add(B),O.bandHell=B.material.uniforms.uHell;let P=o?900:2600,W=P*2,$=new Float32Array(W),te=new Float32Array(W),ge=new Float32Array(W),ve=new Float32Array(W),Ee=new Float32Array(W),Ye=new Float32Array(W);for(let ot=0;ot<P;ot++){let St=Math.floor(p()*X),_t=p()*ee,dn=(p()*2-1)*.95,Ot=1.6+p()*3.4,On=p()*100;for(let Te=0;Te<2;Te++){let Ie=ot*2+Te;$[Ie]=St,te[Ie]=_t,ge[Ie]=dn,ve[Ie]=Ot,Ee[Ie]=On,Ye[Ie]=Te}}let ut=new Jt;ut.setAttribute("position",new dt(new Float32Array(W*3),3)),[["aI",$],["aS0",te],["aU",ge],["aV",ve],["aK",Ee],["aEnde",Ye]].forEach(ot=>ut.setAttribute(ot[0],new dt(ot[1],1)));let kt=ot=>new Rt(Object.assign({uniforms:le(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Ce+mt+Ht+Yt+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${ee.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${ot?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:ot?on+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},Ae)),gt=new Ji(ut,kt(!1)),Ct=new Ts(ut,kt(!0));gt.frustumCulled=Ct.frustumCulled=!1,gt.renderOrder=Ct.renderOrder=4,U.add(gt,Ct),O.flussGroesse=Ct.material.uniforms.uGroesse})();let tn={r:o?1.35:1.95,kipp:.34,n:o?16:28},Vt=J.linie.length,fo=ce+3.7,po=1.33,kn=o?1.35:1.9,ur=.55,Rn=u=>fo+u*po,mo=(u,v)=>h(Rn(u)-.12,Rn(u)+.6,v),Di=u=>h(ce+.55,ce+2.4,u),Ls={r0:.03,dr:.0095,dreh:-.03,zug:.1};function ns(u){let v=0;for(let x=0;x<Vt;x++)v+=h(Rn(x)-.55,Rn(x)+.8,u);return v*Ls.dreh}function na(u){let v=0;for(let x=0;x<Vt;x++)v+=h(Rn(x)-.15,Rn(x)+.9,u);return v*Ls.zug*(1-h(-5.2,-3.4,u))}let go=`
    uniform float uR0; uniform float uDR; uniform float uMuend[${Vt}]; uniform float uZu[${Vt}];
    float stromR(float s) { float r = uR0; for (int j = 0; j < ${Vt}; j++) r += uDR * uZu[j] * smoothstep(uMuend[j] - .08, uMuend[j] + .5, s); return r; }`,vo=(function(){let u=o?180:340,v=ce-.3,x=u*2,M=new Float32Array(x),I=new Float32Array(x),K=[];for(let $=0;$<u;$++)for(let te=0;te<2;te++)M[$*2+te]=v+(Fe+.05-v)*$/(u-1),I[$*2+te]=te?1:-1;for(let $=0;$<u-1;$++){let te=$*2;K.push(te,te+1,te+2,te+1,te+3,te+2)}let B=new Jt;B.setAttribute("position",new dt(new Float32Array(x*3),3)),B.setAttribute("aS",new dt(M,1)),B.setAttribute("aSeite",new dt(I,1)),B.setIndex(K);let P=new Float32Array(Vt);for(let $=0;$<Vt;$++)P[$]=Rn($)-ur;let W=new Zt(B,new Rt(Object.assign({side:An,uniforms:le(["uFront","uZeit","uPuls"],{uR0:{value:Ls.r0},uDR:{value:Ls.dr},uMuend:{value:P},uZu:{value:new Float32Array(Vt)},uBlitz:{value:new Float32Array(Vt)},uAz:{value:0},uQuelle:{value:0},uDa:{value:1},uOben:{value:0},uSchwall:{value:new be(-99,0)}}),vertexShader:go+`uniform float uOben; attribute float aS; attribute float aSeite; varying float vS; varying float vX; varying float vR; varying float vHalb; varying float vDuenn; varying float vOben;
        void main() { float Rb = stromR(aS), oben = exp(-max(aS - ${ce.toFixed(2)}, 0.0) / .38);
          float R = Rb * (1.0 + 1.3 * oben) + uOben * oben * oben;
          vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p));
          float halb = R * mix(7.5, 3.6, oben) + .05; p += quer * aSeite * halb;
          vS = aS; vX = aSeite * halb; vR = R; vHalb = halb; vDuenn = Rb / R; vOben = oben; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Ce+`
        uniform float uFront; uniform float uPuls; uniform float uMuend[${Vt}]; uniform float uBlitz[${Vt}]; uniform float uAz; uniform float uQuelle; uniform float uDa;
        uniform float uOben; uniform vec2 uSchwall;
        varying float vS; varying float vX; varying float vR; varying float vHalb; varying float vDuenn; varying float vOben;
        float faser(float a, float s, float lauf, float saat) {                         /* feine Lichtfasern der L\xE4nge nach; sie m\xE4andern leicht und flie\xDFen mit */
          float m = (fbm(vec2(a * .9 + saat, s * .42 - lauf)) - .5) * 3.4;
          return pow(.5 + .5 * cos(a * 6.0 + m + saat), 6.0); }
        void main() {
          float s = vS, R = vR, u = vX / R;
          float da = smoothstep(uFront + .02, uFront - .16, s) * smoothstep(${(ce-.02).toFixed(2)}, ${ce.toFixed(2)} + mix(.55, .2, clamp(uOben * 6.0, 0.0, 1.0)), s) * uDa; if (da <= 0.0) discard;
          float dichte = exp(-u * u), kern = exp(-u * u * 40.0), hof = .04 / (1.0 + u * u * .3);
          /* Fasern, die der L\xE4nge nach flie\xDFen: auf einem gedachten Zylinder, vorn und hinten (keine Spirale: der Winkel bleibt entlang des Stroms gleich);
             kreist die Kamera (uAz), verschieben sich vordere und hintere Fasern gegeneinander wie im Raum */
          float w = clamp(u * .7, -1.6, 1.6), lauf = uZeit * .5 + uFront * .2;                   /* gleichm\xE4\xDFig verteilt: kein heller Rand wie bei einem Glasrohr */
          float vornF = faser(w + uAz, s, lauf, 0.0), hintenF = faser(3.1416 - w + uAz, s, lauf * 1.08, 7.3);
          float hellL = .5 + .9 * rausch(vec2((w + uAz) * 2.0, s * .3 - lauf * 1.25));      /* hellere und dunklere Abschnitte flie\xDFen mit */
          float faeden = (vornF + .55 * hintenF) * hellL;
          float fein = rausch(vec2((w + uAz) * 9.0 + 3.0, s * 1.4 - uZeit * 1.1 - uFront * .35));
          float puls = .82 + .18 * sin(s * 2.1 - uZeit * 1.9 - uFront * .7);
          float kopf = exp(-max(uFront - s, 0.0) * 1.9);
          float blitz = 0.0; for (int j = 0; j < ${Vt}; j++) blitz += uBlitz[j] * exp(-pow((s - uMuend[j]) / .38, 2.0));
          float quelle = .45 + .55 * uQuelle;                                            /* solange sich die Haut zusammenzieht, flie\xDFt ihr Licht erst nach */
          /* N 07.12. nachts: das Licht der Haut wird mitgerissen: ein heller Schwall l\xE4uft von der Haut den Strom hinab bis zum Funken (uSchwall = Ort, St\xE4rke) */
          float schwall = uSchwall.y * exp(-pow((s - uSchwall.x) / .42, 2.0)) * (.85 + .3 * rausch(vec2(w * 3.0, s * 2.0 - uZeit * 2.0)));
          float sl = vOben * clamp(uOben * 8.0, 0.0, 1.0);                               /* N 07.12. nachts: im Schleier oben einzelne F\xE4den statt eines K\xF6rpers (kein Trichter als Gegenstand) */
          float koerper = dichte * (.12 * (1.0 - .8 * sl) + .95 * mix(faeden, pow(faeden, 1.6) * 1.5, sl) * puls * exp(-u * u * .25) + .1 * fein);   /* ein B\xFCndel aus Fasern mit weichem K\xF6rper, nur ein schmaler hei\xDFer Kern */
          float licht = (kern * .55 * (1.0 - .8 * vOben) + koerper) * (1.0 + .8 * kopf + 1.5 * blitz + 2.4 * schwall) * quelle;
          float breit = mix(1.0, pow(vDuenn, .75), .9);                                  /* oben breiter: dasselbe Licht auf mehr Fl\xE4che, also blasser (ein Schleier) */
          vec3 c = (vec3(1.0, .965, .91) * licht + vec3(.78, .87, 1.0) * hof * (1.0 + 1.2 * kopf + 2.0 * blitz + 1.5 * schwall) * quelle) * breit;
          gl_FragColor = vec4(c * da * (1.0 + uPuls * .35) * (1.0 - smoothstep(.75, 1.0, abs(vX) / vHalb)), 1.0); }`},Ae)));return W.frustumCulled=!1,W.renderOrder=6,W.visible=!1,U.add(W),W})(),Ui=vo.material.uniforms,yi=J.linie.map((u,v)=>({text:u,j:v,seite:v%2?-1:1,p:[c(),c(),c(),c()],z:new Kt,blitzZeit:-99,blitz:0,schild:null})),au=(function(){let u=o?56:90,v=Vt*u*2,x=new Float32Array(v),M=new Float32Array(v),I=new Float32Array(v),K=[];for(let $=0,te=0;$<Vt;$++)for(let ge=0;ge<u;ge++)for(let ve=0;ve<2;ve++,te++)x[te]=$,M[te]=ge/(u-1),I[te]=ve?1:-1;for(let $=0;$<Vt;$++)for(let te=0;te<u-1;te++){let ge=($*u+te)*2;K.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let B=new Jt;B.setAttribute("position",new dt(new Float32Array(v*3),3)),B.setAttribute("aJ",new dt(x,1)),B.setAttribute("aT",new dt(M,1)),B.setAttribute("aSeite",new dt(I,1)),B.setIndex(K);let P=$=>yi.map(te=>te.p[$]),W=new Zt(B,new Rt(Object.assign({side:An,uniforms:le(["uFront","uZeit"],{uP0:{value:P(0)},uP1:{value:P(1)},uP2:{value:P(2)},uP3:{value:P(3)},uZ:{value:yi.map($=>$.z)},uBreite:{value:o?.026:.03}}),vertexShader:`uniform vec3 uP0[${Vt}]; uniform vec3 uP1[${Vt}]; uniform vec3 uP2[${Vt}]; uniform vec3 uP3[${Vt}]; uniform vec4 uZ[${Vt}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Ce+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() {
          float kopfT = vZ.x, schwanz = vZ.y, spur = vZ.z, hell = vZ.w, t = vT, u = vX;      /* u: Abstand von der Mitte in Kernradien */
          float ende = 1.0 - smoothstep(.8, 1.0, t);                                       /* geht im Strom auf: kein harter Abschluss an der M\xFCndung (sonst ein heller Kasten \xFCber ihr) */
          float rest = smoothstep(schwanz - .02, schwanz + .16, t) * smoothstep(0.0, .22, t) * hell * ende;
          float lit = smoothstep(kopfT + .004, kopfT - .03, t) * rest;
          float litHof = exp(-max(t - kopfT, 0.0) * vL * 7.0) * step(.001, kopfT) * rest;    /* der Schein um den Kopf l\xE4uft weich voraus (kein gerader Abschnitt quer \xFCber ihn) */
          float spurA = spur * smoothstep(0.0, .3, t) * (t <= kopfT ? 1.0 : exp(-(t - kopfT) * vL * 7.0)) * ende;   /* N 07.12. nachts (Pr\xFCfer: der Schein der Spur war am Kopf quer abgeschnitten, ein dunkler Keil daneben): l\xE4uft vorn weich aus wie litHof */
          if (lit + litHof + spurA <= .001) discard;
          float dichte = exp(-u * u), kern = exp(-u * u * 8.0), hof = .07 / (1.0 + u * u * .4);
          float fl = t * vL - uZeit * .55 - uFront * .25;
          float faden = smoothstep(.35, .95, rausch(vec2(u * .55 + vJ * 7.3, fl * 1.3)));
          float zum = (.5 + .5 * smoothstep(kopfT - .55, kopfT, t)) * (.65 + .7 * pow(rausch(vec2(vJ * 3.1, fl * 1.7)), 2.0));   /* zum Kopf hin heller, Lichtpulse flie\xDFen zur M\xFCndung */
          float kopf = exp(-max(kopfT - t, 0.0) * vL * 3.0) * step(t, kopfT + .004) * (1.0 - smoothstep(.97, 1.0, kopfT));
          float kopfHof = exp(-abs(kopfT - t) * vL * 3.0) * (1.0 - smoothstep(.97, 1.0, kopfT));
          vec3 farbe = mix(vec3(1.0, .93, .84), vec3(.86, .93, 1.0), fract(vJ * .37 + .2));    /* jede Antwort hat ihr eigenes, leicht anderes Wei\xDF */
          vec3 c = farbe * (lit * (kern * .7 + dichte * (.16 + .55 * faden)) * zum * (1.0 + 2.4 * kopf) + litHof * hof * .5 * zum * (1.0 + 2.4 * kopfHof) + spurA * (hof * .75 + dichte * .09));
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},Ae)));return W.frustumCulled=!1,W.renderOrder=6,W.visible=!1,U.add(W),W})();function ou(u,v,x){let M=1-v,[I,K,B,P]=u.p;return x.set(M*M*M*I.x+3*M*M*v*K.x+3*M*v*v*B.x+v*v*v*P.x,M*M*M*I.y+3*M*M*v*K.y+3*M*v*v*B.y+v*v*v*P.y,M*M*M*I.z+3*M*M*v*K.z+3*M*v*v*B.z+v*v*v*P.z)}function S(u){yi.forEach(function(v,x){let M=Rn(x),I=ns(M),K=c(Math.cos(I),0,-Math.sin(I)),B=c(Math.sin(I),0,Math.cos(I)),P=(u?1.05:1.55)+(u?.12:.22)*(x*7%3)/2,W=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][x]*(u?.45:1),$=1.3+.12*(x*5%3),[te,ge,ve,Ee]=v.p;Ee.set(0,-(M-ur),0),te.copy(Ee).addScaledVector(K,v.seite*P).addScaledVector(B,W),te.y+=$,ge.set(te.x*.45,te.y-.1,te.z*.45),ve.copy(Ee),ve.y+=.85})}let z=Mi(),Q=(function(){let u=o?30:46,v=o?84:132,x=new Float32Array((u+1)*v*3),M=[];for(let P=0,W=0;P<=u;P++)for(let $=0;$<v;$++,W++){let te=Math.pow(P/u,1.25)*1.2,ge=$/v*f;x[W*3]=Math.cos(ge)*te,x[W*3+1]=Math.sin(ge)*te}for(let P=0;P<u;P++)for(let W=0;W<v;W++){let $=P*v+W,te=P*v+(W+1)%v;M.push($,$+v,te,te,$+v,te+v)}let I=new Jt;I.setAttribute("position",new dt(x,3)),I.setIndex(M);let K=[];for(let P=0;P<tn.n;P++)K.push(new Kt(0,0,0,-99));let B=new Zt(I,new Rt(Object.assign({side:An,uniforms:le(["uZeit"],{uR:{value:tn.r},uKipp:{value:tn.kipp},uSkala:{value:1},uTiefe:{value:0},uTrichter:{value:1},uMitte:{value:c(0,-ce,0)},uDa:{value:0},uP:{value:K},uWelle:{value:new k(-99,0,0)},uFunke:{value:0},uZu:{value:0}}),vertexShader:`uniform float uR; uniform float uKipp; uniform float uSkala; uniform float uTiefe; uniform float uTrichter; uniform vec3 uMitte;
        varying vec2 vQ; varying vec3 vW;
        void main() { vec2 Q = position.xy * uR, q = Q * uSkala; float tr = exp(-dot(q, q) / (uTrichter * uTrichter));
          vec3 w = uMitte + vec3(q.x, -q.y * sin(uKipp) - uTiefe * tr, q.y * cos(uKipp));
          vQ = Q; vW = w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:Ce+`
        uniform float uR; uniform float uSkala; uniform float uDa; uniform vec4 uP[${tn.n}]; uniform vec3 uWelle; uniform float uFunke; uniform float uZu;
        varying vec2 vQ; varying vec3 vW;
        float glanz(vec2 p, float t) {                                                   /* feine helle Linien wie Licht auf bewegtem Wasser */
          float v = sin(p.x * 3.1 + t * .8 + sin(p.y * 2.3 + t * .55) * 1.4) + sin(p.y * 3.6 - t * .65 + sin(p.x * 2.8 - t * .45) * 1.2)
                  + sin((p.x + p.y) * 2.5 + t * .5 + sin((p.x - p.y) * 3.2 + t * .38) * 1.1);
          return pow(1.0 - abs(v) / 3.0, 9.0); }
        void main() {
          vec2 Q = vQ; float r = length(Q), R = uR;
          float haut = 0.0, welle = 0.0;
          for (int i = 0; i < ${tn.n}; i++) { vec4 P = uP[i]; vec2 d = Q - P.xy; float dd = dot(d, d);
            haut += P.z * (exp(-dd * 1.6) * .6 + exp(-dd * 14.0) * .5);
            float a = uZeit - P.w; if (a > 0.0 && a < 1.6) { float rr = sqrt(dd); welle += exp(-pow((rr - a * .3) / (.018 + a * .025), 2.0)) * exp(-a * 2.6) * P.z; } }   /* kleine Welle, wo ein Punkt gelandet ist */
          haut = 1.0 - exp(-haut * 1.4);                                                 /* wo genug Punkte liegen, ist die Haut geschlossen */
          float rand = 1.0 - smoothstep(R * .55, R * 1.12, r), mitte = exp(-r * r / (R * R * .16));
          float t = uZeit * .5, k = (glanz(Q * 3.4, t) + .5 * glanz(Q * 7.2 + 7.0, t * 1.3)) * (.55 + .9 * rausch(Q * 1.3 + t * .2));
          /* N 07.12. nachts (Pr\xFCfer: Sektglas): Die Haut schrumpft nicht als Scheibe. Ihr Licht flie\xDFt in feinen F\xE4den nach innen ab, der Rand zieht sich dabei
             zerfasert zur\xFCck (jeder Faden ein wenig anders), in der Mitte sammelt sich das Licht und flie\xDFt in den Strom */
          float zieht = smoothstep(.0, .3, uZu), wink = atan(Q.y, Q.x), rest = 1.0 - uZu;
          float faser = .6 * rausch(vec2(wink * 9.0 + 1.3, 1.7)) + .4 * rausch(vec2(wink * 23.0, 4.3));
          float rv = R * 1.15 * rest * (.68 + .64 * faser), bleibt = 1.0 - smoothstep(mix(rv * .4, rv * .05, zieht), rv + .02, r);   /* zum Rand hin immer blasser: Das Licht sammelt sich innen, kein flacher Teller */
          float strahl = pow(rausch(vec2(wink * 38.0, r * 1.3 + uZeit * 1.4 + uZu * 6.0)), 2.0) * 1.1 + pow(rausch(vec2(wink * 71.0 + 3.0, r * 2.1 + uZeit * 2.0 + uZu * 9.0)), 3.0) * .7;   /* feine, lange F\xE4den, die nach innen wandern */
          k = mix(k, k * .55 + strahl * .6, zieht) * (1.0 - .35 * zieht - .3 * uZu);    /* die Wasserfl\xE4che bleibt zu sehen, ihr Licht wird nach innen gek\xE4mmt und wird dabei weniger */
          float bahn = exp(-Q.x * Q.x / (.1 * R * R)) * smoothstep(-.1 * R, .4 * R, Q.y) * (1.0 - smoothstep(.45 * R, 1.05 * R, Q.y));   /* Glitzerweg zu uns hin */
          float age = max(uZeit - uWelle.x, uWelle.z), ringe = 0.0;                    /* N 07.12. nachts: wer z\xFCgig scrollt, treibt die Ringwellen mit (uWelle.z): Sie laufen immer \xFCber die ganze Haut */
          for (int j = 0; j < 4; j++) { float fj = float(j), a = age - fj * .17; if (a <= 0.0) continue;
            float rk = R * (.96 - fj * .19) * (1.0 - exp(-a * 1.8)), amp = (exp(-a * 1.05) * .9 + .32) * (1.0 - fj * .14);
            ringe += exp(-pow((r - rk) / (.03 + .018 * fj + .01 * min(a, 3.0)), 2.0)) * amp; }
          ringe *= uWelle.y;
          vec3 n = normalize(cross(dFdx(vW), dFdy(vW))); float ndv = abs(dot(n, normalize(cameraPosition - vW)));
          float schraeg = clamp(.36 / max(ndv, .2), .7, 1.35) * smoothstep(.025, .14, ndv);   /* schr\xE4g gesehen dichter, wie ein d\xFCnner Film; ganz von der Kante gesehen kein heller Strich (N 07.12. nachts) */
          float licht = haut * rand * (.03 + .07 * mitte + k * (.1 + .24 * mitte + .5 * bahn * uFunke)) + welle * rand * .45 + ringe * rand * (.34 + .26 * mitte) + uFunke * mitte * mitte * .22 * haut;
          licht = licht * bleibt + haut * mitte * mitte * sin(3.1416 * min(uZu * 1.25, 1.0)) * .2;        /* in der Mitte sammelt sich das Licht, bevor es in den Strom flie\xDFt */
          vec3 c = mix(vec3(.8, .88, 1.0), vec3(1.0, .96, .9), mitte) * licht * schraeg;
          gl_FragColor = vec4(c * uDa * (1.0 + (hash(gl_FragCoord.xy) - .5) * .06), 1.0); }`},Ae)));return B.frustumCulled=!1,B.renderOrder=5,B.visible=!1,U.add(B),B.userData.punkte=K,B})(),Y=Q.material.uniforms;function H(u,v,x){let M=Y.uSkala.value,I=u*M,K=v*M,B=Math.exp(-(I*I+K*K)/Math.pow(Y.uTrichter.value,2)),P=tn.kipp;return x.set(I,-ce-K*Math.sin(P)-Y.uTiefe.value*B,K*Math.cos(P))}let _e=[-1,-.9,1.5,1.6],Pe=o?56:96,Le=Pe+tn.n,q=[],Qe=new Jt,ft=new Float32Array(Le*6),tt=new Float32Array(Le*2),Tt=new Float32Array(Le*2),Bt=new Float32Array(Le*2),jt=new Float32Array(Le*2),$t=new Float32Array(Le*2);(function(){let u=J.ideen,v=o?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],x=[.24,.36,.48,.9],M=0,I=0;for(let B=0;B<Pe;B++){let P=(B+p()*.8)/Pe,W=!1,$=.26+.72*P,te,ge,ve;if(W)te=v[B][0],ge=v[B][1],ve=v[B][2];else{let ot=p()*f,St=(.55+.45*p())*(.85+.75*$);te=Math.cos(ot)*St*(o?1:1.3),ge=Math.sin(ot)*St*(o?1.5:1),ge<.12&&(ge=.12+(.12-ge)*.7),ve=_()*1}let Ee=$-.25*p()*p(),Ye=p()*f,ut=Math.acos(p()*2-1),kt=(o?1.35:1.9)+Math.pow(p(),1.15)*(o?1.45:2.8),gt=c(Math.sin(ut)*Math.cos(Ye)*kt*(o?.85:1.25),Math.cos(ut)*kt,Math.sin(ut)*Math.sin(Ye)*kt);gt.y<0&&(gt.y*=.4);let Ct="";q.push({g:$,auf:Math.max(0,$-Ee),reise:W?.14:$>.71?.24+.08*p():.14+.04*p(),ab:c(te,ge,ve),heim:c(),weit:gt,k:p()*100,gr:W?2.3:Ct?1.6:.8+p()*.9,hell:W?2.2:Ct?1.7:.7+p()*.8,text:Ct,versteckt:!W,sicht:0,ort:c(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,haut:!1}),Bt[B*2+1]=1}{let B=7071,P=()=>(B=B*1664525+1013904223>>>0,B/4294967296);for(let W=Pe;W<Le;W++){let $=W-Pe,te=P()*f,ge=Math.acos(P()*2-1),ve=(o?1.35:1.9)+Math.pow(P(),1.15)*(o?1.45:2.8),Ee=c(Math.sin(ge)*Math.cos(te)*ve*(o?.85:1.25),Math.cos(ge)*ve,Math.sin(ge)*Math.sin(te)*ve);Ee.y<0&&(Ee.y*=.4);let Ye=tn.r*.93*Math.sqrt(($+.5)/tn.n),ut=$*2.39996+P()*.5;q.push({g:9,auf:0,reise:.2,ab:c(),heim:c(),weit:Ee,k:P()*100,gr:.8+P()*.8,hell:.75+P()*.7,text:"",versteckt:!0,sicht:0,ort:c(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,haut:!0,hautQ:new be(Math.cos(ut)*Ye,Math.sin(ut)*Ye),hautG:.9+.26*P(),hautL:0,hautZeit:-99}),Bt[W*2+1]=1}}q.forEach(function(B){let P=B.k*.6180339%1;B.geb=d(Math.min(.74*P,.06+1.5*(B.g-B.reise)-.1),0,.74)}),Qe.setAttribute("position",new dt(ft,3).setUsage(es)),Qe.setAttribute("aA",new dt(tt,1).setUsage(es)),Qe.setAttribute("aG",new dt(Tt,1)),Qe.setAttribute("aEnde",new dt(Bt,1)),Qe.setAttribute("aScharf",new dt(jt,1).setUsage(es)),Qe.setAttribute("aZug",new dt($t,1).setUsage(es));for(let B=0;B<Le;B++)Tt[B*2]=Tt[B*2+1]=q[B].gr;let K=new Float32Array(Le*2);for(let B=0;B<Le;B++)K[B*2]=K[B*2+1]=q[B].k;Qe.setAttribute("aK",new dt(K,1))})();let Ut=(function(){let u=M=>new Rt(Object.assign({uniforms:le(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Ce+mt+Yt+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aScharf; attribute float aZug; uniform float uGroesse; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${M?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * aZug"};
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* N: Ferne Ideen werden k\xFChler und blasser wie in dunstiger Luft, nahe w\xE4rmer: So liest das Auge die Tiefe der Karte */
          float fern = smoothstep(4.5, 10.5, tief);
          vFarbe = mix(mix(vec3(1.0, .93, .84), vec3(.88, .93, 1.0), fract(aK * 7.13)), vec3(.72, .83, 1.0), fern * .75 * (1.0 - aScharf)); vA *= 1.0 - .5 * fern * (1.0 - aScharf);
          ${M?"float glut = clamp((aG - 1.05) * 1.4, 0.0, 1.0); vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.0 - aScharf, 6.5 + 7.0 * glut); vGlut = glut; if (aEnde > .5) gl_PointSize = 0.0;":""}
          gl_Position = projectionMatrix * mv; }`,fragmentShader:M?on+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},Ae)),v=new Ts(Qe,u(!0)),x=new Ji(Qe,u(!1));return v.frustumCulled=x.frustumCulled=!1,v.renderOrder=x.renderOrder=7,U.add(v,x),O.ideenGroesse=v.material.uniforms.uGroesse,{punkte:v,striche:x}})(),st=(function(){let u=o?3:5,v=(()=>{let P=5551207;return()=>(P=P*1664525+1013904223>>>0,P/4294967296)})(),x=new Float32Array(u*3),M=new Float32Array(u),I=new Float32Array(u);for(let P=0;P<u;P++)x.set([(P+.5)/u+(v()-.5)*.12,v(),0],P*3),M[P]=1.15+.95*v(),I[P]=v()*100;let K=new Jt;K.setAttribute("position",new dt(x,3)),K.setAttribute("aTief",new dt(M,1)),K.setAttribute("aK",new dt(I,1));let B=new Ts(K,new Rt(Object.assign({uniforms:le(["uZeit","uBildPx","uFokus","uSeit"],{uGroesse:{value:1},uVers:{value:new be},uSicht:{value:0},uFunkeBild:{value:new be}}),vertexShader:Yt+`attribute float aTief; attribute float aK; uniform float uZeit; uniform float uGroesse; uniform vec2 uVers; uniform float uSicht; uniform vec2 uFunkeBild; uniform float uSeit;
        varying float vA; varying vec3 vC;
        void main() {
          float fakt = ((uFokus - aTief) / aTief) / ((uFokus - 2.0) / 2.0);              /* so viel schneller als ein Punkt in Tiefe 2 */
          vec2 b = position.xy * 2.3 - 1.15 + uVers * fakt + vec2(sin(uZeit * .05 + aK), cos(uZeit * .04 + aK * 1.3)) * .03;
          b = mod(b + 1.15, 2.3) - 1.15;                                                    /* aus dem Bild hinaus, auf der anderen Seite wieder herein */
          vec2 q = b - uFunkeBild; q.x *= uSeit;
          vA = uSicht * (1.0 - smoothstep(.92, 1.12, abs(b.x))) * (1.0 - smoothstep(.9, 1.1, abs(b.y))) * smoothstep(.2, .5, length(q)) * (.55 + .45 * fract(aK * 5.3));
          vC = mix(vec3(1.0, .9, .78), vec3(.78, .87, 1.0), fract(aK * 3.7));
          vA *= 2.0 * punktFlaeche(uGroesse * 1.1 / aTief, aTief, 1.0, 5.0);
          gl_Position = vec4(b, .1, 1.0); }`,fragmentShader:on+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Ae)));return B.frustumCulled=!1,B.renderOrder=7,B.visible=!1,U.add(B),O.nahGroesse=B.material.uniforms.uGroesse,B})(),hn=c(),zt=c(),Hn=!1;(function(){let u=o?3200:8200,v=new Float32Array(u*3),x=new Float32Array(u),M=new Float32Array(u),I=new Float32Array(u);for(let P=0;P<u;P++){let W=j-12+p()*(ee-j+26),$=W<3,te=($?5.2:5)+Math.pow(p(),.65)*17,ge=p()*f;$&&Math.sin(ge)*te>1.2&&(ge=-ge),v.set([Math.cos(ge)*te+it*h(1,9,W),-W,Math.sin(ge)*te],P*3),x[P]=p()*100,M[P]=(.2+p()*.42)*(1+1.6*h(0,ee,W)),I[P]=W<0?0:h(0,20,W)*(p()<.55?1:0)}let K=new Jt;K.setAttribute("position",new dt(v,3)),K.setAttribute("aK",new dt(x,1)),K.setAttribute("aH",new dt(M,1)),K.setAttribute("aF",new dt(I,1));let B=new Ts(K,new Rt(Object.assign({uniforms:le(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Ce+mt+Yt+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; varying vec3 vC; varying float vA;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .21 + aK), sin(uZeit * .17 + aK * 1.7), cos(uZeit * .19 + aK * 2.3)) * .14;
          float r0, r1; vec3 st = stoss(p, uWelle0, 9.0, r0) * 1.6; stoss(p, uWelle1, 7.0, r1); p += st;       /* der Sto\xDF des Brechens schiebt sie; ein Klick l\xE4sst sie nur aufleuchten */
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .1 * (-mv.z) * uTanH;
          float da = smoothstep(-position.y - 6.0, -position.y + 1.0, uFront);
          float funkeln = .5 + .5 * sin(uZeit * (.7 + fract(aK) * 1.9) + aK * 6.0);
          vA = aH * (.32 + .68 * da) * funkeln * (1.0 + 3.0 * nah + 4.0 * r0 + 2.0 * r1 + uPuls * .7) * smoothstep(.3, 1.8, -mv.z) * exp(-max(-mv.z - 8.0, 0.0) * .035);
          vC = mix(mix(vec3(.74, .8, 1.0), vec3(1.0, .9, .8), step(.78, fract(aK * 3.17)) * .6), mix(spektrum(fract(aK * .37)), vec3(1.0), .35), max(aF * da, r0));   /* H 07.12.: einzelne Sterne eine Spur w\xE4rmer */
          vA *= 1.15 * punktFlaeche(min(uGroesse * (.6 + fract(aK * 7.3) * .9) * (1.0 + nah * .9 + r0) / max(-mv.z, .3), uGroesse * .42), -mv.z, 1.0, 4.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:on+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Ae)));B.frustumCulled=!1,B.renderOrder=1,U.add(B),O.leereGroesse=B.material.uniforms.uGroesse})();function Mi(){let u=new Zt(new xi(1,1),new Rt(Object.assign({uniforms:{uZeit:O.uZeit,uSp:O.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new be(9,0)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Ce+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; varying vec2 vUv;
        void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
          float flack = 1.0 + (rausch(vec2(uZeit * 12.0, 1.7)) - .5) * .8 * uUnruhe + (rausch(vec2(uZeit * 2.3, 9.1)) - .5) * .35 * uUnruhe + uGlimm;
          float kern = smoothstep(uKern + .9, uKern - .9, d);
          float hof = exp(-d / (uHof * .26)) * .62 + exp(-d * d / (uHof * uHof * .5)) * .07;      /* spitz zur Mitte hin: gl\xFChender Punkt, kein Ball */
          float licht = kern * mix(1.7, .9, uFlach) + hof * flack * (1.0 - uFlach);
          float spl = 0.0;                                                                 /* Splitter: uSplit = (Alter in Sekunden, Zufallswert) */
          if (uSplit.x < .38) { float a = uSplit.x / .38;
            for (int i = 0; i < 5; i++) { float fi = float(i); float w = hash(vec2(uSplit.y, fi + .3)) * 6.2832; vec2 r = vec2(cos(w), sin(w));
              float lang = dot(q, r), quer = abs(q.x * r.y - q.y * r.x), weite = 10.0 + 18.0 * hash(vec2(fi + 2.1, uSplit.y));
              float kopf = uKern + 3.0 + weite * (1.0 - (1.0 - a) * (1.0 - a));
              spl += smoothstep(1.0, .2, quer) * smoothstep(kopf + .8, kopf - .8, lang) * smoothstep(kopf - 5.0 - weite * .3, kopf, lang) * (1.0 - a) * step(fi, 2.5 + 2.5 * hash(vec2(uSplit.y, 7.7))); } }
          vec3 farbe = vec3(1.0, .97, .92) * (licht + spl * 1.3 * (1.0 - uFlach));
          if (uBunt > 0.0) {                                                               /* D: der Schlussfunke tr\xE4gt alle Farben (wie in Konzept C): ein Kranz, der langsam uml\xE4uft */
            float w = atan(q.y, q.x); float kranz = pow(rausch(vec2(cos(w), sin(w)) * 3.0 + uZeit * .12), 4.0) * exp(-d / (uHof * .55)) * 2.2;
            farbe += spektrum(fract(w / 6.2832 + uZeit * .03)) * (kranz * 1.6 + exp(-pow((d - uHof * .75) / (uHof * .16), 2.0)) * .3) * uBunt; }
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Ae)));return u.frustumCulled=!1,u.renderOrder=9,U.add(u),u}function En(u,v,x,M,I){let K=u.material.uniforms,B=2*(M*3.2+36);K.uKern.value=x,K.uHof.value=M,K.uPx.value=B,u.position.copy(v),u.scale.setScalar(B*I)}let Fi=Mi(),qt=Mi(),Fn=c(it,-ee,0),ln=1,sn=new Ci;sn.position.set(E.z,-E.x,0);let cn=V(G).map(u=>new be(u[1]-E.z,-(u[0]-E.x))),hr=(function(){let u=new Wr(cn),v=new Ja(u,{depth:2*ln-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return v.translate(0,0,-ln+.07),v.computeVertexNormals(),v})(),bi=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,lu=new gn(4,4,{type:zn,depthBuffer:!1}),Ds=new Rt({transparent:!0,depthWrite:!1,depthTest:!1,side:vi,uniforms:{tHinter:{value:lu.texture},uAufl:{value:new be(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new k},uZeit:O.uZeit,uSp:O.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ce+bi+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Mf=new Rt(Object.assign({side:Tn,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:bi+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},Ae)),ia=new Zt(hr,Ds),cu=new Zt(hr,Mf);ia.renderOrder=12,cu.renderOrder=8;let sa=(function(){let u=[],v=[],x=[];for(let P=0;P<3;P++){let W=cn[P],$=cn[(P+1)%3];x.push([W.x,W.y,ln,$.x,$.y,ln])}for(let P=0;P<3;P++){let W=cn[P];x.push([W.x,W.y,ln,W.x,W.y,-ln])}for(let P=0;P<3;P++){let W=cn[P],$=cn[(P+1)%3];x.push([W.x,W.y,-ln,$.x,$.y,-ln])}let M=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],I=[.18,.36,.54,.7,.7,.7,.82,.91,1];x.forEach((P,W)=>{let $=W<3?M[W]:W<6?.54:[.7,.8,.9][W-6],te=W<3?I[W]:W<6?.7:[.8,.9,1][W-6];u.push(...P),v.push($,te)});let K=new Jt;K.setAttribute("position",new an(u,3)),K.setAttribute("aL",new an(v,1));let B=new Ji(K,new Rt(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},Ae)));return B.renderOrder=13,B})();sn.add(cu,ia,sa),U.add(sn);let fr=new Jt,uu=new Float32Array((X+1)*2*3),hu=new Float32Array((X+1)*2*3),fu=new Float32Array((X+1)*2),xo=new vt;{let u=[];for(let v=0;v<X;v++){let x=v*2;u.push(x,x+1,x+2,x+1,x+3,x+2)}fr.setIndex(u);for(let v=0;v<=X;v++)g((v-.5)/(X-1),xo).lerp(m,.35),hu.set([1,.97,.92],v*6),hu.set([xo.r,xo.g,xo.b],v*6+3),fu[v*2]=0,fu[v*2+1]=1}fr.setAttribute("position",new dt(uu,3).setUsage(es)),fr.setAttribute("color",new dt(hu,3)),fr.setAttribute("aD",new dt(fu,1));let ra=new Zt(fr,new Rt(Object.assign({side:An,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:O.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},Ae)));ra.frustumCulled=!1,ra.renderOrder=10,U.add(ra);function bf(u){for(let x=0;x<=X;x++){let M=u[Math.min(x,X-1)],I=u[Math.max(x-1,0)],K=(x/X-.5)*2*.07;uu.set([M.ein[1]+K,-M.ein[0],0],x*6);let B=(M.aus[1]+I.aus[1])/2,P=-(M.aus[0]+I.aus[0])/2,W=x===0?M.aus[1]-(u[1].aus[1]-M.aus[1])*.5:x===X?I.aus[1]+(I.aus[1]-u[X-2].aus[1])*.5:B,$=x===0?-M.aus[0]+(u[1].aus[0]-M.aus[0])*.5:x===X?-I.aus[0]-(I.aus[0]-u[X-2].aus[0])*.5:P;uu.set([W,$,0],x*6+3)}fr.attributes.position.needsUpdate=!0}bf(pe),Ds.uniforms.uEin.value.set(pe[0].ein[1],-pe[0].ein[0],0);let is=c((pe[0].aus[1]+pe[X-1].aus[1])/2,-(pe[0].aus[0]+pe[X-1].aus[0])/2,0),Ni=new Zt(new xi(15,15),new Rt(Object.assign({uniforms:{uZeit:O.uZeit,uSp:O.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Ce+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},Ae)));Ni.position.copy(is),Ni.frustumCulled=!1,Ni.renderOrder=14,U.add(Ni);let Si=new Zt(new xi(56,56),new Rt(Object.assign({side:An,uniforms:{uSp:O.uSp,uZeit:O.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ce+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},Ae)));Si.position.copy(is),Si.frustumCulled=!1,Si.renderOrder=14,U.add(Si);let Sf=[ia,Ni,Si];function vm(u){let v=[];for(let x=0;x<X;x++)v.push(N(u,L(Je(x)))||pe[x]);qe(v,C),ht.needsUpdate=!0,Ze.needsUpdate=!0,bf(v)}let xm=new eo;function du(u){let v=xm.load(u);return v.colorSpace=wn,v.anisotropy=4,v}let _o=new Vr(new Uint8Array([6,7,10,255]),1,1);_o.needsUpdate=!0,he.forEach(function(u){let v=new Ci;v.position.set(it,-u.s,0),U.add(v);let x=new Zt(new xi(u.b,u.h),new Rt({transparent:!0,depthWrite:!1,depthTest:!1,blending:jl,blendSrc:ec,blendDst:Or,uniforms:{uBild:{value:_o},uBild2:{value:_o},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:O.uZeit,uSp:O.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ce+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));x.renderOrder=15,x.frustumCulled=!1;let M=new Zt(new xi(u.b+5,u.h+5),new Rt(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:u.farbe},uB:{value:new be(u.b/(u.b+5),u.h/(u.h+5))},uZeit:O.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},Ae)));M.position.z=-.08,M.renderOrder=2,M.frustumCulled=!1,v.add(M,x);let I=new Zt(Si.geometry,Si.material.clone());I.position.z=-.12,I.renderOrder=14,I.frustumCulled=!1,I.visible=!1,v.add(I),u.ring=I,u.moment=-99,u.gruppe=v,u.flaeche=x.material.uniforms,u.schein=M.material.uniforms,u.auf=0,u.fern=0,u.fertig=!1});let wf=["hero",1,2,4,5].map(u=>"/assets/img/ref-eh-"+u+".webp"),dr=[],yo=0,Mo=0,_m=du(wf[0]);he[0].flaeche.uBild.value=_m;let ym=du("/assets/img/ref-golf-film.webp");he[1].flaeche.uBild.value=ym;let Nn=null,aa=null;function Mm(){Nn||(Nn=document.createElement("video"),Nn.muted=!0,Nn.loop=!0,Nn.playsInline=!0,Nn.setAttribute("playsinline",""),Nn.preload="auto",Nn.src="/assets/img/ref-golf-film.mp4",Nn.addEventListener("playing",function(){aa||(aa=new Ha(Nn),aa.colorSpace=wn,he[1].flaeche.uBild2.value=aa)}))}let bm=new gn(4,4,{type:zn,samples:o?0:4}),pr=new iu(Et,bm);pr.addPass(new su(U,re));let ss=new ta(new be(256,256),.5,.6,.78);pr.addPass(ss),(function(){let u=[1.36,2.45,3.53,4.6,5.7];ss.separableBlurMaterials.forEach(v=>v.dispose()),ss.separableBlurMaterials=u.map(function(v){let x=Math.ceil(v*3)+1,M=ss.getSeperableBlurMaterial(x),I=[];for(let K=0;K<x;K++)I.push(Math.exp(-.5*K*K/(v*v)));return M.uniforms.gaussianCoefficients.value=I,M}),ss.threshold=.6,ss.highPassUniforms.smoothWidth.value=.38})(),Et.toneMapping=Zr,Et.toneMappingExposure=1,pr.addPass(new ru);let pu=new ea({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float z(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + uZeit) * 43758.5453); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; c += (z(vUv * 900.0) - .5) * .024; gl_FragColor = vec4(c, 1.0); }`});pr.addPass(pu);let At=(function(){let u=null,v,x,M,I,K=[],B,P,W=!1,$=!1,te=!1,ge=0,ve=0,Ee=0,Ye=0,ut=1.5;try{W=sessionStorage.getItem("lw-ton")==="aus"}catch{}let kt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],gt=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Ct=.55,ot=0,St=()=>W||te?0:Ct*(1-.8*ge)*(1-.85*ot);function _t(Ie,Xe){let Ve=Math.floor(u.sampleRate*Ie),et=u.createBuffer(2,Ve,u.sampleRate);for(let ke=0;ke<2;ke++){let se=et.getChannelData(ke);for(let ze=0;ze<Ve;ze++)se[ze]=(Math.random()*2-1)*(Xe?Math.pow(1-ze/Ve,Xe):1)}return et}function dn(){let Ie=window.AudioContext||window.webkitAudioContext;if(!Ie)return!1;u=new Ie,v=u.createGain(),v.gain.value=0;let Xe=u.createDynamicsCompressor();Xe.threshold.value=-16,Xe.ratio.value=4,Xe.attack.value=.01,Xe.release.value=.3,I=u.createAnalyser(),I.fftSize=1024,v.connect(Xe),Xe.connect(I),I.connect(u.destination),M=u.createConvolver(),M.buffer=_t(3.8,2.6);let Ve=u.createGain();Ve.gain.value=.6,M.connect(Ve),Ve.connect(v),x=u.createBiquadFilter(),x.type="lowpass",x.frequency.value=230,x.Q.value=.5,x.connect(v),x.connect(M),kt[0].forEach(function(ke,se){let ze=u.createGain();ze.gain.value=0,ze.connect(x);let bt=[-7,6].map(function(un){let bn=u.createOscillator();return bn.type="sawtooth",bn.frequency.value=ke,bn.detune.value=un+(se-2)*1.5,bn.connect(ze),bn.start(),bn}),Gt=u.createOscillator(),Wt=u.createGain();Gt.frequency.value=.05+se*.023,Wt.gain.value=.012,Gt.connect(Wt),Wt.connect(ze.gain),Gt.start(),K.push({g:ze,os:bt})});let et=u.createBufferSource();return et.buffer=_t(2,0),et.loop=!0,P=u.createBiquadFilter(),P.type="bandpass",P.frequency.value=500,P.Q.value=.7,B=u.createGain(),B.gain.value=0,et.connect(P),P.connect(B),B.connect(v),B.connect(M),et.start(),!0}function Ot(Ie,Xe,Ve,et){if(!$||W)return;let ke=u.currentTime+(Ve||0),se=et||2.4,ze=u.createGain();ze.gain.setValueAtTime(0,ke),ze.gain.linearRampToValueAtTime(Xe,ke+.008),ze.gain.exponentialRampToValueAtTime(1e-4,ke+se);let bt=u.createOscillator();bt.type="sine",bt.frequency.value=Ie,bt.connect(ze);let Gt=u.createOscillator(),Wt=u.createGain();Gt.type="sine",Gt.frequency.value=Ie*2.76,Wt.gain.value=.22,Gt.connect(Wt),Wt.connect(ze);let un=ze;if(u.createStereoPanner){let Ai=u.createStereoPanner();Ai.pan.value=Math.random()*1.4-.7,ze.connect(Ai),un=Ai}let bn=u.createGain();bn.gain.value=.45,un.connect(bn),bn.connect(v),un.connect(M),bt.start(ke),Gt.start(ke),bt.stop(ke+se+.1),Gt.stop(ke+se+.1)}function On(){if(!u)return;let Ie=u.currentTime,Xe=[.17,.13,.1*ve,.085*ve,.07*ve];K.forEach((Ve,et)=>{Ve.g.gain.setTargetAtTime(Xe[et],Ie,1.4)}),x.frequency.setTargetAtTime(230+2500*Math.pow(ve,1.4),Ie,1)}function Te(){if(W||!u&&!dn())return!1;if(u.state==="suspended"&&u.resume(),!$){$=!0,v.gain.setTargetAtTime(St(),u.currentTime,.9),On();try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}return{start:Te,laeuft:()=>$&&!W,aus:()=>W,schalte(){W=!W;try{sessionStorage.setItem("lw-ton",W?"aus":"an")}catch{}return W?(u&&v.gain.setTargetAtTime(0,u.currentTime,.15),$=!1):Te(),!W},takt(Ie,Xe,Ve,et,ke){if(!$||W)return;let se=u.currentTime;Math.abs((ke||0)-ge)>.02&&(ge=ke||0,te||v.gain.setTargetAtTime(St(),se,2.2));let ze=et?(.35+.65*h(ue+.005,.62,Xe))*(1-.72*h(.84,.97,Xe)):0;Math.abs(ze-ve)>.02&&(ve=ze,On());let bt=Math.min(1,Math.abs(Ve)*9);if(B.gain.setTargetAtTime(bt*.16,se,.12),P.frequency.setTargetAtTime(350+bt*1500,se,.2),Ye+=Ie,Ye>13&&(Ye=0,Ee=(Ee+1)%kt.length,K.forEach((Gt,Wt)=>Gt.os.forEach(un=>un.frequency.setTargetAtTime(kt[Ee][Wt],se,1.3)))),ut-=Ie*(1+bt*2),ut<=0){ut=((et?.7:1.8)+Math.random()*(et?1.9:3.2))*(1+2.5*ge);let Gt=et?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);Ot(gt[Gt]*(Ee===1?.943874:1),(et?.05:.035)*(1-.5*ge),0,3)}},ereignis(Ie,Xe){if(!$||W)return;let Ve=u.currentTime;if(Ie==="bruch"){let et=u.createOscillator(),ke=u.createGain();et.type="sine",et.frequency.setValueAtTime(96,Ve),et.frequency.exponentialRampToValueAtTime(30,Ve+1.5),ke.gain.setValueAtTime(.9,Ve),ke.gain.exponentialRampToValueAtTime(1e-4,Ve+2),et.connect(ke),ke.connect(v),et.start(Ve),et.stop(Ve+2.1);let se=u.createBufferSource(),ze=u.createBiquadFilter(),bt=u.createGain();se.buffer=_t(1.6,1.5),ze.type="lowpass",ze.frequency.setValueAtTime(8e3,Ve),ze.frequency.exponentialRampToValueAtTime(160,Ve+1.4),bt.gain.value=.4,se.connect(ze),ze.connect(bt),bt.connect(v),bt.connect(M),se.start(Ve),[587.33,880,1174.66,1318.51,1396.91,2093,2349.32].forEach((Gt,Wt)=>Ot(Gt,.11,.03+Wt*.07,4.5)),ve=.5,On()}else if(Ie==="werk"){let et=u.createOscillator(),ke=u.createGain();et.type="sine",et.frequency.setValueAtTime(110,Ve),et.frequency.exponentialRampToValueAtTime(41,Ve+1.2),ke.gain.setValueAtTime(.55,Ve),ke.gain.exponentialRampToValueAtTime(1e-4,Ve+1.6),et.connect(ke),ke.connect(v),et.start(Ve),et.stop(Ve+1.7);let se=u.createBufferSource(),ze=u.createBiquadFilter(),bt=u.createGain();se.buffer=_t(1.3,1.8),ze.type="lowpass",ze.frequency.setValueAtTime(400,Ve),ze.frequency.exponentialRampToValueAtTime(5200,Ve+.5),bt.gain.value=.16,se.connect(ze),ze.connect(bt),bt.connect(v),bt.connect(M),se.start(Ve),(Xe?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((Gt,Wt)=>Ot(Gt,.1-Wt*.012,.04+Wt*.09,4.2))}else if(Ie==="eintauchen"){let et=u.createOscillator(),ke=u.createGain();et.type="sine",et.frequency.setValueAtTime(320,Ve),et.frequency.exponentialRampToValueAtTime(96,Ve+.75),ke.gain.setValueAtTime(1e-4,Ve),ke.gain.exponentialRampToValueAtTime(.2,Ve+.04),ke.gain.exponentialRampToValueAtTime(1e-4,Ve+1.5),et.connect(ke),ke.connect(v),ke.connect(M),et.start(Ve),et.stop(Ve+1.6);let se=u.createBufferSource(),ze=u.createBiquadFilter(),bt=u.createGain();se.buffer=_t(1.8,2.4),ze.type="lowpass",ze.Q.value=1.5,ze.frequency.setValueAtTime(2400,Ve),ze.frequency.exponentialRampToValueAtTime(180,Ve+1.4),bt.gain.value=.1,se.connect(ze),ze.connect(bt),bt.connect(v),bt.connect(M),se.start(Ve),[783.99,698.46,587.33,523.25].forEach((Gt,Wt)=>Ot(Gt,.03-Wt*.005,.32+Wt*.3,3))}else if(Ie==="muendung"){let et=gt[2+Xe%8];Ot(et,.05,0,3.4),Ot(et*1.5,.018,.06,2.6);let ke=u.createOscillator(),se=u.createGain();ke.type="sine",ke.frequency.value=et/4,se.gain.setValueAtTime(1e-4,Ve),se.gain.exponentialRampToValueAtTime(.07,Ve+.12),se.gain.exponentialRampToValueAtTime(1e-4,Ve+1.6),ke.connect(se),se.connect(v),ke.start(Ve),ke.stop(Ve+1.7)}else if(Ie==="zuenden")Ot(1174.66,.11,0,3.6),Ot(2349.32,.035,.015,2.2),Ot(1760,.045,.11,3.2);else if(Ie==="welle")Ot(gt[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(Ie==="tipp")Ot(gt[4+Xe%9],.016,0,.8);else if(Ie==="funke")Ot(1174.66,.09,0,3),Ot(1760,.06,.12,3.4);else if(Ie==="feld")Ot(1174.66,.045,0,2.6),Ot(1760,.03,.12,2.8);else if(Ie==="bahn")Ot(gt[2+Xe%7],.04,0,2.2);else if(Ie==="idee")Ot(gt[[4,6,7,9,5][Xe%5]],.026,0,1.5);else if(Ie==="wunsch"){let et=gt[[4,6,5,7][Xe%4]];Ot(et,.048,0,3.2),Ot(et*1.5,.02,.07,2.6)}},ducke(Ie){te=Ie,u&&$&&v.gain.setTargetAtTime(St(),u.currentTime,Ie?.25:.8)},pegel(){if(!I)return 0;let Ie=new Float32Array(I.fftSize);I.getFloatTimeDomainData(Ie);let Xe=0;for(let Ve=0;Ve<Ie.length;Ve++)Xe+=Ie[Ve]*Ie[Ve];return Math.sqrt(Xe/Ie.length)},zustand(){return u?u.state:"keiner"},leiser(){return ge},stille(Ie){Math.abs(Ie-ot)<.01||(ot=Ie,u&&$&&!te&&v.gain.setTargetAtTime(St(),u.currentTime,.6))},stilleWert(){return ot}}})();function Bi(u){let v=u.length,x=[];for(let M=0;M<v;M++){let I=u[Math.max(0,M-1)],K=u[Math.min(v-1,M+1)],B=(K[1]-I[1])/(K[0]-I[0]);if(M>0&&M<v-1){let P=(u[M][1]-I[1])/(u[M][0]-I[0]),W=(K[1]-u[M][1])/(K[0]-u[M][0]);B=P*W<=0?0:Math.sign(P)*Math.min(Math.abs(B),3*Math.abs(P),3*Math.abs(W))}x.push(B)}return function(M){let I=0;for(;I<v-2&&M>u[I+1][0];)I++;let K=u[I],B=u[I+1],P=B[0]-K[0],W=d((M-K[0])/P,0,1),$=W*W,te=$*W;return(2*te-3*$+1)*K[1]+(te-2*$+W)*P*x[I]+(-2*te+3*$)*B[1]+(te-$)*P*x[I+1]}}let Sm=1.35,Ef=1,Tf=.25,mu=[5,5],gu=null,oa=null,Af=null,Rf=null,Cf=null,Pf=null,If=null,Lf=null,Df=null,mr=45,wm=112;function Em(){let u=re.aspect,v=Math.tan(mr*Math.PI/360),x=u<.8;mu=he.map(Ye=>Math.max(Ye.b/((x?.94:.7)*2*v*u),Ye.h/(.62*2*v)));let[M,I]=he,K=mu,B=ee,P=w,W=x?1.25:1;oa=Bi([[0,j],[P.auftakt,j+.1],[P.ideen[0],Re],[.106,Re+(He-Re)*.205],[.13,Re+(He-Re)*.494],[.152,Re+(He-Re)*.759],[P.ideen[1],He],[P.marke,ce+.15],[.2,ce+.9],[P.linie,-5],[.32,-2.3],[.347,-1.15],[P.eintritt,Fe-.05],[P.bruch,0],[.378,3.4],[.392,5.2],[P.faecher,7.6],[P.lenken[0],Oe],[P.lenken[1],$e],[P.bahnen,$e+2.2],[.62,M.oben_s-2.8],[P.werk1[0],M.oben_s],[P.werk1[1],M.unten_s+.4],[P.werk1[2],M.unten_s+1.3],[P.andere,M.unten_s+4.8],[.762,I.oben_s-3.85],[P.werk2[0],I.oben_s],[P.werk2[1],I.unten_s+.4],[P.werk2[2],I.unten_s+1.3],[.875,I.unten_s+5],[.915,B-2.5],[P.schluss,B],[.945,B+1.5],[1,B+3]]);let $=x?.74:1,te=[[0,.05,4.4],[P.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.155,.03,6.4],[.176,0,5.6],[.19,.01,5.35],[.2,.11,5.4],[.211,.165,5.4],[.2667,.12,5.4],[.2862,0,5.6]].map(Ye=>[Ye[0],oa(Ye[0])-Ye[1]*2*Ye[2]*$*v,Ye[2]*$]),ge=Ye=>[Ye,oa(Ye)-Sm];gu=Bi(te.map(Ye=>[Ye[0],Ye[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],ge(.408),ge(P.faecher),ge(P.lenken[0]),ge(P.lenken[1]),ge(P.bahnen),ge(.62),[.638,M.s-2.9],[P.werk1[1],M.s-.12],[P.werk1[2],M.s+.45],ge(P.andere),ge(.762),[.779,I.s-3],[P.werk2[1],I.s-.12],[P.werk2[2],I.s+.45],ge(.875),[.915,B-3.2],[.935,B-.1],[1,B]]));let ve=x?(6*Nt+1.6)/(2*v*u):Math.max(d(innerHeight/(224*v)*.93,6.4,9.2),4.9/(v*u)),Ee=6.2;wm=x?0:112,Af=Bi(te.map(Ye=>[Ye[1],Ye[2]]).concat([[-3.3,6.3*$],[-1.6,(x?5.3:6)*W],[-.4,(x?5.35:5.45)*W],[1.5,5.6*W],[4.2,ve*.94],[6.5,ve],[M.s-6.2,ve],[M.s-1.6,K[0]],[M.s+.8,K[0]],[M.s+5.5,ve],[I.s-6.5,ve],[I.s-1.6,K[1]],[I.s+.8,K[1]],[B-2,Ee],[B,Ee]])),Rf=Bi([[j-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[B,0]]),Cf=Bi([[j-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[M.s-5.5,.5],[M.s-1.2,0],[M.s+.8,0],[M.s+4.5,.5],[I.s-5.5,.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,.5],[B-6,.5],[B-1,0],[B,0]]),Pf=Bi([[j-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[M.s-5.5,1.5],[M.s-1.2,0],[M.s+.8,0],[M.s+4.5,1.5],[I.s-5.5,1.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,1.5],[B-6,1.5],[B-1,0],[B,0]]),Ho=xd(),If=Bi([[j-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,it],[B,it]]),Lf=Bi([[j-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,it],[B,it]]),Df=Bi([[j-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[M.s-4,.42],[M.s-1.2,.24],[M.s+.8,.24],[M.s+5,.42],[I.s-4,.42],[I.s-1.2,.24],[I.s+.8,.24],[I.s+5,.42],[B-3,.4],[B-.5,.17],[B,.17]]),Tf=.04*2*4.5*$*v*u,Ef=$,S(x),Bm()}let li=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(u=>{let v=u.getAttribute("data-lw-st").split(",");return{el:u,von:+v[0],bis:+v[1],ort:u.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(u.querySelectorAll("[data-lw-ab]")).map(x=>({el:x,ab:+x.getAttribute("data-lw-ab")})),bleibt:u.querySelector(".lw-bleibt")}}),Uf=li.find(u=>u.ort==="anfrage"),bo=Uf?Uf.von:.935;function Ff(u){let v=li.length?li[0].ort:"";return li.forEach(x=>{x.ort&&u>=x.von-.004&&(v=x.ort)}),v}let Nf=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),gr=e.querySelector(".lw-weg");function vu(){return Math.max(1,(gr?gr.offsetHeight:i.scrollHeight)-innerHeight)}let xu=[.34,.52];function Tm(u,v){let x=innerHeight;li.forEach((M,I)=>{let K=1/ua(M.von),B=1/ua(M.bis),P=M.von<=0?1:h(M.von-.004*K,M.von+.012*K,u),W=M.bis>=1?1:1-h(M.bis-.012*B,M.bis+.004*B,u),$=Math.min(P,W),te=!M.bleibt||u<=M.bis?0:u<M.bis+.06?(ha(u)-ha(M.bis))*vu()/x:9;if($<=0&&M.sicht===0&&!(te>0&&te<xu[1]))return;let ge=$;if(M.bleibt){let Ee=1-h(xu[0],xu[1],te),Ye=Math.min(P,Ee);ge=Math.max($,Ye);let ut=ge>.001?$/ge:0;M.el.style.setProperty("--lw-rest",ut.toFixed(3)),M.el.style.setProperty("--lw-glanz",d((Ye-$)*1.4,0,1).toFixed(3))}M.sicht=ge,M.el.style.opacity=ge.toFixed(3);let ve=I===0?-h(0,w.auftakt*1.12,u)*.12*x:(W-P)*.07*x+((M.von+M.bis)/2-u)*60;M.el.style.transform="translate3d("+(M.ort==="anfrage"?0:-v*9).toFixed(1)+"px,"+ve.toFixed(1)+"px,0)",M.el.classList.toggle("lw-da",$>.6),M.spaet.forEach(Ee=>{Ee.el.style.opacity=(h(Ee.ab,Ee.ab+.014/ua(Ee.ab),u)*(M.bleibt&&ge>.001?$/ge:1)).toFixed(3)})}),Nf.forEach(M=>{let I=+M.getAttribute("data-lw-sprung");M.setAttribute("aria-current",Math.abs(u-I)<.06?"true":"false")})}function So(u,v){window.scrollTo({top:ha(u)*vu(),behavior:v?"auto":"smooth"})}li.forEach((u,v)=>{u.el.addEventListener("focusin",function(){u.el.classList.contains("lw-da")||So(v===0?0:(u.von+u.bis)/2,!0)})}),Nf.forEach(u=>{u.addEventListener("click",function(){So(+u.getAttribute("data-lw-sprung"))})});let Bf=document.querySelector("#menue [data-kontakt]");Bf&&Bf.addEventListener("click",function(u){u.preventDefault(),So(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(u=>{u.addEventListener("click",function(){let v=Ff(Math.max(0,It));u.href=u.getAttribute("href").split("#")[0]+(v&&v!=="anfang"?"#zu="+v:"")})});let la=e.querySelector(".lw-weiter"),_u=la?la.querySelector("span"):null,Of=performance.now(),yu=!1,Mu=0,Ly=e.querySelector(".lw-start"),wi=null;function rs(){let u=At.laeuft();i.classList.toggle("lw-ton-an",u),wi&&(wi.setAttribute("aria-pressed",u?"true":"false"),wi.setAttribute("aria-label",u?"Musik ausschalten":"Musik einschalten"),wi.title=u?"Musik aus":"Musik an")}function bu(){i.classList.add("lw-gewaehlt"),Mu=performance.now()+6e3}(function(){let u=document.querySelector(".kopf-rechts");u&&(wi=document.createElement("button"),wi.type="button",wi.className="rund lw-ton",wi.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',u.insertBefore(wi,u.firstChild),wi.addEventListener("click",function(){At.laeuft()||At.aus()?At.schalte():At.start(),rs(),bu()}));let v=e.querySelector("[data-lw-los]"),x=e.querySelector("[data-lw-leise]");v&&v.addEventListener("click",function(){At.aus()?At.schalte():At.start(),rs(),bu(),At.ereignis("funke"),O.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),x&&x.addEventListener("click",function(){At.aus()||At.schalte(),rs(),bu()});let M="";try{M=sessionStorage.getItem("lw-ton")||""}catch{}if(M&&i.classList.add("lw-gewaehlt"),M==="an"){At.start();let I=function(){At.start(),rs(),window.removeEventListener("pointerdown",I,!0),window.removeEventListener("keydown",I,!0)};window.addEventListener("pointerdown",I,!0),window.addEventListener("keydown",I,!0)}rs()})();let Su=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),mn=e.querySelector(".lw-live"),wu=mn?mn.querySelector("iframe"):null,Am=mn?mn.querySelector("[data-lw-live-name]"):null,Rm=mn?mn.querySelector("[data-lw-live-neu]"):null,ti=!1;function zf(u){let v=he[u],x=Su[u];if(!mn||ti)return;let M=x.getBoundingClientRect();mn.style.setProperty("--x",M.left+"px"),mn.style.setProperty("--y",M.top+"px"),mn.style.setProperty("--w",M.width+"px"),mn.style.setProperty("--h",M.height+"px"),Am.textContent=v.name,Rm.href=v.url.split("?")[0],wu.title="Website "+v.name,wu.src=v.url,mn.hidden=!1,mn.offsetWidth,mn.classList.add("lw-auf"),i.classList.add("lw-fest"),ti=!0,At.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+v.name);let I=mn.querySelector("[data-lw-live-zu]");I&&I.focus()}function wo(u){if(ti){if(ti=!1,mn.classList.remove("lw-auf"),i.classList.remove("lw-fest"),At.ducke(!1),setTimeout(function(){ti||(mn.hidden=!0,wu.src="about:blank")},520),!u)try{history.state&&history.state.lwLive&&history.back()}catch{}ku.getDelta(),Mu=performance.now()+7e3}}if(Su.forEach((u,v)=>{u.addEventListener("click",function(){At.start(),rs(),zf(v)})}),mn){let u=mn.querySelector("[data-lw-live-zu]");u&&u.addEventListener("click",function(){wo(!1)})}window.addEventListener("popstate",function(){wo(!0)}),document.addEventListener("keydown",function(u){u.key==="Escape"&&ti&&wo(!1)});let as=e.querySelector("form"),vr=0,Cm=0;function Pm(){if(!as)return;let u=x=>{let M=as.querySelector('[name="'+x+'"]');return M&&M.value.trim()?1:0},v=u("name")+Math.min(1,u("email")+u("telefon"))+u("betrieb")+u("nachricht");v>vr&&At.ereignis("feld"),vr=v,as.classList.toggle("lw-kann",!!(u("name")&&(u("email")||u("telefon"))))}as&&(as.addEventListener("input",function(){O.uPuls.value=Math.min(1,O.uPuls.value+.5),At.ereignis("tipp",Cm++),Pm()}),as.addEventListener("focusin",function(){O.uPuls.value=Math.max(O.uPuls.value,.6),At.start(),rs()}));let Oi=0,It=-1,Eo=0,yn=0,Us=0,Fs=0,Xn=0,ci=0,os=!1,Ei=null,kf=0,ls=0,cs=0,ca=0;window.addEventListener("wheel",function(u){!ti&&u.deltaX&&(cs=d(cs+u.deltaX*.0018,-1,1)),!ti&&It>.985&&u.deltaY&&(Ti=d(Ti+u.deltaY*.0011,0,1))},{passive:!0});let Ti=0,To=null;window.addEventListener("touchstart",function(u){To=u.touches[0]?u.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(u){if(To===null||!u.touches[0]||It<.985)return;let v=u.touches[0].clientY;Ti=d(Ti+(To-v)*.0025,0,1),To=v},{passive:!0}),document.addEventListener("keydown",function(u){It<.985||u.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(u.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(u.key)?Ti=d(Ti+.15,0,1):/^(ArrowUp|PageUp)$/.test(u.key)&&(Ti=d(Ti-.15,0,1)))}),document.addEventListener("keydown",function(u){ti||u.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(u.target.tagName)||(u.key==="ArrowLeft"?cs=d(cs-.55,-1,1):u.key==="ArrowRight"&&(cs=d(cs+.55,-1,1)))});let Hf=1825,Im=3.2,Bn={r:Hf/1400,zonen:[[.07,.084,.148,.162,0],[.15,.166,.204,.212,2.4],[.204,.214,.29,.3,1.9]]},us=2e3,hs=new Float64Array(us+1),Eu=(u,v)=>h(u[0],u[1],v)*(1-h(u[2],u[3],v));function ua(u){let v=1;for(let x=0;x<Bn.zonen.length;x++)v+=(Bn.zonen[x][4]-1)*Eu(Bn.zonen[x],u);return v}function Vf(){let u=gr&&parseFloat(getComputedStyle(gr).paddingBottom)||0,v=gr?gr.offsetHeight:0;Bn.r=Hf/1400*(v>u+10?v/(v-u):1),Bn.zonen[2][4]=u>1?Im:1.9;let x=1/us,M=Bn.zonen.map(P=>{let W=0,$=Eu(P,0);for(let te=1;te<=us;te++){let ge=Eu(P,te*x);W+=($+ge)*x/2,$=ge}return W}),I=Bn.r-1;for(let P=1;P<Bn.zonen.length;P++)I-=(Bn.zonen[P][4]-1)*M[P];Bn.zonen[0][4]=Bn.f=1+I/M[0];let K=0,B=ua(0);for(let P=1;P<=us;P++){let W=ua(P*x);K+=(B+W)*x/2,B=W,hs[P]=K}}Vf();function ha(u){let v=d(u,0,1)*us,x=Math.min(us-1,Math.floor(v));return d((hs[x]+(hs[x+1]-hs[x])*(v-x))/Bn.r,0,1)}function Lm(u){let v=d(u,0,1)*Bn.r,x=0,M=us;for(;M-x>1;){let I=x+M>>1;hs[I]<=v?x=I:M=I}return d((x+(v-hs[x])/Math.max(1e-12,hs[M]-hs[x]))/us,0,1)}function Ao(){Oi=Ei!==null?Ei:Lm(d((window.scrollY||i.scrollTop)/vu(),0,1))}window.addEventListener("scroll",function(){Ao(),Of=performance.now(),(window.scrollY||0)>30&&(yu=!0,Oi>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let zi=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(u){let v=u.clientX/innerWidth*2-1,x=u.clientY/innerHeight*2-1;if(kf+=Math.hypot(v-Us,x-Fs),Us=v,Fs=x,os=!0,zi&&u.pointerType==="mouse"){zi.style.transform="translate3d("+u.clientX+"px,"+u.clientY+"px,0)",zi.classList.add("lw-an");let M=u.target&&u.target.closest?u.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;zi.classList.toggle("lw-tauchen",!!(M&&M.hasAttribute("data-lw-tauch"))),zi.classList.toggle("lw-klick",!!(M&&!M.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){os=!1,zi&&zi.classList.remove("lw-an")}),window.addEventListener("pointerup",function(u){u.pointerType!=="mouse"&&(os=!1)});let Ro=new to,Dy=c(),ui=c(),Gf=new si,xr=c();function Dm(u,v,x){return Ro.setFromCamera({x:u,y:-v},re),re.getWorldDirection(ui),Gf.setFromNormalAndCoplanarPoint(ui,xr),Ro.ray.intersectPlane(Gf,x)}window.addEventListener("pointerdown",function(u){if(ti)return;let v=u.target;if(v&&v.closest&&v.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let x=Dm(u.clientX/innerWidth*2-1,u.clientY/innerHeight*2-1,c());x&&(O.uWelle1.value.set(x.x,x.y,x.z,O.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!At.aus()&&(At.start(),rs()),At.ereignis("welle"))});let Wf=e.querySelector(".lw-buehne");function Tu(){let u=Wf.clientWidth||innerWidth,v=Wf.clientHeight||innerHeight,x=u/v;Et.setSize(u,v,!1),pr.setSize(u,v);let M=Et.getPixelRatio();lu.setSize(Math.max(2,Math.round(u*M*(o?.5:.75))),Math.max(2,Math.round(v*M*(o?.5:.75)))),Ds.uniforms.uAufl.value.set(u*M,v*M),re.aspect=x,mr=x>=1.25?45:d(2*Math.atan(Math.tan(27*Math.PI/180)/x)*180/Math.PI,45,92),re.fov=mr,re.updateProjectionMatrix();let I=v*M;O.uSeit.value=x,O.uTanH.value=Math.tan(mr*Math.PI/360),O.uBildPx.value=I,O.leereGroesse.value=I*.012,O.ideenGroesse.value=I*.028,O.flussGroesse.value=I*.01,O.nahGroesse.value=I*.03,Vf(),Em(),It=-1,_r.forEach(K=>{K.breit=0})}let Xf=e.querySelector(".lw-schilder"),_r=[],fa=c();function Co(u,v){let x=document.createElement("span");x.className="lw-schild"+(v?" "+v:""),x.innerHTML=u,Xf&&Xf.appendChild(x);let M={el:x,ort:c(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(I,K,B){let P=d(I||0,0,1),W=1;if(M.k=1,P>.004){fa.copy(M.ort).applyMatrix4(re.matrixWorldInverse);let $=-fa.z;if($<.3)P=0;else{P*=h(M.nah*.5,M.nah,$)*(1-h(M.fern*.7,M.fern,$)),W=M.fest?1:d(5.5/$,M.kMin||.55,M.kMax||1.3),M.zug&&(W*=1-.3*M.zug),M.k=W,fa.applyMatrix4(re.projectionMatrix),M.breit||(M.breit=Math.max(x.offsetWidth,M.platz?M.platz.offsetWidth:0)||1);let te=M.breit*W/2;M.x=d((fa.x*.5+.5)*innerWidth+(K||0)+M.seite*(te+M.luft),te+10,innerWidth-te-10),M.y=(-fa.y*.5+.5)*innerHeight+(B||0)+M.hoch,P*=h(o?112:64,o?150:104,M.y)}}if(P<=.004){M.da&&(M.da=!1,x.style.opacity="0",x.style.visibility="hidden");return}M.da||(M.da=!0,x.style.visibility="visible"),x.style.opacity=P.toFixed(3),x.style.transform="translate3d("+M.x.toFixed(1)+"px,"+M.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+W.toFixed(3)+")"}};return _r.push(M),M}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){_r.forEach(u=>{u.breit=0})});let Po=e.querySelector(".lw-satzpunkt"),yr=li.length?li[0].el:null,qn=c(),da=c(),Uy=c(),rn=c(),Ns=0,Fy=0,Ny=0,By=0,Um=-1,Mr=0,Oy=0,qf=0,Zf=0,Fm=0,fs=c(),Yf=c(),zy=c(),hi=c(),Kf=c(),$f=new vn,Jf=new vn;function ky(u,v){if(Ns<.3)return-1;let x=-1,M=o?38:26;for(let I=0;I<Le;I++){let K=q[I];if(K.sx<-900)continue;let B=Math.hypot(K.sx-u,K.sy-v);B<M&&(M=B,x=I)}return x}let Nm=null,Hy=6,Io=-9,Au=.5,Ru=2.2,Lo=-1,Qf=0,Cu=!1,jf=0,ed=0,Vy=null,ds=-9,Pu=-99,td=.6,nd=new vn,id=new vn,Iu=c(),sd=new vn,pa=0,Do=0,Lu=-9,rd=-9,ad=!1;function od(u,v){let x=h(j+.05,j+.7,u)*(1-h(ce-1.5,ce-.1,u));return v.set(Math.sin((u-j)*1.9)*Tf*x,-u,0)}function Gy(u,v,x){Ro.setFromCamera({x:u/innerWidth*2-1,y:-(v/innerHeight*2-1)},re);let M=Ro.ray;return Math.abs(M.direction.z)<1e-5?null:x.copy(M.direction).multiplyScalar(-M.origin.z/M.direction.z).add(M.origin)}function Bm(){q.forEach(function(u){od(Re+(He-Re)*u.g,u.heim).add(u.ab)})}let ma=Co(J.funke,o?"lw-marke lw-mittig":"lw-marke");o?ma.hoch=30:(ma.seite=1,ma.luft=20),ma.wo=function(){return ma.ort.copy(qn),h(w.funke[0]+.001,w.funke[0]+.012,It)*(1-h(w.funke[1]-.01,w.funke[1]+.001,It))};function Uo(u,v){let x=Co(u,"lw-wunsch");return x.kMin=.98,o?(x.seite=v?1:-1,x.luft=-22,x.hoch=-19,x.kMax=1):(x.seite=v?1:-1,x.luft=13,x.el.classList.add(v?"lw-nach-rechts":"lw-nach-links")),x}let Om=J.fest.slice(),Fo=[];function zm(){let u=Om.shift();if(!u){let v=J.versteckt.filter(x=>Fo.indexOf(x)<0);u=v[Math.floor(Math.random()*v.length)]||J.versteckt[0]}return Fo.push(u),Fo.length>10&&Fo.shift(),u}let km=[];for(let u=0;u<6;u++){let v=Uo("",!0);v.el.classList.add("lw-versteckt"),v.pt=-1,v.a=0,v.ziel=0,v.rechts=null,v.wo=function(){if(v.pt<0||v.a<.004)return 0;let x=q[v.pt];v.ort.copy(x.ort);let M=x.sx>=innerWidth/2;return M!==v.rechts&&(v.rechts=M,v.seite=M?1:-1,v.breit=0,o||(v.el.classList.toggle("lw-nach-rechts",M),v.el.classList.toggle("lw-nach-links",!M))),v.a},km.push(v)}let Mn=[];q.forEach((u,v)=>{u.spruch=null,u.schild=null,u.lbl=0,u.zeigen=!1,u.vz=0,u.haut||Mn.push(v)});let ld=(function(){let u=J.versteckt.slice();for(let v=u.length-1;v>0;v--){let x=Math.floor(p()*(v+1)),M=u[v];u[v]=u[x],u[x]=M}return J.fest.concat(u).map(function(v){let x=Uo(v,!0);x.el.classList.add("lw-versteckt"),x.text=v,x.id=null,x.hoch0=x.hoch;let M=null;return x.wo=function(){let I=x.id;return!I||I.lbl<.004?(M=null,x.zug=0,0):(x.ort.copy(I.ort),M===null&&(M=I.sx>=ni||I.sx<-900,x.seite=o?0:M?1:-1,x.breit=0,o||(x.el.classList.toggle("lw-nach-rechts",M),x.el.classList.toggle("lw-nach-links",!M)),x.el.classList.remove("lw-plopp"),x.el.offsetWidth,x.el.classList.add("lw-plopp")),x.hoch=x.hoch0+(I.schieb||0),x.zug=I.zug||0,I.lbl*(I.dimm===void 0?1:I.dimm)*h(ki-8,ki-34,I.sy+x.hoch+12))},x})})(),cd=()=>ld.find(u=>!u.id)||ld.find(u=>u.id.t>=1&&!u.id.zeigen&&u.id.lbl<.004);function Hm(u){if(u.schild)return!0;let v=cd();return v?(v.id&&(v.id.schild=null,v.id.spruch=null),v.id=u,u.schild=v,u.spruch=v.text,!0):!1}q.forEach(function(u){if(!u.text)return;let v=Uo(u.text,u.ab.x>0);if(!u.versteckt){v.wo=function(){return v.ort.copy(u.ort),u.sicht};return}v.el.classList.add("lw-versteckt");let x=null,M=!1;v.wo=function(){if(u.sicht<.004)return M=!1,0;M||(M=!0,v.el.innerHTML=zm(),v.breit=0),v.ort.copy(u.ort);let I=u.sx>=innerWidth/2;return I!==x&&(x=I,v.seite=I?1:-1,v.breit=0,o||(v.el.classList.toggle("lw-nach-rechts",I),v.el.classList.toggle("lw-nach-links",!I))),u.sicht}});let ni=0,Zn=0,No=li.find(u=>u.ort==="ideen")||null,ud=No?No.el.querySelector("h2"):null,ki=600;function hd(u,v){let x=innerWidth,M=innerHeight;if(u.sx<-900)return!1;if(o)return v?u.vz>=.3&&u.nah>=.45&&u.sy>=170&&u.sy<=Zn-40:u.vz>=.1&&u.sy>=120&&u.sy<=Zn-8;if(v){if(u.vz<.3||u.nah<.45||u.sy<130||u.sy>Math.min(M*.66,ki-80))return!1}else if(u.vz<.1||u.sy<90||u.sy>ki-30||u.sx<8||u.sx>x-8)return!1;let I=u.schild||cd(),K=(I&&(I.breit||I.el.offsetWidth)||230)*d(5.5/Math.max(.5,O.uFokus.value-u.nah),.98,1.3),B=u.zeigen&&u.schild?u.schild.seite>0:u.sx>=ni;if((B?x-u.sx:u.sx)<13+K+(v?18:0))return!1;let P=B?u.sx:u.sx-13-K,W=B?u.sx+13+K:u.sx;return!(Math.abs(u.sy-Zn)<34&&ni>P-26&&ni<W+26)}function Vm(u){let v=innerWidth;if(u.sx<-900||u.vz<-.2)return!1;if(o)return u.sy>=110&&u.sy<=Zn-8&&u.sx>20&&u.sx<v-20;if(u.sy<80||u.sy>ki-30||u.sx<8||u.sx>v-8)return!1;let x=u.schild&&u.schild.breit||230,M=!!(u.schild&&u.schild.seite>0),I=M?u.sx:u.sx-13-x,K=M?u.sx+13+x:u.sx;return Math.abs(u.sy-Zn)<30&&ni>I-20&&ni<K+20?!1:(M?v-u.sx:u.sx)>=13+x*.9}yi.forEach(function(u,v){let x=Uo(u.text,u.seite>0),M=Rn(v),I=o?[M-1.18,M]:[M-1.55,M+.9],K=o?.12:.2,B=o?.12:.2;x.el.classList.add("lw-antwort"),u.schild=x,x.wo=function(){let P=O.uFront.value;return P<I[0]-.05||P>I[1]+.3?0:(o?(x.ort.copy(u.p[0]),x.seite=0,x.hoch=-22):(ou(u,d(u.z.x,0,1),x.ort),x.luft=10+26*Math.pow(d(u.z.x,0,1),3),x.hoch=20),h(I[0],I[0]+K,P)*(1-h(I[1],I[1]+B,P)))}});let Du=null,Bo=-99,Uu=null,Oo=0,fd=0;function Gm(u){let v=Di(u);Y.uSkala.value=1-.5*Math.pow(v,1.3);let x=h(ce-.5,ce+.03,u)*(1-h(ce+.08,ce+1,u));return Y.uTiefe.value=.1*x+.05*Math.sin(Math.PI*Math.min(1,v*1.15)),Y.uTrichter.value=.52*tn.r,v}function Wm(u,v,x,M,I){let K=h(u.hautG,u.hautG+.15,M),B=K*K*(3-2*K),P=Di(I),W=h(.35,.8,P),$=.75+.25*Math.sin(ct*(.8+u.k%1.3)+u.k);fn.copy(qn).addScaledVector(u.weit,1+.6*(1-x)*(1-x));let te=1-.8*h(.05,.85,P);H(u.hautQ.x*te,u.hautQ.y*te,rn),u.ort.copy(fn).lerp(rn,B);let ge=Math.sin(Math.PI*B)*.45,ve=Math.hypot(u.ort.x,u.ort.z)||1;u.ort.x+=u.ort.x/ve*ge,u.ort.z+=u.ort.z/ve*ge,B>.97&&u.hautL<=.97&&yn>0?u.hautZeit=ct:B<.5&&(u.hautZeit=-99),u.hautL=B;let Ee=u.hautZeit>0?Math.exp(-Math.max(0,ct-u.hautZeit)*2.2):0,Ye=x*(1-W)*(M<2.4?1:0);ft.set([u.ort.x,u.ort.y,u.ort.z,u.ort.x,u.ort.y,u.ort.z],v*6),tt[v*2]=Ye*u.hell*($*(1-.35*B)+1.6*Ee),tt[v*2+1]=0,Tt[v*2]=u.gr*(1-.3*B+.5*Ee),u.sx=-999,u.sicht=0,Q.userData.punkte[v-Pe].set(u.hautQ.x*te,u.hautQ.y*te,h(.82,1,B),u.hautZeit)}function Xm(u,v){let x=Di(u),M=h(.92,1.2,v)*(1-h(.78,1,x))*(u>ce+2.6?0:1);Y.uDa.value=M,Q.visible=M>.002,Du!==null&&Du<ce&&u>=ce&&yn>0&&(Bo=ct,At.ereignis("eintauchen")),Du=u,u<ce-.05&&(Bo=-99),Y.uWelle.value.set(Bo,h(ce-.02,ce+.06,u)*(Bo>-90?1:0),Math.max(0,u-ce)*2.6),Y.uFunke.value=h(ce-1.1,ce-.05,u)*(1-x),Y.uZu.value=x,vo.visible=u>ce-.02&&u<26,Ui.uQuelle.value=x,Ui.uAz.value=Math.atan2(re.position.x,re.position.z),Ui.uOben.value=tn.r*.085*h(0,.3,x)*(1-h(.55,1,x));let I=h(.38,.97,x);Ui.uSchwall.value.set(ce+(u-.1-ce)*Math.pow(I,1.35),h(.3,.55,x)*(1-h(.9,1,x))*1.2),fd=h(.8,.95,x)*(1-h(.97,1,x)),Oo=0;let K=-1,B=0;if(yi.forEach(function(P,W){let $=Rn(W),te=d((u-($-kn))/kn,0,1);P.z.set(te*te*(3-2*te)*.55+te*.45,h($+.05,$+1.05,u),h($-kn+.3,$-.2,u)*(1-h($+.9,$+2.7,u)),h($-kn,$-kn+.32,u)),Uu!==null&&Uu<$&&u>=$&&yn>0&&(P.blitzZeit=ct,At.ereignis("muendung",W));let ge=ct-P.blitzZeit,ve=ge>=0&&ge<4?Math.exp(-ge*2.1)*(1-Math.exp(-ge*16)):0;P.blitz=.45*Math.exp(-Math.pow((u-$)/.38,2))+.9*ve,Ui.uBlitz.value[W]=P.blitz,Ui.uZu.value[W]=mo(W,u),Oo+=Ui.uZu.value[W],P.blitz>B&&(B=P.blitz,K=W)}),Uu=u,au.visible=u>Rn(0)-kn-.05&&u<Rn(Vt-1)+2.8,z.visible=B>.01,z.visible){let P=yi[K],W=z.material.uniforms;re.getWorldDirection(ui);let $=2*Math.max(.5,rn.copy(P.p[3]).sub(re.position).dot(ui))*Math.tan(re.fov*Math.PI/360)/innerHeight;W.uStark.value=Math.min(1.2,B),W.uUnruhe.value=.15,W.uGlimm.value=0,W.uSplit.value.set(9,0),W.uBunt.value=0,En(z,P.p[3],1.6+2.4*B,(22+56*B)*(o?.7:1),$)}}function qm(u,v,x){let M=Math.tan(re.fov*Math.PI/360),I=d(x,j,Fe);Gm(x),od(I,da),re.getWorldDirection(ui);let K=2*Math.max(.5,rn.copy(da).sub(re.position).dot(ui))*M/innerHeight,B=1-h(ce-1.5,ce-.1,I);da.x+=Xn*20*K*B*ls,da.y-=ci*12*K*B*ls,qn.copy(da),fn.copy(qn).project(re),ni=(fn.x*.5+.5)*innerWidth,Zn=(-fn.y*.5+.5)*innerHeight;let P=Fi.material.uniforms,W=1,$=0,te=2.4,ge=v*.045/w.auftakt,ve=Math.exp(-Math.pow((ge-.036)/.0055,2));ed<.034&&ge>=.034&&ge<.05&&yn>0&&(At.ereignis("zuenden"),Io=ct,Au=ct*7.31%1),ed=ge,ge<.05?(W=h(.031,.037,ge),$=0,te=2.4,Po&&(Po.style.opacity=(1-h(.016,.025,ge)).toFixed(3)),yr&&(yr.style.setProperty("--lw-weg",h(.004,.026,ge).toFixed(3)),yr.style.setProperty("--lw-fort",h(.002,.012,ge).toFixed(3))),Cu=!1):Cu||(Cu=!0,Po&&(Po.style.opacity="0"),yr&&(yr.style.setProperty("--lw-weg","1"),yr.style.setProperty("--lw-fort","1")));let Ee=(x-Re)/(He-Re),Ye=D(v),ut=Ye>0&&Ee<2.45,kt=Ee>=2.45?Pe:0,gt=0,Ct=0;if(ut){let Xe=O.uZug.value*.18/(He-Re),Ve=h(.03,.4,Math.abs(O.uZug.value)),et=h(.3,1,Ye);Ns=h(_e[0],_e[1],Ee)*(1-h(_e[2],_e[3],Ee));{let ze=o?.5:1.85,bt=Math.max(Math.abs(Xn),Math.abs(ci)),Gt=d((bt-.1)/(.88-.1),0,1),Wt=ze*Gt*Gt/Math.max(.05,Math.hypot(Xn,ci))*ls*h(.8,1,Ye),un=1-h(.48,.56,Ee),bn=et*un,Ai=os?Us-qf:0,Os=os?Fs-Zf:0;qf=Us,Zf=Fs;let Yn=Math.abs(Ai)<.4&&Math.abs(Os)<.4?1:0,ps=1-Math.exp(-u*3.2),fi=Math.max(u,.008),Kn=(-(Ai/fi)*.8*Yn-Xn*Wt-ca*1+(o?.3:.03))*bn,Vi=(-(Os/fi)*.8*Yn-ci*Wt-d(yn*22,-.5,.5)*et*(1-h(.45,.62,Ee)))*bn;hi.x+=(Vi-hi.x)*ps,hi.y+=(Kn-hi.y)*ps;{let je=Math.hypot(hi.x,hi.y);je>2.4&&hi.multiplyScalar(2.4/je)}let We=Math.hypot(hi.x,hi.y),ie=We*un;ie>1e-5&&(Kf.set(hi.x/We,hi.y/We,0),Jf.setFromAxisAngle(Kf,ie*u),$f.premultiply(Jf).normalize(),Fm+=ie*u),Mr=ie}re.getWorldDirection(ui),Yf.copy(re.position).sub(qn).normalize(),Iu.set(0,-x,0),nd.copy(sd).invert().premultiply(Hi),sd.copy(Hi);for(let ke=0;ke<Le;ke++){let se=q[ke],ze=d((Ee-(se.g-se.reise))/se.reise,0,1),bt=h(se.geb,se.geb+.26,Ye);if(se.haut){Wm(se,ke,bt,Ee,x);continue}ze>0&&!se.los&&(se.flugMit=!!(se.zeigen&&se.schild));let Gt=ze>0&&se.flugMit,Wt=Gt?ze*(.55+.45*ze):ze*ze*(.3+.7*ze),un=bt*(1-h(.88,1,ze)),bn=.024*(1-Wt),Ai=.7+.3*Math.sin(ct*(.8+se.k%1.3)+se.k);if(fs.copy(se.heim),!se.text||se.versteckt){fn.copy(qn).addScaledVector(se.weit,1+.6*(1-bt)*(1-bt)),fs.lerp(fn,Ns);let Kn=se.weit.dot(Yf),Vi=Kn/Math.max(.01,se.weit.length());se.dvz=(se.dvz||0)+((Vi-(se.vz||0))/Math.max(u,.001)-(se.dvz||0))*(1-Math.exp(-u*4)),se.vz=Vi,se.nah=Kn}if(ze>0){if(se.los||(se.los=c().copy(fs),se.tVor=ze),Gt){let Kn=h(0,.4,ze)*d((ze-se.tVor)/Math.max(u,.001)/.25,0,1);Kn>.001&&(id.identity().slerp(nd,Kn),se.los.sub(Iu).applyQuaternion(id).add(Iu))}se.tVor=ze,fs.copy(se.los)}else se.los=null,se.flugMit=!1;se.t=ze;let Os=Math.exp(-Math.max(0,ct-se.klick)*1.6);se.ort.set(fs.x+Math.sin(ct*.33+se.k)*bn,fs.y+Math.sin(ct*.29+se.k*1.7)*bn,fs.z).lerp(qn,Wt);let Yn=d(ze-Xe/se.reise,0,1),ps=Gt?Yn*(.55+.45*Yn):Yn*Yn*(.3+.7*Yn);if(rn.copy(fs).lerp(qn,ps),un>.05){fn.copy(se.ort).project(re);let Kn=(fn.x*.5+.5)*innerWidth,Vi=(-fn.y*.5+.5)*innerHeight,We=1-Math.exp(-u*6),ie=Math.max(u,.004);se.sx>-900?(se.vx=(se.vx||0)+((Kn-se.sx)/ie-(se.vx||0))*We,se.vy=(se.vy||0)+((Vi-se.sy)/ie-(se.vy||0))*We):se.vx=se.vy=0,se.sx=Kn,se.sy=Vi}else se.sx=-999;se.hov=se.lbl,ft.set([se.ort.x,se.ort.y,se.ort.z,rn.x,rn.y,rn.z],ke*6),tt[ke*2]=un*se.hell*(Ai+1.3*Wt)*(1+1.4*se.hov+2.2*Os),tt[ke*2+1]=0,$t[ke*2]=$t[ke*2+1]=ze>0&&ze<1?Ve:0,se.scharf=Math.max(se.lbl,Gt?1-h(.9,1,ze):0),jt[ke*2]=jt[ke*2+1]=se.scharf,Tt[ke*2]=se.gr*(1+.6*se.hov+.9*Os),se.sicht=se.versteckt?se.hov*un:h(se.auf,se.auf+.07,Ee)*(1-h(.55,.92,ze)),kt+=h(0,.028,Ee-se.g);let fi=(Ee-se.g)/.06;fi>0&&fi<1&&(gt+=Math.sin(fi*Math.PI)*(1-fi)),Ee>=se.g&&Ct++}gt=Math.min(gt,1.1),Do+=(gt-Do)*(1-Math.exp(-u*5)),gt=Do;{let ke=o?1:3,se=1-Math.exp(-u*(7+9*h(.4,1.1,Mr))),ze=Ee>td,bt=innerWidth;ud&&(ki=ud.getBoundingClientRect().top);let Gt=!No||No.sicht>.9;Mn.forEach(We=>{let ie=q[We];ie.t>=.985?ie.zeigen&&(ie.zeigen=!1,ie.sperre=ct+2):ie.zeigen&&ie.t===0&&!(ze?ie.sx>0&&ie.sx<bt&&ie.sy>60&&ie.sy<ki-24:ct-ie.seit<1.5&&(Mr<.5||ie.vz>=.1)?Vm(ie):hd(ie,!1))&&(ie.zeigen=!1,ie.sperre=ct+1.6)}),Ee<ds-.02&&(ds=-9);{let We=Mn.filter(ie=>q[ie].t>0&&q[ie].t<.985&&q[ie].flugMit&&q[ie].schild&&q[ie].lbl>.05).map(ie=>q[ie]);We.length&&Ee<.86&&Mn.forEach(ie=>{let je=q[ie];!je.zeigen||je.t!==0||!je.schild||je.g-je.reise-Ee>.012||We.some(Ne=>Ne.schild.seite===je.schild.seite&&Math.abs(Ne.sy-je.sy)<80)&&(je.g=Ee+.02+je.reise)})}let Wt=-1,un=9;for(let We=0;We<Le;We++){let ie=q[We],je=ie.g-ie.reise;!ie.haut&&ie.t===0&&je>Ee&&je<un&&(un=je,Wt=We)}let bn=(We,ie)=>We!==ie&&We.schild&&ie.schild&&We.schild.seite===ie.schild.seite&&We.sy>Math.min(ie.sy,Zn)-36&&We.sy<Math.max(ie.sy,Zn)+36,Ai=Mn.filter(We=>q[We].t>0&&q[We].t<.985&&q[We].flugMit&&q[We].schild&&q[We].lbl>.05).map(We=>q[We]),Os=Mn.filter(We=>q[We].zeigen&&q[We].t===0&&q[We].lbl>.3&&q[We].schild).map(We=>q[We]),Yn=We=>Os.some(ie=>bn(ie,We))?1:0;if(ze&&yn>0&&Ee-ds>.045){let We=Mn.filter(Ne=>q[Ne].t>0&&q[Ne].t<.985&&q[Ne].flugMit&&q[Ne].schild&&q[Ne].lbl>.05).map(Ne=>q[Ne]),ie=Ne=>We.some(rt=>rt.schild.seite===Ne.schild.seite&&Math.abs(rt.sy-Ne.sy)<80)?1:0,je=Mn.filter(Ne=>{let rt=q[Ne];return rt.zeigen&&rt.t===0&&rt.lbl>.3&&rt.schild}).sort((Ne,rt)=>ie(q[Ne])-ie(q[rt])||Yn(q[Ne])-Yn(q[rt])||q[Ne].seit-q[rt].seit)[0];if(je!==void 0&&(!ie(q[je])||Ee>.8)){let Ne=q[je];Ne.reise=.17,Ne.g=Ee+.171,ds=Ee}}else if(Wt>=0&&!q[Wt].zeigen&&un-Ee<.03&&yn>0&&un-ds>.06){let We=Mn.filter(Ne=>q[Ne].t>0&&q[Ne].t<.985&&q[Ne].flugMit&&q[Ne].schild).map(Ne=>q[Ne].schild.seite),ie=Ne=>Math.hypot(Ne.sx-ni,Ne.sy-Zn)>150?0:1,je=Mn.filter(Ne=>{let rt=q[Ne];return rt.zeigen&&rt.t===0&&rt.lbl>.5&&(ze||ct-rt.seit>.9)&&(Ee>td+.12||We.indexOf(rt.schild.seite)<0)}).sort((Ne,rt)=>Yn(q[Ne])-Yn(q[rt])||ie(q[Ne])-ie(q[rt])||q[Ne].seit-q[rt].seit)[0];if(je!==void 0){let Ne=q[Wt],rt=q[je];[Ne.g,rt.g]=[rt.g,Ne.g],[Ne.reise,rt.reise]=[rt.reise,Ne.reise],rt.reise=.17,rt.g=un+.17,ds=un}}let ps=Mn.filter(We=>{let ie=q[We];return ie.zeigen&&ie.t<.985||ie.lbl>.02}).length,fi=h(.4,1.1,Mr),Kn=.6-.36*fi,Vi=We=>{let je=We.sx+(We.vx||0)*.55,Ne=We.sy+(We.vy||0)*.55;return We.vz+(We.dvz||0)*.55>.2&&je>40&&je<bt-40&&Ne>110&&Ne<ki-40&&!(Math.abs(Ne-Zn)<40&&(We.sx-ni)*(We.sx+(We.vx||0)*.55*1.6-ni)<0)};if(ps<ke&&!ze&&Ye>.62&&Gt&&ct-Lu>Kn){let We=Mn.filter(ie=>{let je=q[ie];return!je.zeigen&&je.t===0&&!(je.sperre>ct)&&je.g-je.reise-Ee>.035&&hd(je,!0)&&(fi<.3||Vi(je))}).sort((ie,je)=>(fi>.3?((q[je].dvz||0)>0)-((q[ie].dvz||0)>0):0)||q[je].nah-q[ie].nah);for(let ie=0;ie<We.length&&ps<ke&&ct-Lu>Kn;ie++){let je=q[We[ie]];if(Ai.some(rt=>je.sx>=ni==rt.schild.seite>0&&je.sy>Math.min(rt.sy,Zn)-40&&je.sy<Math.max(rt.sy,Zn)+40)||Mn.some(rt=>q[rt].zeigen&&q[rt].sx>-900&&Math.abs(q[rt].sy-je.sy)<48&&Math.abs(q[rt].sx-je.sx)<330))continue;if(!Hm(je))break;je.zeigen=!0,je.seit=ct,je.schieb=0,je.dimm=1,ps++,Lu=ct,Mr>.2&&ct-rd>.45&&(rd=ct,At.ereignis("tipp",We[ie]));let Ne=null;for(let rt=0;rt<Le;rt++){let di=q[rt];!di.haut&&!di.zeigen&&di.t===0&&(!Ne||di.g-di.reise>Ne.g-Ne.reise)&&(Ne=di)}Ne&&Ne.g-Ne.reise>je.g-je.reise&&([je.g,Ne.g]=[Ne.g,je.g],[je.reise,Ne.reise]=[Ne.reise,je.reise])}}q.forEach(We=>{We.vorn=0}),Mn.forEach(We=>{let ie=q[We];ie.dimmZ=1,ie.schiebZ=0});{let We=Mn.filter(ie=>q[ie].lbl>.03&&q[ie].schild&&q[ie].schild.da);for(let ie=0;ie<We.length;ie++)for(let je=ie+1;je<We.length;je++){let Ne=q[We[ie]],rt=q[We[je]],di=Ne.schild,Zo=rt.schild,Yu=di.y-(Ne.schieb||0),Ku=Zo.y-(rt.schieb||0);if(Math.abs(di.x-Zo.x)>(di.breit*(di.k||1)+Zo.breit*(Zo.k||1))/2+12||Math.abs(Yu-Ku)>=46)continue;if(Ne.t>0||rt.t>0){(Ne.t>0&&rt.t>0?Ne.t>rt.t?rt:Ne:Ne.t>0?Ne:rt).dimmZ=.18;continue}let yd=(46-Math.abs(Yu-Ku))/2,Md=Yu<=Ku?Ne:rt,Qm=Md===Ne?rt:Ne;Md.schiebZ-=yd,Qm.schiebZ+=yd}}pa=0,Mn.forEach(We=>{let ie=q[We];ie.dimm=(ie.dimm===void 0?1:ie.dimm)+(ie.dimmZ-(ie.dimm===void 0?1:ie.dimm))*(1-Math.exp(-u*9)),ie.schieb=(ie.schieb||0)+(ie.schiebZ-(ie.schieb||0))*(1-Math.exp(-u*5));let je=ie.zeigen?(ie.t>0?1:h(.1,.3,ie.vz))*h(.3,.7,Ns):0;if(ie.lbl+=(je-ie.lbl)*se,ie.t>0){let Ne=ie.sx>-900?Math.hypot(ie.sx-ni,ie.sy-Zn):0;(ie.d0===null||ie.d0===void 0)&&(ie.d0=Math.max(Ne,40));let rt=Math.min(h(.1,.28,Ne/ie.d0),h(34,74,Ne))*(1-h(.9,.975,ie.t));ie.lbl=Math.min(ie.lbl,rt),ie.zug=1-rt}else ie.d0=null,ie.zug=0;ie.vorn=ie.lbl,ie.zeigen&&ie.t>0&&(ie.mit=!0),ie.mit&&ie.t<.985&&(pa=Math.max(pa,h(.8,.985,ie.t))),ie.mit&&ie.t>=.985?(ie.mit=!1,yn>0&&(Pu=ct,At.ereignis("wunsch",We))):ie.t===0&&(ie.mit=!1)})}Qe.attributes.position.needsUpdate=!0,Qe.attributes.aA.needsUpdate=!0,Qe.attributes.aG.needsUpdate=!0,Qe.attributes.aScharf.needsUpdate=!0,Qe.attributes.aZug.needsUpdate=!0,Ct>Lo&&Lo>=0&&yn>0&&ct-Qf>.11&&(Qf=ct,At.ereignis("idee",Ct)),Lo=Ct}else Lo=Ee<=-.02?0:Pe,Ns=0,Um=-1,ds=-9,pa=0,Do=0,Mn.forEach(Xe=>{q[Xe].zeigen=!1,q[Xe].lbl=0,q[Xe].mit=!1,q[Xe].zug=0});Ut.punkte.visible=Ut.striche.visible=ut;{let Xe=st.material.uniforms,Ve=ut?h(.25,.9,Ye)*(1-h(.5,.78,Ee)):0;Hn&&(rn.copy(hn).addScaledVector(zt,2).project(re),Math.abs(rn.x)<1&&Math.abs(rn.y)<1&&Xe.uVers.value.add(rn)),hn.copy(re.position),re.getWorldDirection(zt),Hn=!0,st.visible=Ve>.003,st.visible&&(Xe.uSicht.value=Ve,fn.copy(qn).project(re),Xe.uFunkeBild.value.set(fn.x,fn.y))}{let Xe=ut&&Ns>.5&&Ee<.9&&!o;Xe!==ad&&(ad=Xe,i.classList.toggle("lw-n-wolke",Xe))}let ot=kt/Pe,St=Oo/Vt,_t=1-h(.5,.9,ot),dn=Math.exp(-Math.pow((x-ce)/.14,2))+.8*fd,Ot=Math.abs(yn);Ru-=u,(Ru<=0||Ot>.02&&jf<=.02&&ct-Io>.7)&&_t>0&&W>.9&&(Io=ct,Au=ct*7.31%1,Ru=3+ct*3.7%1*1.4),jf=Ot;let On=ct-Io;P.uSplit.value.set(_t>0?On:9,Au);let Te=ct-Pu,Ie=Math.max(pa,Te>=0&&Te<3.5?Math.exp(-Te*2.3):0)*1.45;P.uGlimm.value=(Math.exp(-On*5)*.55+Math.min(.6,Ot*7))*(.35+.65*_t)+gt*.7+O.uPuls.value*.5+ve*1.4+Ie*1.05+dn*1.2,P.uUnruhe.value=(1-.62*ot)*(1-.5*St),P.uFlach.value=$,P.uStark.value=W*(1-h(-.2,4,x)*.85),En(Fi,qn,(ge<.05?te:2.4+4.6*ot+.6*St+gt*.9)*(1+.9*ve+.36*Ie),(13+37*ot+14*St)*(1+gt*.12+1.5*ve+.42*Ie+.6*dn)*(o?.65:1),K),Fi.visible=P.uStark.value>.002,Xm(x,Ee)}he.forEach(function(u){let v=u.b/2+.04,x=u.h/2+.04,M=[],I=[];[[0,x,v,x,0,.25],[v,x,v,-x,.25,.7],[v,-x,0,-x,.7,1]].forEach(P=>{[1,-1].forEach(W=>{M.push(P[0]*W,P[1],0,P[2]*W,P[3],0),I.push(P[4],P[5])})});let K=new Jt;K.setAttribute("position",new an(M,3)),K.setAttribute("aL",new an(I,1));let B=new Ji(K,sa.material.clone());B.renderOrder=16,B.frustumCulled=!1,u.gruppe.add(B),u.rahmen=B.material.uniforms});let dd=J.farben.map(function(u,v){let x=Co("<b>"+u[0]+"</b><i>"+u[1]+"</i>","lw-farbe");x.fest=!0,x.platz=x.el.querySelector("i"),x.platzA=-1,x.sicht=0;let M={};return g(Je(v)).getRGB(M,wn),x.el.style.setProperty("--lw-f","rgb("+[M.r,M.g,M.b].map(I=>Math.round((I*.42+.58)*255)).join(",")+")"),x.wo=function(){return x.sicht},x}),br=[],Fu=[],pd=new Float32Array(X),Nu=new Float32Array(X),Bu=c(),zo=c(),fn=c(),md=c();for(let u=0;u<X;u++)br.push(c()),Fu.push({x:0,y:0,w:0});let ga=new Jt,gd=new Float32Array(X*6),Ou=new Float32Array(X*2);ga.setAttribute("position",new dt(gd,3).setUsage(es)),ga.setAttribute("aA",new dt(Ou,1).setUsage(es));let ko=new Ji(ga,new Rt(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},Ae)));ko.frustumCulled=!1,ko.renderOrder=5,U.add(ko);let zu=-1,vd=0,Ho=1.4,Vo=null;function xd(){let u=Math.tan(mr*Math.PI/360),v=re.aspect<.8;!Vo&&as&&(Vo=as.closest(".lw-text"));let x=Vo?Vo.offsetTop:0;return(x>20?1-2*Math.max(v?120:96,x-(v?26:58))/innerHeight:v?.7:.53)*6.2*u}function Zm(u,v){let x=Math.tan(re.fov*Math.PI/360),[M,I]=he;if(v>4.7&&v<I.oben_s-3){re.getWorldDirection(ui),Bu.setFromMatrixColumn(re.matrixWorld,0),zo.setFromMatrixColumn(re.matrixWorld,1);let $=0;for(let ve=0;ve<X;ve++){let Ee=Fu[ve];ae(ve,v,ye,br[ve],md),Ee.w=2*Math.max(.5,rn.copy(br[ve]).sub(re.position).dot(ui))*x/innerHeight,rn.copy(br[ve]).project(re),Ee.x=(rn.x*.5+.5)*innerWidth,Ee.y=(-rn.y*.5+.5)*innerHeight,$=Math.max($,Ee.y),ae(ve,v+.85,ye,fn,md),fn.project(re),pd[ve]=(fn.x*.5+.5)*innerWidth}let te=$+(o?46:70);for(let ve=0;ve<X;ve++)Nu[ve]=d(pd[ve],70,innerWidth-70);let ge=1-h($e+2.6,$e+4.2,v);for(let ve=0;ve<X;ve++){let Ee=dd[ve],Ye=Fu[ve],ut=fe(ve),kt=o?4.9+.5*ve:5+.29*ve,gt,Ct;if(o)gt=h(kt-.1,kt+.05,v)*(1-h(kt+.27,kt+.39,v))+h(ut-.83,ut-.63,v)*(ve<X-1?1-h(ut-.05,ut+.13,v):1-h(ut+.35,ut+.7,v)),Ct=h(ut-.83,ut-.63,v);else{gt=h(ut-.95,ut-.45,v)*ge,Ct=h(ut-.4,ut-.15,v)*(ve<X-1?1-h(ut+we-.65,ut+we-.42,v):1)*(1-h($e+1.6,$e+2.6,v));let _t=d(Math.round((v-Oe)/we),0,X-1),dn=h(Oe-1.2,Oe-.7,v)*(1-h($e+.4,$e+1.2,v));ve!==_t&&(gt*=1-.55*dn)}let ot=ve===M.leit?h(Ue+.05,Ue+1.05,v)*(1-h(M.oben_s-4.6,M.oben_s-3.4,v)):ve===I.leit?h(M.unten_s+5.2,M.unten_s+6.2,v)*(1-h(I.oben_s-4.6,I.oben_s-3.4,v)):0;gt=Math.max(gt,ot),Ct=Math.max(Ct,h(.5,1,ot));{let _t=ot>.02?ve===M.leit?M.leitText:I.leitText:J.farben[ve][1];Ee.platz.textContent!==_t&&(Ee.el.classList.toggle("lw-leit",ot>.02),Ee.platz.textContent=_t,Ee.breit=Math.max(Ee.el.offsetWidth,Ee.platz.offsetWidth)+8||0)}Ee.sicht=gt,Ee.ort.copy(br[ve]).addScaledVector(Bu,(Nu[ve]-Ye.x)*Ye.w).addScaledVector(zo,(Ye.y-te)*Ye.w),Math.abs(Ct-Ee.platzA)>.004&&(Ee.platzA=Ct,Ee.platz.style.opacity=Ct.toFixed(3));let St=(te-15-Ye.y-10)/Math.max(1,te-Ye.y);rn.copy(br[ve]).addScaledVector(zo,-10*Ye.w),fn.copy(rn).addScaledVector(Bu,(Nu[ve]-Ye.x)*Ye.w*St).addScaledVector(zo,-(te-15-Ye.y-10)*Ye.w),gd.set([rn.x,rn.y,rn.z,fn.x,fn.y,fn.z],ve*6),Ou[ve*2]=gt*.22,Ou[ve*2+1]=gt*.8}ga.attributes.position.needsUpdate=!0,ga.attributes.aA.needsUpdate=!0}else for(let $=0;$<X;$++)dd[$].sicht=0;ko.visible=!1;let B=d(Math.floor((v-Oe)/we)+1,0,X);B>zu&&zu>=0&&yn>0&&ct-vd>.09&&(vd=ct,At.ereignis("bahn",B-1)),zu=B;let P=h(ee-1.5,ee+1.2,v),W=qt.material.uniforms;if(qt.visible=P>.001,qt.visible){re.getWorldDirection(ui);let $=2*Math.max(.5,rn.copy(Fn).sub(re.position).dot(ui))*x/innerHeight;Ho+=(xd()-Ho)*(1-Math.exp(-u*5)),W.uStark.value=P,W.uGlimm.value=O.uPuls.value*.7,W.uUnruhe.value=.8-.1*vr,W.uBunt.value=.6+.1*vr,En(qt,Fn,3.2+vr*1.5+O.uPuls.value*1.2,(24+vr*13)*(o?.7:1),$)}}window.addEventListener("resize",Tu),Tu(),Ao();let ku=new js,va=G,Go=!0,Hu=!document.hidden,ct=0,xa=0,Wo=0,Xo=0,_a=null,qo=-99,Vu=null,Gu=0,_d=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){Hu=!document.hidden,Hu&&(ku.getDelta(),xa=0,Wo=0,requestAnimationFrame(qu))});let Wu=c(),Bs=c(),ya=c(),Xu=c(),Hi=new vn,Ym=new vn,Ma=new vn,Km=new vn,$m=new ri;function qu(){if(!Hu)return;requestAnimationFrame(qu);let u=Math.min(ku.getDelta(),.05);if(ti)return;ct+=u,It<0?(It=Oi,Eo=It):It+=(Oi-It)*(1-Math.exp(-u*6.5)),Math.abs(Oi-It)<2e-5&&(It=Oi),yn+=((It-Eo)/Math.max(u,.001)-yn)*(1-Math.exp(-u*8)),Eo=It;let v=gu(It),x=oa(It);xt(x,Go?9:u),Gu+=((x-(Vu===null?x:Vu))/Math.max(u,.001)-Gu)*(1-Math.exp(-u*10)),Vu=x,O.uZug.value=d(Gu*.11,-1.3,1.3),O.uFront.value=x,O.uZeit.value=ct,pu.uniforms.uZeit.value=ct%10,O.uPuls.value*=Math.exp(-u*2.2),Xn+=(Us-Xn)*(1-Math.exp(-u*3.5)),ci+=(Fs-ci)*(1-Math.exp(-u*3.5)),ls+=((os?1:0)-ls)*(1-Math.exp(-u*5)),O.uMausAn.value=ls,os&&O.uMaus.value.set(Us,-Fs),cs*=Math.exp(-u*1.4),ca+=(cs-ca)*(1-Math.exp(-u*5));let M=d(Xn+ca,-1.4,1.4);Tm(It,M),_a===null?x>=0&&i.classList.add("lw-gebrochen"):_a<0&&x>=0?(qo=ct,i.classList.add("lw-gebrochen"),O.uWelle0.value.set(is.x,is.y,is.z,ct),At.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):x<-.3&&_a>=-.3&&i.classList.remove("lw-gebrochen"),_a=x,_d!==null&&(qo=ct-_d,O.uWelle0.value.set(is.x,is.y,is.z,qo));let I=ct-qo,K=I<6?Math.exp(-I*1.7):0,B=I<2?Math.exp(-I*11):0,P=I<3?Math.exp(-I*2.4)*(1-Math.exp(-I*22)):0,W=h(-2,-1.3,x),$=h(-1.5,-1,x)*(1-h(14,22,x)),te=.44*(1-h(-1.6,-.9,x)),ge=Math.exp(-Math.pow((x+.86)/.1,2));sa.material.uniforms.uZeichne.value=W,sa.material.uniforms.uAn.value=1-h(12,20,x)*.9+ge*1.5,sa.visible=W>0&&x<24,Ds.uniforms.uLicht.value=$,Mf.uniforms.uLicht.value=$,Ds.uniforms.uBruch.value=K,Ds.uniforms.uGlut.value=h(Fe-2.5,Fe+.1,x)*(1-h(10,20,x)*.7)+K*1.2,Ds.uniforms.uFarbig.value=h(-.1,.3,x),ia.visible=cu.visible=$>.002,ra.material.uniforms.uInnen.value=d((x-Fe)/-Fe,0,1)*1.15,ra.visible=x>Fe&&x<26;let ve=h(-2,-1.3,x)*(1-h(.6,3.5,x)),Ee=G+(Math.sin(ct*.5)*.012+Xn*.13)*ve;Math.abs(Ee-va)>1e-5&&(va+=(Ee-va)*(1-Math.exp(-u*7)),vm(va)),sn.rotation.z=va-G+te,sn.rotation.x=ci*.1*ve,sn.rotation.y=Math.sin(ct*.3)*.03+Xn*.06*ve,Ni.material.uniforms.uBruch.value=K,Ni.material.uniforms.uGrell.value=B,Ni.material.uniforms.uRest.value=h(-.05,.4,x)*(1-h(3,7,x)),Ni.visible=x>-.1&&x<8,Si.material.uniforms.uR.value=I*.16,Si.material.uniforms.uA.value=I<5?Math.exp(-I*1.1)*1.4*(1-h(4.5,8.5,x)):0,Si.visible=I<5&&x<8.5,O.bandHell.value=1+K*.9;let Ye=-1,ut=-1,kt=0,gt=0;if(he.forEach((Te,Ie)=>{let Xe=d((x-Te.oben_s)/(Te.unten_s+.4-Te.oben_s),0,1),Ve=h(Te.s+1,Te.s+2.6,v),et=h(Te.oben_s-2.2,Te.oben_s-.3,x);Te.auf=Xe,Te.fern=Ve,Te.flaeche.uAuf.value=Xe,Te.schein.uAn.value=h(.1,1,Xe),Te.rahmen.uZeichne.value=et,Te.rahmen.uAn.value=1-.8*h(.05,.9,Xe),Te.gruppe.visible=et>0&&v<Te.s+9,Xe>.985&&Ve<.03&&(Ye=Ie),Xe>.3&&Ve<.6&&(ut=Ie),Xe>.985&&!Te.fertig?(Te.fertig=!0,_a!==null&&yn>1e-5&&(Te.moment=ct,O.uWelle0.value.set(it,-Te.s,0,ct),O.uWelle1.value.set(it,-Te.s,0,ct),At.ereignis("werk",Ie))):Xe<.5&&(Te.fertig=!1);let ke=ct-Te.moment,se=ke<3?Math.exp(-ke*3.2)*(1-Math.exp(-ke*30)):0;Te.flaeche.uBlitz.value=se,Te.schein.uAn.value*=1+2.6*se,Te.ring.visible=ke<4.5,Te.ring.visible&&(Te.ring.material.uniforms.uR.value=ke*.2+.12,Te.ring.material.uniforms.uA.value=Math.exp(-ke*1.2)*1.1),kt=Math.max(kt,se),gt=Math.max(gt,ke<3?Math.exp(-ke*2.6)*(1-Math.exp(-ke*22)):0);let ze=Ye===Ie?1:0;Te.gruppe.rotation.y+=(Xn*.09*ze-Te.gruppe.rotation.y)*(1-Math.exp(-u*4)),Te.gruppe.rotation.x+=(ci*.06*ze-Te.gruppe.rotation.x)*(1-Math.exp(-u*4))}),x>Me[0]-9&&!dr.length&&(dr=wf.map(du)),Ye===0&&dr.length){Mo+=u;let Te=he[0].flaeche;Mo>4.2?(Te.uBild.value=dr[yo],yo=(yo+1)%dr.length,Te.uBild2.value=dr[yo],Te.uMisch.value=0,Mo=0):Te.uBild2.value!==_o&&(Te.uMisch.value=h(3,4.2,Mo))}if(x>Me[1]-12&&Mm(),Nn){let Te=he[1].auf>.5&&he[1].fern<.6;if(Te&&Nn.paused){let Xe=Nn.play();Xe&&Xe.catch&&Xe.catch(function(){})}else!Te&&!Nn.paused&&Nn.pause();let Ie=he[1].flaeche;Ie.uMisch.value+=((aa&&Te?1:0)-Ie.uMisch.value)*(1-Math.exp(-u*3))}ss.strength=.5+.22*h(.3,1,It)+B*.9+K*.2+kt*.45,pu.uniforms.uSaum.value=7e-4*h(-.5,.5,x)+K*.012+Math.min(.004,Math.abs(yn)*.02)*h(-.6,.4,x);let Ct=Df(v),ot=Rf(v),St=ns(x)*d(1-ot/-.24,0,1)*(1-h(-2.5,-1.6,x))+Xn*.13*h(ce+1,ce+2.2,x)*(1-h(-4.5,-2.5,x)),_t=Af(v)+P*1.3+gt*.55+na(x)*Ef,dn=ot+St+M*.3*Ct+Math.sin(ct*.17)*.015*Ct,Ot=Cf(v)-ci*.5*Ct+Math.sin(ct*.23)*.03*Ct;if(Bs.set(Lf(v)+Math.sin(dn)*_t,-v+Ot,Math.cos(dn)*_t),xr.set(If(v)+M*.42*Ct,-v-Pf(v)-h(ee-6,ee-1,v)*Ho-ci*.2*Ct,0),P>.001&&(Bs.x+=Math.sin(I*41)*.05*P,Bs.y+=Math.cos(I*53)*.05*P),o){let Te=he[0],Ie=h(Ue-.2,Ue+1.3,x)*(1-h(Te.oben_s-7,Te.oben_s-3.2,x))*1.05;Bs.x-=Ie,xr.x-=Ie}{let Te=(x-Re)/(He-Re),Ie=h(.15,.85,D(It))*(1-h(.56,.86,Te));Ma.identity(),Ie>.001&&(Ma.slerp(Ym.copy($f).invert(),Ie),Ma.multiply(Km.setFromEuler($m.set(ci*.05*Ie*ls,Xn*.07*Ie*ls,0)))),Go?Hi.copy(Ma):Hi.rotateTowards(Ma,u*(Math.abs(Oi-It)>.02?6:Te>.56&&Te<4?.72:3.2)),1-Math.abs(Hi.w)>1e-7?(ya.set(0,-x,0),Bs.sub(ya).applyQuaternion(Hi).add(ya),xr.sub(ya).applyQuaternion(Hi).add(ya),Xu.set(0,1,0).applyQuaternion(Hi)):Xu.set(0,1,0)}re.position.copy(Bs),re.up.copy(Xu),re.lookAt(xr),O.uFokus.value=Bs.distanceTo(xr),re.rotateZ(d(yn*1.4,-.07,.07)*(1-.7*h(1,6,v))*(1-.92*h(ce-.6,ce+.4,x)*(1-h(-1.2,.5,x)))-M*.055*Ct);let On=mr+d(Math.abs(yn)*70,0,7)+P*6+gt*3.5;Math.abs(re.fov-On)>.01&&(re.fov+=(On-re.fov)*(1-Math.exp(-u*6)),re.updateProjectionMatrix()),re.updateMatrixWorld(),qm(u,It,x),Zm(u,x);for(let Te=0;Te<_r.length;Te++){let Ie=_r[Te];Ie.wo&&Ie.zeige(Ie.wo())}if(Su.forEach((Te,Ie)=>{let Xe=he[Ie],Ve=ut===Ie;if(Ve){Xe.gruppe.updateMatrixWorld();let et=1e9,ke=1e9,se=-1e9,ze=-1e9;for(let bt=0;bt<4;bt++){Wu.set((bt%2?.5:-.5)*Xe.b,(bt<2?.5:-.5)*Xe.h,0).applyMatrix4(Xe.gruppe.matrixWorld).project(re);let Gt=(Wu.x*.5+.5)*innerWidth,Wt=(-Wu.y*.5+.5)*innerHeight;et=Math.min(et,Gt),ke=Math.min(ke,Wt),se=Math.max(se,Gt),ze=Math.max(ze,Wt)}Te.style.left=et+"px",Te.style.top=ke+"px",Te.style.width=se-et+"px",Te.style.height=ze-ke+"px"}Te.hidden===Ve&&(Te.hidden=!Ve,!Ve&&zi&&zi.classList.remove("lw-tauchen"))}),la){let Te=performance.now(),Ie=Te-Of,Xe=!yu&&It<.02,Ve=Te<Mu&&Ie>250,et=Ns>.5&&It<.16,ke=(Xe||Ve||Ie>(et?900:1800)&&It<bo-.04)&&!ti&&It<bo-.005;if(la.classList.toggle("lw-an",ke),la.classList.toggle("lw-gross",Xe||Ve||et&&Ie>2600),_u){let se=Xe?"Nach unten scrollen":ut>=0?o?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";_u.textContent!==se&&(_u.textContent=se)}}if(It<bo-.01&&(Ti*=Math.exp(-u*.8)),At.stille(Ti),At.takt(u,It,yn,x>=0,h(.86,bo+.02,It)),ia.visible&&(Sf.forEach(Te=>{Te.userData.s=Te.visible,Te.visible=!1}),Et.setRenderTarget(lu),Et.clear(),Et.render(U,re),Et.setRenderTarget(null),Sf.forEach(Te=>{Te.visible=Te.userData.s})),pr.render(u),Go&&(Go=!1,i.classList.add("lw-bereit")),xa+=u,Wo++,xa>2.5){let Te=Wo/xa;xa=0,Wo=0,Te<30&&Xo<2&&(Xo++,Xo===1?(Et.setPixelRatio(1),Tu()):ss.enabled=!1,i.setAttribute("data-lw-stufe",Xo))}}n.has("p")&&(Ei=d(parseFloat(n.get("p"))||0,0,1),Oi=Ei);let Zu=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Jm={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2"};if(Zu&&Ei===null){let u=li.find(v=>v.ort===Zu[1])||li.find(v=>v.ort===Jm[Zu[1]]);u&&u.von>0&&(So((u.von+u.bis)/2,!0),Ao(),yu=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:It,ort:Ff(Math.max(0,It)),tau:gu(Math.max(0,It)),front:O.uFront.value,leicht:o,abstand:mu,ton:At.zustand(),pegel:At.pegel(),tonAn:At.laeuft(),leiser:At.leiser(),neigung:Xn+ca,sEin:Fe,funke:[qn.x,qn.y,qn.z],punktOk:Nm}},wolke:function(){return q.filter(u=>u.versteckt&&u.sx>-900).map(u=>[Math.round(u.sx),Math.round(u.sy),u.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Mn.map(u=>[+q[u].vz.toFixed(2),+(q[u].g-q[u].reise).toFixed(3),+q[u].t.toFixed(2),Math.round(q[u].sx),Math.round(q[u].sy),q[u].zeigen?1:0,+q[u].lbl.toFixed(2),+(q[u].nah||0).toFixed(2),(q[u].spruch||"").replace(/<[^>]+>/g,"")])},wolkeStand:function(){return{g:(oa(Math.max(0,It))-Re)/(He-Re),geburt:D(Math.max(0,It)),wunschLetzt:ds,wunschAb:Pu,zeit:ct,roh:ha(Math.max(0,It)),dehnF:Bn.f,dehnR:Bn.r,dreh:Mr,satzOben:ki,orbit:2*Math.acos(Math.min(1,Math.abs(Hi.w)))}},strom:function(){let u=O.uFront.value;return{front:+u.toFixed(3),zuGes:+Oo.toFixed(2),hautZu:+Di(u).toFixed(2),hautDa:+Y.uDa.value.toFixed(2),skala:+Y.uSkala.value.toFixed(3),zu:yi.map(v=>[+v.z.x.toFixed(2),+v.z.y.toFixed(2),+v.z.z.toFixed(2),+v.blitz.toFixed(2)]),dreh:+ns(u).toFixed(3),zug:+na(u).toFixed(3),ankunft:yi.map((v,x)=>+Rn(x).toFixed(2))}},roh:function(u){return ha(u)},szene:U,oeffne:zf,zu:wo,klang:At,schild:Co,schilder:_r,kamera:re,zeiger:function(u,v){Us=u,Fs=v,os=!0,kf+=.05},setze:function(u,v){if(u===null){Ei=null,Ao();return}Ei=d(+u||0,0,1),Oi=Ei,v&&(It=Ei,Eo=Ei)}},requestAnimationFrame(qu)})();
