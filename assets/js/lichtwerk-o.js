/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var j0=0,vp=1,eg=2;var xp=1,tg=2,xr=3,nr=0,Ki=1,Fi=2,ir=0,qa=1,Ea=2,_p=3,yp=4,ph=5,_a=100,ng=101,ig=102,sg=103,rg=104,ag=200,mh=201,og=202,lg=203,Fu=204,qo=205,cg=206,ug=207,hg=208,fg=209,dg=210,pg=211,mg=212,gg=213,vg=214,gh=0,vh=1,xh=2,Xa=3,_h=4,yh=5,Mh=6,bh=7,Mp=0,xg=1,_g=2,Wr=0,Sh=1,wh=2,Eh=3,Th=4,yg=5,Ah=6,tl=7;var bp=300,eo=301,to=302,Rh=303,Ch=304,gc=306,Nu=1e3,xa=1001,Bu=1002,rs=1003,Mg=1004;var vc=1005;var Bs=1006,Ph=1007;var Ta=1008;var _r=1009,Sp=1010,wp=1011,nl=1012,Ih=1013,Aa=1014,Ws=1015,as=1016,Lh=1017,Dh=1018,no=1020,Ep=35902,Tp=1021,Ap=1022,Ts=1023,Rp=1024,Cp=1025,Wa=1026,Za=1027,Pp=1028,Uh=1029,Ip=1030,Fh=1031;var Nh=1033,xc=33776,_c=33777,yc=33778,Mc=33779,Bh=35840,Oh=35841,zh=35842,kh=35843,Hh=36196,Vh=37492,Gh=37496,Wh=37808,qh=37809,Xh=37810,Zh=37811,Yh=37812,Kh=37813,$h=37814,Jh=37815,Qh=37816,jh=37817,ef=37818,tf=37819,nf=37820,sf=37821,bc=36492,rf=36494,af=36495,Lp=36283,of=36284,lf=36285,cf=36286;var Wl=2300,Ou=2301,Uu=2302,rp=2400,ap=2401,op=2402;var bg=3200,Sg=3201;var wg=0,Eg=1,qr="",Ui="srgb",Ya="srgb-linear",ql="linear",Zn="srgb";var Ga=7680;var lp=519,Tg=512,Ag=513,Rg=514,Dp=515,Cg=516,Pg=517,Ig=518,Lg=519,cp=35044,qs=35048;var Up="300 es",gr=2e3,Xl=2001,Hr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ns=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dd=Math.PI/180,zu=180/Math.PI;function il(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ns[i&255]+ns[i>>8&255]+ns[i>>16&255]+ns[i>>24&255]+"-"+ns[e&255]+ns[e>>8&255]+"-"+ns[e>>16&15|64]+ns[e>>24&255]+"-"+ns[t&63|128]+ns[t>>8&255]+"-"+ns[t>>16&255]+ns[t>>24&255]+ns[n&255]+ns[n>>8&255]+ns[n>>16&255]+ns[n>>24&255]).toLowerCase()}function Fn(i,e,t){return Math.max(e,Math.min(t,i))}function $1(i,e){return(i%e+e)%e}function Ud(i,e,t){return(1-t)*i+t*e}function Nl(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ss(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $e=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Fn(this.x,e.x,t.x),this.y=Fn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Fn(this.x,e,t),this.y=Fn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class i{constructor(e,t,n,s,r,a,o,u,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,c)}set(e,t,n,s,r,a,o,u,c){let m=this.elements;return m[0]=e,m[1]=s,m[2]=o,m[3]=t,m[4]=r,m[5]=u,m[6]=n,m[7]=a,m[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],u=n[6],c=n[1],m=n[4],g=n[7],_=n[2],v=n[5],x=n[8],R=s[0],E=s[3],y=s[6],X=s[1],O=s[4],D=s[7],re=s[2],Y=s[5],j=s[8];return r[0]=a*R+o*X+u*re,r[3]=a*E+o*O+u*Y,r[6]=a*y+o*D+u*j,r[1]=c*R+m*X+g*re,r[4]=c*E+m*O+g*Y,r[7]=c*y+m*D+g*j,r[2]=_*R+v*X+x*re,r[5]=_*E+v*O+x*Y,r[8]=_*y+v*D+x*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],c=e[7],m=e[8];return t*a*m-t*o*c-n*r*m+n*o*u+s*r*c-s*a*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],c=e[7],m=e[8],g=m*a-o*c,_=o*u-m*r,v=c*r-a*u,x=t*g+n*_+s*v;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/x;return e[0]=g*R,e[1]=(s*c-m*n)*R,e[2]=(o*n-s*a)*R,e[3]=_*R,e[4]=(m*t-s*u)*R,e[5]=(s*r-o*t)*R,e[6]=v*R,e[7]=(n*u-c*t)*R,e[8]=(a*t-n*r)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let u=Math.cos(r),c=Math.sin(r);return this.set(n*u,n*c,-n*(u*a+c*o)+a+e,-s*c,s*u,-s*(-c*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fd.makeScale(e,t)),this}rotate(e){return this.premultiply(Fd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fd=new wn;function Fp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dg(){let i=Xo("canvas");return i.style.display="block",i}var S0={};function io(i){i in S0||(S0[i]=!0,console.warn(i))}function Ug(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Fg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ng(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var w0=new wn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E0=new wn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J1(){let i={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zn&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zn&&(s.r=Go(s.r),s.g=Go(s.g),s.b=Go(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qr?ql:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ya]:{primaries:e,whitePoint:n,transfer:ql,toXYZ:w0,fromXYZ:E0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:e,whitePoint:n,transfer:Zn,toXYZ:w0,fromXYZ:E0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),i}var Nn=J1();function kr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Go(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Po,ku=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Po===void 0&&(Po=Xo("canvas")),Po.width=e.width,Po.height=e.height;let n=Po.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Po}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=kr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kr(t[n]/255)*255):t[n]=kr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Q1=0,Zl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=il(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nd(s[a].image)):r.push(Nd(s[a]))}else r=Nd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ku.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var j1=0,Yi=class i extends Hr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xa,s=xa,r=Bs,a=Ta,o=Ts,u=_r,c=i.DEFAULT_ANISOTROPY,m=qr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=il(),this.name="",this.source=new Zl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=u,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nu:e.x=e.x-Math.floor(e.x);break;case xa:e.x=e.x<0?0:1;break;case Bu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nu:e.y=e.y-Math.floor(e.y);break;case xa:e.y=e.y<0?0:1;break;case Bu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yi.DEFAULT_IMAGE=null;Yi.DEFAULT_MAPPING=bp;Yi.DEFAULT_ANISOTROPY=1;var Kn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,c=u[0],m=u[4],g=u[8],_=u[1],v=u[5],x=u[9],R=u[2],E=u[6],y=u[10];if(Math.abs(m-_)<.01&&Math.abs(g-R)<.01&&Math.abs(x-E)<.01){if(Math.abs(m+_)<.1&&Math.abs(g+R)<.1&&Math.abs(x+E)<.1&&Math.abs(c+v+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let O=(c+1)/2,D=(v+1)/2,re=(y+1)/2,Y=(m+_)/4,j=(g+R)/4,ae=(x+E)/4;return O>D&&O>re?O<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(O),s=Y/n,r=j/n):D>re?D<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(D),n=Y/s,r=ae/s):re<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(re),n=j/r,s=ae/r),this.set(n,s,r,t),this}let X=Math.sqrt((E-x)*(E-x)+(g-R)*(g-R)+(_-m)*(_-m));return Math.abs(X)<.001&&(X=1),this.x=(E-x)/X,this.y=(g-R)/X,this.z=(_-m)/X,this.w=Math.acos((c+v+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Fn(this.x,e.x,t.x),this.y=Fn(this.y,e.y,t.y),this.z=Fn(this.z,e.z,t.z),this.w=Fn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Fn(this.x,e,t),this.y=Fn(this.y,e,t),this.z=Fn(this.z,e,t),this.w=Fn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hu=class extends Hr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Kn(0,0,e,t),this.scissorTest=!1,this.viewport=new Kn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Yi(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Zl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends Hu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yl=class extends Yi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rs,this.minFilter=rs,this.wrapR=xa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vu=class extends Yi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rs,this.minFilter=rs,this.wrapR=xa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let u=n[s+0],c=n[s+1],m=n[s+2],g=n[s+3],_=r[a+0],v=r[a+1],x=r[a+2],R=r[a+3];if(o===0){e[t+0]=u,e[t+1]=c,e[t+2]=m,e[t+3]=g;return}if(o===1){e[t+0]=_,e[t+1]=v,e[t+2]=x,e[t+3]=R;return}if(g!==R||u!==_||c!==v||m!==x){let E=1-o,y=u*_+c*v+m*x+g*R,X=y>=0?1:-1,O=1-y*y;if(O>Number.EPSILON){let re=Math.sqrt(O),Y=Math.atan2(re,y*X);E=Math.sin(E*Y)/re,o=Math.sin(o*Y)/re}let D=o*X;if(u=u*E+_*D,c=c*E+v*D,m=m*E+x*D,g=g*E+R*D,E===1-o){let re=1/Math.sqrt(u*u+c*c+m*m+g*g);u*=re,c*=re,m*=re,g*=re}}e[t]=u,e[t+1]=c,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],u=n[s+1],c=n[s+2],m=n[s+3],g=r[a],_=r[a+1],v=r[a+2],x=r[a+3];return e[t]=o*x+m*g+u*v-c*_,e[t+1]=u*x+m*_+c*g-o*v,e[t+2]=c*x+m*v+o*_-u*g,e[t+3]=m*x-o*g-u*_-c*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,u=Math.sin,c=o(n/2),m=o(s/2),g=o(r/2),_=u(n/2),v=u(s/2),x=u(r/2);switch(a){case"XYZ":this._x=_*m*g+c*v*x,this._y=c*v*g-_*m*x,this._z=c*m*x+_*v*g,this._w=c*m*g-_*v*x;break;case"YXZ":this._x=_*m*g+c*v*x,this._y=c*v*g-_*m*x,this._z=c*m*x-_*v*g,this._w=c*m*g+_*v*x;break;case"ZXY":this._x=_*m*g-c*v*x,this._y=c*v*g+_*m*x,this._z=c*m*x+_*v*g,this._w=c*m*g-_*v*x;break;case"ZYX":this._x=_*m*g-c*v*x,this._y=c*v*g+_*m*x,this._z=c*m*x-_*v*g,this._w=c*m*g+_*v*x;break;case"YZX":this._x=_*m*g+c*v*x,this._y=c*v*g+_*m*x,this._z=c*m*x-_*v*g,this._w=c*m*g-_*v*x;break;case"XZY":this._x=_*m*g-c*v*x,this._y=c*v*g-_*m*x,this._z=c*m*x+_*v*g,this._w=c*m*g+_*v*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],u=t[9],c=t[2],m=t[6],g=t[10],_=n+o+g;if(_>0){let v=.5/Math.sqrt(_+1);this._w=.25/v,this._x=(m-u)*v,this._y=(r-c)*v,this._z=(a-s)*v}else if(n>o&&n>g){let v=2*Math.sqrt(1+n-o-g);this._w=(m-u)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+c)/v}else if(o>g){let v=2*Math.sqrt(1+o-n-g);this._w=(r-c)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(u+m)/v}else{let v=2*Math.sqrt(1+g-n-o);this._w=(a-s)/v,this._x=(r+c)/v,this._y=(u+m)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,u=t._y,c=t._z,m=t._w;return this._x=n*m+a*o+s*c-r*u,this._y=s*m+a*u+r*o-n*c,this._z=r*m+a*c+n*u-s*o,this._w=a*m-n*o-s*u-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let u=1-o*o;if(u<=Number.EPSILON){let v=1-t;return this._w=v*a+t*this._w,this._x=v*n+t*this._x,this._y=v*s+t*this._y,this._z=v*r+t*this._z,this.normalize(),this}let c=Math.sqrt(u),m=Math.atan2(c,o),g=Math.sin((1-t)*m)/c,_=Math.sin(t*m)/c;return this._w=a*g+this._w*_,this._x=n*g+this._x*_,this._y=s*g+this._y*_,this._z=r*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ne=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(T0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(T0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,u=e.w,c=2*(a*s-o*n),m=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+u*c+a*g-o*m,this.y=n+u*m+o*c-r*g,this.z=s+u*g+r*m-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Fn(this.x,e.x,t.x),this.y=Fn(this.y,e.y,t.y),this.z=Fn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Fn(this.x,e,t),this.y=Fn(this.y,e,t),this.z=Fn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,u=t.z;return this.x=s*u-r*o,this.y=r*a-n*u,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bd.copy(this).projectOnVector(e),this.sub(Bd)}reflect(e){return this.sub(Bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bd=new ne,T0=new Ti,ya=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(js.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(js.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=js.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,js):js.fromBufferAttribute(r,a),js.applyMatrix4(e.matrixWorld),this.expandByPoint(js);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cu.copy(n.boundingBox)),cu.applyMatrix4(e.matrixWorld),this.union(cu)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,js),js.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bl),uu.subVectors(this.max,Bl),Io.subVectors(e.a,Bl),Lo.subVectors(e.b,Bl),Do.subVectors(e.c,Bl),ha.subVectors(Lo,Io),fa.subVectors(Do,Lo),za.subVectors(Io,Do);let t=[0,-ha.z,ha.y,0,-fa.z,fa.y,0,-za.z,za.y,ha.z,0,-ha.x,fa.z,0,-fa.x,za.z,0,-za.x,-ha.y,ha.x,0,-fa.y,fa.x,0,-za.y,za.x,0];return!Od(t,Io,Lo,Do,uu)||(t=[1,0,0,0,1,0,0,0,1],!Od(t,Io,Lo,Do,uu))?!1:(hu.crossVectors(ha,fa),t=[hu.x,hu.y,hu.z],Od(t,Io,Lo,Do,uu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,js).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(js).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Fr=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],js=new ne,cu=new ya,Io=new ne,Lo=new ne,Do=new ne,ha=new ne,fa=new ne,za=new ne,Bl=new ne,uu=new ne,hu=new ne,ka=new ne;function Od(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ka.fromArray(i,r);let o=s.x*Math.abs(ka.x)+s.y*Math.abs(ka.y)+s.z*Math.abs(ka.z),u=e.dot(ka),c=t.dot(ka),m=n.dot(ka);if(Math.max(-Math.max(u,c,m),Math.min(u,c,m))>o)return!1}return!0}var ex=new ya,Ol=new ne,zd=new ne,Ma=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ex.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ol.subVectors(e,this.center);let t=Ol.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ol,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ol.copy(e.center).add(zd)),this.expandByPoint(Ol.copy(e.center).sub(zd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nr=new ne,kd=new ne,fu=new ne,da=new ne,Hd=new ne,du=new ne,Vd=new ne,Ka=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nr.copy(this.origin).addScaledVector(this.direction,t),Nr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kd.copy(e).add(t).multiplyScalar(.5),fu.copy(t).sub(e).normalize(),da.copy(this.origin).sub(kd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fu),o=da.dot(this.direction),u=-da.dot(fu),c=da.lengthSq(),m=Math.abs(1-a*a),g,_,v,x;if(m>0)if(g=a*u-o,_=a*o-u,x=r*m,g>=0)if(_>=-x)if(_<=x){let R=1/m;g*=R,_*=R,v=g*(g+a*_+2*o)+_*(a*g+_+2*u)+c}else _=r,g=Math.max(0,-(a*_+o)),v=-g*g+_*(_+2*u)+c;else _=-r,g=Math.max(0,-(a*_+o)),v=-g*g+_*(_+2*u)+c;else _<=-x?(g=Math.max(0,-(-a*r+o)),_=g>0?-r:Math.min(Math.max(-r,-u),r),v=-g*g+_*(_+2*u)+c):_<=x?(g=0,_=Math.min(Math.max(-r,-u),r),v=_*(_+2*u)+c):(g=Math.max(0,-(a*r+o)),_=g>0?r:Math.min(Math.max(-r,-u),r),v=-g*g+_*(_+2*u)+c);else _=a>0?-r:r,g=Math.max(0,-(a*_+o)),v=-g*g+_*(_+2*u)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(kd).addScaledVector(fu,_),v}intersectSphere(e,t){Nr.subVectors(e.center,this.origin);let n=Nr.dot(this.direction),s=Nr.dot(Nr)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,u,c=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,_=this.origin;return c>=0?(n=(e.min.x-_.x)*c,s=(e.max.x-_.x)*c):(n=(e.max.x-_.x)*c,s=(e.min.x-_.x)*c),m>=0?(r=(e.min.y-_.y)*m,a=(e.max.y-_.y)*m):(r=(e.max.y-_.y)*m,a=(e.min.y-_.y)*m),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-_.z)*g,u=(e.max.z-_.z)*g):(o=(e.max.z-_.z)*g,u=(e.min.z-_.z)*g),n>u||o>s)||((o>n||n!==n)&&(n=o),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Nr)!==null}intersectTriangle(e,t,n,s,r){Hd.subVectors(t,e),du.subVectors(n,e),Vd.crossVectors(Hd,du);let a=this.direction.dot(Vd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;da.subVectors(this.origin,e);let u=o*this.direction.dot(du.crossVectors(da,du));if(u<0)return null;let c=o*this.direction.dot(Hd.cross(da));if(c<0||u+c>a)return null;let m=-o*da.dot(Vd);return m<0?null:this.at(m/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class i{constructor(e,t,n,s,r,a,o,u,c,m,g,_,v,x,R,E){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,c,m,g,_,v,x,R,E)}set(e,t,n,s,r,a,o,u,c,m,g,_,v,x,R,E){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=r,y[5]=a,y[9]=o,y[13]=u,y[2]=c,y[6]=m,y[10]=g,y[14]=_,y[3]=v,y[7]=x,y[11]=R,y[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Uo.setFromMatrixColumn(e,0).length(),r=1/Uo.setFromMatrixColumn(e,1).length(),a=1/Uo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(s),c=Math.sin(s),m=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let _=a*m,v=a*g,x=o*m,R=o*g;t[0]=u*m,t[4]=-u*g,t[8]=c,t[1]=v+x*c,t[5]=_-R*c,t[9]=-o*u,t[2]=R-_*c,t[6]=x+v*c,t[10]=a*u}else if(e.order==="YXZ"){let _=u*m,v=u*g,x=c*m,R=c*g;t[0]=_+R*o,t[4]=x*o-v,t[8]=a*c,t[1]=a*g,t[5]=a*m,t[9]=-o,t[2]=v*o-x,t[6]=R+_*o,t[10]=a*u}else if(e.order==="ZXY"){let _=u*m,v=u*g,x=c*m,R=c*g;t[0]=_-R*o,t[4]=-a*g,t[8]=x+v*o,t[1]=v+x*o,t[5]=a*m,t[9]=R-_*o,t[2]=-a*c,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){let _=a*m,v=a*g,x=o*m,R=o*g;t[0]=u*m,t[4]=x*c-v,t[8]=_*c+R,t[1]=u*g,t[5]=R*c+_,t[9]=v*c-x,t[2]=-c,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){let _=a*u,v=a*c,x=o*u,R=o*c;t[0]=u*m,t[4]=R-_*g,t[8]=x*g+v,t[1]=g,t[5]=a*m,t[9]=-o*m,t[2]=-c*m,t[6]=v*g+x,t[10]=_-R*g}else if(e.order==="XZY"){let _=a*u,v=a*c,x=o*u,R=o*c;t[0]=u*m,t[4]=-g,t[8]=c*m,t[1]=_*g+R,t[5]=a*m,t[9]=v*g-x,t[2]=x*g-v,t[6]=o*m,t[10]=R*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tx,e,nx)}lookAt(e,t,n){let s=this.elements;return Fs.subVectors(e,t),Fs.lengthSq()===0&&(Fs.z=1),Fs.normalize(),pa.crossVectors(n,Fs),pa.lengthSq()===0&&(Math.abs(n.z)===1?Fs.x+=1e-4:Fs.z+=1e-4,Fs.normalize(),pa.crossVectors(n,Fs)),pa.normalize(),pu.crossVectors(Fs,pa),s[0]=pa.x,s[4]=pu.x,s[8]=Fs.x,s[1]=pa.y,s[5]=pu.y,s[9]=Fs.y,s[2]=pa.z,s[6]=pu.z,s[10]=Fs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],u=n[8],c=n[12],m=n[1],g=n[5],_=n[9],v=n[13],x=n[2],R=n[6],E=n[10],y=n[14],X=n[3],O=n[7],D=n[11],re=n[15],Y=s[0],j=s[4],ae=s[8],z=s[12],L=s[1],K=s[5],W=s[9],ge=s[13],_e=s[2],Oe=s[6],xe=s[10],ye=s[14],Me=s[3],Ge=s[7],yt=s[11],gt=s[15];return r[0]=a*Y+o*L+u*_e+c*Me,r[4]=a*j+o*K+u*Oe+c*Ge,r[8]=a*ae+o*W+u*xe+c*yt,r[12]=a*z+o*ge+u*ye+c*gt,r[1]=m*Y+g*L+_*_e+v*Me,r[5]=m*j+g*K+_*Oe+v*Ge,r[9]=m*ae+g*W+_*xe+v*yt,r[13]=m*z+g*ge+_*ye+v*gt,r[2]=x*Y+R*L+E*_e+y*Me,r[6]=x*j+R*K+E*Oe+y*Ge,r[10]=x*ae+R*W+E*xe+y*yt,r[14]=x*z+R*ge+E*ye+y*gt,r[3]=X*Y+O*L+D*_e+re*Me,r[7]=X*j+O*K+D*Oe+re*Ge,r[11]=X*ae+O*W+D*xe+re*yt,r[15]=X*z+O*ge+D*ye+re*gt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],u=e[9],c=e[13],m=e[2],g=e[6],_=e[10],v=e[14],x=e[3],R=e[7],E=e[11],y=e[15];return x*(+r*u*g-s*c*g-r*o*_+n*c*_+s*o*v-n*u*v)+R*(+t*u*v-t*c*_+r*a*_-s*a*v+s*c*m-r*u*m)+E*(+t*c*g-t*o*v-r*a*g+n*a*v+r*o*m-n*c*m)+y*(-s*o*m-t*u*g+t*o*_+s*a*g-n*a*_+n*u*m)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],c=e[7],m=e[8],g=e[9],_=e[10],v=e[11],x=e[12],R=e[13],E=e[14],y=e[15],X=g*E*c-R*_*c+R*u*v-o*E*v-g*u*y+o*_*y,O=x*_*c-m*E*c-x*u*v+a*E*v+m*u*y-a*_*y,D=m*R*c-x*g*c+x*o*v-a*R*v-m*o*y+a*g*y,re=x*g*u-m*R*u-x*o*_+a*R*_+m*o*E-a*g*E,Y=t*X+n*O+s*D+r*re;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/Y;return e[0]=X*j,e[1]=(R*_*r-g*E*r-R*s*v+n*E*v+g*s*y-n*_*y)*j,e[2]=(o*E*r-R*u*r+R*s*c-n*E*c-o*s*y+n*u*y)*j,e[3]=(g*u*r-o*_*r-g*s*c+n*_*c+o*s*v-n*u*v)*j,e[4]=O*j,e[5]=(m*E*r-x*_*r+x*s*v-t*E*v-m*s*y+t*_*y)*j,e[6]=(x*u*r-a*E*r-x*s*c+t*E*c+a*s*y-t*u*y)*j,e[7]=(a*_*r-m*u*r+m*s*c-t*_*c-a*s*v+t*u*v)*j,e[8]=D*j,e[9]=(x*g*r-m*R*r-x*n*v+t*R*v+m*n*y-t*g*y)*j,e[10]=(a*R*r-x*o*r+x*n*c-t*R*c-a*n*y+t*o*y)*j,e[11]=(m*o*r-a*g*r-m*n*c+t*g*c+a*n*v-t*o*v)*j,e[12]=re*j,e[13]=(m*R*s-x*g*s+x*n*_-t*R*_-m*n*E+t*g*E)*j,e[14]=(x*o*s-a*R*s-x*n*u+t*R*u+a*n*E-t*o*E)*j,e[15]=(a*g*s-m*o*s+m*n*u-t*g*u-a*n*_+t*o*_)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,u=e.z,c=r*a,m=r*o;return this.set(c*a+n,c*o-s*u,c*u+s*o,0,c*o+s*u,m*o+n,m*u-s*a,0,c*u-s*o,m*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,u=t._w,c=r+r,m=a+a,g=o+o,_=r*c,v=r*m,x=r*g,R=a*m,E=a*g,y=o*g,X=u*c,O=u*m,D=u*g,re=n.x,Y=n.y,j=n.z;return s[0]=(1-(R+y))*re,s[1]=(v+D)*re,s[2]=(x-O)*re,s[3]=0,s[4]=(v-D)*Y,s[5]=(1-(_+y))*Y,s[6]=(E+X)*Y,s[7]=0,s[8]=(x+O)*j,s[9]=(E-X)*j,s[10]=(1-(_+R))*j,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Uo.set(s[0],s[1],s[2]).length(),a=Uo.set(s[4],s[5],s[6]).length(),o=Uo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],er.copy(this);let c=1/r,m=1/a,g=1/o;return er.elements[0]*=c,er.elements[1]*=c,er.elements[2]*=c,er.elements[4]*=m,er.elements[5]*=m,er.elements[6]*=m,er.elements[8]*=g,er.elements[9]*=g,er.elements[10]*=g,t.setFromRotationMatrix(er),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=gr){let u=this.elements,c=2*r/(t-e),m=2*r/(n-s),g=(t+e)/(t-e),_=(n+s)/(n-s),v,x;if(o===gr)v=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Xl)v=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=g,u[12]=0,u[1]=0,u[5]=m,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=gr){let u=this.elements,c=1/(t-e),m=1/(n-s),g=1/(a-r),_=(t+e)*c,v=(n+s)*m,x,R;if(o===gr)x=(a+r)*g,R=-2*g;else if(o===Xl)x=r*g,R=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=2*c,u[4]=0,u[8]=0,u[12]=-_,u[1]=0,u[5]=2*m,u[9]=0,u[13]=-v,u[2]=0,u[6]=0,u[10]=R,u[14]=-x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Uo=new ne,er=new ci,tx=new ne(0,0,0),nx=new ne(1,1,1),pa=new ne,pu=new ne,Fs=new ne,A0=new ci,R0=new Ti,Vs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],u=s[1],c=s[5],m=s[9],g=s[2],_=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(Fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-m,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(_,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,v),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-Fn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,v),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-Fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-m,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return A0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(A0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return R0.setFromEuler(this),this.setFromQuaternion(R0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vs.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ix=0,C0=new ne,Fo=new Ti,Br=new ci,mu=new ne,zl=new ne,sx=new ne,rx=new Ti,P0=new ne(1,0,0),I0=new ne(0,1,0),L0=new ne(0,0,1),D0={type:"added"},ax={type:"removed"},No={type:"childadded",child:null},Gd={type:"childremoved",child:null},ws=class i extends Hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=il(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ne,t=new Vs,n=new Ti,s=new ne(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ci},normalMatrix:{value:new wn}}),this.matrix=new ci,this.matrixWorld=new ci,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fo.setFromAxisAngle(e,t),this.quaternion.multiply(Fo),this}rotateOnWorldAxis(e,t){return Fo.setFromAxisAngle(e,t),this.quaternion.premultiply(Fo),this}rotateX(e){return this.rotateOnAxis(P0,e)}rotateY(e){return this.rotateOnAxis(I0,e)}rotateZ(e){return this.rotateOnAxis(L0,e)}translateOnAxis(e,t){return C0.copy(e).applyQuaternion(this.quaternion),this.position.add(C0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(P0,e)}translateY(e){return this.translateOnAxis(I0,e)}translateZ(e){return this.translateOnAxis(L0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mu.copy(e):mu.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Br.lookAt(zl,mu,this.up):Br.lookAt(mu,zl,this.up),this.quaternion.setFromRotationMatrix(Br),s&&(Br.extractRotation(s.matrixWorld),Fo.setFromRotationMatrix(Br),this.quaternion.premultiply(Fo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(D0),No.child=e,this.dispatchEvent(No),No.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ax),Gd.child=e,this.dispatchEvent(Gd),Gd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Br.multiply(e.parent.matrixWorld)),e.applyMatrix4(Br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(D0),No.child=e,this.dispatchEvent(No),No.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zl,e,sx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zl,rx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let c=0,m=u.length;c<m;c++){let g=u[c];r(e.shapes,g)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,c=this.material.length;u<c;u++)o.push(r(e.materials,this.material[u]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];s.animations.push(r(e.animations,u))}}if(t){let o=a(e.geometries),u=a(e.materials),c=a(e.textures),m=a(e.images),g=a(e.shapes),_=a(e.skeletons),v=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),c.length>0&&(n.textures=c),m.length>0&&(n.images=m),g.length>0&&(n.shapes=g),_.length>0&&(n.skeletons=_),v.length>0&&(n.animations=v),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let u=[];for(let c in o){let m=o[c];delete m.metadata,u.push(m)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ws.DEFAULT_UP=new ne(0,1,0);ws.DEFAULT_MATRIX_AUTO_UPDATE=!0;ws.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tr=new ne,Or=new ne,Wd=new ne,zr=new ne,Bo=new ne,Oo=new ne,U0=new ne,qd=new ne,Xd=new ne,Zd=new ne,Yd=new Kn,Kd=new Kn,$d=new Kn,va=class i{constructor(e=new ne,t=new ne,n=new ne){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),tr.subVectors(e,t),s.cross(tr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){tr.subVectors(s,t),Or.subVectors(n,t),Wd.subVectors(e,t);let a=tr.dot(tr),o=tr.dot(Or),u=tr.dot(Wd),c=Or.dot(Or),m=Or.dot(Wd),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let _=1/g,v=(c*u-o*m)*_,x=(a*m-o*u)*_;return r.set(1-v-x,x,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zr)===null?!1:zr.x>=0&&zr.y>=0&&zr.x+zr.y<=1}static getInterpolation(e,t,n,s,r,a,o,u){return this.getBarycoord(e,t,n,s,zr)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,zr.x),u.addScaledVector(a,zr.y),u.addScaledVector(o,zr.z),u)}static getInterpolatedAttribute(e,t,n,s,r,a){return Yd.setScalar(0),Kd.setScalar(0),$d.setScalar(0),Yd.fromBufferAttribute(e,t),Kd.fromBufferAttribute(e,n),$d.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yd,r.x),a.addScaledVector(Kd,r.y),a.addScaledVector($d,r.z),a}static isFrontFacing(e,t,n,s){return tr.subVectors(n,t),Or.subVectors(e,t),tr.cross(Or).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tr.subVectors(this.c,this.b),Or.subVectors(this.a,this.b),tr.cross(Or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Bo.subVectors(s,n),Oo.subVectors(r,n),qd.subVectors(e,n);let u=Bo.dot(qd),c=Oo.dot(qd);if(u<=0&&c<=0)return t.copy(n);Xd.subVectors(e,s);let m=Bo.dot(Xd),g=Oo.dot(Xd);if(m>=0&&g<=m)return t.copy(s);let _=u*g-m*c;if(_<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(n).addScaledVector(Bo,a);Zd.subVectors(e,r);let v=Bo.dot(Zd),x=Oo.dot(Zd);if(x>=0&&v<=x)return t.copy(r);let R=v*c-u*x;if(R<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Oo,o);let E=m*x-v*g;if(E<=0&&g-m>=0&&v-x>=0)return U0.subVectors(r,s),o=(g-m)/(g-m+(v-x)),t.copy(s).addScaledVector(U0,o);let y=1/(E+R+_);return a=R*y,o=_*y,t.copy(n).addScaledVector(Bo,a).addScaledVector(Oo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ma={h:0,s:0,l:0},gu={h:0,s:0,l:0};function Jd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Nn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nn.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Nn.workingColorSpace){if(e=$1(e,1),t=Fn(t,0,1),n=Fn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jd(a,r,e+1/3),this.g=Jd(a,r,e),this.b=Jd(a,r,e-1/3)}return Nn.toWorkingColorSpace(this,s),this}setStyle(e,t=Ui){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ui){let n=Bg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}copyLinearToSRGB(e){return this.r=Go(e.r),this.g=Go(e.g),this.b=Go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ui){return Nn.fromWorkingColorSpace(is.copy(this),e),Math.round(Fn(is.r*255,0,255))*65536+Math.round(Fn(is.g*255,0,255))*256+Math.round(Fn(is.b*255,0,255))}getHexString(e=Ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nn.workingColorSpace){Nn.fromWorkingColorSpace(is.copy(this),t);let n=is.r,s=is.g,r=is.b,a=Math.max(n,s,r),o=Math.min(n,s,r),u,c,m=(o+a)/2;if(o===a)u=0,c=0;else{let g=a-o;switch(c=m<=.5?g/(a+o):g/(2-a-o),a){case n:u=(s-r)/g+(s<r?6:0);break;case s:u=(r-n)/g+2;break;case r:u=(n-s)/g+4;break}u/=6}return e.h=u,e.s=c,e.l=m,e}getRGB(e,t=Nn.workingColorSpace){return Nn.fromWorkingColorSpace(is.copy(this),t),e.r=is.r,e.g=is.g,e.b=is.b,e}getStyle(e=Ui){Nn.fromWorkingColorSpace(is.copy(this),e);let t=is.r,n=is.g,s=is.b;return e!==Ui?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ma),this.setHSL(ma.h+e,ma.s+t,ma.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ma),e.getHSL(gu);let n=Ud(ma.h,gu.h,t),s=Ud(ma.s,gu.s,t),r=Ud(ma.l,gu.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},is=new pn;pn.NAMES=Bg;var ox=0,Vr=class extends Hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=il(),this.name="",this.type="Material",this.blending=qa,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fu,this.blendDst=qo,this.blendEquation=_a,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pn(0,0,0),this.blendAlpha=0,this.depthFunc=Xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qa&&(n.blending=this.blending),this.side!==nr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fu&&(n.blendSrc=this.blendSrc),this.blendDst!==qo&&(n.blendDst=this.blendDst),this.blendEquation!==_a&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ga&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ga&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ga&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let u=r[o];delete u.metadata,a.push(u)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$a=class extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vs,this.combine=Mp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wi=new ne,vu=new $e,sn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cp,this.updateRanges=[],this.gpuType=Ws,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vu.fromBufferAttribute(this,t),vu.applyMatrix3(e),this.setXY(t,vu.x,vu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix3(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix4(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyNormalMatrix(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.transformDirection(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Nl(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ss(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nl(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ss(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nl(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ss(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nl(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ss(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nl(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ss(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ss(t,this.array),n=Ss(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ss(t,this.array),n=Ss(n,this.array),s=Ss(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ss(t,this.array),n=Ss(n,this.array),s=Ss(s,this.array),r=Ss(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cp&&(e.usage=this.usage),e}};var Kl=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $l=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var li=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},lx=0,ks=new ci,Qd=new ws,zo=new ne,Ns=new ya,kl=new ya,Zi=new ne,ti=class i extends Hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=il(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fp(e)?$l:Kl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ks.makeRotationFromQuaternion(e),this.applyMatrix4(ks),this}rotateX(e){return ks.makeRotationX(e),this.applyMatrix4(ks),this}rotateY(e){return ks.makeRotationY(e),this.applyMatrix4(ks),this}rotateZ(e){return ks.makeRotationZ(e),this.applyMatrix4(ks),this}translate(e,t,n){return ks.makeTranslation(e,t,n),this.applyMatrix4(ks),this}scale(e,t,n){return ks.makeScale(e,t,n),this.applyMatrix4(ks),this}lookAt(e){return Qd.lookAt(e),Qd.updateMatrix(),this.applyMatrix4(Qd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zo).negate(),this.translate(zo.x,zo.y,zo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new li(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ya);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ns.setFromBufferAttribute(r),this.morphTargetsRelative?(Zi.addVectors(this.boundingBox.min,Ns.min),this.boundingBox.expandByPoint(Zi),Zi.addVectors(this.boundingBox.max,Ns.max),this.boundingBox.expandByPoint(Zi)):(this.boundingBox.expandByPoint(Ns.min),this.boundingBox.expandByPoint(Ns.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ma);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let n=this.boundingSphere.center;if(Ns.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];kl.setFromBufferAttribute(o),this.morphTargetsRelative?(Zi.addVectors(Ns.min,kl.min),Ns.expandByPoint(Zi),Zi.addVectors(Ns.max,kl.max),Ns.expandByPoint(Zi)):(Ns.expandByPoint(kl.min),Ns.expandByPoint(kl.max))}Ns.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],u=this.morphTargetsRelative;for(let c=0,m=o.count;c<m;c++)Zi.fromBufferAttribute(o,c),u&&(zo.fromBufferAttribute(e,c),Zi.add(zo)),s=Math.max(s,n.distanceToSquared(Zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],u=[];for(let ae=0;ae<n.count;ae++)o[ae]=new ne,u[ae]=new ne;let c=new ne,m=new ne,g=new ne,_=new $e,v=new $e,x=new $e,R=new ne,E=new ne;function y(ae,z,L){c.fromBufferAttribute(n,ae),m.fromBufferAttribute(n,z),g.fromBufferAttribute(n,L),_.fromBufferAttribute(r,ae),v.fromBufferAttribute(r,z),x.fromBufferAttribute(r,L),m.sub(c),g.sub(c),v.sub(_),x.sub(_);let K=1/(v.x*x.y-x.x*v.y);isFinite(K)&&(R.copy(m).multiplyScalar(x.y).addScaledVector(g,-v.y).multiplyScalar(K),E.copy(g).multiplyScalar(v.x).addScaledVector(m,-x.x).multiplyScalar(K),o[ae].add(R),o[z].add(R),o[L].add(R),u[ae].add(E),u[z].add(E),u[L].add(E))}let X=this.groups;X.length===0&&(X=[{start:0,count:e.count}]);for(let ae=0,z=X.length;ae<z;++ae){let L=X[ae],K=L.start,W=L.count;for(let ge=K,_e=K+W;ge<_e;ge+=3)y(e.getX(ge+0),e.getX(ge+1),e.getX(ge+2))}let O=new ne,D=new ne,re=new ne,Y=new ne;function j(ae){re.fromBufferAttribute(s,ae),Y.copy(re);let z=o[ae];O.copy(z),O.sub(re.multiplyScalar(re.dot(z))).normalize(),D.crossVectors(Y,z);let K=D.dot(u[ae])<0?-1:1;a.setXYZW(ae,O.x,O.y,O.z,K)}for(let ae=0,z=X.length;ae<z;++ae){let L=X[ae],K=L.start,W=L.count;for(let ge=K,_e=K+W;ge<_e;ge+=3)j(e.getX(ge+0)),j(e.getX(ge+1)),j(e.getX(ge+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,v=n.count;_<v;_++)n.setXYZ(_,0,0,0);let s=new ne,r=new ne,a=new ne,o=new ne,u=new ne,c=new ne,m=new ne,g=new ne;if(e)for(let _=0,v=e.count;_<v;_+=3){let x=e.getX(_+0),R=e.getX(_+1),E=e.getX(_+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,R),a.fromBufferAttribute(t,E),m.subVectors(a,r),g.subVectors(s,r),m.cross(g),o.fromBufferAttribute(n,x),u.fromBufferAttribute(n,R),c.fromBufferAttribute(n,E),o.add(m),u.add(m),c.add(m),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(R,u.x,u.y,u.z),n.setXYZ(E,c.x,c.y,c.z)}else for(let _=0,v=t.count;_<v;_+=3)s.fromBufferAttribute(t,_+0),r.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),m.subVectors(a,r),g.subVectors(s,r),m.cross(g),n.setXYZ(_+0,m.x,m.y,m.z),n.setXYZ(_+1,m.x,m.y,m.z),n.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zi.fromBufferAttribute(e,t),Zi.normalize(),e.setXYZ(t,Zi.x,Zi.y,Zi.z)}toNonIndexed(){function e(o,u){let c=o.array,m=o.itemSize,g=o.normalized,_=new c.constructor(u.length*m),v=0,x=0;for(let R=0,E=u.length;R<E;R++){o.isInterleavedBufferAttribute?v=u[R]*o.data.stride+o.offset:v=u[R]*m;for(let y=0;y<m;y++)_[x++]=c[v++]}return new sn(_,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let u=s[o],c=e(u,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let u=[],c=r[o];for(let m=0,g=c.length;m<g;m++){let _=c[m],v=e(_,n);u.push(v)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,u=a.length;o<u;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let c in u)u[c]!==void 0&&(e[c]=u[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let c=n[u];e.data.attributes[u]=c.toJSON(e.data)}let s={},r=!1;for(let u in this.morphAttributes){let c=this.morphAttributes[u],m=[];for(let g=0,_=c.length;g<_;g++){let v=c[g];m.push(v.toJSON(e.data))}m.length>0&&(s[u]=m,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let m=s[c];this.setAttribute(c,m.clone(t))}let r=e.morphAttributes;for(let c in r){let m=[],g=r[c];for(let _=0,v=g.length;_<v;_++)m.push(g[_].clone(t));this.morphAttributes[c]=m}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,m=a.length;c<m;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},F0=new ci,Ha=new Ka,xu=new Ma,N0=new ne,_u=new ne,yu=new ne,Mu=new ne,jd=new ne,bu=new ne,B0=new ne,Su=new ne,Wn=class extends ws{constructor(e=new ti,t=new $a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){bu.set(0,0,0);for(let u=0,c=r.length;u<c;u++){let m=o[u],g=r[u];m!==0&&(jd.fromBufferAttribute(g,e),a?bu.addScaledVector(jd,m):bu.addScaledVector(jd.sub(t),m))}t.add(bu)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xu.copy(n.boundingSphere),xu.applyMatrix4(r),Ha.copy(e.ray).recast(e.near),!(xu.containsPoint(Ha.origin)===!1&&(Ha.intersectSphere(xu,N0)===null||Ha.origin.distanceToSquared(N0)>(e.far-e.near)**2))&&(F0.copy(r).invert(),Ha.copy(e.ray).applyMatrix4(F0),!(n.boundingBox!==null&&Ha.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ha)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,u=r.attributes.position,c=r.attributes.uv,m=r.attributes.uv1,g=r.attributes.normal,_=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,R=_.length;x<R;x++){let E=_[x],y=a[E.materialIndex],X=Math.max(E.start,v.start),O=Math.min(o.count,Math.min(E.start+E.count,v.start+v.count));for(let D=X,re=O;D<re;D+=3){let Y=o.getX(D),j=o.getX(D+1),ae=o.getX(D+2);s=wu(this,y,e,n,c,m,g,Y,j,ae),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=E.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),R=Math.min(o.count,v.start+v.count);for(let E=x,y=R;E<y;E+=3){let X=o.getX(E),O=o.getX(E+1),D=o.getX(E+2);s=wu(this,a,e,n,c,m,g,X,O,D),s&&(s.faceIndex=Math.floor(E/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let x=0,R=_.length;x<R;x++){let E=_[x],y=a[E.materialIndex],X=Math.max(E.start,v.start),O=Math.min(u.count,Math.min(E.start+E.count,v.start+v.count));for(let D=X,re=O;D<re;D+=3){let Y=D,j=D+1,ae=D+2;s=wu(this,y,e,n,c,m,g,Y,j,ae),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=E.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),R=Math.min(u.count,v.start+v.count);for(let E=x,y=R;E<y;E+=3){let X=E,O=E+1,D=E+2;s=wu(this,a,e,n,c,m,g,X,O,D),s&&(s.faceIndex=Math.floor(E/3),t.push(s))}}}};function cx(i,e,t,n,s,r,a,o){let u;if(e.side===Ki?u=n.intersectTriangle(a,r,s,!0,o):u=n.intersectTriangle(s,r,a,e.side===nr,o),u===null)return null;Su.copy(o),Su.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Su);return c<t.near||c>t.far?null:{distance:c,point:Su.clone(),object:i}}function wu(i,e,t,n,s,r,a,o,u,c){i.getVertexPosition(o,_u),i.getVertexPosition(u,yu),i.getVertexPosition(c,Mu);let m=cx(i,e,t,n,_u,yu,Mu,B0);if(m){let g=new ne;va.getBarycoord(B0,_u,yu,Mu,g),s&&(m.uv=va.getInterpolatedAttribute(s,o,u,c,g,new $e)),r&&(m.uv1=va.getInterpolatedAttribute(r,o,u,c,g,new $e)),a&&(m.normal=va.getInterpolatedAttribute(a,o,u,c,g,new ne),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let _={a:o,b:u,c,normal:new ne,materialIndex:0};va.getNormal(_u,yu,Mu,_.normal),m.face=_,m.barycoord=g}return m}var Yo=class i extends ti{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let u=[],c=[],m=[],g=[],_=0,v=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new li(c,3)),this.setAttribute("normal",new li(m,3)),this.setAttribute("uv",new li(g,2));function x(R,E,y,X,O,D,re,Y,j,ae,z){let L=D/j,K=re/ae,W=D/2,ge=re/2,_e=Y/2,Oe=j+1,xe=ae+1,ye=0,Me=0,Ge=new ne;for(let yt=0;yt<xe;yt++){let gt=yt*K-ge;for(let mn=0;mn<Oe;mn++){let On=mn*L-W;Ge[R]=On*X,Ge[E]=gt*O,Ge[y]=_e,c.push(Ge.x,Ge.y,Ge.z),Ge[R]=0,Ge[E]=0,Ge[y]=Y>0?1:-1,m.push(Ge.x,Ge.y,Ge.z),g.push(mn/j),g.push(1-yt/ae),ye+=1}}for(let yt=0;yt<ae;yt++)for(let gt=0;gt<j;gt++){let mn=_+gt+Oe*yt,On=_+gt+Oe*(yt+1),Fe=_+(gt+1)+Oe*(yt+1),et=_+(gt+1)+Oe*yt;u.push(mn,On,et),u.push(On,Fe,et),Me+=6}o.addGroup(v,Me,z),v+=Me,_+=ye}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function so(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function os(i){let e={};for(let t=0;t<i.length;t++){let n=so(i[t]);for(let s in n)e[s]=n[s]}return e}function ux(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Np(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nn.workingColorSpace}var Xr={clone:so,merge:os},hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hx,this.fragmentShader=fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=so(e.uniforms),this.uniformsGroups=ux(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Jl=class extends ws{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ci,this.projectionMatrix=new ci,this.projectionMatrixInverse=new ci,this.coordinateSystem=gr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ga=new ne,O0=new $e,z0=new $e,ss=class extends Jl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zu*2*Math.atan(Math.tan(Dd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ga.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ga.x,ga.y).multiplyScalar(-e/ga.z),ga.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ga.x,ga.y).multiplyScalar(-e/ga.z)}getViewSize(e,t){return this.getViewBounds(e,O0,z0),t.subVectors(z0,O0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/u,t-=a.offsetY*n/c,s*=a.width/u,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ko=-90,Ho=1,Gu=class extends ws{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ss(ko,Ho,e,t);s.layers=this.layers,this.add(s);let r=new ss(ko,Ho,e,t);r.layers=this.layers,this.add(r);let a=new ss(ko,Ho,e,t);a.layers=this.layers,this.add(a);let o=new ss(ko,Ho,e,t);o.layers=this.layers,this.add(o);let u=new ss(ko,Ho,e,t);u.layers=this.layers,this.add(u);let c=new ss(ko,Ho,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,u]=t;for(let c of t)this.remove(c);if(e===gr)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Xl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,u,c,m]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,u),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=R,e.setRenderTarget(n,5,s),e.render(t,m),e.setRenderTarget(g,_,v),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ql=class extends Yi{constructor(e,t,n,s,r,a,o,u,c,m){e=e!==void 0?e:[],t=t!==void 0?t:eo,super(e,t,n,s,r,a,o,u,c,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wu=class extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ql(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bs}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yo(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:so(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ki,blending:ir});r.uniforms.tEquirect.value=t;let a=new Wn(s,r),o=t.minFilter;return t.minFilter===Ta&&(t.minFilter=Bs),new Gu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var jl=class extends ws{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vs,this.environmentIntensity=1,this.environmentRotation=new Vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ko=class extends Yi{constructor(e=null,t=1,n=1,s,r,a,o,u,c=rs,m=rs,g,_){super(null,a,o,u,c,m,s,r,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ep=new ne,dx=new ne,px=new wn,Hs=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ep.subVectors(n,t).cross(dx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ep),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||px.getNormalMatrix(e),s=this.coplanarPoint(ep).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Va=new Ma,Eu=new ne,ec=class{constructor(e=new Hs,t=new Hs,n=new Hs,s=new Hs,r=new Hs,a=new Hs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gr){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],u=s[3],c=s[4],m=s[5],g=s[6],_=s[7],v=s[8],x=s[9],R=s[10],E=s[11],y=s[12],X=s[13],O=s[14],D=s[15];if(n[0].setComponents(u-r,_-c,E-v,D-y).normalize(),n[1].setComponents(u+r,_+c,E+v,D+y).normalize(),n[2].setComponents(u+a,_+m,E+x,D+X).normalize(),n[3].setComponents(u-a,_-m,E-x,D-X).normalize(),n[4].setComponents(u-o,_-g,E-R,D-O).normalize(),t===gr)n[5].setComponents(u+o,_+g,E+R,D+O).normalize();else if(t===Xl)n[5].setComponents(o,g,R,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Va.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Va.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Va)}intersectsSprite(e){return Va.center.set(0,0,0),Va.radius=.7071067811865476,Va.applyMatrix4(e.matrixWorld),this.intersectsSphere(Va)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Eu.x=s.normal.x>0?e.max.x:e.min.x,Eu.y=s.normal.y>0?e.max.y:e.min.y,Eu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qu=class extends Vr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xu=new ne,Zu=new ne,k0=new ci,Hl=new Ka,Tu=new Ma,tp=new ne,H0=new ne,Yu=class extends ws{constructor(e=new ti,t=new qu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xu.fromBufferAttribute(t,s-1),Zu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xu.distanceTo(Zu);e.setAttribute("lineDistance",new li(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tu.copy(n.boundingSphere),Tu.applyMatrix4(s),Tu.radius+=r,e.ray.intersectsSphere(Tu)===!1)return;k0.copy(s).invert(),Hl.copy(e.ray).applyMatrix4(k0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=this.isLineSegments?2:1,m=n.index,_=n.attributes.position;if(m!==null){let v=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count);for(let R=v,E=x-1;R<E;R+=c){let y=m.getX(R),X=m.getX(R+1),O=Au(this,e,Hl,u,y,X);O&&t.push(O)}if(this.isLineLoop){let R=m.getX(x-1),E=m.getX(v),y=Au(this,e,Hl,u,R,E);y&&t.push(y)}}else{let v=Math.max(0,a.start),x=Math.min(_.count,a.start+a.count);for(let R=v,E=x-1;R<E;R+=c){let y=Au(this,e,Hl,u,R,R+1);y&&t.push(y)}if(this.isLineLoop){let R=Au(this,e,Hl,u,x-1,v);R&&t.push(R)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Au(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Xu.fromBufferAttribute(a,s),Zu.fromBufferAttribute(a,r),t.distanceSqToSegment(Xu,Zu,tp,H0)>n)return;tp.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(tp);if(!(u<e.near||u>e.far))return{distance:u,point:H0.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var V0=new ne,G0=new ne,Gr=class extends Yu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)V0.fromBufferAttribute(t,s),G0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+V0.distanceTo(G0);e.setAttribute("lineDistance",new li(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ku=class extends Vr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},W0=new ci,up=new Ka,Ru=new Ma,Cu=new ne,ba=class extends ws{constructor(e=new ti,t=new Ku){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ru.copy(n.boundingSphere),Ru.applyMatrix4(s),Ru.radius+=r,e.ray.intersectsSphere(Ru)===!1)return;W0.copy(s).invert(),up.copy(e.ray).applyMatrix4(W0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=n.index,g=n.attributes.position;if(c!==null){let _=Math.max(0,a.start),v=Math.min(c.count,a.start+a.count);for(let x=_,R=v;x<R;x++){let E=c.getX(x);Cu.fromBufferAttribute(g,E),q0(Cu,E,u,s,e,t,this)}}else{let _=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let x=_,R=v;x<R;x++)Cu.fromBufferAttribute(g,x),q0(Cu,x,u,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function q0(i,e,t,n,s,r,a){let o=up.distanceSqToPoint(i);if(o<t){let u=new ne;up.closestPointToPoint(i,u),u.applyMatrix4(n);let c=s.ray.origin.distanceTo(u);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var vr=class extends ws{constructor(){super(),this.isGroup=!0,this.type="Group"}},$o=class extends Yi{constructor(e,t,n,s,r,a,o,u,c){super(e,t,n,s,r,a,o,u,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Bs,this.magFilter=r!==void 0?r:Bs,this.generateMipmaps=!1;let m=this;function g(){m.needsUpdate=!0,e.requestVideoFrameCallback(g)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(g)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var tc=class extends Yi{constructor(e,t,n,s,r,a,o,u,c,m=Wa){if(m!==Wa&&m!==Za)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&m===Wa&&(n=Aa),n===void 0&&m===Za&&(n=no),super(null,s,r,a,o,u,m,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:rs,this.minFilter=u!==void 0?u:rs,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Os=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,u=r-1,c;for(;o<=u;)if(s=Math.floor(o+(u-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)u=s-1;else{u=s;break}if(s=u,n[s]===a)return s/(r-1);let m=n[s],_=n[s+1]-m,v=(a-m)/_;return(s+v)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),u=t||(a.isVector2?new $e:new ne);return u.copy(o).sub(a).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new ne,s=[],r=[],a=[],o=new ne,u=new ci;for(let v=0;v<=e;v++){let x=v/e;s[v]=this.getTangentAt(x,new ne)}r[0]=new ne,a[0]=new ne;let c=Number.MAX_VALUE,m=Math.abs(s[0].x),g=Math.abs(s[0].y),_=Math.abs(s[0].z);m<=c&&(c=m,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),_<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let v=1;v<=e;v++){if(r[v]=r[v-1].clone(),a[v]=a[v-1].clone(),o.crossVectors(s[v-1],s[v]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Fn(s[v-1].dot(s[v]),-1,1));r[v].applyMatrix4(u.makeRotationAxis(o,x))}a[v].crossVectors(s[v],r[v])}if(t===!0){let v=Math.acos(Fn(r[0].dot(r[e]),-1,1));v/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(v=-v);for(let x=1;x<=e;x++)r[x].applyMatrix4(u.makeRotationAxis(s[x],v*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Jo=class extends Os{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(e,t=new $e){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,u=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let m=Math.cos(this.aRotation),g=Math.sin(this.aRotation),_=u-this.aX,v=c-this.aY;u=_*m-v*g+this.aX,c=_*g+v*m+this.aY}return n.set(u,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$u=class extends Jo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bp(){let i=0,e=0,t=0,n=0;function s(r,a,o,u){i=r,e=o,t=-3*r+3*a-2*o-u,n=2*r-2*a+o+u}return{initCatmullRom:function(r,a,o,u,c){s(a,o,c*(o-r),c*(u-a))},initNonuniformCatmullRom:function(r,a,o,u,c,m,g){let _=(a-r)/c-(o-r)/(c+m)+(o-a)/m,v=(o-a)/m-(u-a)/(m+g)+(u-o)/g;_*=m,v*=m,s(a,o,_,v)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Pu=new ne,np=new Bp,ip=new Bp,sp=new Bp,Ju=class extends Os{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new ne){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:u===0&&o===r-1&&(o=r-2,u=1);let c,m;this.closed||o>0?c=s[(o-1)%r]:(Pu.subVectors(s[0],s[1]).add(s[0]),c=Pu);let g=s[o%r],_=s[(o+1)%r];if(this.closed||o+2<r?m=s[(o+2)%r]:(Pu.subVectors(s[r-1],s[r-2]).add(s[r-1]),m=Pu),this.curveType==="centripetal"||this.curveType==="chordal"){let v=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(g),v),R=Math.pow(g.distanceToSquared(_),v),E=Math.pow(_.distanceToSquared(m),v);R<1e-4&&(R=1),x<1e-4&&(x=R),E<1e-4&&(E=R),np.initNonuniformCatmullRom(c.x,g.x,_.x,m.x,x,R,E),ip.initNonuniformCatmullRom(c.y,g.y,_.y,m.y,x,R,E),sp.initNonuniformCatmullRom(c.z,g.z,_.z,m.z,x,R,E)}else this.curveType==="catmullrom"&&(np.initCatmullRom(c.x,g.x,_.x,m.x,this.tension),ip.initCatmullRom(c.y,g.y,_.y,m.y,this.tension),sp.initCatmullRom(c.z,g.z,_.z,m.z,this.tension));return n.set(np.calc(u),ip.calc(u),sp.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function X0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,u=i*o;return(2*t-2*n+r+a)*u+(-3*t+3*n-2*r-a)*o+r*i+t}function mx(i,e){let t=1-i;return t*t*e}function gx(i,e){return 2*(1-i)*i*e}function vx(i,e){return i*i*e}function Vl(i,e,t,n){return mx(i,e)+gx(i,t)+vx(i,n)}function xx(i,e){let t=1-i;return t*t*t*e}function _x(i,e){let t=1-i;return 3*t*t*i*e}function yx(i,e){return 3*(1-i)*i*i*e}function Mx(i,e){return i*i*i*e}function Gl(i,e,t,n,s){return xx(i,e)+_x(i,t)+yx(i,n)+Mx(i,s)}var nc=class extends Os{constructor(e=new $e,t=new $e,n=new $e,s=new $e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $e){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gl(e,s.x,r.x,a.x,o.x),Gl(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qu=class extends Os{constructor(e=new ne,t=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gl(e,s.x,r.x,a.x,o.x),Gl(e,s.y,r.y,a.y,o.y),Gl(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends Os{constructor(e=new $e,t=new $e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ju=class extends Os{constructor(e=new ne,t=new ne){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Os{constructor(e=new $e,t=new $e,n=new $e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $e){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vl(e,s.x,r.x,a.x),Vl(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eh=class extends Os{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vl(e,s.x,r.x,a.x),Vl(e,s.y,r.y,a.y),Vl(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends Os{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new $e){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,u=s[a===0?a:a-1],c=s[a],m=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(X0(o,u.x,c.x,m.x,g.x),X0(o,u.y,c.y,m.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new $e().fromArray(s))}return this}},hp=Object.freeze({__proto__:null,ArcCurve:$u,CatmullRomCurve3:Ju,CubicBezierCurve:nc,CubicBezierCurve3:Qu,EllipseCurve:Jo,LineCurve:ic,LineCurve3:ju,QuadraticBezierCurve:sc,QuadraticBezierCurve3:eh,SplineCurve:rc}),th=class extends Os{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],u=o.getLength(),c=u===0?0:1-a/u;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(o);for(let c=0;c<u.length;c++){let m=u[c];n&&n.equals(m)||(t.push(m),n=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new hp[s.type]().fromJSON(s))}return this}},ac=class extends th{constructor(e){super(),this.type="Path",this.currentPoint=new $e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ic(this.currentPoint.clone(),new $e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new sc(this.currentPoint.clone(),new $e(e,t),new $e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new nc(this.currentPoint.clone(),new $e(e,t),new $e(n,s),new $e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new rc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+o,t+u,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,u){let c=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+c,t+m,n,s,r,a,o,u),this}absellipse(e,t,n,s,r,a,o,u){let c=new Jo(e,t,n,s,r,a,o,u);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let m=c.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Qo=class extends ac{constructor(e){super(e),this.uuid=il(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ac().fromJSON(s))}return this}},bx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Og(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,u,c,m,g,_,v;if(n&&(r=Ax(i,e,r,t)),i.length>80*t){o=c=i[0],u=m=i[1];for(let x=t;x<s;x+=t)g=i[x],_=i[x+1],g<o&&(o=g),_<u&&(u=_),g>c&&(c=g),_>m&&(m=_);v=Math.max(c-o,m-u),v=v!==0?32767/v:0}return oc(r,a,t,o,u,v,0),a}};function Og(i,e,t,n,s){let r,a;if(s===Ox(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Z0(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Z0(r,i[r],i[r+1],a);return a&&uf(a,a.next)&&(cc(a),a=a.next),a}function Ja(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(uf(t,t.next)||fi(t.prev,t,t.next)===0)){if(cc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oc(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Lx(i,n,s,r);let o=i,u,c;for(;i.prev!==i.next;){if(u=i.prev,c=i.next,r?wx(i,n,s,r):Sx(i)){e.push(u.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),cc(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ex(Ja(i),e,t),oc(i,e,t,n,s,r,2)):a===2&&Tx(i,e,t,n,s,r):oc(Ja(i),e,t,n,s,r,1);break}}}function Sx(i){let e=i.prev,t=i,n=i.next;if(fi(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,u=t.y,c=n.y,m=s<r?s<a?s:a:r<a?r:a,g=o<u?o<c?o:c:u<c?u:c,_=s>r?s>a?s:a:r>a?r:a,v=o>u?o>c?o:c:u>c?u:c,x=n.next;for(;x!==e;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=v&&Vo(s,o,r,u,a,c,x.x,x.y)&&fi(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function wx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(fi(s,r,a)>=0)return!1;let o=s.x,u=r.x,c=a.x,m=s.y,g=r.y,_=a.y,v=o<u?o<c?o:c:u<c?u:c,x=m<g?m<_?m:_:g<_?g:_,R=o>u?o>c?o:c:u>c?u:c,E=m>g?m>_?m:_:g>_?g:_,y=fp(v,x,e,t,n),X=fp(R,E,e,t,n),O=i.prevZ,D=i.nextZ;for(;O&&O.z>=y&&D&&D.z<=X;){if(O.x>=v&&O.x<=R&&O.y>=x&&O.y<=E&&O!==s&&O!==a&&Vo(o,m,u,g,c,_,O.x,O.y)&&fi(O.prev,O,O.next)>=0||(O=O.prevZ,D.x>=v&&D.x<=R&&D.y>=x&&D.y<=E&&D!==s&&D!==a&&Vo(o,m,u,g,c,_,D.x,D.y)&&fi(D.prev,D,D.next)>=0))return!1;D=D.nextZ}for(;O&&O.z>=y;){if(O.x>=v&&O.x<=R&&O.y>=x&&O.y<=E&&O!==s&&O!==a&&Vo(o,m,u,g,c,_,O.x,O.y)&&fi(O.prev,O,O.next)>=0)return!1;O=O.prevZ}for(;D&&D.z<=X;){if(D.x>=v&&D.x<=R&&D.y>=x&&D.y<=E&&D!==s&&D!==a&&Vo(o,m,u,g,c,_,D.x,D.y)&&fi(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function Ex(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!uf(s,r)&&zg(s,n,n.next,r)&&lc(s,r)&&lc(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),cc(n),cc(n.next),n=i=r),n=n.next}while(n!==i);return Ja(n)}function Tx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Fx(a,o)){let u=kg(a,o);a=Ja(a,a.next),u=Ja(u,u.next),oc(a,e,t,n,s,r,0),oc(u,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ax(i,e,t,n){let s=[],r,a,o,u,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,u=r<a-1?e[r+1]*n:i.length,c=Og(i,o,u,n,!1),c===c.next&&(c.steiner=!0),s.push(Ux(c));for(s.sort(Rx),r=0;r<s.length;r++)t=Cx(s[r],t);return t}function Rx(i,e){return i.x-e.x}function Cx(i,e){let t=Px(i,e);if(!t)return e;let n=kg(t,i);return Ja(n,n.next),Ja(t,t.next)}function Px(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=r&&_>n&&(n=_,s=t.x<t.next.x?t:t.next,_===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,u=s.x,c=s.y,m=1/0,g;t=s;do r>=t.x&&t.x>=u&&r!==t.x&&Vo(a<c?r:n,a,u,c,a<c?n:r,a,t.x,t.y)&&(g=Math.abs(a-t.y)/(r-t.x),lc(t,i)&&(g<m||g===m&&(t.x>s.x||t.x===s.x&&Ix(s,t)))&&(s=t,m=g)),t=t.next;while(t!==o);return s}function Ix(i,e){return fi(i.prev,i,e.prev)<0&&fi(e.next,i,i.next)<0}function Lx(i,e,t,n){let s=i;do s.z===0&&(s.z=fp(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dx(s)}function Dx(i){let e,t,n,s,r,a,o,u,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(u=c;o>0||u>0&&n;)o!==0&&(u===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,u--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function fp(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ux(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Vo(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Fx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Nx(i,e)&&(lc(i,e)&&lc(e,i)&&Bx(i,e)&&(fi(i.prev,i,e.prev)||fi(i,e.prev,e))||uf(i,e)&&fi(i.prev,i,i.next)>0&&fi(e.prev,e,e.next)>0)}function fi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function uf(i,e){return i.x===e.x&&i.y===e.y}function zg(i,e,t,n){let s=Lu(fi(i,e,t)),r=Lu(fi(i,e,n)),a=Lu(fi(t,n,i)),o=Lu(fi(t,n,e));return!!(s!==r&&a!==o||s===0&&Iu(i,t,e)||r===0&&Iu(i,n,e)||a===0&&Iu(t,i,n)||o===0&&Iu(t,e,n))}function Iu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Lu(i){return i>0?1:i<0?-1:0}function Nx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&zg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function lc(i,e){return fi(i.prev,i,i.next)<0?fi(i,e,i.next)>=0&&fi(i,i.prev,e)>=0:fi(i,e,i.prev)<0||fi(i,i.next,e)<0}function Bx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kg(i,e){let t=new dp(i.i,i.x,i.y),n=new dp(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Z0(i,e,t,n){let s=new dp(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dp(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ox(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Wo=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Y0(e),K0(n,e);let a=e.length;t.forEach(Y0);for(let u=0;u<t.length;u++)s.push(a),a+=t[u].length,K0(n,t[u]);let o=bx.triangulate(n,s);for(let u=0;u<o.length;u+=3)r.push(o.slice(u,u+3));return r}};function Y0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function K0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var uc=class i extends ti{constructor(e=new Qo([new $e(.5,.5),new $e(-.5,.5),new $e(-.5,-.5),new $e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,u=e.length;o<u;o++){let c=e[o];a(c)}this.setAttribute("position",new li(s,3)),this.setAttribute("uv",new li(r,2)),this.computeVertexNormals();function a(o){let u=[],c=t.curveSegments!==void 0?t.curveSegments:12,m=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,_=t.bevelEnabled!==void 0?t.bevelEnabled:!0,v=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:v-.1,R=t.bevelOffset!==void 0?t.bevelOffset:0,E=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,X=t.UVGenerator!==void 0?t.UVGenerator:zx,O,D=!1,re,Y,j,ae;y&&(O=y.getSpacedPoints(m),D=!0,_=!1,re=y.computeFrenetFrames(m,!1),Y=new ne,j=new ne,ae=new ne),_||(E=0,v=0,x=0,R=0);let z=o.extractPoints(c),L=z.shape,K=z.holes;if(!Wo.isClockWise(L)){L=L.reverse();for(let Ie=0,Ke=K.length;Ie<Ke;Ie++){let B=K[Ie];Wo.isClockWise(B)&&(K[Ie]=B.reverse())}}let ge=Wo.triangulateShape(L,K),_e=L;for(let Ie=0,Ke=K.length;Ie<Ke;Ie++){let B=K[Ie];L=L.concat(B)}function Oe(Ie,Ke,B){return Ke||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ie.clone().addScaledVector(Ke,B)}let xe=L.length,ye=ge.length;function Me(Ie,Ke,B){let kt,qe,Mt,We=Ie.x-Ke.x,tn=Ie.y-Ke.y,St=B.x-Ie.x,F=B.y-Ie.y,A=We*We+tn*tn,le=We*F-tn*St;if(Math.abs(le)>Number.EPSILON){let Ee=Math.sqrt(A),He=Math.sqrt(St*St+F*F),Le=Ke.x-tn/Ee,Ot=Ke.y+We/Ee,dt=B.x-F/He,ct=B.y+St/He,In=((dt-Le)*F-(ct-Ot)*St)/(We*F-tn*St);kt=Le+We*In-Ie.x,qe=Ot+tn*In-Ie.y;let Xe=kt*kt+qe*qe;if(Xe<=2)return new $e(kt,qe);Mt=Math.sqrt(Xe/2)}else{let Ee=!1;We>Number.EPSILON?St>Number.EPSILON&&(Ee=!0):We<-Number.EPSILON?St<-Number.EPSILON&&(Ee=!0):Math.sign(tn)===Math.sign(F)&&(Ee=!0),Ee?(kt=-tn,qe=We,Mt=Math.sqrt(A)):(kt=We,qe=tn,Mt=Math.sqrt(A/2))}return new $e(kt/Mt,qe/Mt)}let Ge=[];for(let Ie=0,Ke=_e.length,B=Ke-1,kt=Ie+1;Ie<Ke;Ie++,B++,kt++)B===Ke&&(B=0),kt===Ke&&(kt=0),Ge[Ie]=Me(_e[Ie],_e[B],_e[kt]);let yt=[],gt,mn=Ge.concat();for(let Ie=0,Ke=K.length;Ie<Ke;Ie++){let B=K[Ie];gt=[];for(let kt=0,qe=B.length,Mt=qe-1,We=kt+1;kt<qe;kt++,Mt++,We++)Mt===qe&&(Mt=0),We===qe&&(We=0),gt[kt]=Me(B[kt],B[Mt],B[We]);yt.push(gt),mn=mn.concat(gt)}for(let Ie=0;Ie<E;Ie++){let Ke=Ie/E,B=v*Math.cos(Ke*Math.PI/2),kt=x*Math.sin(Ke*Math.PI/2)+R;for(let qe=0,Mt=_e.length;qe<Mt;qe++){let We=Oe(_e[qe],Ge[qe],kt);st(We.x,We.y,-B)}for(let qe=0,Mt=K.length;qe<Mt;qe++){let We=K[qe];gt=yt[qe];for(let tn=0,St=We.length;tn<St;tn++){let F=Oe(We[tn],gt[tn],kt);st(F.x,F.y,-B)}}}let On=x+R;for(let Ie=0;Ie<xe;Ie++){let Ke=_?Oe(L[Ie],mn[Ie],On):L[Ie];D?(j.copy(re.normals[0]).multiplyScalar(Ke.x),Y.copy(re.binormals[0]).multiplyScalar(Ke.y),ae.copy(O[0]).add(j).add(Y),st(ae.x,ae.y,ae.z)):st(Ke.x,Ke.y,0)}for(let Ie=1;Ie<=m;Ie++)for(let Ke=0;Ke<xe;Ke++){let B=_?Oe(L[Ke],mn[Ke],On):L[Ke];D?(j.copy(re.normals[Ie]).multiplyScalar(B.x),Y.copy(re.binormals[Ie]).multiplyScalar(B.y),ae.copy(O[Ie]).add(j).add(Y),st(ae.x,ae.y,ae.z)):st(B.x,B.y,g/m*Ie)}for(let Ie=E-1;Ie>=0;Ie--){let Ke=Ie/E,B=v*Math.cos(Ke*Math.PI/2),kt=x*Math.sin(Ke*Math.PI/2)+R;for(let qe=0,Mt=_e.length;qe<Mt;qe++){let We=Oe(_e[qe],Ge[qe],kt);st(We.x,We.y,g+B)}for(let qe=0,Mt=K.length;qe<Mt;qe++){let We=K[qe];gt=yt[qe];for(let tn=0,St=We.length;tn<St;tn++){let F=Oe(We[tn],gt[tn],kt);D?st(F.x,F.y+O[m-1].y,O[m-1].x+B):st(F.x,F.y,g+B)}}}Fe(),et();function Fe(){let Ie=s.length/3;if(_){let Ke=0,B=xe*Ke;for(let kt=0;kt<ye;kt++){let qe=ge[kt];Et(qe[2]+B,qe[1]+B,qe[0]+B)}Ke=m+E*2,B=xe*Ke;for(let kt=0;kt<ye;kt++){let qe=ge[kt];Et(qe[0]+B,qe[1]+B,qe[2]+B)}}else{for(let Ke=0;Ke<ye;Ke++){let B=ge[Ke];Et(B[2],B[1],B[0])}for(let Ke=0;Ke<ye;Ke++){let B=ge[Ke];Et(B[0]+xe*m,B[1]+xe*m,B[2]+xe*m)}}n.addGroup(Ie,s.length/3-Ie,0)}function et(){let Ie=s.length/3,Ke=0;Bt(_e,Ke),Ke+=_e.length;for(let B=0,kt=K.length;B<kt;B++){let qe=K[B];Bt(qe,Ke),Ke+=qe.length}n.addGroup(Ie,s.length/3-Ie,1)}function Bt(Ie,Ke){let B=Ie.length;for(;--B>=0;){let kt=B,qe=B-1;qe<0&&(qe=Ie.length-1);for(let Mt=0,We=m+E*2;Mt<We;Mt++){let tn=xe*Mt,St=xe*(Mt+1),F=Ke+kt+tn,A=Ke+qe+tn,le=Ke+qe+St,Ee=Ke+kt+St;qt(F,A,le,Ee)}}}function st(Ie,Ke,B){u.push(Ie),u.push(Ke),u.push(B)}function Et(Ie,Ke,B){Dt(Ie),Dt(Ke),Dt(B);let kt=s.length/3,qe=X.generateTopUV(n,s,kt-3,kt-2,kt-1);Dn(qe[0]),Dn(qe[1]),Dn(qe[2])}function qt(Ie,Ke,B,kt){Dt(Ie),Dt(Ke),Dt(kt),Dt(Ke),Dt(B),Dt(kt);let qe=s.length/3,Mt=X.generateSideWallUV(n,s,qe-6,qe-3,qe-2,qe-1);Dn(Mt[0]),Dn(Mt[1]),Dn(Mt[3]),Dn(Mt[1]),Dn(Mt[2]),Dn(Mt[3])}function Dt(Ie){s.push(u[Ie*3+0]),s.push(u[Ie*3+1]),s.push(u[Ie*3+2])}function Dn(Ie){r.push(Ie.x),r.push(Ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return kx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hp[s.type]().fromJSON(s)),new i(n,e.options)}},zx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],u=e[n*3+1],c=e[s*3],m=e[s*3+1];return[new $e(r,a),new $e(o,u),new $e(c,m)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],u=e[t*3+2],c=e[n*3],m=e[n*3+1],g=e[n*3+2],_=e[s*3],v=e[s*3+1],x=e[s*3+2],R=e[r*3],E=e[r*3+1],y=e[r*3+2];return Math.abs(o-m)<Math.abs(a-c)?[new $e(a,1-u),new $e(c,1-g),new $e(_,1-x),new $e(R,1-y)]:[new $e(o,1-u),new $e(m,1-g),new $e(v,1-x),new $e(E,1-y)]}};function kx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Es=class i extends ti{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),u=Math.floor(s),c=o+1,m=u+1,g=e/o,_=t/u,v=[],x=[],R=[],E=[];for(let y=0;y<m;y++){let X=y*_-a;for(let O=0;O<c;O++){let D=O*g-r;x.push(D,-X,0),R.push(0,0,1),E.push(O/o),E.push(1-y/u)}}for(let y=0;y<u;y++)for(let X=0;X<o;X++){let O=X+c*y,D=X+c*(y+1),re=X+1+c*(y+1),Y=X+1+c*y;v.push(O,D,Y),v.push(D,re,Y)}this.setIndex(v),this.setAttribute("position",new li(x,3)),this.setAttribute("normal",new li(R,3)),this.setAttribute("uv",new li(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var hc=class i extends ti{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+o,Math.PI),c=0,m=[],g=new ne,_=new ne,v=[],x=[],R=[],E=[];for(let y=0;y<=n;y++){let X=[],O=y/n,D=0;y===0&&a===0?D=.5/t:y===n&&u===Math.PI&&(D=-.5/t);for(let re=0;re<=t;re++){let Y=re/t;g.x=-e*Math.cos(s+Y*r)*Math.sin(a+O*o),g.y=e*Math.cos(a+O*o),g.z=e*Math.sin(s+Y*r)*Math.sin(a+O*o),x.push(g.x,g.y,g.z),_.copy(g).normalize(),R.push(_.x,_.y,_.z),E.push(Y+D,1-O),X.push(c++)}m.push(X)}for(let y=0;y<n;y++)for(let X=0;X<t;X++){let O=m[y][X+1],D=m[y][X],re=m[y+1][X],Y=m[y+1][X+1];(y!==0||a>0)&&v.push(O,D,Y),(y!==n-1||u<Math.PI)&&v.push(D,re,Y)}this.setIndex(v),this.setAttribute("position",new li(x,3)),this.setAttribute("normal",new li(R,3)),this.setAttribute("uv",new li(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fc=class extends Sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var nh=class extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ih=class extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Du(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qa=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sh=class extends Qa{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rp,endingEnd:rp}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],u=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ap:r=e,o=2*t-n;break;case op:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(u===void 0)switch(this.getSettings_().endingEnd){case ap:a=e,u=2*n-t;break;case op:a=1,u=n+s[1]-s[0];break;default:a=e-1,u=t}let c=(n-t)*.5,m=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(u-n),this._offsetPrev=r*m,this._offsetNext=a*m}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,c=u-o,m=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,v=this._weightNext,x=(n-t)/(s-t),R=x*x,E=R*x,y=-_*E+2*_*R-_*x,X=(1+_)*E+(-1.5-2*_)*R+(-.5+_)*x+1,O=(-1-v)*E+(1.5+v)*R+.5*x,D=v*E-v*R;for(let re=0;re!==o;++re)r[re]=y*a[m+re]+X*a[c+re]+O*a[u+re]+D*a[g+re];return r}},rh=class extends Qa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,c=u-o,m=(n-t)/(s-t),g=1-m;for(let _=0;_!==o;++_)r[_]=a[c+_]*g+a[u+_]*m;return r}},ah=class extends Qa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gs=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Du(t,this.TimeBufferType),this.values=Du(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Du(e.times,Array),values:Du(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wl:t=this.InterpolantFactoryMethodDiscrete;break;case Ou:t=this.InterpolantFactoryMethodLinear;break;case Uu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wl;case this.InterpolantFactoryMethodLinear:return Ou;case this.InterpolantFactoryMethodSmooth:return Uu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let u=n[o];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,u),e=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,u,a),e=!1;break}a=u}if(s!==void 0&&Hx(s))for(let o=0,u=s.length;o!==u;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uu,r=e.length-1,a=1;for(let o=1;o<r;++o){let u=!1,c=e[o],m=e[o+1];if(c!==m&&(o!==1||c!==e[0]))if(s)u=!0;else{let g=o*n,_=g-n,v=g+n;for(let x=0;x!==n;++x){let R=t[g+x];if(R!==t[_+x]||R!==t[v+x]){u=!0;break}}}if(u){if(o!==a){e[a]=e[o];let g=o*n,_=a*n;for(let v=0;v!==n;++v)t[_+v]=t[g+v]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,u=a*n,c=0;c!==n;++c)t[u+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Gs.prototype.TimeBufferType=Float32Array;Gs.prototype.ValueBufferType=Float32Array;Gs.prototype.DefaultInterpolation=Ou;var Sa=class extends Gs{constructor(e,t,n){super(e,t,n)}};Sa.prototype.ValueTypeName="bool";Sa.prototype.ValueBufferType=Array;Sa.prototype.DefaultInterpolation=Wl;Sa.prototype.InterpolantFactoryMethodLinear=void 0;Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends Gs{};oh.prototype.ValueTypeName="color";var lh=class extends Gs{};lh.prototype.ValueTypeName="number";var ch=class extends Qa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(n-t)/(s-t),c=e*o;for(let m=c+o;c!==m;c+=4)Ti.slerpFlat(r,0,a,c-o,a,c,u);return r}},dc=class extends Gs{InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}};dc.prototype.ValueTypeName="quaternion";dc.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends Gs{constructor(e,t,n){super(e,t,n)}};wa.prototype.ValueTypeName="string";wa.prototype.ValueBufferType=Array;wa.prototype.DefaultInterpolation=Wl;wa.prototype.InterpolantFactoryMethodLinear=void 0;wa.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends Gs{};uh.prototype.ValueTypeName="vector";var pp={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},hh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,u,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(m){o++,r===!1&&s.onStart!==void 0&&s.onStart(m,a,o),r=!0},this.itemEnd=function(m){a++,s.onProgress!==void 0&&s.onProgress(m,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return u?u(m):m},this.setURLModifier=function(m){return u=m,this},this.addHandler=function(m,g){return c.push(m,g),this},this.removeHandler=function(m){let g=c.indexOf(m);return g!==-1&&c.splice(g,2),this},this.getHandler=function(m){for(let g=0,_=c.length;g<_;g+=2){let v=c[g],x=c[g+1];if(v.global&&(v.lastIndex=0),v.test(m))return x}return null}}},Hg=new hh,jo=class{constructor(e){this.manager=e!==void 0?e:Hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var fh=class extends jo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=pp.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Xo("img");function u(){m(),pp.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(g){m(),s&&s(g),r.manager.itemError(e),r.manager.itemEnd(e)}function m(){o.removeEventListener("load",u,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",u,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var pc=class extends jo{constructor(e){super(e)}load(e,t,n,s){let r=new Yi,a=new fh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var el=class extends Jl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=m*this.view.offsetY,u=o-m*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var dh=class extends ss{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ja=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=$0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function $0(){return performance.now()}var Op="\\[\\]\\.:\\/",Vx=new RegExp("["+Op+"]","g"),zp="[^"+Op+"]",Gx="[^"+Op.replace("\\.","")+"]",Wx=/((?:WC+[\/:])*)/.source.replace("WC",zp),qx=/(WCOD+)?/.source.replace("WCOD",Gx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zp),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zp),Yx=new RegExp("^"+Wx+qx+Xx+Zx+"$"),Kx=["material","materials","bones","map"],mp=class{constructor(e,t,n){let s=n||oi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},oi=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vx,"")}static parseTrackName(e){let t=Yx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let u=n(o.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===c){c=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oi.Composite=mp;oi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oi.prototype.GetterByBindingType=[oi.prototype._getValue_direct,oi.prototype._getValue_array,oi.prototype._getValue_arrayElement,oi.prototype._getValue_toArray];oi.prototype.SetterByBindingTypeAndVersioning=[[oi.prototype._setValue_direct,oi.prototype._setValue_direct_setNeedsUpdate,oi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_array,oi.prototype._setValue_array_setNeedsUpdate,oi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_arrayElement,oi.prototype._setValue_arrayElement_setNeedsUpdate,oi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_fromArray,oi.prototype._setValue_fromArray_setNeedsUpdate,oi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vb=new Float32Array(1);var J0=new ci,mc=class{constructor(e,t,n=0,s=1/0){this.ray=new Ka(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return J0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(J0),this}intersectObject(e,t=!0,n=[]){return gp(e,this,n,t),n.sort(Q0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gp(e[s],this,n,t);return n.sort(Q0),n}};function Q0(i,e){return i.distance-e.distance}function gp(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)gp(r[a],e,t,!0)}}function kp(i,e,t,n){let s=$x(n);switch(t){case Tp:return i*e;case Rp:return i*e;case Cp:return i*e*2;case Pp:return i*e/s.components*s.byteLength;case Uh:return i*e/s.components*s.byteLength;case Ip:return i*e*2/s.components*s.byteLength;case Fh:return i*e*2/s.components*s.byteLength;case Ap:return i*e*3/s.components*s.byteLength;case Ts:return i*e*4/s.components*s.byteLength;case Nh:return i*e*4/s.components*s.byteLength;case xc:case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yc:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oh:case kh:return Math.max(i,16)*Math.max(e,8)/4;case Bh:case zh:return Math.max(i,8)*Math.max(e,8)/2;case Hh:case Vh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $h:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ef:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bc:case rf:case af:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lp:case of:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lf:case cf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $x(i){switch(i){case _r:case Sp:return{byteLength:1,components:1};case nl:case wp:case as:return{byteLength:2,components:1};case Lh:case Dh:return{byteLength:2,components:4};case Aa:case Ih:case Ws:return{byteLength:4,components:1};case Ep:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function hv(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qx(i){let e=new WeakMap;function t(o,u){let c=o.array,m=o.usage,g=c.byteLength,_=i.createBuffer();i.bindBuffer(u,_),i.bufferData(u,c,m),o.onUploadCallback();let v;if(c instanceof Float32Array)v=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?v=i.HALF_FLOAT:v=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=i.SHORT;else if(c instanceof Uint32Array)v=i.UNSIGNED_INT;else if(c instanceof Int32Array)v=i.INT;else if(c instanceof Int8Array)v=i.BYTE;else if(c instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:_,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,u,c){let m=u.array,g=u.updateRanges;if(i.bindBuffer(c,o),g.length===0)i.bufferSubData(c,0,m);else{g.sort((v,x)=>v.start-x.start);let _=0;for(let v=1;v<g.length;v++){let x=g[_],R=g[v];R.start<=x.start+x.count+1?x.count=Math.max(x.count,R.start+R.count-x.start):(++_,g[_]=R)}g.length=_+1;for(let v=0,x=g.length;v<x;v++){let R=g[v];i.bufferSubData(c,R.start*m.BYTES_PER_ELEMENT,m,R.start,R.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let m=e.get(o);(!m||m.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,u));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,u),c.version=o.version}}return{get:s,remove:r,update:a}}var jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e_=`#ifdef USE_ALPHAHASH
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
#endif`,t_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r_=`#ifdef USE_AOMAP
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
#endif`,a_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o_=`#ifdef USE_BATCHING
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
#endif`,l_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f_=`#ifdef USE_IRIDESCENCE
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
#endif`,d_=`#ifdef USE_BUMPMAP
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
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,b_=`#define PI 3.141592653589793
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
} // validated`,S_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,w_=`vec3 transformedNormal = objectNormal;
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
#endif`,E_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C_="gl_FragColor = linearToOutputTexel( gl_FragColor );",P_=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,L_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k_=`#ifdef USE_GRADIENTMAP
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
}`,H_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W_=`uniform bool receiveShadow;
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
#endif`,q_=`#ifdef USE_ENVMAP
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
#endif`,X_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$_=`PhysicalMaterial material;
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
#endif`,J_=`struct PhysicalMaterial {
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
}`,Q_=`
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
#endif`,j_=`#if defined( RE_IndirectDiffuse )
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ty=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ny=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ay=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ly=`#if defined( USE_POINTS_UV )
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
#endif`,cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`#ifdef USE_MORPHTARGETS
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
#endif`,my=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,My=`#ifdef USE_NORMALMAP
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
#endif`,by=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,By=`float getShadowMask() {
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
}`,Oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hy=`#ifdef USE_SKINNING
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
#endif`,Vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jy=`uniform sampler2D t2D;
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sM=`#include <common>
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
}`,rM=`#if DEPTH_PACKING == 3200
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
}`,aM=`#define DISTANCE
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
}`,oM=`#define DISTANCE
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
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uM=`uniform float scale;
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
}`,hM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,dM=`uniform vec3 diffuse;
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
}`,pM=`#define LAMBERT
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
}`,mM=`#define LAMBERT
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
}`,gM=`#define MATCAP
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
}`,vM=`#define MATCAP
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
}`,xM=`#define NORMAL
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
}`,_M=`#define NORMAL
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
}`,yM=`#define PHONG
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
}`,MM=`#define PHONG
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
}`,bM=`#define STANDARD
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
}`,SM=`#define STANDARD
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
}`,wM=`#define TOON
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
}`,EM=`#define TOON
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
}`,TM=`uniform float size;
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
}`,AM=`uniform vec3 diffuse;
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
}`,RM=`#include <common>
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
}`,CM=`uniform vec3 color;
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
}`,PM=`uniform float rotation;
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
}`,IM=`uniform vec3 diffuse;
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
}`,Rn={alphahash_fragment:jx,alphahash_pars_fragment:e_,alphamap_fragment:t_,alphamap_pars_fragment:n_,alphatest_fragment:i_,alphatest_pars_fragment:s_,aomap_fragment:r_,aomap_pars_fragment:a_,batching_pars_vertex:o_,batching_vertex:l_,begin_vertex:c_,beginnormal_vertex:u_,bsdfs:h_,iridescence_fragment:f_,bumpmap_pars_fragment:d_,clipping_planes_fragment:p_,clipping_planes_pars_fragment:m_,clipping_planes_pars_vertex:g_,clipping_planes_vertex:v_,color_fragment:x_,color_pars_fragment:__,color_pars_vertex:y_,color_vertex:M_,common:b_,cube_uv_reflection_fragment:S_,defaultnormal_vertex:w_,displacementmap_pars_vertex:E_,displacementmap_vertex:T_,emissivemap_fragment:A_,emissivemap_pars_fragment:R_,colorspace_fragment:C_,colorspace_pars_fragment:P_,envmap_fragment:I_,envmap_common_pars_fragment:L_,envmap_pars_fragment:D_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:q_,envmap_vertex:F_,fog_vertex:N_,fog_pars_vertex:B_,fog_fragment:O_,fog_pars_fragment:z_,gradientmap_pars_fragment:k_,lightmap_pars_fragment:H_,lights_lambert_fragment:V_,lights_lambert_pars_fragment:G_,lights_pars_begin:W_,lights_toon_fragment:X_,lights_toon_pars_fragment:Z_,lights_phong_fragment:Y_,lights_phong_pars_fragment:K_,lights_physical_fragment:$_,lights_physical_pars_fragment:J_,lights_fragment_begin:Q_,lights_fragment_maps:j_,lights_fragment_end:ey,logdepthbuf_fragment:ty,logdepthbuf_pars_fragment:ny,logdepthbuf_pars_vertex:iy,logdepthbuf_vertex:sy,map_fragment:ry,map_pars_fragment:ay,map_particle_fragment:oy,map_particle_pars_fragment:ly,metalnessmap_fragment:cy,metalnessmap_pars_fragment:uy,morphinstance_vertex:hy,morphcolor_vertex:fy,morphnormal_vertex:dy,morphtarget_pars_vertex:py,morphtarget_vertex:my,normal_fragment_begin:gy,normal_fragment_maps:vy,normal_pars_fragment:xy,normal_pars_vertex:_y,normal_vertex:yy,normalmap_pars_fragment:My,clearcoat_normal_fragment_begin:by,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:wy,iridescence_pars_fragment:Ey,opaque_fragment:Ty,packing:Ay,premultiplied_alpha_fragment:Ry,project_vertex:Cy,dithering_fragment:Py,dithering_pars_fragment:Iy,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Dy,shadowmap_pars_fragment:Uy,shadowmap_pars_vertex:Fy,shadowmap_vertex:Ny,shadowmask_pars_fragment:By,skinbase_vertex:Oy,skinning_pars_vertex:zy,skinning_vertex:ky,skinnormal_vertex:Hy,specularmap_fragment:Vy,specularmap_pars_fragment:Gy,tonemapping_fragment:Wy,tonemapping_pars_fragment:qy,transmission_fragment:Xy,transmission_pars_fragment:Zy,uv_pars_fragment:Yy,uv_pars_vertex:Ky,uv_vertex:$y,worldpos_vertex:Jy,background_vert:Qy,background_frag:jy,backgroundCube_vert:eM,backgroundCube_frag:tM,cube_vert:nM,cube_frag:iM,depth_vert:sM,depth_frag:rM,distanceRGBA_vert:aM,distanceRGBA_frag:oM,equirect_vert:lM,equirect_frag:cM,linedashed_vert:uM,linedashed_frag:hM,meshbasic_vert:fM,meshbasic_frag:dM,meshlambert_vert:pM,meshlambert_frag:mM,meshmatcap_vert:gM,meshmatcap_frag:vM,meshnormal_vert:xM,meshnormal_frag:_M,meshphong_vert:yM,meshphong_frag:MM,meshphysical_vert:bM,meshphysical_frag:SM,meshtoon_vert:wM,meshtoon_frag:EM,points_vert:TM,points_frag:AM,shadow_vert:RM,shadow_frag:CM,sprite_vert:PM,sprite_frag:IM},xt={common:{diffuse:{value:new pn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wn},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wn}},envmap:{envMap:{value:null},envMapRotation:{value:new wn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wn},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0},uvTransform:{value:new wn}},sprite:{diffuse:{value:new pn(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wn},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0}}},yr={basic:{uniforms:os([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Rn.meshbasic_vert,fragmentShader:Rn.meshbasic_frag},lambert:{uniforms:os([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new pn(0)}}]),vertexShader:Rn.meshlambert_vert,fragmentShader:Rn.meshlambert_frag},phong:{uniforms:os([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new pn(0)},specular:{value:new pn(1118481)},shininess:{value:30}}]),vertexShader:Rn.meshphong_vert,fragmentShader:Rn.meshphong_frag},standard:{uniforms:os([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new pn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rn.meshphysical_vert,fragmentShader:Rn.meshphysical_frag},toon:{uniforms:os([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new pn(0)}}]),vertexShader:Rn.meshtoon_vert,fragmentShader:Rn.meshtoon_frag},matcap:{uniforms:os([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Rn.meshmatcap_vert,fragmentShader:Rn.meshmatcap_frag},points:{uniforms:os([xt.points,xt.fog]),vertexShader:Rn.points_vert,fragmentShader:Rn.points_frag},dashed:{uniforms:os([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rn.linedashed_vert,fragmentShader:Rn.linedashed_frag},depth:{uniforms:os([xt.common,xt.displacementmap]),vertexShader:Rn.depth_vert,fragmentShader:Rn.depth_frag},normal:{uniforms:os([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Rn.meshnormal_vert,fragmentShader:Rn.meshnormal_frag},sprite:{uniforms:os([xt.sprite,xt.fog]),vertexShader:Rn.sprite_vert,fragmentShader:Rn.sprite_frag},background:{uniforms:{uvTransform:{value:new wn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rn.background_vert,fragmentShader:Rn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wn}},vertexShader:Rn.backgroundCube_vert,fragmentShader:Rn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rn.cube_vert,fragmentShader:Rn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rn.equirect_vert,fragmentShader:Rn.equirect_frag},distanceRGBA:{uniforms:os([xt.common,xt.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rn.distanceRGBA_vert,fragmentShader:Rn.distanceRGBA_frag},shadow:{uniforms:os([xt.lights,xt.fog,{color:{value:new pn(0)},opacity:{value:1}}]),vertexShader:Rn.shadow_vert,fragmentShader:Rn.shadow_frag}};yr.physical={uniforms:os([yr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wn},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wn},sheen:{value:0},sheenColor:{value:new pn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wn},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wn},attenuationDistance:{value:0},attenuationColor:{value:new pn(0)},specularColor:{value:new pn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wn},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wn}}]),vertexShader:Rn.meshphysical_vert,fragmentShader:Rn.meshphysical_frag};var hf={r:0,b:0,g:0},ro=new Vs,LM=new ci;function DM(i,e,t,n,s,r,a){let o=new pn(0),u=r===!0?0:1,c,m,g=null,_=0,v=null;function x(O){let D=O.isScene===!0?O.background:null;return D&&D.isTexture&&(D=(O.backgroundBlurriness>0?t:e).get(D)),D}function R(O){let D=!1,re=x(O);re===null?y(o,u):re&&re.isColor&&(y(re,1),D=!0);let Y=i.xr.getEnvironmentBlendMode();Y==="additive"?n.buffers.color.setClear(0,0,0,1,a):Y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||D)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(O,D){let re=x(D);re&&(re.isCubeTexture||re.mapping===gc)?(m===void 0&&(m=new Wn(new Yo(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:so(yr.backgroundCube.uniforms),vertexShader:yr.backgroundCube.vertexShader,fragmentShader:yr.backgroundCube.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(Y,j,ae){this.matrixWorld.copyPosition(ae.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),ro.copy(D.backgroundRotation),ro.x*=-1,ro.y*=-1,ro.z*=-1,re.isCubeTexture&&re.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),m.material.uniforms.envMap.value=re,m.material.uniforms.flipEnvMap.value=re.isCubeTexture&&re.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(LM.makeRotationFromEuler(ro)),m.material.toneMapped=Nn.getTransfer(re.colorSpace)!==Zn,(g!==re||_!==re.version||v!==i.toneMapping)&&(m.material.needsUpdate=!0,g=re,_=re.version,v=i.toneMapping),m.layers.enableAll(),O.unshift(m,m.geometry,m.material,0,0,null)):re&&re.isTexture&&(c===void 0&&(c=new Wn(new Es(2,2),new Sn({name:"BackgroundMaterial",uniforms:so(yr.background.uniforms),vertexShader:yr.background.vertexShader,fragmentShader:yr.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=re,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.toneMapped=Nn.getTransfer(re.colorSpace)!==Zn,re.matrixAutoUpdate===!0&&re.updateMatrix(),c.material.uniforms.uvTransform.value.copy(re.matrix),(g!==re||_!==re.version||v!==i.toneMapping)&&(c.material.needsUpdate=!0,g=re,_=re.version,v=i.toneMapping),c.layers.enableAll(),O.unshift(c,c.geometry,c.material,0,0,null))}function y(O,D){O.getRGB(hf,Np(i)),n.buffers.color.setClear(hf.r,hf.g,hf.b,D,a)}function X(){m!==void 0&&(m.geometry.dispose(),m.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(O,D=1){o.set(O),u=D,y(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(O){u=O,y(o,u)},render:R,addToRenderList:E,dispose:X}}function UM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=_(null),r=s,a=!1;function o(L,K,W,ge,_e){let Oe=!1,xe=g(ge,W,K);r!==xe&&(r=xe,c(r.object)),Oe=v(L,ge,W,_e),Oe&&x(L,ge,W,_e),_e!==null&&e.update(_e,i.ELEMENT_ARRAY_BUFFER),(Oe||a)&&(a=!1,D(L,K,W,ge),_e!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(_e).buffer))}function u(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function m(L){return i.deleteVertexArray(L)}function g(L,K,W){let ge=W.wireframe===!0,_e=n[L.id];_e===void 0&&(_e={},n[L.id]=_e);let Oe=_e[K.id];Oe===void 0&&(Oe={},_e[K.id]=Oe);let xe=Oe[ge];return xe===void 0&&(xe=_(u()),Oe[ge]=xe),xe}function _(L){let K=[],W=[],ge=[];for(let _e=0;_e<t;_e++)K[_e]=0,W[_e]=0,ge[_e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:W,attributeDivisors:ge,object:L,attributes:{},index:null}}function v(L,K,W,ge){let _e=r.attributes,Oe=K.attributes,xe=0,ye=W.getAttributes();for(let Me in ye)if(ye[Me].location>=0){let yt=_e[Me],gt=Oe[Me];if(gt===void 0&&(Me==="instanceMatrix"&&L.instanceMatrix&&(gt=L.instanceMatrix),Me==="instanceColor"&&L.instanceColor&&(gt=L.instanceColor)),yt===void 0||yt.attribute!==gt||gt&&yt.data!==gt.data)return!0;xe++}return r.attributesNum!==xe||r.index!==ge}function x(L,K,W,ge){let _e={},Oe=K.attributes,xe=0,ye=W.getAttributes();for(let Me in ye)if(ye[Me].location>=0){let yt=Oe[Me];yt===void 0&&(Me==="instanceMatrix"&&L.instanceMatrix&&(yt=L.instanceMatrix),Me==="instanceColor"&&L.instanceColor&&(yt=L.instanceColor));let gt={};gt.attribute=yt,yt&&yt.data&&(gt.data=yt.data),_e[Me]=gt,xe++}r.attributes=_e,r.attributesNum=xe,r.index=ge}function R(){let L=r.newAttributes;for(let K=0,W=L.length;K<W;K++)L[K]=0}function E(L){y(L,0)}function y(L,K){let W=r.newAttributes,ge=r.enabledAttributes,_e=r.attributeDivisors;W[L]=1,ge[L]===0&&(i.enableVertexAttribArray(L),ge[L]=1),_e[L]!==K&&(i.vertexAttribDivisor(L,K),_e[L]=K)}function X(){let L=r.newAttributes,K=r.enabledAttributes;for(let W=0,ge=K.length;W<ge;W++)K[W]!==L[W]&&(i.disableVertexAttribArray(W),K[W]=0)}function O(L,K,W,ge,_e,Oe,xe){xe===!0?i.vertexAttribIPointer(L,K,W,_e,Oe):i.vertexAttribPointer(L,K,W,ge,_e,Oe)}function D(L,K,W,ge){R();let _e=ge.attributes,Oe=W.getAttributes(),xe=K.defaultAttributeValues;for(let ye in Oe){let Me=Oe[ye];if(Me.location>=0){let Ge=_e[ye];if(Ge===void 0&&(ye==="instanceMatrix"&&L.instanceMatrix&&(Ge=L.instanceMatrix),ye==="instanceColor"&&L.instanceColor&&(Ge=L.instanceColor)),Ge!==void 0){let yt=Ge.normalized,gt=Ge.itemSize,mn=e.get(Ge);if(mn===void 0)continue;let On=mn.buffer,Fe=mn.type,et=mn.bytesPerElement,Bt=Fe===i.INT||Fe===i.UNSIGNED_INT||Ge.gpuType===Ih;if(Ge.isInterleavedBufferAttribute){let st=Ge.data,Et=st.stride,qt=Ge.offset;if(st.isInstancedInterleavedBuffer){for(let Dt=0;Dt<Me.locationSize;Dt++)y(Me.location+Dt,st.meshPerAttribute);L.isInstancedMesh!==!0&&ge._maxInstanceCount===void 0&&(ge._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Dt=0;Dt<Me.locationSize;Dt++)E(Me.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,On);for(let Dt=0;Dt<Me.locationSize;Dt++)O(Me.location+Dt,gt/Me.locationSize,Fe,yt,Et*et,(qt+gt/Me.locationSize*Dt)*et,Bt)}else{if(Ge.isInstancedBufferAttribute){for(let st=0;st<Me.locationSize;st++)y(Me.location+st,Ge.meshPerAttribute);L.isInstancedMesh!==!0&&ge._maxInstanceCount===void 0&&(ge._maxInstanceCount=Ge.meshPerAttribute*Ge.count)}else for(let st=0;st<Me.locationSize;st++)E(Me.location+st);i.bindBuffer(i.ARRAY_BUFFER,On);for(let st=0;st<Me.locationSize;st++)O(Me.location+st,gt/Me.locationSize,Fe,yt,gt*et,gt/Me.locationSize*st*et,Bt)}}else if(xe!==void 0){let yt=xe[ye];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(Me.location,yt);break;case 3:i.vertexAttrib3fv(Me.location,yt);break;case 4:i.vertexAttrib4fv(Me.location,yt);break;default:i.vertexAttrib1fv(Me.location,yt)}}}}X()}function re(){ae();for(let L in n){let K=n[L];for(let W in K){let ge=K[W];for(let _e in ge)m(ge[_e].object),delete ge[_e];delete K[W]}delete n[L]}}function Y(L){if(n[L.id]===void 0)return;let K=n[L.id];for(let W in K){let ge=K[W];for(let _e in ge)m(ge[_e].object),delete ge[_e];delete K[W]}delete n[L.id]}function j(L){for(let K in n){let W=n[K];if(W[L.id]===void 0)continue;let ge=W[L.id];for(let _e in ge)m(ge[_e].object),delete ge[_e];delete W[L.id]}}function ae(){z(),a=!0,r!==s&&(r=s,c(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:ae,resetDefaultState:z,dispose:re,releaseStatesOfGeometry:Y,releaseStatesOfProgram:j,initAttributes:R,enableAttribute:E,disableUnusedAttributes:X}}function FM(i,e,t){let n;function s(c){n=c}function r(c,m){i.drawArrays(n,c,m),t.update(m,n,1)}function a(c,m,g){g!==0&&(i.drawArraysInstanced(n,c,m,g),t.update(m,n,g))}function o(c,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,m,0,g);let v=0;for(let x=0;x<g;x++)v+=m[x];t.update(v,n,1)}function u(c,m,g,_){if(g===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let x=0;x<c.length;x++)a(c[x],m[x],_[x]);else{v.multiDrawArraysInstancedWEBGL(n,c,0,m,0,_,0,g);let x=0;for(let R=0;R<g;R++)x+=m[R]*_[R];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function NM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let j=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(j.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(j){return!(j!==Ts&&n.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(j){let ae=j===as&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(j!==_r&&n.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&j!==Ws&&!ae)}function u(j){if(j==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";j="mediump"}return j==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",m=u(c);m!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",m,"instead."),c=m);let g=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),E=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),X=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),O=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),re=x>0,Y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:v,maxVertexTextures:x,maxTextureSize:R,maxCubemapSize:E,maxAttributes:y,maxVertexUniforms:X,maxVaryings:O,maxFragmentUniforms:D,vertexTextures:re,maxSamples:Y}}function BM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Hs,o=new wn,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){let v=g.length!==0||_||n!==0||s;return s=_,n=g.length,v},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,_){t=m(g,_,0)},this.setState=function(g,_,v){let x=g.clippingPlanes,R=g.clipIntersection,E=g.clipShadows,y=i.get(g);if(!s||x===null||x.length===0||r&&!E)r?m(null):c();else{let X=r?0:n,O=X*4,D=y.clippingState||null;u.value=D,D=m(x,_,O,v);for(let re=0;re!==O;++re)D[re]=t[re];y.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=X}};function c(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(g,_,v,x){let R=g!==null?g.length:0,E=null;if(R!==0){if(E=u.value,x!==!0||E===null){let y=v+R*4,X=_.matrixWorldInverse;o.getNormalMatrix(X),(E===null||E.length<y)&&(E=new Float32Array(y));for(let O=0,D=v;O!==R;++O,D+=4)a.copy(g[O]).applyMatrix4(X,o),a.normal.toArray(E,D),E[D+3]=a.constant}u.value=E,u.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,E}}function OM(i){let e=new WeakMap;function t(a,o){return o===Rh?a.mapping=eo:o===Ch&&(a.mapping=to),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Rh||o===Ch)if(e.has(a)){let u=e.get(a).texture;return t(u,a.mapping)}else{let u=a.image;if(u&&u.height>0){let c=new Wu(u.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var rl=4,Vg=[.125,.215,.35,.446,.526,.582],lo=20,Hp=new el,Gg=new pn,Vp=null,Gp=0,Wp=0,qp=!1,oo=(1+Math.sqrt(5))/2,sl=1/oo,Wg=[new ne(-oo,sl,0),new ne(oo,sl,0),new ne(-sl,0,oo),new ne(sl,0,oo),new ne(0,oo,-sl),new ne(0,oo,sl),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)],pf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Vp=this._renderer.getRenderTarget(),Gp=this._renderer.getActiveCubeFace(),Wp=this._renderer.getActiveMipmapLevel(),qp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vp,Gp,Wp),this._renderer.xr.enabled=qp,e.scissorTest=!1,ff(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===eo||e.mapping===to?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vp=this._renderer.getRenderTarget(),Gp=this._renderer.getActiveCubeFace(),Wp=this._renderer.getActiveMipmapLevel(),qp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bs,minFilter:Bs,generateMipmaps:!1,type:as,format:Ts,colorSpace:Ya,depthBuffer:!1},s=qg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qg(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zM(r)),this._blurMaterial=kM(r,e,t)}return s}_compileMaterial(e){let t=new Wn(this._lodPlanes[0],e);this._renderer.compile(t,Hp)}_sceneToCubeUV(e,t,n,s){let o=new ss(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,_=m.toneMapping;m.getClearColor(Gg),m.toneMapping=Wr,m.autoClear=!1;let v=new $a({name:"PMREM.Background",side:Ki,depthWrite:!1,depthTest:!1}),x=new Wn(new Yo,v),R=!1,E=e.background;E?E.isColor&&(v.color.copy(E),e.background=null,R=!0):(v.color.copy(Gg),R=!0);for(let y=0;y<6;y++){let X=y%3;X===0?(o.up.set(0,u[y],0),o.lookAt(c[y],0,0)):X===1?(o.up.set(0,0,u[y]),o.lookAt(0,c[y],0)):(o.up.set(0,u[y],0),o.lookAt(0,0,c[y]));let O=this._cubeSize;ff(s,X*O,y>2?O:0,O,O),m.setRenderTarget(s),R&&m.render(x,o),m.render(e,o)}x.geometry.dispose(),x.material.dispose(),m.toneMapping=_,m.autoClear=g,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===eo||e.mapping===to;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xg());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Wn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let u=this._cubeSize;ff(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,Hp)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wg[(s-r-1)%Wg.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let u=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let m=3,g=new Wn(this._lodPlanes[s],c),_=c.uniforms,v=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*v):2*Math.PI/(2*lo-1),R=r/x,E=isFinite(r)?1+Math.floor(m*R):lo;E>lo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${lo}`);let y=[],X=0;for(let j=0;j<lo;++j){let ae=j/R,z=Math.exp(-ae*ae/2);y.push(z),j===0?X+=z:j<E&&(X+=2*z)}for(let j=0;j<y.length;j++)y[j]=y[j]/X;_.envMap.value=e.texture,_.samples.value=E,_.weights.value=y,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:O}=this;_.dTheta.value=x,_.mipInt.value=O-n;let D=this._sizeLods[s],re=3*D*(s>O-rl?s-O+rl:0),Y=4*(this._cubeSize-D);ff(t,re,Y,3*D,2*D),u.setRenderTarget(t),u.render(g,Hp)}};function zM(i){let e=[],t=[],n=[],s=i,r=i-rl+1+Vg.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let u=1/o;a>i-rl?u=Vg[a-i+rl-1]:a===0&&(u=0),n.push(u);let c=1/(o-2),m=-c,g=1+c,_=[m,m,g,m,g,g,m,m,g,g,m,g],v=6,x=6,R=3,E=2,y=1,X=new Float32Array(R*x*v),O=new Float32Array(E*x*v),D=new Float32Array(y*x*v);for(let Y=0;Y<v;Y++){let j=Y%3*2/3-1,ae=Y>2?0:-1,z=[j,ae,0,j+2/3,ae,0,j+2/3,ae+1,0,j,ae,0,j+2/3,ae+1,0,j,ae+1,0];X.set(z,R*x*Y),O.set(_,E*x*Y);let L=[Y,Y,Y,Y,Y,Y];D.set(L,y*x*Y)}let re=new ti;re.setAttribute("position",new sn(X,R)),re.setAttribute("uv",new sn(O,E)),re.setAttribute("faceIndex",new sn(D,y)),e.push(re),s>rl&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function qg(i,e,t){let n=new Ei(i,e,t);return n.texture.mapping=gc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ff(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function kM(i,e,t){let n=new Float32Array(lo),s=new ne(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:lo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tm(),fragmentShader:`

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
		`,blending:ir,depthTest:!1,depthWrite:!1})}function Xg(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tm(),fragmentShader:`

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
		`,blending:ir,depthTest:!1,depthWrite:!1})}function Zg(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ir,depthTest:!1,depthWrite:!1})}function tm(){return`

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
	`}function HM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let u=o.mapping,c=u===Rh||u===Ch,m=u===eo||u===to;if(c||m){let g=e.get(o),_=g!==void 0?g.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return t===null&&(t=new pf(i)),g=c?t.fromEquirectangular(o,g):t.fromCubemap(o,g),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),g.texture;if(g!==void 0)return g.texture;{let v=o.image;return c&&v&&v.height>0||m&&v&&s(v)?(t===null&&(t=new pf(i)),g=c?t.fromEquirectangular(o):t.fromCubemap(o),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),o.addEventListener("dispose",r),g.texture):null}}}return o}function s(o){let u=0,c=6;for(let m=0;m<c;m++)o[m]!==void 0&&u++;return u===c}function r(o){let u=o.target;u.removeEventListener("dispose",r);let c=e.get(u);c!==void 0&&(e.delete(u),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function VM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&io("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function GM(i,e,t,n){let s={},r=new WeakMap;function a(g){let _=g.target;_.index!==null&&e.remove(_.index);for(let x in _.attributes)e.remove(_.attributes[x]);_.removeEventListener("dispose",a),delete s[_.id];let v=r.get(_);v&&(e.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(g,_){return s[_.id]===!0||(_.addEventListener("dispose",a),s[_.id]=!0,t.memory.geometries++),_}function u(g){let _=g.attributes;for(let v in _)e.update(_[v],i.ARRAY_BUFFER)}function c(g){let _=[],v=g.index,x=g.attributes.position,R=0;if(v!==null){let X=v.array;R=v.version;for(let O=0,D=X.length;O<D;O+=3){let re=X[O+0],Y=X[O+1],j=X[O+2];_.push(re,Y,Y,j,j,re)}}else if(x!==void 0){let X=x.array;R=x.version;for(let O=0,D=X.length/3-1;O<D;O+=3){let re=O+0,Y=O+1,j=O+2;_.push(re,Y,Y,j,j,re)}}else return;let E=new(Fp(_)?$l:Kl)(_,1);E.version=R;let y=r.get(g);y&&e.remove(y),r.set(g,E)}function m(g){let _=r.get(g);if(_){let v=g.index;v!==null&&_.version<v.version&&c(g)}else c(g);return r.get(g)}return{get:o,update:u,getWireframeAttribute:m}}function WM(i,e,t){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function u(_,v){i.drawElements(n,v,r,_*a),t.update(v,n,1)}function c(_,v,x){x!==0&&(i.drawElementsInstanced(n,v,r,_*a,x),t.update(v,n,x))}function m(_,v,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,v,0,r,_,0,x);let E=0;for(let y=0;y<x;y++)E+=v[y];t.update(E,n,1)}function g(_,v,x,R){if(x===0)return;let E=e.get("WEBGL_multi_draw");if(E===null)for(let y=0;y<_.length;y++)c(_[y]/a,v[y],R[y]);else{E.multiDrawElementsInstancedWEBGL(n,v,0,r,_,0,R,0,x);let y=0;for(let X=0;X<x;X++)y+=v[X]*R[X];t.update(y,n,1)}}this.setMode=s,this.setIndex=o,this.render=u,this.renderInstances=c,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function qM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function XM(i,e,t){let n=new WeakMap,s=new Kn;function r(a,o,u){let c=a.morphTargetInfluences,m=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=m!==void 0?m.length:0,_=n.get(o);if(_===void 0||_.count!==g){let z=function(){j.dispose(),n.delete(o),o.removeEventListener("dispose",z)};_!==void 0&&_.texture.dispose();let v=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,E=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],X=o.morphAttributes.color||[],O=0;v===!0&&(O=1),x===!0&&(O=2),R===!0&&(O=3);let D=o.attributes.position.count*O,re=1;D>e.maxTextureSize&&(re=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let Y=new Float32Array(D*re*4*g),j=new Yl(Y,D,re,g);j.type=Ws,j.needsUpdate=!0;let ae=O*4;for(let L=0;L<g;L++){let K=E[L],W=y[L],ge=X[L],_e=D*re*4*L;for(let Oe=0;Oe<K.count;Oe++){let xe=Oe*ae;v===!0&&(s.fromBufferAttribute(K,Oe),Y[_e+xe+0]=s.x,Y[_e+xe+1]=s.y,Y[_e+xe+2]=s.z,Y[_e+xe+3]=0),x===!0&&(s.fromBufferAttribute(W,Oe),Y[_e+xe+4]=s.x,Y[_e+xe+5]=s.y,Y[_e+xe+6]=s.z,Y[_e+xe+7]=0),R===!0&&(s.fromBufferAttribute(ge,Oe),Y[_e+xe+8]=s.x,Y[_e+xe+9]=s.y,Y[_e+xe+10]=s.z,Y[_e+xe+11]=ge.itemSize===4?s.w:1)}}_={count:g,texture:j,size:new $e(D,re)},n.set(o,_),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let R=0;R<c.length;R++)v+=c[R];let x=o.morphTargetsRelative?1:1-v;u.getUniforms().setValue(i,"morphTargetBaseInfluence",x),u.getUniforms().setValue(i,"morphTargetInfluences",c)}u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:r}}function ZM(i,e,t,n){let s=new WeakMap;function r(u){let c=n.render.frame,m=u.geometry,g=e.get(u,m);if(s.get(g)!==c&&(e.update(g),s.set(g,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),s.get(u)!==c&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){let _=u.skeleton;s.get(_)!==c&&(_.update(),s.set(_,c))}return g}function a(){s=new WeakMap}function o(u){let c=u.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var fv=new Yi,Yg=new tc(1,1),dv=new Yl,pv=new Vu,mv=new Ql,Kg=[],$g=[],Jg=new Float32Array(16),Qg=new Float32Array(9),jg=new Float32Array(4);function ol(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kg[s];if(r===void 0&&(r=new Float32Array(s),Kg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ni(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gf(i,e){let t=$g[e];t===void 0&&(t=new Int32Array(e),$g[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function YM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function KM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ni(t,e))return;i.uniform2fv(this.addr,e),Bi(t,e)}}function $M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ni(t,e))return;i.uniform3fv(this.addr,e),Bi(t,e)}}function JM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ni(t,e))return;i.uniform4fv(this.addr,e),Bi(t,e)}}function QM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ni(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bi(t,e)}else{if(Ni(t,n))return;jg.set(n),i.uniformMatrix2fv(this.addr,!1,jg),Bi(t,n)}}function jM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ni(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bi(t,e)}else{if(Ni(t,n))return;Qg.set(n),i.uniformMatrix3fv(this.addr,!1,Qg),Bi(t,n)}}function e2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ni(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bi(t,e)}else{if(Ni(t,n))return;Jg.set(n),i.uniformMatrix4fv(this.addr,!1,Jg),Bi(t,n)}}function t2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function n2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ni(t,e))return;i.uniform2iv(this.addr,e),Bi(t,e)}}function i2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ni(t,e))return;i.uniform3iv(this.addr,e),Bi(t,e)}}function s2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ni(t,e))return;i.uniform4iv(this.addr,e),Bi(t,e)}}function r2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ni(t,e))return;i.uniform2uiv(this.addr,e),Bi(t,e)}}function o2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ni(t,e))return;i.uniform3uiv(this.addr,e),Bi(t,e)}}function l2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ni(t,e))return;i.uniform4uiv(this.addr,e),Bi(t,e)}}function c2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yg.compareFunction=Dp,r=Yg):r=fv,t.setTexture2D(e||r,s)}function u2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pv,s)}function h2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||mv,s)}function f2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dv,s)}function d2(i){switch(i){case 5126:return YM;case 35664:return KM;case 35665:return $M;case 35666:return JM;case 35674:return QM;case 35675:return jM;case 35676:return e2;case 5124:case 35670:return t2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return s2;case 5125:return r2;case 36294:return a2;case 36295:return o2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return f2}}function p2(i,e){i.uniform1fv(this.addr,e)}function m2(i,e){let t=ol(e,this.size,2);i.uniform2fv(this.addr,t)}function g2(i,e){let t=ol(e,this.size,3);i.uniform3fv(this.addr,t)}function v2(i,e){let t=ol(e,this.size,4);i.uniform4fv(this.addr,t)}function x2(i,e){let t=ol(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _2(i,e){let t=ol(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function y2(i,e){let t=ol(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function M2(i,e){i.uniform1iv(this.addr,e)}function b2(i,e){i.uniform2iv(this.addr,e)}function S2(i,e){i.uniform3iv(this.addr,e)}function w2(i,e){i.uniform4iv(this.addr,e)}function E2(i,e){i.uniform1uiv(this.addr,e)}function T2(i,e){i.uniform2uiv(this.addr,e)}function A2(i,e){i.uniform3uiv(this.addr,e)}function R2(i,e){i.uniform4uiv(this.addr,e)}function C2(i,e,t){let n=this.cache,s=e.length,r=gf(t,s);Ni(n,r)||(i.uniform1iv(this.addr,r),Bi(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||fv,r[a])}function P2(i,e,t){let n=this.cache,s=e.length,r=gf(t,s);Ni(n,r)||(i.uniform1iv(this.addr,r),Bi(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pv,r[a])}function I2(i,e,t){let n=this.cache,s=e.length,r=gf(t,s);Ni(n,r)||(i.uniform1iv(this.addr,r),Bi(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||mv,r[a])}function L2(i,e,t){let n=this.cache,s=e.length,r=gf(t,s);Ni(n,r)||(i.uniform1iv(this.addr,r),Bi(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||dv,r[a])}function D2(i){switch(i){case 5126:return p2;case 35664:return m2;case 35665:return g2;case 35666:return v2;case 35674:return x2;case 35675:return _2;case 35676:return y2;case 5124:case 35670:return M2;case 35667:case 35671:return b2;case 35668:case 35672:return S2;case 35669:case 35673:return w2;case 5125:return E2;case 36294:return T2;case 36295:return A2;case 36296:return R2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return P2;case 35680:case 36300:case 36308:case 36293:return I2;case 36289:case 36303:case 36311:case 36292:return L2}}var Zp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d2(t.type)}},Yp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D2(t.type)}},Kp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Xp=/(\w+)(\])?(\[|\.)?/g;function ev(i,e){i.seq.push(e),i.map[e.id]=e}function U2(i,e,t){let n=i.name,s=n.length;for(Xp.lastIndex=0;;){let r=Xp.exec(n),a=Xp.lastIndex,o=r[1],u=r[2]==="]",c=r[3];if(u&&(o=o|0),c===void 0||c==="["&&a+2===s){ev(t,c===void 0?new Zp(o,i,e):new Yp(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new Kp(o),ev(t,g)),t=g}}}var al=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);U2(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function tv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var F2=37297,N2=0;function B2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var nv=new wn;function O2(i){Nn._getMatrix(nv,Nn.workingColorSpace,i);let e=`mat3( ${nv.elements.map(t=>t.toFixed(4))} )`;switch(Nn.getTransfer(i)){case ql:return[e,"LinearTransferOETF"];case Zn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function iv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+B2(i.getShaderSource(e),a)}else return s}function z2(i,e){let t=O2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function k2(i,e){let t;switch(e){case Sh:t="Linear";break;case wh:t="Reinhard";break;case Eh:t="Cineon";break;case Th:t="ACESFilmic";break;case Ah:t="AgX";break;case tl:t="Neutral";break;case yg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var df=new ne;function H2(){Nn.getLuminanceCoefficients(df);let i=df.x.toFixed(4),e=df.y.toFixed(4),t=df.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sc).join(`
`)}function G2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Sc(i){return i!==""}function sv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var q2=/^[ \t]*#include +<([\w\d./]+)>/gm;function $p(i){return i.replace(q2,Z2)}var X2=new Map;function Z2(i,e){let t=Rn[e];if(t===void 0){let n=X2.get(e);if(n!==void 0)t=Rn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $p(t)}var Y2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function av(i){return i.replace(Y2,K2)}function K2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ov(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function $2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===tg?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xr&&(e="SHADOWMAP_TYPE_VSM"),e}function J2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case eo:case to:e="ENVMAP_TYPE_CUBE";break;case gc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===to&&(e="ENVMAP_MODE_REFRACTION"),e}function j2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mp:e="ENVMAP_BLENDING_MULTIPLY";break;case xg:e="ENVMAP_BLENDING_MIX";break;case _g:e="ENVMAP_BLENDING_ADD";break}return e}function eb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,u=$2(t),c=J2(t),m=Q2(t),g=j2(t),_=eb(t),v=V2(t),x=G2(r),R=s.createProgram(),E,y,X=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Sc).join(`
`),E.length>0&&(E+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Sc).join(`
`),y.length>0&&(y+=`
`)):(E=[ov(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sc).join(`
`),y=[ov(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wr?"#define TONE_MAPPING":"",t.toneMapping!==Wr?Rn.tonemapping_pars_fragment:"",t.toneMapping!==Wr?k2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rn.colorspace_pars_fragment,z2("linearToOutputTexel",t.outputColorSpace),H2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sc).join(`
`)),a=$p(a),a=sv(a,t),a=rv(a,t),o=$p(o),o=sv(o,t),o=rv(o,t),a=av(a),o=av(o),t.isRawShaderMaterial!==!0&&(X=`#version 300 es
`,E=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,y=["#define varying in",t.glslVersion===Up?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Up?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let O=X+E+a,D=X+y+o,re=tv(s,s.VERTEX_SHADER,O),Y=tv(s,s.FRAGMENT_SHADER,D);s.attachShader(R,re),s.attachShader(R,Y),t.index0AttributeName!==void 0?s.bindAttribLocation(R,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(R,0,"position"),s.linkProgram(R);function j(K){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(R).trim(),ge=s.getShaderInfoLog(re).trim(),_e=s.getShaderInfoLog(Y).trim(),Oe=!0,xe=!0;if(s.getProgramParameter(R,s.LINK_STATUS)===!1)if(Oe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,R,re,Y);else{let ye=iv(s,re,"vertex"),Me=iv(s,Y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(R,s.VALIDATE_STATUS)+`

Material Name: `+K.name+`
Material Type: `+K.type+`

Program Info Log: `+W+`
`+ye+`
`+Me)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(ge===""||_e==="")&&(xe=!1);xe&&(K.diagnostics={runnable:Oe,programLog:W,vertexShader:{log:ge,prefix:E},fragmentShader:{log:_e,prefix:y}})}s.deleteShader(re),s.deleteShader(Y),ae=new al(s,R),z=W2(s,R)}let ae;this.getUniforms=function(){return ae===void 0&&j(this),ae};let z;this.getAttributes=function(){return z===void 0&&j(this),z};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(R,F2)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N2++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=re,this.fragmentShader=Y,this}var nb=0,Jp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qp(e),t.set(e,n)),n}},Qp=class{constructor(e){this.id=nb++,this.code=e,this.usedTimes=0}};function ib(i,e,t,n,s,r,a){let o=new Zo,u=new Jp,c=new Set,m=[],g=s.logarithmicDepthBuffer,_=s.vertexTextures,v=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(z){return c.add(z),z===0?"uv":`uv${z}`}function E(z,L,K,W,ge){let _e=W.fog,Oe=ge.geometry,xe=z.isMeshStandardMaterial?W.environment:null,ye=(z.isMeshStandardMaterial?t:e).get(z.envMap||xe),Me=ye&&ye.mapping===gc?ye.image.height:null,Ge=x[z.type];z.precision!==null&&(v=s.getMaxPrecision(z.precision),v!==z.precision&&console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",v,"instead."));let yt=Oe.morphAttributes.position||Oe.morphAttributes.normal||Oe.morphAttributes.color,gt=yt!==void 0?yt.length:0,mn=0;Oe.morphAttributes.position!==void 0&&(mn=1),Oe.morphAttributes.normal!==void 0&&(mn=2),Oe.morphAttributes.color!==void 0&&(mn=3);let On,Fe,et,Bt;if(Ge){let zn=yr[Ge];On=zn.vertexShader,Fe=zn.fragmentShader}else On=z.vertexShader,Fe=z.fragmentShader,u.update(z),et=u.getVertexShaderID(z),Bt=u.getFragmentShaderID(z);let st=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),qt=ge.isInstancedMesh===!0,Dt=ge.isBatchedMesh===!0,Dn=!!z.map,Ie=!!z.matcap,Ke=!!ye,B=!!z.aoMap,kt=!!z.lightMap,qe=!!z.bumpMap,Mt=!!z.normalMap,We=!!z.displacementMap,tn=!!z.emissiveMap,St=!!z.metalnessMap,F=!!z.roughnessMap,A=z.anisotropy>0,le=z.clearcoat>0,Ee=z.dispersion>0,He=z.iridescence>0,Le=z.sheen>0,Ot=z.transmission>0,dt=A&&!!z.anisotropyMap,ct=le&&!!z.clearcoatMap,In=le&&!!z.clearcoatNormalMap,Xe=le&&!!z.clearcoatRoughnessMap,pt=He&&!!z.iridescenceMap,zt=He&&!!z.iridescenceThicknessMap,ft=Le&&!!z.sheenColorMap,wt=Le&&!!z.sheenRoughnessMap,En=!!z.specularMap,xn=!!z.specularColorMap,$n=!!z.specularIntensityMap,ee=Ot&&!!z.transmissionMap,rt=Ot&&!!z.thicknessMap,we=!!z.gradientMap,ze=!!z.alphaMap,vt=z.alphaTest>0,mt=!!z.alphaHash,fn=!!z.extensions,Jn=Wr;z.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Jn=i.toneMapping);let vi={shaderID:Ge,shaderType:z.type,shaderName:z.name,vertexShader:On,fragmentShader:Fe,defines:z.defines,customVertexShaderID:et,customFragmentShaderID:Bt,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:v,batching:Dt,batchingColor:Dt&&ge._colorsTexture!==null,instancing:qt,instancingColor:qt&&ge.instanceColor!==null,instancingMorph:qt&&ge.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ya,alphaToCoverage:!!z.alphaToCoverage,map:Dn,matcap:Ie,envMap:Ke,envMapMode:Ke&&ye.mapping,envMapCubeUVHeight:Me,aoMap:B,lightMap:kt,bumpMap:qe,normalMap:Mt,displacementMap:_&&We,emissiveMap:tn,normalMapObjectSpace:Mt&&z.normalMapType===Eg,normalMapTangentSpace:Mt&&z.normalMapType===wg,metalnessMap:St,roughnessMap:F,anisotropy:A,anisotropyMap:dt,clearcoat:le,clearcoatMap:ct,clearcoatNormalMap:In,clearcoatRoughnessMap:Xe,dispersion:Ee,iridescence:He,iridescenceMap:pt,iridescenceThicknessMap:zt,sheen:Le,sheenColorMap:ft,sheenRoughnessMap:wt,specularMap:En,specularColorMap:xn,specularIntensityMap:$n,transmission:Ot,transmissionMap:ee,thicknessMap:rt,gradientMap:we,opaque:z.transparent===!1&&z.blending===qa&&z.alphaToCoverage===!1,alphaMap:ze,alphaTest:vt,alphaHash:mt,combine:z.combine,mapUv:Dn&&R(z.map.channel),aoMapUv:B&&R(z.aoMap.channel),lightMapUv:kt&&R(z.lightMap.channel),bumpMapUv:qe&&R(z.bumpMap.channel),normalMapUv:Mt&&R(z.normalMap.channel),displacementMapUv:We&&R(z.displacementMap.channel),emissiveMapUv:tn&&R(z.emissiveMap.channel),metalnessMapUv:St&&R(z.metalnessMap.channel),roughnessMapUv:F&&R(z.roughnessMap.channel),anisotropyMapUv:dt&&R(z.anisotropyMap.channel),clearcoatMapUv:ct&&R(z.clearcoatMap.channel),clearcoatNormalMapUv:In&&R(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xe&&R(z.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&R(z.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&R(z.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&R(z.sheenColorMap.channel),sheenRoughnessMapUv:wt&&R(z.sheenRoughnessMap.channel),specularMapUv:En&&R(z.specularMap.channel),specularColorMapUv:xn&&R(z.specularColorMap.channel),specularIntensityMapUv:$n&&R(z.specularIntensityMap.channel),transmissionMapUv:ee&&R(z.transmissionMap.channel),thicknessMapUv:rt&&R(z.thicknessMap.channel),alphaMapUv:ze&&R(z.alphaMap.channel),vertexTangents:!!Oe.attributes.tangent&&(Mt||A),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!Oe.attributes.color&&Oe.attributes.color.itemSize===4,pointsUvs:ge.isPoints===!0&&!!Oe.attributes.uv&&(Dn||ze),fog:!!_e,useFog:z.fog===!0,fogExp2:!!_e&&_e.isFogExp2,flatShading:z.flatShading===!0,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Et,skinning:ge.isSkinnedMesh===!0,morphTargets:Oe.morphAttributes.position!==void 0,morphNormals:Oe.morphAttributes.normal!==void 0,morphColors:Oe.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:mn,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:z.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jn,decodeVideoTexture:Dn&&z.map.isVideoTexture===!0&&Nn.getTransfer(z.map.colorSpace)===Zn,decodeVideoTextureEmissive:tn&&z.emissiveMap.isVideoTexture===!0&&Nn.getTransfer(z.emissiveMap.colorSpace)===Zn,premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===Fi,flipSided:z.side===Ki,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:fn&&z.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fn&&z.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return vi.vertexUv1s=c.has(1),vi.vertexUv2s=c.has(2),vi.vertexUv3s=c.has(3),c.clear(),vi}function y(z){let L=[];if(z.shaderID?L.push(z.shaderID):(L.push(z.customVertexShaderID),L.push(z.customFragmentShaderID)),z.defines!==void 0)for(let K in z.defines)L.push(K),L.push(z.defines[K]);return z.isRawShaderMaterial===!1&&(X(L,z),O(L,z),L.push(i.outputColorSpace)),L.push(z.customProgramCacheKey),L.join()}function X(z,L){z.push(L.precision),z.push(L.outputColorSpace),z.push(L.envMapMode),z.push(L.envMapCubeUVHeight),z.push(L.mapUv),z.push(L.alphaMapUv),z.push(L.lightMapUv),z.push(L.aoMapUv),z.push(L.bumpMapUv),z.push(L.normalMapUv),z.push(L.displacementMapUv),z.push(L.emissiveMapUv),z.push(L.metalnessMapUv),z.push(L.roughnessMapUv),z.push(L.anisotropyMapUv),z.push(L.clearcoatMapUv),z.push(L.clearcoatNormalMapUv),z.push(L.clearcoatRoughnessMapUv),z.push(L.iridescenceMapUv),z.push(L.iridescenceThicknessMapUv),z.push(L.sheenColorMapUv),z.push(L.sheenRoughnessMapUv),z.push(L.specularMapUv),z.push(L.specularColorMapUv),z.push(L.specularIntensityMapUv),z.push(L.transmissionMapUv),z.push(L.thicknessMapUv),z.push(L.combine),z.push(L.fogExp2),z.push(L.sizeAttenuation),z.push(L.morphTargetsCount),z.push(L.morphAttributeCount),z.push(L.numDirLights),z.push(L.numPointLights),z.push(L.numSpotLights),z.push(L.numSpotLightMaps),z.push(L.numHemiLights),z.push(L.numRectAreaLights),z.push(L.numDirLightShadows),z.push(L.numPointLightShadows),z.push(L.numSpotLightShadows),z.push(L.numSpotLightShadowsWithMaps),z.push(L.numLightProbes),z.push(L.shadowMapType),z.push(L.toneMapping),z.push(L.numClippingPlanes),z.push(L.numClipIntersection),z.push(L.depthPacking)}function O(z,L){o.disableAll(),L.supportsVertexTextures&&o.enable(0),L.instancing&&o.enable(1),L.instancingColor&&o.enable(2),L.instancingMorph&&o.enable(3),L.matcap&&o.enable(4),L.envMap&&o.enable(5),L.normalMapObjectSpace&&o.enable(6),L.normalMapTangentSpace&&o.enable(7),L.clearcoat&&o.enable(8),L.iridescence&&o.enable(9),L.alphaTest&&o.enable(10),L.vertexColors&&o.enable(11),L.vertexAlphas&&o.enable(12),L.vertexUv1s&&o.enable(13),L.vertexUv2s&&o.enable(14),L.vertexUv3s&&o.enable(15),L.vertexTangents&&o.enable(16),L.anisotropy&&o.enable(17),L.alphaHash&&o.enable(18),L.batching&&o.enable(19),L.dispersion&&o.enable(20),L.batchingColor&&o.enable(21),z.push(o.mask),o.disableAll(),L.fog&&o.enable(0),L.useFog&&o.enable(1),L.flatShading&&o.enable(2),L.logarithmicDepthBuffer&&o.enable(3),L.reverseDepthBuffer&&o.enable(4),L.skinning&&o.enable(5),L.morphTargets&&o.enable(6),L.morphNormals&&o.enable(7),L.morphColors&&o.enable(8),L.premultipliedAlpha&&o.enable(9),L.shadowMapEnabled&&o.enable(10),L.doubleSided&&o.enable(11),L.flipSided&&o.enable(12),L.useDepthPacking&&o.enable(13),L.dithering&&o.enable(14),L.transmission&&o.enable(15),L.sheen&&o.enable(16),L.opaque&&o.enable(17),L.pointsUvs&&o.enable(18),L.decodeVideoTexture&&o.enable(19),L.decodeVideoTextureEmissive&&o.enable(20),L.alphaToCoverage&&o.enable(21),z.push(o.mask)}function D(z){let L=x[z.type],K;if(L){let W=yr[L];K=Xr.clone(W.uniforms)}else K=z.uniforms;return K}function re(z,L){let K;for(let W=0,ge=m.length;W<ge;W++){let _e=m[W];if(_e.cacheKey===L){K=_e,++K.usedTimes;break}}return K===void 0&&(K=new tb(i,L,z,r),m.push(K)),K}function Y(z){if(--z.usedTimes===0){let L=m.indexOf(z);m[L]=m[m.length-1],m.pop(),z.destroy()}}function j(z){u.remove(z)}function ae(){u.dispose()}return{getParameters:E,getProgramCacheKey:y,getUniforms:D,acquireProgram:re,releaseProgram:Y,releaseShaderCache:j,programs:m,dispose:ae}}function sb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,u){i.get(a)[o]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function lv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cv(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(g,_,v,x,R,E){let y=i[e];return y===void 0?(y={id:g.id,object:g,geometry:_,material:v,groupOrder:x,renderOrder:g.renderOrder,z:R,group:E},i[e]=y):(y.id=g.id,y.object=g,y.geometry=_,y.material=v,y.groupOrder=x,y.renderOrder=g.renderOrder,y.z=R,y.group=E),e++,y}function o(g,_,v,x,R,E){let y=a(g,_,v,x,R,E);v.transmission>0?n.push(y):v.transparent===!0?s.push(y):t.push(y)}function u(g,_,v,x,R,E){let y=a(g,_,v,x,R,E);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):t.unshift(y)}function c(g,_){t.length>1&&t.sort(g||rb),n.length>1&&n.sort(_||lv),s.length>1&&s.sort(_||lv)}function m(){for(let g=e,_=i.length;g<_;g++){let v=i[g];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:u,finish:m,sort:c}}function ab(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new cv,i.set(n,[a])):s>=r.length?(a=new cv,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ob(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ne,color:new pn};break;case"SpotLight":t={position:new ne,direction:new ne,color:new pn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new pn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new pn,groundColor:new pn};break;case"RectAreaLight":t={color:new pn,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return i[e.id]=t,t}}}function lb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cb=0;function ub(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hb(i){let e=new ob,t=lb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ne);let s=new ne,r=new ci,a=new ci;function o(c){let m=0,g=0,_=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let v=0,x=0,R=0,E=0,y=0,X=0,O=0,D=0,re=0,Y=0,j=0;c.sort(ub);for(let z=0,L=c.length;z<L;z++){let K=c[z],W=K.color,ge=K.intensity,_e=K.distance,Oe=K.shadow&&K.shadow.map?K.shadow.map.texture:null;if(K.isAmbientLight)m+=W.r*ge,g+=W.g*ge,_+=W.b*ge;else if(K.isLightProbe){for(let xe=0;xe<9;xe++)n.probe[xe].addScaledVector(K.sh.coefficients[xe],ge);j++}else if(K.isDirectionalLight){let xe=e.get(K);if(xe.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let ye=K.shadow,Me=t.get(K);Me.shadowIntensity=ye.intensity,Me.shadowBias=ye.bias,Me.shadowNormalBias=ye.normalBias,Me.shadowRadius=ye.radius,Me.shadowMapSize=ye.mapSize,n.directionalShadow[v]=Me,n.directionalShadowMap[v]=Oe,n.directionalShadowMatrix[v]=K.shadow.matrix,X++}n.directional[v]=xe,v++}else if(K.isSpotLight){let xe=e.get(K);xe.position.setFromMatrixPosition(K.matrixWorld),xe.color.copy(W).multiplyScalar(ge),xe.distance=_e,xe.coneCos=Math.cos(K.angle),xe.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),xe.decay=K.decay,n.spot[R]=xe;let ye=K.shadow;if(K.map&&(n.spotLightMap[re]=K.map,re++,ye.updateMatrices(K),K.castShadow&&Y++),n.spotLightMatrix[R]=ye.matrix,K.castShadow){let Me=t.get(K);Me.shadowIntensity=ye.intensity,Me.shadowBias=ye.bias,Me.shadowNormalBias=ye.normalBias,Me.shadowRadius=ye.radius,Me.shadowMapSize=ye.mapSize,n.spotShadow[R]=Me,n.spotShadowMap[R]=Oe,D++}R++}else if(K.isRectAreaLight){let xe=e.get(K);xe.color.copy(W).multiplyScalar(ge),xe.halfWidth.set(K.width*.5,0,0),xe.halfHeight.set(0,K.height*.5,0),n.rectArea[E]=xe,E++}else if(K.isPointLight){let xe=e.get(K);if(xe.color.copy(K.color).multiplyScalar(K.intensity),xe.distance=K.distance,xe.decay=K.decay,K.castShadow){let ye=K.shadow,Me=t.get(K);Me.shadowIntensity=ye.intensity,Me.shadowBias=ye.bias,Me.shadowNormalBias=ye.normalBias,Me.shadowRadius=ye.radius,Me.shadowMapSize=ye.mapSize,Me.shadowCameraNear=ye.camera.near,Me.shadowCameraFar=ye.camera.far,n.pointShadow[x]=Me,n.pointShadowMap[x]=Oe,n.pointShadowMatrix[x]=K.shadow.matrix,O++}n.point[x]=xe,x++}else if(K.isHemisphereLight){let xe=e.get(K);xe.skyColor.copy(K.color).multiplyScalar(ge),xe.groundColor.copy(K.groundColor).multiplyScalar(ge),n.hemi[y]=xe,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=g,n.ambient[2]=_;let ae=n.hash;(ae.directionalLength!==v||ae.pointLength!==x||ae.spotLength!==R||ae.rectAreaLength!==E||ae.hemiLength!==y||ae.numDirectionalShadows!==X||ae.numPointShadows!==O||ae.numSpotShadows!==D||ae.numSpotMaps!==re||ae.numLightProbes!==j)&&(n.directional.length=v,n.spot.length=R,n.rectArea.length=E,n.point.length=x,n.hemi.length=y,n.directionalShadow.length=X,n.directionalShadowMap.length=X,n.pointShadow.length=O,n.pointShadowMap.length=O,n.spotShadow.length=D,n.spotShadowMap.length=D,n.directionalShadowMatrix.length=X,n.pointShadowMatrix.length=O,n.spotLightMatrix.length=D+re-Y,n.spotLightMap.length=re,n.numSpotLightShadowsWithMaps=Y,n.numLightProbes=j,ae.directionalLength=v,ae.pointLength=x,ae.spotLength=R,ae.rectAreaLength=E,ae.hemiLength=y,ae.numDirectionalShadows=X,ae.numPointShadows=O,ae.numSpotShadows=D,ae.numSpotMaps=re,ae.numLightProbes=j,n.version=cb++)}function u(c,m){let g=0,_=0,v=0,x=0,R=0,E=m.matrixWorldInverse;for(let y=0,X=c.length;y<X;y++){let O=c[y];if(O.isDirectionalLight){let D=n.directional[g];D.direction.setFromMatrixPosition(O.matrixWorld),s.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(E),g++}else if(O.isSpotLight){let D=n.spot[v];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(E),D.direction.setFromMatrixPosition(O.matrixWorld),s.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(E),v++}else if(O.isRectAreaLight){let D=n.rectArea[x];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(E),a.identity(),r.copy(O.matrixWorld),r.premultiply(E),a.extractRotation(r),D.halfWidth.set(O.width*.5,0,0),D.halfHeight.set(0,O.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),x++}else if(O.isPointLight){let D=n.point[_];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(E),_++}else if(O.isHemisphereLight){let D=n.hemi[R];D.direction.setFromMatrixPosition(O.matrixWorld),D.direction.transformDirection(E),R++}}}return{setup:o,setupView:u,state:n}}function uv(i){let e=new hb(i),t=[],n=[];function s(m){c.camera=m,t.length=0,n.length=0}function r(m){t.push(m)}function a(m){n.push(m)}function o(){e.setup(t)}function u(m){e.setupView(t,m)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:u,pushLight:r,pushShadow:a}}function fb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new uv(i),e.set(s,[o])):r>=a.length?(o=new uv(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pb=`uniform sampler2D shadow_pass;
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
}`;function mb(i,e,t){let n=new ec,s=new $e,r=new $e,a=new Kn,o=new nh({depthPacking:Sg}),u=new ih,c={},m=t.maxTextureSize,g={[nr]:Ki,[Ki]:nr,[Fi]:Fi},_=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:db,fragmentShader:pb}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let x=new ti;x.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new Wn(x,_),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xp;let y=this.type;this.render=function(Y,j,ae){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||Y.length===0)return;let z=i.getRenderTarget(),L=i.getActiveCubeFace(),K=i.getActiveMipmapLevel(),W=i.state;W.setBlending(ir),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let ge=y!==xr&&this.type===xr,_e=y===xr&&this.type!==xr;for(let Oe=0,xe=Y.length;Oe<xe;Oe++){let ye=Y[Oe],Me=ye.shadow;if(Me===void 0){console.warn("THREE.WebGLShadowMap:",ye,"has no shadow.");continue}if(Me.autoUpdate===!1&&Me.needsUpdate===!1)continue;s.copy(Me.mapSize);let Ge=Me.getFrameExtents();if(s.multiply(Ge),r.copy(Me.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(r.x=Math.floor(m/Ge.x),s.x=r.x*Ge.x,Me.mapSize.x=r.x),s.y>m&&(r.y=Math.floor(m/Ge.y),s.y=r.y*Ge.y,Me.mapSize.y=r.y)),Me.map===null||ge===!0||_e===!0){let gt=this.type!==xr?{minFilter:rs,magFilter:rs}:{};Me.map!==null&&Me.map.dispose(),Me.map=new Ei(s.x,s.y,gt),Me.map.texture.name=ye.name+".shadowMap",Me.camera.updateProjectionMatrix()}i.setRenderTarget(Me.map),i.clear();let yt=Me.getViewportCount();for(let gt=0;gt<yt;gt++){let mn=Me.getViewport(gt);a.set(r.x*mn.x,r.y*mn.y,r.x*mn.z,r.y*mn.w),W.viewport(a),Me.updateMatrices(ye,gt),n=Me.getFrustum(),D(j,ae,Me.camera,ye,this.type)}Me.isPointLightShadow!==!0&&this.type===xr&&X(Me,ae),Me.needsUpdate=!1}y=this.type,E.needsUpdate=!1,i.setRenderTarget(z,L,K)};function X(Y,j){let ae=e.update(R);_.defines.VSM_SAMPLES!==Y.blurSamples&&(_.defines.VSM_SAMPLES=Y.blurSamples,v.defines.VSM_SAMPLES=Y.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),Y.mapPass===null&&(Y.mapPass=new Ei(s.x,s.y)),_.uniforms.shadow_pass.value=Y.map.texture,_.uniforms.resolution.value=Y.mapSize,_.uniforms.radius.value=Y.radius,i.setRenderTarget(Y.mapPass),i.clear(),i.renderBufferDirect(j,null,ae,_,R,null),v.uniforms.shadow_pass.value=Y.mapPass.texture,v.uniforms.resolution.value=Y.mapSize,v.uniforms.radius.value=Y.radius,i.setRenderTarget(Y.map),i.clear(),i.renderBufferDirect(j,null,ae,v,R,null)}function O(Y,j,ae,z){let L=null,K=ae.isPointLight===!0?Y.customDistanceMaterial:Y.customDepthMaterial;if(K!==void 0)L=K;else if(L=ae.isPointLight===!0?u:o,i.localClippingEnabled&&j.clipShadows===!0&&Array.isArray(j.clippingPlanes)&&j.clippingPlanes.length!==0||j.displacementMap&&j.displacementScale!==0||j.alphaMap&&j.alphaTest>0||j.map&&j.alphaTest>0){let W=L.uuid,ge=j.uuid,_e=c[W];_e===void 0&&(_e={},c[W]=_e);let Oe=_e[ge];Oe===void 0&&(Oe=L.clone(),_e[ge]=Oe,j.addEventListener("dispose",re)),L=Oe}if(L.visible=j.visible,L.wireframe=j.wireframe,z===xr?L.side=j.shadowSide!==null?j.shadowSide:j.side:L.side=j.shadowSide!==null?j.shadowSide:g[j.side],L.alphaMap=j.alphaMap,L.alphaTest=j.alphaTest,L.map=j.map,L.clipShadows=j.clipShadows,L.clippingPlanes=j.clippingPlanes,L.clipIntersection=j.clipIntersection,L.displacementMap=j.displacementMap,L.displacementScale=j.displacementScale,L.displacementBias=j.displacementBias,L.wireframeLinewidth=j.wireframeLinewidth,L.linewidth=j.linewidth,ae.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let W=i.properties.get(L);W.light=ae}return L}function D(Y,j,ae,z,L){if(Y.visible===!1)return;if(Y.layers.test(j.layers)&&(Y.isMesh||Y.isLine||Y.isPoints)&&(Y.castShadow||Y.receiveShadow&&L===xr)&&(!Y.frustumCulled||n.intersectsObject(Y))){Y.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,Y.matrixWorld);let ge=e.update(Y),_e=Y.material;if(Array.isArray(_e)){let Oe=ge.groups;for(let xe=0,ye=Oe.length;xe<ye;xe++){let Me=Oe[xe],Ge=_e[Me.materialIndex];if(Ge&&Ge.visible){let yt=O(Y,Ge,z,L);Y.onBeforeShadow(i,Y,j,ae,ge,yt,Me),i.renderBufferDirect(ae,null,ge,yt,Y,Me),Y.onAfterShadow(i,Y,j,ae,ge,yt,Me)}}}else if(_e.visible){let Oe=O(Y,_e,z,L);Y.onBeforeShadow(i,Y,j,ae,ge,Oe,null),i.renderBufferDirect(ae,null,ge,Oe,Y,null),Y.onAfterShadow(i,Y,j,ae,ge,Oe,null)}}let W=Y.children;for(let ge=0,_e=W.length;ge<_e;ge++)D(W[ge],j,ae,z,L)}function re(Y){Y.target.removeEventListener("dispose",re);for(let ae in c){let z=c[ae],L=Y.target.uuid;L in z&&(z[L].dispose(),delete z[L])}}}var gb={[gh]:vh,[xh]:Mh,[_h]:bh,[Xa]:yh,[vh]:gh,[Mh]:xh,[bh]:_h,[yh]:Xa};function vb(i,e){function t(){let ee=!1,rt=new Kn,we=null,ze=new Kn(0,0,0,0);return{setMask:function(vt){we!==vt&&!ee&&(i.colorMask(vt,vt,vt,vt),we=vt)},setLocked:function(vt){ee=vt},setClear:function(vt,mt,fn,Jn,vi){vi===!0&&(vt*=Jn,mt*=Jn,fn*=Jn),rt.set(vt,mt,fn,Jn),ze.equals(rt)===!1&&(i.clearColor(vt,mt,fn,Jn),ze.copy(rt))},reset:function(){ee=!1,we=null,ze.set(-1,0,0,0)}}}function n(){let ee=!1,rt=!1,we=null,ze=null,vt=null;return{setReversed:function(mt){if(rt!==mt){let fn=e.get("EXT_clip_control");rt?fn.clipControlEXT(fn.LOWER_LEFT_EXT,fn.ZERO_TO_ONE_EXT):fn.clipControlEXT(fn.LOWER_LEFT_EXT,fn.NEGATIVE_ONE_TO_ONE_EXT);let Jn=vt;vt=null,this.setClear(Jn)}rt=mt},getReversed:function(){return rt},setTest:function(mt){mt?st(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(mt){we!==mt&&!ee&&(i.depthMask(mt),we=mt)},setFunc:function(mt){if(rt&&(mt=gb[mt]),ze!==mt){switch(mt){case gh:i.depthFunc(i.NEVER);break;case vh:i.depthFunc(i.ALWAYS);break;case xh:i.depthFunc(i.LESS);break;case Xa:i.depthFunc(i.LEQUAL);break;case _h:i.depthFunc(i.EQUAL);break;case yh:i.depthFunc(i.GEQUAL);break;case Mh:i.depthFunc(i.GREATER);break;case bh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ze=mt}},setLocked:function(mt){ee=mt},setClear:function(mt){vt!==mt&&(rt&&(mt=1-mt),i.clearDepth(mt),vt=mt)},reset:function(){ee=!1,we=null,ze=null,vt=null,rt=!1}}}function s(){let ee=!1,rt=null,we=null,ze=null,vt=null,mt=null,fn=null,Jn=null,vi=null;return{setTest:function(zn){ee||(zn?st(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(zn){rt!==zn&&!ee&&(i.stencilMask(zn),rt=zn)},setFunc:function(zn,ps,As){(we!==zn||ze!==ps||vt!==As)&&(i.stencilFunc(zn,ps,As),we=zn,ze=ps,vt=As)},setOp:function(zn,ps,As){(mt!==zn||fn!==ps||Jn!==As)&&(i.stencilOp(zn,ps,As),mt=zn,fn=ps,Jn=As)},setLocked:function(zn){ee=zn},setClear:function(zn){vi!==zn&&(i.clearStencil(zn),vi=zn)},reset:function(){ee=!1,rt=null,we=null,ze=null,vt=null,mt=null,fn=null,Jn=null,vi=null}}}let r=new t,a=new n,o=new s,u=new WeakMap,c=new WeakMap,m={},g={},_=new WeakMap,v=[],x=null,R=!1,E=null,y=null,X=null,O=null,D=null,re=null,Y=null,j=new pn(0,0,0),ae=0,z=!1,L=null,K=null,W=null,ge=null,_e=null,Oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),xe=!1,ye=0,Me=i.getParameter(i.VERSION);Me.indexOf("WebGL")!==-1?(ye=parseFloat(/^WebGL (\d)/.exec(Me)[1]),xe=ye>=1):Me.indexOf("OpenGL ES")!==-1&&(ye=parseFloat(/^OpenGL ES (\d)/.exec(Me)[1]),xe=ye>=2);let Ge=null,yt={},gt=i.getParameter(i.SCISSOR_BOX),mn=i.getParameter(i.VIEWPORT),On=new Kn().fromArray(gt),Fe=new Kn().fromArray(mn);function et(ee,rt,we,ze){let vt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(ee,mt),i.texParameteri(ee,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ee,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fn=0;fn<we;fn++)ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,ze,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(rt+fn,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return mt}let Bt={};Bt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Xa),qe(!1),Mt(vp),st(i.CULL_FACE),B(ir);function st(ee){m[ee]!==!0&&(i.enable(ee),m[ee]=!0)}function Et(ee){m[ee]!==!1&&(i.disable(ee),m[ee]=!1)}function qt(ee,rt){return g[ee]!==rt?(i.bindFramebuffer(ee,rt),g[ee]=rt,ee===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=rt),ee===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Dt(ee,rt){let we=v,ze=!1;if(ee){we=_.get(rt),we===void 0&&(we=[],_.set(rt,we));let vt=ee.textures;if(we.length!==vt.length||we[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,fn=vt.length;mt<fn;mt++)we[mt]=i.COLOR_ATTACHMENT0+mt;we.length=vt.length,ze=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,ze=!0);ze&&i.drawBuffers(we)}function Dn(ee){return x!==ee?(i.useProgram(ee),x=ee,!0):!1}let Ie={[_a]:i.FUNC_ADD,[ng]:i.FUNC_SUBTRACT,[ig]:i.FUNC_REVERSE_SUBTRACT};Ie[sg]=i.MIN,Ie[rg]=i.MAX;let Ke={[ag]:i.ZERO,[mh]:i.ONE,[og]:i.SRC_COLOR,[Fu]:i.SRC_ALPHA,[dg]:i.SRC_ALPHA_SATURATE,[hg]:i.DST_COLOR,[cg]:i.DST_ALPHA,[lg]:i.ONE_MINUS_SRC_COLOR,[qo]:i.ONE_MINUS_SRC_ALPHA,[fg]:i.ONE_MINUS_DST_COLOR,[ug]:i.ONE_MINUS_DST_ALPHA,[pg]:i.CONSTANT_COLOR,[mg]:i.ONE_MINUS_CONSTANT_COLOR,[gg]:i.CONSTANT_ALPHA,[vg]:i.ONE_MINUS_CONSTANT_ALPHA};function B(ee,rt,we,ze,vt,mt,fn,Jn,vi,zn){if(ee===ir){R===!0&&(Et(i.BLEND),R=!1);return}if(R===!1&&(st(i.BLEND),R=!0),ee!==ph){if(ee!==E||zn!==z){if((y!==_a||D!==_a)&&(i.blendEquation(i.FUNC_ADD),y=_a,D=_a),zn)switch(ee){case qa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFunc(i.ONE,i.ONE);break;case _p:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}else switch(ee){case qa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _p:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}X=null,O=null,re=null,Y=null,j.set(0,0,0),ae=0,E=ee,z=zn}return}vt=vt||rt,mt=mt||we,fn=fn||ze,(rt!==y||vt!==D)&&(i.blendEquationSeparate(Ie[rt],Ie[vt]),y=rt,D=vt),(we!==X||ze!==O||mt!==re||fn!==Y)&&(i.blendFuncSeparate(Ke[we],Ke[ze],Ke[mt],Ke[fn]),X=we,O=ze,re=mt,Y=fn),(Jn.equals(j)===!1||vi!==ae)&&(i.blendColor(Jn.r,Jn.g,Jn.b,vi),j.copy(Jn),ae=vi),E=ee,z=!1}function kt(ee,rt){ee.side===Fi?Et(i.CULL_FACE):st(i.CULL_FACE);let we=ee.side===Ki;rt&&(we=!we),qe(we),ee.blending===qa&&ee.transparent===!1?B(ir):B(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),a.setFunc(ee.depthFunc),a.setTest(ee.depthTest),a.setMask(ee.depthWrite),r.setMask(ee.colorWrite);let ze=ee.stencilWrite;o.setTest(ze),ze&&(o.setMask(ee.stencilWriteMask),o.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),o.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),tn(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(ee){L!==ee&&(ee?i.frontFace(i.CW):i.frontFace(i.CCW),L=ee)}function Mt(ee){ee!==j0?(st(i.CULL_FACE),ee!==K&&(ee===vp?i.cullFace(i.BACK):ee===eg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),K=ee}function We(ee){ee!==W&&(xe&&i.lineWidth(ee),W=ee)}function tn(ee,rt,we){ee?(st(i.POLYGON_OFFSET_FILL),(ge!==rt||_e!==we)&&(i.polygonOffset(rt,we),ge=rt,_e=we)):Et(i.POLYGON_OFFSET_FILL)}function St(ee){ee?st(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function F(ee){ee===void 0&&(ee=i.TEXTURE0+Oe-1),Ge!==ee&&(i.activeTexture(ee),Ge=ee)}function A(ee,rt,we){we===void 0&&(Ge===null?we=i.TEXTURE0+Oe-1:we=Ge);let ze=yt[we];ze===void 0&&(ze={type:void 0,texture:void 0},yt[we]=ze),(ze.type!==ee||ze.texture!==rt)&&(Ge!==we&&(i.activeTexture(we),Ge=we),i.bindTexture(ee,rt||Bt[ee]),ze.type=ee,ze.texture=rt)}function le(){let ee=yt[Ge];ee!==void 0&&ee.type!==void 0&&(i.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function Ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function He(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Le(){try{i.texSubImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ot(){try{i.texSubImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function In(){try{i.texStorage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Xe(){try{i.texStorage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function pt(){try{i.texImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ft(ee){On.equals(ee)===!1&&(i.scissor(ee.x,ee.y,ee.z,ee.w),On.copy(ee))}function wt(ee){Fe.equals(ee)===!1&&(i.viewport(ee.x,ee.y,ee.z,ee.w),Fe.copy(ee))}function En(ee,rt){let we=c.get(rt);we===void 0&&(we=new WeakMap,c.set(rt,we));let ze=we.get(ee);ze===void 0&&(ze=i.getUniformBlockIndex(rt,ee.name),we.set(ee,ze))}function xn(ee,rt){let ze=c.get(rt).get(ee);u.get(rt)!==ze&&(i.uniformBlockBinding(rt,ze,ee.__bindingPointIndex),u.set(rt,ze))}function $n(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),m={},Ge=null,yt={},g={},_=new WeakMap,v=[],x=null,R=!1,E=null,y=null,X=null,O=null,D=null,re=null,Y=null,j=new pn(0,0,0),ae=0,z=!1,L=null,K=null,W=null,ge=null,_e=null,On.set(0,0,i.canvas.width,i.canvas.height),Fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Et,bindFramebuffer:qt,drawBuffers:Dt,useProgram:Dn,setBlending:B,setMaterial:kt,setFlipSided:qe,setCullFace:Mt,setLineWidth:We,setPolygonOffset:tn,setScissorTest:St,activeTexture:F,bindTexture:A,unbindTexture:le,compressedTexImage2D:Ee,compressedTexImage3D:He,texImage2D:pt,texImage3D:zt,updateUBOMapping:En,uniformBlockBinding:xn,texStorage2D:In,texStorage3D:Xe,texSubImage2D:Le,texSubImage3D:Ot,compressedTexSubImage2D:dt,compressedTexSubImage3D:ct,scissor:ft,viewport:wt,reset:$n}}function xb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,m=new WeakMap,g,_=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,A){return v?new OffscreenCanvas(F,A):Xo("canvas")}function R(F,A,le){let Ee=1,He=St(F);if((He.width>le||He.height>le)&&(Ee=le/Math.max(He.width,He.height)),Ee<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Le=Math.floor(Ee*He.width),Ot=Math.floor(Ee*He.height);g===void 0&&(g=x(Le,Ot));let dt=A?x(Le,Ot):g;return dt.width=Le,dt.height=Ot,dt.getContext("2d").drawImage(F,0,0,Le,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+He.width+"x"+He.height+") to ("+Le+"x"+Ot+")."),dt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+He.width+"x"+He.height+")."),F;return F}function E(F){return F.generateMipmaps}function y(F){i.generateMipmap(F)}function X(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function O(F,A,le,Ee,He=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Le=A;if(A===i.RED&&(le===i.FLOAT&&(Le=i.R32F),le===i.HALF_FLOAT&&(Le=i.R16F),le===i.UNSIGNED_BYTE&&(Le=i.R8)),A===i.RED_INTEGER&&(le===i.UNSIGNED_BYTE&&(Le=i.R8UI),le===i.UNSIGNED_SHORT&&(Le=i.R16UI),le===i.UNSIGNED_INT&&(Le=i.R32UI),le===i.BYTE&&(Le=i.R8I),le===i.SHORT&&(Le=i.R16I),le===i.INT&&(Le=i.R32I)),A===i.RG&&(le===i.FLOAT&&(Le=i.RG32F),le===i.HALF_FLOAT&&(Le=i.RG16F),le===i.UNSIGNED_BYTE&&(Le=i.RG8)),A===i.RG_INTEGER&&(le===i.UNSIGNED_BYTE&&(Le=i.RG8UI),le===i.UNSIGNED_SHORT&&(Le=i.RG16UI),le===i.UNSIGNED_INT&&(Le=i.RG32UI),le===i.BYTE&&(Le=i.RG8I),le===i.SHORT&&(Le=i.RG16I),le===i.INT&&(Le=i.RG32I)),A===i.RGB_INTEGER&&(le===i.UNSIGNED_BYTE&&(Le=i.RGB8UI),le===i.UNSIGNED_SHORT&&(Le=i.RGB16UI),le===i.UNSIGNED_INT&&(Le=i.RGB32UI),le===i.BYTE&&(Le=i.RGB8I),le===i.SHORT&&(Le=i.RGB16I),le===i.INT&&(Le=i.RGB32I)),A===i.RGBA_INTEGER&&(le===i.UNSIGNED_BYTE&&(Le=i.RGBA8UI),le===i.UNSIGNED_SHORT&&(Le=i.RGBA16UI),le===i.UNSIGNED_INT&&(Le=i.RGBA32UI),le===i.BYTE&&(Le=i.RGBA8I),le===i.SHORT&&(Le=i.RGBA16I),le===i.INT&&(Le=i.RGBA32I)),A===i.RGB&&le===i.UNSIGNED_INT_5_9_9_9_REV&&(Le=i.RGB9_E5),A===i.RGBA){let Ot=He?ql:Nn.getTransfer(Ee);le===i.FLOAT&&(Le=i.RGBA32F),le===i.HALF_FLOAT&&(Le=i.RGBA16F),le===i.UNSIGNED_BYTE&&(Le=Ot===Zn?i.SRGB8_ALPHA8:i.RGBA8),le===i.UNSIGNED_SHORT_4_4_4_4&&(Le=i.RGBA4),le===i.UNSIGNED_SHORT_5_5_5_1&&(Le=i.RGB5_A1)}return(Le===i.R16F||Le===i.R32F||Le===i.RG16F||Le===i.RG32F||Le===i.RGBA16F||Le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Le}function D(F,A){let le;return F?A===null||A===Aa||A===no?le=i.DEPTH24_STENCIL8:A===Ws?le=i.DEPTH32F_STENCIL8:A===nl&&(le=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Aa||A===no?le=i.DEPTH_COMPONENT24:A===Ws?le=i.DEPTH_COMPONENT32F:A===nl&&(le=i.DEPTH_COMPONENT16),le}function re(F,A){return E(F)===!0||F.isFramebufferTexture&&F.minFilter!==rs&&F.minFilter!==Bs?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function Y(F){let A=F.target;A.removeEventListener("dispose",Y),ae(A),A.isVideoTexture&&m.delete(A)}function j(F){let A=F.target;A.removeEventListener("dispose",j),L(A)}function ae(F){let A=n.get(F);if(A.__webglInit===void 0)return;let le=F.source,Ee=_.get(le);if(Ee){let He=Ee[A.__cacheKey];He.usedTimes--,He.usedTimes===0&&z(F),Object.keys(Ee).length===0&&_.delete(le)}n.remove(F)}function z(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let le=F.source,Ee=_.get(le);delete Ee[A.__cacheKey],a.memory.textures--}function L(F){let A=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let Ee=0;Ee<6;Ee++){if(Array.isArray(A.__webglFramebuffer[Ee]))for(let He=0;He<A.__webglFramebuffer[Ee].length;He++)i.deleteFramebuffer(A.__webglFramebuffer[Ee][He]);else i.deleteFramebuffer(A.__webglFramebuffer[Ee]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let Ee=0;Ee<A.__webglFramebuffer.length;Ee++)i.deleteFramebuffer(A.__webglFramebuffer[Ee]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Ee=0;Ee<A.__webglColorRenderbuffer.length;Ee++)A.__webglColorRenderbuffer[Ee]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Ee]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let le=F.textures;for(let Ee=0,He=le.length;Ee<He;Ee++){let Le=n.get(le[Ee]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(le[Ee])}n.remove(F)}let K=0;function W(){K=0}function ge(){let F=K;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),K+=1,F}function _e(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function Oe(F,A){let le=n.get(F);if(F.isVideoTexture&&We(F),F.isRenderTargetTexture===!1&&F.version>0&&le.__version!==F.version){let Ee=F.image;if(Ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(le,F,A);return}}t.bindTexture(i.TEXTURE_2D,le.__webglTexture,i.TEXTURE0+A)}function xe(F,A){let le=n.get(F);if(F.version>0&&le.__version!==F.version){Fe(le,F,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,le.__webglTexture,i.TEXTURE0+A)}function ye(F,A){let le=n.get(F);if(F.version>0&&le.__version!==F.version){Fe(le,F,A);return}t.bindTexture(i.TEXTURE_3D,le.__webglTexture,i.TEXTURE0+A)}function Me(F,A){let le=n.get(F);if(F.version>0&&le.__version!==F.version){et(le,F,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture,i.TEXTURE0+A)}let Ge={[Nu]:i.REPEAT,[xa]:i.CLAMP_TO_EDGE,[Bu]:i.MIRRORED_REPEAT},yt={[rs]:i.NEAREST,[Mg]:i.NEAREST_MIPMAP_NEAREST,[vc]:i.NEAREST_MIPMAP_LINEAR,[Bs]:i.LINEAR,[Ph]:i.LINEAR_MIPMAP_NEAREST,[Ta]:i.LINEAR_MIPMAP_LINEAR},gt={[Tg]:i.NEVER,[Lg]:i.ALWAYS,[Ag]:i.LESS,[Dp]:i.LEQUAL,[Rg]:i.EQUAL,[Ig]:i.GEQUAL,[Cg]:i.GREATER,[Pg]:i.NOTEQUAL};function mn(F,A){if(A.type===Ws&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Bs||A.magFilter===Ph||A.magFilter===vc||A.magFilter===Ta||A.minFilter===Bs||A.minFilter===Ph||A.minFilter===vc||A.minFilter===Ta)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Ge[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ge[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ge[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,yt[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,yt[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,gt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===rs||A.minFilter!==vc&&A.minFilter!==Ta||A.type===Ws&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function On(F,A){let le=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",Y));let Ee=A.source,He=_.get(Ee);He===void 0&&(He={},_.set(Ee,He));let Le=_e(A);if(Le!==F.__cacheKey){He[Le]===void 0&&(He[Le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,le=!0),He[Le].usedTimes++;let Ot=He[F.__cacheKey];Ot!==void 0&&(He[F.__cacheKey].usedTimes--,Ot.usedTimes===0&&z(A)),F.__cacheKey=Le,F.__webglTexture=He[Le].texture}return le}function Fe(F,A,le){let Ee=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ee=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ee=i.TEXTURE_3D);let He=On(F,A),Le=A.source;t.bindTexture(Ee,F.__webglTexture,i.TEXTURE0+le);let Ot=n.get(Le);if(Le.version!==Ot.__version||He===!0){t.activeTexture(i.TEXTURE0+le);let dt=Nn.getPrimaries(Nn.workingColorSpace),ct=A.colorSpace===qr?null:Nn.getPrimaries(A.colorSpace),In=A.colorSpace===qr||dt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,In);let Xe=R(A.image,!1,s.maxTextureSize);Xe=tn(A,Xe);let pt=r.convert(A.format,A.colorSpace),zt=r.convert(A.type),ft=O(A.internalFormat,pt,zt,A.colorSpace,A.isVideoTexture);mn(Ee,A);let wt,En=A.mipmaps,xn=A.isVideoTexture!==!0,$n=Ot.__version===void 0||He===!0,ee=Le.dataReady,rt=re(A,Xe);if(A.isDepthTexture)ft=D(A.format===Za,A.type),$n&&(xn?t.texStorage2D(i.TEXTURE_2D,1,ft,Xe.width,Xe.height):t.texImage2D(i.TEXTURE_2D,0,ft,Xe.width,Xe.height,0,pt,zt,null));else if(A.isDataTexture)if(En.length>0){xn&&$n&&t.texStorage2D(i.TEXTURE_2D,rt,ft,En[0].width,En[0].height);for(let we=0,ze=En.length;we<ze;we++)wt=En[we],xn?ee&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,wt.width,wt.height,pt,zt,wt.data):t.texImage2D(i.TEXTURE_2D,we,ft,wt.width,wt.height,0,pt,zt,wt.data);A.generateMipmaps=!1}else xn?($n&&t.texStorage2D(i.TEXTURE_2D,rt,ft,Xe.width,Xe.height),ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Xe.width,Xe.height,pt,zt,Xe.data)):t.texImage2D(i.TEXTURE_2D,0,ft,Xe.width,Xe.height,0,pt,zt,Xe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){xn&&$n&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ft,En[0].width,En[0].height,Xe.depth);for(let we=0,ze=En.length;we<ze;we++)if(wt=En[we],A.format!==Ts)if(pt!==null)if(xn){if(ee)if(A.layerUpdates.size>0){let vt=kp(wt.width,wt.height,A.format,A.type);for(let mt of A.layerUpdates){let fn=wt.data.subarray(mt*vt/wt.data.BYTES_PER_ELEMENT,(mt+1)*vt/wt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,mt,wt.width,wt.height,1,pt,fn)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,wt.width,wt.height,Xe.depth,pt,wt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,ft,wt.width,wt.height,Xe.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xn?ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,wt.width,wt.height,Xe.depth,pt,zt,wt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,ft,wt.width,wt.height,Xe.depth,0,pt,zt,wt.data)}else{xn&&$n&&t.texStorage2D(i.TEXTURE_2D,rt,ft,En[0].width,En[0].height);for(let we=0,ze=En.length;we<ze;we++)wt=En[we],A.format!==Ts?pt!==null?xn?ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,wt.width,wt.height,pt,wt.data):t.compressedTexImage2D(i.TEXTURE_2D,we,ft,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xn?ee&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,wt.width,wt.height,pt,zt,wt.data):t.texImage2D(i.TEXTURE_2D,we,ft,wt.width,wt.height,0,pt,zt,wt.data)}else if(A.isDataArrayTexture)if(xn){if($n&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ft,Xe.width,Xe.height,Xe.depth),ee)if(A.layerUpdates.size>0){let we=kp(Xe.width,Xe.height,A.format,A.type);for(let ze of A.layerUpdates){let vt=Xe.data.subarray(ze*we/Xe.data.BYTES_PER_ELEMENT,(ze+1)*we/Xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,Xe.width,Xe.height,1,pt,zt,vt)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Xe.width,Xe.height,Xe.depth,pt,zt,Xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ft,Xe.width,Xe.height,Xe.depth,0,pt,zt,Xe.data);else if(A.isData3DTexture)xn?($n&&t.texStorage3D(i.TEXTURE_3D,rt,ft,Xe.width,Xe.height,Xe.depth),ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Xe.width,Xe.height,Xe.depth,pt,zt,Xe.data)):t.texImage3D(i.TEXTURE_3D,0,ft,Xe.width,Xe.height,Xe.depth,0,pt,zt,Xe.data);else if(A.isFramebufferTexture){if($n)if(xn)t.texStorage2D(i.TEXTURE_2D,rt,ft,Xe.width,Xe.height);else{let we=Xe.width,ze=Xe.height;for(let vt=0;vt<rt;vt++)t.texImage2D(i.TEXTURE_2D,vt,ft,we,ze,0,pt,zt,null),we>>=1,ze>>=1}}else if(En.length>0){if(xn&&$n){let we=St(En[0]);t.texStorage2D(i.TEXTURE_2D,rt,ft,we.width,we.height)}for(let we=0,ze=En.length;we<ze;we++)wt=En[we],xn?ee&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,pt,zt,wt):t.texImage2D(i.TEXTURE_2D,we,ft,pt,zt,wt);A.generateMipmaps=!1}else if(xn){if($n){let we=St(Xe);t.texStorage2D(i.TEXTURE_2D,rt,ft,we.width,we.height)}ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,zt,Xe)}else t.texImage2D(i.TEXTURE_2D,0,ft,pt,zt,Xe);E(A)&&y(Ee),Ot.__version=Le.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function et(F,A,le){if(A.image.length!==6)return;let Ee=On(F,A),He=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+le);let Le=n.get(He);if(He.version!==Le.__version||Ee===!0){t.activeTexture(i.TEXTURE0+le);let Ot=Nn.getPrimaries(Nn.workingColorSpace),dt=A.colorSpace===qr?null:Nn.getPrimaries(A.colorSpace),ct=A.colorSpace===qr||Ot===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let In=A.isCompressedTexture||A.image[0].isCompressedTexture,Xe=A.image[0]&&A.image[0].isDataTexture,pt=[];for(let ze=0;ze<6;ze++)!In&&!Xe?pt[ze]=R(A.image[ze],!0,s.maxCubemapSize):pt[ze]=Xe?A.image[ze].image:A.image[ze],pt[ze]=tn(A,pt[ze]);let zt=pt[0],ft=r.convert(A.format,A.colorSpace),wt=r.convert(A.type),En=O(A.internalFormat,ft,wt,A.colorSpace),xn=A.isVideoTexture!==!0,$n=Le.__version===void 0||Ee===!0,ee=He.dataReady,rt=re(A,zt);mn(i.TEXTURE_CUBE_MAP,A);let we;if(In){xn&&$n&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,En,zt.width,zt.height);for(let ze=0;ze<6;ze++){we=pt[ze].mipmaps;for(let vt=0;vt<we.length;vt++){let mt=we[vt];A.format!==Ts?ft!==null?xn?ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt,0,0,mt.width,mt.height,ft,mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt,En,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xn?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt,0,0,mt.width,mt.height,ft,wt,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt,En,mt.width,mt.height,0,ft,wt,mt.data)}}}else{if(we=A.mipmaps,xn&&$n){we.length>0&&rt++;let ze=St(pt[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,En,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Xe){xn?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,pt[ze].width,pt[ze].height,ft,wt,pt[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,En,pt[ze].width,pt[ze].height,0,ft,wt,pt[ze].data);for(let vt=0;vt<we.length;vt++){let fn=we[vt].image[ze].image;xn?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt+1,0,0,fn.width,fn.height,ft,wt,fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt+1,En,fn.width,fn.height,0,ft,wt,fn.data)}}else{xn?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,ft,wt,pt[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,En,ft,wt,pt[ze]);for(let vt=0;vt<we.length;vt++){let mt=we[vt];xn?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt+1,0,0,ft,wt,mt.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt+1,En,ft,wt,mt.image[ze])}}}E(A)&&y(i.TEXTURE_CUBE_MAP),Le.__version=He.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Bt(F,A,le,Ee,He,Le){let Ot=r.convert(le.format,le.colorSpace),dt=r.convert(le.type),ct=O(le.internalFormat,Ot,dt,le.colorSpace),In=n.get(A),Xe=n.get(le);if(Xe.__renderTarget=A,!In.__hasExternalTextures){let pt=Math.max(1,A.width>>Le),zt=Math.max(1,A.height>>Le);He===i.TEXTURE_3D||He===i.TEXTURE_2D_ARRAY?t.texImage3D(He,Le,ct,pt,zt,A.depth,0,Ot,dt,null):t.texImage2D(He,Le,ct,pt,zt,0,Ot,dt,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Mt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,He,Xe.__webglTexture,0,qe(A)):(He===i.TEXTURE_2D||He>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&He<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ee,He,Xe.__webglTexture,Le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(F,A,le){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let Ee=A.depthTexture,He=Ee&&Ee.isDepthTexture?Ee.type:null,Le=D(A.stencilBuffer,He),Ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=qe(A);Mt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,Le,A.width,A.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,Le,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Le,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,F)}else{let Ee=A.textures;for(let He=0;He<Ee.length;He++){let Le=Ee[He],Ot=r.convert(Le.format,Le.colorSpace),dt=r.convert(Le.type),ct=O(Le.internalFormat,Ot,dt,Le.colorSpace),In=qe(A);le&&Mt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,In,ct,A.width,A.height):Mt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,In,ct,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ct,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Ee=n.get(A.depthTexture);Ee.__renderTarget=A,(!Ee.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Oe(A.depthTexture,0);let He=Ee.__webglTexture,Le=qe(A);if(A.depthTexture.format===Wa)Mt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,He,0,Le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,He,0);else if(A.depthTexture.format===Za)Mt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,He,0,Le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,He,0);else throw new Error("Unknown depthTexture format")}function qt(F){let A=n.get(F),le=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let Ee=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ee){let He=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ee.removeEventListener("dispose",He)};Ee.addEventListener("dispose",He),A.__depthDisposeCallback=He}A.__boundDepthTexture=Ee}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(le)throw new Error("target.depthTexture not supported in Cube render targets");Et(A.__webglFramebuffer,F)}else if(le){A.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Ee]),A.__webglDepthbuffer[Ee]===void 0)A.__webglDepthbuffer[Ee]=i.createRenderbuffer(),st(A.__webglDepthbuffer[Ee],F,!1);else{let He=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=A.__webglDepthbuffer[Ee];i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,Le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),st(A.__webglDepthbuffer,F,!1);else{let Ee=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,He),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,He)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(F,A,le){let Ee=n.get(F);A!==void 0&&Bt(Ee.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),le!==void 0&&qt(F)}function Dn(F){let A=F.texture,le=n.get(F),Ee=n.get(A);F.addEventListener("dispose",j);let He=F.textures,Le=F.isWebGLCubeRenderTarget===!0,Ot=He.length>1;if(Ot||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture()),Ee.__version=A.version,a.memory.textures++),Le){le.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(A.mipmaps&&A.mipmaps.length>0){le.__webglFramebuffer[dt]=[];for(let ct=0;ct<A.mipmaps.length;ct++)le.__webglFramebuffer[dt][ct]=i.createFramebuffer()}else le.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){le.__webglFramebuffer=[];for(let dt=0;dt<A.mipmaps.length;dt++)le.__webglFramebuffer[dt]=i.createFramebuffer()}else le.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let dt=0,ct=He.length;dt<ct;dt++){let In=n.get(He[dt]);In.__webglTexture===void 0&&(In.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Mt(F)===!1){le.__webglMultisampledFramebuffer=i.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let dt=0;dt<He.length;dt++){let ct=He[dt];le.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,le.__webglColorRenderbuffer[dt]);let In=r.convert(ct.format,ct.colorSpace),Xe=r.convert(ct.type),pt=O(ct.internalFormat,In,Xe,ct.colorSpace,F.isXRRenderTarget===!0),zt=qe(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,pt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,le.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(le.__webglDepthRenderbuffer=i.createRenderbuffer(),st(le.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Le){t.bindTexture(i.TEXTURE_CUBE_MAP,Ee.__webglTexture),mn(i.TEXTURE_CUBE_MAP,A);for(let dt=0;dt<6;dt++)if(A.mipmaps&&A.mipmaps.length>0)for(let ct=0;ct<A.mipmaps.length;ct++)Bt(le.__webglFramebuffer[dt][ct],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,ct);else Bt(le.__webglFramebuffer[dt],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);E(A)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ot){for(let dt=0,ct=He.length;dt<ct;dt++){let In=He[dt],Xe=n.get(In);t.bindTexture(i.TEXTURE_2D,Xe.__webglTexture),mn(i.TEXTURE_2D,In),Bt(le.__webglFramebuffer,F,In,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),E(In)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let dt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(dt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(dt,Ee.__webglTexture),mn(dt,A),A.mipmaps&&A.mipmaps.length>0)for(let ct=0;ct<A.mipmaps.length;ct++)Bt(le.__webglFramebuffer[ct],F,A,i.COLOR_ATTACHMENT0,dt,ct);else Bt(le.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,dt,0);E(A)&&y(dt),t.unbindTexture()}F.depthBuffer&&qt(F)}function Ie(F){let A=F.textures;for(let le=0,Ee=A.length;le<Ee;le++){let He=A[le];if(E(He)){let Le=X(F),Ot=n.get(He).__webglTexture;t.bindTexture(Le,Ot),y(Le),t.unbindTexture()}}}let Ke=[],B=[];function kt(F){if(F.samples>0){if(Mt(F)===!1){let A=F.textures,le=F.width,Ee=F.height,He=i.COLOR_BUFFER_BIT,Le=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(F),dt=A.length>1;if(dt)for(let ct=0;ct<A.length;ct++)t.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let ct=0;ct<A.length;ct++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(He|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(He|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[ct]);let In=n.get(A[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,In,0)}i.blitFramebuffer(0,0,le,Ee,0,0,le,Ee,He,i.NEAREST),u===!0&&(Ke.length=0,B.length=0,Ke.push(i.COLOR_ATTACHMENT0+ct),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Ke.push(Le),B.push(Le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let ct=0;ct<A.length;ct++){t.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[ct]);let In=n.get(A[ct]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,In,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&u){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function qe(F){return Math.min(s.maxSamples,F.samples)}function Mt(F){let A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function We(F){let A=a.render.frame;m.get(F)!==A&&(m.set(F,A),F.update())}function tn(F,A){let le=F.colorSpace,Ee=F.format,He=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||le!==Ya&&le!==qr&&(Nn.getTransfer(le)===Zn?(Ee!==Ts||He!==_r)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",le)),A}function St(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=ge,this.resetTextureUnits=W,this.setTexture2D=Oe,this.setTexture2DArray=xe,this.setTexture3D=ye,this.setTextureCube=Me,this.rebindTextures=Dt,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=Mt}function _b(i,e){function t(n,s=qr){let r,a=Nn.getTransfer(s);if(n===_r)return i.UNSIGNED_BYTE;if(n===Lh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ep)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sp)return i.BYTE;if(n===wp)return i.SHORT;if(n===nl)return i.UNSIGNED_SHORT;if(n===Ih)return i.INT;if(n===Aa)return i.UNSIGNED_INT;if(n===Ws)return i.FLOAT;if(n===as)return i.HALF_FLOAT;if(n===Tp)return i.ALPHA;if(n===Ap)return i.RGB;if(n===Ts)return i.RGBA;if(n===Rp)return i.LUMINANCE;if(n===Cp)return i.LUMINANCE_ALPHA;if(n===Wa)return i.DEPTH_COMPONENT;if(n===Za)return i.DEPTH_STENCIL;if(n===Pp)return i.RED;if(n===Uh)return i.RED_INTEGER;if(n===Ip)return i.RG;if(n===Fh)return i.RG_INTEGER;if(n===Nh)return i.RGBA_INTEGER;if(n===xc||n===_c||n===yc||n===Mc)if(a===Zn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_c)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bh||n===Oh||n===zh||n===kh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hh||n===Vh||n===Gh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hh||n===Vh)return a===Zn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gh)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wh||n===qh||n===Xh||n===Zh||n===Yh||n===Kh||n===$h||n===Jh||n===Qh||n===jh||n===ef||n===tf||n===nf||n===sf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wh)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qh)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xh)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zh)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yh)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kh)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$h)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jh)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qh)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jh)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ef)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===rf||n===af)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return a===Zn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===af)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lp||n===of||n===lf||n===cf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===of)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===no?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yb={type:"move"},wc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,u=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let R of e.hand.values()){let E=t.getJointPose(R,n),y=this._getHandJoint(c,R);E!==null&&(y.matrix.fromArray(E.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=E.radius),y.visible=E!==null}let m=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],_=m.position.distanceTo(g.position),v=.02,x=.005;c.inputState.pinching&&_>v+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&_<=v-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yb)))}return o!==null&&(o.visible=s!==null),u!==null&&(u.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bb=`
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

}`,jp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Yi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sn({vertexShader:Mb,fragmentShader:bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wn(new Es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},em=class extends Hr{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",u=1,c=null,m=null,g=null,_=null,v=null,x=null,R=new jp,E=t.getContextAttributes(),y=null,X=null,O=[],D=[],re=new $e,Y=null,j=new ss;j.viewport=new Kn;let ae=new ss;ae.viewport=new Kn;let z=[j,ae],L=new dh,K=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Fe){let et=O[Fe];return et===void 0&&(et=new wc,O[Fe]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Fe){let et=O[Fe];return et===void 0&&(et=new wc,O[Fe]=et),et.getGripSpace()},this.getHand=function(Fe){let et=O[Fe];return et===void 0&&(et=new wc,O[Fe]=et),et.getHandSpace()};function ge(Fe){let et=D.indexOf(Fe.inputSource);if(et===-1)return;let Bt=O[et];Bt!==void 0&&(Bt.update(Fe.inputSource,Fe.frame,c||a),Bt.dispatchEvent({type:Fe.type,data:Fe.inputSource}))}function _e(){s.removeEventListener("select",ge),s.removeEventListener("selectstart",ge),s.removeEventListener("selectend",ge),s.removeEventListener("squeeze",ge),s.removeEventListener("squeezestart",ge),s.removeEventListener("squeezeend",ge),s.removeEventListener("end",_e),s.removeEventListener("inputsourceschange",Oe);for(let Fe=0;Fe<O.length;Fe++){let et=D[Fe];et!==null&&(D[Fe]=null,O[Fe].disconnect(et))}K=null,W=null,R.reset(),e.setRenderTarget(y),v=null,_=null,g=null,s=null,X=null,On.stop(),n.isPresenting=!1,e.setPixelRatio(Y),e.setSize(re.width,re.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Fe){r=Fe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Fe){o=Fe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Fe){c=Fe},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return g},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Fe){if(s=Fe,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",ge),s.addEventListener("selectstart",ge),s.addEventListener("selectend",ge),s.addEventListener("squeeze",ge),s.addEventListener("squeezestart",ge),s.addEventListener("squeezeend",ge),s.addEventListener("end",_e),s.addEventListener("inputsourceschange",Oe),E.xrCompatible!==!0&&await t.makeXRCompatible(),Y=e.getPixelRatio(),e.getSize(re),s.renderState.layers===void 0){let et={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,et),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),X=new Ei(v.framebufferWidth,v.framebufferHeight,{format:Ts,type:_r,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil})}else{let et=null,Bt=null,st=null;E.depth&&(st=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,et=E.stencil?Za:Wa,Bt=E.stencil?no:Aa);let Et={colorFormat:t.RGBA8,depthFormat:st,scaleFactor:r};g=new XRWebGLBinding(s,t),_=g.createProjectionLayer(Et),s.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),X=new Ei(_.textureWidth,_.textureHeight,{format:Ts,type:_r,depthTexture:new tc(_.textureWidth,_.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}X.isXRRenderTarget=!0,this.setFoveation(u),c=null,a=await s.requestReferenceSpace(o),On.setContext(s),On.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function Oe(Fe){for(let et=0;et<Fe.removed.length;et++){let Bt=Fe.removed[et],st=D.indexOf(Bt);st>=0&&(D[st]=null,O[st].disconnect(Bt))}for(let et=0;et<Fe.added.length;et++){let Bt=Fe.added[et],st=D.indexOf(Bt);if(st===-1){for(let qt=0;qt<O.length;qt++)if(qt>=D.length){D.push(Bt),st=qt;break}else if(D[qt]===null){D[qt]=Bt,st=qt;break}if(st===-1)break}let Et=O[st];Et&&Et.connect(Bt)}}let xe=new ne,ye=new ne;function Me(Fe,et,Bt){xe.setFromMatrixPosition(et.matrixWorld),ye.setFromMatrixPosition(Bt.matrixWorld);let st=xe.distanceTo(ye),Et=et.projectionMatrix.elements,qt=Bt.projectionMatrix.elements,Dt=Et[14]/(Et[10]-1),Dn=Et[14]/(Et[10]+1),Ie=(Et[9]+1)/Et[5],Ke=(Et[9]-1)/Et[5],B=(Et[8]-1)/Et[0],kt=(qt[8]+1)/qt[0],qe=Dt*B,Mt=Dt*kt,We=st/(-B+kt),tn=We*-B;if(et.matrixWorld.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.translateX(tn),Fe.translateZ(We),Fe.matrixWorld.compose(Fe.position,Fe.quaternion,Fe.scale),Fe.matrixWorldInverse.copy(Fe.matrixWorld).invert(),Et[10]===-1)Fe.projectionMatrix.copy(et.projectionMatrix),Fe.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let St=Dt+We,F=Dn+We,A=qe-tn,le=Mt+(st-tn),Ee=Ie*Dn/F*St,He=Ke*Dn/F*St;Fe.projectionMatrix.makePerspective(A,le,Ee,He,St,F),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert()}}function Ge(Fe,et){et===null?Fe.matrixWorld.copy(Fe.matrix):Fe.matrixWorld.multiplyMatrices(et.matrixWorld,Fe.matrix),Fe.matrixWorldInverse.copy(Fe.matrixWorld).invert()}this.updateCamera=function(Fe){if(s===null)return;let et=Fe.near,Bt=Fe.far;R.texture!==null&&(R.depthNear>0&&(et=R.depthNear),R.depthFar>0&&(Bt=R.depthFar)),L.near=ae.near=j.near=et,L.far=ae.far=j.far=Bt,(K!==L.near||W!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),K=L.near,W=L.far),j.layers.mask=Fe.layers.mask|2,ae.layers.mask=Fe.layers.mask|4,L.layers.mask=j.layers.mask|ae.layers.mask;let st=Fe.parent,Et=L.cameras;Ge(L,st);for(let qt=0;qt<Et.length;qt++)Ge(Et[qt],st);Et.length===2?Me(L,j,ae):L.projectionMatrix.copy(j.projectionMatrix),yt(Fe,L,st)};function yt(Fe,et,Bt){Bt===null?Fe.matrix.copy(et.matrixWorld):(Fe.matrix.copy(Bt.matrixWorld),Fe.matrix.invert(),Fe.matrix.multiply(et.matrixWorld)),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.updateMatrixWorld(!0),Fe.projectionMatrix.copy(et.projectionMatrix),Fe.projectionMatrixInverse.copy(et.projectionMatrixInverse),Fe.isPerspectiveCamera&&(Fe.fov=zu*2*Math.atan(1/Fe.projectionMatrix.elements[5]),Fe.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(_===null&&v===null))return u},this.setFoveation=function(Fe){u=Fe,_!==null&&(_.fixedFoveation=Fe),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=Fe)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(L)};let gt=null;function mn(Fe,et){if(m=et.getViewerPose(c||a),x=et,m!==null){let Bt=m.views;v!==null&&(e.setRenderTargetFramebuffer(X,v.framebuffer),e.setRenderTarget(X));let st=!1;Bt.length!==L.cameras.length&&(L.cameras.length=0,st=!0);for(let qt=0;qt<Bt.length;qt++){let Dt=Bt[qt],Dn=null;if(v!==null)Dn=v.getViewport(Dt);else{let Ke=g.getViewSubImage(_,Dt);Dn=Ke.viewport,qt===0&&(e.setRenderTargetTextures(X,Ke.colorTexture,_.ignoreDepthValues?void 0:Ke.depthStencilTexture),e.setRenderTarget(X))}let Ie=z[qt];Ie===void 0&&(Ie=new ss,Ie.layers.enable(qt),Ie.viewport=new Kn,z[qt]=Ie),Ie.matrix.fromArray(Dt.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Dt.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Dn.x,Dn.y,Dn.width,Dn.height),qt===0&&(L.matrix.copy(Ie.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),st===!0&&L.cameras.push(Ie)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let qt=g.getDepthInformation(Bt[0]);qt&&qt.isValid&&qt.texture&&R.init(e,qt,s.renderState)}}for(let Bt=0;Bt<O.length;Bt++){let st=D[Bt],Et=O[Bt];st!==null&&Et!==void 0&&Et.update(st,et,c||a)}gt&&gt(Fe,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),x=null}let On=new hv;On.setAnimationLoop(mn),this.setAnimationLoop=function(Fe){gt=Fe},this.dispose=function(){}}},ao=new Vs,Sb=new ci;function wb(i,e){function t(E,y){E.matrixAutoUpdate===!0&&E.updateMatrix(),y.value.copy(E.matrix)}function n(E,y){y.color.getRGB(E.fogColor.value,Np(i)),y.isFog?(E.fogNear.value=y.near,E.fogFar.value=y.far):y.isFogExp2&&(E.fogDensity.value=y.density)}function s(E,y,X,O,D){y.isMeshBasicMaterial||y.isMeshLambertMaterial?r(E,y):y.isMeshToonMaterial?(r(E,y),g(E,y)):y.isMeshPhongMaterial?(r(E,y),m(E,y)):y.isMeshStandardMaterial?(r(E,y),_(E,y),y.isMeshPhysicalMaterial&&v(E,y,D)):y.isMeshMatcapMaterial?(r(E,y),x(E,y)):y.isMeshDepthMaterial?r(E,y):y.isMeshDistanceMaterial?(r(E,y),R(E,y)):y.isMeshNormalMaterial?r(E,y):y.isLineBasicMaterial?(a(E,y),y.isLineDashedMaterial&&o(E,y)):y.isPointsMaterial?u(E,y,X,O):y.isSpriteMaterial?c(E,y):y.isShadowMaterial?(E.color.value.copy(y.color),E.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(E,y){E.opacity.value=y.opacity,y.color&&E.diffuse.value.copy(y.color),y.emissive&&E.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(E.map.value=y.map,t(y.map,E.mapTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.bumpMap&&(E.bumpMap.value=y.bumpMap,t(y.bumpMap,E.bumpMapTransform),E.bumpScale.value=y.bumpScale,y.side===Ki&&(E.bumpScale.value*=-1)),y.normalMap&&(E.normalMap.value=y.normalMap,t(y.normalMap,E.normalMapTransform),E.normalScale.value.copy(y.normalScale),y.side===Ki&&E.normalScale.value.negate()),y.displacementMap&&(E.displacementMap.value=y.displacementMap,t(y.displacementMap,E.displacementMapTransform),E.displacementScale.value=y.displacementScale,E.displacementBias.value=y.displacementBias),y.emissiveMap&&(E.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,E.emissiveMapTransform)),y.specularMap&&(E.specularMap.value=y.specularMap,t(y.specularMap,E.specularMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest);let X=e.get(y),O=X.envMap,D=X.envMapRotation;O&&(E.envMap.value=O,ao.copy(D),ao.x*=-1,ao.y*=-1,ao.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(ao.y*=-1,ao.z*=-1),E.envMapRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(ao)),E.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=y.reflectivity,E.ior.value=y.ior,E.refractionRatio.value=y.refractionRatio),y.lightMap&&(E.lightMap.value=y.lightMap,E.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,E.lightMapTransform)),y.aoMap&&(E.aoMap.value=y.aoMap,E.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,E.aoMapTransform))}function a(E,y){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,y.map&&(E.map.value=y.map,t(y.map,E.mapTransform))}function o(E,y){E.dashSize.value=y.dashSize,E.totalSize.value=y.dashSize+y.gapSize,E.scale.value=y.scale}function u(E,y,X,O){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,E.size.value=y.size*X,E.scale.value=O*.5,y.map&&(E.map.value=y.map,t(y.map,E.uvTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest)}function c(E,y){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,E.rotation.value=y.rotation,y.map&&(E.map.value=y.map,t(y.map,E.mapTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest)}function m(E,y){E.specular.value.copy(y.specular),E.shininess.value=Math.max(y.shininess,1e-4)}function g(E,y){y.gradientMap&&(E.gradientMap.value=y.gradientMap)}function _(E,y){E.metalness.value=y.metalness,y.metalnessMap&&(E.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,E.metalnessMapTransform)),E.roughness.value=y.roughness,y.roughnessMap&&(E.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,E.roughnessMapTransform)),y.envMap&&(E.envMapIntensity.value=y.envMapIntensity)}function v(E,y,X){E.ior.value=y.ior,y.sheen>0&&(E.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),E.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(E.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,E.sheenColorMapTransform)),y.sheenRoughnessMap&&(E.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,E.sheenRoughnessMapTransform))),y.clearcoat>0&&(E.clearcoat.value=y.clearcoat,E.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(E.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,E.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(E.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(E.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Ki&&E.clearcoatNormalScale.value.negate())),y.dispersion>0&&(E.dispersion.value=y.dispersion),y.iridescence>0&&(E.iridescence.value=y.iridescence,E.iridescenceIOR.value=y.iridescenceIOR,E.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(E.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,E.iridescenceMapTransform)),y.iridescenceThicknessMap&&(E.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,E.iridescenceThicknessMapTransform))),y.transmission>0&&(E.transmission.value=y.transmission,E.transmissionSamplerMap.value=X.texture,E.transmissionSamplerSize.value.set(X.width,X.height),y.transmissionMap&&(E.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,E.transmissionMapTransform)),E.thickness.value=y.thickness,y.thicknessMap&&(E.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,E.thicknessMapTransform)),E.attenuationDistance.value=y.attenuationDistance,E.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(E.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(E.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,E.anisotropyMapTransform))),E.specularIntensity.value=y.specularIntensity,E.specularColor.value.copy(y.specularColor),y.specularColorMap&&(E.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,E.specularColorMapTransform)),y.specularIntensityMap&&(E.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,E.specularIntensityMapTransform))}function x(E,y){y.matcap&&(E.matcap.value=y.matcap)}function R(E,y){let X=e.get(y).light;E.referencePosition.value.setFromMatrixPosition(X.matrixWorld),E.nearDistance.value=X.shadow.camera.near,E.farDistance.value=X.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(X,O){let D=O.program;n.uniformBlockBinding(X,D)}function c(X,O){let D=s[X.id];D===void 0&&(x(X),D=m(X),s[X.id]=D,X.addEventListener("dispose",E));let re=O.program;n.updateUBOMapping(X,re);let Y=e.render.frame;r[X.id]!==Y&&(_(X),r[X.id]=Y)}function m(X){let O=g();X.__bindingPointIndex=O;let D=i.createBuffer(),re=X.__size,Y=X.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,re,Y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,O,D),D}function g(){for(let X=0;X<o;X++)if(a.indexOf(X)===-1)return a.push(X),X;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(X){let O=s[X.id],D=X.uniforms,re=X.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let Y=0,j=D.length;Y<j;Y++){let ae=Array.isArray(D[Y])?D[Y]:[D[Y]];for(let z=0,L=ae.length;z<L;z++){let K=ae[z];if(v(K,Y,z,re)===!0){let W=K.__offset,ge=Array.isArray(K.value)?K.value:[K.value],_e=0;for(let Oe=0;Oe<ge.length;Oe++){let xe=ge[Oe],ye=R(xe);typeof xe=="number"||typeof xe=="boolean"?(K.__data[0]=xe,i.bufferSubData(i.UNIFORM_BUFFER,W+_e,K.__data)):xe.isMatrix3?(K.__data[0]=xe.elements[0],K.__data[1]=xe.elements[1],K.__data[2]=xe.elements[2],K.__data[3]=0,K.__data[4]=xe.elements[3],K.__data[5]=xe.elements[4],K.__data[6]=xe.elements[5],K.__data[7]=0,K.__data[8]=xe.elements[6],K.__data[9]=xe.elements[7],K.__data[10]=xe.elements[8],K.__data[11]=0):(xe.toArray(K.__data,_e),_e+=ye.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,K.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function v(X,O,D,re){let Y=X.value,j=O+"_"+D;if(re[j]===void 0)return typeof Y=="number"||typeof Y=="boolean"?re[j]=Y:re[j]=Y.clone(),!0;{let ae=re[j];if(typeof Y=="number"||typeof Y=="boolean"){if(ae!==Y)return re[j]=Y,!0}else if(ae.equals(Y)===!1)return ae.copy(Y),!0}return!1}function x(X){let O=X.uniforms,D=0,re=16;for(let j=0,ae=O.length;j<ae;j++){let z=Array.isArray(O[j])?O[j]:[O[j]];for(let L=0,K=z.length;L<K;L++){let W=z[L],ge=Array.isArray(W.value)?W.value:[W.value];for(let _e=0,Oe=ge.length;_e<Oe;_e++){let xe=ge[_e],ye=R(xe),Me=D%re,Ge=Me%ye.boundary,yt=Me+Ge;D+=Ge,yt!==0&&re-yt<ye.storage&&(D+=re-yt),W.__data=new Float32Array(ye.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=D,D+=ye.storage}}}let Y=D%re;return Y>0&&(D+=re-Y),X.__size=D,X.__cache={},this}function R(X){let O={boundary:0,storage:0};return typeof X=="number"||typeof X=="boolean"?(O.boundary=4,O.storage=4):X.isVector2?(O.boundary=8,O.storage=8):X.isVector3||X.isColor?(O.boundary=16,O.storage=12):X.isVector4?(O.boundary=16,O.storage=16):X.isMatrix3?(O.boundary=48,O.storage=48):X.isMatrix4?(O.boundary=64,O.storage=64):X.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",X),O}function E(X){let O=X.target;O.removeEventListener("dispose",E);let D=a.indexOf(O.__bindingPointIndex);a.splice(D,1),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function y(){for(let X in s)i.deleteBuffer(s[X]);a=[],s={},r={}}return{bind:u,update:c,dispose:y}}var mf=class{constructor(e={}){let{canvas:t=Dg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let x=new Uint32Array(4),R=new Int32Array(4),E=null,y=null,X=[],O=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ui,this.toneMapping=Wr,this.toneMappingExposure=1;let D=this,re=!1,Y=0,j=0,ae=null,z=-1,L=null,K=new Kn,W=new Kn,ge=null,_e=new pn(0),Oe=0,xe=t.width,ye=t.height,Me=1,Ge=null,yt=null,gt=new Kn(0,0,xe,ye),mn=new Kn(0,0,xe,ye),On=!1,Fe=new ec,et=!1,Bt=!1,st=new ci,Et=new ci,qt=new ne,Dt=new Kn,Dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Ke(){return ae===null?Me:1}let B=n;function kt(P,ie){return t.getContext(P,ie)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",mt,!1),B===null){let ie="webgl2";if(B=kt(ie,P),B===null)throw kt(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let qe,Mt,We,tn,St,F,A,le,Ee,He,Le,Ot,dt,ct,In,Xe,pt,zt,ft,wt,En,xn,$n,ee;function rt(){qe=new VM(B),qe.init(),xn=new _b(B,qe),Mt=new NM(B,qe,e,xn),We=new vb(B,qe),Mt.reverseDepthBuffer&&_&&We.buffers.depth.setReversed(!0),tn=new qM(B),St=new sb,F=new xb(B,qe,We,St,Mt,xn,tn),A=new OM(D),le=new HM(D),Ee=new Qx(B),$n=new UM(B,Ee),He=new GM(B,Ee,tn,$n),Le=new ZM(B,He,Ee,tn),ft=new XM(B,Mt,F),Xe=new BM(St),Ot=new ib(D,A,le,qe,Mt,$n,Xe),dt=new wb(D,St),ct=new ab,In=new fb(qe),zt=new DM(D,A,le,We,Le,v,u),pt=new mb(D,Le,Mt),ee=new Eb(B,tn,Mt,We),wt=new FM(B,qe,tn),En=new WM(B,qe,tn),tn.programs=Ot.programs,D.capabilities=Mt,D.extensions=qe,D.properties=St,D.renderLists=ct,D.shadowMap=pt,D.state=We,D.info=tn}rt();let we=new em(D,B);this.xr=we,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let P=qe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=qe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(P){P!==void 0&&(Me=P,this.setSize(xe,ye,!1))},this.getSize=function(P){return P.set(xe,ye)},this.setSize=function(P,ie,de=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}xe=P,ye=ie,t.width=Math.floor(P*Me),t.height=Math.floor(ie*Me),de===!0&&(t.style.width=P+"px",t.style.height=ie+"px"),this.setViewport(0,0,P,ie)},this.getDrawingBufferSize=function(P){return P.set(xe*Me,ye*Me).floor()},this.setDrawingBufferSize=function(P,ie,de){xe=P,ye=ie,Me=de,t.width=Math.floor(P*de),t.height=Math.floor(ie*de),this.setViewport(0,0,P,ie)},this.getCurrentViewport=function(P){return P.copy(K)},this.getViewport=function(P){return P.copy(gt)},this.setViewport=function(P,ie,de,ce){P.isVector4?gt.set(P.x,P.y,P.z,P.w):gt.set(P,ie,de,ce),We.viewport(K.copy(gt).multiplyScalar(Me).round())},this.getScissor=function(P){return P.copy(mn)},this.setScissor=function(P,ie,de,ce){P.isVector4?mn.set(P.x,P.y,P.z,P.w):mn.set(P,ie,de,ce),We.scissor(W.copy(mn).multiplyScalar(Me).round())},this.getScissorTest=function(){return On},this.setScissorTest=function(P){We.setScissorTest(On=P)},this.setOpaqueSort=function(P){Ge=P},this.setTransparentSort=function(P){yt=P},this.getClearColor=function(P){return P.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(P=!0,ie=!0,de=!0){let ce=0;if(P){let se=!1;if(ae!==null){let Ye=ae.texture.format;se=Ye===Nh||Ye===Fh||Ye===Uh}if(se){let Ye=ae.texture.type,bt=Ye===_r||Ye===Aa||Ye===nl||Ye===no||Ye===Lh||Ye===Dh,Ct=zt.getClearColor(),Rt=zt.getClearAlpha(),on=Ct.r,Yt=Ct.g,Ft=Ct.b;bt?(x[0]=on,x[1]=Yt,x[2]=Ft,x[3]=Rt,B.clearBufferuiv(B.COLOR,0,x)):(R[0]=on,R[1]=Yt,R[2]=Ft,R[3]=Rt,B.clearBufferiv(B.COLOR,0,R))}else ce|=B.COLOR_BUFFER_BIT}ie&&(ce|=B.DEPTH_BUFFER_BIT),de&&(ce|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",mt,!1),zt.dispose(),ct.dispose(),In.dispose(),St.dispose(),A.dispose(),le.dispose(),Le.dispose(),$n.dispose(),ee.dispose(),Ot.dispose(),we.dispose(),we.removeEventListener("sessionstart",co),we.removeEventListener("sessionend",ul),Mr.stop()};function ze(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),re=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),re=!1;let P=tn.autoReset,ie=pt.enabled,de=pt.autoUpdate,ce=pt.needsUpdate,se=pt.type;rt(),tn.autoReset=P,pt.enabled=ie,pt.autoUpdate=de,pt.needsUpdate=ce,pt.type=se}function mt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function fn(P){let ie=P.target;ie.removeEventListener("dispose",fn),Jn(ie)}function Jn(P){vi(P),St.remove(P)}function vi(P){let ie=St.get(P).programs;ie!==void 0&&(ie.forEach(function(de){Ot.releaseProgram(de)}),P.isShaderMaterial&&Ot.releaseShaderCache(P))}this.renderBufferDirect=function(P,ie,de,ce,se,Ye){ie===null&&(ie=Dn);let bt=se.isMesh&&se.matrixWorld.determinant()<0,Ct=Tt(P,ie,de,ce,se);We.setMaterial(ce,bt);let Rt=de.index,on=1;if(ce.wireframe===!0){if(Rt=He.getWireframeAttribute(de),Rt===void 0)return;on=2}let Yt=de.drawRange,Ft=de.attributes.position,_n=Yt.start*on,Cn=(Yt.start+Yt.count)*on;Ye!==null&&(_n=Math.max(_n,Ye.start*on),Cn=Math.min(Cn,(Ye.start+Ye.count)*on)),Rt!==null?(_n=Math.max(_n,0),Cn=Math.min(Cn,Rt.count)):Ft!=null&&(_n=Math.max(_n,0),Cn=Math.min(Cn,Ft.count));let di=Cn-_n;if(di<0||di===1/0)return;$n.setup(se,ce,Ct,de,Rt);let ii,Bn=wt;if(Rt!==null&&(ii=Ee.get(Rt),Bn=En,Bn.setIndex(ii)),se.isMesh)ce.wireframe===!0?(We.setLineWidth(ce.wireframeLinewidth*Ke()),Bn.setMode(B.LINES)):Bn.setMode(B.TRIANGLES);else if(se.isLine){let Xt=ce.linewidth;Xt===void 0&&(Xt=1),We.setLineWidth(Xt*Ke()),se.isLineSegments?Bn.setMode(B.LINES):se.isLineLoop?Bn.setMode(B.LINE_LOOP):Bn.setMode(B.LINE_STRIP)}else se.isPoints?Bn.setMode(B.POINTS):se.isSprite&&Bn.setMode(B.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)Bn.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))Bn.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Xt=se._multiDrawStarts,pi=se._multiDrawCounts,yn=se._multiDrawCount,Ai=Rt?Ee.get(Rt).bytesPerElement:1,Zr=St.get(ce).currentProgram.getUniforms();for(let Qi=0;Qi<yn;Qi++)Zr.setValue(B,"_gl_DrawID",Qi),Bn.render(Xt[Qi]/Ai,pi[Qi])}else if(se.isInstancedMesh)Bn.renderInstances(_n,di,se.count);else if(de.isInstancedBufferGeometry){let Xt=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,pi=Math.min(de.instanceCount,Xt);Bn.renderInstances(_n,di,pi)}else Bn.render(_n,di)};function zn(P,ie,de){P.transparent===!0&&P.side===Fi&&P.forceSinglePass===!1?(P.side=Ki,P.needsUpdate=!0,Zs(P,ie,de),P.side=nr,P.needsUpdate=!0,Zs(P,ie,de),P.side=Fi):Zs(P,ie,de)}this.compile=function(P,ie,de=null){de===null&&(de=P),y=In.get(de),y.init(ie),O.push(y),de.traverseVisible(function(se){se.isLight&&se.layers.test(ie.layers)&&(y.pushLight(se),se.castShadow&&y.pushShadow(se))}),P!==de&&P.traverseVisible(function(se){se.isLight&&se.layers.test(ie.layers)&&(y.pushLight(se),se.castShadow&&y.pushShadow(se))}),y.setupLights();let ce=new Set;return P.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ye=se.material;if(Ye)if(Array.isArray(Ye))for(let bt=0;bt<Ye.length;bt++){let Ct=Ye[bt];zn(Ct,de,se),ce.add(Ct)}else zn(Ye,de,se),ce.add(Ye)}),O.pop(),y=null,ce},this.compileAsync=function(P,ie,de=null){let ce=this.compile(P,ie,de);return new Promise(se=>{function Ye(){if(ce.forEach(function(bt){St.get(bt).currentProgram.isReady()&&ce.delete(bt)}),ce.size===0){se(P);return}setTimeout(Ye,10)}qe.get("KHR_parallel_shader_compile")!==null?Ye():setTimeout(Ye,10)})};let ps=null;function As(P){ps&&ps(P)}function co(){Mr.stop()}function ul(){Mr.start()}let Mr=new hv;Mr.setAnimationLoop(As),typeof self<"u"&&Mr.setContext(self),this.setAnimationLoop=function(P){ps=P,we.setAnimationLoop(P),P===null?Mr.stop():Mr.start()},we.addEventListener("sessionstart",co),we.addEventListener("sessionend",ul),this.render=function(P,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(re===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(ie),ie=we.getCamera()),P.isScene===!0&&P.onBeforeRender(D,P,ie,ae),y=In.get(P,O.length),y.init(ie),O.push(y),Et.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),Fe.setFromProjectionMatrix(Et),Bt=this.localClippingEnabled,et=Xe.init(this.clippingPlanes,Bt),E=ct.get(P,X.length),E.init(),X.push(E),we.enabled===!0&&we.isPresenting===!0){let Ye=D.xr.getDepthSensingMesh();Ye!==null&&yi(Ye,ie,-1/0,D.sortObjects)}yi(P,ie,0,D.sortObjects),E.finish(),D.sortObjects===!0&&E.sort(Ge,yt),Ie=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Ie&&zt.addToRenderList(E,P),this.info.render.frame++,et===!0&&Xe.beginShadows();let de=y.state.shadowsArray;pt.render(de,P,ie),et===!0&&Xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=E.opaque,se=E.transmissive;if(y.setupLights(),ie.isArrayCamera){let Ye=ie.cameras;if(se.length>0)for(let bt=0,Ct=Ye.length;bt<Ct;bt++){let Rt=Ye[bt];Tc(ce,se,P,Rt)}Ie&&zt.render(P);for(let bt=0,Ct=Ye.length;bt<Ct;bt++){let Rt=Ye[bt];hl(E,P,Rt,Rt.viewport)}}else se.length>0&&Tc(ce,se,P,ie),Ie&&zt.render(P),hl(E,P,ie);ae!==null&&(F.updateMultisampleRenderTarget(ae),F.updateRenderTargetMipmap(ae)),P.isScene===!0&&P.onAfterRender(D,P,ie),$n.resetDefaultState(),z=-1,L=null,O.pop(),O.length>0?(y=O[O.length-1],et===!0&&Xe.setGlobalState(D.clippingPlanes,y.state.camera)):y=null,X.pop(),X.length>0?E=X[X.length-1]:E=null};function yi(P,ie,de,ce){if(P.visible===!1)return;if(P.layers.test(ie.layers)){if(P.isGroup)de=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(ie);else if(P.isLight)y.pushLight(P),P.castShadow&&y.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Fe.intersectsSprite(P)){ce&&Dt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Et);let bt=Le.update(P),Ct=P.material;Ct.visible&&E.push(P,bt,Ct,de,Dt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Fe.intersectsObject(P))){let bt=Le.update(P),Ct=P.material;if(ce&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Dt.copy(P.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Dt.copy(bt.boundingSphere.center)),Dt.applyMatrix4(P.matrixWorld).applyMatrix4(Et)),Array.isArray(Ct)){let Rt=bt.groups;for(let on=0,Yt=Rt.length;on<Yt;on++){let Ft=Rt[on],_n=Ct[Ft.materialIndex];_n&&_n.visible&&E.push(P,bt,_n,de,Dt.z,Ft)}}else Ct.visible&&E.push(P,bt,Ct,de,Dt.z,null)}}let Ye=P.children;for(let bt=0,Ct=Ye.length;bt<Ct;bt++)yi(Ye[bt],ie,de,ce)}function hl(P,ie,de,ce){let se=P.opaque,Ye=P.transmissive,bt=P.transparent;y.setupLightsView(de),et===!0&&Xe.setGlobalState(D.clippingPlanes,de),ce&&We.viewport(K.copy(ce)),se.length>0&&uo(se,ie,de),Ye.length>0&&uo(Ye,ie,de),bt.length>0&&uo(bt,ie,de),We.buffers.depth.setTest(!0),We.buffers.depth.setMask(!0),We.buffers.color.setMask(!0),We.setPolygonOffset(!1)}function Tc(P,ie,de,ce){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ce.id]===void 0&&(y.state.transmissionRenderTarget[ce.id]=new Ei(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?as:_r,minFilter:Ta,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nn.workingColorSpace}));let Ye=y.state.transmissionRenderTarget[ce.id],bt=ce.viewport||K;Ye.setSize(bt.z,bt.w);let Ct=D.getRenderTarget();D.setRenderTarget(Ye),D.getClearColor(_e),Oe=D.getClearAlpha(),Oe<1&&D.setClearColor(16777215,.5),D.clear(),Ie&&zt.render(de);let Rt=D.toneMapping;D.toneMapping=Wr;let on=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),y.setupLightsView(ce),et===!0&&Xe.setGlobalState(D.clippingPlanes,ce),uo(P,de,ce),F.updateMultisampleRenderTarget(Ye),F.updateRenderTargetMipmap(Ye),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ft=0,_n=ie.length;Ft<_n;Ft++){let Cn=ie[Ft],di=Cn.object,ii=Cn.geometry,Bn=Cn.material,Xt=Cn.group;if(Bn.side===Fi&&di.layers.test(ce.layers)){let pi=Bn.side;Bn.side=Ki,Bn.needsUpdate=!0,Xs(di,de,ce,ii,Bn,Xt),Bn.side=pi,Bn.needsUpdate=!0,Yt=!0}}Yt===!0&&(F.updateMultisampleRenderTarget(Ye),F.updateRenderTargetMipmap(Ye))}D.setRenderTarget(Ct),D.setClearColor(_e,Oe),on!==void 0&&(ce.viewport=on),D.toneMapping=Rt}function uo(P,ie,de){let ce=ie.isScene===!0?ie.overrideMaterial:null;for(let se=0,Ye=P.length;se<Ye;se++){let bt=P[se],Ct=bt.object,Rt=bt.geometry,on=ce===null?bt.material:ce,Yt=bt.group;Ct.layers.test(de.layers)&&Xs(Ct,ie,de,Rt,on,Yt)}}function Xs(P,ie,de,ce,se,Ye){P.onBeforeRender(D,ie,de,ce,se,Ye),P.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),se.onBeforeRender(D,ie,de,ce,P,Ye),se.transparent===!0&&se.side===Fi&&se.forceSinglePass===!1?(se.side=Ki,se.needsUpdate=!0,D.renderBufferDirect(de,ie,ce,se,P,Ye),se.side=nr,se.needsUpdate=!0,D.renderBufferDirect(de,ie,ce,se,P,Ye),se.side=Fi):D.renderBufferDirect(de,ie,ce,se,P,Ye),P.onAfterRender(D,ie,de,ce,se,Ye)}function Zs(P,ie,de){ie.isScene!==!0&&(ie=Dn);let ce=St.get(P),se=y.state.lights,Ye=y.state.shadowsArray,bt=se.state.version,Ct=Ot.getParameters(P,se.state,Ye,ie,de),Rt=Ot.getProgramCacheKey(Ct),on=ce.programs;ce.environment=P.isMeshStandardMaterial?ie.environment:null,ce.fog=ie.fog,ce.envMap=(P.isMeshStandardMaterial?le:A).get(P.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&P.envMap===null?ie.environmentRotation:P.envMapRotation,on===void 0&&(P.addEventListener("dispose",fn),on=new Map,ce.programs=on);let Yt=on.get(Rt);if(Yt!==void 0){if(ce.currentProgram===Yt&&ce.lightsStateVersion===bt)return an(P,Ct),Yt}else Ct.uniforms=Ot.getUniforms(P),P.onBeforeCompile(Ct,D),Yt=Ot.acquireProgram(Ct,Rt),on.set(Rt,Yt),ce.uniforms=Ct.uniforms;let Ft=ce.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ft.clippingPlanes=Xe.uniform),an(P,Ct),ce.needsLights=xi(P),ce.lightsStateVersion=bt,ce.needsLights&&(Ft.ambientLightColor.value=se.state.ambient,Ft.lightProbe.value=se.state.probe,Ft.directionalLights.value=se.state.directional,Ft.directionalLightShadows.value=se.state.directionalShadow,Ft.spotLights.value=se.state.spot,Ft.spotLightShadows.value=se.state.spotShadow,Ft.rectAreaLights.value=se.state.rectArea,Ft.ltc_1.value=se.state.rectAreaLTC1,Ft.ltc_2.value=se.state.rectAreaLTC2,Ft.pointLights.value=se.state.point,Ft.pointLightShadows.value=se.state.pointShadow,Ft.hemisphereLights.value=se.state.hemi,Ft.directionalShadowMap.value=se.state.directionalShadowMap,Ft.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ft.spotShadowMap.value=se.state.spotShadowMap,Ft.spotLightMatrix.value=se.state.spotLightMatrix,Ft.spotLightMap.value=se.state.spotLightMap,Ft.pointShadowMap.value=se.state.pointShadowMap,Ft.pointShadowMatrix.value=se.state.pointShadowMatrix),ce.currentProgram=Yt,ce.uniformsList=null,Yt}function Qn(P){if(P.uniformsList===null){let ie=P.currentProgram.getUniforms();P.uniformsList=al.seqWithValue(ie.seq,P.uniforms)}return P.uniformsList}function an(P,ie){let de=St.get(P);de.outputColorSpace=ie.outputColorSpace,de.batching=ie.batching,de.batchingColor=ie.batchingColor,de.instancing=ie.instancing,de.instancingColor=ie.instancingColor,de.instancingMorph=ie.instancingMorph,de.skinning=ie.skinning,de.morphTargets=ie.morphTargets,de.morphNormals=ie.morphNormals,de.morphColors=ie.morphColors,de.morphTargetsCount=ie.morphTargetsCount,de.numClippingPlanes=ie.numClippingPlanes,de.numIntersection=ie.numClipIntersection,de.vertexAlphas=ie.vertexAlphas,de.vertexTangents=ie.vertexTangents,de.toneMapping=ie.toneMapping}function Tt(P,ie,de,ce,se){ie.isScene!==!0&&(ie=Dn),F.resetTextureUnits();let Ye=ie.fog,bt=ce.isMeshStandardMaterial?ie.environment:null,Ct=ae===null?D.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Ya,Rt=(ce.isMeshStandardMaterial?le:A).get(ce.envMap||bt),on=ce.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,Yt=!!de.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Ft=!!de.morphAttributes.position,_n=!!de.morphAttributes.normal,Cn=!!de.morphAttributes.color,di=Wr;ce.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(di=D.toneMapping);let ii=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Bn=ii!==void 0?ii.length:0,Xt=St.get(ce),pi=y.state.lights;if(et===!0&&(Bt===!0||P!==L)){let Oi=P===L&&ce.id===z;Xe.setState(ce,P,Oi)}let yn=!1;ce.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==pi.state.version||Xt.outputColorSpace!==Ct||se.isBatchedMesh&&Xt.batching===!1||!se.isBatchedMesh&&Xt.batching===!0||se.isBatchedMesh&&Xt.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&Xt.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&Xt.instancing===!1||!se.isInstancedMesh&&Xt.instancing===!0||se.isSkinnedMesh&&Xt.skinning===!1||!se.isSkinnedMesh&&Xt.skinning===!0||se.isInstancedMesh&&Xt.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Xt.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Xt.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Xt.instancingMorph===!1&&se.morphTexture!==null||Xt.envMap!==Rt||ce.fog===!0&&Xt.fog!==Ye||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==Xe.numPlanes||Xt.numIntersection!==Xe.numIntersection)||Xt.vertexAlphas!==on||Xt.vertexTangents!==Yt||Xt.morphTargets!==Ft||Xt.morphNormals!==_n||Xt.morphColors!==Cn||Xt.toneMapping!==di||Xt.morphTargetsCount!==Bn)&&(yn=!0):(yn=!0,Xt.__version=ce.version);let Ai=Xt.currentProgram;yn===!0&&(Ai=Zs(ce,ie,se));let Zr=!1,Qi=!1,sr=!1,Mn=Ai.getUniforms(),tt=Xt.uniforms;if(We.useProgram(Ai.program)&&(Zr=!0,Qi=!0,sr=!0),ce.id!==z&&(z=ce.id,Qi=!0),Zr||L!==P){We.buffers.depth.getReversed()?(st.copy(P.projectionMatrix),Fg(st),Ng(st),Mn.setValue(B,"projectionMatrix",st)):Mn.setValue(B,"projectionMatrix",P.projectionMatrix),Mn.setValue(B,"viewMatrix",P.matrixWorldInverse);let zi=Mn.map.cameraPosition;zi!==void 0&&zi.setValue(B,qt.setFromMatrixPosition(P.matrixWorld)),Mt.logarithmicDepthBuffer&&Mn.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Mn.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),L!==P&&(L=P,Qi=!0,sr=!0)}if(se.isSkinnedMesh){Mn.setOptional(B,se,"bindMatrix"),Mn.setOptional(B,se,"bindMatrixInverse");let Oi=se.skeleton;Oi&&(Oi.boneTexture===null&&Oi.computeBoneTexture(),Mn.setValue(B,"boneTexture",Oi.boneTexture,F))}se.isBatchedMesh&&(Mn.setOptional(B,se,"batchingTexture"),Mn.setValue(B,"batchingTexture",se._matricesTexture,F),Mn.setOptional(B,se,"batchingIdTexture"),Mn.setValue(B,"batchingIdTexture",se._indirectTexture,F),Mn.setOptional(B,se,"batchingColorTexture"),se._colorsTexture!==null&&Mn.setValue(B,"batchingColorTexture",se._colorsTexture,F));let si=de.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&ft.update(se,de,Ai),(Qi||Xt.receiveShadow!==se.receiveShadow)&&(Xt.receiveShadow=se.receiveShadow,Mn.setValue(B,"receiveShadow",se.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(tt.envMap.value=Rt,tt.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&ie.environment!==null&&(tt.envMapIntensity.value=ie.environmentIntensity),Qi&&(Mn.setValue(B,"toneMappingExposure",D.toneMappingExposure),Xt.needsLights&&Ys(tt,sr),Ye&&ce.fog===!0&&dt.refreshFogUniforms(tt,Ye),dt.refreshMaterialUniforms(tt,ce,Me,ye,y.state.transmissionRenderTarget[P.id]),al.upload(B,Qn(Xt),tt,F)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(al.upload(B,Qn(Xt),tt,F),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Mn.setValue(B,"center",se.center),Mn.setValue(B,"modelViewMatrix",se.modelViewMatrix),Mn.setValue(B,"normalMatrix",se.normalMatrix),Mn.setValue(B,"modelMatrix",se.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let Oi=ce.uniformsGroups;for(let zi=0,Yr=Oi.length;zi<Yr;zi++){let rr=Oi[zi];ee.update(rr,Ai),ee.bind(rr,Ai)}}return Ai}function Ys(P,ie){P.ambientLightColor.needsUpdate=ie,P.lightProbe.needsUpdate=ie,P.directionalLights.needsUpdate=ie,P.directionalLightShadows.needsUpdate=ie,P.pointLights.needsUpdate=ie,P.pointLightShadows.needsUpdate=ie,P.spotLights.needsUpdate=ie,P.spotLightShadows.needsUpdate=ie,P.rectAreaLights.needsUpdate=ie,P.hemisphereLights.needsUpdate=ie}function xi(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(P,ie,de){St.get(P.texture).__webglTexture=ie,St.get(P.depthTexture).__webglTexture=de;let ce=St.get(P);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=de===void 0,ce.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,ie){let de=St.get(P);de.__webglFramebuffer=ie,de.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(P,ie=0,de=0){ae=P,Y=ie,j=de;let ce=!0,se=null,Ye=!1,bt=!1;if(P){let Rt=St.get(P);if(Rt.__useDefaultFramebuffer!==void 0)We.bindFramebuffer(B.FRAMEBUFFER,null),ce=!1;else if(Rt.__webglFramebuffer===void 0)F.setupRenderTarget(P);else if(Rt.__hasExternalTextures)F.rebindTextures(P,St.get(P.texture).__webglTexture,St.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ft=P.depthTexture;if(Rt.__boundDepthTexture!==Ft){if(Ft!==null&&St.has(Ft)&&(P.width!==Ft.image.width||P.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(P)}}let on=P.texture;(on.isData3DTexture||on.isDataArrayTexture||on.isCompressedArrayTexture)&&(bt=!0);let Yt=St.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Yt[ie])?se=Yt[ie][de]:se=Yt[ie],Ye=!0):P.samples>0&&F.useMultisampledRTT(P)===!1?se=St.get(P).__webglMultisampledFramebuffer:Array.isArray(Yt)?se=Yt[de]:se=Yt,K.copy(P.viewport),W.copy(P.scissor),ge=P.scissorTest}else K.copy(gt).multiplyScalar(Me).floor(),W.copy(mn).multiplyScalar(Me).floor(),ge=On;if(We.bindFramebuffer(B.FRAMEBUFFER,se)&&ce&&We.drawBuffers(P,se),We.viewport(K),We.scissor(W),We.setScissorTest(ge),Ye){let Rt=St.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Rt.__webglTexture,de)}else if(bt){let Rt=St.get(P.texture),on=ie||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.__webglTexture,de||0,on)}z=-1},this.readRenderTargetPixels=function(P,ie,de,ce,se,Ye,bt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=St.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Ct=Ct[bt]),Ct){We.bindFramebuffer(B.FRAMEBUFFER,Ct);try{let Rt=P.texture,on=Rt.format,Yt=Rt.type;if(!Mt.textureFormatReadable(on)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=P.width-ce&&de>=0&&de<=P.height-se&&B.readPixels(ie,de,ce,se,xn.convert(on),xn.convert(Yt),Ye)}finally{let Rt=ae!==null?St.get(ae).__webglFramebuffer:null;We.bindFramebuffer(B.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(P,ie,de,ce,se,Ye,bt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=St.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Ct=Ct[bt]),Ct){let Rt=P.texture,on=Rt.format,Yt=Rt.type;if(!Mt.textureFormatReadable(on))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ie>=0&&ie<=P.width-ce&&de>=0&&de<=P.height-se){We.bindFramebuffer(B.FRAMEBUFFER,Ct);let Ft=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ft),B.bufferData(B.PIXEL_PACK_BUFFER,Ye.byteLength,B.STREAM_READ),B.readPixels(ie,de,ce,se,xn.convert(on),xn.convert(Yt),0);let _n=ae!==null?St.get(ae).__webglFramebuffer:null;We.bindFramebuffer(B.FRAMEBUFFER,_n);let Cn=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ug(B,Cn,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ft),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ye),B.deleteBuffer(Ft),B.deleteSync(Cn),Ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,ie=null,de=0){P.isTexture!==!0&&(io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ie=arguments[0]||null,P=arguments[1]);let ce=Math.pow(2,-de),se=Math.floor(P.image.width*ce),Ye=Math.floor(P.image.height*ce),bt=ie!==null?ie.x:0,Ct=ie!==null?ie.y:0;F.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,de,0,0,bt,Ct,se,Ye),We.unbindTexture()};let $i=B.createFramebuffer(),Ca=B.createFramebuffer();this.copyTextureToTexture=function(P,ie,de=null,ce=null,se=0,Ye=null){P.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,P=arguments[1],ie=arguments[2],Ye=arguments[3]||0,de=null),Ye===null&&(se!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ye=se,se=0):Ye=0);let bt,Ct,Rt,on,Yt,Ft,_n,Cn,di,ii=P.isCompressedTexture?P.mipmaps[Ye]:P.image;if(de!==null)bt=de.max.x-de.min.x,Ct=de.max.y-de.min.y,Rt=de.isBox3?de.max.z-de.min.z:1,on=de.min.x,Yt=de.min.y,Ft=de.isBox3?de.min.z:0;else{let si=Math.pow(2,-se);bt=Math.floor(ii.width*si),Ct=Math.floor(ii.height*si),P.isDataArrayTexture?Rt=ii.depth:P.isData3DTexture?Rt=Math.floor(ii.depth*si):Rt=1,on=0,Yt=0,Ft=0}ce!==null?(_n=ce.x,Cn=ce.y,di=ce.z):(_n=0,Cn=0,di=0);let Bn=xn.convert(ie.format),Xt=xn.convert(ie.type),pi;ie.isData3DTexture?(F.setTexture3D(ie,0),pi=B.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(F.setTexture2DArray(ie,0),pi=B.TEXTURE_2D_ARRAY):(F.setTexture2D(ie,0),pi=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,ie.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,ie.unpackAlignment);let yn=B.getParameter(B.UNPACK_ROW_LENGTH),Ai=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Zr=B.getParameter(B.UNPACK_SKIP_PIXELS),Qi=B.getParameter(B.UNPACK_SKIP_ROWS),sr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ii.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ii.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,on),B.pixelStorei(B.UNPACK_SKIP_ROWS,Yt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ft);let Mn=P.isDataArrayTexture||P.isData3DTexture,tt=ie.isDataArrayTexture||ie.isData3DTexture;if(P.isDepthTexture){let si=St.get(P),Oi=St.get(ie),zi=St.get(si.__renderTarget),Yr=St.get(Oi.__renderTarget);We.bindFramebuffer(B.READ_FRAMEBUFFER,zi.__webglFramebuffer),We.bindFramebuffer(B.DRAW_FRAMEBUFFER,Yr.__webglFramebuffer);for(let rr=0;rr<Rt;rr++)Mn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.get(P).__webglTexture,se,Ft+rr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.get(ie).__webglTexture,Ye,di+rr)),B.blitFramebuffer(on,Yt,bt,Ct,_n,Cn,bt,Ct,B.DEPTH_BUFFER_BIT,B.NEAREST);We.bindFramebuffer(B.READ_FRAMEBUFFER,null),We.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(se!==0||P.isRenderTargetTexture||St.has(P)){let si=St.get(P),Oi=St.get(ie);We.bindFramebuffer(B.READ_FRAMEBUFFER,$i),We.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ca);for(let zi=0;zi<Rt;zi++)Mn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,si.__webglTexture,se,Ft+zi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,si.__webglTexture,se),tt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oi.__webglTexture,Ye,di+zi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Oi.__webglTexture,Ye),se!==0?B.blitFramebuffer(on,Yt,bt,Ct,_n,Cn,bt,Ct,B.COLOR_BUFFER_BIT,B.NEAREST):tt?B.copyTexSubImage3D(pi,Ye,_n,Cn,di+zi,on,Yt,bt,Ct):B.copyTexSubImage2D(pi,Ye,_n,Cn,on,Yt,bt,Ct);We.bindFramebuffer(B.READ_FRAMEBUFFER,null),We.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else tt?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(pi,Ye,_n,Cn,di,bt,Ct,Rt,Bn,Xt,ii.data):ie.isCompressedArrayTexture?B.compressedTexSubImage3D(pi,Ye,_n,Cn,di,bt,Ct,Rt,Bn,ii.data):B.texSubImage3D(pi,Ye,_n,Cn,di,bt,Ct,Rt,Bn,Xt,ii):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ye,_n,Cn,bt,Ct,Bn,Xt,ii.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ye,_n,Cn,ii.width,ii.height,Bn,ii.data):B.texSubImage2D(B.TEXTURE_2D,Ye,_n,Cn,bt,Ct,Bn,Xt,ii);B.pixelStorei(B.UNPACK_ROW_LENGTH,yn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ai),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Zr),B.pixelStorei(B.UNPACK_SKIP_ROWS,Qi),B.pixelStorei(B.UNPACK_SKIP_IMAGES,sr),Ye===0&&ie.generateMipmaps&&B.generateMipmap(pi),We.unbindTexture()},this.copyTextureToTexture3D=function(P,ie,de=null,ce=null,se=0){return P.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),de=arguments[0]||null,ce=arguments[1]||null,P=arguments[2],ie=arguments[3],se=arguments[4]||0),io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,ie,de,ce,se)},this.initRenderTarget=function(P){St.get(P).__webglFramebuffer===void 0&&F.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?F.setTextureCube(P,0):P.isData3DTexture?F.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?F.setTexture2DArray(P,0):F.setTexture2D(P,0),We.unbindTexture()},this.resetState=function(){Y=0,j=0,ae=null,We.reset(),$n.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Nn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nn._getUnpackColorSpace()}};var vf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var zs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ab=new el(-1,1,1,-1,0,1),nm=class extends ti{constructor(){super(),this.setAttribute("position",new li([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new li([0,2,0,0,2,0],2))}},Rb=new nm,Ra=class{constructor(e){this._mesh=new Wn(Rb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ab)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ll=class extends zs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Sn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xr.clone(e.uniforms),this.material=new Sn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ra(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ec=class extends zs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},xf=class extends zs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var _f=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new $e);this._width=n.width,this._height=n.height,t=new Ei(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:as}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ll(vf),this.copyPass.material.blending=ir,this.clock=new ja}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ec!==void 0&&(a instanceof Ec?n=!0:a instanceof xf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new $e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yf=class extends zs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pn}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var gv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var cl=class i extends zs{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new $e(e.x,e.y):new $e(256,256),this.clearColor=new pn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ei(r,a,{type:as}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){let _=new Ei(r,a,{type:as});_.texture.name="UnrealBloomPass.h"+g,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);let v=new Ei(r,a,{type:as});v.texture.name="UnrealBloomPass.v"+g,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),r=Math.round(r/2),a=Math.round(a/2)}let o=gv;this.highPassUniforms=Xr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Sn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let u=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(u[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new $e(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new ne(1,1,1),new ne(1,1,1),new ne(1,1,1),new ne(1,1,1),new ne(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let m=vf;this.copyUniforms=Xr.clone(m.uniforms),this.blendMaterial=new Sn({uniforms:this.copyUniforms,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,blending:Ea,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pn,this.oldClearAlpha=1,this.basic=new $a,this.fsQuad=new Ra(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new $e(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Sn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new $e(.5,.5)},direction:{value:new $e(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Sn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};cl.BlurDirectionX=new $e(1,0);cl.BlurDirectionY=new $e(0,1);var vv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Mf=class extends zs{constructor(){super();let e=vv;this.uniforms=Xr.clone(e.uniforms),this.material=new fc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ra(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Nn.getTransfer(this._outputColorSpace)===Zn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Eh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Th?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ah?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(r);function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let u=null;try{u=document.createElement("canvas").getContext("webgl2")}catch{}if(!u){o("kein-webgl2");return}i.classList.add("lw-3d");let c=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),m=ne,g=(l,M,w)=>new m(l,M,w),_=Math.PI*2,v=(l,M,w)=>Math.min(w,Math.max(M,l)),x=(l,M,w)=>{let d=v((w-l)/(M-l),0,1);return d*d*(3-2*d)},R=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),E=()=>{let l=0;for(let M=0;M<4;M++)l+=R();return(l-2)*.87},y=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new pn().setRGB(l[0],l[1],l[2],Ui));function X(l,M){l=v(l,0,1)*6;let w=Math.min(5,Math.floor(l));return(M||new pn).copy(y[w]).lerp(y[w+1],l-w)}let O=new pn(1,.97,.92),D=l=>1.47+.15*l,re=1.05,Y={x:0,z:.34};function j(l){let M=[];for(let w=0;w<3;w++){let d=l+w*_/3;M.push([Y.x+re*Math.cos(d),Y.z+re*Math.sin(d)])}return M}function ae(l,M,w,d,I,Z){let V=-(l*w+M*d),q=I/Z,oe=1-q*q*(1-V*V);if(oe<0)return null;let me=q*V-Math.sqrt(oe);return[q*l+me*w,q*M+me*d]}function z(l,M){let w=j(l),d=-50,I=0,Z=1,V=0,q=!1,oe=[];for(let me=0;me<6;me++){let pe=null;for(let ue=0;ue<3;ue++){let fe=w[ue],Te=w[(ue+1)%3],Je=Te[0]-fe[0],nt=Te[1]-fe[1],Ue=Z*nt-V*Je;if(Math.abs(Ue)<1e-9)continue;let at=((fe[0]-d)*nt-(fe[1]-I)*Je)/Ue,un=((fe[0]-d)*V-(fe[1]-I)*Z)/Ue;if(at>1e-6&&un>=0&&un<=1&&(!pe||at<pe.t)){let _t=nt,it=-Je,Qe=Math.hypot(_t,it);_t/=Qe,it/=Qe;let Nt=(fe[0]+Te[0])/2-Y.x,ot=(fe[1]+Te[1])/2-Y.z;_t*Nt+it*ot<0&&(_t=-_t,it=-it),pe={t:at,nx:_t,nz:it,s:un,k:ue}}}if(!pe)return null;if(d+=Z*pe.t,I+=V*pe.t,oe.push([d,I,pe.s,pe.k]),q){let ue=ae(Z,V,-pe.nx,-pe.nz,M,1);if(ue)return{ein:oe[0],aus:[d,I],d:ue};let fe=Z*pe.nx+V*pe.nz;Z-=2*fe*pe.nx,V-=2*fe*pe.nz}else{let ue=ae(Z,V,pe.nx,pe.nz,1,M);if(!ue)return null;Z=ue[0],V=ue[1],q=!0}}return null}let L=0,K=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let M=z(l,D(.5));if(!M)continue;let w=Math.atan2(M.d[1],M.d[0]);w>.2&&w<K&&M.ein[2]>.3&&M.ein[2]<.7&&(K=w,L=l)}let W={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},ge=l=>v((l-W.geburt[0])/(W.geburt[1]-W.geburt[0]),0,1),_e=W.bruch,Oe=W.ideen[1]+8e-4,xe={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},ye=7,Me=c?.4:.25,Ge=-22,yt=[28,45],gt=60,mn=-18.5,On=-4.6,Fe=-8.6,et=3.6,Bt=1.1,st=l=>et*(1-.93*x(Fe,On,l)),Et=Ge+.8,qt=mn-.75,Dt=qt+.3,Dn=2.6,Ie=8,Ke=1.26,B=c?1.4:1.9,kt=.55,qe=Dt+Dn+2.45,Mt=l=>qe+l*Ke,We=8.6,tn=1,St=.35,F=1.5,A=9.4,le=1,Ee=A+(ye-1)*le,He=l=>We+(l-3)*tn,Le=l=>F*(l-3)*(l-3)/9,Ot=l=>2*F*(l-3)/(9*tn),dt=l=>A+l*le,ct=Math.ceil(gt/Me)+1,In=Math.ceil((Ee+2)/Me)+1,Xe=l=>l/(ye-1),pt=[];for(let l=0;l<ye;l++)pt.push(z(L,D(Xe(l))));let zt=pt[0].ein[0],ft=[{s:yt[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:yt[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];ft.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=X(l.u)});let wt=new Float32Array(ye),En=c?Ee+1.05:Ee+.15;function xn(l,M,w){let d=ft[l];return M!==d.leit?0:l===ft.length-1?1-x(d.unten_s+.6,d.unten_s+3,w):1}let $n=g(),ee=g(),rt=[0,0,0,0];function we(l,M,w){let d=M.d[1]/M.d[0],I=M.aus[1],Z=M.aus[0],V=He(l),q=dt(l),oe=2*(Z+(V-I)/d)-q,me=Math.max(q-oe,.5),pe=v((w-oe)/me,0,1);return w<=oe?(rt[0]=I+d*(w-Z),rt[1]=d):w>=q?(rt[0]=V,rt[1]=0):(rt[0]=I+d*(oe-Z)+d*(w-oe-me*pe*pe*pe*(1-.5*pe)),rt[1]=d*(1-pe*pe*(3-2*pe))),rt[2]=pe,rt[3]=Le(l)*x(oe,q+1.5,w),rt}function ze(l,M,w,d,I){let Z=w[l],V=x(1.5,6,M),q=(Z.aus[0]+Z.d[0]*M)*(1-V)+M*V,oe=we(l,Z,q),me=oe[0],pe=oe[1],ue=oe[2],fe=oe[3],Te=l===3?0:fe/Le(l);d.set(me,-q,fe),I.set(1,pe,Ot(l)*Te+.42*Math.sin(Math.PI*ue)).normalize();let Je=l<ye-1?l+1:l-1;oe=we(Je,w[Je],q);let nt=Math.max(.012,Math.hypot(oe[0]-me,oe[3]-fe)/Math.sqrt(1+pe*pe)*.52),Ue=Math.min(nt,St)*(1+(l===ft[0].leit?.78:.55)*wt[l]*x(A-1.2,A-.2,M)),at=1-x(.8,1.15,nt/St);for(let it=0;it<ft.length;it++){let Qe=ft[it],Nt=it===ft.length-1;if(M<Qe.oben_s-7||!Nt&&M>Qe.unten_s+6.4)continue;let ot=x(Qe.oben_s-7,Qe.oben_s-.8,M)*(Nt?1:1-x(Qe.unten_s+.8,Qe.unten_s+6.4,M)),ve=0,en=0;for(let Ne=0;Ne<ye;Ne++){let Lt=1+1.4*xn(it,Ne,M);ve+=Lt,Ne<l&&(en+=Lt)}let ut=1+1.4*xn(it,l,M);$n.set(We+((en+ut/2)/ve-.5)*Qe.b,-M,-.06),d.lerp($n,ot),ee.set(1,0,0),I.lerp(ee,ot).normalize(),Ue+=(ut/ve*Qe.b/2*1.02-Ue)*ot,at=Math.max(at,ot)}let un=ft[1].unten_s+.8,_t=v((M-un)/(gt-.15-un),0,1);return _t>0&&(d.x+=(We-d.x)*_t,d.z*=1-_t,Ue=Math.max(.012,Ue*(1-_t)*(1+1.8*_t))),[Ue,at]}let vt=new Float32Array(ct*ye*4),mt=new Float32Array(ct*ye*4),fn=g(),Jn=g(),vi=pt;function zn(l,M){vi=l;for(let w=0;w<ye;w++)for(let d=0;d<M;d++){let I=ze(w,d*Me,l,fn,Jn),Z=(w*ct+d)*4;vt[Z]=fn.x,vt[Z+1]=fn.y,vt[Z+2]=fn.z,vt[Z+3]=I[0],mt[Z]=Jn.x,mt[Z+1]=Jn.y,mt[Z+2]=Jn.z,mt[Z+3]=I[1]}}zn(pt,ct);function ps(l){let M=new Ko(l,ct,ye,Ts,Ws);return M.minFilter=M.magFilter=rs,M.needsUpdate=!0,M}let As=ps(vt),co=ps(mt),ul=!1;function Mr(l,M){let[w,d]=ft,I=1-Math.exp(-M*7),Z=[x(En,En+.6,l)*(1-x(w.unten_s+2,w.unten_s+4,l)),x(w.unten_s+5.15,w.unten_s+5.75,l)*(1-x(d.unten_s+2,d.unten_s+4,l))],V=!1;[w.leit,d.leit].forEach((q,oe)=>{let me=wt[q]+(Z[oe]-wt[q])*I;Math.abs(Z[oe]-me)<.002&&(me=Z[oe]),me!==wt[q]&&(wt[q]=me,V=!0)}),Tt.uLeitA.value=wt[w.leit],Tt.uLeitB.value=wt[d.leit],(V||!ul)&&(ul=!0,zn(vi,ct),As.needsUpdate=!0,co.needsUpdate=!0)}let yi=new mf({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),hl=window.devicePixelRatio||1,Tc=Math.min(hl,c?1.5:2),uo=Math.min(hl,c?1:1.25),Xs=(function(){let l=[Tc];[1.5,1.25,1].forEach(d=>{d<l[l.length-1]-.01&&d>=uo-.01&&l.push(d)});let M=l.map(d=>({pr:d,schein:1,menge:1})),w=l[l.length-1];return M.push({pr:w,schein:.62,menge:1},{pr:w,schein:.62,menge:.55}),M})(),Zs=1;yi.setPixelRatio(Xs[0].pr),yi.setClearColor(0,1);let Qn=new jl,an=new ss(45,1,.05,300),Tt={uFront:{value:Ge},uZeit:{value:0},uMaus:{value:new $e(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:y},tC:{value:As},tB:{value:co},uWelle0:{value:new Kn(0,0,0,-99)},uWelle1:{value:new Kn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new Kn(0,22,0,0)},uStrahlL:{value:new Kn(0,0,0,0)},uRingL:{value:new Kn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},Ys=(l,M)=>{let w={};return l.forEach(d=>{w[d]=Tt[d]}),Object.assign(w,M||{})},xi={blending:Ea,depthWrite:!1,depthTest:!1,transparent:!0},$i=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Ca=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,P=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,ie=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,de=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${ct}.0; const float NB = ${ye}.0; const float DS = ${Me.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${ft[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${ft[1].leit}.0))) * uLeitB) * smoothstep(${(A-1.2).toFixed(2)}, ${(A-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(A-1.2).toFixed(2)}, ${(A-.2).toFixed(2)}, s); }`;(function(){let l=ye*ct*2,M=new Float32Array(l),w=new Float32Array(l),d=new Float32Array(l),I=[];for(let _t=0,it=0;_t<ye;_t++)for(let Qe=0;Qe<ct;Qe++)for(let Nt=0;Nt<2;Nt++,it++)M[it]=Qe*Me,w[it]=Nt?1:-1,d[it]=_t;for(let _t=0;_t<ye;_t++)for(let it=0;it<ct-1;it++){let Qe=(_t*ct+it)*2;I.push(Qe,Qe+1,Qe+2,Qe+1,Qe+3,Qe+2)}let Z=new ti;Z.setAttribute("position",new sn(new Float32Array(l*3),3)),Z.setAttribute("aS",new sn(M,1)),Z.setAttribute("aU",new sn(w,1)),Z.setAttribute("aI",new sn(d,1)),Z.setIndex(I);let V=new Wn(Z,new Sn(Object.assign({side:Fi,uniforms:Ys(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:$i+Ca+de+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:$i+`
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
          gl_FragColor = vec4(c, 1.0); }`},xi)));V.frustumCulled=!1,V.renderOrder=3,Qn.add(V),Tt.bandHell=V.material.uniforms.uHell;let q=c?900:2600,oe=q*2,me=new Float32Array(oe),pe=new Float32Array(oe),ue=new Float32Array(oe),fe=new Float32Array(oe),Te=new Float32Array(oe),Je=new Float32Array(oe);for(let _t=0;_t<q;_t++){let it=Math.floor(R()*ye),Qe=R()*gt,Nt=(R()*2-1)*.95,ot=1.6+R()*3.4,ve=R()*100;for(let en=0;en<2;en++){let ut=_t*2+en;me[ut]=it,pe[ut]=Qe,ue[ut]=Nt,fe[ut]=ot,Te[ut]=ve,Je[ut]=en}}let nt=new ti;nt.setAttribute("position",new sn(new Float32Array(oe*3),3)),[["aI",me],["aS0",pe],["aU",ue],["aV",fe],["aK",Te],["aEnde",Je]].forEach(_t=>nt.setAttribute(_t[0],new sn(_t[1],1)));let Ue=_t=>new Sn(Object.assign({uniforms:Ys(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:$i+Ca+de+P+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${gt.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${_t?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:_t?ie+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},xi)),at=new Gr(nt,Ue(!1)),un=new ba(nt,Ue(!0));at.frustumCulled=un.frustumCulled=!1,at.renderOrder=un.renderOrder=4,Qn.add(at,un),Tt.flussGroesse=un.material.uniforms.uGroesse})();let ce=(function(){let l=c?240:420,M=l*2,w=new Float32Array(M),d=new Float32Array(M),I=[],Z=Dt-.3,V=zt+.02;for(let pe=0;pe<l;pe++)for(let ue=0;ue<2;ue++)w[pe*2+ue]=Z+(V-Z)*pe/(l-1),d[pe*2+ue]=ue?1:-1;for(let pe=0;pe<l-1;pe++){let ue=pe*2;I.push(ue,ue+1,ue+2,ue+1,ue+3,ue+2)}let q=new ti;q.setAttribute("position",new sn(new Float32Array(M*3),3)),q.setAttribute("aS",new sn(w,1)),q.setAttribute("aSeite",new sn(d,1)),q.setIndex(I);let oe=[];for(let pe=0;pe<Ie;pe++)oe.push(new Kn(99,0,99,0));let me=new Wn(q,new Sn(Object.assign({side:Fi,uniforms:Ys(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:oe}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:$i+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Ie}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Ie}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},xi)));return me.frustumCulled=!1,me.renderOrder=6,me.visible=!1,Qn.add(me),me})(),se=.46,Ye=g(1,0,0),bt=g(0,Math.sin(se),-Math.cos(se)),Ct=g(0,Math.cos(se),Math.sin(se)),Rt=c?.7:1.02,on=.085,Yt=new Wn(new Es(2*Rt+1.8,2*Rt+1.8),new Sn(Object.assign({side:Fi,uniforms:{uZeit:Tt.uZeit,uR:{value:Rt},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Rt+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:$i+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},xi)));Yt.rotation.x=-Math.PI/2+se,Yt.renderOrder=5,Yt.frustumCulled=!1,Yt.visible=!1,Qn.add(Yt);let Ft=new Wn(new Es(1,1),new Sn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},xi)));Ft.renderOrder=11,Ft.frustumCulled=!1,Ft.visible=!1,Qn.add(Ft);let _n=new Wn(new Es(16,16),new Sn(Object.assign({side:Fi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},xi)));_n.rotation.x=-Math.PI/2+se,_n.renderOrder=8,_n.frustumCulled=!1,_n.visible=!1,Qn.add(_n);let Cn=xe.linie.map((l,M)=>({text:l,j:M,seite:M%2?-1:1,p:[g(),g(),g(),g()],z:new Kn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),di=(function(){let l=c?56:90,M=Ie*l*2,w=new Float32Array(M),d=new Float32Array(M),I=new Float32Array(M),Z=[];for(let me=0,pe=0;me<Ie;me++)for(let ue=0;ue<l;ue++)for(let fe=0;fe<2;fe++,pe++)w[pe]=me,d[pe]=ue/(l-1),I[pe]=fe?1:-1;for(let me=0;me<Ie;me++)for(let pe=0;pe<l-1;pe++){let ue=(me*l+pe)*2;Z.push(ue,ue+1,ue+2,ue+1,ue+3,ue+2)}let V=new ti;V.setAttribute("position",new sn(new Float32Array(M*3),3)),V.setAttribute("aJ",new sn(w,1)),V.setAttribute("aT",new sn(d,1)),V.setAttribute("aSeite",new sn(I,1)),V.setIndex(Z);let q=me=>Cn.map(pe=>pe.p[me]),oe=new Wn(V,new Sn(Object.assign({side:Fi,uniforms:Ys(["uFront","uZeit"],{uP0:{value:q(0)},uP1:{value:q(1)},uP2:{value:q(2)},uP3:{value:q(3)},uZ:{value:Cn.map(me=>me.z)},uBreite:{value:c?.034:.03}}),vertexShader:`uniform vec3 uP0[${Ie}]; uniform vec3 uP1[${Ie}]; uniform vec3 uP2[${Ie}]; uniform vec3 uP3[${Ie}]; uniform vec4 uZ[${Ie}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:$i+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},xi)));return oe.frustumCulled=!1,oe.renderOrder=6,oe.visible=!1,Qn.add(oe),oe})();function ii(l,M,w){let d=1-M,[I,Z,V,q]=l.p;return w.set(d*d*d*I.x+3*d*d*M*Z.x+3*d*M*M*V.x+M*M*M*q.x,d*d*d*I.y+3*d*d*M*Z.y+3*d*M*M*V.y+M*M*M*q.y,d*d*d*I.z+3*d*d*M*Z.z+3*d*M*M*V.z+M*M*M*q.z)}function Bn(l){Cn.forEach(function(M,w){let d=Mt(w),I=(l?.98:1.5)+(l?.1:.2)*(w*7%3)/2,Z=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][w]*(l?.45:1),V=(l?1.75:2.05)+.14*(w*5%3),[q,oe,me,pe]=M.p;if(pe.set(0,-(d-kt),0),q.set(M.seite*I,pe.y+V,Z),oe.set(q.x*.42,q.y-.22,q.z*.42),me.copy(pe),me.y+=.95,a){let ue=new ne,fe=0,Te=1;for(let Ue=0;Ue<22;Ue++){let at=(fe+Te)/2;ii(M,at,ue),Math.hypot(ue.x,ue.z)>.09?fe=at:Te=at}ii(M,Te,ue),M.pT=(M.pT||new ne).copy(ue);let Je=0,nt=1;for(let Ue=0;Ue<22;Ue++){let at=(Je+nt)/2;at*at*(3-2*at)*.55+at*.45<Te?Je=at:nt=at}M.vor=(1-nt)*B}})}let Xt=wf();Xt.visible=!1;let pi=c?8:16,yn=14,Ai=(function(){let l=pi*(yn+1)*2,M=new Float32Array(l*3),w=new Float32Array(l*3),d=new Float32Array(l),I=new Float32Array(l),Z=new Float32Array(l),V=new Float32Array(l),q=[];for(let ue=0;ue<pi;ue++)for(let fe=0;fe<=yn;fe++)for(let Te=0;Te<2;Te++){let Je=(ue*(yn+1)+fe)*2+Te;d[Je]=Te?1:-1,I[Je]=fe/yn}for(let ue=0;ue<pi;ue++)for(let fe=0;fe<yn;fe++){let Te=(ue*(yn+1)+fe)*2;q.push(Te,Te+1,Te+2,Te+1,Te+3,Te+2)}let oe=new ti;oe.setAttribute("position",new sn(M,3).setUsage(qs)),oe.setAttribute("aTan",new sn(w,3).setUsage(qs)),oe.setAttribute("aSeite",new sn(d,1)),oe.setAttribute("aK",new sn(I,1)),oe.setAttribute("aA",new sn(Z,1).setUsage(qs)),oe.setAttribute("aB",new sn(V,1).setUsage(qs)),oe.setIndex(q);let me=new Wn(oe,new Sn(Object.assign({side:Fi,uniforms:Ys(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},xi)));me.frustumCulled=!1,me.renderOrder=7,me.visible=!1,Qn.add(me);let pe=[];for(let ue=pi-1;ue>=0;ue--)pe.push(ue);return{m:me,g:oe,pos:M,tan:w,aa:Z,bb:V,frei:pe}})();function Zr(){return Ai.frei.length?Ai.frei.pop():-1}function Qi(l){l.schweif>=0&&(Ai.frei.push(l.schweif),l.schweif=-1)}let sr=[-1,-.9,1.5,1.6],Mn=c?88:156,tt=[],si=new ti,Oi=new Float32Array(Mn*6),zi=new Float32Array(Mn*2),Yr=new Float32Array(Mn*2),rr=new Float32Array(Mn*2),bf=new Float32Array(Mn*2);(function(){let l=xe.ideen,M=c?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],w=[.24,.36,.48,.9],d=0,I=0;for(let V=0;V<Mn;V++){let q=(V+R()*.8)/Mn,oe=!1,me=q<.55?.26+.58*q/.55:.84+.145*(q-.55)/.45,pe,ue,fe;if(oe)pe=M[V][0],ue=M[V][1],fe=M[V][2];else{let en=R()*_,ut=(.55+.45*R())*(.85+.75*me);pe=Math.cos(en)*ut*(c?1:1.3),ue=Math.sin(en)*ut*(c?1.5:1),ue<.12&&(ue=.12+(.12-ue)*.7),fe=E()*1}let Te=me-.25*R()*R(),Je=R()*_,nt=Math.acos(R()*2-1),Ue=(c?1.3:1.75)+Math.pow(R(),.8)*(c?1.25:2.15),at=g(Math.sin(nt)*Math.cos(Je)*Ue*(c?.85:1.25),Math.cos(nt)*Ue,Math.sin(nt)*Math.sin(Je)*Ue);at.y<0?at.y*=.4:c&&(at.y*=1.4);let un="",_t=me>.84?.1+.04*R():.14+.04*R(),it=R()*100,Qe=R(),Nt=Math.pow(R(),2.6),ot=.62+.45*Qe+1*Nt,ve=.42+1.9*Nt;tt.push({g:me,auf:Math.max(0,me-Te),reise:_t,ab:g(pe,ue,fe),heim:g(),weit:at,k:it,gr:ot,hell:ve,text:un,versteckt:!oe,sicht:0,ort:g(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),rr[V*2+1]=1}tt.forEach(function(V){let q=V.k*.6180339%1;V.geb=v(Math.min(.74*q,.06+1.5*(V.g-V.reise)-.1),0,.74)}),si.setAttribute("position",new sn(Oi,3).setUsage(qs)),si.setAttribute("aA",new sn(zi,1).setUsage(qs)),si.setAttribute("aG",new sn(Yr,1)),si.setAttribute("aEnde",new sn(rr,1)),si.setAttribute("aS",new sn(bf,1).setUsage(qs));for(let V=0;V<Mn;V++)Yr[V*2]=Yr[V*2+1]=tt[V].gr;let Z=new Float32Array(Mn*2);for(let V=0;V<Mn;V++)Z[V*2]=Z[V*2+1]=tt[V].k;si.setAttribute("aK",new sn(Z,1))})();let Sf=(function(){let l=d=>new Sn(Object.assign({uniforms:Ys(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:$i+Ca+P+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${d?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${d?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:d?ie+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},xi)),M=new ba(si,l(!0)),w=new Gr(si,l(!1));return M.frustumCulled=w.frustumCulled=!1,M.renderOrder=w.renderOrder=7,Qn.add(M,w),Tt.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:w}})(),ho=(function(){let l=c?3200:8200,M=new Float32Array(l*3),w=new Float32Array(l),d=new Float32Array(l),I=new Float32Array(l);for(let pe=0;pe<l;pe++){let ue=Ge-12+R()*(gt-Ge+26),fe=ue<3,Te=(fe?5.2:5)+Math.pow(R(),.65)*17,Je=R()*_;fe&&Math.sin(Je)*Te>1.2&&(Je=-Je),M.set([Math.cos(Je)*Te+We*x(1,9,ue),-ue,Math.sin(Je)*Te],pe*3),w[pe]=R()*100,d[pe]=(.2+R()*.42)*(1+1.6*x(0,gt,ue)),I[pe]=ue<0?0:x(0,20,ue)*(R()<.55?1:0)}let Z=new ti;Z.setAttribute("position",new sn(M,3)),Z.setAttribute("aK",new sn(w,1)),Z.setAttribute("aH",new sn(d,1)),Z.setAttribute("aF",new sn(I,1));let V={value:1},q=()=>{let pe=new ba(Z,new Sn(Object.assign({uniforms:Ys(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:V,uDa:{value:1}}),vertexShader:$i+Ca+P+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:ie+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},xi)));return pe.frustumCulled=!1,pe.renderOrder=1,Qn.add(pe),pe},oe=q(),me=q();return me.visible=!1,Tt.leereGroesse=V,{a:oe,b:me}})(),fl=(function(){let l=c?1300:3400,M=c?8:20,w=c?260:620,d=l+M+w,I=new Float32Array(d*3),Z=new Float32Array(d),V=new Float32Array(d),q=new Float32Array(d);for(let Te=0;Te<l;Te++){let Je=R()<.2,nt=Je?Ge-5+R()*(Dt+5-Ge+5):Ge-3+R()*(zt+.5-Ge+3),Ue=Je?3.8+R()*5.4:.3+3.3*R(),at=R()*_,un=Math.cos(at)*Ue,_t=Math.sin(at)*Ue;_t>.8&&Math.abs(un)<2.4&&(_t=-_t),I.set([un,-nt,_t],Te*3),Z[Te]=R()*100,V[Te]=.35+.9*Math.pow(R(),2.2)}{let Te=(nt,Ue)=>{let at=Math.sin(nt*12.9898+Ue*78.233)*43758.5453;return at-Math.floor(at)},Je=(Et+qt)/2;for(let nt=0;nt<M;nt++){let Ue=l+nt,at=Te(nt,1)*2-1,un=Te(nt,2)*_,_t=Math.sqrt(1-at*at),it=4.3+1.2*Te(nt,3),Qe=_t*Math.cos(un),Nt=_t*Math.sin(un)*.8,ot=at;ot>.55&&(ot=-ot),I.set([Qe*it,-Je+Nt*it,ot*it],Ue*3),Z[Ue]=Te(nt,4)*100,V[Ue]=4+3*Te(nt,5)}for(let nt=0;nt<w;nt++){let Ue=l+M+nt,at=Te(nt,6)*_,un=(Te(nt,7)<.7?.17:.5)*Math.sqrt(Te(nt,8)),_t=Dt+.2+Te(nt,9)*(zt+.1-Dt-.2);I.set([Math.cos(at)*un,-_t,Math.sin(at)*un],Ue*3),Z[Ue]=Te(nt,10)*100,V[Ue]=1,q[Ue]=1}}let oe=new ti;oe.setAttribute("position",new sn(I,3)),oe.setAttribute("aK",new sn(Z,1)),oe.setAttribute("aH",new sn(V,1)),oe.setAttribute("aT",new sn(q,1));let me={value:1},pe=()=>{let Te=new ba(oe,new Sn(Object.assign({uniforms:Ys(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:me,uHell:{value:1}}),vertexShader:$i+Ca+P+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(se).toFixed(4)}, ${Math.sin(se).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:ie+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},xi)));return Te.frustumCulled=!1,Te.renderOrder=2,Qn.add(Te),Te},ue=pe(),fe=pe();return fe.visible=!1,Tt.staubGroesse=me,{a:ue,b:fe}})(),fo=new Wn(new hc(150,40,20),new Sn({side:Ki,depthWrite:!1,depthTest:!1,blending:Ea,transparent:!0,uniforms:Ys(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:$i+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));fo.renderOrder=0,fo.frustumCulled=!1,Qn.add(fo);function wf(){let l=new Wn(new Es(1,1),new Sn(Object.assign({uniforms:{uZeit:Tt.uZeit,uSp:Tt.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new $e(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:$i+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},xi)));return l.frustumCulled=!1,l.renderOrder=9,Qn.add(l),l}function Ef(l,M,w,d,I){let Z=l.material.uniforms,V=2*(d*3.2+36);Z.uKern.value=w,Z.uHof.value=d,Z.uPx.value=V,l.position.copy(M),l.scale.setScalar(V*I)}let po=wf(),Ac=wf(),im=g(We,-gt,0),Kr=1,mo=new vr;mo.position.set(Y.z,-Y.x,0);let go=j(L).map(l=>new $e(l[1]-Y.z,-(l[0]-Y.x))),sm=(function(){let l=new Qo(go),M=new uc(l,{depth:2*Kr-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-Kr+.07),M.computeVertexNormals(),M})(),rm=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Tf=new Ei(4,4,{type:as,depthBuffer:!1}),Pa=new Sn({transparent:!0,depthWrite:!1,depthTest:!1,side:nr,uniforms:{tHinter:{value:Tf.texture},uAufl:{value:new $e(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new ne},uZeit:Tt.uZeit,uSp:Tt.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:$i+rm+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),am=new Sn(Object.assign({side:Ki,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:rm+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},xi)),dl=new Wn(sm,Pa),Af=new Wn(sm,am);dl.renderOrder=12,Af.renderOrder=8;let pl=(function(){let l=[],M=[],w=[];for(let q=0;q<3;q++){let oe=go[q],me=go[(q+1)%3];w.push([oe.x,oe.y,Kr,me.x,me.y,Kr])}for(let q=0;q<3;q++){let oe=go[q];w.push([oe.x,oe.y,Kr,oe.x,oe.y,-Kr])}for(let q=0;q<3;q++){let oe=go[q],me=go[(q+1)%3];w.push([oe.x,oe.y,-Kr,me.x,me.y,-Kr])}let d=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],I=[.18,.36,.54,.7,.7,.7,.82,.91,1];w.forEach((q,oe)=>{let me=oe<3?d[oe]:oe<6?.54:[.7,.8,.9][oe-6],pe=oe<3?I[oe]:oe<6?.7:[.8,.9,1][oe-6];l.push(...q),M.push(me,pe)});let Z=new ti;Z.setAttribute("position",new li(l,3)),Z.setAttribute("aL",new li(M,1));let V=new Gr(Z,new Sn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},xi)));return V.renderOrder=13,V})();mo.add(Af,dl,pl),Qn.add(mo);let vo=new ti,Rf=new Float32Array((ye+1)*2*3),Cf=new Float32Array((ye+1)*2*3),Pf=new Float32Array((ye+1)*2),Rc=new pn;{let l=[];for(let M=0;M<ye;M++){let w=M*2;l.push(w,w+1,w+2,w+1,w+3,w+2)}vo.setIndex(l);for(let M=0;M<=ye;M++)X((M-.5)/(ye-1),Rc).lerp(O,.35),Cf.set([1,.97,.92],M*6),Cf.set([Rc.r,Rc.g,Rc.b],M*6+3),Pf[M*2]=0,Pf[M*2+1]=1}vo.setAttribute("position",new sn(Rf,3).setUsage(qs)),vo.setAttribute("color",new sn(Cf,3)),vo.setAttribute("aD",new sn(Pf,1));let ml=new Wn(vo,new Sn(Object.assign({side:Fi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:Tt.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},xi)));ml.frustumCulled=!1,ml.renderOrder=10,Qn.add(ml);function om(l){for(let w=0;w<=ye;w++){let d=l[Math.min(w,ye-1)],I=l[Math.max(w-1,0)],Z=(w/ye-.5)*2*.07;Rf.set([d.ein[1]+Z,-d.ein[0],0],w*6);let V=(d.aus[1]+I.aus[1])/2,q=-(d.aus[0]+I.aus[0])/2,oe=w===0?d.aus[1]-(l[1].aus[1]-d.aus[1])*.5:w===ye?I.aus[1]+(I.aus[1]-l[ye-2].aus[1])*.5:V,me=w===0?-d.aus[0]+(l[1].aus[0]-d.aus[0])*.5:w===ye?-I.aus[0]-(I.aus[0]-l[ye-2].aus[0])*.5:q;Rf.set([oe,me,0],w*6+3)}vo.attributes.position.needsUpdate=!0}om(pt),Pa.uniforms.uEin.value.set(pt[0].ein[1],-pt[0].ein[0],0);let $r=g((pt[0].aus[1]+pt[ye-1].aus[1])/2,-(pt[0].aus[0]+pt[ye-1].aus[0])/2,0),br=new Wn(new Es(15,15),new Sn(Object.assign({uniforms:{uZeit:Tt.uZeit,uSp:Tt.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:$i+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},xi)));br.position.copy($r),br.frustumCulled=!1,br.renderOrder=14,Qn.add(br);let ar=new Wn(new Es(56,56),new Sn(Object.assign({side:Fi,uniforms:{uSp:Tt.uSp,uZeit:Tt.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:$i+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},xi)));ar.position.copy($r),ar.frustumCulled=!1,ar.renderOrder=14,Qn.add(ar);let lm=[dl,br,ar];function xv(l){let M=[];for(let w=0;w<ye;w++)M.push(z(l,D(Xe(w)))||pt[w]);zn(M,In),As.needsUpdate=!0,co.needsUpdate=!0,om(M)}let _v=new pc,Cc=null;function yv(){return Cc||(Cc=new Promise(function(l){try{let M=navigator.userAgent,w=/^((?!chrome|android).)*safari/i.test(M),d=w?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||w&&d<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(I){let Z=document.createElement("canvas");Z.width=1,Z.height=2;let V=Z.getContext("2d");V.drawImage(I,0,0);let q=V.getImageData(0,0,1,1).data;l(q[2]>200&&q[0]<50)},function(){l(!1)})}catch{l(!1)}}),Cc)}function Pc(l,M){let w=new Yi;w.colorSpace=Ui,w.anisotropy=4;let d=function(){let V=function(){try{yi.initTexture(w)}catch{}};window.requestIdleCallback?requestIdleCallback(V,{timeout:1500}):setTimeout(V,60)},I=function(){_v.load(l,function(V){w.image=V.image,w.flipY=!0,w.needsUpdate=!0,d()})},Z=function(){yv().then(function(V){if(!V){I();return}fetch(l).then(function(q){if(!q.ok)throw new Error(q.status);return q.blob()}).then(function(q){return createImageBitmap(q,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(q){w.image=q,w.flipY=!1,w.needsUpdate=!0,d()}).catch(I)})};return M>0?setTimeout(Z,M):Z(),w}let Ic=new Ko(new Uint8Array([6,7,10,255]),1,1);Ic.needsUpdate=!0,ft.forEach(function(l){let M=new vr;M.position.set(We,-l.s,0),Qn.add(M);let w=new Wn(new Es(l.b,l.h),new Sn({transparent:!0,depthWrite:!1,depthTest:!1,blending:ph,blendSrc:mh,blendDst:qo,uniforms:{uBild:{value:Ic},uBild2:{value:Ic},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:Tt.uZeit,uSp:Tt.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:$i+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));w.renderOrder=15,w.frustumCulled=!1;let d=new Wn(new Es(l.b+5,l.h+5),new Sn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new $e(l.b/(l.b+5),l.h/(l.h+5))},uZeit:Tt.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},xi)));d.position.z=-.08,d.renderOrder=2,d.frustumCulled=!1,M.add(d,w);let I=new Wn(ar.geometry,ar.material.clone());I.position.z=-.12,I.renderOrder=14,I.frustumCulled=!1,I.visible=!1,M.add(I),l.ring=I,l.moment=-99,l.gruppe=M,l.flaeche=w.material.uniforms,l.schein=d.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let If=["hero",1,2,4,5].map(l=>"/assets/img/ref-eh-"+l+".webp"),Jr=[],Lc=0,Dc=0,Mv=Pc(If[0]);ft[0].flaeche.uBild.value=Mv;let bv=Pc("/assets/img/ref-golf-film.webp");ft[1].flaeche.uBild.value=bv;let Hn=null,or=null,Sr=r==="z2"?17.72:-1;function Sv(){Hn||(Hn=document.createElement("video"),Hn.muted=!0,Hn.loop=!0,Hn.playsInline=!0,Hn.setAttribute("playsinline",""),Hn.preload="auto",Hn.src="/assets/img/ref-golf-film.mp4",Hn.addEventListener("playing",function(){or||(or=new $o(Hn),or.colorSpace=Ui,ft[1].flaeche.uBild2.value=or)}),Sr>=0&&(Hn.addEventListener("loadeddata",function(){Hn.paused&&(Hn.currentTime=Sr)},{once:!0}),Hn.load(),Hn.addEventListener("seeked",function(){or||(or=new $o(Hn),or.colorSpace=Ui,ft[1].flaeche.uBild2.value=or),or.needsUpdate=!0})))}let wv=new Ei(4,4,{type:as,samples:c?0:4}),Ia=new _f(yi,wv);Ia.addPass(new yf(Qn,an));let Rs=new cl(new $e(256,256),.5,.6,.78);Ia.addPass(Rs),(function(){let l=[1.36,2.45,3.53,4.6,5.7];Rs.separableBlurMaterials.forEach(M=>M.dispose()),Rs.separableBlurMaterials=l.map(function(M){let w=Math.ceil(M*3)+1,d=Rs.getSeperableBlurMaterial(w),I=[];for(let Z=0;Z<w;Z++)I.push(Math.exp(-.5*Z*Z/(M*M)));return d.uniforms.gaussianCoefficients.value=I,d}),Rs.threshold=.6,Rs.highPassUniforms.smoothWidth.value=.38})(),(function(){let l=Rs.compositeMaterial;Rs.radius=0,l.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],l.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new $e(1,1))};let M=(I,Z)=>`bik(blurTexture${I}, vUv, uTexel[${Z}])`,w=I=>`texture2D(blurTexture${I}, vUv)`;l.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${w(1)} + bloomFactors[1] * ${c?w(2):M(2,1)} + bloomFactors[2] * ${M(3,2)}
        + bloomFactors[3] * ${M(4,3)} + bloomFactors[4] * ${M(5,4)}); }`,l.needsUpdate=!0;let d=Rs.setSize.bind(Rs);Rs.setSize=function(I,Z){d(Math.max(8,Math.round(I*Zs)),Math.max(8,Math.round(Z*Zs))),Rs.renderTargetsVertical.forEach((V,q)=>{l.uniforms.uTexel.value[q].set(1/V.width,1/V.height)})}})(),yi.toneMapping=tl,yi.toneMappingExposure=1,Ia.addPass(new Mf);let Lf=new ll({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Ia.addPass(Lf);function Ev(l){let M=l==="p",w=M?4:8,d=null,I,Z,V,q,oe,me,pe,ue,fe,Te,Je,nt=[],Ue=!1,at=!1,un=!1,_t=0,it=0;try{Ue=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Qe=M?.8:.5,Nt=()=>Ue||un?0:Qe*(1-.8*_t)*(1-.85*it),ot=De=>440*Math.pow(2,(De-69)/12),ve=0,en=0,ut=0,Ne=0,Lt=0,ln=0,Tn=0,Yn=0,Zt=0;function gn(De,Be){let Pe=Math.floor(d.sampleRate*De),Ve=d.createBuffer(2,Pe,d.sampleRate);for(let ht=0;ht<2;ht++){let Ze=Ve.getChannelData(ht);for(let Q=0;Q<Pe;Q++)Ze[Q]=(Math.random()*2-1)*(Be?Math.pow(1-Q/Pe,Be):1)}return Ve}let ui={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Pi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Is=["F","C","Dm","Bb"],cs={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},ri=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],vs=60/76/4,Vi=0,Wt=0,xs="Dm",Ls=!0,Ii=0,Js=0,bi=0,mr=[],Ht=[38,45,50,52,57,62,64,69],Kt=[38,45,50,54,57,62,64,69],$t=[38,45,50,54,57,62,66,69],bn=[33,45,52,57,61,64,69,73],Ut=[$t,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],bn],Ln=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Ce=0,U=0,be=0,ke=2.5,Pn=-1,Qt=0,Vn=0,It=0,ni=0,Si=0,_i=0,An=M?ui.Dm.pad:Ht;function jn(){let De=window.AudioContext||window.webkitAudioContext;if(!De)return!1;d=(function(){try{return new De(c?{latencyHint:"playback"}:{})}catch{return new De}})(),I=d.createGain(),I.gain.value=0;let Be=d.createDynamicsCompressor();Be.threshold.value=-16,Be.ratio.value=4,Be.attack.value=.01,Be.release.value=.3,V=d.createAnalyser(),V.fftSize=1024,I.connect(Be),Be.connect(V),V.connect(d.destination),Z=d.createConvolver(),Z.buffer=gn(4.2,2.4);let Pe=d.createGain();Pe.gain.value=.55,Z.connect(Pe),Pe.connect(I),oe=d.createBiquadFilter(),oe.type="lowpass",oe.frequency.value=220,oe.Q.value=.4,oe.connect(I),oe.connect(Z),q=d.createGain(),q.gain.value=1,q.connect(oe),me=d.createOscillator(),me.frequency.value=5,pe=d.createGain(),pe.gain.value=0,me.connect(pe),pe.connect(q.gain),me.start();for(let Ze=0;Ze<w;Ze++){let Q=d.createGain();Q.gain.value=0,Q.connect(q);let vn=[-6,7].map(function(Ji){let hi=d.createOscillator();return hi.type="sawtooth",hi.frequency.value=ot(An[Ze]),hi.detune.value=Ji+(Ze-w/2)*1.3,hi.connect(Q),hi.start(),hi}),us=d.createOscillator(),ai=d.createGain();us.frequency.value=.05+Ze*.021,ai.gain.value=.008,us.connect(ai),ai.connect(Q.gain),us.start(),nt.push({g:Q,os:vn})}Je=gn(2,0);let Ve=d.createBufferSource();Ve.buffer=Je,Ve.loop=!0,fe=d.createBiquadFilter(),fe.type="bandpass",fe.frequency.value=500,fe.Q.value=.7,ue=d.createGain(),ue.gain.value=0,Ve.connect(fe),fe.connect(ue),ue.connect(I),ue.connect(Z);let ht=d.createBiquadFilter();return ht.type="highpass",ht.frequency.value=4200,Te=d.createGain(),Te.gain.value=0,Ve.connect(ht),ht.connect(Te),Te.connect(I),Te.connect(Z),Ve.start(),!0}function Jt(De,Be,Pe){An=De,nt.forEach((Ve,ht)=>Ve.os.forEach(Ze=>Ze.frequency.setTargetAtTime(ot(De[ht]),Pe,Be)))}function he(De,Be,Pe){nt.forEach((Ve,ht)=>Ve.g.gain.setTargetAtTime(De[ht]||0,Pe,Be))}function Se(De,Be,Pe,Ve,ht,Ze,Q){if(!at||Ue||!(Be>0))return;let vn=Math.max(d.currentTime,Pe||0),us=ot(De),ai=Ve||1.6,Ji=ht||.006,hi=d.createGain();hi.gain.setValueAtTime(1e-4,vn),hi.gain.exponentialRampToValueAtTime(Be,vn+Ji),hi.gain.exponentialRampToValueAtTime(1e-4,vn+Ji+ai);let Wi=d.createBiquadFilter();Wi.type="lowpass",Wi.frequency.value=Math.min(9e3,us*(Ze||4)),Wi.Q.value=.3,Wi.connect(hi);let qn=d.createOscillator();qn.type=Q||"triangle",qn.frequency.value=us,qn.connect(Wi);let Ir=d.createOscillator(),te=d.createGain();Ir.type="sine",Ir.frequency.value=us*2,te.gain.value=.16,Ir.connect(te),te.connect(Wi);let lt=hi;if(d.createStereoPanner){let Ds=d.createStereoPanner();Ds.pan.value=Math.random()-.5,hi.connect(Ds),lt=Ds}let kn=d.createGain();kn.gain.value=.55,lt.connect(kn),kn.connect(I),lt.connect(Z),qn.start(vn),Ir.start(vn),qn.stop(vn+Ji+ai+.1),Ir.stop(vn+Ji+ai+.1)}function Ae(De,Be,Pe,Ve){if(!at||Ue||!(Be>0))return;let ht=Math.max(d.currentTime,Pe||0),Ze=d.createOscillator(),Q=d.createGain();Ze.type="sine",Ze.frequency.value=ot(De),Q.gain.setValueAtTime(1e-4,ht),Q.gain.exponentialRampToValueAtTime(Be,ht+.012),Q.gain.exponentialRampToValueAtTime(1e-4,ht+Ve),Ze.connect(Q),Q.connect(I),Ze.start(ht),Ze.stop(ht+Ve+.1)}function hn(De,Be,Pe,Ve,ht,Ze,Q){if(!at||Ue||!(De>0))return;let vn=Math.max(d.currentTime,Be||0),us=Q||.01,ai=d.createBufferSource(),Ji=d.createBiquadFilter(),hi=d.createGain();ai.buffer=Je,ai.loop=!0,Ji.type=Ve,Ji.frequency.value=ht,Ji.Q.value=Ze||.7,hi.gain.setValueAtTime(1e-4,vn),hi.gain.exponentialRampToValueAtTime(De,vn+us),hi.gain.exponentialRampToValueAtTime(1e-4,vn+us+Pe),ai.connect(Ji),Ji.connect(hi),hi.connect(I),hi.connect(Z),ai.start(vn),ai.stop(vn+us+Pe+.1)}function Gn(){if(Ue||!d&&!jn())return!1;if(d.state==="suspended"&&d.resume(),!at){at=!0,I.gain.setTargetAtTime(Nt(),d.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Gi(){return ve<=1?"Dm":ve===2?"As":ve===3?Pi[ut]:ve===4?"Cs":Is[Math.floor(Math.max(0,bi-1)/2)%4]}function rn(De){let Be=Wt%16;Be===0&&ve===5&&bi++;let Pe=Gi();(Pe!==xs||Ls)&&(xs=Pe,Ls=!1,Jt(ui[xs].pad,.012,De));let Ve=ui[xs],ht=1-ln;if(mr.length){let Ze=mr.shift();Se(Ze[0],Ze[1],De,Ze[2]),Ze[3]&&Se(Ze[3],Ze[1]*.5,De+vs,Ze[2])}else if(Ii>0&&ve<=2){Ii--;let Ze=v(Math.floor(en*ri.length)+[0,1,0,2][Js++%4]-1,0,ri.length-1);Se(ri[Ze],.05+.04*en,De,1.1)}if(ve===0)Be%8===0&&Math.random()<.5&&Se(Ve.toene[Math.floor(Math.random()*4)],.04,De,2.6);else if(ve===1)Be%8===0&&!Ii&&Math.random()<.5&&Se(Ve.toene[Math.floor(Math.random()*3)]-12,.04,De,2.4);else if(ve===2)Be%4===0&&Se(Be%8?69:57,.03+.05*Lt,De,.9),Be%8===0&&Ae(33,.08+.1*Lt,De,.8);else if(ve===3||ve===4){(Be===0||Be===8)&&Ae(Ve.pad[0]<34?Ve.pad[0]+12:Ve.pad[0],.12+.012*ut,De,1.4);let Ze=ve===4&&Ne>.5&&Tn>.2;if(Tn>.06?Ze||Be%2===0:Be%4===0&&Math.random()<.6){let Q=Js++;Se(Ve.toene[[0,1,2,3,2,1][Q%6]]+(ve===4&&Q%12>5?12:0),(.028+.03*Tn)*(1+.5*Ne),De,1)}ve===4&&Be%4===0&&Ae(36,.05+.12*Ne,De,.5)}else{(Be===0||Be===8||Be===14)&&Ae(Ve.pad[0]+12,(Be===14?.1:.16)*(.4+.6*ht),De,1.3),(Be===0||Be===8)&&Tn>.05&&Ae(31,.16*Math.min(1,Tn*2)*ht,De,.22);let Ze=Js++;if((Tn>.06?Be%2===0:Be%4===0)&&Se(Ve.toene[[0,2,1,3,2,1,3,2][Ze%8]]+(Ze%16>7?12:0),(.022+.03*Tn)*(.3+.7*ht),De,1.1),Be===0||Be===8){let Q=cs[xs];Q&&Se(Q[Math.max(0,bi-1)%2*2+(Be?1:0)],.05*(.5+.5*ht),De,2.6,.03,3)}}Wt++}function At(De,Be){if(Yn+=De,Yn>.15){Yn=0;let Pe=ve===0?240:ve===1?240+420*en:ve===2?700+500*Lt:ve===3?900+150*ut:ve===4?2100+1500*Ne:500+2900*(1-.75*ln),Ve=ve<=1?.6+.3*en:ve===2?.95:ve===3?.8+.04*ut:ve===4?1.1+.2*Ne:1.15-.45*ln;oe.frequency.setTargetAtTime(Pe+2400*Zt,Be,.4),he([.1,.085,.075,.065].map(ht=>ht*Ve),.6,Be)}for(Vi<Be-.5&&(Vi=Be+.02);Vi<Be+.14;)rn(Vi),Vi+=vs}function Gt(De,Be){let Pe=ve===4?x(.93,1,Ne):0;if(_i-=De,ve===5){if(It+=Vn,It>1e3&&_i<=0){It=0,Ce=(Ce+1)%Ut.length;let ht=1-.7*ln;Ae(Ut[Ce][0]+12,.12*ht,Be,1.8),Se(Ut[Ce][7]+12,.04*ht,Be,3,.08,3),Zt=Math.max(Zt,.25*ht)}}else It=0;ve===5||ve===3?(ni+=Vn,ni>130&&(ni=0,Se(An[2+[0,2,1,3,2,4,3,5][Si++%8]]+12,(.018+.03*Tn)*(1-.6*ln)*(ve===3?.7:1),Be,1.8,.02,3))):ni=0;let Ve=ve<=2?Ht:ve===3?ut>=5?$t:ut>=2?Kt:Ht:ve===4?bn:Ut[Ce];if(Ve!==An&&Jt(Ve,.015,Be),Yn+=De,Yn>.12){Yn=0;let ht=ve===2||ve===4?1:.72+.6*Tn,Ze=[.085,.075,.07,.06,.055,.05,.045,.04],Q=Ze.map(function(us,ai){let Ji=ve===0?ai<2?.5:0:ve===1?ai<2?.5+.3*en:v(en*7-(ai-2),0,1)*.9:ve===2?1+.15*Lt:ve===3?1+.05*ut:ve===4?(1.25+.35*Ne)*(1-.75*Pe):(1.2-.6*ln)*(ai>5?.8:1);return us*Ji*ht});he(Q,ve===4?.25:.4,Be);let vn=ve===0?200:ve===1?200+700*en:ve===2?950+400*Lt:ve===3?1100+170*ut:ve===4?(2400+2200*Ne)*(1-.6*Pe):600+2200*(1-.7*ln);oe.frequency.setTargetAtTime(vn*.6*(.8+.55*Tn)+1300*Zt,Be,ve===4?.2:.35),pe.gain.setTargetAtTime(ve===4?.3*Ne*(1-Pe):0,Be,.2),me.frequency.setTargetAtTime(5+5*Ne,Be,.3),Te.gain.setTargetAtTime(ve===4?.02*Ne*(1-Pe):ve===5?.005*(1-ln):0,Be,.3)}ve===4&&(be-=De,be<=0&&(be=.62-.36*Ne,Ae(33,(.06+.16*Ne)*(1-Pe),Be,.28))),ke-=De,ke<=0&&ve!==4&&ve!==2&&(ke=ve===5?2+Math.random()*3:3.5+Math.random()*4,Se(An[3+Math.floor(Math.random()*5)]+12,(ve===5?.028:.018)*(1-.5*ln),Be,3.2,.12,3))}return{start:Gn,laeuft:()=>at&&!Ue,aus:()=>Ue,schalte(){Ue=!Ue;try{sessionStorage.setItem("lw-ton",Ue?"aus":"an")}catch{}return Ue?(d&&I.gain.setTargetAtTime(0,d.currentTime,.15),at=!1):Gn(),!Ue},takt(De,Be,Pe,Ve,ht){if(!at||Ue)return;let Ze=d.currentTime;Math.abs((ht||0)-_t)>.02&&(_t=ht||0,un||I.gain.setTargetAtTime(Nt(),Ze,2.2)),ve=Ve?5:Be<W.ideen[0]?0:Be<W.ring[0]?1:Be<W.zuend?2:Be<W.linie?3:4,Be<W.loesungen-.02?ut=0:Be>=W.linie&&(ut=8),Be<W.ideen[0]?en=0:Be>=W.ring[0]&&(en=1),Ne=x(W.linie,_e,Be),Lt=x(W.ring[0],W.zuend,Be),ln=x(.84,.97,Be);let Q=Math.min(1,Math.abs(Pe)*9);if(Tn+=(Q-Tn)*(1-Math.exp(-De*4)),Zt*=Math.exp(-De*.55),ue.gain.setTargetAtTime(Q*(M?.06:.1),Ze,.12),fe.frequency.setTargetAtTime(350+Q*1500,Ze,.2),!Qt){let vn=document.querySelector(".lw-weg");Qt=Math.max(4e3,(vn?vn.offsetHeight:0)-innerHeight)}Vn=Pn<0?0:Math.abs(Be-Pn)*Qt,Pn=Be,M?At(De,Ze):Gt(De,Ze)},ereignis(De,Be){if(!at||Ue)return;let Pe=d.currentTime;if(M)if(De==="idee")en=v(Be,0,1);else if(De==="wunsch"){let Ve=v(Math.floor(en*ri.length),0,ri.length-1);hn(.05,Pe,.035,"bandpass",2600,1,.003),Se(ri[Ve],.095,Pe,2.2,.004),Se(ri[Ve]+7,.045,Pe+.09,2.2)}else if(De==="ring")Ls=!0,Se(69,.07,Pe,3,.05),Se(76,.04,Pe+.1,2.8,.05);else if(De==="enger")hn(.035,Pe,1,"bandpass",1400,.8,2.2);else if(De==="zuenden2")ve=3,ut=0,Wt=0,Vi=Pe+.03,Ls=!0,Ae(34,.42,Pe,2.4),Ae(46,.2,Pe,2),hn(.1,Pe,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((Ve,ht)=>Se(Ve,.07,Pe+.035*ht,3.4)),Zt=.4;else if(De==="muendung"){ut=Math.max(ut,Math.min(8,Be+1)),Ls=!0;let Ve=ui[Pi[ut]];Se(Ve.toene[3]+12,.055,Pe,2.6,.02),Ae(Ve.pad[0]<34?Ve.pad[0]+12:Ve.pad[0],.14,Pe,1.6)}else if(De==="bruch")ve=5,bi=0,Wt=0,Vi=Pe+.03,Ls=!0,Js=0,Ae(29,.5,Pe,3.2),Ae(41,.3,Pe,2.8),hn(.12,Pe,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((Ve,ht)=>Se(Ve,.075,Pe+.03*ht,4.2)),Zt=1;else if(De==="bahn")mr.length<4&&mr.push([[65,67,69,72,74,77,81][Be%7],.06,2.2]);else if(De==="werk"){let Ve=ui[xs];Ae(Ve.pad[0]+12,.25,Pe,2.2),hn(.05,Pe,2,"highpass",2500,.5,.25),Ve.toene.concat([Ve.toene[0]+12,Ve.toene[2]+12]).forEach((ht,Ze)=>Se(ht+12,.055,Pe+.04*Ze,3.6)),Zt=.5}else De==="welle"?mr.length<3&&mr.push([ui[xs].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):De==="zuenden"?(Se(74,.09,Pe,2.6),Se(81,.05,Pe+.12,2.4)):De==="funke"?(Se(62,.08,Pe,2.6),Se(69,.06,Pe+.14,2.6),Se(74,.05,Pe+.28,2.8)):De==="feld"?(Se(77,.04,Pe,2.4),Se(81,.03,Pe+.12,2.4)):De==="tipp"&&Se([72,74,77,79,81,84][Be%6],.018,Pe,.7);else if(De==="idee")en=v(Be,0,1);else if(De==="wunsch"){let Ve=Ln[v(Math.floor(en*Ln.length),0,Ln.length-1)];hn(.05,Pe,.035,"bandpass",2600,1,.003),Se(Ve,.09,Pe,2.6,.006,3),Se(Ve+7,.04,Pe+.08,2.4,.01,3),q.gain.setTargetAtTime(1.18,Pe,.03),q.gain.setTargetAtTime(1,Pe+.09,.22)}else De==="ring"?(Se(69,.05,Pe,3.6,.45,2.5),Se(76,.03,Pe+.1,3.4,.5,2.5)):De==="enger"?hn(.05,Pe,1,"bandpass",1400,.8,2.2):De==="zuenden2"?(Ae(26,.5,Pe,2.6),Ae(38,.3,Pe,2.2),hn(.14,Pe,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((Ve,ht)=>Se(Ve,.05,Pe+.02*ht,4,.15,2.5)),Zt=.5):De==="muendung"?(ut=Math.max(ut,Math.min(8,Be+1)),Se([62,64,66,69,71,74,76,78][Be%8],.055,Pe,3.2,.18,2.5),Ae(38,.1,Pe,1.6)):De==="bruch"?(ve=5,Ce=0,U=0,Ae(26,.6,Pe,3.6),Ae(38,.35,Pe,3.2),hn(.07,Pe,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Ve,ht)=>Se(Ve,.05,Pe+.015*ht,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(Ve=>Se(Ve[0],.075,Pe+Ve[1],Ve[2],.07,3.5)),Zt=1):De==="bahn"?(Ce=[0,2,1,3,0,2,3][Be%7],_i=2.5,It=0,Ae(Ut[Ce][0]+12,.16,Pe,2),hn(.03,Pe,1.2,"highpass",2200,.5,.15),Se([62,66,69,74,78,81,86][Be%7],.06,Pe,2.8,.05,3),Se(Ut[Ce][5]+12,.035,Pe+.12,2.6,.05,3),Zt=Math.max(Zt,.4)):De==="werk"?(Ce=0,_i=4,It=0,Ae(26,.42,Pe,3),Ae(38,.3,Pe,2.6),hn(.05,Pe,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Ve,ht)=>Se(Ve,.045,Pe+.015*ht,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(Ve=>Se(Ve[0],.06,Pe+Ve[1],Ve[2],.07,3.5)),Zt=.8):De==="welle"?Se(An[4+Math.floor(Math.random()*4)]+12,.035,Pe,2.6,.06,2.5):De==="zuenden"?(Se(74,.06,Pe,2.8,.02,3),Se(81,.03,Pe+.1,2.6,.02,3)):De==="funke"?(Se(62,.05,Pe,3,.05,3),Se(69,.04,Pe+.15,3,.05,3),Se(74,.035,Pe+.3,3,.05,3)):De==="feld"?(Se(74,.03,Pe,2.4,.03,3),Se(81,.02,Pe+.12,2.4,.03,3)):De==="tipp"&&Se([74,76,78,81,83,86][Be%6],.014,Pe,.7,.02,2.5)},ducke(De){un=De,d&&at&&I.gain.setTargetAtTime(Nt(),d.currentTime,De?.25:.8)},pegel(){if(!V)return 0;let De=new Float32Array(V.fftSize);V.getFloatTimeDomainData(De);let Be=0;for(let Pe=0;Pe<De.length;Pe++)Be+=De[Pe]*De[Pe];return Math.sqrt(Be/De.length)},zustand(){return d?d.state:"keiner"},leiser(){return _t},stille(De){Math.abs(De-it)<.01||(it=De,d&&at&&!un&&I.gain.setTargetAtTime(Nt(),d.currentTime,.6))},stilleWert(){return it}}}let nn=r==="p"||r==="q"?Ev(r):(function(l){let M=/^s[2-5]$/.test(l)?+l[1]:0,w=M>=2;w&&(l="s");let d=null,I,Z,V,q,oe=[],me,pe,ue=!1,fe=!1,Te=!1,Je=0,nt=0,Ue=0,at=0,un=1.5;try{ue=sessionStorage.getItem("lw-ton")==="aus"}catch{}let _t=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],it=l==="x"||l==="y",Qe=l==="v"||l==="w"||it,Nt=l==="z"||l==="zz",ot=l==="zz",ve=/^z[1-4]$/.test(l),en=ve?+l[1]:0,ut=l==="x"||Nt?"t":l==="y"?"w":ve?["t","u","w","v"][en-1]:l,Ne=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:ut==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:ut==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:ut==="t"?[_t[2],_t[3],_t[0],_t[1]]:ut==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:_t,Lt=ut==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:ut==="u"||ut==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],ln=ut==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:ut==="u"||ut==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],Tn=ut==="t"?41:ut==="w"?40:38,Yn=ut==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:ut==="u"||ut==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Zt=1,gn=0,ui=null,Pi=-1,Is=null,cs=null,ri=0,vs=l==="s"||l==="t"||l==="u"||Qe||Nt||ve,Vi=l==="r"||vs,Wt=1,xs=.55,Ls=0,Ii=()=>ue||Te?0:xs*(1-.8*Je)*(1-.85*Ls)*(1-.75*ri),Js={};function bi(h,p){let f=h+"/"+(p||0);if(Js[f])return Js[f];let b=Math.floor(d.sampleRate*h),S=Js[f]=d.createBuffer(2,b,d.sampleRate);for(let T=0;T<2;T++){let C=S.getChannelData(T);for(let N=0;N<b;N++)C[N]=(Math.random()*2-1)*(p?Math.pow(1-N/b,p):1)}return S}function mr(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;d=(function(){try{return new h(c?{latencyHint:"playback"}:{})}catch{return new h}})(),I=d.createGain(),I.gain.value=0;let p=d.createDynamicsCompressor();p.threshold.value=-16,p.ratio.value=4,p.attack.value=.01,p.release.value=.3,q=d.createAnalyser(),q.fftSize=1024,I.connect(p),p.connect(q),q.connect(d.destination),V=d.createConvolver(),V.buffer=bi(c?2.4:3.8,2.6);let f=d.createGain();f.gain.value=.6,V.connect(f),f.connect(I),Z=d.createBiquadFilter(),Z.type="lowpass",Z.frequency.value=230,Z.Q.value=.5,Z.connect(I),Z.connect(V),Ne[0].forEach(function(S,T){let C=d.createGain();C.gain.value=0,C.connect(Z);let N=[-7,6].map(function($){let J=d.createOscillator();return J.type="sawtooth",J.frequency.value=S,J.detune.value=$+(T-2)*1.5,J.connect(C),J.start(),J}),H=d.createOscillator(),G=d.createGain();H.frequency.value=.05+T*.023,G.gain.value=.012,H.connect(G),G.connect(C.gain),H.start(),oe.push({g:C,os:N})});let b=d.createBufferSource();return b.buffer=bi(2,0),b.loop=!0,pe=d.createBiquadFilter(),pe.type="bandpass",pe.frequency.value=500,pe.Q.value=.7,me=d.createGain(),me.gain.value=0,b.connect(pe),pe.connect(me),me.connect(I),me.connect(V),b.start(),ui=bi(.05,1.5),Vi&&(Is=bi(.3,2),cs=bi(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(S=>bi(S[0],S[1])),!0}function Ht(h,p,f,b,S){if(!fe||ue)return;let T=d.currentTime+(f||0),C=b||2.4;h*=Wt;let N=d.createGain();N.gain.setValueAtTime(0,T),N.gain.linearRampToValueAtTime(p,T+.008),N.gain.exponentialRampToValueAtTime(1e-4,T+C);let H=d.createOscillator();H.type="sine",H.frequency.value=h,H.connect(N);let G=d.createOscillator(),$=d.createGain();G.type="sine",G.frequency.value=h*2.76,$.gain.value=.22,G.connect($),$.connect(N);let J=N;S&&(J=d.createGain(),N.connect(J),S.push({g:J,von:T,bis:T+C}));let k=J;if(d.createStereoPanner){let je=d.createStereoPanner();je.pan.value=Math.random()*1.4-.7,J.connect(je),k=je}let Re=d.createGain();Re.gain.value=.45,k.connect(Re),Re.connect(I),k.connect(V),H.start(T),G.start(T),H.stop(T+C+.1),G.stop(T+C+.1)}function Kt(h,p){if(!fe||ue)return;let f=d.currentTime;Ht(h,p,0,1.1),h<900&&Ht(h*2,p*.5,0,.8);let b=d.createBufferSource(),S=d.createBiquadFilter(),T=d.createGain();b.buffer=ui,S.type="bandpass",S.frequency.value=2600,S.Q.value=1,T.gain.setValueAtTime(p*1.1,f),T.gain.exponentialRampToValueAtTime(1e-4,f+.04),b.connect(S),S.connect(T),T.connect(I),b.start(f)}let $t=h=>440*Math.pow(2,(h-69)/12)*Wt,bn=h=>Math.max(d.currentTime,h||0),Ut=ve?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][en-1]:ut==="v"?[43,40,36,38]:ut==="w"?[45,49,50,52]:ut==="t"?[41,36,38,34]:ut==="u"?[38,36,43,45]:[38,34,41,36],Ln=[38,41,43,45],Ce=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],U=60/(ve?[92,100,112,76][en-1]:ut==="u"?104:ut==="w"?80:92)/2,be=0,ke=0,Pn=0,Qt=0,Vn=0,It=0,ni=0,Si=-1,_i=0,An=0,jn=0,Jt=0,he=0,Se=-1,Ae=-1,hn=0,Gn=0,Gi=0,rn=0,At=0,Gt=0,De=0,Be=0,Pe=0,Ve=[],ht=!1;function Ze(h,p){Ue=h;let f=bn(p);oe.forEach((b,S)=>b.os.forEach(function(T){T.frequency.cancelScheduledValues(f),T.frequency.setTargetAtTime(Ne[h][S]*Wt,f,.04)}))}function Q(h,p,f,b,S,T){if(Ve.length>40){let je=d?d.currentTime:0;Ve=Ve.filter(Vt=>Vt.bis>je)}if(!fe||ue||!(p>0))return;p*=2.8;let C=bn(f),N=$t(h),H=S||.07,G=Math.max(.2,b||1.2),$=d.createGain();$.gain.setValueAtTime(1e-4,C),$.gain.linearRampToValueAtTime(p,C+H),$.gain.setTargetAtTime(p*.7,C+H,.35),$.gain.setTargetAtTime(1e-4,C+G,.18);let J=d.createBiquadFilter();J.type="lowpass",J.Q.value=.4,J.frequency.value=Math.min(T?3200:2400,N*(T||3.2)),J.connect($),[[N,"sawtooth",.5],[N,"triangle",.6],[N/2,"triangle",.45]].forEach(function(je){let Vt=d.createOscillator(),dn=d.createGain();Vt.type=je[1],Vt.frequency.value=je[0],dn.gain.value=je[2],Vt.connect(dn),dn.connect(J),Vt.start(C),Vt.stop(C+G+1.3)});let k=d.createGain();$.connect(k),Ve.push({g:k,von:C,bis:C+G+1.4});let Re=d.createGain();Re.gain.value=.5,k.connect(Re),Re.connect(I),k.connect(V)}function vn(h){Ve.forEach(p=>{p.bis>h&&p.g.gain.setTargetAtTime(0,h,.045)}),Ve=[]}let us=c?.45:.25,ai=[],Ji=0,hi=-9;function Wi(h,p,f){if(!(p<d.currentTime+.03)&&(ai.push({g:h,von:p,bis:f}),ai.length>120)){let b=d.currentTime;ai=ai.filter(S=>S.von>b)}}function qn(h){ai.forEach(function(p){p.von>h+.012&&(p.g.gain.cancelScheduledValues(h),p.g.gain.setValueAtTime(0,h))}),ai=[],Ve=Ve.filter(function(p){return p.von>h+.012?(p.g.gain.cancelScheduledValues(h),p.g.gain.setValueAtTime(0,h),!1):!0})}function Ir(h){for(rn<h-.5&&(rn=h+.02);rn<h-.06;)At%8===0&&(At>>3)%4===0&&Gt++,At++,rn+=U;for(;rn<h+us;)(ve?F1:Nt?A1:it?w1:Qe?M1:l==="t"?g1:l==="u"?x1:w?V1:d1)(rn),rn+=U}function te(h,p,f){if(!fe||ue||!(p>0))return;p*=1.3;let b=bn(f),S=$t(h),T=d.createOscillator(),C=d.createOscillator(),N=d.createGain(),H=d.createGain();T.type="sine",T.frequency.value=S,C.type="sine",C.frequency.value=S*2,N.gain.value=.5,C.connect(N),N.connect(H),T.connect(H),H.gain.setValueAtTime(1e-4,b),H.gain.exponentialRampToValueAtTime(p,b+.005),H.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let G=d.createGain();G.gain.value=.4,H.connect(I),H.connect(G),G.connect(V),T.start(b),C.start(b),T.stop(b+1.2),C.stop(b+1.2);let $=d.createBufferSource(),J=d.createBiquadFilter(),k=d.createGain();$.buffer=Is,J.type="lowpass",J.frequency.value=260,J.Q.value=.7,k.gain.setValueAtTime(p*1.2,b),k.gain.exponentialRampToValueAtTime(1e-4,b+.22),$.connect(J),J.connect(k),k.connect(I),$.start(b),Wi(H,b,b+1.2),Wi(k,b,b+.3)}function lt(h,p,f){if(!fe||ue||!(p>0))return;p*=2.6;let b=bn(f),S=$t(h),T=d.createGain(),C=d.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(p,b+.01),T.gain.exponentialRampToValueAtTime(1e-4,b+.24),C.type="lowpass",C.frequency.value=1e3,C.Q.value=.5,C.connect(T),[[S,.6],[S*2,.3]].forEach(function(H){let G=d.createOscillator(),$=d.createGain();G.type="sawtooth",G.frequency.value=H[0],$.gain.value=H[1],G.connect($),$.connect(C),G.start(b),G.stop(b+.3)});let N=d.createGain();N.gain.value=.6,T.connect(N),N.connect(I),T.connect(V),Wi(T,b,b+.3)}function kn(h,p){if(!fe||ue||!(h>0))return;let f=bn(p),b=d.createBufferSource(),S=d.createBiquadFilter(),T=d.createGain();b.buffer=ui,S.type="bandpass",S.frequency.value=1500,S.Q.value=.6,T.gain.setValueAtTime(h,f),T.gain.exponentialRampToValueAtTime(1e-4,f+.045),b.connect(S),S.connect(T),T.connect(I),T.connect(V),b.start(f),Wi(T,f,f+.1)}function Ds(h,p,f){if(!fe||ue)return;let b=bn(p),S=d.createBufferSource(),T=d.createBiquadFilter(),C=d.createGain();S.buffer=cs,S.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(h,b+f),C.gain.exponentialRampToValueAtTime(1e-4,b+f+.08),S.connect(T),T.connect(C),C.connect(I),C.connect(V),S.start(b),S.stop(b+f+.2)}function es(h,p,f,b,S,T,C){(C||Ce)[h].forEach(function(N){Q(N[0],b,p+N[1]*f,N[2]*f*.95),T&&Q(N[0]-12,b*.55,p+N[1]*f,N[2]*f*.95,.06,4.2),S&&Ht($t(N[0]+12)/Wt,b*.5,Math.max(0,p+N[1]*f-d.currentTime),2.2,Ve)})}function h1(h,p,f,b,S,T){if(!_i){let J=document.querySelector(".lw-weg");_i=Math.max(4e3,(J?J.offsetHeight:0)-innerHeight)}let C=Si<0?0:p-Si,N=Math.abs(C)*_i,H=C>0;Si=p,ni=p,be=b?5:p<W.ideen[0]?0:p<W.ring[0]?1:p<W.zuend?2:p<W.linie?3:4,p<W.loesungen-.02?ke=0:p>=W.linie&&(ke=8),p<W.ideen[0]?gn=0:p>=W.ring[0]&&(gn=1),Pn=be===4?v((p-W.linie)/(_e-W.linie),0,1):0,Qt=x(.84,.97,p),Vn+=(T-Vn)*(1-Math.exp(-h*4));let G=Math.min(1,Vn*1.6);It+=(G-It)*(1-Math.exp(-h*(G>It?5:.7))),vs&&S<De&&(It=Math.max(It,.7));let $=be===4&&!vs?x(.93,.985,Pn):0;(Math.abs($-ri)>.03||$===0!=(ri===0))&&(ri=$,Te||I.gain.setTargetAtTime(Ii(),S,.08)),w&&k1(h,S,T),l==="r"?f1(N,H,S):Ir(S)}function f1(h,p,f){if(be===0||be===2)Ue!==0&&f>Gn&&Ze(0),hn=0;else if(be===1){let S=Math.min(3,Math.floor(gn*4));S!==hn&&(hn=S,Ze(S),p&&(Q(Ut[S]+12,.05,0,2.8,.25),te(Ut[S],.12)))}let b=-1;if(be===4&&Pn<.93&&(b=Math.min(31,Math.floor(Pn/.93*32))),b!==Se){if(b>=0&&p&&f-he>.05){he=f;let S=b>>3;S!==Ae&&(Ae=S,Ze([0,2,1,0][S]),Q([69,72,74,76][S],.06+.012*S,0,2.4,.12),te(Ln[S],.22+.06*S)),lt(Ln[S]+(b%2?12:0),(.05+.05*Pn)*(b%4===0?1.3:1)),b%4===2&&te(Ln[S],.08+.12*Pn),b===26&&Ds(.05,0,1.2)}Se=b}if(be!==4&&(Ae=-1),(be===3||be===5)&&f>Gn){An+=h;let S=be===3?115:95*(1+1.5*Qt);if(An>=S&&(An=0,f-he>.07)){he=f;let T=jn%16,C=1-.65*Qt;be===5&&T===0&&jn>0&&(Jt=(Jt+1)%4,Ze(Jt),te(Ut[Jt],.2*C),Qt<.3&&f-Gi>1.7&&(Gi=f,es(Jt,f+.02,.36,.06,!1))),lt(Ut[Ue]+[0,12,7,12][T%4],be===3?.03+.03*Vn:(.035+.045*Vn)*C),jn++}}else An=0}function d1(h){let p=At%8,f=(At>>3)%4;p===0&&f===0&&Gt++;let b=be===0||be===2||be===4&&Pn>.55,S=b?0:f,T=Ut[S],C=It,N=1-.7*Qt;if(p===0&&S!==Ue&&Ze(S,h),be===0)p===0&&te(38,.04,h);else if(be===1)p===0&&(te(T,.07+.1*C,h),Q(T+12,.023+.016*gn,h,U*7,.3)),C>.12&&lt(T+(p%2?12:0),.02+.035*C,h);else if(be===2){let H=x(W.ring[0],W.zuend,ni);p%2===0&&te(p%4?45:38,.06+.2*H,h),lt(38+(p%2?12:0),.03+.05*H,h),p===0&&Q(57,.04+.03*H,h,U*7,.2)}else if(be===3)p===0?te(T,.16+.1*C,h):p===4&&te(T,.07+.06*C,h),lt(T+(p%2?12:0),.03+.04*C,h),p===0&&ke>=[1,3,5,7][f]&&es(f,h,U*2,.05+.03*C+.004*ke,ke>=7);else if(be===4){let H=Pn;if(ri<.5){p===0||p===4||H>.5&&(p===3||p===6)?te(T,(p===0?.2:.12)+.14*H,h):H>.72&&te(38,.05+.5*(H-.72),h),H>.84&&te(38,.04+.45*(H-.72),h+U/2),lt(T+(p%2?12:0),.045+.05*H,h),H>.3&&(kn(.012+.035*H,h),kn(.008+.025*H,h+U/2));let G=Math.min(3,Math.floor(H*4));if(G!==Ae||p===0&&h-Pe>U*3.5){let $=G!==Ae;Ae=G,Pe=h,Q([69,72,74,76][G],.06+.04*H,h,U*($&&p?5:7.5),.1),G===3&&(Q(64,.05,h,U*7.5,.12),Q(57,.05,h,U*7.5,.12))}}}else{let H=(.25+.75*C)*N,G=[.4,0,0,.16,.28,0,.2,0][p],$=Gt===1&&ht,J=Math.abs(h-hi)>.05;G&&J&&(Qt<.6||p===0)&&te(T,G*H,h),$&&p===0&&te(T-12,.19*H,h),Qt<.6&&J&&lt(T+(p%2?12:0),(.03+.05*C)*N,h),p===0&&(Gt%2===1&&Qt<.5?es(f,h,U*2,(.05+.05*C)*N,!0,$):Q(T+24,(.035+.02*C)*N,h,U*7.5,.25)),Gt%2===0&&(p===2||p===5)&&Qt<.6&&Ht(Lt[4+At*3%6],.03*H,Math.max(0,h-d.currentTime),2)}be!==4&&(Ae=-1),At++}let Lr=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Ro=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],p1=[69,67,74,76],m1=[[66,67,71,74],[69,72,74,76]],su=[0,7,12,0,7,12,0,7],Md=[1.4,.8,.85,1.25,.8,.85,1.25,.8],ru=0;function bd(h){let p=Math.max(h,rn);for(;p-U>h+.01;)p-=U;if(p-Be>U*.9){Be=p;let f=Ut[Ue]||Ut[0];te(f>46?f-12:f,.14,p),lt(f+12,.07,p)}}function _s(h,p){let f=d.createBufferSource(),b=d.createBiquadFilter(),S=d.createGain();f.buffer=bi(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,S.gain.setValueAtTime(1e-4,h),S.gain.exponentialRampToValueAtTime(p,h+.03),S.gain.exponentialRampToValueAtTime(1e-4,h+1.25),f.connect(b),b.connect(S),S.connect(I),S.connect(V),f.start(h)}function g1(h){let p=At%8,f=(At>>3)%4;p===0&&f===0&&Gt++,Wt!==1&&be!==5&&p===0&&(Wt=1,Ue=-1);let b=be===0||be===2?0:be===4&&Pn>.55?1:f,S=Ut[b],T=It,C=1-.7*Qt;if(p===0&&b!==Ue&&Ze(b,h),be===0)p===0&&te(41,.04,h);else if(be===1)p===0&&(te(S,.07+.1*T,h),Q(S+12,.023+.016*gn,h,U*7,.3),Q(S+19,.011+.01*gn,h,U*7,.4)),T>.12&&lt(S+(p%2?12:0),.02+.035*T,h);else if(be===2){let N=x(W.ring[0],W.zuend,ni);p%2===0&&te(p%4?36:41,.06+.2*N,h),lt(41+(p%2?12:0),.03+.05*N,h),p===0&&Q(60,.04+.03*N,h,U*7,.2)}else if(be===3)p===0?te(S,.16+.1*T,h):p===4&&te(S,.07+.06*T,h),lt(S+[0,12,7,12][p%4],.03+.04*T,h),p===0&&ke>=[1,3,5,7][f]&&es(f,h,U*2,.05+.03*T+.004*ke,ke>=7,!1,Lr);else if(be===4){let N=Pn;p===0||p===4||N>.5&&(p===3||p===6)?te(S,(p===0?.2:.12)+.14*N,h):N>.72&&te(36,.05+.5*(N-.72),h),N>.84&&te(36,.04+.45*(N-.72),h+U/2),lt(S+(p%2?12:0),.045+.05*N,h),N>.3&&(kn(.012+.035*N,h),kn(.008+.025*N,h+U/2));let H=Math.min(3,Math.floor(N*4));if(H!==Ae||p===0&&h-Pe>U*3.5){let G=H!==Ae;Ae=H,Pe=h,Q([67,72,74,76][H],.06+.04*N,h,U*(G&&p?5:7.5),.1),H===3&&(Q(72,.042,h,U*7.5,.12),Q(67,.042,h,U*7.5,.12),Q(60,.036,h,U*7.5,.12))}}else{let N=(.25+.75*T)*C,H=[.42,0,0,.14,.28,0,.2,.1][p],G=Gt===1&&ht,$=Gt%2===1;H&&(Qt<.6||p===0)&&te(S,H*N,h),G&&p===0&&te(S-12,.19*N,h),Qt<.6&&lt(S+[0,12,7,12][p%4],(.03+.05*T)*C,h),p===0&&(Qt<.5?(Q(S+12,(.026+.02*T)*C,h,U*7.5,.2,4.5),es(f,h,U*2,(.05+.05*T)*C,$||G,!$||G,$?Lr:Ro)):Q(S+24,(.035+.02*T)*C,h,U*7.5,.25))}be!==4&&(Ae=-1),At++}function v1(h,p,f){let b=U*2;if(h==="ring")Q(48,.05,0,3.2,.3),Q(55,.04,0,3.2,.3),te(48,.22);else if(h==="muendung")ke=Math.max(ke,Math.min(8,p+1)),bd(f);else if(h==="zuenden2")Wt=1,qn(f),ke=0,be=3,At=0,rn=f+.03,te(29,.28),es(0,f+.04,b,.08,!0,!1,Lr);else if(h==="bruch"){let S=f+2*b;Wt=1,qn(f),vn(f),be=5,At=0,Gt=0,ht=!0,rn=S,It=Math.max(It,.8),De=S+8*b,Ae=-1,ri=0,Te||I.gain.setTargetAtTime(Ii(),f,.015),Ze(0,f),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>Q(T[0],T[1],f+.015,b*2.3,.045,T[2])),te(41,.3,f+.015),te(41,.15,f+b),lt(41,.07,f+b),te(48,.2,f+1.5*b),lt(48,.08,f+1.5*b),te(48,.25,f+1.75*b),lt(53,.09,f+1.75*b),Ds(.035,f+.9*b,1.05*b)}else if(h==="werk"){let S=f+2*b;qn(f),vn(f),Wt=p?Math.pow(2,2/12):1,At=0,Gt=0,ht=!0,rn=S,It=Math.max(It,.7),De=S+8*b,Ze(0,f),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>Q(T[0],T[1],f+.012,b*2.2,.04,T[2])),te(41,.4,f+.012),te(29,.2,f+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>Ht($t(T[0])/Wt,T[1],.015,4.5)),_s(f,.06),te(36,.14,f+b),te(36,.19,f+1.5*b),lt(48,.07,f+1.5*b),te(36,.25,f+1.75*b),lt(48,.09,f+1.75*b),Ds(.03,f+.9*b,1.05*b)}}function x1(h){let p=At%8,f=(At>>3)%4;p===0&&f===0&&Gt++;let b=be===0||be===2||be===4&&Pn>.55,S=b?0:f,T=Ut[S],C=It,N=1-.7*Qt,H=p===0||p===3||p===6;if(p===0&&S!==Ue&&Ze(S,h),be===0)p===0&&te(38,.04,h);else if(be===1)p===0&&(te(T,.07+.1*C,h),Q(T+12,.022+.015*gn,h,U*7,.3),Q(T+19,.013+.012*gn,h,U*7,.4)),C>.12&&ca(T,.018+.03*C,h,p);else if(be===2){let G=x(W.ring[0],W.zuend,ni);H&&te(38,.06+.2*G,h),ca(38,.03+.045*G,h,p),p===0&&(Q(57,.04+.03*G,h,U*7,.2),Q(50,.03+.02*G,h,U*7,.2))}else if(be===3){if(p===0?te(T,.16+.1*C,h):H&&te(T,.06+.06*C,h),ca(T,.028+.038*C,h,p,ke>=5),p===0&&ke>=[1,3,5,7][f]){let G=p1[f];Q(G,.045+.03*C+.004*ke,h,U*7.5,.2,4),Q(G-12,.03+.015*C,h,U*7.5,.25,4),ke>=7&&Ht($t(G+12)/Wt,.03,Math.max(0,h-d.currentTime),2.6,Ve)}}else if(be===4){let G=Pn;H?te(T,(p===0?.2:.11)+.14*G,h):G>.72&&te(38,.05+.5*(G-.72),h),G>.84&&te(38,.04+.45*(G-.72),h+U/2),ca(T,.04+.045*G,h,p,G>.4),G>.3&&(kn(.012+.035*G,h),kn(.008+.025*G,h+U/2));let $=Math.min(3,Math.floor(G*4));if($!==Ae||p===0&&h-Pe>U*3.5){let J=$!==Ae;Ae=$,Pe=h,Q([69,71,74,76][$],.06+.04*G,h,U*(J&&p?5:7.5),.1),$===3&&(Q(69,.05,h,U*7.5,.12),Q(62,.05,h,U*7.5,.12))}}else{let G=(.25+.75*C)*N,$=[.44,0,0,.24,0,0,.3,0][p],J=Gt===1&&ht,k=J||ru>0;if($&&(Qt<.6||p===0)&&te(T,$*G,h),p===0&&(J||C>.5)&&te(T-12,.17*G,h),Qt<.6&&(ca(T,(.03+.045*C)*N,h,p,k||C>.35),C>.3&&p%2&&kn(.008+.02*C,h)),p===0){let Re=m1[(Gt+1)%2][f],je=(.05+.045*C)*N;Qt<.5?(Q(Re,je,h,U*7.6,.16,4),Q(Re-12,je*.6,h,U*7.6,.2,4.2),Q(T+12,je*.5,h,U*7.6,.25,4.5),(k||Gt%2===0)&&Ht($t(Re+12)/Wt,je*.5,Math.max(0,h-d.currentTime),3,Ve)):Q(T+24,(.035+.02*C)*N,h,U*7.5,.25)}}be!==4&&(Ae=-1),At++}function _1(h,p,f){let b=U*2;if(h==="ring")Q(45,.05,0,3.2,.3),Q(52,.04,0,3.2,.3),te(45,.22);else if(h==="muendung")ke=Math.max(ke,Math.min(8,p+1)),bd(f);else if(h==="zuenden2")qn(f),ke=0,be=3,At=0,rn=f+.03,ru=0,te(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(S=>Q(S[0],S[1],f+.04,b*3.4,.08,4));else if(h==="bruch"){let S=f+2*b;qn(f),vn(f),be=5,At=0,Gt=0,ht=!0,ru=0,rn=S,It=Math.max(It,.8),De=S+8*b,Ae=-1,ri=0,Te||I.gain.setTargetAtTime(Ii(),f,.015),Ze(0,f),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>Q(T[0],T[1],f+.015,b*2.3,.045,T[2])),te(38,.3,f+.015),lt(50,.06,f+b),lt(57,.075,f+1.5*b),lt(62,.09,f+1.75*b),kn(.03,f+1.5*b),kn(.04,f+1.75*b),Ds(.035,f+.9*b,1.05*b)}else if(h==="werk"){let S=f+2*b;qn(f),vn(f),At=0,Gt=0,ht=!0,ru=p?1:0,rn=S,It=Math.max(It,.7),De=S+8*b,Ze(0,f),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>Q(T[0],T[1],f+.012,b*2.6,.03,T[2])),te(38,.42,f+.012),te(26,.24,f+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>Ht($t(T[0])/Wt,T[1],.015,5)),_s(f,.055),kn(.025,f+1.5*b),kn(.035,f+1.75*b),Ds(.03,f+.8*b,1.15*b)}}let ei=Qe?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;ei&&!ei.episch&&(ei.episch=ei.sanft);let Sd=W.werk1[0]+.68*(W.werk1[1]-W.werk1[0]),wd=W.werk2[0]+.68*(W.werk2[1]-W.werk2[0]),Un=0,Li=h=>h>46?h-12:h,y1=h=>h.map(p=>[p[0]-12,p[1],p[2]]);function Ed(){let h=ni;if(h<W.werk1[0]-.01?Un=0:h>W.werk2[1]+.012?Un=2:h>W.werk1[1]+.012?Un=h<W.werk2[0]-.01?1:Math.max(1,Un):Un=Math.min(1,Un),be<2)return{m:be,e:0};if(be<4)return{m:2,e:0};if(be===4)return{m:3,e:Pn,halt:Pn>.86};if(Un===0){let p=v((h-_e)/(Sd-_e),0,1);return{m:4,e:.4+.6*p,halt:p>.9}}if(Un===1){let p=v((h-W.werk1[2])/(wd-W.werk1[2]),0,1);return p>.08?{m:4,e:.4+.56*p,halt:p>.82}:{m:5,e:0}}return{m:5,e:0}}function hs(h,p,f,b){if(Ve.length>60){let J=d?d.currentTime:0;Ve=Ve.filter(k=>k.bis>J)}if(!fe||ue||!(p>0))return;p*=2.2;let S=bn(f),T=$t(h),C=Math.max(.3,b||1.2),N=d.createGain(),H=d.createBiquadFilter();N.gain.setValueAtTime(1e-4,S),N.gain.linearRampToValueAtTime(p,S+.014),N.gain.setTargetAtTime(p*.28,S+.014,.32),N.gain.setTargetAtTime(1e-4,S+C,.22),H.type="lowpass",H.Q.value=.3,H.frequency.value=Math.min(1900,T*3.6),H.connect(N),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(J){let k=d.createOscillator(),Re=d.createGain();k.type=J[1],k.frequency.value=J[0],Re.gain.value=J[2],k.connect(Re),Re.connect(H),k.start(S),k.stop(S+C+1.4)});let G=d.createGain();N.connect(G),Ve.push({g:G,von:S,bis:S+C+1.4});let $=d.createGain();$.gain.value=.55,G.connect($),$.connect(I),G.connect(V)}function ys(h,p,f,b,S,T,C){let N=U*2;h.forEach(function(H){let G=p+H[1]*N,$=H[2]*N*.95;b===1?hs(H[0],f,G,$+.4):Q(H[0],f,G,$,.07,C),S&&Q(H[0]-12,f*S,G,$,.06,4.2),T&&Ht($t(H[0]+12)/Wt,f*T,Math.max(0,G-d.currentTime),2.2,Ve)})}function M1(h){let p=At%8,f=(At>>3)%8,b=f%4;p===0&&f===0&&Gt++;let S=Ed(),T=It,C=1-.7*Qt,N=l==="v",H=be===5?ei.hub:1;Wt!==H&&p===0&&(Wt=H,Ue=-1);let G=S.m<2?0:S.halt?ei.dom:(S.m===4||S.m===3&&S.e>.6?ei.epischF:ei.sanftF)[b],$=Ut[G],J=Li($);if(p===0&&G!==Ue&&Ze(G,h),p===0){let k=S.m<2?1:S.m===2?.85:S.m===3?.9+.25*S.e:S.m===4?.6+.55*S.e:.42;Math.abs(k-Zt)>.04&&(Zt=k,ds(S.m===5?.5:1.1))}if(S.m===0)p===0&&te(J,.04,h);else if(S.m===1)p===0&&(te(J,.06+.08*T,h),Q($+12,.02+.014*gn,h,U*7,.3),Q($+19,.01+.01*gn,h,U*7,.4));else if(S.m===2||S.m===5){let k=S.m===2&&be===3,Re=S.m===5?.5*C:be===2?1.1:.74+.035*ke,je=(.5+.5*T)*Re;p===0&&(Q($+12,.022*je,h,U*7.6,.3,3.6),k&&te(J,(.05+.07*T)*Re,h),N?ys(ei.sanft[f],h,(.044+.03*T)*Re,0,0,k&&ke>=4?.4:0,3.2):ys(ei.sanft[f],h,(.052+.03*T)*Re,1,0,0)),N?(T>.1||k)&&lt($+[0,7,12,7,12,7,12,7][p],(.012+.028*T)*Re,h):(p%2===0&&ei.tasten[G].forEach(Vt=>hs(Vt,(.014+.012*T)*Re*(p===0?1.2:.85),h,U*1.8)),k&&ke>=4&&T>.1&&lt($+(p%2?12:0),(.008+.02*T)*Re,h))}else if(S.m===3){let k=S.e,Re=(.5+.5*T)*(1.15+.5*k),je=1-x(.15,.55,k);p===0||p===4||k>.6&&(p===3||p===6)?te(J,((p===0?.1:.06)+.16*k)*Re,h):S.halt&&te(J,(.05+.5*(k-.72))*Re,h),k>.93&&te(J,(.04+.45*(k-.72))*Re,h+U/2),lt($+(p%2?12:0),(.028+.06*k)*Re,h),k>.5&&(kn((.008+.03*k)*Re,h),k>.8&&kn((.006+.02*k)*Re,h+U/2)),!N&&p%2===0&&!S.halt&&ei.tasten[G].forEach(Vt=>hs(Vt,.02*Re*(p===0?1.2:.85),h,U*1.8)),p===0&&(Q($+12,(.03+.03*k)*Re,h,U*7.6,.25,4),S.halt?ei.halt.forEach((Vt,dn)=>Q(Vt,(.045+.04*k)*Re*(dn===2?1:.8),h,U*7.6,.1)):N?(je>.05&&ys(ei.sanft[f],h,(.04+.025*T)*je,0,0,0,3.2),k>.6?ys(ei.episch[b],h,(.03+.05*k)*Re,0,.5,0):k>.3?ys(y1(ei.episch[b%2]),h,(.036+.04*k)*Re,0,0,0,4):b%2===0&&ys([[50,0,1],[55,1,3]],h,(.034+.03*k)*Re,0,0,0,4)):(ys(ei.sanft[f],h,.056*Re,1,0,0),k>.45?ys(ei.sanft[f],h,(.02+.05*k)*Re,0,k>.7?.5:0,0):k>.12&&ys([[ei.sanft[f][0][0]-12,0,2]],h,(.03+.03*k)*Re,0,0,0,4)))}else{let k=S.e,Re=Gt===1&&ht,je=(.3+.7*T)*(.6+k),Vt=[1,0,0,k>.45?.45:0,.6,0,k>.45?.5:0,k>.7?.3:0][p];S.halt?(te(J,(p===0?.2:.06+.3*(k-.5))*je,h),k>.93&&te(J,(.05+.3*(k-.5))*je,h+U/2)):Vt&&te(J,.34*Vt*je,h),p===0&&(Re||k>.7)&&J-12>=28&&te(J-12,.16*je,h),lt($+(p%2?12:0),(.03+.05*k)*je,h),k>.55&&lt($+12+[0,7,12,7][p%4],(.018+.03*k)*je,h),k>.8&&lt($+(p%2?0:12),(.02+.03*k)*je,h+U/2),k>.6&&(p%2&&kn((.01+.03*k)*je,h),k>.85&&kn((.008+.02*k)*je,h+U/2)),!N&&p%2===0&&ei.tasten[G].forEach(dn=>hs(dn,.02*je,h,U*1.8)),p===0&&(Q($+12,(.026+.02*k)*je,h,U*7.6,.2,4.5),S.halt?ei.halt.forEach((dn,Di)=>{Q(dn,(.045+.035*k)*je,h,U*7.6,.1),Di===2&&Q(dn+12,(.03+.03*k)*je,h,U*7.6,.1)}):ys(ei.episch[f],h,(.05+.05*k)*je,0,Re||k>.5?.55:0,Re||k>.66?.5:0))}At++}function b1(h,p,f){let b=U*2,S=ei.klang,T=Li(Ut[0]);h==="ring"?(qn(f),vn(f),At=0,Gt=0,rn=f+.03,Ze(0,f),ei.tasten&&S.slice(0,6).forEach((C,N)=>hs(C,.034,f+.03+N*.09,3)),S.slice(0,6).forEach((C,N)=>Q(C,(.06-.004*N)*(ei.tasten?.6:1),f+.02+N*.06,b*4.5,.35,3.8)),te(T,.28,f+.02)):h==="muendung"?(ke=Math.max(ke,Math.min(8,p+1)),bd(f)):h==="zuenden2"?(Wt=1,qn(f),vn(f),ke=0,be=3,At=0,Gt=0,rn=f+.03,Ze(0,f),te(T,.24,f+.02),Q(S[0],.042,f+.02,b*4,.12,4),Q(S[1],.03,f+.02,b*4,.12,4)):h==="bruch"?(qn(f),vn(f),Wt=ei.hub,be=5,Un=0,At=0,Gt=0,ht=!0,rn=f+.02,It=Math.max(It,.8),De=f+8*b,Ae=-1,ri=0,Te||I.gain.setTargetAtTime(Ii(),f,.015),Ze(0,f),[[S[0],.034,5.5],[S[1],.024,5],[S[2],.032,5],[S[3],.026,4.5],[S[4],.024,4]].forEach(C=>Q(C[0],C[1],f+.015,b*3.2,.045,C[2])),T-12>=28&&te(T-12,.2,f+.015),_s(f,.04)):h==="werk"&&(qn(f),vn(f),Un=p+1,At=0,Gt=0,ht=!1,rn=f+4*b,De=0,Zt=.42,ds(.45),Ze(0,f),S.forEach((C,N)=>Q(C,[.042,.03,.042,.034,.034,.04,.034,.03,.034][N],f+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][N])),te(T,.46,f+.012),T-12>=28&&te(T-12,.26,f+.012),ei.glocken.forEach((C,N)=>Ht($t(C)/Wt,[.09,.075,.065,.05][N],.015,5)),_s(f,.065))}let Xn=!it&&!Nt?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Lr.concat(Ro)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},Td=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],la=-99;function Ad(h,p,f,b,S){let T=Xn.tasten[h],C=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][p],N=f*(p===0?1.25:p===4?1.1:.8);hs(C,N,b,U*2.4),S>0&&hs(C+12,N*S*.7,b,U*2)}function f0(h,p,f,b,S){let T=Td[p%4][f];if(T<0||!(b>0))return;let C=Xn.tasten[h],N=[C[0]+24,C[1]+24,C[2]+24,C[0]+36,C[1]+36][T];Ht($t(N)/Wt,b,Math.max(0,S-d.currentTime),2.6,Ve),hs(N-12,b*(f%4===0?.55:.4),S,U*3)}function S1(h,p){let f=Math.max(p,rn);for(;f-U>p+.01;)f-=U;if(f<Be+U*.9&&(f=Be+U),f>p+U*6)return;Be=f;let b=Xn.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,f-d.currentTime);hs(b,.09,f,1.7),hs(b-12,.04,f,1.5),Ht($t(b+12)/Wt,.075,S,3.2),Ht($t(b+19)/Wt,.028,S+U,2.4),h>=7&&Ht($t(b+24)/Wt,.03,S+2*U,3.2),te(Li(Ut[Ue]||Ut[0]),.06,f)}function w1(h){let p=At%8,f=(At>>3)%8,b=f%4;p===0&&f===0&&Gt++;let S=Ed(),T=It,C=1-.7*Qt,N=be===5?Xn.hub:1;Wt!==N&&p===0&&(Wt=N,Ue=-1);let H=S.m===3&&S.e>.55,G=S.m<2?0:S.halt||H?Xn.dom:Xn.folge[b],$=Ut[G],J=Li($);if(p===0&&G!==Ue&&Ze(G,h),p===0){let k=S.m<2?.5:S.m===2?.3:S.m===3?.3+.25*S.e:S.m===4?.32+.28*S.e:.1;Math.abs(k-Zt)>.03&&(Zt=k,ds(S.m===5?.5:1.1))}if(S.m===0)p===0&&te(J,.04,h);else if(S.m===1)p===0&&(te(J,.05+.07*T,h),Q($+12,.018+.012*gn,h,U*7,.3,3.4)),p%2===0&&gn>.3&&hs(Xn.tasten[0][(p>>1)%3],.01+.014*gn,h,U*2.4);else if(S.m===2){let k=be===3,Re=k?.82+.04*ke:.9,je=(.6+.4*T)*Re;Ad(G,p,(.02+.012*T)*Re,h,0),p===0&&(Q($+12,.02*je,h,U*7.6,.3,3.4),k&&te(J,(.05+.06*T)*Re,h),ys(Xn.mel[f],h,(.056+.028*T)*Re,Xn.wie,Xn.wie?k&&ke>=4?.35:0:k&&ke>=6?.4:0,Xn.wie||k&&ke>=3?.4:.22,3.2)),k&&ke>=2&&lt($+(p%2?12:0),(.006+.004*ke+.016*T)*Re,h),k&&ke>=5&&p===4&&te(J,.045*Re,h)}else if(S.m===3){let k=S.e,Re=(.55+.45*T)*(1.15+.75*k)*(Xn.wie?1.35:1);if(p===0||p===4||k>.5&&(p===3||p===6)?te(J,((p===0?.12:.07)+.16*k)*Re,h):k>.72&&te(J,(.04+.5*(k-.72))*Re,h),k>.86&&te(J,(.04+.45*(k-.72))*Re,h+U/2),lt($+(p%2?12:0),(.03+.06*k)*Re,h),k>.4&&lt($+12+[0,7,12,7][p%4],(.012+.035*k)*Re,h),k>.82&&lt($+(p%2?0:12),(.02+.03*k)*Re,h+U/2),k>.3&&(kn((.01+.03*k)*Re,h),k>.6&&kn((.006+.022*k)*Re,h+U/2)),Ad(G,p,(.022+.014*k)*Re,h,k>.3?k:0),!H)p===0&&(Q($+12,(.03+.03*k)*Re,h,U*7.6,.25,3.8),ys(Xn.mel[f],h,(.06+.04*k)*Re,Xn.wie,Xn.wie?0:.3+.5*k,.4,3.4),Xn.wie&&k>.15&&ys(Xn.mel[f],h,(.02+.07*k)*Re,0,k>.35?.5:0,0,3.4));else{let je=Math.min(3,Math.floor((k-.55)/.45*4));if(je!==Ae||p===0&&h-Pe>U*3.5){let Vt=je!==Ae,dn=U*(Vt&&p?5:7.5),Di=Xn.steig[je];Ae=je,Pe=h,Q(Di,(.065+.045*k)*Re,h,dn,.1),Q(Di-12,(.04+.03*k)*Re,h,dn,.1,4.2),Vt&&Ht($t(Di+12)/Wt,.04,Math.max(0,h-d.currentTime),2.4,Ve),je>=2&&Q(Xn.halt[0]-12,.04*Re,h,dn,.12,4),je===3&&Xn.halt.forEach(K1=>Q(K1,.044*Re,h,dn,.12))}}}else if(S.m===4){let k=S.e,Re=Gt===1&&ht,je=(.3+.7*T)*(.75+1.25*k),Vt=[1,0,0,k>.45?.45:0,.6,0,k>.45?.5:0,k>.7?.3:0][p];S.halt?(te(J,(p===0?.2:.06+.3*(k-.5))*je,h),k>.93&&te(J,(.05+.3*(k-.5))*je,h+U/2)):Vt&&te(J,.34*Vt*je,h),p===0&&(Re||k>.7)&&J-12>=28&&te(J-12,.16*je,h),lt($+(p%2?12:0),(.03+.05*k)*je,h),k>.55&&lt($+12+[0,7,12,7][p%4],(.018+.03*k)*je,h),k>.8&&lt($+(p%2?0:12),(.02+.03*k)*je,h+U/2),k>.6&&(p%2&&kn((.01+.03*k)*je,h),k>.85&&kn((.008+.02*k)*je,h+U/2)),S.halt||Ad(G,p,.026*je,h,.7),p===0&&(Q($+12,(.02+.014*k)*je,h,U*7.6,.2,3.6),S.halt?Xn.halt.forEach((dn,Di)=>{Q(dn,(.045+.035*k)*je,h,U*7.6,.1),Di===2&&Q(dn+12,(.03+.03*k)*je,h,U*7.6,.1)}):ys(Xn.mel[f],h,(.052+.05*k)*je,0,Re||k>.5?.55:.25,Re||k>.66?.5:.28))}else{let k=x(0,8*U,h-la),Re=(.62+.38*T)*C*(.4+.6*k);f0(G,f,p,.085*Re,h),p===0&&(Q($+12,.019*Re,h,U*7.6,.4,3.2),hs(Xn.tasten[G][0],.032*Re,h,U*6),hs(Xn.tasten[G][2],.022*Re,h,U*6))}H||(Ae=-1),At++}function E1(h,p,f){let b=U*2,S=Xn.klang,T=Li(Ut[0]);h==="ring"?(qn(f),vn(f),At=0,Gt=0,rn=f+2*b,Ze(0,f),S.slice(1,8).forEach((C,N)=>hs(C,(Xn.wie?.05:.04)+.003*N,f+.03+N*.085,3.2)),Ht($t(S[8])/Wt,.055,.03+7*.085,3.4),S.slice(0,5).forEach((C,N)=>Q(C,.034-.003*N,f+.02+N*.06,b*4,.35,3.6)),te(T,.26,f+.02)):h==="muendung"?(ke=Math.max(ke,Math.min(8,p+1)),S1(p,f)):h==="zuenden2"?(Wt=1,qn(f),vn(f),ke=0,be=3,At=0,Gt=0,rn=f+.03,Ze(0,f),te(T,.22,f+.02),Q(S[0],.036,f+.02,b*4,.12,3.8),Q(S[1],.026,f+.02,b*4,.12,3.8)):h==="bruch"?(qn(f),vn(f),Wt=Xn.hub,be=5,Un=0,At=0,Gt=0,ht=!0,rn=f+.02,It=Math.max(It,.8),De=f+8*b,Ae=-1,ri=0,Te||I.gain.setTargetAtTime(Ii(),f,.015),Ze(0,f),[[S[0],.034,5],[S[1],.024,4.6],[S[2],.032,4.6],[S[3],.026,4.2],[S[4],.024,4]].forEach(C=>Q(C[0],C[1],f+.015,b*3.2,.045,C[2])),T-12>=28&&te(T-12,.2,f+.015),_s(f,.04)):h==="werk"&&(qn(f),vn(f),Un=p+1,At=0,Gt=0,ht=!1,rn=f+2*b,De=0,la=f,Zt=.1,ds(.45),Ze(0,f),S.forEach((C,N)=>Q(C,[.04,.028,.04,.034,.034,.04,.034,.03,.034][N],f+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][N])),te(T,.46,f+.012),T-12>=28&&te(T-12,.26,f+.012),Xn.glocken.forEach((C,N)=>Ht($t(C)/Wt,[.09,.075,.065,.05][N],.015,5)),_s(f,.065))}let d0=Math.pow(2,2/12);function T1(h,p){let f=Math.max(p,rn);for(;f-U>p+.01;)f-=U;if(f<Be+U*.9&&(f=Be+U),f>p+U*6)return;Be=f;let b=Xn.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,f-d.currentTime);Q(b,.062,f,.9,.025,5),Q(b-12,.03,f,.8,.03,4.4),Ht($t(b+12)/Wt,.07,S,2.8),h>=7&&Ht($t(b+19)/Wt,.03,S+U,2.6),te(Li(Ut[Ue]||Ut[0]),.09,f)}function A1(h){let p=At%8,f=(At>>3)%8,b=f%4;p===0&&f===0&&Gt++;let S=Ed(),T=It,C=1-.7*Qt,N=be===5&&Un>=2?d0:1;Wt!==N&&p===0&&(Wt=N,Ue=-1);let H=be===4&&Pn>.55,G=be===5&&S.m===4&&S.halt,$=be===0||be===2?0:H||G?1:b,J=Ut[$];if(p===0&&$!==Ue&&Ze($,h),p===0){let k=be<4?.45:be===4?.4+.22*Pn:S.m===4?.34+(ot?.32:.22)*S.e:.12;Math.abs(k-Zt)>.03&&(Zt=k,ds(S.m===5?.5:1.1))}if(be===0)p===0&&te(41,.04,h);else if(be===1)p===0&&(te(J,.07+.1*T,h),Q(J+12,.023+.016*gn,h,U*7,.3),Q(J+19,.011+.01*gn,h,U*7,.4)),T>.12&&lt(J+(p%2?12:0),.02+.035*T,h);else if(be===2){let k=x(W.ring[0],W.zuend,ni);p%2===0&&te(p%4?36:41,.06+.2*k,h),lt(41+(p%2?12:0),.03+.05*k,h),p===0&&Q(60,.04+.03*k,h,U*7,.2)}else if(be===3){let k=.86+.035*ke;p===0?te(J,(.14+.1*T)*k,h):p===4&&te(J,(.06+.06*T)*k,h),lt(J+[0,12,7,12][p%4],(.028+.04*T)*k,h),p===0&&(Q(J+12,.02*k,h,U*7.5,.25,3.6),es(b,h,U*2,(.056+.03*T)*k,f===0||ke>=3,ot&&ke>=6,Lr))}else if(be===4){let k=Pn,Re=ot?1.08+.32*k:1;p===0||p===4||k>.5&&(p===3||p===6)?te(J,((p===0?.2:.12)+.14*k)*Re,h):k>.72&&te(36,(.05+.5*(k-.72))*Re,h),k>.84&&te(36,(.04+.45*(k-.72))*Re,h+U/2),lt(J+(p%2?12:0),(.045+.05*k)*Re,h),k>.3&&(kn(.012+.035*k,h),kn(.008+.025*k,h+U/2)),ot&&k>.4&&lt(J+12+[0,7,12,7][p%4],(.018+.04*k)*Re,h+U/2);let je=Math.min(3,Math.floor(k*4));if(je!==Ae||p===0&&h-Pe>U*3.5){let Vt=je!==Ae,dn=U*(Vt&&p?5:7.5),Di=[67,72,74,76][je];Ae=je,Pe=h,Q(Di,(.06+.04*k)*Re,h,dn,.1),ot&&(Q(Di-12,(.04+.03*k)*Re,h,dn,.1,4.4),je>=1&&Q(48,.04*Re,h,dn,.12,4.6),Vt&&te(36,.3*Re,h)),je===3&&(Q(72,.042*Re,h,dn,.12),Q(67,.042*Re,h,dn,.12),Q(60,.036*Re,h,dn,.12),ot&&Q(79,.03*Re,h,dn,.12))}}else if(S.m===4){let k=S.e,Re=Gt===1&&ht&&f<4,je=f<4,Vt=(.3+.7*T)*C*(ot?.82+.78*k:.72+.62*k),dn=[.42,0,0,k>.5?.22:.14,.28,0,.2,k>.7?.24:.1][p];G?(te(36,(p===0?.22:.06+.34*(k-.5))*Vt,h),(k>.93||ot)&&te(36,(.04+.3*(k-.5))*Vt,h+U/2)):dn&&te(J,dn*1.1*Vt,h),p===0&&!G&&(Re||k>.7||ot)&&te(J-12,.17*Vt,h),lt(J+[0,12,7,12][p%4],(.03+.05*k)*Vt,h),k>(ot?.5:.62)&&lt(J+12+[0,7,12,7][p%4],(.016+.03*k)*Vt,h+U/2),k>.6&&(p%2&&kn((.01+.03*k)*Vt,h),k>.85&&kn((.008+.02*k)*Vt,h+U/2)),p===0&&(Q(J+12,(.026+.02*k)*Vt,h,U*7.5,.2,4.5),ot&&Q(J+19,(.014+.014*k)*Vt,h,U*7.5,.25,4.2),G?([60,64,67].forEach(Di=>Q(Di,(.045+.035*k)*Vt,h,U*7.5,.1)),Q(76,(.03+.03*k)*Vt,h,U*7.5,.1),ot&&Q(79,(.024+.02*k)*Vt,h,U*7.5,.1)):es(b,h,U*2,(.05+.042*k)*Vt,je||Re,!je||Re||ot&&k>.5,je?Lr:Ro))}else{let k=x(0,8*U,h-la),Re=(.62+.38*T)*C*(.4+.6*k);f0($,f,p,(ot?.078:.068)*Re,h),p===0&&(Q(J+12,.021*Re,h,U*7.6,.4,3.2),Q(J+24,.011*Re,h,U*7.6,.5,3.2))}be!==4&&(Ae=-1),At++}function R1(h,p,f){let b=U*2;if(h==="ring")Xn.klang.slice(0,6).forEach((S,T)=>hs(S,.034,f+.03+T*.09,3)),Xn.klang.slice(0,6).forEach((S,T)=>Q(S,(.05-.004*T)*.7,f+.02+T*.06,b*4,.35,3.8)),te(41,.26,f+.02);else if(h==="muendung")ke=Math.max(ke,Math.min(8,p+1)),T1(p,f);else if(h==="zuenden2")Wt=1,qn(f),vn(f),ke=0,be=3,At=0,Gt=0,rn=f+.03,It=Math.max(It,.7),De=f+4*b,te(29,.28,f+.02);else if(h==="bruch"){let S=f+(ot?4:2)*b;if(Wt=1,qn(f),vn(f),be=5,Un=0,At=0,Gt=0,ht=!0,rn=S,It=Math.max(It,ot?.85:.8),De=S+8*b,Ae=-1,ri=0,Te||I.gain.setTargetAtTime(Ii(),f,.015),Ze(0,f),!ot)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>Q(T[0],T[1],f+.015,b*2.3,.045,T[2])),te(41,.3,f+.015),te(41,.15,f+b),lt(41,.07,f+b),te(48,.2,f+1.5*b),lt(48,.08,f+1.5*b),te(48,.25,f+1.75*b),lt(53,.09,f+1.75*b),Ds(.035,f+.9*b,1.05*b);else{Zt=.66,ds(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(C=>Q(C[0],C[1],f+.015,b*1.8,.045,C[2])),te(41,.34,f+.015),te(29,.22,f+.015),_s(f,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(C){let N=f+C[1]*b;Q(C[0],C[3],N,C[2]*b*.95,.04,4.6),Q(C[0]-12,C[3]*.6,N,C[2]*b*.95,.05,4.6),te(C[0]===60?36:41,.2+.06*C[1],N),lt(C[0]-24,.07,N)}),Q(53,.04,f+2*b,b*.95,.05,5),Q(41,.04,f+2*b,b*.95,.05,5.5);let T=f+3*b;Ze(1,T),Q(72,.09,T,b*.98,.04,4.4),Q(60,.05,T,b*.98,.05,4.6),[36,48,55,64].forEach(C=>Q(C,.04,T,b*.98,.05,5));for(let C=0;C<4;C++)te(36,.14+.07*C,T+C*U/2),lt(36+(C%2?12:0),.06+.012*C,T+C*U/2);Ds(.04,T+.05,b*.9)}}else h==="werk"&&(qn(f),vn(f),Un=p+1,Wt=p?d0:1,At=0,Gt=0,ht=!1,rn=f+2*b,De=0,la=f,Zt=.12,ds(.45),Ze(0,f),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(S=>Q(S[0],S[1]*(ot?1.12:1),f+.012,b*2.6,.04,S[2])),te(41,.42,f+.012),te(29,.22,f+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(S=>Ht($t(S[0])/Wt,S[1],.015,4.5)),_s(f,.06))}let qi=ve?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:Lr.concat(Ro)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][en-1]:null;function ts(h,p,f){let b=qi.pc[h],S=[];for(let T=p;T<=f;T++)b.indexOf((T%12+12)%12)>=0&&S.push(T);return S}function p0(h,p,f,b){let S=qi.pc[h];return ts(h,p,f).filter(T=>T>=50||(T%12+12)%12===S[0]||(T%12+12)%12===S[2]).slice(0,b)}function Ms(h,p,f,b,S){if(Ve.length>80){let Vt=d?d.currentTime:0;Ve=Ve.filter(dn=>dn.bis>Vt)}if(!fe||ue||!(p>0))return;p*=1.5;let T=bn(f),C=$t(h),N=S||.25,H=Math.max(.4,b||2),G=d.createGain();G.gain.setValueAtTime(1e-4,T),G.gain.linearRampToValueAtTime(p,T+N),G.gain.setTargetAtTime(1e-4,T+H,.4);let $=d.createBiquadFilter();$.type="lowpass",$.frequency.value=Math.min(2800,C*5),$.Q.value=.3;let J=d.createBiquadFilter();J.type="peaking",J.frequency.value=780,J.Q.value=1.4,J.gain.value=7;let k=d.createBiquadFilter();k.type="peaking",k.frequency.value=1180,k.Q.value=1.8,k.gain.value=5,$.connect(J),J.connect(k),k.connect(G),(c?[-7,7]:[-10,0,10]).forEach(function(Vt){let dn=d.createOscillator(),Di=d.createGain();dn.type="sawtooth",dn.frequency.value=C,dn.detune.value=Vt,Di.gain.value=c?.5:.36,dn.connect(Di),Di.connect($),dn.start(T),dn.stop(T+H+1.8)});let Re=d.createGain();G.connect(Re),Ve.push({g:Re,von:T,bis:T+H+1.8});let je=d.createGain();je.gain.value=.45,Re.connect(je),je.connect(I),Re.connect(V)}function Xi(h,p){if(!fe||ue||!(h>0))return;h*=1.5;let f=bn(p),b=d.createOscillator(),S=d.createGain();b.type="sine",b.frequency.value=$t(qi?qi.tr:29),S.gain.setValueAtTime(1e-4,f),S.gain.exponentialRampToValueAtTime(h,f+.006),S.gain.exponentialRampToValueAtTime(1e-4,f+.95);let T=d.createGain();T.gain.value=.3,b.connect(S),S.connect(I),S.connect(T),T.connect(V),b.start(f),b.stop(f+1);let C=d.createBufferSource(),N=d.createBiquadFilter(),H=d.createGain();C.buffer=Is,N.type="lowpass",N.frequency.value=520,N.Q.value=.6,H.gain.setValueAtTime(h*.9,f),H.gain.exponentialRampToValueAtTime(1e-4,f+.28),C.connect(N),N.connect(H),H.connect(I),H.connect(T),C.start(f),Wi(S,f,f+1),Wi(H,f,f+.3)}function fs(h,p,f,b){if(!fe||ue||!(h>0))return;let S=bn(p),T=f||2.6,C=d.createBufferSource(),N=d.createBiquadFilter(),H=d.createBiquadFilter(),G=d.createGain();C.buffer=cs,C.loop=!0,N.type="highpass",N.frequency.value=3e3,H.type="lowpass",H.frequency.value=8e3,G.gain.setValueAtTime(1e-4,S),b?(G.gain.exponentialRampToValueAtTime(h,S+b),G.gain.exponentialRampToValueAtTime(1e-4,S+b+.08)):(G.gain.exponentialRampToValueAtTime(h,S+.012),G.gain.exponentialRampToValueAtTime(1e-4,S+T)),C.connect(N),N.connect(H),H.connect(G),G.connect(I),G.connect(V),C.start(S),C.stop(S+(b?b+.2:T+.1)),Wi(G,S,S+(b||T))}function Dr(h,p,f,b){if(!fe||ue||!(p>0))return;p*=2;let S=bn(f),T=$t(h),C=d.createGain(),N=d.createBiquadFilter();C.gain.setValueAtTime(1e-4,S),C.gain.exponentialRampToValueAtTime(p,S+.006),C.gain.exponentialRampToValueAtTime(p*.25,S+.11),C.gain.exponentialRampToValueAtTime(1e-4,S+U*.9),N.type="lowpass",N.Q.value=2,N.frequency.value=Math.min(3e3,500+2400*(b||.3)),N.connect(C),[["sawtooth",-5,.5],["square",5,.35]].forEach(function($){let J=d.createOscillator(),k=d.createGain();J.type=$[0],J.frequency.value=T,J.detune.value=$[1],k.gain.value=$[2],J.connect(k),k.connect(N),J.start(S),J.stop(S+U+.1)});let H=d.createGain();H.gain.value=.5,C.connect(H),H.connect(I);let G=d.createGain();G.gain.value=.5,C.connect(G),G.connect(V),Wi(C,S,S+U)}function m0(h,p,f){let b=d.createBufferSource(),S=d.createBiquadFilter(),T=d.createGain();b.buffer=cs,b.loop=!0,S.type="bandpass",S.frequency.value=1500,S.Q.value=.5,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(f,p),T.gain.exponentialRampToValueAtTime(1e-4,p+.06),b.connect(S),S.connect(T),T.connect(I),T.connect(V),b.start(h),b.stop(p+.15)}function C1(h,p){let f=rn;for(;f-U>p+.14;)f-=U;for(;f<p+.14;)f+=U;if(f<Be+2*U&&(f=Be+2*U),f>p+6*U)return;Be=f;let b=Math.max(0,At+Math.round((f-rn)/U)),S=be===3?(b>>3)%4:Ue>=0&&Ue<4?Ue:0,T=ts(S,55,86),C=T[Math.min(T.length-1,h)],N=Ut[S],H=qi.stil;m0(p,f,.028+.004*h),te(Li(N),.1+.01*h,f),H!=="weite"&&Xi(.08+.012*h,f),Ms(C,.05+.004*h,f,U*6,.03),Ms(C-12,.024,f,U*6,.05),Q(C,.03+.003*h,f,U*3,.05,3),H==="trailer"&&Q(Li(N)+12,.05,f,U*2.5,.03,3.4),H==="puls"&&(Dr(C,.05,f,.6),Dr(C-12,.035,f+U,.4)),_s(f,.012+.002*h)}function ca(h,p,f,b,S,T){let C=qi.stil;if(C==="trailer")lt(b+12+su[p],S*Md[p],h),T&&lt(b+12+su[p],S*.5,h+U/2);else if(C==="puls"){let N=ts(f,57,76),H=.25+Math.min(.45,S*8);Dr(N[[0,1,2,1,3,2,1,2][p]%N.length],S*(p%4===0?1.25:1),h,H),T&&Dr(N[[2,3,1,3,4,3,2,0][p]%N.length],S*.7,h+U/2,H)}else C==="weite"?(lt(b+[12,19,24,19][p%4],S*.9,h),T&&p%2===0&&lt(b+24,S*.4,h+U/2)):(lt(b+[0,12,7,12][p%4],S,h),T&&lt(b+12+[0,7,12,7][p%4],S*.55,h+U/2))}function g0(h,p,f,b,S){let T=U*2;qi.mel[h%8].forEach(function(C){let N=p+C[1]*T,H=C[2]*T*.95,G=C[0]+qi.okt;Q(G,f,N,H,.06,qi.hf),b&&Q(G-12,f*b,N,H,.06,4.2),S&&Q(G+12,f*S,N,H,.08,3),qi.stil==="puls"&&S&&Dr(C[0],f*.5,N,.5)})}function P1(h,p,f,b,S,T){let C=.8+.03*ke,N=Li(S);if(p===0?te(N,(.12+.08*T)*C,h):p===4&&ke>=2&&te(N,(.05+.05*T)*C,h),ke>=4&&p===0&&Xi(.08*C,h),ke>=6&&p===4&&Xi(.05*C,h),ca(h,p,b,S,(.012+.0035*ke+.014*T)*C,ke>=5),ke>=6&&p%2&&kn(.008+.002*ke,h),p===0){let H=ts(b,55,86),G=Math.min(ke,c?3:6);for(let $=Math.max(0,ke-G);$<ke;$++)Ms(H[Math.min(H.length-1,$)],.012+.0015*ke,h,U*7.6,.2);Q(S+12,.018*C,h,U*7.5,.25,3.4),g0(f,h,(.042+.022*T)*C,ke>=7?.4:0,0)}}function I1(h,p,f){let b=qi.dom,S=Ut[b],T=Li(S),C=1+.7*f,N=qi.stil;if((p%2===0||f>.35)&&te(T,((p===0?.16:p%2?.05:.09)+.14*f)*C,h),f>.62&&te(T,(.03+.3*(f-.62))*C,h+U/2),f>.86&&(te(T,(.03+.3*(f-.62))*C,h+U/4),te(T,(.03+.3*(f-.62))*C,h+3*U/4)),(p===0||f>.3&&p===4||f>.7&&p%2===0)&&Xi((.1+.14*f)*C,h),lt(S+(p%2?12:0),(.03+.05*f)*C,h),f>.3&&lt(S+12+[0,7,12,7][p%4],(.014+.035*f)*C,h+U/2),N==="puls"){let G=ts(b,57,76);Dr(G[p%G.length],(.02+.04*f)*C,h,.3+.6*f),f>.4&&Dr(G[(p+2)%G.length],(.015+.03*f)*C,h+U/2,.3+.6*f)}f>.25&&(kn((.008+.03*f)*C,h),f>.55&&kn((.006+.022*f)*C,h+U/2));let H=Math.min(3,Math.floor(f*4));if(H!==Ae||p===0&&h-Pe>U*3.5){let G=H!==Ae,$=U*(G&&p?5:7.5),J=qi.steig[H];Ae=H,Pe=h,Q(J,(.055+.04*f)*C,h,$,.08,3.6),Q(J-12,(.035+.03*f)*C,h,$,.08,4),G&&(te(T,.22*C,h),Xi(.16*C,h))}p===0&&(ts(b,55,84).slice(0,c?3:6).forEach((G,$)=>Ms(G,(.014+.03*f)*(1-.06*$),h,U*7.8,.15)),Q(S,(.03+.03*f)*C,h,U*7.6,.1,4.2),f>.5&&fs(.008+.045*(f-.5),h,0,U*7.9))}function L1(h,p,f,b,S,T){let C=Ut[b],N=Li(C),H=qi.stil,G=(.6+.4*It)*(1.05+.6*S)*(T?1.2:1),$=H==="puls"?[1,0,.75,0,1,0,.75,0]:H==="trailer"?[1,0,0,.6,0,0,.8,0]:H==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];$[p]&&Xi(.16*$[p]*G,h),H==="trailer"&&S>.7&&p===7&&(Xi(.07*G,h),Xi(.1*G,h+U/2));let J=[.32,0,0,.12,.22,0,.16,.1][p];H==="puls"?p%4===2&&te(N,.12*G,h):J&&te(N,J*G,h),p===0&&N-12>=28&&te(N-12,(T?.2:.12)*G,h),ca(h,p,b,C,(.03+.03*S)*G,!0),(H==="puls"||S>.6)&&p%2&&kn((.01+.02*S)*G,h),p===0&&(ts(b,55,84).slice(0,c?3:6).forEach((k,Re)=>Ms(k,(.018+.022*S)*G*(1-.06*Re),h,U*7.8,.12)),Q(C,(.035+.02*S)*G,h,U*7.6,.1,4.4),Q(C+7,(.02+.012*S)*G,h,U*7.6,.12,4),H==="trailer"&&f%2===0&&Q(N,.05*G,h,U*3,.03,3.2),g0(f,h,(.055+.035*S)*G,.55,S>.55||T?.3:0),f%4===0&&fs((T&&f===0?.045:.02)*G,h,2.4)),p===6&&f%4===3&&fs(.012+.02*S,h,0,U*1.9)}function D1(h,p,f,b,S){let T=x(0,8*U,h-la),C=(.62+.38*It)*(1-.7*Qt)*(.4+.6*T),N=Td[f%4][p];if(N>=0){let H=ts(b,74,92);Ht($t(H[N%H.length])/Wt,.055*C,Math.max(0,h-d.currentTime),2.6,Ve)}p===0&&(Q(S+12,.018*C,h,U*7.6,.4,3.2),ts(b,60,72).slice(0,3).forEach(H=>Ms(H,.011*C,h,U*7.6,.5))),qi.stil==="puls"&&p%2===0&&Dr(ts(b,57,70)[(p>>1)%3],.012*C,h,.2)}function U1(){let h=ni;if(h<W.werk1[0]-.01?Un=0:h>W.werk2[1]+.012?Un=2:h>W.werk1[1]+.012?Un=h<W.werk2[0]-.01?1:Math.max(1,Un):Un=Math.min(1,Un),be<4)return{m:be,e:0,bau:-1};if(be===4)return{m:3,e:Pn,bau:Pn};if(Un===0){let p=v((h-_e)/(Sd-_e),0,1);return{m:4,e:.6+.4*Math.min(1,p/.7),bau:p>.7?(p-.7)/.3:-1}}if(Un===1&&h>W.werk1[2]){let p=v((h-W.werk1[2])/(wd-W.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,p/.45),bau:p>.45?(p-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let Rd=-1;function F1(h){let p=U1();At%8===0&&p.m===6&&Rd===5&&(At=0,Gt=0,Xi(.2,h),te(Li(Ut[0]),.2,h),fs(.03,h,2.4)),Rd=p.m;let f=At%8,b=(At>>3)%8,S=b%4,T=It;f===0&&b===0&&Gt++,Wt!==1&&f===0&&(Wt=1,Ue=-1);let C=be===0||be===2?0:p.bau>=0?qi.dom:S,N=Ut[C];if(f===0){let H=be<3?.4:be===3?.3:p.m===3?.3+.25*p.e:p.m===4||p.m===6?.3+.2*p.e:.1;Math.abs(H-Zt)>.03&&(Zt=H,ds(p.m===5?.5:1.1))}if(f===0&&C!==Ue&&Ze(C,h),be===0)f===0&&te(Li(Ut[0]),.04,h);else if(be===1)f===0&&(te(Li(N),.06+.08*T,h),Q(N+12,.02+.014*gn,h,U*7,.3,3.2),Ms(N+24,.008+.01*gn,h,U*7.6,.5)),T>.12&&f%2===0&&lt(N+12,.015+.025*T,h);else if(be===2){let H=x(W.ring[0],W.zuend,ni),G=Ut[qi.dom];f%2===0&&te(Li(f%4?G:N),.06+.18*H,h),lt(N+(f%2?12:0),.025+.045*H,h),f===0&&(Q(N+19,.035+.03*H,h,U*7,.2,3.2),Ms(N+24,.012+.015*H,h,U*7.6,.4))}else be===3?P1(h,f,b,C,N,T):p.bau>=0?I1(h,f,p.bau):p.m===4||p.m===6?L1(h,f,b,C,p.e,Gt===1&&ht&&b<4):D1(h,f,b,C,N);p.bau<0&&(Ae=-1),At++}function N1(h,p,f){let b=U*2,S=qi.stil,T=Ut[0],C=Li(T),N=C-12>=28?C-12:C;if(h==="ring")ts(0,T+12,T+36).slice(0,6).forEach((H,G)=>{Q(H,.032-.003*G,f+.02+G*.07,b*3.5,.3,3.4),Ms(H+12,.022,f+.05+G*.09,b*3.5,.4)}),te(C,.24,f+.02),_s(f+.02,.02);else if(h==="muendung")ke=Math.max(ke,Math.min(8,p+1)),C1(Math.min(7,p),f);else if(h==="zuenden2")Wt=1,qn(f),vn(f),ke=0,be=3,At=0,Gt=0,rn=f+.03,It=Math.max(It,.7),De=f+4*b,te(N,.28,f+.02),Xi(.16,f+.02);else if(h==="bruch"){let H=S==="puls"?1:S==="trailer"?2:4,G=f+H*b,$=f+.015;if(Wt=1,qn(f),vn(f),be=5,Un=0,At=0,Gt=0,ht=!0,rn=G,It=Math.max(It,.85),De=G+8*b,Ae=-1,ri=0,Te||I.gain.setTargetAtTime(Ii(),f,.015),Ze(0,f),Zt=.6,ds(.25),p0(0,N,T+40,c?7:10).forEach((J,k)=>Q(J,k<2?.042:.03,$,b*Math.max(1.6,H*.95),.04,J<50?5:4)),ts(0,T+12,T+40).slice(0,c?4:7).forEach(J=>Ms(J,.03,$,b*Math.max(1.5,H*.95),.04)),Xi(.5,$),te(C,.36,$),N!==C&&te(N,.24,$),fs(.07,$,3.4),_s(f,.05),S==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(k){let Re=f+k[1]*b;Q(k[0],k[3],Re,k[2]*b*.95,.04,4.6),Q(k[0]-12,k[3]*.6,Re,k[2]*b*.95,.05,4.6),te(k[0]===60?36:41,.2+.06*k[1],Re),Xi(.12+.04*k[1],Re)});let J=f+3*b;Ze(1,J),Q(72,.09,J,b*.98,.04,4.4),Q(60,.05,J,b*.98,.05,4.6),[36,48,55,64].forEach(k=>Q(k,.04,J,b*.98,.05,5)),ts(1,55,79).forEach(k=>Ms(k,.022,J,b*.98,.06));for(let k=0;k<4;k++)te(36,.14+.07*k,J+k*U/2),lt(36+(k%2?12:0),.06+.012*k,J+k*U/2);fs(.05,J+.02,0,b*.95)}else if(S==="trailer"){[C,C+7,C+12].forEach(J=>Q(J,.06,$,b*1.9,.05,3));for(let J=0;J<4;J++)Xi(.1+.05*J,f+b+J*U/2),te(C,.1+.05*J,f+b+J*U/2);fs(.05,f+b,0,b*.97)}else if(S==="puls")ts(0,57,76).slice(0,2).forEach((J,k)=>Dr(J,.05,f+b/2+k*U/2,.7)),Xi(.14,f+b/2),fs(.035,f+.1,0,b*.85);else{for(let J=0;J<18;J++)te(C,.05+.016*J,f+b+J*U/3);Q(T+12,.05,f+b,b*3,.3,4),Q(T+19,.04,f+b,b*3,.3,4),fs(.06,f+b,0,b*2.97)}}else if(h==="werk"){qn(f),vn(f),Un=p+1,Wt=1,At=0,Gt=0,ht=!1,rn=f+2*b,De=0,la=f,Zt=.12,ds(.45),Ae=-1,Rd=5,Ze(0,f);let H=f+.012;p0(0,T,T+40,c?7:10).forEach(G=>Q(G,.03,H,b*2.6,.04,G<50?5:3.8)),ts(0,T+12,T+36).slice(0,c?3:5).forEach(G=>Ms(G,.022,H,b*2.2,.04)),Xi(.42,H),te(C,.36,H),N!==C&&te(N,.2,H),fs(.05,H,3),ts(0,76,92).slice(0,4).forEach((G,$)=>Ht($t(G)/Wt,[.08,.066,.056,.045][$],.015,4.5)),_s(f,.06)}}let bs=1,Fl=0,Qs=null,Cd=0,au=null,ou=null,Pd=0,Id=0,v0=0,Us=0,ua=0,Ba=-1,Oa=0,B1=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],x0=.585,O1=2,_0=.5,lu=.65;function Ld(h,p,f){let b=B1[h],S=[];for(let T=p;T<=f;T++)b.indexOf(T%12)>=0&&S.push(T);return S}function z1(){let h=d.createBufferSource(),p=d.createBiquadFilter(),f=d.createBiquadFilter(),b=d.createGain();Qs=d.createGain(),Qs.gain.value=0,h.buffer=cs,h.loop=!0,p.type="lowpass",p.frequency.value=260,p.Q.value=.8,f.type="lowpass",f.frequency.value=420,h.connect(p),p.connect(f),f.connect(Qs);let S=d.createBiquadFilter(),T=d.createGain();S.type="bandpass",S.frequency.value=520,S.Q.value=.5,T.gain.value=.22,h.connect(S),S.connect(T),T.connect(Qs),b.gain.value=.3,Qs.connect(I),Qs.connect(b),b.connect(V),h.start();let C=N=>{let H=d.createGain(),G=d.createBiquadFilter(),$=d.createGain();return H.gain.value=0,G.type="lowpass",G.frequency.value=420,G.Q.value=.4,G.connect(H),N.forEach((J,k)=>(c?[0]:[-6,6]).forEach(Re=>{let je=d.createOscillator(),Vt=d.createGain();je.type="sawtooth",je.frequency.value=J,je.detune.value=Re,Vt.gain.value=[.5,.42,.3][k]*(c?1.6:1),je.connect(Vt),Vt.connect(G),je.start()})),$.gain.value=.5,H.connect($),$.connect(I),H.connect(V),H.tp=G,H};au=C([73.42,110,146.83]),ou=C([65.41,98,130.81])}function k1(h,p,f){f>.03?Fl=0:Fl+=h;let b=Fl<.7||p<De?1:0;bs+=(b-bs)*(1-Math.exp(-h*(b>bs?14:2.2))),!b&&bs<.02&&(bs=0);let S=ni;S<W.werk1[0]-.01?Un=0:S>W.werk2[1]+.012?Un=2:S>W.werk1[1]+.012?Un=S<W.werk2[0]-.01?1:Math.max(1,Un):Un=Math.min(1,Un);let T=0;if(Us=0,ua=0,be===3?T=ke>=6?.1*(ke-5):0:be===4?T=.3+.7*Pn:be===5&&(Un===0?(ua=v((S-x0)/(Sd-x0),0,1),ua>0&&(Us=1)):Un===1?S<=W.werk1[2]?Us=2:(Us=1,ua=v((S-W.werk1[2])/(wd-W.werk1[2]),0,1)):Us=2,Us===1&&(T=.8*ua)),v0=T,!Qs&&cs&&z1(),Qs){let N=Math.pow(T,1.4)*bs;Math.abs(N-Cd)>.006&&(Cd=N,Qs.gain.setTargetAtTime(O1*N*(M>=3?.35:1),p,.1));let H=M>=3?0:1,G=be===4?Math.pow(v((Pn-.15)/.85,0,1),1.2)*bs*H:0,$=Us===1?Math.pow(ua,1.3)*bs*H:0;Math.abs(G-Pd)>.006&&(Pd=G,au.gain.setTargetAtTime(_0*G,p,.09),au.tp.frequency.setTargetAtTime(420+830*G,p,.09)),Math.abs($-Id)>.006&&(Id=$,ou.gain.setTargetAtTime(_0*.85*$,p,.09),ou.tp.frequency.setTargetAtTime(420+700*$,p,.09))}let C=Us===2?.5:.4+.6*bs;Math.abs(C-Zt)>.04&&(Zt=C,ds(.8))}function H1(h,p,f){let b=U/2;rn<f-.5&&Ir(f);let S=rn+Math.round((f+p-rn)/b)*b;for(;S<f+.004;)S+=b;S<Be+U&&(S=Be+U),Be=S,ke=Math.max(ke,Math.min(8,h+1));let T=Math.max(0,At+Math.round((S-rn)/U)),C=be===3?(T>>3)%4:Ue>=0&&Ue<4?Ue:0,N=Ld(C,55,86),H=N[Math.min(N.length-1,h)],G=Ut[C];return S-f>.07&&m0(f,S,.02+.003*h),te(Li(G),.1+.01*h,S),Xi(.08+.012*h,S),Ms(H,.05+.004*h,S,U*6,.03),Ms(H-12,.024,S,U*6,.05),Q(H,.03+.003*h,S,U*3,.05,3),_s(S,.012+.002*h),S-f}function V1(h){let p=At%8,f=(At>>3)%4;p===0&&f===0&&Gt++;let b=h<De?1:bs;if(be===5&&Us){G1(h,p,b),At++;return}Ba=-1,Oa=0;let S=Pn,T=be===0||be===2||be===4&&S>.2,C=T?0:f,N=Ut[C],H=It,G=1-.7*Qt;if(b<.03){be!==4&&(Ae=-1),At++;return}if(p===0&&C!==Ue&&Ze(C,h),be===0)p===0&&te(38,.04*b,h);else if(be===1)p===0&&(te(N,(.07+.1*H)*b,h),Q(N+12,(.023+.016*gn)*b,h,U*7,.3)),H>.12&&lt(N+(p%2?12:0),(.02+.035*H)*b,h);else if(be===2){let $=x(W.ring[0],W.zuend,ni);p%2===0&&te(p%4?45:38,(.06+.2*$)*b,h),lt(38+(p%2?12:0),(.03+.05*$)*b,h),p===0&&Q(57,(.04+.03*$)*b,h,U*7,.2)}else if(be===3)p===0?te(N,(.16+.1*H)*b,h):p===4?te(N,(.07+.06*H)*b,h):(ke>=6&&p===6||ke>=7&&p===3||ke>=8&&(p===2||p===7))&&te(N,(.045+.012*(ke-5)+.04*H)*b,h),lt(N+(p%2?12:0),(.03+.04*H)*b,h),p===0&&ke>=3&&Q(N+12,(.01+.002*ke)*b,h,U*7.5,.3),p===0&&ke>=[1,3,5,7][f]&&es(f,h,U*2,(.05+.03*H+.004*ke)*b,ke>=7);else if(be===4){let $=(.9+.7*S)*b;p===0||p===4||S>.15&&(p===3||p===6)?te(N,((p===0?.2:.12)+.14*S)*$,h):S>.3&&te(38,lu*(.05+.3*(S-.3))*$,h),S>.55&&te(38,lu*(.04+.4*(S-.55))*$,h+U/2),lt(N+(p%2?12:0),(.045+.05*S)*$,h),S>.45&&lt(N+12+(p%2?0:7),(.012+.03*S)*$,h+U/2),M>=3&&(M0(S>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(S,1.2))*b,h),M===5&&S>.45&&Ur(50,(.03+.3*(S-.45))*b,h+U/2)),S>.3&&(kn((.008+.02*S)*b,h),kn((.005+.015*S)*b,h+U/2));let J=Math.min(3,Math.floor(S*4));if(J!==Ae||p===0&&h-Pe>U*3.5){let k=J!==Ae;Ae=J,Pe=h,Q([69,72,74,76][J],(.06+.04*S)*$,h,U*(k&&p?5:7.5),.1),Q([57,60,62,64][J],(.03+.025*S)*$,h,U*(k&&p?5:7.5),.1,4),J===3&&(Q(64,.05*$,h,U*7.5,.12),Q(57,.05*$,h,U*7.5,.12))}}else if(M>=3)Z1(h,p,f,b);else{let $=(.25+.75*H)*G*b,J=[.4,0,0,.16,.28,0,.2,0][p],k=Gt===1&&ht;J&&(Qt<.6||p===0)&&te(N,J*$,h),k&&p===0&&te(N-12,.19*$,h),Qt<.6&&lt(N+(p%2?12:0),(.03+.05*H)*G*b,h),p===0&&(Gt%2===1&&Qt<.5?es(f,h,U*2,(.05+.05*H)*G*b,!0,k):Q(N+24,(.035+.02*H)*G*b,h,U*7.5,.25)),Gt%2===0&&(p===2||p===5)&&Qt<.6&&Ht(Lt[4+At*3%6],.03*$,Math.max(0,h-d.currentTime),2)}be!==4&&(Ae=-1),At++}function G1(h,p,f){let b=At>>3,S=It;if(Us===1){if(Oa=0,f<.03)return;let J=ua;f*=.85+.75*J,Ba<0&&(vn(h),Ze(3,h)),p%4===0?te(36,((p===0?.15:.09)+.13*J)*f,h):(p%2===0?J>.15:J>.4)&&te(36,lu*(.035+.15*J)*f,h),J>.55&&te(36,lu*(.035+.4*(J-.55))*f,h+U/2),lt(36+(p%2?12:0),(.035+.05*J)*f,h),J>.35&&lt(48+(p%2?0:7),(.012+.03*J)*f,h+U/2),M>=3&&(M0(J>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(J,1.2))*f,h),M===5&&J>.45&&Ur(50,(.03+.25*(J-.45))*f,h+U/2));let k=Un?[67,69,70,72]:[62,64,65,67],Re=Math.min(3,Math.floor(J*4));if(Re!==Ba||p===0&&h-Pe>U*3.5){let je=Re!==Ba,Vt=U*(je&&p?5:7.5);Ba=Re,Pe=h,Q(k[Re],(.05+.035*J)*f,h,Vt,.1),Q(k[Re]-12,(.03+.02*J)*f,h,Vt,.1,4),Q(48,(.03+.02*J)*f,h,Vt,.15,4)}return}Ba=-1,p===0&&(bs<.5&&h>=De?Oa++:Oa=0);let T=Math.max(f,1-x(8,16,Oa)),C=x(0,8*U,h-la),N=1.35*(.7+.3*S)*(1-.6*Qt)*(.45+.55*C)*T;if(N<.02)return;let H=[2,3,0,1][b%4],G=Ut[H],$=(b>>2)%4;if(p===0&&(H!==Ue&&Ze(H,h),Q(G+12,.02*N,h,U*7.6,.4,3.2),Q(G+19,.011*N,h,U*7.6,.5,3),b%2===0&&te(Li(G),.045*N,h)),$%2===0){let J=Td[(b+$)%4][p];if(J>=0){let k=Ld(H,74,92);Ht($t(k[J%k.length])/Wt,.05*N,Math.max(0,h-d.currentTime),2.6,Ve)}}else p===0&&($===1?Lr:Ro)[b%4].forEach(J=>Ht($t(J[0]+12)/Wt,.055*N,Math.max(0,h+J[1]*U*2-d.currentTime),3,Ve))}function W1(h,p,f){if((h==="bruch"||h==="werk")&&(Qs&&([Qs,au,ou].forEach(C=>{C.gain.cancelScheduledValues(f),C.gain.setTargetAtTime(0,f,.025)}),Cd=Pd=Id=0),Ba=-1,Fl=0),h==="muendung")return ke=Math.max(ke,Math.min(8,p+1)),!0;if(h==="bruch"&&M>=3){let C=U*2,N=f+2*C,H=f+.015,G=M===4;if(qn(f),vn(f),be=5,At=0,Gt=0,ht=!0,rn=N,It=Math.max(It,.8),De=N+8*C,Ae=-1,ri=0,Te||I.gain.setTargetAtTime(Ii(),f,.015),Ze(G?2:0,f),(G?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach(($,J)=>Q($,.052-.003*J,H,C*1.3,.03,3.6)),te(G?41:38,.34,H),Xi(.4,H),fs(.05,H,3),M===3)[62,64,65,67,69,70,72,74].forEach(($,J)=>lt($,.045+.006*J,f+C+J*U/4)),te(45,.2,f+1.5*C),te(45,.25,f+1.75*C);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach($=>{Q($[0],.06,f+$[1]*C,U*.9,.03,3.4),Ur(48,.12+.05*$[1],f+$[1]*C)});else for(let $=0;$<8;$++)Ur($<4?43:50,.07+.025*$,f+C+$*U/4);return Ds(.03,f+.9*C,1.05*C),!0}if(h!=="werk")return!1;let b=U*2,S=f+.012,T=p?.95:.87;return qn(f),vn(f),Un=p+1,Us=2,At=0,Gt=0,ht=!1,rn=f+2*b,It=Math.max(It,.6),De=f+6*b,la=f,Oa=0,Ze(2,f),Zt=.5,ds(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(p?[[77,.04,3]]:[]).forEach(C=>Q(C[0],C[1]*T,S,b*(M>=3?1.5:2.6),.04,C[2])),te(41,.4*T,S),M<3&&te(29,.22*T,S),Xi(.4*T,S),M>=3&&fs(.04*T,S,2.6),[77,81,84,89].forEach((C,N)=>Ht($t(C)/Wt,[.085,.07,.06,.045][N]*T,.015,4.5)),_s(f,.055),!0}function Ur(h,p,f){if(!fe||ue||!(p>0))return;p*=1.4;let b=bn(f),S=$t(h),T=d.createOscillator(),C=d.createGain();T.type="sine",T.frequency.value=S,C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(p,b+.004),C.gain.exponentialRampToValueAtTime(1e-4,b+.42);let N=d.createGain();N.gain.value=.35,T.connect(C),C.connect(I),C.connect(N),N.connect(V),T.start(b),T.stop(b+.45);let H=d.createBufferSource(),G=d.createBiquadFilter(),$=d.createGain();H.buffer=Is,G.type="bandpass",G.frequency.value=Math.min(1400,S*4),G.Q.value=.8,$.gain.setValueAtTime(p*.8,b),$.gain.exponentialRampToValueAtTime(1e-4,b+.12),H.connect(G),G.connect($),$.connect(I),$.connect(N),H.start(b),Wi(C,b,b+.45),Wi($,b,b+.15)}function Co(h,p,f){if(!fe||ue||!(p>0))return;p*=3;let b=bn(f),S=$t(h),T=d.createGain(),C=d.createBiquadFilter(),N=d.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(p,b+.006),T.gain.exponentialRampToValueAtTime(1e-4,b+.19),C.type="lowpass",C.frequency.value=Math.min(3e3,S*9),C.Q.value=.7,N.type="highpass",N.frequency.value=140,C.connect(N),N.connect(T),[[S,.55,-4],[S,.4,5],[S*2,.25,0]].forEach(function($){let J=d.createOscillator(),k=d.createGain();J.type="sawtooth",J.frequency.value=$[0],J.detune.value=$[2],k.gain.value=$[1],J.connect(k),k.connect(C),J.start(b),J.stop(b+.22)});let H=d.createGain();H.gain.value=.6,T.connect(H),H.connect(I);let G=d.createGain();G.gain.value=.5,T.connect(G),G.connect(V),Wi(T,b,b+.22)}function y0(h,p,f){h.forEach((b,S)=>Q(b,p*(1-.08*S),f,U*.9,.02,3.4))}function M0(h,p,f){p>.002&&h.forEach(b=>{Co(b,p,f),Co(b,p*.85,f+U/2)})}let q1=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],X1={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function Z1(h,p,f,b){let S=It,T=1.25*(1-.7*Qt),C=1.4*(.4+.6*S)*T*b,N=Gt===1&&ht,H=N?1.2:1;if(C<.02)return;let G=M===4?[2,3,0,1][f]:f,$=Ut[G],J=Li($),k=Ld(G,$+12,$+26);if(p===0&&G!==Ue&&Ze(G,h),M===3){let Re=[$+12,$+12,$+24,$+12,$+19,$+12,$+24,$+19];Qt<.7&&(Co(Re[2*p%8],(.03+.03*S)*T*b*(p%4===0?1.3:1),h),Co(Re[(2*p+1)%8],(.022+.024*S)*T*b,h+U/2)),(p===0||p===3||p===6)&&Ur(p===0?J+7:J+12,(p===0?.2:.13)*C*H,h),p===0?te(J,.28*C*H,h):p===4&&te(J,.12*C,h),Gt%2===1&&Qt<.5?p===0&&es(f,h,U*2,(.05+.045*S)*T*b*H,!0):((p===0||p===3)&&Qt<.6&&y0(k.slice(0,3),(.04+.03*S)*C,h),p===0&&Q($+24,(.03+.02*S)*T*b,h,U*7.5,.25)),f===3&&p===4&&Qt<.6&&fs(.012+.02*S,h,0,U*3.9)}else if(M===4){if(Qt<.7&&(lt($+12+(p%2?12:0),(.028+.03*S)*T*b,h),Co($+24+(p%2?7:0),(.014+.022*S)*T*b,h+U/2)),p===0?te(J,.26*C*H,h):p===4?te(J,.14*C,h):(p===2||p===6)&&Ur(43,.07*C,h),f%2===1&&p>=6&&Qt<.6&&(Ur(p===6?43:47,.12*C,h),Ur(p===6?45:50,.14*C,h+U/2)),p===0&&f===0&&fs((N?.035:.02)*C,h,2.4),p===0){let Re=Gt%2?Lr:Ro,je=(.05+.04*S)*T*b*H;Re[f].forEach(Vt=>{let dn=h+Vt[1]*U*2,Di=Vt[2]*U*2*.95;Q(Vt[0],je,dn,Di,.05,3.4),Q(Vt[0]+12,je*.3,dn,Di,.07,2.6),Gt%2&&Ht($t(Vt[0]+12)/Wt,je*.4,Math.max(0,dn-d.currentTime),2,Ve)}),Q($+19,(.016+.01*S)*T*b,h,U*7.5,.3,3)}}else{let Re=q1[f];[Re[2*p],Re[2*p+1]].forEach((je,Vt)=>{let dn=X1[je];dn&&(Qt<.6||je==="X")&&Ur(dn[0],dn[1]*C*H,h+Vt*U/2)}),p===0&&te(J,.2*C*H,h),Qt<.7&&(lt($+12+(p%2?7:0),(.03+.03*S)*T*b,h),Co($+24,(.014+.02*S)*T*b,h+U/2)),Gt%2===1&&Qt<.5?p===0&&es(f,h,U*2,(.05+.04*S)*T*b*H,!0):Qt<.6&&f%2===0&&p<2&&y0([$+(p?31:24),$+(p?24:19)],(.05+.03*S)*C,h),p===0&&f===0&&Gt%2===1&&fs(.025*C,h,2.4)}}function Y1(h,p,f){if(ve){N1(h,p,f);return}if(Nt){R1(h,p,f);return}if(it){E1(h,p,f);return}if(Qe){b1(h,p,f);return}if(l==="t"){v1(h,p,f);return}if(l==="u"){_1(h,p,f);return}if(!(w&&W1(h,p,f))){if(h==="ring"?(Q(45,.05,0,3.2,.3),Q(52,.04,0,3.2,.3),te(45,.22)):h==="muendung"&&(ke=Math.max(ke,Math.min(8,p+1))),h==="werk"&&l==="r"&&(te(38,.45),te(26,.25),p===0?(Ze(3),[48,55,64].forEach(b=>Q(b,.06,0,3,.1))):(Ze(0),[50,57,62].forEach(b=>Q(b,.06,0,3,.1))),Jt=Ue,jn=1,Gi=f),l==="r"){if(h==="zuenden2")ke=0,Ze(0),te(38,.45),te(26,.28),es(0,f+.06,.3,.085,!0),Gi=f;else if(h==="muendung"){let b=p%4;Ze(b),te(Ut[b],p>=4?.3:.16),es(b,f+.03,.27,p>=4?.08:.06,p>=4),Gi=f,jn=0}else if(h==="bruch"){be=5,jn=0,Jt=0,An=0;let b=.7,S=4*b,T=f+.3;Gn=T+4*S+2.5;for(let N=0;N<4;N++){let H=T+N*S;Ze(N,H),es(N,H,b,.1,!0),te(Ut[N],.42,H),te(Ut[N],.2,H+2*b),te(Ut[N],.14,H+3.5*b);for(let G=0;G<8;G++)lt(Ut[N]+(G%2?12:0),.05,H+G*b/2)}let C=T+4*S;Ze(0,C),Q(74,.11,C,3.2),Q(62,.08,C,3.2),te(38,.5,C),te(26,.3,C),Ht($t(86),.06,C-d.currentTime,4)}}else if(h==="zuenden2")qn(f),ke=0,be=3,At=0,rn=f+.03,te(26,.28),es(0,f+.04,U*2,.08,!0);else if(h==="muendung"){let b=Math.max(f,rn);for(;b-U>f+.01;)b-=U;b-Be>U*.9&&(Be=b,te(Ut[Ue],.14,b),lt(Ut[Ue]+12,.07,b))}else if(h==="bruch"){let b=U*2,S=f+2*b;qn(f),be=5,At=0,Gt=0,ht=!0,rn=S,It=Math.max(It,.8),De=S+8*b,Ae=-1,vn(f),ri=0,Te||I.gain.setTargetAtTime(Ii(),f,.015),Ze(0,f),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>Q(T[0],T[1],f+.015,b*2.3,.045,T[2])),te(38,.3,f+.015),te(38,.15,f+b),lt(38,.07,f+b),te(45,.2,f+1.5*b),lt(45,.08,f+1.5*b),te(45,.25,f+1.75*b),lt(50,.09,f+1.75*b),Ds(.035,f+.9*b,1.05*b)}else if(h==="werk"){let b=U*2,S=Ut[Ue]||38,T=0;for(let C=rn-U;C>f+.012;C-=U)T++;qn(f),vn(f);for(let C=1;C<=T;C++)(At-C)%32===0&&Gt--;At=Math.max(0,At-T),rn=f+.012,hi=rn,ht=!1,It=Math.max(It,.6),De=f+4*b,[[S,.05,5.5],[S+12,.06,5],[S+19,.05,5],[S+24,.06,4],[S+31,.045,3.4],[S+36,.05,3.2]].forEach(C=>Q(C[0],C[1],f+.012,b*2.1,.04,C[2])),te(S,.4,f+.012),te(S-12,.2,f+.012),[[S+36,.085],[S+43,.07],[S+48,.055]].forEach((C,N)=>Ht($t(C[0]),C[1],.015+N*.012,4.2));{let C=d.createBufferSource(),N=d.createBiquadFilter(),H=d.createGain();C.buffer=bi(1.3,1.8),N.type="highpass",N.frequency.value=2600,N.Q.value=.5,H.gain.setValueAtTime(1e-4,f),H.gain.exponentialRampToValueAtTime(.055,f+.03),H.gain.exponentialRampToValueAtTime(1e-4,f+1.2),C.connect(N),N.connect(H),H.connect(I),H.connect(V),C.start(f)}}}}function ds(h){if(!d)return;let p=d.currentTime,f=M>=3?1-.5*v(nt/.5,0,1):1,b=[.17*f,.13*f,.1*nt,.085*nt,.07*nt];oe.forEach((S,T)=>{S.g.gain.setTargetAtTime(b[T]*Zt,p,h||1.4)}),Z.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow(nt,1.4),p,1)}function b0(){if(ue||!d&&!mr())return!1;if(d.state==="suspended"&&d.resume(),!fe){fe=!0,I.gain.setTargetAtTime(Ii(),d.currentTime,.9),ds();try{sessionStorage.setItem("lw-ton","an")}catch{}}return vs&&!Ji&&(Ji=setInterval(function(){fe&&!ue&&!Te&&!document.hidden&&d.state==="running"&&Si>=0&&Ir(d.currentTime)},90)),!0}return{start:b0,laeuft:()=>fe&&!ue,aus:()=>ue,voraus:()=>d&&vs?+(rn-d.currentTime).toFixed(3):null,schalte(){ue=!ue;try{sessionStorage.setItem("lw-ton",ue?"aus":"an")}catch{}return ue?(d&&I.gain.setTargetAtTime(0,d.currentTime,.15),fe=!1):b0(),!ue},takt(h,p,f,b,S){if(!fe||ue)return;let T=d.currentTime;Math.abs((S||0)-Je)>.02&&(Je=S||0,Te||I.gain.setTargetAtTime(Ii(),T,2.2));let C=(it?.55:Nt||ve?.62:1)*(b?(.35+.65*x(_e+.005,.62,p))*(1-.72*x(.84,.97,p))*((Qe||Nt||ve)&&Un?.5:1):Qe&&p>=W.ring[0]?.2+.12*x(W.linie,_e,p):0);Math.abs(C-nt)>.02&&(nt=C,ds());let N=Math.min(1,Math.abs(f)*9);me.gain.setTargetAtTime(N*.16,T,.12),pe.frequency.setTargetAtTime(350+N*1500,T,.2),Vi&&h1(h,p,f,b,T,N);{let H=p>=W.eng[0]&&p<W.zuend?Math.floor((p-W.eng[0])/(W.zuend-W.eng[0])*6):-1;H>Pi&&H>=0&&f>0&&(Ht(ln[H],.03+.006*H,0,1.3),Vi&&te(H%2?Tn+7:Tn,.1+.035*H)),Pi=H}if(at+=h,!Vi&&at>13&&(at=0,Ue=(Ue+1)%Ne.length,oe.forEach((H,G)=>H.os.forEach($=>$.frequency.setTargetAtTime(Ne[Ue][G],T,1.3)))),un-=h*(1+N*2)*(w?.35+.65*bs:1),un<=0){un=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*Je);let H=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((Qe||Nt||ve)&&p>=W.ring[0])&&!(w&&Us===2)&&Ht(Lt[H]*(Ue===1&&!Vi?.943874:1),(b?.05:.035)*(1-.5*Je)*(w?.6+.4*bs:1),0,3)}},ereignis(h,p){if(!fe||ue)return;let f=d.currentTime;if(Vi&&Y1(h,p,f),h==="bruch"){let b=d.createOscillator(),S=d.createGain();b.type="sine",b.frequency.setValueAtTime(96,f),b.frequency.exponentialRampToValueAtTime(30,f+1.5);let T=Qe||ve?.36:vs?M>=3?.42:.6:1;S.gain.setValueAtTime(.9*T,f),S.gain.exponentialRampToValueAtTime(1e-4,f+2),b.connect(S),S.connect(I),b.start(f),b.stop(f+2.1);let C=d.createBufferSource(),N=d.createBiquadFilter(),H=d.createGain();C.buffer=bi(1.6,1.5),N.type="lowpass",N.frequency.setValueAtTime(8e3,f),N.frequency.exponentialRampToValueAtTime(160,f+1.4),H.gain.value=.4*T,C.connect(N),N.connect(H),H.connect(I),H.connect(V),C.start(f),(ut==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:ut==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((G,$)=>Ht(G,(Qe?.07:.11)*(T<1?.7:1),.03+$*.07,4.5)),nt=.5,ds()}else if(h==="werk"&&!vs){let b=d.createOscillator(),S=d.createGain();b.type="sine",b.frequency.setValueAtTime(110,f),b.frequency.exponentialRampToValueAtTime(41,f+1.2),S.gain.setValueAtTime(.55,f),S.gain.exponentialRampToValueAtTime(1e-4,f+1.6),b.connect(S),S.connect(I),b.start(f),b.stop(f+1.7);let T=d.createBufferSource(),C=d.createBiquadFilter(),N=d.createGain();T.buffer=bi(1.3,1.8),C.type="lowpass",C.frequency.setValueAtTime(400,f),C.frequency.exponentialRampToValueAtTime(5200,f+.5),N.gain.value=.16,T.connect(C),C.connect(N),N.connect(I),N.connect(V),T.start(f),(l==="s"?p?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:p?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((H,G)=>Ht(H,.1-G*.012,.04+G*.09,4.2))}else if(h==="ring"){ut==="w"?(Ht(1318.51,.075,0,3.6),Ht(2637.02,.03,.02,3),Ht(1760,.035,.09,3.2)):(Ht(1174.66,.075,0,3.6),Ht(2349.32,.04,.02,3),Ht(1760,.035,.09,3.2));let b=d.createBufferSource(),S=d.createBiquadFilter(),T=d.createGain();b.buffer=bi(1.1,1.6),S.type="bandpass",S.Q.value=1.1,S.frequency.value=1500,T.gain.setValueAtTime(1e-4,f),T.gain.exponentialRampToValueAtTime(.04,f+.12),T.gain.exponentialRampToValueAtTime(1e-4,f+1),b.connect(S),S.connect(T),T.connect(I),T.connect(V),b.start(f)}else if(h==="enger")Ht(ut==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let b=d.createOscillator(),S=d.createOscillator(),T=d.createGain();b.type="sine",S.type="sine",b.frequency.value=ut==="v"?98:ut==="w"?110:l==="z2"?73.42:65.41,S.frequency.value=b.frequency.value*2;let C=d.createGain();C.gain.value=.3,S.connect(C),C.connect(T),T.gain.setValueAtTime(1e-4,f),T.gain.exponentialRampToValueAtTime(.4,f+.02),T.gain.exponentialRampToValueAtTime(1e-4,f+1.4),b.connect(T),T.connect(I),T.connect(V),b.start(f),S.start(f),b.stop(f+1.5),S.stop(f+1.5);let N=d.createBufferSource(),H=d.createBiquadFilter(),G=d.createGain();N.buffer=bi(.7,3),H.type="lowpass",H.frequency.value=1500,H.Q.value=.5,G.gain.value=.13,N.connect(H),H.connect(G),G.connect(I),G.connect(V),N.start(f),(ut==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach(($,J)=>Ht($[0],$[1],.02+J*.045,4.2))}else if(h==="muendung"&&!it&&!Nt&&!ve&&!w){let b=Lt[2+p%8];Ht(b,.05,0,3.4),Ht(b*1.5,.018,.06,2.6);let S=d.createOscillator(),T=d.createGain();S.type="sine",S.frequency.value=b/4,T.gain.setValueAtTime(1e-4,f),T.gain.exponentialRampToValueAtTime(.07,f+.12),T.gain.exponentialRampToValueAtTime(1e-4,f+1.6),S.connect(T),T.connect(I),S.start(f),S.stop(f+1.7)}else if(h==="zuenden")Ht(1174.66,.11,0,3.6),Ht(2349.32,.035,.015,2.2),Ht(1760,.045,.11,3.2);else if(h==="welle")Ht(Lt[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")Ht(Lt[4+p%9],.016,0,.8);else if(h==="funke")Ht(1174.66,.09,0,3),Ht(1760,.06,.12,3.4);else if(h==="feld")Ht(1174.66,.045,0,2.6),Ht(1760,.03,.12,2.8);else if(h==="bahn")Ht(Lt[2+p%7],.04,0,2.2);else if(h==="idee")gn=v(p,0,1);else if(h==="wunsch"){let b=Yn[Math.min(Yn.length-1,Math.floor(gn*Yn.length))];Kt(b,.13),Ht(b*1.5,.04,.07,2.2)}},ducke(h){Te=h,d&&fe&&I.gain.setTargetAtTime(Ii(),d.currentTime,h?vs?.7:.25:.8)},pegel(){if(!q)return 0;let h=new Float32Array(q.fftSize);q.getFloatTimeDomainData(h);let p=0;for(let f=0;f<h.length;f++)p+=h[f]*h[f];return Math.sqrt(p/h.length)},muendung(h,p){return w&&fe&&!ue&&d?H1(h,p,d.currentTime):null},s2(){return w?{wach:+bs.toFixed(2),mod:Us,bau:+ua.toFixed(2),spann:+v0.toFixed(2),zu:ke,teil:be,nachWerk:Un,steh:+Fl.toFixed(1),ruhTakte:Oa}:null},zustand(){return d?d.state:"keiner"},messer(){return q},leiser(){return Je},stille(h){Math.abs(h-Ls)<.01||(Ls=h,d&&fe&&!Te&&I.gain.setTargetAtTime(Ii(),d.currentTime,.6))},stilleWert(){return Ls}}})(r);function wr(l){let M=l.length,w=[];for(let d=0;d<M;d++){let I=l[Math.max(0,d-1)],Z=l[Math.min(M-1,d+1)],V=(Z[1]-I[1])/(Z[0]-I[0]);if(d>0&&d<M-1){let q=(l[d][1]-I[1])/(l[d][0]-I[0]),oe=(Z[1]-l[d][1])/(Z[0]-l[d][0]);V=q*oe<=0?0:Math.sign(q)*Math.min(Math.abs(V),3*Math.abs(q),3*Math.abs(oe))}w.push(V)}return function(d){let I=0;for(;I<M-2&&d>l[I+1][0];)I++;let Z=l[I],V=l[I+1],q=V[0]-Z[0],oe=v((d-Z[0])/q,0,1),me=oe*oe,pe=me*oe;return(2*pe-3*me+1)*Z[1]+(pe-2*me+oe)*q*w[I]+(-2*pe+3*me)*V[1]+(pe-me)*q*w[I+1]}}let Tv=1.35,cm=.25,Df=[5,5],Uf=null,gl=null,um=null,hm=null,fm=null,dm=null,pm=null,mm=null,gm=null,xo=45,Av=112;function Rv(){let l=an.aspect,M=Math.tan(xo*Math.PI/360),w=l<.8;Df=ft.map(Je=>Math.max(Je.b/((w?.94:.7)*2*M*l),Je.h/(.62*2*M)));let[d,I]=ft,Z=Df,V=gt,q=W,oe=w?1.25:1;gl=wr([[0,Ge],[q.auftakt,Ge+.1],[q.ideen[0],Et],[.106,Et+(qt-Et)*.205],[.13,Et+(qt-Et)*.494],[.152,Et+(qt-Et)*.759],[q.ideen[1],qt],[q.zuend,Dt],[q.schuss,Dt+Dn],[q.loesungen,Dt+Dn+.55],[q.linie,Mt(Ie-1)+.35],[.32,-2.3],[.347,-1.15],[q.eintritt,zt-.05],[q.bruch,0],[.378,3.4],[.392,5.2],[q.faecher,7.6],[q.lenken[0],A],[q.lenken[1],Ee],[q.bahnen,Ee+2.2],[.62,d.oben_s-2.8],[q.werk1[0],d.oben_s],[q.werk1[1],d.unten_s+.4],[q.werk1[2],d.unten_s+1.3],[q.andere,d.unten_s+4.8],[.762,I.oben_s-3.85],[q.werk2[0],I.oben_s],[q.werk2[1],I.unten_s+.4],[q.werk2[2],I.unten_s+1.3],[.875,I.unten_s+5],[.915,V-2.5],[q.schluss,V],[.945,V+1.5],[1,V+3]]);let me=w?.74:1,pe=[[0,.05,4.4],[q.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[q.ideen[1],.03,6.4],[.1815,-.02,5.95],[q.zuend,-.06,5],[q.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Je=>[Je[0],gl(Je[0])-Je[1]*2*Je[2]*me*M,Je[2]*me]),ue=Je=>[Je,gl(Je)-Tv];Uf=wr(pe.map(Je=>[Je[0],Je[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],ue(.408),ue(q.faecher),ue(q.lenken[0]),ue(q.lenken[1]),ue(q.bahnen),ue(.62),[.638,d.s-2.9],[q.werk1[1],d.s-.12],[q.werk1[2],d.s+.45],ue(q.andere),ue(.762),[.779,I.s-3],[q.werk2[1],I.s-.12],[q.werk2[2],I.s+.45],ue(.875),[.915,V-3.2],[.935,V-.1],[1,V]]));let fe=w?(6*tn+1.6)/(2*M*l):Math.max(v(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*l)),Te=6.2;Av=w?0:112,um=wr(pe.map(Je=>[Je[1],Je[2]]).concat([[-3.3,6.3*me],[-1.6,(w?5.3:6)*oe],[-.4,(w?5.35:5.45)*oe],[1.5,5.6*oe],[4.2,fe*.94],[6.5,fe],[d.s-6.2,fe],[d.s-1.6,Z[0]],[d.s+.8,Z[0]],[d.s+5.5,fe],[I.s-6.5,fe],[I.s-1.6,Z[1]],[I.s+.8,Z[1]],[V-2,Te],[V,Te]])),hm=wr([[Ge-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[V,0]]),fm=wr([[Ge-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[d.s-5.5,.5],[d.s-1.2,0],[d.s+.8,0],[d.s+4.5,.5],[I.s-5.5,.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,.5],[V-6,.5],[V-1,0],[V,0]]),dm=wr([[Ge-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[d.s-5.5,1.5],[d.s-1.2,0],[d.s+.8,0],[d.s+4.5,1.5],[I.s-5.5,1.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,1.5],[V-6,1.5],[V-1,0],[V,0]]),Qc=u0(),pm=wr([[Ge-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,We],[V,We]]),mm=wr([[Ge-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,We],[V,We]]),gm=wr([[Ge-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[d.s-4,.42],[d.s-1.2,.24],[d.s+.8,.24],[d.s+5,.42],[I.s-4,.42],[I.s-1.2,.24],[I.s+.8,.24],[I.s+5,.42],[V-3,.4],[V-.5,.17],[V,.17]]),cm=.04*2*4.5*me*M*l,Tt.uRadK.value=w?.85:1,Bn(w),Vv()}let ji=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(l=>{let M=l.getAttribute("data-lw-st").split(",");return{el:l,von:+M[0],bis:+M[1],ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(w=>({el:w,ab:+w.getAttribute("data-lw-ab")})),bleibt:l.querySelector(".lw-bleibt")}}),vm=ji.find(l=>l.ort==="anfrage"),Uc=vm?vm.von:.935;function xm(l){let M=ji.length?ji[0].ort:"";return ji.forEach(w=>{w.ort&&l>=w.von-.004&&(M=w.ort)}),M}c&&ji.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let _m=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Fc=e.querySelector(".lw-weg"),_o=0;function ym(){return _o||(_o=Math.max(1,(Fc?Fc.offsetHeight:i.scrollHeight)-innerHeight)),_o}window.addEventListener("resize",function(){_o=0}),window.addEventListener("load",function(){_o=0});let vl=1,Cv=0;function Pv(){if(vl>ji.length||Cv++%3)return;let l=vl>1?ji[vl-1]:null,M=ji[vl]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",c&&(l.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),vl++}let Mm=-9,bm=-9,Sm=0;function Iv(l,M){let w=innerHeight;Math.abs(l-Mm)<1e-6&&Math.abs(M-bm)<.004&&w===Sm||(Mm=l,bm=M,Sm=w,ji.forEach((d,I)=>{let Z=d.dv||(d.dv=1/Vf(d.von)),V=d.db||(d.db=1/Vf(d.bis)),q=d.von<=0?1:x(d.von-.004*Z,d.von+.012*Z,l),oe=d.bis>=1?1:1-x(d.bis-.012*V,d.bis+.004*V,l),me=Math.min(q,oe);if(me<=0&&d.sicht===0&&!(d.bleibt&&l>d.bis&&l<d.bis+.06))return;let pe=me;if(d.bleibt){let fe=1-x(d.bis+.03*V,d.bis+.044*V,l),Te=Math.min(q,fe);pe=Math.max(me,Te);let Je=pe>.001?me/pe:0;d.el.style.setProperty("--lw-rest",Je.toFixed(3)),d.el.style.setProperty("--lw-glanz",v((Te-me)*1.4,0,1).toFixed(3))}if(d.sicht=pe,d.el.style.opacity=pe.toFixed(3),c){let fe=pe>.001;fe!==d.daV&&(d.daV=fe,d.el.style.visibility=fe?"":"hidden")}let ue=I===0?-x(0,W.auftakt*1.12,l)*.12*w:(oe-q)*.07*w+((d.von+d.bis)/2-l)*60;d.el.style.transform="translate3d("+(d.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+ue.toFixed(1)+"px,0)",d.el.classList.toggle("lw-da",me>.6),d.spaet.forEach(fe=>{fe.el.style.opacity=(x(fe.ab,fe.ab+.014/Vf(fe.ab),l)*(d.bleibt&&pe>.001?me/pe:1)).toFixed(3)})}),_m.forEach(d=>{let I=+d.getAttribute("data-lw-sprung");d.setAttribute("aria-current",Math.abs(l-I)<.06?"true":"false")}))}function Nc(l,M){window.scrollTo({top:Gf(l)*ym(),behavior:M?"auto":"smooth"})}ji.forEach((l,M)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||Nc(M===0?0:(l.von+l.bis)/2,!0)})}),_m.forEach(l=>{l.addEventListener("click",function(){Nc(+l.getAttribute("data-lw-sprung"))})});let wm=document.querySelector("#menue [data-kontakt]");wm&&wm.addEventListener("click",function(l){l.preventDefault(),Nc(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let M=xm(Math.max(0,cn));M==="loesungen"&&!/\/lichtwerk\/([o-z]{1,2}\d?\/)?$/.test(l.getAttribute("href").split("#")[0])&&(M="linie"),l.href=l.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let xl=e.querySelector(".lw-weiter"),Ff=xl?xl.querySelector("span"):null,Em=performance.now(),Nf=!1,Bf=0,Cb=e.querySelector(".lw-start"),lr=null;function Er(){let l=nn.laeuft();i.classList.toggle("lw-ton-an",l),lr&&(lr.setAttribute("aria-pressed",l?"true":"false"),lr.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),lr.title=l?"Musik aus":"Musik an")}function Bc(){i.classList.add("lw-gewaehlt"),Bf=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(lr=document.createElement("button"),lr.type="button",lr.className="rund lw-ton",lr.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(lr,l.firstChild),lr.addEventListener("click",function(){nn.laeuft()||nn.aus()?nn.schalte():nn.start(),Er(),Bc()}));let M=e.querySelector("[data-lw-los]"),w=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){nn.aus()?nn.schalte():nn.start(),Er(),Bc(),nn.ereignis("funke"),Tt.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),w&&w.addEventListener("click",function(){nn.aus()||nn.schalte(),Er(),Bc()});let d="";try{d=sessionStorage.getItem("lw-ton")||""}catch{}if(d&&i.classList.add("lw-gewaehlt"),d==="an"){nn.start();let V=function(){nn.start(),Er(),window.removeEventListener("pointerdown",V,!0),window.removeEventListener("keydown",V,!0)};window.addEventListener("pointerdown",V,!0),window.addEventListener("keydown",V,!0)}let I=["pointerdown","pointerup","touchend","keydown","click"],Z=function(){if(nn.aus())return;let V=nn.laeuft();nn.start(),Er(),!V&&nn.laeuft()&&Bc(),nn.zustand()==="running"&&I.forEach(q=>window.removeEventListener(q,Z,!0))};I.forEach(V=>window.addEventListener(V,Z,!0)),Er()})();let Of=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Ri=e.querySelector(".lw-live"),zf=Ri?Ri.querySelector("iframe"):null,Lv=Ri?Ri.querySelector("[data-lw-live-name]"):null,Dv=Ri?Ri.querySelector("[data-lw-live-neu]"):null,Cs=!1;function Tm(l){let M=ft[l],w=Of[l];if(!Ri||Cs)return;let d=w.getBoundingClientRect();Ri.style.setProperty("--x",d.left+"px"),Ri.style.setProperty("--y",d.top+"px"),Ri.style.setProperty("--w",d.width+"px"),Ri.style.setProperty("--h",d.height+"px"),Lv.textContent=M.name,Dv.href=M.url.split("?")[0],zf.title="Website "+M.name,zf.src=M.url,Ri.hidden=!1,Ri.offsetWidth,Ri.classList.add("lw-auf"),i.classList.add("lw-fest"),Cs=!0,nn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let I=Ri.querySelector("[data-lw-live-zu]");I&&I.focus()}function Oc(l){if(Cs){if(Cs=!1,Ri.classList.remove("lw-auf"),i.classList.remove("lw-fest"),nn.ducke(!1),setTimeout(function(){Cs||(Ri.hidden=!0,zf.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}hd.getDelta(),Bf=performance.now()+7e3}}if(Of.forEach((l,M)=>{l.addEventListener("click",function(){nn.start(),Er(),Tm(M)})}),Ri){let l=Ri.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){Oc(!1)})}window.addEventListener("popstate",function(){Oc(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&Cs&&Oc(!1)});let Qr=e.querySelector("form"),yo=0,Uv=0;function Fv(){if(!Qr)return;let l=w=>{let d=Qr.querySelector('[name="'+w+'"]');return d&&d.value.trim()?1:0},M=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");M>yo&&nn.ereignis("feld"),yo=M,Qr.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}Qr&&(Qr.addEventListener("input",function(){Tt.uPuls.value=Math.min(1,Tt.uPuls.value+.5),nn.ereignis("tipp",Uv++),Fv()}),Qr.addEventListener("focusin",function(){Tt.uPuls.value=Math.max(Tt.uPuls.value,.6),nn.start(),Er()}));let kf=!1,jr=0,cn=-1,_l=0,Mi=0,ea=0,ta=0,Tr=0,na=0,ia=!1,cr=null,Am=0,La=0,sa=0,yl=0;window.addEventListener("wheel",function(l){!Cs&&l.deltaX&&(sa=v(sa+l.deltaX*.0018,-1,1)),!Cs&&cn>.985&&l.deltaY&&(ur=v(ur+l.deltaY*.0011,0,1))},{passive:!0});let ur=0,zc=null;window.addEventListener("touchstart",function(l){zc=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(zc===null||!l.touches[0]||cn<.985)return;let M=l.touches[0].clientY;ur=v(ur+(zc-M)*.0025,0,1),zc=M},{passive:!0}),document.addEventListener("keydown",function(l){cn<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?ur=v(ur+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(ur=v(ur-.15,0,1)))}),document.addEventListener("keydown",function(l){Cs||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?sa=v(sa-.55,-1,1):l.key==="ArrowRight"&&(sa=v(sa+.55,-1,1)))});let Rm=1960,Cm=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Nv=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Pm=l=>M=>{let w=0;for(;w<l.length-2&&M>l[w+1][0];)w++;let d=l[w],I=l[w+1];return d[1]+(I[1]-d[1])*x(d[0],I[0],M)},Im=[[.546,0],[.556,.75],[.616,.75],[.626,0]],Hf=Pm((l=>{let M=l.findIndex(w=>w[0]>=Im[0][0]);return l.slice(0,M).concat(Im,l.slice(M)).map(w=>a&&(w[0]===.736||w[0]===.766)?[w[0],.9]:w)})(c?Nv:Cm)),hr={r:Rm/1400},Ar=4e3,fr=new Float64Array(Ar+1);{let l=1/Ar,M=I=>{let Z=0,V=I(0);for(let q=1;q<=Ar;q++){let oe=I(q*l);Z+=(V+oe)*l/2,V=oe}return Z};hr.f=1+(hr.r-1)/M(Pm(Cm));let w=0,d=Hf(0);for(let I=1;I<=Ar;I++){let Z=Hf(I*l);w+=(d+Z)*l/2,d=Z,fr[I]=w}{hr.r=1+(hr.f-1)*w;let I=hr.r*1400-Rm;if(Fc&&I>.5){let Z=document.createElement("div");Z.style.height=I.toFixed(1)+"vh",Fc.appendChild(Z),_o=0}}for(let I=0;I<=Ar;I++)fr[I]=I*l+(hr.f-1)*fr[I]}function Vf(l){return 1+(hr.f-1)*Hf(l)}function Gf(l){let M=v(l,0,1)*Ar,w=Math.min(Ar-1,Math.floor(M));return v((fr[w]+(fr[w+1]-fr[w])*(M-w))/hr.r,0,1)}function Bv(l){let M=v(l,0,1)*hr.r,w=0,d=Ar;for(;d-w>1;){let I=w+d>>1;fr[I]<=M?w=I:d=I}return v((w+(M-fr[w])/Math.max(1e-12,fr[d]-fr[w]))/Ar,0,1)}function kc(){jr=cr!==null?cr:Bv(v((window.scrollY||i.scrollTop)/ym(),0,1))}window.addEventListener("scroll",function(){kc(),Em=performance.now(),(window.scrollY||0)>30&&(Nf=!0,jr>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Rr=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let M=l.clientX/innerWidth*2-1,w=l.clientY/innerHeight*2-1;if(Am+=Math.hypot(M-ea,w-ta),ea=M,ta=w,ia=!0,kf=l.pointerType==="mouse",Rr&&l.pointerType==="mouse"){Rr.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",Rr.classList.add("lw-an");let d=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Rr.classList.toggle("lw-tauchen",!!(d&&d.hasAttribute("data-lw-tauch"))),Rr.classList.toggle("lw-klick",!!(d&&!d.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){ia=!1,Rr&&Rr.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(ia=!1)});let Hc=new mc,Ib=g(),Ks=g(),Lm=new Hs,Mo=g();function Ov(l,M,w){return Hc.setFromCamera({x:l,y:-M},an),an.getWorldDirection(Ks),Lm.setFromNormalAndCoplanarPoint(Ks,Mo),Hc.ray.intersectPlane(Lm,w)}window.addEventListener("pointerdown",function(l){if(Cs)return;let M=l.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let w=Ov(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,g());w&&(Tt.uWelle1.value.set(w.x,w.y,w.z,Tt.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!nn.aus()&&(nn.start(),Er()),nn.ereignis("welle"))});let Dm=e.querySelector(".lw-buehne"),ms={w:0,h:0,pr:0,sch:0};function Wf(){let l=Dm.clientWidth||innerWidth,M=Dm.clientHeight||innerHeight,w=l/M,d=yi.getPixelRatio(),I=M;c&&ms.w===l&&ms.pr===d&&ms.sch===Zs&&Math.abs(M-ms.h)<ms.h*.22&&(I=ms.h),(ms.w!==l||ms.h!==I||ms.pr!==d||ms.sch!==Zs)&&(ms.w=l,ms.h=I,ms.pr=d,ms.sch=Zs,yi.setSize(l,I,!1),Ia.setPixelRatio(d),Ia.setSize(l,I),Tf.setSize(Math.max(2,Math.round(l*d*(c?.5:.75))),Math.max(2,Math.round(I*d*(c?.5:.75))))),Pa.uniforms.uAufl.value.set(l*d,I*d),an.aspect=w,xo=w>=1.25?45:v(2*Math.atan(Math.tan(27*Math.PI/180)/w)*180/Math.PI,45,92),an.fov=xo,an.updateProjectionMatrix();let Z=I*d;Tt.uSeit.value=w,Tt.uTanH.value=Math.tan(xo*Math.PI/360),Tt.uBildPx.value=Z,Tt.leereGroesse.value=Z*.012,Tt.staubGroesse.value=Z*.014,Tt.ideenGroesse.value=Z*.028,Tt.flussGroesse.value=Z*.01,Rv(),cn=-1,bo.forEach(V=>{V.breit=0})}let Um=e.querySelector(".lw-schilder"),bo=[],Ml=g();function Vc(l,M){let w=document.createElement("span");w.className="lw-schild"+(M?" "+M:""),w.innerHTML=l,Um&&Um.appendChild(w);let d={el:w,ort:g(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(I,Z,V){let q=v(I||0,0,1),oe=1;if(d.k=1,q>.004){Ml.copy(d.ort).applyMatrix4(an.matrixWorldInverse);let me=-Ml.z;if(me<.3)q=0;else{q*=x(d.nah*.5,d.nah,me)*(1-x(d.fern*.7,d.fern,me)),oe=d.fest?1:v(5.5/me,d.kMin||.55,d.kMax||1.3),d.zug&&(oe*=1-.3*d.zug),d.k=oe,Ml.applyMatrix4(an.projectionMatrix),d.breit||(d.breit=Math.max(w.offsetWidth,d.platz?d.platz.offsetWidth:0)||1);let pe=d.breit*oe/2;d.x=d.randX?d.randX>0?innerWidth-16-pe:16+pe:v((Ml.x*.5+.5)*innerWidth+(Z||0)+d.seite*(pe+d.luft),pe+10,innerWidth-pe-10),d.y=(-Ml.y*.5+.5)*innerHeight+(V||0)+d.hoch,q*=x(c?112:64,c?150:104,d.y)}}if(q<=.004){d.da&&(d.da=!1,w.style.opacity="0",w.style.visibility="hidden");return}d.da||(d.da=!0,w.style.visibility="visible"),w.style.opacity=q.toFixed(3),w.style.transform="translate3d("+d.x.toFixed(1)+"px,"+d.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+oe.toFixed(3)+")"}};return bo.push(d),d}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){bo.forEach(l=>{l.breit=0})});let Gc=e.querySelector(".lw-satzpunkt"),So=ji.length?ji[0].el:null,mi=g(),bl=g(),Lb=g(),ki=g(),Da=0,Db=0,Ub=0,Fb=0,zv=-1,Ua=0,Nb=0,Fm=0,Nm=0,Bm=0,ra=g(),Om=g(),Bb=g(),gs=g(),zm=g(),wo=new Ti,km=new Ti;function Ob(l,M){if(Da<.3)return-1;let w=-1,d=c?38:26;for(let I=0;I<Mn;I++){let Z=tt[I];if(Z.sx<-900)continue;let V=Math.hypot(Z.sx-l,Z.sy-M);V<d&&(d=V,w=I)}return w}let kv=null,zb=6,Wc=-9,qf=.5,Xf=2.2,qc=-1,Hm=0,Zf=!1,Vm=0,Gm=0,kb=null,Eo=-9,Yf=-99,Kf=0,Wm=.8,Hv=.02,qm=.095,Hi=0,$s=0,Fa=0,Xc=Rt,Na=null,dr=-99,$f=-99,aa=null,Jf=0,Xm=new Ti,Zm=new Ti,Qf=g(),Ym=new Ti,Sl=0,To=0,jf=-9,Km=!1,wl=g(0,-Dt,0),El=0,Tl=0;function $m(l,M){let w=x(Ge+.05,Ge+.7,l)*(1-x(Et+.9,qt-.45,l));return M.set(Math.sin((l-Ge)*1.9)*cm*w,-l,0)}function Hb(l,M,w){Hc.setFromCamera({x:l/innerWidth*2-1,y:-(M/innerHeight*2-1)},an);let d=Hc.ray;return Math.abs(d.direction.z)<1e-5?null:w.copy(d.direction).multiplyScalar(-d.origin.z/d.direction.z).add(d.origin)}function Vv(){tt.forEach(function(l){$m(Et+(qt-Et)*l.g,l.heim).add(l.ab)})}let Al=Vc(xe.funke,c?"lw-marke lw-mittig":"lw-marke");c?Al.hoch=30:(Al.seite=1,Al.luft=20),Al.wo=function(){return Al.ort.copy(mi),x(W.funke[0]+.001,W.funke[0]+.012,cn)*(1-x(W.funke[1]-.01,W.funke[1]+.001,cn))};function Zc(l,M){let w=Vc(l,"lw-wunsch");return w.kMin=.98,c?(w.seite=M?1:-1,w.luft=-22,w.hoch=-19,w.kMax=1):(w.seite=M?1:-1,w.luft=13,w.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),w}let Jm=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',Gv=xe.fest.slice(),Yc=[];function Wv(){let l=Gv.shift();if(!l){let M=xe.versteckt.filter(w=>Yc.indexOf(w)<0);l=M[Math.floor(Math.random()*M.length)]||xe.versteckt[0]}return Yc.push(l),Yc.length>10&&Yc.shift(),l}let qv=[];for(let l=0;l<6;l++){let M=Zc("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let w=tt[M.pt];M.ort.copy(w.ort);let d=w.sx>=innerWidth/2;return d!==M.rechts&&(M.rechts=d,M.seite=d?1:-1,M.breit=0,c||(M.el.classList.toggle("lw-nach-rechts",d),M.el.classList.toggle("lw-nach-links",!d))),M.a},qv.push(M)}let Ci=tt.map((l,M)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,M)),ed=(function(){let l=xe.versteckt.slice();for(let M=l.length-1;M>0;M--){let w=Math.floor(R()*(M+1)),d=l[M];l[M]=l[w],l[w]=d}return xe.fest.concat(l).map(function(M){let w=Zc(Jm(M),!0);w.el.classList.add("lw-versteckt"),w.text=M,w.id=null,w.hoch0=w.hoch;let d=null;return w.wo=function(){let I=w.id;return!I||I.lbl<.004?(d=null,w.zug=0,0):(w.ort.copy(I.ort),d===null&&(d=I.sx>=ls||I.sx<-900,w.seite=c?0:d?1:-1,w.breit=0,c||(w.el.classList.toggle("lw-nach-rechts",d),w.el.classList.toggle("lw-nach-links",!d)),w.el.classList.remove("lw-plopp"),w.el.offsetWidth,w.el.classList.add("lw-plopp")),w.hoch=w.hoch0+(I.schieb||0),w.zug=I.zug||0,I.lbl*(I.dimm===void 0?1:I.dimm)*x(Ps-8,Ps-34,I.sy+w.hoch+12))},w})})(),Kc=()=>ed.find(l=>!l.id)||ed.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||ed.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,M)=>(l.id.seit||0)-(M.id.seit||0))[0];function Xv(l){if(l.schild)return!0;let M=Kc();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=l,l.schild=M,l.spruch=M.text,!0):!1}tt.forEach(function(l){if(!l.text)return;let M=Zc(l.text,l.ab.x>0);if(!l.versteckt){M.wo=function(){return M.ort.copy(l.ort),l.sicht};return}M.el.classList.add("lw-versteckt");let w=null,d=!1;M.wo=function(){if(l.sicht<.004)return d=!1,0;d||(d=!0,M.el.innerHTML=Jm(Wv()),M.breit=0),M.ort.copy(l.ort);let I=l.sx>=innerWidth/2;return I!==w&&(w=I,M.seite=I?1:-1,M.breit=0,c||(M.el.classList.toggle("lw-nach-rechts",I),M.el.classList.toggle("lw-nach-links",!I))),l.sicht}});let ls=0,Cr=0,td=ji.find(l=>l.ort==="ideen")||null,Qm=td?td.el.querySelector("h2"):null,Ps=600,Zv=["funke","linie","loesungen"].map(l=>ji.find(M=>M.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function Yv(){let l=Qm?Qm.getBoundingClientRect().top-(td.sicht<.5?innerHeight*.075:0):innerHeight*.74;Zv.forEach(M=>{M.s.sicht>.03&&(l=Math.min(l,M.h2.getBoundingClientRect().top))}),Ps=l}function nd(l,M){let w=innerWidth,d=innerHeight;if(l.sx<-900)return!1;let I=l.schild||Kc(),Z=(I&&(I.breit||I.el.offsetWidth)||230)*v(5.5/Math.max(.5,Tt.uFokus.value-l.nah),.98,1.3);if(c)return(M?l.vz<.3||l.nah<.35||l.sy<172||l.sy>Ps-60:l.vz<.1||l.sy<120||l.sy>Ps-26)?!1:!(Math.abs(l.sy-19-Cr)<32&&Math.abs(v(l.sx,Z/2+10,w-Z/2-10)-ls)<Z/2+22);if(M){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(d*.69,Ps-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>Ps-30||l.sx<8||l.sx>w-8)return!1;let V=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=ls;if((V?w-l.sx:l.sx)<13+Z+(M?18:0))return!1;let q=V?l.sx:l.sx-13-Z,oe=V?l.sx+13+Z:l.sx;return!(Math.abs(l.sy-Cr)<34&&ls>q-26&&ls<oe+26)}function Kv(l){let M=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(c)return l.sy>=110&&l.sy<=Ps-26&&l.sx>20&&l.sx<M-20;if(l.sy<80||l.sy>Ps-30||l.sx<8||l.sx>M-8)return!1;let w=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?M-l.sx:l.sx)>=13+w*.9}let jm=new Ti,id=g(),e0=g(),Rl=g();function $v(l){let M=Ua;if(M<.05)return 1.5;e0.set(gs.x/M,gs.y/M,0),id.copy(l.weit).applyQuaternion(wo);let w=innerHeight/(2*Math.tan(an.fov*Math.PI/360)),d=Tt.uFokus.value,I=Math.max(.01,id.length()),Z=0;for(let V=1;V<=6;V++){let q=V*.25;jm.setFromAxisAngle(e0,M*q),Rl.copy(id).applyQuaternion(jm);let oe=w/Math.max(1,d-Rl.z),me=ls+Rl.x*oe,pe=Cr-Rl.y*oe;if(Rl.z/I<.06||pe<96||pe>Ps-36||me<40||me>innerWidth-40)break;Z=q}return Z}function Jv(l){let M=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>Ps-56)return!1;if(c)return!0;let w=l.schild||Kc(),d=(w&&(w.breit||w.el.offsetWidth)||230)*1.06,I=l.sx>=ls;if((I?M-l.sx:l.sx)<13+d+10)return!1;let Z=I?l.sx:l.sx-13-d,V=I?l.sx+13+d:l.sx;return!(Math.abs(l.sy-Cr)<34&&ls>Z-26&&ls<V+26)}function Qv(l){let M=l.schild||Kc(),w=(M&&M.breit||230)*1.1,d=l.sx>=ls,I=c?v(l.sx,w/2+10,innerWidth-w/2-10)-w/2:d?l.sx:l.sx-15-w,Z=I+w+(c?0:15),V=l.sy+(c?-19:0);for(let q=0;q<Ci.length;q++){let oe=tt[Ci[q]];if(oe===l||!(oe.zeigen&&oe.t===0||oe.lbl>.02)||oe.sx<-900)continue;if(Math.abs(oe.sy-l.sy)<26&&Math.abs(oe.sx-l.sx)<70)return!1;let me=oe.schild;if(!me)continue;let pe=(me.breit||230)*(me.k||1)/2,ue=me.da?me.x:oe.sx+(me.seite||0)*(pe+13),fe=me.da?me.y:oe.sy;if(Math.abs(fe-V)<42&&I<ue+pe+16&&Z>ue-pe-16)return!1}return!0}function t0(l){let M=l.schild;if(!M||l.sx<-900)return 0;let w=(M.breit||230)*(M.k||1)/2,d=(M.seite||0)*(w+(M.luft||13));for(let I=0;I<Ci.length;I++){let Z=tt[Ci[I]];if(Z===l||!(Z.lbl>.03)||!Z.schild||!Z.schild.da)continue;let V=Z.schild,q=V.breit*(V.k||1)/2;for(let oe=1;oe<=5;oe++){let me=oe/6,pe=l.sx+(ls-l.sx)*me+d,ue=l.sy+(Cr-l.sy)*me+(M.hoch||0);if(Math.abs(pe-V.x)<w+q+10&&Math.abs(ue-V.y)<30)return 0}}return 1}Cn.forEach(function(l,M){let w=Zc(l.text,l.seite>0),d=Mt(M),I=M===0,Z=M===Ie-1;w.el.classList.add("lw-antwort","lw-zufluss"),l.schild=w,c?(w.randX=l.seite,w.hoch=-34,w.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(w.luft=6,w.hoch=2),w.wo=function(){let V=Tt.uFront.value,q=V-d;return!(cn>W.zuend)||q<-B-Ke||q>1.6?0:(w.ort.copy(l.p[0]),c?(I?x(-B+.05,-B+.3,q):x(-Ke-.02,-Ke+.08,q))*(1-(Z?x(.25,.5,q):x(-.08,.02,q))):x(-B,-B+.28,q)*(1-x(.9,1.3,q)))}});let jv=1.9,n0=.14,e1=.96,t1=2.2,i0=.995,sd=l=>i0-qm-l*Hv,s0=-9,r0=0;function n1(l,M,w){let d=Math.tan(an.fov*Math.PI/360),I=v(w,Ge,zt);$m(I,bl),an.getWorldDirection(Ks);let Z=2*Math.max(.5,ki.copy(bl).sub(an.position).dot(Ks))*d/innerHeight,V=1-x(Et+.9,qt-.45,I);bl.x+=Tr*20*Z*V*La,bl.y-=na*12*Z*V*La,mi.copy(bl),gi.copy(mi).project(an),ls=(gi.x*.5+.5)*innerWidth,Cr=(-gi.y*.5+.5)*innerHeight;let q=po.material.uniforms,oe=1,me=0,pe=2.4,ue=M*.045/W.auftakt,fe=Math.exp(-Math.pow((ue-.036)/.0055,2));Gm<.034&&ue>=.034&&ue<.05&&Mi>0&&(nn.ereignis("zuenden"),Wc=Pt,qf=Pt*7.31%1),Gm=ue,ue<.05?(oe=x(.031,.037,ue),me=0,pe=2.4,Gc&&(Gc.style.opacity=(1-x(.016,.025,ue)).toFixed(3)),So&&(So.style.setProperty("--lw-weg",x(.004,.026,ue).toFixed(3)),So.style.setProperty("--lw-fort",x(.002,.012,ue).toFixed(3))),Zf=!1):Zf||(Zf=!0,Gc&&(Gc.style.opacity="0"),So&&(So.style.setProperty("--lw-weg","1"),So.style.setProperty("--lw-fort","1")));let Te=(w-Et)/(qt-Et),Je=ge(M),nt=Je>0&&M<Oe;Kf=Te;let Ue=!nt&&M>=Oe?Mn:0,at=0,un=0,_t=0,it=!1;{let Kt=v((M-W.ring[0])/(W.ring[1]-W.ring[0]),0,1);Fa=1-(1-Kt)*(1-Kt)*(1-Kt)}{let Kt=v((M-W.eng[0])/(W.zuend-W.eng[0]),0,1);Hi=Kt*Kt*(.55+.45*Kt)}if($s=x(W.zuend-.003,W.zuend+.0015,M),Xc=(on+(Rt-on)*Math.pow(1-Hi,1.25))*(.1+.9*Fa),nt){let Kt=Tt.uZug.value*.18/(qt-Et),$t=x(.03,.4,Math.abs(Tt.uZug.value)),bn=x(.3,1,Je)*(1-x(Oe-.0035,Oe-4e-4,M));Da=x(sr[0],sr[1],Te)*(1-x(sr[2],sr[3],Te));{let Ln=ia?ea-Fm:0,Ce=ia?ta-Nm:0;Fm=ea,Nm=ta;let U=Math.abs(Ln)<.4&&Math.abs(Ce)<.4?1:0,be=1-Math.exp(-l*5),ke=Math.max(l,.008),Pn=1-Math.exp(-l*9);El+=(ea-El)*Pn,Tl+=(ta-Tl)*Pn;let Qt=Math.max(Math.abs(El),Math.abs(Tl)),Vn=Math.hypot(El,Tl)||1,It=jv*Math.pow(v((Qt-n0)/(e1-n0),0,1),t1)*La*(kf?1:0),ni=(-(Ln/ke)*1.35*U-El/Vn*It-yl*1+(c?.3:.03))*bn,Si=(-(Ce/ke)*1.35*U-Tl/Vn*It-v(Mi*22,-.5,.5)*bn*(1-x(.45,.62,Te)))*bn;gs.x+=(Si-gs.x)*be,gs.y+=(ni-gs.y)*be;{let An=Math.hypot(gs.x,gs.y);An>3.4&&gs.multiplyScalar(3.4/An)}let _i=Math.hypot(gs.x,gs.y);_i>1e-5&&(zm.set(gs.x/_i,gs.y/_i,0),km.setFromAxisAngle(zm,_i*l),wo.premultiply(km).normalize(),Bm+=_i*l),Ua=_i}an.getWorldDirection(Ks),Om.copy(an.position).sub(mi).normalize(),Qf.set(0,-w,0),Xm.copy(Ym).invert().premultiply(oa),Ym.copy(oa);let Ut=Ai;for(let Ln=0;Ln<Mn;Ln++){let Ce=tt[Ln],U=v((Te-(Ce.g-Ce.reise))/Ce.reise,0,1);U>0&&!Ce.los&&(Ce.flugMit=!!(Ce.zeigen&&Ce.schild));let be=U>0&&Ce.flugMit,ke=be?U*(.55+.45*U):U*U*(.3+.7*U);if(Ce.eFlug=ke,U>0&&U<1){(Ce.eAlt===null||Ce.eAlt===void 0)&&(Ce.eAlt=ke,Ce.ev=0,Ce.bew=0);let An=(ke-Ce.eAlt)/Math.max(l,.001),jn=Math.sign(Ce.ev)*x(.05,.25,Math.abs(Ce.ev));Ce.eAlt=ke,Ce.ev+=(An-Ce.ev)*(1-Math.exp(-l*6)),Ce.bew+=(jn-Ce.bew)*(1-Math.exp(-l*(jn*Ce.bew>=0&&Math.abs(jn)>Math.abs(Ce.bew)?7:4.5)))}else Ce.eAlt=null,Ce.ev=0,Ce.bew=0;let Pn=x(Ce.geb,Ce.geb+.26,Je);Ce.eb=Pn;let Qt=.8+.2*Math.sin(Pt*(.45+Ce.k%.9)+Ce.k)+.55*Math.pow(Math.max(0,Math.sin(Pt*(.11+Ce.k*7.7%.09)+Ce.k*3.1)),60),Vn=Pn*(1-x(.88,1,U)),It=.024*(1-ke);if(ra.copy(Ce.heim),!Ce.text||Ce.versteckt){gi.copy(mi).addScaledVector(Ce.weit,1+.6*(1-Pn)*(1-Pn)),ra.lerp(gi,Da);let An=Ce.weit.dot(Om),jn=An/Math.max(.01,Ce.weit.length());Ce.dvz=(Ce.dvz||0)+((jn-(Ce.vz||0))/Math.max(l,.001)-(Ce.dvz||0))*(1-Math.exp(-l*4)),Ce.vz=jn,Ce.nah=An}if(U>0){if(Ce.los||(Ce.los=g().copy(ra),Ce.tVor=U,Ce.tBew=Pt,U<.7&&(Ce.flugMit||Ce.hell>1.2)&&(Ce.schweif=Zr())),U>Ce.tVor+1e-6&&(Ce.tBew=Pt),be){let An=x(0,.4,U)*v((U-Ce.tVor)/Math.max(l,.001)/.25,0,1);An>.001&&(Zm.identity().slerp(Xm,An),Ce.los.sub(Qf).applyQuaternion(Zm).add(Qf))}Ce.tVor=U,ra.copy(Ce.los)}else Ce.los=null,Ce.flugMit=!1;if((U<=0||U>=1)&&Ce.schweif>=0){let An=Ce.schweif*(yn+1)*2;for(let jn=0;jn<(yn+1)*2;jn++)Ut.aa[An+jn]=0;Qi(Ce)}Ce.t=U;let ni=Math.exp(-Math.max(0,Pt-Ce.klick)*1.6),Si=v(U-Kt/Ce.reise,0,1);Ce.ort.set(ra.x+Math.sin(Pt*.33+Ce.k)*It,ra.y+Math.sin(Pt*.29+Ce.k*1.7)*It,ra.z).lerp(mi,ke);{let An=be?Si*(.55+.45*Si):Si*Si*(.3+.7*Si);ki.copy(ra).lerp(mi,An)}if(Ce.schweif>=0&&Ce.los){let An=Math.abs(Ce.bew||0),jn=(Ce.bew||0)<0,Jt=(be?.24:.17)*x(0,.7,An),he=Vn*x(0,.09,U)*(1-x(.8,.97,U))*(be?.62:.2*Math.min(1.5,Ce.hell))*x(0,.45,An),Se=(be?7.5:4.2)*(c?.8:1);Pr.copy(mi).sub(Ce.los).normalize();for(let Ae=0;Ae<=yn;Ae++){let hn=(Ce.schweif*(yn+1)+Ae)*2,Gn=Ae*Jt/yn,Gi=jn?Math.min(1,ke+Gn):Math.max(0,ke-Gn);gi.copy(Ce.los).lerp(mi,Gi),Ut.pos.set([gi.x,gi.y,gi.z,gi.x,gi.y,gi.z],hn*3),Ut.tan.set([Pr.x,Pr.y,Pr.z,Pr.x,Pr.y,Pr.z],hn*3),Ut.aa[hn]=Ut.aa[hn+1]=(jn?ke+Gn<1:ke>Gn)?he:0,Ut.bb[hn]=Ut.bb[hn+1]=Se*(1-.82*Ae/yn)}it=!0}Vn>.05?(gi.copy(Ce.ort).project(an),Ce.sx=(gi.x*.5+.5)*innerWidth,Ce.sy=(-gi.y*.5+.5)*innerHeight):Ce.sx=-999,Ce.hov=Ce.lbl,Oi.set([Ce.ort.x,Ce.ort.y,Ce.ort.z,ki.x,ki.y,ki.z],Ln*6);let _i=Ce.schweif>=0&&U>0?x(0,.12,U)*x(0,.5,Math.abs(Ce.bew||0)):0;zi[Ln*2]=Vn*Ce.hell*(Qt+1.3*ke)*(1+1.4*Ce.hov+2.2*ni+(be?.9:.5)*_i),zi[Ln*2+1]=Vn*Ce.hell*(U>0&&U<1?1:0)*$t*(Ce.schweif>=0?.35:1),Yr[Ln*2]=Ce.gr*(1+.6*Ce.hov+.9*ni+(be?.35:.15)*_i),bf[Ln*2]=bf[Ln*2+1]=Math.min(1,Ce.hov*1.6+(be?1:0)),Ce.sicht=Ce.versteckt?Ce.hov*Vn:x(Ce.auf,Ce.auf+.07,Te)*(1-x(.55,.92,U)),Ue+=x(0,.028,Te-Ce.g);{let An=(Te-Ce.g)/.06;An>0&&An<1&&(at+=Math.sin(An*Math.PI)*(1-An))}Te>=Ce.g&&un++,U>=.94&&_t++}at=Math.min(at,1.1),To+=(at-To)*(1-Math.exp(-l*5)),at=To;{let Ln=c?2:6,Ce=1-Math.exp(-l*7),U=Te>Wm,be=innerWidth,ke=Ua<.5,Pn=ke?1.5:.7;Yv(),Te<Wm-.02&&tt.forEach(Jt=>{Jt.fin=!1}),Ci.forEach(Jt=>{let he=tt[Jt];he.t>=.985?he.zeigen&&(he.zeigen=!1,he.sperre=Pt+2):he.t>0&&he.t<.9&&Mi<0&&he.flugMit&&!he.zeigen&&he.schild&&he.schild.id===he?(he.zeigen=!0,he.seit=Pt,he.dimm=1):he.zeigen&&he.t===0&&!(U&&he.fin?he.sx>0&&he.sx<be&&he.sy>60&&he.sy<Ps-24&&he.vz>-.3:Pt-he.seit<Pn?Kv(he):nd(he,!1))&&(he.zeigen=!1,he.fin=!1,he.sperre=Pt+1.2)}),Te<Eo-.02&&(Eo=-9);let Qt=-1,Vn=9;for(let Jt=0;Jt<Mn;Jt++){let he=tt[Jt],Se=he.g-he.reise;he.t===0&&Se>Te&&Se<Vn&&(Vn=Se,Qt=Jt)}let It=(Jt,he)=>t0(tt[he])-t0(tt[Jt])||tt[Jt].seit-tt[he].seit,ni=Jt=>!Ci.some(he=>tt[he].fin&&tt[he].finPlatz===Jt&&(tt[he].zeigen||tt[he].t>0&&tt[he].t<1));if(U){let Jt=Ci.filter(he=>{let Se=tt[he];return Se.zeigen&&Se.t===0&&!Se.fin}).sort(It);for(let he=Jt.length-1;he>=0;he--){let Se=tt[Jt[he]],Ae=0;for(;Ae<Ln&&!(ni(Ae)&&sd(Ae)>=Te+.003);)Ae++;let hn=Ae<Ln?sd(Ae):Te+.003,Gn=Math.min(qm,i0-hn);if(Gn<.03){Se.zeigen=!1;continue}Se.g=hn+Gn,Se.reise=Gn,Se.fin=!0,Se.finPlatz=Ae<Ln?Ae:-1}}else if(Qt>=0&&!tt[Qt].zeigen&&Vn-Te<.03&&Mi>0&&Vn-Eo>.055){let Jt=Ci.filter(Se=>tt[Se].t>0&&tt[Se].t<.985&&tt[Se].flugMit&&tt[Se].schild).map(Se=>tt[Se].schild.seite),he=Ci.filter(Se=>{let Ae=tt[Se];return Ae.zeigen&&Ae.t===0&&Ae.lbl>.5&&Pt-Ae.seit>.9&&(c?!Jt.length:Jt.indexOf(Ae.schild.seite)<0)}).sort(It)[0];if(he!==void 0){let Se=tt[Qt],Ae=tt[he];[Se.g,Ae.g]=[Ae.g,Se.g],[Se.reise,Ae.reise]=[Ae.reise,Se.reise],Ae.reise=.17,Ae.g=Vn+.17,Eo=Vn}}let Si=Ci.filter(Jt=>{let he=tt[Jt];return he.zeigen&&he.t===0||he.lbl>.02&&(!c||he.t===0)}).length,_i=ke?Je<.95?.4:.22:.14,An=!U;if(U)for(let Jt=0;Jt<Ln;Jt++)ni(Jt)&&sd(Jt)>=Te+.03&&(An=!0);let jn=U&&!An&&Si<2;if(jn&&(An=!0),Si<Ln&&An&&Je>.2&&Pt-jf>_i){let Jt=Ci.filter(he=>{let Se=tt[he];return!Se.zeigen&&Se.t===0&&Se.eb>.55&&!(Se.sperre>Pt)&&(U&&!jn||Se.g-Se.reise-Te>(jn?.015:.035))&&(ke?nd(Se,!0):Jv(Se)&&(Se.dauer=$v(Se))>=(Si<2?.5:.75))}).sort((he,Se)=>ke?tt[Se].nah-tt[he].nah:tt[Se].dauer-tt[he].dauer||tt[Se].nah-tt[he].nah);for(let he=0;he<Jt.length&&Si<Ln&&Pt-jf>_i;he++){let Se=tt[Jt[he]];if(Qv(Se)&&Xv(Se)&&(Se.zeigen=!0,Se.seit=Pt,Se.schieb=0,Se.dimm=1,Se.fin=jn,Se.finPlatz=-1,Se.vzMin=ke?.1:-.02,Si++,jf=Pt,Ua>.2&&Pt-s0>.28&&(s0=Pt,nn.ereignis("tipp",Jt[he])),!U)){let Ae=null;for(let hn=0;hn<Mn;hn++){let Gn=tt[hn];!Gn.zeigen&&Gn.t===0&&(!Ae||Gn.g-Gn.reise>Ae.g-Ae.reise)&&(Ae=Gn)}Ae&&Ae.g-Ae.reise>Se.g-Se.reise&&([Se.g,Ae.g]=[Ae.g,Se.g],[Se.reise,Ae.reise]=[Ae.reise,Se.reise])}}}tt.forEach(Jt=>{Jt.vorn=0}),Ci.forEach(Jt=>{let he=tt[Jt];he.dimmZ=1,he.schiebZ=0});{let Jt=Ci.filter(he=>tt[he].lbl>.03&&tt[he].schild&&tt[he].schild.da);Jt.forEach(he=>{let Se=tt[he],Ae=Se.schild,hn=Ae.breit*(Ae.k||1)/2+14,Gn=11*(Ae.k||1)+14;Math.abs(ls-Ae.x)<hn&&Math.abs(Cr-Ae.y)<Gn&&(Se.dimmZ=0,Se.t>0&&(Se.wegF=!0))});for(let he=0;he<Jt.length;he++)for(let Se=he+1;Se<Jt.length;Se++){let Ae=tt[Jt[he]],hn=tt[Jt[Se]],Gn=Ae.schild,Gi=hn.schild,rn=Gn.y-(Ae.schieb||0),At=Gi.y-(hn.schieb||0),Gt=Ae.t>0&&Pt-(Ae.tBew||-9)<.4,De=hn.t>0&&Pt-(hn.tBew||-9)<.4,Be=Gt||De;if(Math.abs(Gn.x-Gi.x)>(Gn.breit*(Gn.k||1)+Gi.breit*(Gi.k||1))/2+(Be?34:12)||Math.abs(rn-At)>=(Be?62:44))continue;if(Be){(Gt&&De?Ae.t>hn.t?Ae:hn:Gt?hn:Ae).dimmZ=0;continue}let Pe=(44-Math.abs(rn-At))/2,Ve=rn<=At?Ae:hn,ht=Ve===Ae?hn:Ae;if(Ve.schiebZ-=Pe,ht.schiebZ+=Pe,Math.abs(Gn.y-Gi.y)<(ke?21:34)&&Math.abs(Gn.x-Gi.x)<(Gn.breit*(Gn.k||1)+Gi.breit*(Gi.k||1))/2+(ke?-4:10)){let Ze=Ae.seit>hn.seit?Ae:hn;Ze.dimmZ=0,ke||(Ze.dimm=Math.min(Ze.dimm===void 0?1:Ze.dimm,.5))}}Ci.forEach(he=>{let Se=tt[he];Se.t>0&&Se.wegF?Se.dimmZ=0:Se.t===0&&(Se.wegF=!1)})}Sl=0,Ci.forEach(Jt=>{let he=tt[Jt];he.dimm=(he.dimm===void 0?1:he.dimm)+(he.dimmZ-(he.dimm===void 0?1:he.dimm))*(1-Math.exp(-l*(he.dimmZ<he.dimm?15:9))),he.schieb=(he.schieb||0)+(he.schiebZ-(he.schieb||0))*(1-Math.exp(-l*5));let Se=he.zeigen?(he.t>0?1:he.fin?x(-.35,-.05,he.vz):x(he.vzMin===void 0?.1:he.vzMin,(he.vzMin===void 0?.1:he.vzMin)+.2,he.vz))*x(.3,.7,Da):0;if(he.lbl+=(Se-he.lbl)*Ce,he.t>0){let Ae=he.sx>-900?Math.hypot(he.sx-ls,he.sy-Cr):0;(he.d0===null||he.d0===void 0)&&(he.d0=Math.max(Ae,40));let hn=Math.min(x(.08,.26,Ae/he.d0),x(22,58,Ae))*(1-x(.9,.975,he.t));hn*=1-x(.15,.5,ki.copy(he.ort).distanceTo(an.position)-mi.distanceTo(an.position)),he.lbl=Math.min(he.lbl,hn),he.zug=1-hn}else he.d0=null,he.zug=0;he.vorn=he.lbl,he.zeigen&&he.t>0&&(he.mit=!0),he.mit&&he.t<.985&&(Sl=Math.max(Sl,x(.8,.985,he.t))),he.mit&&he.t>=.95?(he.mit=!1,Mi>0&&!he.wTon&&(he.wTon=!0,Yf=Pt,nn.ereignis("wunsch",Jt))):he.t===0&&(he.mit=!1,he.wTon=!1)})}si.attributes.position.needsUpdate=!0,si.attributes.aA.needsUpdate=!0,si.attributes.aG.needsUpdate=!0,si.attributes.aS.needsUpdate=!0,Sf.striche.material.uniforms.uStrich.value=$t,(it||Ut.m.visible)&&["position","aTan","aA","aB"].forEach(Ln=>{Ut.g.attributes[Ln].needsUpdate=!0}),Ut.m.visible=it,_t>qc&&qc>=0&&Mi>0&&Pt-Hm>.075&&(Hm=Pt,nn.ereignis("idee",_t/Mn)),qc=_t}else qc=Te<=-.02?0:Mn,Da=0,zv=-1,Eo=-9,Sl=0,Ua=0,gs.set(0,0,0),To*=Math.exp(-l*1.6),M<Oe&&(To=0),at=To,Ai.m.visible&&(Ai.m.visible=!1,Ai.aa.fill(0),tt.forEach(Qi)),Ci.forEach(Kt=>{let $t=tt[Kt];$t.zeigen=!1,$t.lbl=0,$t.mit=!1,$t.zug=0});Sf.punkte.visible=Sf.striche.visible=nt;{let Kt=nt&&Da>.5&&!c;Kt!==Km&&(Km=Kt,i.classList.toggle("lw-o-wolke",Kt))}Na!==null&&Na<W.ring[0]&&M>=W.ring[0]&&M<W.eng[0]&&Mi>0&&($f=Pt,nn.ereignis("ring")),Na!==null&&Na<W.eng[0]+.003&&M>=W.eng[0]+.003&&Mi>0&&nn.ereignis("enger"),Na!==null&&Na<W.zuend&&M>=W.zuend&&Mi>0&&(dr=Pt,Tt.uWelle0.value.set(wl.x,wl.y,wl.z,Pt),nn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Na=M;let Qe=Pt-dr,Nt=dr>0&&Qe>=0&&Qe<4,ot=Nt?(1-Math.exp(-Qe*30))*Math.exp(-Qe*3):0,ve=Pt-$f,en=$f>0&&ve>=0&&ve<3&&M<W.zuend?(1-Math.exp(-ve*20))*Math.exp(-ve*2.4):0,ut=Yt.material.uniforms;Yt.visible=Fa>.002&&$s<1&&M<W.zuend+.004,Yt.visible&&(Yt.position.copy(mi),ut.uR.value=Xc,ut.uB.value=(c?.019:.0165)*(1-.4*Hi)+.005,ut.uA.value=x(0,.22,Fa)*(.8+2*Hi*Hi+.55*en)*(1-$s),ut.uEng.value=Hi,ut.uInnen.value=.1*Fa+1.25*Math.pow(Hi,1.5));let Ne=Ft.material.uniforms;if(Ft.visible=Nt||Hi>.02&&$s<1,Ft.visible){let Kt=Nt?wl:mi,$t=2*Math.max(.5,ki.copy(Kt).sub(an.position).dot(Ks))*d/innerHeight;Ft.position.copy(Kt),Ne.uPx.value=c?620:900,Ft.scale.setScalar(Ne.uPx.value*$t),Ne.uA.value=Nt?Qe:-1,Ne.uEng.value=Hi*Hi*(1-$s)}if(_n.visible=Nt&&Qe<1,_n.visible){let Kt=_n.material.uniforms;_n.position.copy(wl),Kt.uR.value=.1+(c?2.4:3.2)*(1-Math.exp(-Qe*4.5)),Kt.uB.value=.012+.03*Qe,Kt.uA.value=Math.exp(-Qe*5.5)*.55*(1-Math.exp(-Qe*40))}let Lt=ce.material.uniforms,ln=M>W.zuend,Tn=0,Yn=-1,Zt=0,gn=0;if(a&&(Jf+=((aa===null?0:(w-aa)/Math.max(l,.004))-Jf)*(1-Math.exp(-l*9))),Cn.forEach(function(Kt,$t){let bn=Mt($t),Ut=ln?v((w-(bn-B))/B,0,1):0;Kt.z.set(Ut*Ut*(3-2*Ut)*.55+Ut*.45,x(bn+.05,bn+1.05,w),x(bn-B+.3,bn-.2,w)*(1-x(bn+.9,bn+2.7,w)),ln?x(bn-B,bn-B+.32,w):0);let Ln=a?bn-(Kt.vor||0):bn,Ce=ln?x(Ln,Ln+.32,w):0;if(Tn+=Ce,a){if(w<Ln-.3||!ln)Kt.tonDa=!1,Kt.blitzZeit=-99,Kt.tAn=-99;else if(!Kt.tonDa)if(aa!==null&&aa<Ln&&Mi>0){let Vn=Math.min(Jf,(w-aa)/Math.max(l,.004)*1.5),It=w>=Ln?0:Vn>1e-4?(Ln-w)/Vn:9;if(It<.11){let ni=nn.muendung?nn.muendung($t,It):null;(ni!==null||It===0)&&(Kt.tonDa=!0,Kt.blitzZeit=Pt+(ni||0),Kt.tAn=-99)}}else w>=Ln&&(Kt.tonDa=!0)}else aa!==null&&aa<bn&&w>=bn&&Mi>0&&ln?(Kt.blitzZeit=Pt,Kt.tAn=-99,nn.ereignis("muendung",$t)):w<bn-.05&&(Kt.blitzZeit=-99,Kt.tAn=-99);let U=Pt-Kt.blitzZeit,be=Kt.blitzZeit>0&&U>=0&&U<4,ke=be?Math.exp(-U*2.1)*(1-Math.exp(-U*16)):0,Pn=a&&Kt.pT?-Kt.pT.y:bn-kt,Qt=be?Pn+U*2.6:99;if(Kt.blitz=ln?.45*Math.exp(-Math.pow((w-Ln)/.38,2))+.9*ke:0,be&&Qt>=w-.05&&Kt.tAn<0&&(Kt.tAn=Pt),Lt.uKom.value[$t].set(Pn,Ce,Qt,be?Math.exp(-U*.9)*(1-Math.exp(-U*25))*(1-x(w-.1,w+.3,Qt))*1.1:0),Kt.tAn>0){let Vn=Pt-Kt.tAn;Vn<2.5&&(gn=Math.max(gn,(1-Math.exp(-Vn*14))*Math.exp(-Vn*2.4)))}Kt.blitz>Zt&&(Zt=Kt.blitz,Yn=$t)}),aa=w,di.visible=ln&&w>Mt(0)-B-.05&&w<Mt(Ie-1)+2.8,Xt.visible=Zt>.01,Xt.visible){let Kt=Cn[Yn],$t=a&&Kt.pT?Kt.pT:Kt.p[3],bn=Xt.material.uniforms,Ut=2*Math.max(.5,ki.copy($t).sub(an.position).dot(Ks))*d/innerHeight;bn.uStark.value=Math.min(.9,.75*Zt),bn.uUnruhe.value=.15,bn.uGlimm.value=0,bn.uSplit.value.set(9,0),bn.uBunt.value=0,bn.uWeich.value=1,Ef(Xt,$t,1.4+1.4*Zt,(15+26*Zt)*(c?.7:1),Ut)}let ui=2*Math.max(.5,Math.hypot(an.position.x,an.position.z))*d/innerHeight;ce.visible=M>=W.zuend-.001&&w>Dt+.005&&w<30,ce.visible&&(Lt.uKern.value=(c?1.3:1.55)*ui,Lt.uEnde.value=w,Lt.uAn.value=1,Lt.uZuend.value=Nt?Math.exp(-Qe*5)*.6:0,Lt.uBreit.value=Math.min(1.8,((Lt.uKern.value*(1+Ie*Lt.uSchritt.value)*2.7+2*ui)*2+4*ui)*2.8*3.4));let Pi=Ue/Mn,Is=x(Dt,On,w),cs=1-x(.5,.9,Pi),ri=Math.abs(Mi);Xf-=l,(Xf<=0||ri>.02&&Vm<=.02&&Pt-Wc>.7)&&cs>0&&oe>.9&&(Wc=Pt,qf=Pt*7.31%1,Xf=3+Pt*3.7%1*1.4),Vm=ri;let vs=Pt-Wc;q.uSplit.value.set(cs>0?vs:9,qf);let Vi=Pt-Yf,Wt=Math.max(Sl,Vi>=0&&Vi<3.5?Math.exp(-Vi*2.3):0)*1.45;q.uGlimm.value=(Math.exp(-vs*5)*.55+Math.min(.6,ri*7))*(.35+.65*cs)+at*.7+Tt.uPuls.value*.5+fe*1.4+Wt*1.05+en*.9+Hi*Hi*(1-$s)*.8+ot*1.2+gn*.9,q.uGlimm.value+=.7*x(.92,1,Pi)*(1-$s),q.uUnruhe.value=(1-.62*Pi)*(1-.5*Is)+Hi*(1-$s)*.5,q.uFlach.value=me,q.uStark.value=oe*(1-x(-.2,4,w)*.85);let xs=x(W.zuend-.0015,W.zuend+.0025,M),Ls=1-.5*Math.pow(Hi,1.4),Ii=x(.92,1,Pi)*(1-xs),Js=(ue<.05?pe:2.4+4.6*Pi+.6*Is+at*.9)*(1+.9*fe+.36*Wt+.3*en+.25*gn),bi=(13+37*Pi+14*Is)*(1+at*.12+1.5*fe+.42*Wt+.3*en+.18*gn)*(c?.65:1)*Ls*(1+.3*Ii),mr=(2.2+.22*Tn)*(1+.35*gn)*(c?.85:1),Ht=(13+1.6*Tn)*(1+.45*gn+.35*ot)*(c?.75:1);Ef(po,mi,Js+(mr-Js)*xs,bi+(Ht-bi)*xs,Z),po.visible=q.uStark.value>.002,q.uWarm.value=x(0,.3,Pi)*(1-xs)*(1-.6*Hi),Tt.uFunkeL.value.set(mi.x,mi.y,mi.z,q.uStark.value*(.6+.9*Pi+.5*en+.5*Hi*(1-$s)+1.6*ot+.6*gn)),Tt.uRingL.value.set(mi.x,mi.y,mi.z,Xc),Tt.uRingHell.value=Yt.visible?x(0,.5,Fa)*(.35+2*Hi)*(1-$s):0,Tt.uStrahlL.value.set(Dt,w,ce.visible?(.42+.085*Tn)*(1+1.5*ot):0,Lt.uKern.value*(1+Lt.uSchritt.value*Tn)*2.7+2*ui),r0=Tn}ft.forEach(function(l){let M=l.b/2+.04,w=l.h/2+.04,d=[],I=[];[[0,w,M,w,0,.25],[M,w,M,-w,.25,.7],[M,-w,0,-w,.7,1]].forEach(q=>{[1,-1].forEach(oe=>{d.push(q[0]*oe,q[1],0,q[2]*oe,q[3],0),I.push(q[4],q[5])})});let Z=new ti;Z.setAttribute("position",new li(d,3)),Z.setAttribute("aL",new li(I,1));let V=new Gr(Z,pl.material.clone());V.renderOrder=16,V.frustumCulled=!1,l.gruppe.add(V),l.rahmen=V.material.uniforms});let a0=xe.farben.map(function(l,M){let w=Vc("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");w.fest=!0,w.platz=w.el.querySelector("i"),w.platzA=-1,w.sicht=0;let d={};return X(Xe(M)).getRGB(d,Ui),w.el.style.setProperty("--lw-f","rgb("+[d.r,d.g,d.b].map(I=>Math.round((I*.42+.58)*255)).join(",")+")"),w.wo=function(){return w.sicht},w}),Ao=[],rd=[],o0=new Float32Array(ye),ad=new Float32Array(ye),od=g(),$c=g(),gi=g(),Pr=g();for(let l=0;l<ye;l++)Ao.push(g()),rd.push({x:0,y:0,w:0});let Cl=new ti,l0=new Float32Array(ye*6),ld=new Float32Array(ye*2);Cl.setAttribute("position",new sn(l0,3).setUsage(qs)),Cl.setAttribute("aA",new sn(ld,1).setUsage(qs));let Jc=new Gr(Cl,new Sn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},xi)));Jc.frustumCulled=!1,Jc.renderOrder=5,Qn.add(Jc);let cd=-1,c0=0,Qc=1.4,jc=null;function u0(){let l=Math.tan(xo*Math.PI/360),M=an.aspect<.8;!jc&&Qr&&(jc=Qr.closest(".lw-text"));let w=jc?jc.offsetTop:0;return(w>20?1-2*Math.max(M?120:96,w-(M?26:58))/innerHeight:M?.7:.53)*6.2*l}function i1(l,M){let w=Math.tan(an.fov*Math.PI/360),[d,I]=ft;if(M>4.7&&M<I.oben_s-3){an.getWorldDirection(Ks),od.setFromMatrixColumn(an.matrixWorld,0),$c.setFromMatrixColumn(an.matrixWorld,1);let me=0;for(let fe=0;fe<ye;fe++){let Te=rd[fe];ze(fe,M,vi,Ao[fe],Pr),Te.w=2*Math.max(.5,ki.copy(Ao[fe]).sub(an.position).dot(Ks))*w/innerHeight,ki.copy(Ao[fe]).project(an),Te.x=(ki.x*.5+.5)*innerWidth,Te.y=(-ki.y*.5+.5)*innerHeight,me=Math.max(me,Te.y),ze(fe,M+.85,vi,gi,Pr),gi.project(an),o0[fe]=(gi.x*.5+.5)*innerWidth}let pe=me+(c?46:70);for(let fe=0;fe<ye;fe++)ad[fe]=v(o0[fe],70,innerWidth-70);let ue=1-x(Ee+2.6,Ee+4.2,M);for(let fe=0;fe<ye;fe++){let Te=a0[fe],Je=rd[fe],nt=dt(fe),Ue=c?4.9+.5*fe:5+.29*fe,at,un;if(c)at=x(nt-.83,nt-.63,M)*(fe<ye-1?1-x(nt-.05,nt+.13,M):1-x(nt+.35,nt+.7,M)),un=x(nt-.83,nt-.63,M);else{at=x(nt-.95,nt-.45,M)*ue,un=x(nt-.4,nt-.15,M)*(fe<ye-1?1-x(nt+le-.65,nt+le-.42,M):1)*(1-x(Ee+1.6,Ee+2.6,M));let Qe=v(Math.round((M-A)/le),0,ye-1),Nt=x(A-1.2,A-.7,M)*(1-x(Ee+.4,Ee+1.2,M));fe!==Qe&&(at*=1-.55*Nt)}let _t=fe===d.leit?x(En+.05,En+1.05,M)*(1-x(d.oben_s-3.9,d.oben_s-2.7,M)):fe===I.leit?x(d.unten_s+5.2,d.unten_s+6.2,M)*(1-x(I.oben_s-3.9,I.oben_s-2.7,M)):0;at=Math.max(at,_t),un=Math.max(un,x(.5,1,_t));{let Qe=_t>.02?fe===d.leit?d.leitText:I.leitText:xe.farben[fe][1];Te.platz.textContent!==Qe&&(Te.el.classList.toggle("lw-leit",_t>.02),Te.platz.textContent=Qe,Te.breit=Math.max(Te.el.offsetWidth,Te.platz.offsetWidth)+8||0)}Te.sicht=at,Te.ort.copy(Ao[fe]).addScaledVector(od,(ad[fe]-Je.x)*Je.w).addScaledVector($c,(Je.y-pe)*Je.w),Math.abs(un-Te.platzA)>.004&&(Te.platzA=un,Te.platz.style.opacity=un.toFixed(3));let it=(pe-15-Je.y-10)/Math.max(1,pe-Je.y);ki.copy(Ao[fe]).addScaledVector($c,-10*Je.w),gi.copy(ki).addScaledVector(od,(ad[fe]-Je.x)*Je.w*it).addScaledVector($c,-(pe-15-Je.y-10)*Je.w),l0.set([ki.x,ki.y,ki.z,gi.x,gi.y,gi.z],fe*6),ld[fe*2]=at*.22,ld[fe*2+1]=at*.8}Cl.attributes.position.needsUpdate=!0,Cl.attributes.aA.needsUpdate=!0}else for(let me=0;me<ye;me++)a0[me].sicht=0;Jc.visible=!1;let V=v(Math.floor((M-A)/le)+1,0,ye);V>cd&&cd>=0&&Mi>0&&Pt-c0>.09&&(c0=Pt,nn.ereignis("bahn",V-1)),cd=V;let q=x(gt-1.5,gt+1.2,M),oe=Ac.material.uniforms;if(Ac.visible=q>.001,Ac.visible){an.getWorldDirection(Ks);let me=2*Math.max(.5,ki.copy(im).sub(an.position).dot(Ks))*w/innerHeight;Qc+=(u0()-Qc)*(1-Math.exp(-l*5)),oe.uStark.value=q,oe.uGlimm.value=Tt.uPuls.value*.7,oe.uUnruhe.value=.8-.1*yo,oe.uBunt.value=.6+.1*yo,Ef(Ac,im,3.2+yo*1.5+Tt.uPuls.value*1.2,(24+yo*13)*(c?.7:1),me)}}window.addEventListener("resize",Wf),Wf(),kc();let Pl=r==="z"||r==="z1"||r==="z3"?1:r==="zz"||r==="z2"||r==="z4"||a?2:0,Il=null,eu=-1,ud=Pl?(function(){let l=document.createElement("canvas"),M=l.getContext("2d");if(!M)return null;let w=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(w==="auto"?"":"z-index:"+w),t.insertAdjacentElement("afterend",l);let d=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],I=d.map(function(it){let Qe=document.createElement("canvas"),Nt=96,ot=Nt/2,ve=Qe.getContext("2d");Qe.width=Qe.height=Nt;let en=function(ut,Ne,Lt,ln,Tn){let Yn=ve.createRadialGradient(0,0,0,0,0,Lt);Yn.addColorStop(0,ln),Yn.addColorStop(.3,Tn),Yn.addColorStop(1,"rgba(0,0,0,0)"),ve.save(),ve.translate(ot,ot),ve.scale(ut,Ne),ve.fillStyle=Yn,ve.beginPath(),ve.arc(0,0,Lt,0,6.2832),ve.fill(),ve.restore()};return ve.globalCompositeOperation="lighter",en(1,1,ot*.5,"#ffffff",it),en(1,.085,ot,"#ffffff",it),en(.085,1,ot,"#ffffff",it),Qe}),Z=[],V=1,q=0,oe=0,me=!0,pe=0,ue=Math.random(),fe=0,Te=0,Je=0,nt=function(){V=Math.min(c?1.25:1.5,window.devicePixelRatio||1),q=innerWidth,oe=innerHeight,l.width=Math.round(q*V),l.height=Math.round(oe*V),me=!0};nt(),window.addEventListener("resize",nt);let Ue=(it,Qe)=>it+(Qe-it)*Math.random(),at=(Pl===2?120:64)*(c?.6:1),un=Pl===2?1.3:1;function _t(it,Qe){let Nt=it[2]-it[0],ot=it[3]-it[1],ve=Qe%1*2*(Nt+ot);return ve<Nt?[ve-Nt/2,-ot/2]:ve<Nt+ot?[Nt/2,ve-Nt-ot/2]:ve<2*Nt+ot?[Nt/2-(ve-Nt-ot),ot/2]:[-Nt/2,ot/2-(ve-2*Nt-ot)]}return{stoss(it){let Qe=it[2]-it[0],Nt=it[3]-it[1],ot=Math.hypot(Qe,Nt)/2;Te=(it[0]+it[2])/2,Je=(it[1]+it[3])/2;for(let ve=0;ve<at;ve++){let en=Math.random()*6.2832,ut=Ue(.42,1.12)*ot*(Math.random()<.2?1.2:1),Ne=Ue(1.7,2.6);Z.push({x:Math.cos(en)*Qe*.04,y:Math.sin(en)*Nt*.04,vx:Math.cos(en)*ut*Ne,vy:Math.sin(en)*ut*Ne*.8-Ue(0,30),zug:Ne,fall:Ue(18,46)*un,r:Ue(8,17)*(Math.random()<.14?1.6:1)*un*(c?.8:1),alt:-Ue(0,.12),leben:Ue(1.3,2.5),f:ve%d.length,ph:Math.random()*6.28,fl:Ue(7,15),a:Ue(.65,1)})}},bild(it,Qe,Nt){if(Qe&&(Te=(Qe[0]+Qe[2])/2,Je=(Qe[1]+Qe[3])/2),Qe&&Nt){if(pe-=it,pe<=0){pe=(Pl===2?.1:.2)*Ue(.5,1.5);let ot;if(Math.random()<.45){let ve=Math.random()*6.2832,en=c?12.5:14.4,ut=Math.min(Qe[2]-Qe[0],en*22)/2+Ue(6,22),Ne=en*1.25+Ue(6,16);ot=[Math.cos(ve)*ut,(Qe[3]-Qe[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-en*1.25+Math.sin(ve)*Ne]}else ot=_t(Qe,Math.random());Z.push({x:ot[0],y:ot[1],vx:ot[0]*.012,vy:ot[1]*.012-4,zug:1,fall:0,r:Ue(8,15)*un*(c?.8:1),alt:0,leben:Ue(1,1.7),f:Math.floor(Math.random()*d.length),ph:Math.random()*6.28,fl:Ue(5,9),a:Ue(.6,.95)})}if(Pl===2&&(ue=(ue+it/4.4)%1,fe-=it,fe<=0)){fe=.014;let ot=_t(Qe,ue);Z.push({x:ot[0],y:ot[1],vx:0,vy:0,zug:1,fall:0,r:Ue(9,15),alt:0,leben:Ue(.4,.7),f:Math.random()<.5?7:Math.floor(ue*7),ph:0,fl:0,a:.85})}}if(!Z.length){me||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,l.width,l.height),me=!0);return}me=!1,M.setTransform(V,0,0,V,0,0),M.clearRect(0,0,q,oe),M.globalCompositeOperation="lighter",Z.length>320&&Z.splice(0,Z.length-320);for(let ot=Z.length-1;ot>=0;ot--){let ve=Z[ot];if(ve.alt+=it,ve.alt>=ve.leben){Z.splice(ot,1);continue}if(ve.alt<0)continue;let en=Math.exp(-it*ve.zug);ve.vx*=en,ve.vy=ve.vy*en+ve.fall*it,ve.x+=ve.vx*it,ve.y+=ve.vy*it;let ut=ve.alt/ve.leben,Ne=ve.a*Math.min(1,ve.alt*14)*(ut>.55?1-(ut-.55)/.45:1)*(ve.fl?.62+.38*Math.sin(ve.ph+ve.alt*ve.fl):1),Lt=ve.r*(1-.35*ut);Ne<=.01||(M.globalAlpha=Ne,M.drawImage(I[ve.f],Te+ve.x-Lt,Je+ve.y-Lt,Lt*2,Lt*2))}M.globalAlpha=1}}})():null,hd=new ja,Ll=L,fd=!0,dd=!document.hidden,Pt=0,Dl=null,tu=-99,pd=null,nu=0,h0=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){dd=!document.hidden,dd&&(hd.getDelta(),iu(1500),jt.letzt=0,requestAnimationFrame(xd))}),window.addEventListener("resize",function(){iu(1500)});let md=g(),pr=g(),Ul=g(),gd=g(),oa=new Ti,s1=new Ti,r1=new Ti,a1=new Vs,vd=g(),o1=new Ti;function l1(l,M){let w=1-x(-1.5,1.5,l),d=M&&cn<W.zuend?1-x(Oe+.0015,W.zuend-.005,cn):0,I=M?1-d:1;ho.a.material.uniforms.uDa.value=I,ho.b.visible=d>.002,ho.b.material.uniforms.uDa.value=d,fl.a.visible=w*I>.001,fl.a.material.uniforms.uHell.value=w*I,fl.b.visible=w*d>.002,fl.b.material.uniforms.uHell.value=w*d,d>.002&&(vd.set(0,-l,0),[ho.b,fl.b].forEach(function(Z){Z.quaternion.copy(wo),Z.position.copy(vd).applyQuaternion(wo).negate().add(vd)})),fo.quaternion.copy(M?wo:o1)}function xd(){if(!dd)return;requestAnimationFrame(xd);let l=Math.min(hd.getDelta(),.05);if(Cs)return;Pt+=l,cn<0?(cn=jr,_l=cn):cn+=(jr-cn)*(1-Math.exp(-l*6.5)),Math.abs(jr-cn)<2e-5&&(cn=jr),Mi+=((cn-_l)/Math.max(l,.001)-Mi)*(1-Math.exp(-l*8)),_l=cn;let M=Uf(cn),w=gl(cn);Mr(w,fd?9:l),nu+=((w-(pd===null?w:pd))/Math.max(l,.001)-nu)*(1-Math.exp(-l*10)),pd=w,Tt.uZug.value=v(nu*.11,-1.3,1.3),Tt.uFront.value=w,Tt.uZeit.value=Pt,Lf.uniforms.uZeit.value=Pt%10,Tt.uPuls.value*=Math.exp(-l*2.2),Tt.uFluss.value+=l*(.85+1.25*Math.max(0,nu)),Tt.uNebel.value=1-x(-3,2,w),fo.visible=Tt.uNebel.value>.001,Tr+=(ea-Tr)*(1-Math.exp(-l*3.5)),na+=(ta-na)*(1-Math.exp(-l*3.5)),La+=((ia?1:0)-La)*(1-Math.exp(-l*5)),Tt.uMausAn.value=La,ia&&Tt.uMaus.value.set(ea,-ta),sa*=Math.exp(-l*1.4),yl+=(sa-yl)*(1-Math.exp(-l*5));let d=v(Tr+yl,-1.4,1.4);Iv(cn,d),Pv(),Dl===null?w>=0&&i.classList.add("lw-gebrochen"):Dl<0&&w>=0?(tu=Pt,i.classList.add("lw-gebrochen"),Tt.uWelle0.value.set($r.x,$r.y,$r.z,Pt),nn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):w<-.3&&Dl>=-.3&&i.classList.remove("lw-gebrochen"),Dl=w,h0!==null&&(tu=Pt-h0,Tt.uWelle0.value.set($r.x,$r.y,$r.z,tu));let I=Pt-tu,Z=I<6?Math.exp(-I*1.7):0,V=I<2?Math.exp(-I*11):0,q=I<3?Math.exp(-I*2.4)*(1-Math.exp(-I*22)):0,oe=x(-2,-1.3,w),me=x(-1.5,-1,w)*(1-x(14,22,w)),pe=.44*(1-x(-1.6,-.9,w)),ue=Math.exp(-Math.pow((w+.86)/.1,2));pl.material.uniforms.uZeichne.value=oe,pl.material.uniforms.uAn.value=1-x(12,20,w)*.9+ue*1.5,pl.visible=oe>0&&w<24,Pa.uniforms.uLicht.value=me,am.uniforms.uLicht.value=me,Pa.uniforms.uBruch.value=Z,Pa.uniforms.uGlut.value=x(zt-2.5,zt+.1,w)*(1-x(10,20,w)*.7)+Z*1.2,Pa.uniforms.uFarbig.value=x(-.1,.3,w),dl.visible=Af.visible=me>.002,ml.material.uniforms.uInnen.value=v((w-zt)/-zt,0,1)*1.15,ml.visible=w>zt&&w<26;let fe=x(-2,-1.3,w)*(1-x(.6,3.5,w)),Te=L+(Math.sin(Pt*.5)*.012+Tr*.13)*fe;Math.abs(Te-Ll)>1e-5&&(Ll+=(Te-Ll)*(1-Math.exp(-l*7)),xv(Ll)),mo.rotation.z=Ll-L+pe,mo.rotation.x=na*.1*fe,mo.rotation.y=Math.sin(Pt*.3)*.03+Tr*.06*fe,br.material.uniforms.uBruch.value=Z,br.material.uniforms.uGrell.value=V,br.material.uniforms.uRest.value=x(-.05,.4,w)*(1-x(3,7,w)),br.visible=w>-.1&&w<8,ar.material.uniforms.uR.value=I*.16,ar.material.uniforms.uA.value=I<5?Math.exp(-I*1.1)*1.4:0,ar.visible=I<5,Tt.bandHell.value=1+Z*.9;let Je=-1,nt=-1,Ue=0,at=0;if(ft.forEach((Ne,Lt)=>{let ln=v((w-Ne.oben_s)/(Ne.unten_s+.4-Ne.oben_s),0,1),Tn=x(Ne.s+1,Ne.s+2.6,M),Yn=x(Ne.oben_s-2.2,Ne.oben_s-.3,w);Ne.auf=ln,Ne.fern=Tn,Ne.flaeche.uAuf.value=ln,Ne.schein.uAn.value=x(.1,1,ln),Ne.rahmen.uZeichne.value=Yn,Ne.rahmen.uAn.value=1-.8*x(.05,.9,ln),Ne.gruppe.visible=Yn>0&&M<Ne.s+9,ln>.985&&Tn<.03&&(Je=Lt),ln>.3&&Tn<.6&&(nt=Lt),ln>.805&&!Ne.fertig?(Ne.fertig=!0,Dl!==null&&Mi>1e-5&&(Ne.moment=Pt,Tt.uWelle0.value.set(We,-Ne.s,0,Pt),Tt.uWelle1.value.set(We,-Ne.s,0,Pt),nn.ereignis("werk",Lt),eu=Lt)):ln<.5&&(Ne.fertig=!1);let Zt=Pt-Ne.moment,gn=Zt<3?Math.exp(-Zt*3.2)*(1-Math.exp(-Zt*30)):0;Ne.flaeche.uBlitz.value=gn,Ne.schein.uAn.value*=1+2.6*gn,Ne.ring.visible=Zt<4.5,Ne.ring.visible&&(Ne.ring.material.uniforms.uR.value=Zt*.2+.12,Ne.ring.material.uniforms.uA.value=Math.exp(-Zt*1.2)*1.1),Ue=Math.max(Ue,gn),at=Math.max(at,Zt<3?Math.exp(-Zt*2.6)*(1-Math.exp(-Zt*22)):0);let ui=Je===Lt?1:0;Ne.gruppe.rotation.y+=(Tr*.09*ui-Ne.gruppe.rotation.y)*(1-Math.exp(-l*4)),Ne.gruppe.rotation.x+=(na*.06*ui-Ne.gruppe.rotation.x)*(1-Math.exp(-l*4))}),w>yt[0]-9&&!Jr.length&&(Jr=If.map(Ne=>Pc(Ne,0))),Je===0&&Jr.length){Dc+=l;let Ne=ft[0].flaeche;Dc>4.2?(Ne.uBild.value=Jr[Lc],Lc=(Lc+1)%Jr.length,Ne.uBild2.value=Jr[Lc],Ne.uMisch.value=0,Dc=0):Ne.uBild2.value!==Ic&&(Ne.uMisch.value=x(3,4.2,Dc))}if(w>yt[1]-12&&Sv(),Hn){let Ne=ft[1].auf>.5&&ft[1].fern<.6,Lt=Sr<0||ft[1].fertig;if(Ne&&Lt&&Hn.paused){Sr>=0&&Hn.currentTime<Sr-.3&&(Hn.currentTime=Sr);let Tn=Hn.play();Tn&&Tn.catch&&Tn.catch(function(){})}else(!Ne||!Lt)&&!Hn.paused&&Hn.pause();Sr>=0&&!ft[1].fertig&&Hn.paused&&Hn.readyState>=1&&!Hn.seeking&&Math.abs(Hn.currentTime-Sr)>.05&&(Hn.currentTime=Sr);let ln=ft[1].flaeche;ln.uMisch.value+=((or&&Ne?1:0)-ln.uMisch.value)*(1-Math.exp(-l*3))}let un=dr>0&&Pt-dr>=0&&Pt-dr<2?Math.exp(-(Pt-dr)*9)*.6:0;Rs.strength=.5+.22*x(.3,1,cn)+V*.9+Z*.2+Ue*.45+un*.5,Lf.uniforms.uSaum.value=7e-4*x(-.5,.5,w)+Z*.012+Math.min(.004,Math.abs(Mi)*.02)*x(-.6,.4,w);let _t=gm(M),it=Pt-dr,Qe=dr>0&&it>=0&&it<3?Math.exp(-it*2.6)*(1-Math.exp(-it*22)):0,Nt=um(M)+q*1.3+at*.55+Qe*.45,ot=hm(M)+d*.3*_t+Math.sin(Pt*.17)*.015*_t,ve=fm(M)-na*.5*_t+Math.sin(Pt*.23)*.03*_t;if(pr.set(mm(M)+Math.sin(ot)*Nt,-M+ve,Math.cos(ot)*Nt),Mo.set(pm(M)+d*.42*_t,-M-dm(M)-x(gt-6,gt-1,M)*Qc-na*.2*_t,0),q>.001&&(pr.x+=Math.sin(I*41)*.05*q,pr.y+=Math.cos(I*53)*.05*q),Qe>.001&&(pr.x+=Math.sin(it*37)*.025*Qe,pr.y+=Math.cos(it*47)*.03*Qe),c){let Ne=ft[0],Lt=x(En-.2,En+1.3,w)*(1-x(Ne.oben_s-7,Ne.oben_s-3.2,w))*1.05;pr.x-=Lt,Mo.x-=Lt}{let Ne=x(.15,.85,ge(cn)),Lt=cn>=Oe,ln=Ne*La*(1-x(W.eng[0],W.zuend-.002,cn));oa.identity(),gd.set(0,1,0),Ne>.001&&cn<W.zuend&&(Ul.set(0,-w,0),Lt||oa.slerp(s1.copy(wo).invert(),Ne),oa.multiply(r1.setFromEuler(a1.set(na*.05*ln,Tr*.07*ln,0))),pr.sub(Ul).applyQuaternion(oa).add(Ul),Mo.sub(Ul).applyQuaternion(oa).add(Ul),gd.applyQuaternion(oa)),l1(w,Lt)}an.position.copy(pr),an.up.copy(gd),an.lookAt(Mo),fo.position.copy(pr),Tt.uFokus.value=pr.distanceTo(Mo);let en=x(W.zuend-.004,W.zuend+.004,cn)*(1-x(_e-.01,_e+.02,cn));an.rotateZ(v(Mi*1.4,-.07,.07)*(1-.7*x(1,6,M))*(1-en)-d*.055*_t*(1-.6*en));let ut=xo+v(Math.abs(Mi)*70,0,7)+q*6+at*3.5+Qe*2.5;Math.abs(an.fov-ut)>.01&&(an.fov+=(ut-an.fov)*(1-Math.exp(-l*6)),an.updateProjectionMatrix()),an.updateMatrixWorld(),n1(l,cn,w),i1(l,w);for(let Ne=0;Ne<bo.length;Ne++){let Lt=bo[Ne];Lt.wo&&Lt.zeige(Lt.wo())}if(Il=null,Of.forEach((Ne,Lt)=>{let ln=ft[Lt],Tn=nt===Lt;if(Tn){ln.gruppe.updateMatrixWorld();let Yn=1e9,Zt=1e9,gn=-1e9,ui=-1e9;for(let Pi=0;Pi<4;Pi++){md.set((Pi%2?.5:-.5)*ln.b,(Pi<2?.5:-.5)*ln.h,0).applyMatrix4(ln.gruppe.matrixWorld).project(an);let Is=(md.x*.5+.5)*innerWidth,cs=(-md.y*.5+.5)*innerHeight;Yn=Math.min(Yn,Is),Zt=Math.min(Zt,cs),gn=Math.max(gn,Is),ui=Math.max(ui,cs)}Ne.style.left=Yn+"px",Ne.style.top=Zt+"px",Ne.style.width=gn-Yn+"px",Ne.style.height=ui-Zt+"px",Il=[Yn,Zt,gn,ui]}Ne.hidden===Tn&&(Ne.hidden=!Tn,!Tn&&Rr&&Rr.classList.remove("lw-tauchen"))}),ud&&(eu>=0&&(Il&&nt===eu&&ud.stoss(Il),eu=-1),ud.bild(l,Il,nt>=0&&ft[nt].fertig&&!Cs)),xl){let Ne=performance.now(),Lt=Ne-Em,ln=!Nf&&cn<.02,Tn=Ne<Bf&&Lt>250,Yn=Da>.5&&cn<Oe,Zt=(ln||Tn||Lt>(Yn?900:1800)&&cn<Uc-.04)&&!Cs&&cn<Uc-.005;if(xl.classList.toggle("lw-an",Zt),xl.classList.toggle("lw-gross",ln||Tn||Yn&&Lt>2600),Ff){let gn=ln?"Nach unten scrollen":nt>=0?c?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Ff.textContent!==gn&&(Ff.textContent=gn)}}cn<Uc-.01&&(ur*=Math.exp(-l*.8)),nn.stille(ur),nn.takt(l,cn,Mi,w>=0,x(.86,Uc+.02,cn)),dl.visible&&(lm.forEach(Ne=>{Ne.userData.s=Ne.visible,Ne.visible=!1}),yi.setRenderTarget(Tf),yi.clear(),yi.render(Qn,an),yi.setRenderTarget(null),lm.forEach(Ne=>{Ne.visible=Ne.userData.s})),Ia.render(l),fd&&(fd=!1,i.classList.add("lw-bereit"),iu(c?5e3:3500),setTimeout(function(){Jr.length||(Jr=If.map((Lt,ln)=>Pc(Lt,ln*450)))},3200)),c1()}let jt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function iu(l){jt.ruhBis=Math.max(jt.ruhBis,performance.now()+l),jt.t=0,jt.n=0}function _d(l){let M=jt.stufe,w=Xs[M],d=Xs[l],I=performance.now();if(l>M&&I-jt.hochZeit<2e4&&(jt.gesperrt[M]=!0),l<M&&(jt.hochZeit=I),jt.stufe=l,jt.gut=0,jt.schlecht=0,jt.wechsel++,i.setAttribute("data-lw-stufe",l),Tt.uMenge.value=d.menge,d.pr!==w.pr||d.schein!==w.schein){Zs=d.schein,yi.setPixelRatio(d.pr);let Z=cn;Wf(),cn=Z,_l=Z}iu(1500)}function c1(){let l=performance.now(),M=jt.letzt?(l-jt.letzt)/1e3:0;if(jt.letzt=l,!M||l<jt.ruhBis){jt.t=0,jt.n=0;return}if(M>.2){jt.t=0,jt.n=0;return}if(jt.t+=M,jt.n++,jt.t<2)return;let w=jt.n/jt.t;jt.bps=w,jt.t=0,jt.n=0,jt.pruef&&(w<jt.pruef*1.1&&(jt.fest=!0),jt.pruef=0),w<(c?42:30)?(jt.gut=0,++jt.schlecht>=(c?2:3)&&jt.stufe<Xs.length-1&&!jt.fest&&(_d(jt.stufe+1),jt.pruef=w)):w>50?(jt.schlecht=0,++jt.gut>=(c?8:5)&&jt.stufe>0&&!jt.gesperrt[jt.stufe-1]&&(jt.fest=!1,_d(jt.stufe-1))):(jt.schlecht=0,jt.gut=0)}n.has("p")&&(cr=v(parseFloat(n.get("p"))||0,0,1),jr=cr);let yd=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),u1={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(yd&&cr===null){let l=ji.find(M=>M.ort===yd[1])||ji.find(M=>M.ort===u1[yd[1]]);l&&l.von>0&&(Nc((l.von+l.bis)/2,!0),kc(),Nf=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:cn,ort:xm(Math.max(0,cn)),tau:Uf(Math.max(0,cn)),front:Tt.uFront.value,leicht:c,abstand:Df,ton:nn.zustand(),pegel:nn.pegel(),voraus:nn.voraus?nn.voraus():null,tonAn:nn.laeuft(),leiser:nn.leiser(),neigung:Tr+yl,sEin:zt,funke:[mi.x,mi.y,mi.z],punktOk:kv,film:Hn?+Hn.currentTime.toFixed(2):null,filmLaeuft:Hn?!Hn.paused:null,s2:nn.s2?nn.s2():null,zuTon:Cn.map(l=>[+(l.vor||0).toFixed(3),l.tonDa?1:0,+l.blitzZeit.toFixed(2)]),zeit:+Pt.toFixed(3)}},wolke:function(){return tt.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Ci.map(l=>[+tt[l].vz.toFixed(2),+(tt[l].g-tt[l].reise).toFixed(3),+tt[l].t.toFixed(2),Math.round(tt[l].sx),Math.round(tt[l].sy),tt[l].zeigen?1:0,+tt[l].lbl.toFixed(2),+(tt[l].nah||0).toFixed(2),(tt[l].spruch||"").replace(/<[^>]+>/g,""),+(tt[l].bew||0).toFixed(2),tt[l].schweif])},wolkeStand:function(){return{g:(gl(Math.max(0,cn))-Et)/(qt-Et),geburt:ge(Math.max(0,cn)),wunschLetzt:Eo,wunschAb:Yf,zeit:Pt,roh:Gf(Math.max(0,cn)),dehnF:hr.f}},roh:function(l){return Gf(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Ua.toFixed(2)};return Ci.forEach(M=>{let w=tt[M];if(w.zeigen){l.zeigen++;return}if(w.t>0){l.fliegt++;return}if(w.sperre>Pt){l.sperre++;return}if(!(w.g-w.reise-Kf>.035)){l.baldLos++;return}if(!nd(w,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return Ci.forEach(M=>{let w=tt[M],d=w.schild;if(!d||!d.da)return;let I=+d.el.style.opacity;if(!(I>.05))return;let Z=d.el.getBoundingClientRect();l.push({text:(w.spruch||"").replace(/<[^>]+>/g,""),a:+I.toFixed(2),x0:Math.round(Z.left),y0:Math.round(Z.top),x1:Math.round(Z.right),y1:Math.round(Z.bottom),t:+w.t.toFixed(2),vz:+w.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(Ps),funke:[Math.round(ls),Math.round(Cr)],tempo:+Ua.toFixed(3),g:+Kf.toFixed(3),winkel:+Bm.toFixed(3),punkte:tt.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+Fa.toFixed(3),kEng:+Hi.toFixed(3),koll:+$s.toFixed(3),rRing:+Xc.toFixed(3),ring:Yt.visible,front:+Tt.uFront.value.toFixed(3),sZuend:Dt,zuendZeit:dr,strahl:ce.visible,eingemuendet:+r0.toFixed(2),funke:[po.visible,+po.material.uniforms.uStark.value.toFixed(3),+po.scale.x.toFixed(4)],zufluesse:Cn.map(l=>[+Mt(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:ce.material.uniforms.uKom.value.map(l=>l.toArray().map(M=>+M.toFixed(2))),hand:cn>=Oe,umweltGedreht:ho.b.visible?+ho.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=Xs[jt.stufe];return{stufe:jt.stufe,von:Xs.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(jt.bps),wechsel:jt.wechsel,gesperrt:Object.keys(jt.gesperrt).join(",")}},stufe:function(l){return _d(v(l|0,0,Xs.length-1)),Xs[jt.stufe]},szene:Qn,oeffne:Tm,zu:Oc,klang:nn,schild:Vc,schilder:bo,kamera:an,zeiger:function(l,M){ea=l,ta=M,ia=!0,kf=!0,Am+=.05},setze:function(l,M){if(l===null){cr=null,kc();return}cr=v(+l||0,0,1),jr=cr,M&&(cn=cr,_l=cr)}},(function(){let M=[],w=[],d=null;try{Qn.traverse(function(I){I.visible||(M.push(I),I.visible=!0),I.frustumCulled&&(w.push(I),I.frustumCulled=!1)}),d=new Ei(32,32,{type:as}),yi.setRenderTarget(d),yi.render(Qn,an)}catch(I){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",I)}finally{try{yi.setRenderTarget(null),d&&d.dispose()}catch{}M.forEach(function(I){I.visible=!1}),w.forEach(function(I){I.frustumCulled=!0})}})(),requestAnimationFrame(xd)})();
