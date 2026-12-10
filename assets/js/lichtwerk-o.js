/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var a0=0,Id=1,o0=2;var Ld=1,l0=2,Js=3,Ns=0,Bi=1,Ti=2,Bs=0,xa=1,$r=2,Dd=3,Ud=4,zu=5,Wr=100,c0=101,u0=102,h0=103,f0=104,d0=200,ku=201,p0=202,m0=203,au=204,_o=205,g0=206,v0=207,x0=208,_0=209,y0=210,M0=211,b0=212,S0=213,w0=214,Hu=0,Vu=1,Gu=2,_a=3,Wu=4,qu=5,Xu=6,Zu=7,Fd=0,E0=1,T0=2,_r=0,Yu=1,Ku=2,$u=3,Ju=4,A0=5,Qu=6,Ro=7;var Nd=300,Aa=301,Ra=302,ju=303,eh=304,ql=306,ou=1e3,Gr=1001,lu=1002,Xi=1003,R0=1004;var Xl=1005;var xs=1006,th=1007;var Jr=1008;var Qs=1009,Bd=1010,Od=1011,Co=1012,nh=1013,Qr=1014,As=1015,Zi=1016,ih=1017,sh=1018,Ca=1020,zd=35902,kd=1021,Hd=1022,os=1023,Vd=1024,Gd=1025,va=1026,ya=1027,Wd=1028,rh=1029,qd=1030,ah=1031;var oh=1033,Zl=33776,Yl=33777,Kl=33778,$l=33779,lh=35840,ch=35841,uh=35842,hh=35843,fh=36196,dh=37492,ph=37496,mh=37808,gh=37809,vh=37810,xh=37811,_h=37812,yh=37813,Mh=37814,bh=37815,Sh=37816,wh=37817,Eh=37818,Th=37819,Ah=37820,Rh=37821,Jl=36492,Ch=36494,Ph=36495,Xd=36283,Ih=36284,Lh=36285,Dh=36286;var xl=2300,cu=2301,ru=2302,_d=2400,yd=2401,Md=2402;var C0=3200,P0=3201;var I0=0,L0=1,yr="",Fi="srgb",Ma="srgb-linear",_l="linear",Un="srgb";var ga=7680;var bd=519,D0=512,U0=513,F0=514,Zd=515,N0=516,B0=517,O0=518,z0=519,Sd=35044,Rs=35048;var Yd="300 es",Ks=2e3,yl=2001,gr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zf=Math.PI/180,uu=180/Math.PI;function Po(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gi[i&255]+Gi[i>>8&255]+Gi[i>>16&255]+Gi[i>>24&255]+"-"+Gi[e&255]+Gi[e>>8&255]+"-"+Gi[e>>16&15|64]+Gi[e>>24&255]+"-"+Gi[t&63|128]+Gi[t>>8&255]+"-"+Gi[t>>16&255]+Gi[t>>24&255]+Gi[n&255]+Gi[n>>8&255]+Gi[n>>16&255]+Gi[n>>24&255]).toLowerCase()}function bn(i,e,t){return Math.max(e,Math.min(t,i))}function Nv(i,e){return(i%e+e)%e}function Yf(i,e,t){return(1-t)*i+t*e}function ul(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ss(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var He=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bn(this.x,e.x,t.x),this.y=bn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bn(this.x,e,t),this.y=bn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],m=n[7],p=n[2],f=n[5],y=n[8],E=s[0],x=s[3],g=s[6],O=s[1],L=s[4],R=s[7],q=s[2],H=s[5],G=s[8];return r[0]=a*E+o*O+l*q,r[3]=a*x+o*L+l*H,r[6]=a*g+o*R+l*G,r[1]=u*E+h*O+m*q,r[4]=u*x+h*L+m*H,r[7]=u*g+h*R+m*G,r[2]=p*E+f*O+y*q,r[5]=p*x+f*L+y*H,r[8]=p*g+f*R+y*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=h*a-o*u,p=o*l-h*r,f=u*r-a*l,y=t*m+n*p+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/y;return e[0]=m*E,e[1]=(s*u-h*n)*E,e[2]=(o*n-s*a)*E,e[3]=p*E,e[4]=(h*t-s*l)*E,e[5]=(s*r-o*t)*E,e[6]=f*E,e[7]=(n*l-u*t)*E,e[8]=(a*t-n*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kf.makeScale(e,t)),this}rotate(e){return this.premultiply(Kf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kf=new ln;function Kd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function k0(){let i=yo("canvas");return i.style.display="block",i}var Pm={};function Pa(i){i in Pm||(Pm[i]=!0,console.warn(i))}function H0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function V0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function G0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Im=new ln().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new ln().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bv(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Un&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Un&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yr?_l:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:e,whitePoint:n,transfer:_l,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fi},outputColorSpaceConfig:{drawingBufferColorSpace:Fi}},[Fi]:{primaries:e,whitePoint:n,transfer:Un,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fi}}}),i}var En=Bv();function mr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var io,hu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{io===void 0&&(io=yo("canvas")),io.width=e.width,io.height=e.height;let n=io.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=io}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mr(t[n]/255)*255):t[n]=mr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ov=0,Ml=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=Po(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($f(s[a].image)):r.push($f(s[a]))}else r=$f(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $f(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zv=0,Ni=class i extends gr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gr,s=Gr,r=xs,a=Jr,o=os,l=Qs,u=i.DEFAULT_ANISOTROPY,h=yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=Po(),this.name="",this.source=new Ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ln,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ou:e.x=e.x-Math.floor(e.x);break;case Gr:e.x=e.x<0?0:1;break;case lu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ou:e.y=e.y-Math.floor(e.y);break;case Gr:e.y=e.y<0?0:1;break;case lu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ni.DEFAULT_IMAGE=null;Ni.DEFAULT_MAPPING=Nd;Ni.DEFAULT_ANISOTROPY=1;var Bn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],m=l[8],p=l[1],f=l[5],y=l[9],E=l[2],x=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(m-E)<.01&&Math.abs(y-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(m+E)<.1&&Math.abs(y+x)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let L=(u+1)/2,R=(f+1)/2,q=(g+1)/2,H=(h+p)/4,G=(m+E)/4,j=(y+x)/4;return L>R&&L>q?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=H/n,r=G/n):R>q?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=H/s,r=j/s):q<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(q),n=G/r,s=j/r),this.set(n,s,r,t),this}let O=Math.sqrt((x-y)*(x-y)+(m-E)*(m-E)+(p-h)*(p-h));return Math.abs(O)<.001&&(O=1),this.x=(x-y)/O,this.y=(m-E)/O,this.z=(p-h)/O,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bn(this.x,e.x,t.x),this.y=bn(this.y,e.y,t.y),this.z=bn(this.z,e.z,t.z),this.w=bn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bn(this.x,e,t),this.y=bn(this.y,e,t),this.z=bn(this.z,e,t),this.w=bn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fu=class extends gr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Bn(0,0,e,t),this.scissorTest=!1,this.viewport=new Bn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ni(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ml(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends fu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bl=class extends Ni{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xi,this.minFilter=Xi,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var du=class extends Ni{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xi,this.minFilter=Xi,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],m=n[s+3],p=r[a+0],f=r[a+1],y=r[a+2],E=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=y,e[t+3]=E;return}if(m!==E||l!==p||u!==f||h!==y){let x=1-o,g=l*p+u*f+h*y+m*E,O=g>=0?1:-1,L=1-g*g;if(L>Number.EPSILON){let q=Math.sqrt(L),H=Math.atan2(q,g*O);x=Math.sin(x*H)/q,o=Math.sin(o*H)/q}let R=o*O;if(l=l*x+p*R,u=u*x+f*R,h=h*x+y*R,m=m*x+E*R,x===1-o){let q=1/Math.sqrt(l*l+u*u+h*h+m*m);l*=q,u*=q,h*=q,m*=q}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],m=r[a],p=r[a+1],f=r[a+2],y=r[a+3];return e[t]=o*y+h*m+l*f-u*p,e[t+1]=l*y+h*p+u*m-o*f,e[t+2]=u*y+h*f+o*p-l*m,e[t+3]=h*y-o*m-l*p-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),m=o(r/2),p=l(n/2),f=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=p*h*m+u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m-p*f*y;break;case"YXZ":this._x=p*h*m+u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m+p*f*y;break;case"ZXY":this._x=p*h*m-u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m-p*f*y;break;case"ZYX":this._x=p*h*m-u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m+p*f*y;break;case"YZX":this._x=p*h*m+u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m-p*f*y;break;case"XZY":this._x=p*h*m-u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m+p*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],m=t[10],p=n+o+m;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),m=Math.sin((1-t)*h)/u,p=Math.sin(t*h)/u;return this._w=a*m+this._w*p,this._x=n*m+this._x*p,this._y=s*m+this._y*p,this._z=r*m+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*u+a*m-o*h,this.y=n+l*h+o*u-r*m,this.z=s+l*m+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bn(this.x,e.x,t.x),this.y=bn(this.y,e.y,t.y),this.z=bn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bn(this.x,e,t),this.y=bn(this.y,e,t),this.z=bn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jf.copy(this).projectOnVector(e),this.sub(Jf)}reflect(e){return this.sub(Jf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jf=new X,Dm=new yi,qr=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ds.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ds.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ds.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ds):Ds.fromBufferAttribute(r,a),Ds.applyMatrix4(e.matrixWorld),this.expandByPoint(Ds);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uc.copy(n.boundingBox)),Uc.applyMatrix4(e.matrixWorld),this.union(Uc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ds),Ds.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hl),Fc.subVectors(this.max,hl),so.subVectors(e.a,hl),ro.subVectors(e.b,hl),ao.subVectors(e.c,hl),Nr.subVectors(ro,so),Br.subVectors(ao,ro),fa.subVectors(so,ao);let t=[0,-Nr.z,Nr.y,0,-Br.z,Br.y,0,-fa.z,fa.y,Nr.z,0,-Nr.x,Br.z,0,-Br.x,fa.z,0,-fa.x,-Nr.y,Nr.x,0,-Br.y,Br.x,0,-fa.y,fa.x,0];return!Qf(t,so,ro,ao,Fc)||(t=[1,0,0,0,1,0,0,0,1],!Qf(t,so,ro,ao,Fc))?!1:(Nc.crossVectors(Nr,Br),t=[Nc.x,Nc.y,Nc.z],Qf(t,so,ro,ao,Fc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ds).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ds).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ur=[new X,new X,new X,new X,new X,new X,new X,new X],Ds=new X,Uc=new qr,so=new X,ro=new X,ao=new X,Nr=new X,Br=new X,fa=new X,hl=new X,Fc=new X,Nc=new X,da=new X;function Qf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){da.fromArray(i,r);let o=s.x*Math.abs(da.x)+s.y*Math.abs(da.y)+s.z*Math.abs(da.z),l=e.dot(da),u=t.dot(da),h=n.dot(da);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var kv=new qr,fl=new X,jf=new X,Xr=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fl.subVectors(e,this.center);let t=fl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fl.copy(e.center).add(jf)),this.expandByPoint(fl.copy(e.center).sub(jf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hr=new X,ed=new X,Bc=new X,Or=new X,td=new X,Oc=new X,nd=new X,ba=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hr.copy(this.origin).addScaledVector(this.direction,t),hr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ed.copy(e).add(t).multiplyScalar(.5),Bc.copy(t).sub(e).normalize(),Or.copy(this.origin).sub(ed);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Bc),o=Or.dot(this.direction),l=-Or.dot(Bc),u=Or.lengthSq(),h=Math.abs(1-a*a),m,p,f,y;if(h>0)if(m=a*l-o,p=a*o-l,y=r*h,m>=0)if(p>=-y)if(p<=y){let E=1/h;m*=E,p*=E,f=m*(m+a*p+2*o)+p*(a*m+p+2*l)+u}else p=r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;else p=-r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;else p<=-y?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+u):p<=y?(m=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+u):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+u);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(ed).addScaledVector(Bc,p),f}intersectSphere(e,t){hr.subVectors(e.center,this.origin);let n=hr.dot(this.direction),s=hr.dot(hr)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,p=this.origin;return u>=0?(n=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(n=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-p.z)*m,l=(e.max.z-p.z)*m):(o=(e.max.z-p.z)*m,l=(e.min.z-p.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hr)!==null}intersectTriangle(e,t,n,s,r){td.subVectors(t,e),Oc.subVectors(n,e),nd.crossVectors(td,Oc);let a=this.direction.dot(nd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Or.subVectors(this.origin,e);let l=o*this.direction.dot(Oc.crossVectors(Or,Oc));if(l<0)return null;let u=o*this.direction.dot(td.cross(Or));if(u<0||l+u>a)return null;let h=-o*Or.dot(nd);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ii=class i{constructor(e,t,n,s,r,a,o,l,u,h,m,p,f,y,E,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,m,p,f,y,E,x)}set(e,t,n,s,r,a,o,l,u,h,m,p,f,y,E,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=h,g[10]=m,g[14]=p,g[3]=f,g[7]=y,g[11]=E,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/oo.setFromMatrixColumn(e,0).length(),r=1/oo.setFromMatrixColumn(e,1).length(),a=1/oo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let p=a*h,f=a*m,y=o*h,E=o*m;t[0]=l*h,t[4]=-l*m,t[8]=u,t[1]=f+y*u,t[5]=p-E*u,t[9]=-o*l,t[2]=E-p*u,t[6]=y+f*u,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,f=l*m,y=u*h,E=u*m;t[0]=p+E*o,t[4]=y*o-f,t[8]=a*u,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=f*o-y,t[6]=E+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,f=l*m,y=u*h,E=u*m;t[0]=p-E*o,t[4]=-a*m,t[8]=y+f*o,t[1]=f+y*o,t[5]=a*h,t[9]=E-p*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,f=a*m,y=o*h,E=o*m;t[0]=l*h,t[4]=y*u-f,t[8]=p*u+E,t[1]=l*m,t[5]=E*u+p,t[9]=f*u-y,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,f=a*u,y=o*l,E=o*u;t[0]=l*h,t[4]=E-p*m,t[8]=y*m+f,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=f*m+y,t[10]=p-E*m}else if(e.order==="XZY"){let p=a*l,f=a*u,y=o*l,E=o*u;t[0]=l*h,t[4]=-m,t[8]=u*h,t[1]=p*m+E,t[5]=a*h,t[9]=f*m-y,t[2]=y*m-f,t[6]=o*h,t[10]=E*m+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hv,e,Vv)}lookAt(e,t,n){let s=this.elements;return gs.subVectors(e,t),gs.lengthSq()===0&&(gs.z=1),gs.normalize(),zr.crossVectors(n,gs),zr.lengthSq()===0&&(Math.abs(n.z)===1?gs.x+=1e-4:gs.z+=1e-4,gs.normalize(),zr.crossVectors(n,gs)),zr.normalize(),zc.crossVectors(gs,zr),s[0]=zr.x,s[4]=zc.x,s[8]=gs.x,s[1]=zr.y,s[5]=zc.y,s[9]=gs.y,s[2]=zr.z,s[6]=zc.z,s[10]=gs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],m=n[5],p=n[9],f=n[13],y=n[2],E=n[6],x=n[10],g=n[14],O=n[3],L=n[7],R=n[11],q=n[15],H=s[0],G=s[4],j=s[8],D=s[12],T=s[1],I=s[5],Me=s[9],he=s[13],de=s[2],Te=s[6],J=s[10],ze=s[14],le=s[3],Ze=s[7],Ye=s[11],xt=s[15];return r[0]=a*H+o*T+l*de+u*le,r[4]=a*G+o*I+l*Te+u*Ze,r[8]=a*j+o*Me+l*J+u*Ye,r[12]=a*D+o*he+l*ze+u*xt,r[1]=h*H+m*T+p*de+f*le,r[5]=h*G+m*I+p*Te+f*Ze,r[9]=h*j+m*Me+p*J+f*Ye,r[13]=h*D+m*he+p*ze+f*xt,r[2]=y*H+E*T+x*de+g*le,r[6]=y*G+E*I+x*Te+g*Ze,r[10]=y*j+E*Me+x*J+g*Ye,r[14]=y*D+E*he+x*ze+g*xt,r[3]=O*H+L*T+R*de+q*le,r[7]=O*G+L*I+R*Te+q*Ze,r[11]=O*j+L*Me+R*J+q*Ye,r[15]=O*D+L*he+R*ze+q*xt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],m=e[6],p=e[10],f=e[14],y=e[3],E=e[7],x=e[11],g=e[15];return y*(+r*l*m-s*u*m-r*o*p+n*u*p+s*o*f-n*l*f)+E*(+t*l*f-t*u*p+r*a*p-s*a*f+s*u*h-r*l*h)+x*(+t*u*m-t*o*f-r*a*m+n*a*f+r*o*h-n*u*h)+g*(-s*o*h-t*l*m+t*o*p+s*a*m-n*a*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=e[9],p=e[10],f=e[11],y=e[12],E=e[13],x=e[14],g=e[15],O=m*x*u-E*p*u+E*l*f-o*x*f-m*l*g+o*p*g,L=y*p*u-h*x*u-y*l*f+a*x*f+h*l*g-a*p*g,R=h*E*u-y*m*u+y*o*f-a*E*f-h*o*g+a*m*g,q=y*m*l-h*E*l-y*o*p+a*E*p+h*o*x-a*m*x,H=t*O+n*L+s*R+r*q;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/H;return e[0]=O*G,e[1]=(E*p*r-m*x*r-E*s*f+n*x*f+m*s*g-n*p*g)*G,e[2]=(o*x*r-E*l*r+E*s*u-n*x*u-o*s*g+n*l*g)*G,e[3]=(m*l*r-o*p*r-m*s*u+n*p*u+o*s*f-n*l*f)*G,e[4]=L*G,e[5]=(h*x*r-y*p*r+y*s*f-t*x*f-h*s*g+t*p*g)*G,e[6]=(y*l*r-a*x*r-y*s*u+t*x*u+a*s*g-t*l*g)*G,e[7]=(a*p*r-h*l*r+h*s*u-t*p*u-a*s*f+t*l*f)*G,e[8]=R*G,e[9]=(y*m*r-h*E*r-y*n*f+t*E*f+h*n*g-t*m*g)*G,e[10]=(a*E*r-y*o*r+y*n*u-t*E*u-a*n*g+t*o*g)*G,e[11]=(h*o*r-a*m*r-h*n*u+t*m*u+a*n*f-t*o*f)*G,e[12]=q*G,e[13]=(h*E*s-y*m*s+y*n*p-t*E*p-h*n*x+t*m*x)*G,e[14]=(y*o*s-a*E*s-y*n*l+t*E*l+a*n*x-t*o*x)*G,e[15]=(a*m*s-h*o*s+h*n*l-t*m*l-a*n*p+t*o*p)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,m=o+o,p=r*u,f=r*h,y=r*m,E=a*h,x=a*m,g=o*m,O=l*u,L=l*h,R=l*m,q=n.x,H=n.y,G=n.z;return s[0]=(1-(E+g))*q,s[1]=(f+R)*q,s[2]=(y-L)*q,s[3]=0,s[4]=(f-R)*H,s[5]=(1-(p+g))*H,s[6]=(x+O)*H,s[7]=0,s[8]=(y+L)*G,s[9]=(x-O)*G,s[10]=(1-(p+E))*G,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=oo.set(s[0],s[1],s[2]).length(),a=oo.set(s[4],s[5],s[6]).length(),o=oo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Us.copy(this);let u=1/r,h=1/a,m=1/o;return Us.elements[0]*=u,Us.elements[1]*=u,Us.elements[2]*=u,Us.elements[4]*=h,Us.elements[5]*=h,Us.elements[6]*=h,Us.elements[8]*=m,Us.elements[9]*=m,Us.elements[10]*=m,t.setFromRotationMatrix(Us),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Ks){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),m=(t+e)/(t-e),p=(n+s)/(n-s),f,y;if(o===Ks)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===yl)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ks){let l=this.elements,u=1/(t-e),h=1/(n-s),m=1/(a-r),p=(t+e)*u,f=(n+s)*h,y,E;if(o===Ks)y=(a+r)*m,E=-2*m;else if(o===yl)y=r*m,E=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=E,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},oo=new X,Us=new ii,Hv=new X(0,0,0),Vv=new X(1,1,1),zr=new X,zc=new X,gs=new X,Um=new ii,Fm=new yi,Es=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],m=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(bn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-bn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(bn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Um.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Um,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fm.setFromEuler(this),this.setFromQuaternion(Fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Es.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gv=0,Nm=new X,lo=new yi,fr=new ii,kc=new X,dl=new X,Wv=new X,qv=new yi,Bm=new X(1,0,0),Om=new X(0,1,0),zm=new X(0,0,1),km={type:"added"},Xv={type:"removed"},co={type:"childadded",child:null},id={type:"childremoved",child:null},rs=class i extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=Po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new Es,n=new yi,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ii},normalMatrix:{value:new ln}}),this.matrix=new ii,this.matrixWorld=new ii,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lo.setFromAxisAngle(e,t),this.quaternion.multiply(lo),this}rotateOnWorldAxis(e,t){return lo.setFromAxisAngle(e,t),this.quaternion.premultiply(lo),this}rotateX(e){return this.rotateOnAxis(Bm,e)}rotateY(e){return this.rotateOnAxis(Om,e)}rotateZ(e){return this.rotateOnAxis(zm,e)}translateOnAxis(e,t){return Nm.copy(e).applyQuaternion(this.quaternion),this.position.add(Nm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bm,e)}translateY(e){return this.translateOnAxis(Om,e)}translateZ(e){return this.translateOnAxis(zm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?kc.copy(e):kc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(dl,kc,this.up):fr.lookAt(kc,dl,this.up),this.quaternion.setFromRotationMatrix(fr),s&&(fr.extractRotation(s.matrixWorld),lo.setFromRotationMatrix(fr),this.quaternion.premultiply(lo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(km),co.child=e,this.dispatchEvent(co),co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xv),id.child=e,this.dispatchEvent(id),id.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(km),co.child=e,this.dispatchEvent(co),co.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,e,Wv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,qv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let m=l[u];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),m=a(e.shapes),p=a(e.skeletons),f=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};rs.DEFAULT_UP=new X(0,1,0);rs.DEFAULT_MATRIX_AUTO_UPDATE=!0;rs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fs=new X,dr=new X,sd=new X,pr=new X,uo=new X,ho=new X,Hm=new X,rd=new X,ad=new X,od=new X,ld=new Bn,cd=new Bn,ud=new Bn,Vr=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fs.subVectors(e,t),s.cross(Fs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fs.subVectors(s,t),dr.subVectors(n,t),sd.subVectors(e,t);let a=Fs.dot(Fs),o=Fs.dot(dr),l=Fs.dot(sd),u=dr.dot(dr),h=dr.dot(sd),m=a*u-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,f=(u*l-o*h)*p,y=(a*h-o*l)*p;return r.set(1-f-y,y,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pr)===null?!1:pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pr.x),l.addScaledVector(a,pr.y),l.addScaledVector(o,pr.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ld.setScalar(0),cd.setScalar(0),ud.setScalar(0),ld.fromBufferAttribute(e,t),cd.fromBufferAttribute(e,n),ud.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ld,r.x),a.addScaledVector(cd,r.y),a.addScaledVector(ud,r.z),a}static isFrontFacing(e,t,n,s){return Fs.subVectors(n,t),dr.subVectors(e,t),Fs.cross(dr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fs.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Fs.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;uo.subVectors(s,n),ho.subVectors(r,n),rd.subVectors(e,n);let l=uo.dot(rd),u=ho.dot(rd);if(l<=0&&u<=0)return t.copy(n);ad.subVectors(e,s);let h=uo.dot(ad),m=ho.dot(ad);if(h>=0&&m<=h)return t.copy(s);let p=l*m-h*u;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(uo,a);od.subVectors(e,r);let f=uo.dot(od),y=ho.dot(od);if(y>=0&&f<=y)return t.copy(r);let E=f*u-l*y;if(E<=0&&u>=0&&y<=0)return o=u/(u-y),t.copy(n).addScaledVector(ho,o);let x=h*y-f*m;if(x<=0&&m-h>=0&&f-y>=0)return Hm.subVectors(r,s),o=(m-h)/(m-h+(f-y)),t.copy(s).addScaledVector(Hm,o);let g=1/(x+E+p);return a=E*g,o=p*g,t.copy(n).addScaledVector(uo,a).addScaledVector(ho,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},W0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kr={h:0,s:0,l:0},Hc={h:0,s:0,l:0};function hd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,En.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=En.workingColorSpace){return this.r=e,this.g=t,this.b=n,En.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=En.workingColorSpace){if(e=Nv(e,1),t=bn(t,0,1),n=bn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=hd(a,r,e+1/3),this.g=hd(a,r,e),this.b=hd(a,r,e-1/3)}return En.toWorkingColorSpace(this,s),this}setStyle(e,t=Fi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fi){let n=W0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fi){return En.fromWorkingColorSpace(Wi.copy(this),e),Math.round(bn(Wi.r*255,0,255))*65536+Math.round(bn(Wi.g*255,0,255))*256+Math.round(bn(Wi.b*255,0,255))}getHexString(e=Fi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=En.workingColorSpace){En.fromWorkingColorSpace(Wi.copy(this),t);let n=Wi.r,s=Wi.g,r=Wi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let m=a-o;switch(u=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=En.workingColorSpace){return En.fromWorkingColorSpace(Wi.copy(this),t),e.r=Wi.r,e.g=Wi.g,e.b=Wi.b,e}getStyle(e=Fi){En.fromWorkingColorSpace(Wi.copy(this),e);let t=Wi.r,n=Wi.g,s=Wi.b;return e!==Fi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(kr),this.setHSL(kr.h+e,kr.s+t,kr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kr),e.getHSL(Hc);let n=Yf(kr.h,Hc.h,t),s=Yf(kr.s,Hc.s,t),r=Yf(kr.l,Hc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wi=new nn;nn.NAMES=W0;var Zv=0,vr=class extends gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=Po(),this.name="",this.type="Material",this.blending=xa,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=_o,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nn(0,0,0),this.blendAlpha=0,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xa&&(n.blending=this.blending),this.side!==Ns&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==au&&(n.blendSrc=this.blendSrc),this.blendDst!==_o&&(n.blendDst=this.blendDst),this.blendEquation!==Wr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_a&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ga&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ga&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ga&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Sa=class extends vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xi=new X,Vc=new He,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sd,this.updateRanges=[],this.gpuType=As,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vc.fromBufferAttribute(this,t),Vc.applyMatrix3(e),this.setXY(t,Vc.x,Vc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix3(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ul(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ss(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ul(t,this.array)),t}setX(e,t){return this.normalized&&(t=ss(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ul(t,this.array)),t}setY(e,t){return this.normalized&&(t=ss(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ul(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ss(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ul(t,this.array)),t}setW(e,t){return this.normalized&&(t=ss(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ss(t,this.array),n=ss(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ss(t,this.array),n=ss(n,this.array),s=ss(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ss(t,this.array),n=ss(n,this.array),s=ss(s,this.array),r=ss(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sd&&(e.usage=this.usage),e}};var Sl=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wl=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $n=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yv=0,Ss=new ii,fd=new rs,fo=new X,vs=new qr,pl=new qr,Ui=new X,Gn=class i extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=Po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kd(e)?wl:Sl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ln().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ss.makeRotationFromQuaternion(e),this.applyMatrix4(Ss),this}rotateX(e){return Ss.makeRotationX(e),this.applyMatrix4(Ss),this}rotateY(e){return Ss.makeRotationY(e),this.applyMatrix4(Ss),this}rotateZ(e){return Ss.makeRotationZ(e),this.applyMatrix4(Ss),this}translate(e,t,n){return Ss.makeTranslation(e,t,n),this.applyMatrix4(Ss),this}scale(e,t,n){return Ss.makeScale(e,t,n),this.applyMatrix4(Ss),this}lookAt(e){return fd.lookAt(e),fd.updateMatrix(),this.applyMatrix4(fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $n(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vs.setFromBufferAttribute(r),this.morphTargetsRelative?(Ui.addVectors(this.boundingBox.min,vs.min),this.boundingBox.expandByPoint(Ui),Ui.addVectors(this.boundingBox.max,vs.max),this.boundingBox.expandByPoint(Ui)):(this.boundingBox.expandByPoint(vs.min),this.boundingBox.expandByPoint(vs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(vs.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];pl.setFromBufferAttribute(o),this.morphTargetsRelative?(Ui.addVectors(vs.min,pl.min),vs.expandByPoint(Ui),Ui.addVectors(vs.max,pl.max),vs.expandByPoint(Ui)):(vs.expandByPoint(pl.min),vs.expandByPoint(pl.max))}vs.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ui.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ui));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)Ui.fromBufferAttribute(o,u),l&&(fo.fromBufferAttribute(e,u),Ui.add(fo)),s=Math.max(s,n.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let j=0;j<n.count;j++)o[j]=new X,l[j]=new X;let u=new X,h=new X,m=new X,p=new He,f=new He,y=new He,E=new X,x=new X;function g(j,D,T){u.fromBufferAttribute(n,j),h.fromBufferAttribute(n,D),m.fromBufferAttribute(n,T),p.fromBufferAttribute(r,j),f.fromBufferAttribute(r,D),y.fromBufferAttribute(r,T),h.sub(u),m.sub(u),f.sub(p),y.sub(p);let I=1/(f.x*y.y-y.x*f.y);isFinite(I)&&(E.copy(h).multiplyScalar(y.y).addScaledVector(m,-f.y).multiplyScalar(I),x.copy(m).multiplyScalar(f.x).addScaledVector(h,-y.x).multiplyScalar(I),o[j].add(E),o[D].add(E),o[T].add(E),l[j].add(x),l[D].add(x),l[T].add(x))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let j=0,D=O.length;j<D;++j){let T=O[j],I=T.start,Me=T.count;for(let he=I,de=I+Me;he<de;he+=3)g(e.getX(he+0),e.getX(he+1),e.getX(he+2))}let L=new X,R=new X,q=new X,H=new X;function G(j){q.fromBufferAttribute(s,j),H.copy(q);let D=o[j];L.copy(D),L.sub(q.multiplyScalar(q.dot(D))).normalize(),R.crossVectors(H,D);let I=R.dot(l[j])<0?-1:1;a.setXYZW(j,L.x,L.y,L.z,I)}for(let j=0,D=O.length;j<D;++j){let T=O[j],I=T.start,Me=T.count;for(let he=I,de=I+Me;he<de;he+=3)G(e.getX(he+0)),G(e.getX(he+1)),G(e.getX(he+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,u=new X,h=new X,m=new X;if(e)for(let p=0,f=e.count;p<f;p+=3){let y=e.getX(p+0),E=e.getX(p+1),x=e.getX(p+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,E),a.fromBufferAttribute(t,x),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,x),o.add(h),l.add(h),u.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(E,l.x,l.y,l.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ui.fromBufferAttribute(e,t),Ui.normalize(),e.setXYZ(t,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,m=o.normalized,p=new u.constructor(l.length*h),f=0,y=0;for(let E=0,x=l.length;E<x;E++){o.isInterleavedBufferAttribute?f=l[E]*o.data.stride+o.offset:f=l[E]*h;for(let g=0;g<h;g++)p[y++]=u[f++]}return new Ht(p,h,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,m=u.length;h<m;h++){let p=u[h],f=e(p,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let m=0,p=u.length;m<p;m++){let f=u[m];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],m=r[u];for(let p=0,f=m.length;p<f;p++)h.push(m[p].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let m=a[u];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vm=new ii,pa=new ba,Gc=new Xr,Gm=new X,Wc=new X,qc=new X,Xc=new X,dd=new X,Zc=new X,Wm=new X,Yc=new X,In=class extends rs{constructor(e=new Gn,t=new Sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Zc.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=o[l],m=r[l];h!==0&&(dd.fromBufferAttribute(m,e),a?Zc.addScaledVector(dd,h):Zc.addScaledVector(dd.sub(t),h))}t.add(Zc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gc.copy(n.boundingSphere),Gc.applyMatrix4(r),pa.copy(e.ray).recast(e.near),!(Gc.containsPoint(pa.origin)===!1&&(pa.intersectSphere(Gc,Gm)===null||pa.origin.distanceToSquared(Gm)>(e.far-e.near)**2))&&(Vm.copy(r).invert(),pa.copy(e.ray).applyMatrix4(Vm),!(n.boundingBox!==null&&pa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pa)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,E=p.length;y<E;y++){let x=p[y],g=a[x.materialIndex],O=Math.max(x.start,f.start),L=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let R=O,q=L;R<q;R+=3){let H=o.getX(R),G=o.getX(R+1),j=o.getX(R+2);s=Kc(this,g,e,n,u,h,m,H,G,j),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),E=Math.min(o.count,f.start+f.count);for(let x=y,g=E;x<g;x+=3){let O=o.getX(x),L=o.getX(x+1),R=o.getX(x+2);s=Kc(this,a,e,n,u,h,m,O,L,R),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,E=p.length;y<E;y++){let x=p[y],g=a[x.materialIndex],O=Math.max(x.start,f.start),L=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let R=O,q=L;R<q;R+=3){let H=R,G=R+1,j=R+2;s=Kc(this,g,e,n,u,h,m,H,G,j),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),E=Math.min(l.count,f.start+f.count);for(let x=y,g=E;x<g;x+=3){let O=x,L=x+1,R=x+2;s=Kc(this,a,e,n,u,h,m,O,L,R),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Kv(i,e,t,n,s,r,a,o){let l;if(e.side===Bi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ns,o),l===null)return null;Yc.copy(o),Yc.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Yc);return u<t.near||u>t.far?null:{distance:u,point:Yc.clone(),object:i}}function Kc(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,Wc),i.getVertexPosition(l,qc),i.getVertexPosition(u,Xc);let h=Kv(i,e,t,n,Wc,qc,Xc,Wm);if(h){let m=new X;Vr.getBarycoord(Wm,Wc,qc,Xc,m),s&&(h.uv=Vr.getInterpolatedAttribute(s,o,l,u,m,new He)),r&&(h.uv1=Vr.getInterpolatedAttribute(r,o,l,u,m,new He)),a&&(h.normal=Vr.getInterpolatedAttribute(a,o,l,u,m,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c:u,normal:new X,materialIndex:0};Vr.getNormal(Wc,qc,Xc,p.normal),h.face=p,h.barycoord=m}return h}var bo=class i extends Gn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],m=[],p=0,f=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $n(u,3)),this.setAttribute("normal",new $n(h,3)),this.setAttribute("uv",new $n(m,2));function y(E,x,g,O,L,R,q,H,G,j,D){let T=R/G,I=q/j,Me=R/2,he=q/2,de=H/2,Te=G+1,J=j+1,ze=0,le=0,Ze=new X;for(let Ye=0;Ye<J;Ye++){let xt=Ye*I-he;for(let tn=0;tn<Te;tn++){let Rn=tn*T-Me;Ze[E]=Rn*O,Ze[x]=xt*L,Ze[g]=de,u.push(Ze.x,Ze.y,Ze.z),Ze[E]=0,Ze[x]=0,Ze[g]=H>0?1:-1,h.push(Ze.x,Ze.y,Ze.z),m.push(tn/G),m.push(1-Ye/j),ze+=1}}for(let Ye=0;Ye<j;Ye++)for(let xt=0;xt<G;xt++){let tn=p+xt+Te*Ye,Rn=p+xt+Te*(Ye+1),be=p+(xt+1)+Te*(Ye+1),Ge=p+(xt+1)+Te*Ye;l.push(tn,Rn,Ge),l.push(Rn,be,Ge),le+=6}o.addGroup(f,le,D),f+=le,p+=ze}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ia(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yi(i){let e={};for(let t=0;t<i.length;t++){let n=Ia(i[t]);for(let s in n)e[s]=n[s]}return e}function $v(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $d(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:En.workingColorSpace}var Mr={clone:Ia,merge:Yi},Jv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jv,this.fragmentShader=Qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ia(e.uniforms),this.uniformsGroups=$v(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},El=class extends rs{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ii,this.projectionMatrix=new ii,this.projectionMatrixInverse=new ii,this.coordinateSystem=Ks}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hr=new X,qm=new He,Xm=new He,qi=class extends El{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uu*2*Math.atan(Math.tan(Zf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z),Hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z)}getViewSize(e,t){return this.getViewBounds(e,qm,Xm),t.subVectors(Xm,qm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zf*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},po=-90,mo=1,pu=class extends rs{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qi(po,mo,e,t);s.layers=this.layers,this.add(s);let r=new qi(po,mo,e,t);r.layers=this.layers,this.add(r);let a=new qi(po,mo,e,t);a.layers=this.layers,this.add(a);let o=new qi(po,mo,e,t);o.layers=this.layers,this.add(o);let l=new qi(po,mo,e,t);l.layers=this.layers,this.add(l);let u=new qi(po,mo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===Ks)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=E,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(m,p,f),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Tl=class extends Ni{constructor(e,t,n,s,r,a,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:Aa,super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mu=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Tl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xs}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bo(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Ia(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bi,blending:Bs});r.uniforms.tEquirect.value=t;let a=new In(s,r),o=t.minFilter;return t.minFilter===Jr&&(t.minFilter=xs),new pu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Al=class extends rs{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Es,this.environmentIntensity=1,this.environmentRotation=new Es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var So=class extends Ni{constructor(e=null,t=1,n=1,s,r,a,o,l,u=Xi,h=Xi,m,p){super(null,a,o,l,u,h,s,r,m,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pd=new X,jv=new X,ex=new ln,ws=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pd.subVectors(n,t).cross(jv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(pd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ex.getNormalMatrix(e),s=this.coplanarPoint(pd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ma=new Xr,$c=new X,Rl=class{constructor(e=new ws,t=new ws,n=new ws,s=new ws,r=new ws,a=new ws){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ks){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],h=s[5],m=s[6],p=s[7],f=s[8],y=s[9],E=s[10],x=s[11],g=s[12],O=s[13],L=s[14],R=s[15];if(n[0].setComponents(l-r,p-u,x-f,R-g).normalize(),n[1].setComponents(l+r,p+u,x+f,R+g).normalize(),n[2].setComponents(l+a,p+h,x+y,R+O).normalize(),n[3].setComponents(l-a,p-h,x-y,R-O).normalize(),n[4].setComponents(l-o,p-m,x-E,R-L).normalize(),t===Ks)n[5].setComponents(l+o,p+m,x+E,R+L).normalize();else if(t===yl)n[5].setComponents(o,m,E,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ma.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ma.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ma)}intersectsSprite(e){return ma.center.set(0,0,0),ma.radius=.7071067811865476,ma.applyMatrix4(e.matrixWorld),this.intersectsSphere(ma)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($c.x=s.normal.x>0?e.max.x:e.min.x,$c.y=s.normal.y>0?e.max.y:e.min.y,$c.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($c)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gu=class extends vr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vu=new X,xu=new X,Zm=new ii,ml=new ba,Jc=new Xr,md=new X,Ym=new X,_u=class extends rs{constructor(e=new Gn,t=new gu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)vu.fromBufferAttribute(t,s-1),xu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vu.distanceTo(xu);e.setAttribute("lineDistance",new $n(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jc.copy(n.boundingSphere),Jc.applyMatrix4(s),Jc.radius+=r,e.ray.intersectsSphere(Jc)===!1)return;Zm.copy(s).invert(),ml.copy(e.ray).applyMatrix4(Zm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let E=f,x=y-1;E<x;E+=u){let g=h.getX(E),O=h.getX(E+1),L=Qc(this,e,ml,l,g,O);L&&t.push(L)}if(this.isLineLoop){let E=h.getX(y-1),x=h.getX(f),g=Qc(this,e,ml,l,E,x);g&&t.push(g)}}else{let f=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let E=f,x=y-1;E<x;E+=u){let g=Qc(this,e,ml,l,E,E+1);g&&t.push(g)}if(this.isLineLoop){let E=Qc(this,e,ml,l,y-1,f);E&&t.push(E)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qc(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(vu.fromBufferAttribute(a,s),xu.fromBufferAttribute(a,r),t.distanceSqToSegment(vu,xu,md,Ym)>n)return;md.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(md);if(!(l<e.near||l>e.far))return{distance:l,point:Ym.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Km=new X,$m=new X,xr=class extends _u{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Km.fromBufferAttribute(t,s),$m.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Km.distanceTo($m);e.setAttribute("lineDistance",new $n(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yu=class extends vr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jm=new ii,wd=new ba,jc=new Xr,eu=new X,Zr=class extends rs{constructor(e=new Gn,t=new yu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jc.copy(n.boundingSphere),jc.applyMatrix4(s),jc.radius+=r,e.ray.intersectsSphere(jc)===!1)return;Jm.copy(s).invert(),wd.copy(e.ray).applyMatrix4(Jm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,m=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let y=p,E=f;y<E;y++){let x=u.getX(y);eu.fromBufferAttribute(m,x),Qm(eu,x,l,s,e,t,this)}}else{let p=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let y=p,E=f;y<E;y++)eu.fromBufferAttribute(m,y),Qm(eu,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qm(i,e,t,n,s,r,a){let o=wd.distanceSqToPoint(i);if(o<t){let l=new X;wd.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var $s=class extends rs{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cl=class extends Ni{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:xs,this.magFilter=r!==void 0?r:xs,this.generateMipmaps=!1;let h=this;function m(){h.needsUpdate=!0,e.requestVideoFrameCallback(m)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(m)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Pl=class extends Ni{constructor(e,t,n,s,r,a,o,l,u,h=va){if(h!==va&&h!==ya)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===va&&(n=Qr),n===void 0&&h===ya&&(n=Ca),super(null,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xi,this.minFilter=l!==void 0?l:Xi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_s=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new He:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new X,s=[],r=[],a=[],o=new X,l=new ii;for(let f=0;f<=e;f++){let y=f/e;s[f]=this.getTangentAt(y,new X)}r[0]=new X,a[0]=new X;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),m<=u&&(u=m,n.set(0,1,0)),p<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(bn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,y))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(bn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],f*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wo=class extends _s{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new He){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,f=u-this.aY;l=p*h-f*m+this.aX,u=p*m+f*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mu=class extends wo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,m){let p=(a-r)/u-(o-r)/(u+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+m)+(l-o)/m;p*=h,f*=h,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var tu=new X,gd=new Jd,vd=new Jd,xd=new Jd,bu=class extends _s{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new X){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(tu.subVectors(s[0],s[1]).add(s[0]),u=tu);let m=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(tu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=tu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(m),f),E=Math.pow(m.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(h),f);E<1e-4&&(E=1),y<1e-4&&(y=E),x<1e-4&&(x=E),gd.initNonuniformCatmullRom(u.x,m.x,p.x,h.x,y,E,x),vd.initNonuniformCatmullRom(u.y,m.y,p.y,h.y,y,E,x),xd.initNonuniformCatmullRom(u.z,m.z,p.z,h.z,y,E,x)}else this.curveType==="catmullrom"&&(gd.initCatmullRom(u.x,m.x,p.x,h.x,this.tension),vd.initCatmullRom(u.y,m.y,p.y,h.y,this.tension),xd.initCatmullRom(u.z,m.z,p.z,h.z,this.tension));return n.set(gd.calc(l),vd.calc(l),xd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function tx(i,e){let t=1-i;return t*t*e}function nx(i,e){return 2*(1-i)*i*e}function ix(i,e){return i*i*e}function gl(i,e,t,n){return tx(i,e)+nx(i,t)+ix(i,n)}function sx(i,e){let t=1-i;return t*t*t*e}function rx(i,e){let t=1-i;return 3*t*t*i*e}function ax(i,e){return 3*(1-i)*i*i*e}function ox(i,e){return i*i*i*e}function vl(i,e,t,n,s){return sx(i,e)+rx(i,t)+ax(i,n)+ox(i,s)}var Il=class extends _s{constructor(e=new He,t=new He,n=new He,s=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vl(e,s.x,r.x,a.x,o.x),vl(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Su=class extends _s{constructor(e=new X,t=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vl(e,s.x,r.x,a.x,o.x),vl(e,s.y,r.y,a.y,o.y),vl(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends _s{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends _s{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends _s{constructor(e=new He,t=new He,n=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(gl(e,s.x,r.x,a.x),gl(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends _s{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(gl(e,s.x,r.x,a.x),gl(e,s.y,r.y,a.y),gl(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends _s{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(jm(o,l.x,u.x,h.x,m.x),jm(o,l.y,u.y,h.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new He().fromArray(s))}return this}},Ed=Object.freeze({__proto__:null,ArcCurve:Mu,CatmullRomCurve3:bu,CubicBezierCurve:Il,CubicBezierCurve3:Su,EllipseCurve:wo,LineCurve:Ll,LineCurve3:wu,QuadraticBezierCurve:Dl,QuadraticBezierCurve3:Eu,SplineCurve:Ul}),Tu=class extends _s{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ed[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ed[s.type]().fromJSON(s))}return this}},Fl=class extends Tu{constructor(e){super(),this.type="Path",this.currentPoint=new He,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ll(this.currentPoint.clone(),new He(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Dl(this.currentPoint.clone(),new He(e,t),new He(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Il(this.currentPoint.clone(),new He(e,t),new He(n,s),new He(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ul(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new wo(e,t,n,s,r,a,o,l);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Eo=class extends Fl{constructor(e){super(e),this.uuid=Po(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fl().fromJSON(s))}return this}},lx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=q0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,h,m,p,f;if(n&&(r=dx(i,e,r,t)),i.length>80*t){o=u=i[0],l=h=i[1];for(let y=t;y<s;y+=t)m=i[y],p=i[y+1],m<o&&(o=m),p<l&&(l=p),m>u&&(u=m),p>h&&(h=p);f=Math.max(u-o,h-l),f=f!==0?32767/f:0}return Nl(r,a,t,o,l,f,0),a}};function q0(i,e,t,n,s){let r,a;if(s===wx(i,e,t,n)>0)for(r=e;r<t;r+=n)a=e0(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=e0(r,i[r],i[r+1],a);return a&&Uh(a,a.next)&&(Ol(a),a=a.next),a}function wa(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Uh(t,t.next)||ai(t.prev,t,t.next)===0)){if(Ol(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Nl(i,e,t,n,s,r,a){if(!i)return;!a&&r&&xx(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?ux(i,n,s,r):cx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),Ol(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=hx(wa(i),e,t),Nl(i,e,t,n,s,r,2)):a===2&&fx(i,e,t,n,s,r):Nl(wa(i),e,t,n,s,r,1);break}}}function cx(i){let e=i.prev,t=i,n=i.next;if(ai(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,m=o<l?o<u?o:u:l<u?l:u,p=s>r?s>a?s:a:r>a?r:a,f=o>l?o>u?o:u:l>u?l:u,y=n.next;for(;y!==e;){if(y.x>=h&&y.x<=p&&y.y>=m&&y.y<=f&&go(s,o,r,l,a,u,y.x,y.y)&&ai(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function ux(i,e,t,n){let s=i.prev,r=i,a=i.next;if(ai(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,h=s.y,m=r.y,p=a.y,f=o<l?o<u?o:u:l<u?l:u,y=h<m?h<p?h:p:m<p?m:p,E=o>l?o>u?o:u:l>u?l:u,x=h>m?h>p?h:p:m>p?m:p,g=Td(f,y,e,t,n),O=Td(E,x,e,t,n),L=i.prevZ,R=i.nextZ;for(;L&&L.z>=g&&R&&R.z<=O;){if(L.x>=f&&L.x<=E&&L.y>=y&&L.y<=x&&L!==s&&L!==a&&go(o,h,l,m,u,p,L.x,L.y)&&ai(L.prev,L,L.next)>=0||(L=L.prevZ,R.x>=f&&R.x<=E&&R.y>=y&&R.y<=x&&R!==s&&R!==a&&go(o,h,l,m,u,p,R.x,R.y)&&ai(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;L&&L.z>=g;){if(L.x>=f&&L.x<=E&&L.y>=y&&L.y<=x&&L!==s&&L!==a&&go(o,h,l,m,u,p,L.x,L.y)&&ai(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;R&&R.z<=O;){if(R.x>=f&&R.x<=E&&R.y>=y&&R.y<=x&&R!==s&&R!==a&&go(o,h,l,m,u,p,R.x,R.y)&&ai(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function hx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Uh(s,r)&&X0(s,n,n.next,r)&&Bl(s,r)&&Bl(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ol(n),Ol(n.next),n=i=r),n=n.next}while(n!==i);return wa(n)}function fx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mx(a,o)){let l=Z0(a,o);a=wa(a,a.next),l=wa(l,l.next),Nl(a,e,t,n,s,r,0),Nl(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function dx(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=q0(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(yx(u));for(s.sort(px),r=0;r<s.length;r++)t=mx(s[r],t);return t}function px(i,e){return i.x-e.x}function mx(i,e){let t=gx(i,e);if(!t)return e;let n=Z0(t,i);return wa(n,n.next),wa(t,t.next)}function gx(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let p=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>n&&(n=p,s=t.x<t.next.x?t:t.next,p===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0,m;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&go(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(m=Math.abs(a-t.y)/(r-t.x),Bl(t,i)&&(m<h||m===h&&(t.x>s.x||t.x===s.x&&vx(s,t)))&&(s=t,h=m)),t=t.next;while(t!==o);return s}function vx(i,e){return ai(i.prev,i,e.prev)<0&&ai(e.next,i,i.next)<0}function xx(i,e,t,n){let s=i;do s.z===0&&(s.z=Td(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_x(s)}function _x(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function Td(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function go(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Mx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!bx(i,e)&&(Bl(i,e)&&Bl(e,i)&&Sx(i,e)&&(ai(i.prev,i,e.prev)||ai(i,e.prev,e))||Uh(i,e)&&ai(i.prev,i,i.next)>0&&ai(e.prev,e,e.next)>0)}function ai(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Uh(i,e){return i.x===e.x&&i.y===e.y}function X0(i,e,t,n){let s=iu(ai(i,e,t)),r=iu(ai(i,e,n)),a=iu(ai(t,n,i)),o=iu(ai(t,n,e));return!!(s!==r&&a!==o||s===0&&nu(i,t,e)||r===0&&nu(i,n,e)||a===0&&nu(t,i,n)||o===0&&nu(t,e,n))}function nu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function iu(i){return i>0?1:i<0?-1:0}function bx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&X0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Bl(i,e){return ai(i.prev,i,i.next)<0?ai(i,e,i.next)>=0&&ai(i,i.prev,e)>=0:ai(i,e,i.prev)<0||ai(i,i.next,e)<0}function Sx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Z0(i,e){let t=new Ad(i.i,i.x,i.y),n=new Ad(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function e0(i,e,t,n){let s=new Ad(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ol(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ad(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xo=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];t0(e),n0(n,e);let a=e.length;t.forEach(t0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,n0(n,t[l]);let o=lx.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function t0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function n0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var zl=class i extends Gn{constructor(e=new Eo([new He(.5,.5),new He(-.5,.5),new He(-.5,-.5),new He(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new $n(s,3)),this.setAttribute("uv",new $n(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:f-.1,E=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,O=t.UVGenerator!==void 0?t.UVGenerator:Ex,L,R=!1,q,H,G,j;g&&(L=g.getSpacedPoints(h),R=!0,p=!1,q=g.computeFrenetFrames(h,!1),H=new X,G=new X,j=new X),p||(x=0,f=0,y=0,E=0);let D=o.extractPoints(u),T=D.shape,I=D.holes;if(!xo.isClockWise(T)){T=T.reverse();for(let Ce=0,Ne=I.length;Ce<Ne;Ce++){let U=I[Ce];xo.isClockWise(U)&&(I[Ce]=U.reverse())}}let he=xo.triangulateShape(T,I),de=T;for(let Ce=0,Ne=I.length;Ce<Ne;Ce++){let U=I[Ce];T=T.concat(U)}function Te(Ce,Ne,U){return Ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ce.clone().addScaledVector(Ne,U)}let J=T.length,ze=he.length;function le(Ce,Ne,U){let Tt,Ue,$e,Ve=Ce.x-Ne.x,Gt=Ce.y-Ne.y,ct=U.x-Ce.x,P=U.y-Ce.y,b=Ve*Ve+Gt*Gt,te=Ve*P-Gt*ct;if(Math.abs(te)>Number.EPSILON){let _e=Math.sqrt(b),Le=Math.sqrt(ct*ct+P*P),ye=Ne.x-Gt/_e,bt=Ne.y+Ve/_e,qe=U.x-P/Le,mt=U.y+ct/Le,un=((qe-ye)*P-(mt-bt)*ct)/(Ve*P-Gt*ct);Tt=ye+Ve*un-Ce.x,Ue=bt+Gt*un-Ce.y;let De=Tt*Tt+Ue*Ue;if(De<=2)return new He(Tt,Ue);$e=Math.sqrt(De/2)}else{let _e=!1;Ve>Number.EPSILON?ct>Number.EPSILON&&(_e=!0):Ve<-Number.EPSILON?ct<-Number.EPSILON&&(_e=!0):Math.sign(Gt)===Math.sign(P)&&(_e=!0),_e?(Tt=-Gt,Ue=Ve,$e=Math.sqrt(b)):(Tt=Ve,Ue=Gt,$e=Math.sqrt(b/2))}return new He(Tt/$e,Ue/$e)}let Ze=[];for(let Ce=0,Ne=de.length,U=Ne-1,Tt=Ce+1;Ce<Ne;Ce++,U++,Tt++)U===Ne&&(U=0),Tt===Ne&&(Tt=0),Ze[Ce]=le(de[Ce],de[U],de[Tt]);let Ye=[],xt,tn=Ze.concat();for(let Ce=0,Ne=I.length;Ce<Ne;Ce++){let U=I[Ce];xt=[];for(let Tt=0,Ue=U.length,$e=Ue-1,Ve=Tt+1;Tt<Ue;Tt++,$e++,Ve++)$e===Ue&&($e=0),Ve===Ue&&(Ve=0),xt[Tt]=le(U[Tt],U[$e],U[Ve]);Ye.push(xt),tn=tn.concat(xt)}for(let Ce=0;Ce<x;Ce++){let Ne=Ce/x,U=f*Math.cos(Ne*Math.PI/2),Tt=y*Math.sin(Ne*Math.PI/2)+E;for(let Ue=0,$e=de.length;Ue<$e;Ue++){let Ve=Te(de[Ue],Ze[Ue],Tt);Fe(Ve.x,Ve.y,-U)}for(let Ue=0,$e=I.length;Ue<$e;Ue++){let Ve=I[Ue];xt=Ye[Ue];for(let Gt=0,ct=Ve.length;Gt<ct;Gt++){let P=Te(Ve[Gt],xt[Gt],Tt);Fe(P.x,P.y,-U)}}}let Rn=y+E;for(let Ce=0;Ce<J;Ce++){let Ne=p?Te(T[Ce],tn[Ce],Rn):T[Ce];R?(G.copy(q.normals[0]).multiplyScalar(Ne.x),H.copy(q.binormals[0]).multiplyScalar(Ne.y),j.copy(L[0]).add(G).add(H),Fe(j.x,j.y,j.z)):Fe(Ne.x,Ne.y,0)}for(let Ce=1;Ce<=h;Ce++)for(let Ne=0;Ne<J;Ne++){let U=p?Te(T[Ne],tn[Ne],Rn):T[Ne];R?(G.copy(q.normals[Ce]).multiplyScalar(U.x),H.copy(q.binormals[Ce]).multiplyScalar(U.y),j.copy(L[Ce]).add(G).add(H),Fe(j.x,j.y,j.z)):Fe(U.x,U.y,m/h*Ce)}for(let Ce=x-1;Ce>=0;Ce--){let Ne=Ce/x,U=f*Math.cos(Ne*Math.PI/2),Tt=y*Math.sin(Ne*Math.PI/2)+E;for(let Ue=0,$e=de.length;Ue<$e;Ue++){let Ve=Te(de[Ue],Ze[Ue],Tt);Fe(Ve.x,Ve.y,m+U)}for(let Ue=0,$e=I.length;Ue<$e;Ue++){let Ve=I[Ue];xt=Ye[Ue];for(let Gt=0,ct=Ve.length;Gt<ct;Gt++){let P=Te(Ve[Gt],xt[Gt],Tt);R?Fe(P.x,P.y+L[h-1].y,L[h-1].x+U):Fe(P.x,P.y,m+U)}}}be(),Ge();function be(){let Ce=s.length/3;if(p){let Ne=0,U=J*Ne;for(let Tt=0;Tt<ze;Tt++){let Ue=he[Tt];vt(Ue[2]+U,Ue[1]+U,Ue[0]+U)}Ne=h+x*2,U=J*Ne;for(let Tt=0;Tt<ze;Tt++){let Ue=he[Tt];vt(Ue[0]+U,Ue[1]+U,Ue[2]+U)}}else{for(let Ne=0;Ne<ze;Ne++){let U=he[Ne];vt(U[2],U[1],U[0])}for(let Ne=0;Ne<ze;Ne++){let U=he[Ne];vt(U[0]+J*h,U[1]+J*h,U[2]+J*h)}}n.addGroup(Ce,s.length/3-Ce,0)}function Ge(){let Ce=s.length/3,Ne=0;wt(de,Ne),Ne+=de.length;for(let U=0,Tt=I.length;U<Tt;U++){let Ue=I[U];wt(Ue,Ne),Ne+=Ue.length}n.addGroup(Ce,s.length/3-Ce,1)}function wt(Ce,Ne){let U=Ce.length;for(;--U>=0;){let Tt=U,Ue=U-1;Ue<0&&(Ue=Ce.length-1);for(let $e=0,Ve=h+x*2;$e<Ve;$e++){let Gt=J*$e,ct=J*($e+1),P=Ne+Tt+Gt,b=Ne+Ue+Gt,te=Ne+Ue+ct,_e=Ne+Tt+ct;Et(P,b,te,_e)}}}function Fe(Ce,Ne,U){l.push(Ce),l.push(Ne),l.push(U)}function vt(Ce,Ne,U){Vt(Ce),Vt(Ne),Vt(U);let Tt=s.length/3,Ue=O.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);Xt(Ue[0]),Xt(Ue[1]),Xt(Ue[2])}function Et(Ce,Ne,U,Tt){Vt(Ce),Vt(Ne),Vt(Tt),Vt(Ne),Vt(U),Vt(Tt);let Ue=s.length/3,$e=O.generateSideWallUV(n,s,Ue-6,Ue-3,Ue-2,Ue-1);Xt($e[0]),Xt($e[1]),Xt($e[3]),Xt($e[1]),Xt($e[2]),Xt($e[3])}function Vt(Ce){s.push(l[Ce*3+0]),s.push(l[Ce*3+1]),s.push(l[Ce*3+2])}function Xt(Ce){r.push(Ce.x),r.push(Ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Tx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ed[s.type]().fromJSON(s)),new i(n,e.options)}},Ex={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new He(r,a),new He(o,l),new He(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],m=e[n*3+2],p=e[s*3],f=e[s*3+1],y=e[s*3+2],E=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new He(a,1-l),new He(u,1-m),new He(p,1-y),new He(E,1-g)]:[new He(o,1-l),new He(h,1-m),new He(f,1-y),new He(x,1-g)]}};function Tx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var as=class i extends Gn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,m=e/o,p=t/l,f=[],y=[],E=[],x=[];for(let g=0;g<h;g++){let O=g*p-a;for(let L=0;L<u;L++){let R=L*m-r;y.push(R,-O,0),E.push(0,0,1),x.push(L/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let O=0;O<o;O++){let L=O+u*g,R=O+u*(g+1),q=O+1+u*(g+1),H=O+1+u*g;f.push(L,R,H),f.push(R,q,H)}this.setIndex(f),this.setAttribute("position",new $n(y,3)),this.setAttribute("normal",new $n(E,3)),this.setAttribute("uv",new $n(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var kl=class i extends Gn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],m=new X,p=new X,f=[],y=[],E=[],x=[];for(let g=0;g<=n;g++){let O=[],L=g/n,R=0;g===0&&a===0?R=.5/t:g===n&&l===Math.PI&&(R=-.5/t);for(let q=0;q<=t;q++){let H=q/t;m.x=-e*Math.cos(s+H*r)*Math.sin(a+L*o),m.y=e*Math.cos(a+L*o),m.z=e*Math.sin(s+H*r)*Math.sin(a+L*o),y.push(m.x,m.y,m.z),p.copy(m).normalize(),E.push(p.x,p.y,p.z),x.push(H+R,1-L),O.push(u++)}h.push(O)}for(let g=0;g<n;g++)for(let O=0;O<t;O++){let L=h[g][O+1],R=h[g][O],q=h[g+1][O],H=h[g+1][O+1];(g!==0||a>0)&&f.push(L,R,H),(g!==n-1||l<Math.PI)&&f.push(R,q,H)}this.setIndex(f),this.setAttribute("position",new $n(y,3)),this.setAttribute("normal",new $n(E,3)),this.setAttribute("uv",new $n(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hl=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Au=class extends vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=C0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ru=class extends vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function su(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ax(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ea=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cu=class extends Ea{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_d,endingEnd:_d}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yd:r=e,o=2*t-n;break;case Md:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yd:a=e,l=2*n-t;break;case Md:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,f=this._weightNext,y=(n-t)/(s-t),E=y*y,x=E*y,g=-p*x+2*p*E-p*y,O=(1+p)*x+(-1.5-2*p)*E+(-.5+p)*y+1,L=(-1-f)*x+(1.5+f)*E+.5*y,R=f*x-f*E;for(let q=0;q!==o;++q)r[q]=g*a[h+q]+O*a[u+q]+L*a[l+q]+R*a[m+q];return r}},Pu=class extends Ea{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),m=1-h;for(let p=0;p!==o;++p)r[p]=a[u+p]*m+a[l+p]*h;return r}},Iu=class extends Ea{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ts=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=su(t,this.TimeBufferType),this.values=su(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:su(e.times,Array),values:su(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xl:t=this.InterpolantFactoryMethodDiscrete;break;case cu:t=this.InterpolantFactoryMethodLinear;break;case ru:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xl;case this.InterpolantFactoryMethodLinear:return cu;case this.InterpolantFactoryMethodSmooth:return ru}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ax(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ru,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let m=o*n,p=m-n,f=m+n;for(let y=0;y!==n;++y){let E=t[m+y];if(E!==t[p+y]||E!==t[f+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,p=a*n;for(let f=0;f!==n;++f)t[p+f]=t[m+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ts.prototype.TimeBufferType=Float32Array;Ts.prototype.ValueBufferType=Float32Array;Ts.prototype.DefaultInterpolation=cu;var Yr=class extends Ts{constructor(e,t,n){super(e,t,n)}};Yr.prototype.ValueTypeName="bool";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=xl;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Lu=class extends Ts{};Lu.prototype.ValueTypeName="color";var Du=class extends Ts{};Du.prototype.ValueTypeName="number";var Uu=class extends Ea{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)yi.slerpFlat(r,0,a,u-o,a,u,l);return r}},Vl=class extends Ts{InterpolantFactoryMethodLinear(e){return new Uu(this.times,this.values,this.getValueSize(),e)}};Vl.prototype.ValueTypeName="quaternion";Vl.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends Ts{constructor(e,t,n){super(e,t,n)}};Kr.prototype.ValueTypeName="string";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=xl;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fu=class extends Ts{};Fu.prototype.ValueTypeName="vector";var Rd={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Nu=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return u.push(h,m),this},this.removeHandler=function(h){let m=u.indexOf(h);return m!==-1&&u.splice(m,2),this},this.getHandler=function(h){for(let m=0,p=u.length;m<p;m+=2){let f=u[m],y=u[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null}}},Y0=new Nu,To=class{constructor(e){this.manager=e!==void 0?e:Y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bu=class extends To{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Rd.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=yo("img");function l(){h(),Rd.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(m){h(),s&&s(m),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Gl=class extends To{constructor(e){super(e)}load(e,t,n,s){let r=new Ni,a=new Bu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Ao=class extends El{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ou=class extends qi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ta=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=i0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=i0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function i0(){return performance.now()}var Qd="\\[\\]\\.:\\/",Rx=new RegExp("["+Qd+"]","g"),jd="[^"+Qd+"]",Cx="[^"+Qd.replace("\\.","")+"]",Px=/((?:WC+[\/:])*)/.source.replace("WC",jd),Ix=/(WCOD+)?/.source.replace("WCOD",Cx),Lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jd),Dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jd),Ux=new RegExp("^"+Px+Ix+Lx+Dx+"$"),Fx=["material","materials","bones","map"],Cd=class{constructor(e,t,n){let s=n||Kn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Kn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rx,"")}static parseTrackName(e){let t=Ux.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kn.Composite=Cd;Kn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kn.prototype.GetterByBindingType=[Kn.prototype._getValue_direct,Kn.prototype._getValue_array,Kn.prototype._getValue_arrayElement,Kn.prototype._getValue_toArray];Kn.prototype.SetterByBindingTypeAndVersioning=[[Kn.prototype._setValue_direct,Kn.prototype._setValue_direct_setNeedsUpdate,Kn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kn.prototype._setValue_array,Kn.prototype._setValue_array_setNeedsUpdate,Kn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kn.prototype._setValue_arrayElement,Kn.prototype._setValue_arrayElement_setNeedsUpdate,Kn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kn.prototype._setValue_fromArray,Kn.prototype._setValue_fromArray_setNeedsUpdate,Kn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ab=new Float32Array(1);var s0=new ii,Wl=class{constructor(e,t,n=0,s=1/0){this.ray=new ba(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return s0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(s0),this}intersectObject(e,t=!0,n=[]){return Pd(e,this,n,t),n.sort(r0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Pd(e[s],this,n,t);return n.sort(r0),n}};function r0(i,e){return i.distance-e.distance}function Pd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Pd(r[a],e,t,!0)}}function ep(i,e,t,n){let s=Nx(n);switch(t){case kd:return i*e;case Vd:return i*e;case Gd:return i*e*2;case Wd:return i*e/s.components*s.byteLength;case rh:return i*e/s.components*s.byteLength;case qd:return i*e*2/s.components*s.byteLength;case ah:return i*e*2/s.components*s.byteLength;case Hd:return i*e*3/s.components*s.byteLength;case os:return i*e*4/s.components*s.byteLength;case oh:return i*e*4/s.components*s.byteLength;case Zl:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kl:case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ch:case hh:return Math.max(i,16)*Math.max(e,8)/4;case lh:case uh:return Math.max(i,8)*Math.max(e,8)/2;case fh:case dh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Th:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jl:case Ch:case Ph:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xd:case Ih:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lh:case Dh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nx(i){switch(i){case Qs:case Bd:return{byteLength:1,components:1};case Co:case Od:case Zi:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case Qr:case nh:case As:return{byteLength:4,components:1};case zd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function xg(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ox(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,m=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,h),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,u){let h=l.array,m=l.updateRanges;if(i.bindBuffer(u,o),m.length===0)i.bufferSubData(u,0,h);else{m.sort((f,y)=>f.start-y.start);let p=0;for(let f=1;f<m.length;f++){let y=m[p],E=m[f];E.start<=y.start+y.count+1?y.count=Math.max(y.count,E.start+E.count-y.start):(++p,m[p]=E)}m.length=p+1;for(let f=0,y=m.length;f<y;f++){let E=m[f];i.bufferSubData(u,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kx=`#ifdef USE_ALPHAHASH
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
#endif`,Hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qx=`#ifdef USE_AOMAP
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
#endif`,Xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zx=`#ifdef USE_BATCHING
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
#endif`,Yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qx=`#ifdef USE_IRIDESCENCE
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
#endif`,jx=`#ifdef USE_BUMPMAP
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
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l_=`#define PI 3.141592653589793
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
} // validated`,c_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u_=`vec3 transformedNormal = objectNormal;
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
#endif`,h_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m_="gl_FragColor = linearToOutputTexel( gl_FragColor );",g_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v_=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,__=`#ifdef USE_ENVMAP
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
#endif`,y_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T_=`#ifdef USE_GRADIENTMAP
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
}`,A_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P_=`uniform bool receiveShadow;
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
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,L_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N_=`PhysicalMaterial material;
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
#endif`,B_=`struct PhysicalMaterial {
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
}`,O_=`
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
#endif`,z_=`#if defined( RE_IndirectDiffuse )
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
#endif`,k_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y_=`#if defined( USE_POINTS_UV )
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
#endif`,K_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`#ifdef USE_MORPHTARGETS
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
#endif`,t1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o1=`#ifdef USE_NORMALMAP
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
#endif`,l1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S1=`float getShadowMask() {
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
}`,w1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,T1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,R1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z1=`uniform sampler2D t2D;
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`#include <common>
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
}`,q1=`#if DEPTH_PACKING == 3200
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
}`,X1=`#define DISTANCE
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
}`,Z1=`#define DISTANCE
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`uniform float scale;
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
}`,J1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,j1=`uniform vec3 diffuse;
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
}`,ey=`#define LAMBERT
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
}`,ty=`#define LAMBERT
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
}`,ny=`#define MATCAP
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
}`,iy=`#define MATCAP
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
}`,sy=`#define NORMAL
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
}`,ry=`#define NORMAL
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
}`,ay=`#define PHONG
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
}`,oy=`#define PHONG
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
}`,ly=`#define STANDARD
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
}`,cy=`#define STANDARD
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
}`,uy=`#define TOON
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
}`,hy=`#define TOON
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
}`,fy=`uniform float size;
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
}`,dy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 color;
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
}`,gy=`uniform float rotation;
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
}`,vy=`uniform vec3 diffuse;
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
}`,fn={alphahash_fragment:zx,alphahash_pars_fragment:kx,alphamap_fragment:Hx,alphamap_pars_fragment:Vx,alphatest_fragment:Gx,alphatest_pars_fragment:Wx,aomap_fragment:qx,aomap_pars_fragment:Xx,batching_pars_vertex:Zx,batching_vertex:Yx,begin_vertex:Kx,beginnormal_vertex:$x,bsdfs:Jx,iridescence_fragment:Qx,bumpmap_pars_fragment:jx,clipping_planes_fragment:e_,clipping_planes_pars_fragment:t_,clipping_planes_pars_vertex:n_,clipping_planes_vertex:i_,color_fragment:s_,color_pars_fragment:r_,color_pars_vertex:a_,color_vertex:o_,common:l_,cube_uv_reflection_fragment:c_,defaultnormal_vertex:u_,displacementmap_pars_vertex:h_,displacementmap_vertex:f_,emissivemap_fragment:d_,emissivemap_pars_fragment:p_,colorspace_fragment:m_,colorspace_pars_fragment:g_,envmap_fragment:v_,envmap_common_pars_fragment:x_,envmap_pars_fragment:__,envmap_pars_vertex:y_,envmap_physical_pars_fragment:I_,envmap_vertex:M_,fog_vertex:b_,fog_pars_vertex:S_,fog_fragment:w_,fog_pars_fragment:E_,gradientmap_pars_fragment:T_,lightmap_pars_fragment:A_,lights_lambert_fragment:R_,lights_lambert_pars_fragment:C_,lights_pars_begin:P_,lights_toon_fragment:L_,lights_toon_pars_fragment:D_,lights_phong_fragment:U_,lights_phong_pars_fragment:F_,lights_physical_fragment:N_,lights_physical_pars_fragment:B_,lights_fragment_begin:O_,lights_fragment_maps:z_,lights_fragment_end:k_,logdepthbuf_fragment:H_,logdepthbuf_pars_fragment:V_,logdepthbuf_pars_vertex:G_,logdepthbuf_vertex:W_,map_fragment:q_,map_pars_fragment:X_,map_particle_fragment:Z_,map_particle_pars_fragment:Y_,metalnessmap_fragment:K_,metalnessmap_pars_fragment:$_,morphinstance_vertex:J_,morphcolor_vertex:Q_,morphnormal_vertex:j_,morphtarget_pars_vertex:e1,morphtarget_vertex:t1,normal_fragment_begin:n1,normal_fragment_maps:i1,normal_pars_fragment:s1,normal_pars_vertex:r1,normal_vertex:a1,normalmap_pars_fragment:o1,clearcoat_normal_fragment_begin:l1,clearcoat_normal_fragment_maps:c1,clearcoat_pars_fragment:u1,iridescence_pars_fragment:h1,opaque_fragment:f1,packing:d1,premultiplied_alpha_fragment:p1,project_vertex:m1,dithering_fragment:g1,dithering_pars_fragment:v1,roughnessmap_fragment:x1,roughnessmap_pars_fragment:_1,shadowmap_pars_fragment:y1,shadowmap_pars_vertex:M1,shadowmap_vertex:b1,shadowmask_pars_fragment:S1,skinbase_vertex:w1,skinning_pars_vertex:E1,skinning_vertex:T1,skinnormal_vertex:A1,specularmap_fragment:R1,specularmap_pars_fragment:C1,tonemapping_fragment:P1,tonemapping_pars_fragment:I1,transmission_fragment:L1,transmission_pars_fragment:D1,uv_pars_fragment:U1,uv_pars_vertex:F1,uv_vertex:N1,worldpos_vertex:B1,background_vert:O1,background_frag:z1,backgroundCube_vert:k1,backgroundCube_frag:H1,cube_vert:V1,cube_frag:G1,depth_vert:W1,depth_frag:q1,distanceRGBA_vert:X1,distanceRGBA_frag:Z1,equirect_vert:Y1,equirect_frag:K1,linedashed_vert:$1,linedashed_frag:J1,meshbasic_vert:Q1,meshbasic_frag:j1,meshlambert_vert:ey,meshlambert_frag:ty,meshmatcap_vert:ny,meshmatcap_frag:iy,meshnormal_vert:sy,meshnormal_frag:ry,meshphong_vert:ay,meshphong_frag:oy,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:uy,meshtoon_frag:hy,points_vert:fy,points_frag:dy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:vy},at={common:{diffuse:{value:new nn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ln},alphaMap:{value:null},alphaMapTransform:{value:new ln},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ln}},envmap:{envMap:{value:null},envMapRotation:{value:new ln},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ln}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ln}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ln},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ln},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ln},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ln}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ln}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ln}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ln},alphaTest:{value:0},uvTransform:{value:new ln}},sprite:{diffuse:{value:new nn(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ln},alphaMap:{value:null},alphaMapTransform:{value:new ln},alphaTest:{value:0}}},js={basic:{uniforms:Yi([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:fn.meshbasic_vert,fragmentShader:fn.meshbasic_frag},lambert:{uniforms:Yi([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new nn(0)}}]),vertexShader:fn.meshlambert_vert,fragmentShader:fn.meshlambert_frag},phong:{uniforms:Yi([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new nn(0)},specular:{value:new nn(1118481)},shininess:{value:30}}]),vertexShader:fn.meshphong_vert,fragmentShader:fn.meshphong_frag},standard:{uniforms:Yi([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new nn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fn.meshphysical_vert,fragmentShader:fn.meshphysical_frag},toon:{uniforms:Yi([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new nn(0)}}]),vertexShader:fn.meshtoon_vert,fragmentShader:fn.meshtoon_frag},matcap:{uniforms:Yi([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:fn.meshmatcap_vert,fragmentShader:fn.meshmatcap_frag},points:{uniforms:Yi([at.points,at.fog]),vertexShader:fn.points_vert,fragmentShader:fn.points_frag},dashed:{uniforms:Yi([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fn.linedashed_vert,fragmentShader:fn.linedashed_frag},depth:{uniforms:Yi([at.common,at.displacementmap]),vertexShader:fn.depth_vert,fragmentShader:fn.depth_frag},normal:{uniforms:Yi([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:fn.meshnormal_vert,fragmentShader:fn.meshnormal_frag},sprite:{uniforms:Yi([at.sprite,at.fog]),vertexShader:fn.sprite_vert,fragmentShader:fn.sprite_frag},background:{uniforms:{uvTransform:{value:new ln},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fn.background_vert,fragmentShader:fn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ln}},vertexShader:fn.backgroundCube_vert,fragmentShader:fn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fn.cube_vert,fragmentShader:fn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fn.equirect_vert,fragmentShader:fn.equirect_frag},distanceRGBA:{uniforms:Yi([at.common,at.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fn.distanceRGBA_vert,fragmentShader:fn.distanceRGBA_frag},shadow:{uniforms:Yi([at.lights,at.fog,{color:{value:new nn(0)},opacity:{value:1}}]),vertexShader:fn.shadow_vert,fragmentShader:fn.shadow_frag}};js.physical={uniforms:Yi([js.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ln},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ln},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ln},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ln},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ln},sheen:{value:0},sheenColor:{value:new nn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ln},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ln},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ln},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ln},attenuationDistance:{value:0},attenuationColor:{value:new nn(0)},specularColor:{value:new nn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ln},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ln},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ln}}]),vertexShader:fn.meshphysical_vert,fragmentShader:fn.meshphysical_frag};var Fh={r:0,b:0,g:0},La=new Es,xy=new ii;function _y(i,e,t,n,s,r,a){let o=new nn(0),l=r===!0?0:1,u,h,m=null,p=0,f=null;function y(L){let R=L.isScene===!0?L.background:null;return R&&R.isTexture&&(R=(L.backgroundBlurriness>0?t:e).get(R)),R}function E(L){let R=!1,q=y(L);q===null?g(o,l):q&&q.isColor&&(g(q,1),R=!0);let H=i.xr.getEnvironmentBlendMode();H==="additive"?n.buffers.color.setClear(0,0,0,1,a):H==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(L,R){let q=y(R);q&&(q.isCubeTexture||q.mapping===ql)?(h===void 0&&(h=new In(new bo(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ia(js.backgroundCube.uniforms),vertexShader:js.backgroundCube.vertexShader,fragmentShader:js.backgroundCube.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(H,G,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),La.copy(R.backgroundRotation),La.x*=-1,La.y*=-1,La.z*=-1,q.isCubeTexture&&q.isRenderTargetTexture===!1&&(La.y*=-1,La.z*=-1),h.material.uniforms.envMap.value=q,h.material.uniforms.flipEnvMap.value=q.isCubeTexture&&q.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xy.makeRotationFromEuler(La)),h.material.toneMapped=En.getTransfer(q.colorSpace)!==Un,(m!==q||p!==q.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,m=q,p=q.version,f=i.toneMapping),h.layers.enableAll(),L.unshift(h,h.geometry,h.material,0,0,null)):q&&q.isTexture&&(u===void 0&&(u=new In(new as(2,2),new an({name:"BackgroundMaterial",uniforms:Ia(js.background.uniforms),vertexShader:js.background.vertexShader,fragmentShader:js.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=q,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.toneMapped=En.getTransfer(q.colorSpace)!==Un,q.matrixAutoUpdate===!0&&q.updateMatrix(),u.material.uniforms.uvTransform.value.copy(q.matrix),(m!==q||p!==q.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,m=q,p=q.version,f=i.toneMapping),u.layers.enableAll(),L.unshift(u,u.geometry,u.material,0,0,null))}function g(L,R){L.getRGB(Fh,$d(i)),n.buffers.color.setClear(Fh.r,Fh.g,Fh.b,R,a)}function O(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(L,R=1){o.set(L),l=R,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(L){l=L,g(o,l)},render:E,addToRenderList:x,dispose:O}}function yy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(T,I,Me,he,de){let Te=!1,J=m(he,Me,I);r!==J&&(r=J,u(r.object)),Te=f(T,he,Me,de),Te&&y(T,he,Me,de),de!==null&&e.update(de,i.ELEMENT_ARRAY_BUFFER),(Te||a)&&(a=!1,R(T,I,Me,he),de!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(de).buffer))}function l(){return i.createVertexArray()}function u(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function m(T,I,Me){let he=Me.wireframe===!0,de=n[T.id];de===void 0&&(de={},n[T.id]=de);let Te=de[I.id];Te===void 0&&(Te={},de[I.id]=Te);let J=Te[he];return J===void 0&&(J=p(l()),Te[he]=J),J}function p(T){let I=[],Me=[],he=[];for(let de=0;de<t;de++)I[de]=0,Me[de]=0,he[de]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:Me,attributeDivisors:he,object:T,attributes:{},index:null}}function f(T,I,Me,he){let de=r.attributes,Te=I.attributes,J=0,ze=Me.getAttributes();for(let le in ze)if(ze[le].location>=0){let Ye=de[le],xt=Te[le];if(xt===void 0&&(le==="instanceMatrix"&&T.instanceMatrix&&(xt=T.instanceMatrix),le==="instanceColor"&&T.instanceColor&&(xt=T.instanceColor)),Ye===void 0||Ye.attribute!==xt||xt&&Ye.data!==xt.data)return!0;J++}return r.attributesNum!==J||r.index!==he}function y(T,I,Me,he){let de={},Te=I.attributes,J=0,ze=Me.getAttributes();for(let le in ze)if(ze[le].location>=0){let Ye=Te[le];Ye===void 0&&(le==="instanceMatrix"&&T.instanceMatrix&&(Ye=T.instanceMatrix),le==="instanceColor"&&T.instanceColor&&(Ye=T.instanceColor));let xt={};xt.attribute=Ye,Ye&&Ye.data&&(xt.data=Ye.data),de[le]=xt,J++}r.attributes=de,r.attributesNum=J,r.index=he}function E(){let T=r.newAttributes;for(let I=0,Me=T.length;I<Me;I++)T[I]=0}function x(T){g(T,0)}function g(T,I){let Me=r.newAttributes,he=r.enabledAttributes,de=r.attributeDivisors;Me[T]=1,he[T]===0&&(i.enableVertexAttribArray(T),he[T]=1),de[T]!==I&&(i.vertexAttribDivisor(T,I),de[T]=I)}function O(){let T=r.newAttributes,I=r.enabledAttributes;for(let Me=0,he=I.length;Me<he;Me++)I[Me]!==T[Me]&&(i.disableVertexAttribArray(Me),I[Me]=0)}function L(T,I,Me,he,de,Te,J){J===!0?i.vertexAttribIPointer(T,I,Me,de,Te):i.vertexAttribPointer(T,I,Me,he,de,Te)}function R(T,I,Me,he){E();let de=he.attributes,Te=Me.getAttributes(),J=I.defaultAttributeValues;for(let ze in Te){let le=Te[ze];if(le.location>=0){let Ze=de[ze];if(Ze===void 0&&(ze==="instanceMatrix"&&T.instanceMatrix&&(Ze=T.instanceMatrix),ze==="instanceColor"&&T.instanceColor&&(Ze=T.instanceColor)),Ze!==void 0){let Ye=Ze.normalized,xt=Ze.itemSize,tn=e.get(Ze);if(tn===void 0)continue;let Rn=tn.buffer,be=tn.type,Ge=tn.bytesPerElement,wt=be===i.INT||be===i.UNSIGNED_INT||Ze.gpuType===nh;if(Ze.isInterleavedBufferAttribute){let Fe=Ze.data,vt=Fe.stride,Et=Ze.offset;if(Fe.isInstancedInterleavedBuffer){for(let Vt=0;Vt<le.locationSize;Vt++)g(le.location+Vt,Fe.meshPerAttribute);T.isInstancedMesh!==!0&&he._maxInstanceCount===void 0&&(he._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let Vt=0;Vt<le.locationSize;Vt++)x(le.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Rn);for(let Vt=0;Vt<le.locationSize;Vt++)L(le.location+Vt,xt/le.locationSize,be,Ye,vt*Ge,(Et+xt/le.locationSize*Vt)*Ge,wt)}else{if(Ze.isInstancedBufferAttribute){for(let Fe=0;Fe<le.locationSize;Fe++)g(le.location+Fe,Ze.meshPerAttribute);T.isInstancedMesh!==!0&&he._maxInstanceCount===void 0&&(he._maxInstanceCount=Ze.meshPerAttribute*Ze.count)}else for(let Fe=0;Fe<le.locationSize;Fe++)x(le.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,Rn);for(let Fe=0;Fe<le.locationSize;Fe++)L(le.location+Fe,xt/le.locationSize,be,Ye,xt*Ge,xt/le.locationSize*Fe*Ge,wt)}}else if(J!==void 0){let Ye=J[ze];if(Ye!==void 0)switch(Ye.length){case 2:i.vertexAttrib2fv(le.location,Ye);break;case 3:i.vertexAttrib3fv(le.location,Ye);break;case 4:i.vertexAttrib4fv(le.location,Ye);break;default:i.vertexAttrib1fv(le.location,Ye)}}}}O()}function q(){j();for(let T in n){let I=n[T];for(let Me in I){let he=I[Me];for(let de in he)h(he[de].object),delete he[de];delete I[Me]}delete n[T]}}function H(T){if(n[T.id]===void 0)return;let I=n[T.id];for(let Me in I){let he=I[Me];for(let de in he)h(he[de].object),delete he[de];delete I[Me]}delete n[T.id]}function G(T){for(let I in n){let Me=n[I];if(Me[T.id]===void 0)continue;let he=Me[T.id];for(let de in he)h(he[de].object),delete he[de];delete Me[T.id]}}function j(){D(),a=!0,r!==s&&(r=s,u(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:j,resetDefaultState:D,dispose:q,releaseStatesOfGeometry:H,releaseStatesOfProgram:G,initAttributes:E,enableAttribute:x,disableUnusedAttributes:O}}function My(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,m){m!==0&&(i.drawArraysInstanced(n,u,h,m),t.update(h,n,m))}function o(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,m);let f=0;for(let y=0;y<m;y++)f+=h[y];t.update(f,n,1)}function l(u,h,m,p){if(m===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let y=0;y<u.length;y++)a(u[y],h[y],p[y]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,p,0,m);let y=0;for(let E=0;E<m;E++)y+=h[E]*p[E];t.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function by(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let G=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(G){return!(G!==os&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(G){let j=G===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(G!==Qs&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&G!==As&&!j)}function l(G){if(G==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";G="mediump"}return G==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let m=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),O=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),q=y>0,H=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:m,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:y,maxTextureSize:E,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:O,maxVaryings:L,maxFragmentUniforms:R,vertexTextures:q,maxSamples:H}}function Sy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ws,o=new ln,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let f=m.length!==0||p||n!==0||s;return s=p,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){t=h(m,p,0)},this.setState=function(m,p,f){let y=m.clippingPlanes,E=m.clipIntersection,x=m.clipShadows,g=i.get(m);if(!s||y===null||y.length===0||r&&!x)r?h(null):u();else{let O=r?0:n,L=O*4,R=g.clippingState||null;l.value=R,R=h(y,p,L,f);for(let q=0;q!==L;++q)R[q]=t[q];g.clippingState=R,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=O}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,p,f,y){let E=m!==null?m.length:0,x=null;if(E!==0){if(x=l.value,y!==!0||x===null){let g=f+E*4,O=p.matrixWorldInverse;o.getNormalMatrix(O),(x===null||x.length<g)&&(x=new Float32Array(g));for(let L=0,R=f;L!==E;++L,R+=4)a.copy(m[L]).applyMatrix4(O,o),a.normal.toArray(x,R),x[R+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,x}}function wy(i){let e=new WeakMap;function t(a,o){return o===ju?a.mapping=Aa:o===eh&&(a.mapping=Ra),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ju||o===eh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new mu(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Lo=4,K0=[.125,.215,.35,.446,.526,.582],Fa=20,tp=new Ao,$0=new nn,np=null,ip=0,sp=0,rp=!1,Ua=(1+Math.sqrt(5))/2,Io=1/Ua,J0=[new X(-Ua,Io,0),new X(Ua,Io,0),new X(-Io,0,Ua),new X(Io,0,Ua),new X(0,Ua,-Io),new X(0,Ua,Io),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Oh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){np=this._renderer.getRenderTarget(),ip=this._renderer.getActiveCubeFace(),sp=this._renderer.getActiveMipmapLevel(),rp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=j0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(np,ip,sp),this._renderer.xr.enabled=rp,e.scissorTest=!1,Nh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Aa||e.mapping===Ra?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),np=this._renderer.getRenderTarget(),ip=this._renderer.getActiveCubeFace(),sp=this._renderer.getActiveMipmapLevel(),rp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xs,minFilter:xs,generateMipmaps:!1,type:Zi,format:os,colorSpace:Ma,depthBuffer:!1},s=Q0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Q0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ey(r)),this._blurMaterial=Ty(r,e,t)}return s}_compileMaterial(e){let t=new In(this._lodPlanes[0],e);this._renderer.compile(t,tp)}_sceneToCubeUV(e,t,n,s){let o=new qi(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,p=h.toneMapping;h.getClearColor($0),h.toneMapping=_r,h.autoClear=!1;let f=new Sa({name:"PMREM.Background",side:Bi,depthWrite:!1,depthTest:!1}),y=new In(new bo,f),E=!1,x=e.background;x?x.isColor&&(f.color.copy(x),e.background=null,E=!0):(f.color.copy($0),E=!0);for(let g=0;g<6;g++){let O=g%3;O===0?(o.up.set(0,l[g],0),o.lookAt(u[g],0,0)):O===1?(o.up.set(0,0,l[g]),o.lookAt(0,u[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,u[g]));let L=this._cubeSize;Nh(s,O*L,g>2?L:0,L,L),h.setRenderTarget(s),E&&h.render(y,o),h.render(e,o)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=p,h.autoClear=m,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Aa||e.mapping===Ra;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=j0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new In(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Nh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,tp)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=J0[(s-r-1)%J0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,m=new In(this._lodPlanes[s],u),p=u.uniforms,f=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Fa-1),E=r/y,x=isFinite(r)?1+Math.floor(h*E):Fa;x>Fa&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Fa}`);let g=[],O=0;for(let G=0;G<Fa;++G){let j=G/E,D=Math.exp(-j*j/2);g.push(D),G===0?O+=D:G<x&&(O+=2*D)}for(let G=0;G<g.length;G++)g[G]=g[G]/O;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:L}=this;p.dTheta.value=y,p.mipInt.value=L-n;let R=this._sizeLods[s],q=3*R*(s>L-Lo?s-L+Lo:0),H=4*(this._cubeSize-R);Nh(t,q,H,3*R,2*R),l.setRenderTarget(t),l.render(m,tp)}};function Ey(i){let e=[],t=[],n=[],s=i,r=i-Lo+1+K0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Lo?l=K0[a-i+Lo-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),h=-u,m=1+u,p=[h,h,m,h,m,m,h,h,m,m,h,m],f=6,y=6,E=3,x=2,g=1,O=new Float32Array(E*y*f),L=new Float32Array(x*y*f),R=new Float32Array(g*y*f);for(let H=0;H<f;H++){let G=H%3*2/3-1,j=H>2?0:-1,D=[G,j,0,G+2/3,j,0,G+2/3,j+1,0,G,j,0,G+2/3,j+1,0,G,j+1,0];O.set(D,E*y*H),L.set(p,x*y*H);let T=[H,H,H,H,H,H];R.set(T,g*y*H)}let q=new Gn;q.setAttribute("position",new Ht(O,E)),q.setAttribute("uv",new Ht(L,x)),q.setAttribute("faceIndex",new Ht(R,g)),e.push(q),s>Lo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Q0(i,e,t){let n=new _i(i,e,t);return n.texture.mapping=ql,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ty(i,e,t){let n=new Float32Array(Fa),s=new X(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Fa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mp(),fragmentShader:`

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
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function j0(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mp(),fragmentShader:`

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
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function eg(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function mp(){return`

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
	`}function Ay(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===ju||l===eh,h=l===Aa||l===Ra;if(u||h){let m=e.get(o),p=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Oh(i)),m=u?t.fromEquirectangular(o,m):t.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),m.texture;if(m!==void 0)return m.texture;{let f=o.image;return u&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Oh(i)),m=u?t.fromEquirectangular(o):t.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),o.addEventListener("dispose",r),m.texture):null}}}return o}function s(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Ry(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Pa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cy(i,e,t,n){let s={},r=new WeakMap;function a(m){let p=m.target;p.index!==null&&e.remove(p.index);for(let y in p.attributes)e.remove(p.attributes[y]);p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(m,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(m){let p=m.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function u(m){let p=[],f=m.index,y=m.attributes.position,E=0;if(f!==null){let O=f.array;E=f.version;for(let L=0,R=O.length;L<R;L+=3){let q=O[L+0],H=O[L+1],G=O[L+2];p.push(q,H,H,G,G,q)}}else if(y!==void 0){let O=y.array;E=y.version;for(let L=0,R=O.length/3-1;L<R;L+=3){let q=L+0,H=L+1,G=L+2;p.push(q,H,H,G,G,q)}}else return;let x=new(Kd(p)?wl:Sl)(p,1);x.version=E;let g=r.get(m);g&&e.remove(g),r.set(m,x)}function h(m){let p=r.get(m);if(p){let f=m.index;f!==null&&p.version<f.version&&u(m)}else u(m);return r.get(m)}return{get:o,update:l,getWireframeAttribute:h}}function Py(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function u(p,f,y){y!==0&&(i.drawElementsInstanced(n,f,r,p*a,y),t.update(f,n,y))}function h(p,f,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,y);let x=0;for(let g=0;g<y;g++)x+=f[g];t.update(x,n,1)}function m(p,f,y,E){if(y===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<p.length;g++)u(p[g]/a,f[g],E[g]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,E,0,y);let g=0;for(let O=0;O<y;O++)g+=f[O]*E[O];t.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function Iy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ly(i,e,t){let n=new WeakMap,s=new Bn;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==m){let D=function(){G.dispose(),n.delete(o),o.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],O=o.morphAttributes.color||[],L=0;f===!0&&(L=1),y===!0&&(L=2),E===!0&&(L=3);let R=o.attributes.position.count*L,q=1;R>e.maxTextureSize&&(q=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let H=new Float32Array(R*q*4*m),G=new bl(H,R,q,m);G.type=As,G.needsUpdate=!0;let j=L*4;for(let T=0;T<m;T++){let I=x[T],Me=g[T],he=O[T],de=R*q*4*T;for(let Te=0;Te<I.count;Te++){let J=Te*j;f===!0&&(s.fromBufferAttribute(I,Te),H[de+J+0]=s.x,H[de+J+1]=s.y,H[de+J+2]=s.z,H[de+J+3]=0),y===!0&&(s.fromBufferAttribute(Me,Te),H[de+J+4]=s.x,H[de+J+5]=s.y,H[de+J+6]=s.z,H[de+J+7]=0),E===!0&&(s.fromBufferAttribute(he,Te),H[de+J+8]=s.x,H[de+J+9]=s.y,H[de+J+10]=s.z,H[de+J+11]=he.itemSize===4?s.w:1)}}p={count:m,texture:G,size:new He(R,q)},n.set(o,p),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let E=0;E<u.length;E++)f+=u[E];let y=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Dy(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,m=e.get(l,h);if(s.get(m)!==u&&(e.update(m),s.set(m,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return m}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var _g=new Ni,tg=new Pl(1,1),yg=new bl,Mg=new du,bg=new Tl,ng=[],ig=[],sg=new Float32Array(16),rg=new Float32Array(9),ag=new Float32Array(4);function Uo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ng[s];if(r===void 0&&(r=new Float32Array(s),ng[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ai(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ri(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kh(i,e){let t=ig[e];t===void 0&&(t=new Int32Array(e),ig[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Uy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ai(t,e))return;i.uniform2fv(this.addr,e),Ri(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ai(t,e))return;i.uniform3fv(this.addr,e),Ri(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ai(t,e))return;i.uniform4fv(this.addr,e),Ri(t,e)}}function Oy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ai(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ri(t,e)}else{if(Ai(t,n))return;ag.set(n),i.uniformMatrix2fv(this.addr,!1,ag),Ri(t,n)}}function zy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ai(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ri(t,e)}else{if(Ai(t,n))return;rg.set(n),i.uniformMatrix3fv(this.addr,!1,rg),Ri(t,n)}}function ky(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ai(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ri(t,e)}else{if(Ai(t,n))return;sg.set(n),i.uniformMatrix4fv(this.addr,!1,sg),Ri(t,n)}}function Hy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ai(t,e))return;i.uniform2iv(this.addr,e),Ri(t,e)}}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ai(t,e))return;i.uniform3iv(this.addr,e),Ri(t,e)}}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ai(t,e))return;i.uniform4iv(this.addr,e),Ri(t,e)}}function qy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ai(t,e))return;i.uniform2uiv(this.addr,e),Ri(t,e)}}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ai(t,e))return;i.uniform3uiv(this.addr,e),Ri(t,e)}}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ai(t,e))return;i.uniform4uiv(this.addr,e),Ri(t,e)}}function Ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(tg.compareFunction=Zd,r=tg):r=_g,t.setTexture2D(e||r,s)}function $y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mg,s)}function Jy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bg,s)}function Qy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yg,s)}function jy(i){switch(i){case 5126:return Uy;case 35664:return Fy;case 35665:return Ny;case 35666:return By;case 35674:return Oy;case 35675:return zy;case 35676:return ky;case 5124:case 35670:return Hy;case 35667:case 35671:return Vy;case 35668:case 35672:return Gy;case 35669:case 35673:return Wy;case 5125:return qy;case 36294:return Xy;case 36295:return Zy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return Qy}}function eM(i,e){i.uniform1fv(this.addr,e)}function tM(i,e){let t=Uo(e,this.size,2);i.uniform2fv(this.addr,t)}function nM(i,e){let t=Uo(e,this.size,3);i.uniform3fv(this.addr,t)}function iM(i,e){let t=Uo(e,this.size,4);i.uniform4fv(this.addr,t)}function sM(i,e){let t=Uo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rM(i,e){let t=Uo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function aM(i,e){let t=Uo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function oM(i,e){i.uniform1iv(this.addr,e)}function lM(i,e){i.uniform2iv(this.addr,e)}function cM(i,e){i.uniform3iv(this.addr,e)}function uM(i,e){i.uniform4iv(this.addr,e)}function hM(i,e){i.uniform1uiv(this.addr,e)}function fM(i,e){i.uniform2uiv(this.addr,e)}function dM(i,e){i.uniform3uiv(this.addr,e)}function pM(i,e){i.uniform4uiv(this.addr,e)}function mM(i,e,t){let n=this.cache,s=e.length,r=kh(t,s);Ai(n,r)||(i.uniform1iv(this.addr,r),Ri(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||_g,r[a])}function gM(i,e,t){let n=this.cache,s=e.length,r=kh(t,s);Ai(n,r)||(i.uniform1iv(this.addr,r),Ri(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mg,r[a])}function vM(i,e,t){let n=this.cache,s=e.length,r=kh(t,s);Ai(n,r)||(i.uniform1iv(this.addr,r),Ri(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||bg,r[a])}function xM(i,e,t){let n=this.cache,s=e.length,r=kh(t,s);Ai(n,r)||(i.uniform1iv(this.addr,r),Ri(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||yg,r[a])}function _M(i){switch(i){case 5126:return eM;case 35664:return tM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return aM;case 5124:case 35670:return oM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return uM;case 5125:return hM;case 36294:return fM;case 36295:return dM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return xM}}var op=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jy(t.type)}},lp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_M(t.type)}},cp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ap=/(\w+)(\])?(\[|\.)?/g;function og(i,e){i.seq.push(e),i.map[e.id]=e}function yM(i,e,t){let n=i.name,s=n.length;for(ap.lastIndex=0;;){let r=ap.exec(n),a=ap.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){og(t,u===void 0?new op(o,i,e):new lp(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new cp(o),og(t,m)),t=m}}}var Do=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);yM(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function lg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var MM=37297,bM=0;function SM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var cg=new ln;function wM(i){En._getMatrix(cg,En.workingColorSpace,i);let e=`mat3( ${cg.elements.map(t=>t.toFixed(4))} )`;switch(En.getTransfer(i)){case _l:return[e,"LinearTransferOETF"];case Un:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ug(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+SM(i.getShaderSource(e),a)}else return s}function EM(i,e){let t=wM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function TM(i,e){let t;switch(e){case Yu:t="Linear";break;case Ku:t="Reinhard";break;case $u:t="Cineon";break;case Ju:t="ACESFilmic";break;case Qu:t="AgX";break;case Ro:t="Neutral";break;case A0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bh=new X;function AM(){En.getLuminanceCoefficients(Bh);let i=Bh.x.toFixed(4),e=Bh.y.toFixed(4),t=Bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ql).join(`
`)}function CM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function PM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ql(i){return i!==""}function hg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IM=/^[ \t]*#include +<([\w\d./]+)>/gm;function up(i){return i.replace(IM,DM)}var LM=new Map;function DM(i,e){let t=fn[e];if(t===void 0){let n=LM.get(e);if(n!==void 0)t=fn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return up(t)}var UM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dg(i){return i.replace(UM,FM)}function FM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function NM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ld?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===l0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Js&&(e="SHADOWMAP_TYPE_VSM"),e}function BM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Aa:case Ra:e="ENVMAP_TYPE_CUBE";break;case ql:e="ENVMAP_TYPE_CUBE_UV";break}return e}function OM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ra&&(e="ENVMAP_MODE_REFRACTION"),e}function zM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fd:e="ENVMAP_BLENDING_MULTIPLY";break;case E0:e="ENVMAP_BLENDING_MIX";break;case T0:e="ENVMAP_BLENDING_ADD";break}return e}function kM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function HM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=NM(t),u=BM(t),h=OM(t),m=zM(t),p=kM(t),f=RM(t),y=CM(r),E=s.createProgram(),x,g,O=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ql).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ql).join(`
`),g.length>0&&(g+=`
`)):(x=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ql).join(`
`),g=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_r?"#define TONE_MAPPING":"",t.toneMapping!==_r?fn.tonemapping_pars_fragment:"",t.toneMapping!==_r?TM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",fn.colorspace_pars_fragment,EM("linearToOutputTexel",t.outputColorSpace),AM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ql).join(`
`)),a=up(a),a=hg(a,t),a=fg(a,t),o=up(o),o=hg(o,t),o=fg(o,t),a=dg(a),o=dg(o),t.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let L=O+x+a,R=O+g+o,q=lg(s,s.VERTEX_SHADER,L),H=lg(s,s.FRAGMENT_SHADER,R);s.attachShader(E,q),s.attachShader(E,H),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function G(I){if(i.debug.checkShaderErrors){let Me=s.getProgramInfoLog(E).trim(),he=s.getShaderInfoLog(q).trim(),de=s.getShaderInfoLog(H).trim(),Te=!0,J=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(Te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,E,q,H);else{let ze=ug(s,q,"vertex"),le=ug(s,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Me+`
`+ze+`
`+le)}else Me!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Me):(he===""||de==="")&&(J=!1);J&&(I.diagnostics={runnable:Te,programLog:Me,vertexShader:{log:he,prefix:x},fragmentShader:{log:de,prefix:g}})}s.deleteShader(q),s.deleteShader(H),j=new Do(s,E),D=PM(s,E)}let j;this.getUniforms=function(){return j===void 0&&G(this),j};let D;this.getAttributes=function(){return D===void 0&&G(this),D};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(E,MM)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bM++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=q,this.fragmentShader=H,this}var VM=0,hp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fp(e),t.set(e,n)),n}},fp=class{constructor(e){this.id=VM++,this.code=e,this.usedTimes=0}};function GM(i,e,t,n,s,r,a){let o=new Mo,l=new hp,u=new Set,h=[],m=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(D){return u.add(D),D===0?"uv":`uv${D}`}function x(D,T,I,Me,he){let de=Me.fog,Te=he.geometry,J=D.isMeshStandardMaterial?Me.environment:null,ze=(D.isMeshStandardMaterial?t:e).get(D.envMap||J),le=ze&&ze.mapping===ql?ze.image.height:null,Ze=y[D.type];D.precision!==null&&(f=s.getMaxPrecision(D.precision),f!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",f,"instead."));let Ye=Te.morphAttributes.position||Te.morphAttributes.normal||Te.morphAttributes.color,xt=Ye!==void 0?Ye.length:0,tn=0;Te.morphAttributes.position!==void 0&&(tn=1),Te.morphAttributes.normal!==void 0&&(tn=2),Te.morphAttributes.color!==void 0&&(tn=3);let Rn,be,Ge,wt;if(Ze){let Cn=js[Ze];Rn=Cn.vertexShader,be=Cn.fragmentShader}else Rn=D.vertexShader,be=D.fragmentShader,l.update(D),Ge=l.getVertexShaderID(D),wt=l.getFragmentShaderID(D);let Fe=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Et=he.isInstancedMesh===!0,Vt=he.isBatchedMesh===!0,Xt=!!D.map,Ce=!!D.matcap,Ne=!!ze,U=!!D.aoMap,Tt=!!D.lightMap,Ue=!!D.bumpMap,$e=!!D.normalMap,Ve=!!D.displacementMap,Gt=!!D.emissiveMap,ct=!!D.metalnessMap,P=!!D.roughnessMap,b=D.anisotropy>0,te=D.clearcoat>0,_e=D.dispersion>0,Le=D.iridescence>0,ye=D.sheen>0,bt=D.transmission>0,qe=b&&!!D.anisotropyMap,mt=te&&!!D.clearcoatMap,un=te&&!!D.clearcoatNormalMap,De=te&&!!D.clearcoatRoughnessMap,et=Le&&!!D.iridescenceMap,Je=Le&&!!D.iridescenceThicknessMap,zt=ye&&!!D.sheenColorMap,dt=ye&&!!D.sheenRoughnessMap,xn=!!D.specularMap,sn=!!D.specularColorMap,On=!!D.specularIntensityMap,V=bt&&!!D.transmissionMap,tt=bt&&!!D.thicknessMap,pe=!!D.gradientMap,Ee=!!D.alphaMap,nt=D.alphaTest>0,it=!!D.alphaHash,Qt=!!D.extensions,Hn=_r;D.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Hn=i.toneMapping);let vi={shaderID:Ze,shaderType:D.type,shaderName:D.name,vertexShader:Rn,fragmentShader:be,defines:D.defines,customVertexShaderID:Ge,customFragmentShaderID:wt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:f,batching:Vt,batchingColor:Vt&&he._colorsTexture!==null,instancing:Et,instancingColor:Et&&he.instanceColor!==null,instancingMorph:Et&&he.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:Ma,alphaToCoverage:!!D.alphaToCoverage,map:Xt,matcap:Ce,envMap:Ne,envMapMode:Ne&&ze.mapping,envMapCubeUVHeight:le,aoMap:U,lightMap:Tt,bumpMap:Ue,normalMap:$e,displacementMap:p&&Ve,emissiveMap:Gt,normalMapObjectSpace:$e&&D.normalMapType===L0,normalMapTangentSpace:$e&&D.normalMapType===I0,metalnessMap:ct,roughnessMap:P,anisotropy:b,anisotropyMap:qe,clearcoat:te,clearcoatMap:mt,clearcoatNormalMap:un,clearcoatRoughnessMap:De,dispersion:_e,iridescence:Le,iridescenceMap:et,iridescenceThicknessMap:Je,sheen:ye,sheenColorMap:zt,sheenRoughnessMap:dt,specularMap:xn,specularColorMap:sn,specularIntensityMap:On,transmission:bt,transmissionMap:V,thicknessMap:tt,gradientMap:pe,opaque:D.transparent===!1&&D.blending===xa&&D.alphaToCoverage===!1,alphaMap:Ee,alphaTest:nt,alphaHash:it,combine:D.combine,mapUv:Xt&&E(D.map.channel),aoMapUv:U&&E(D.aoMap.channel),lightMapUv:Tt&&E(D.lightMap.channel),bumpMapUv:Ue&&E(D.bumpMap.channel),normalMapUv:$e&&E(D.normalMap.channel),displacementMapUv:Ve&&E(D.displacementMap.channel),emissiveMapUv:Gt&&E(D.emissiveMap.channel),metalnessMapUv:ct&&E(D.metalnessMap.channel),roughnessMapUv:P&&E(D.roughnessMap.channel),anisotropyMapUv:qe&&E(D.anisotropyMap.channel),clearcoatMapUv:mt&&E(D.clearcoatMap.channel),clearcoatNormalMapUv:un&&E(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&E(D.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&E(D.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&E(D.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&E(D.sheenColorMap.channel),sheenRoughnessMapUv:dt&&E(D.sheenRoughnessMap.channel),specularMapUv:xn&&E(D.specularMap.channel),specularColorMapUv:sn&&E(D.specularColorMap.channel),specularIntensityMapUv:On&&E(D.specularIntensityMap.channel),transmissionMapUv:V&&E(D.transmissionMap.channel),thicknessMapUv:tt&&E(D.thicknessMap.channel),alphaMapUv:Ee&&E(D.alphaMap.channel),vertexTangents:!!Te.attributes.tangent&&($e||b),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!Te.attributes.color&&Te.attributes.color.itemSize===4,pointsUvs:he.isPoints===!0&&!!Te.attributes.uv&&(Xt||Ee),fog:!!de,useFog:D.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:vt,skinning:he.isSkinnedMesh===!0,morphTargets:Te.morphAttributes.position!==void 0,morphNormals:Te.morphAttributes.normal!==void 0,morphColors:Te.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:tn,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:D.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Hn,decodeVideoTexture:Xt&&D.map.isVideoTexture===!0&&En.getTransfer(D.map.colorSpace)===Un,decodeVideoTextureEmissive:Gt&&D.emissiveMap.isVideoTexture===!0&&En.getTransfer(D.emissiveMap.colorSpace)===Un,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Ti,flipSided:D.side===Bi,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Qt&&D.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&D.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return vi.vertexUv1s=u.has(1),vi.vertexUv2s=u.has(2),vi.vertexUv3s=u.has(3),u.clear(),vi}function g(D){let T=[];if(D.shaderID?T.push(D.shaderID):(T.push(D.customVertexShaderID),T.push(D.customFragmentShaderID)),D.defines!==void 0)for(let I in D.defines)T.push(I),T.push(D.defines[I]);return D.isRawShaderMaterial===!1&&(O(T,D),L(T,D),T.push(i.outputColorSpace)),T.push(D.customProgramCacheKey),T.join()}function O(D,T){D.push(T.precision),D.push(T.outputColorSpace),D.push(T.envMapMode),D.push(T.envMapCubeUVHeight),D.push(T.mapUv),D.push(T.alphaMapUv),D.push(T.lightMapUv),D.push(T.aoMapUv),D.push(T.bumpMapUv),D.push(T.normalMapUv),D.push(T.displacementMapUv),D.push(T.emissiveMapUv),D.push(T.metalnessMapUv),D.push(T.roughnessMapUv),D.push(T.anisotropyMapUv),D.push(T.clearcoatMapUv),D.push(T.clearcoatNormalMapUv),D.push(T.clearcoatRoughnessMapUv),D.push(T.iridescenceMapUv),D.push(T.iridescenceThicknessMapUv),D.push(T.sheenColorMapUv),D.push(T.sheenRoughnessMapUv),D.push(T.specularMapUv),D.push(T.specularColorMapUv),D.push(T.specularIntensityMapUv),D.push(T.transmissionMapUv),D.push(T.thicknessMapUv),D.push(T.combine),D.push(T.fogExp2),D.push(T.sizeAttenuation),D.push(T.morphTargetsCount),D.push(T.morphAttributeCount),D.push(T.numDirLights),D.push(T.numPointLights),D.push(T.numSpotLights),D.push(T.numSpotLightMaps),D.push(T.numHemiLights),D.push(T.numRectAreaLights),D.push(T.numDirLightShadows),D.push(T.numPointLightShadows),D.push(T.numSpotLightShadows),D.push(T.numSpotLightShadowsWithMaps),D.push(T.numLightProbes),D.push(T.shadowMapType),D.push(T.toneMapping),D.push(T.numClippingPlanes),D.push(T.numClipIntersection),D.push(T.depthPacking)}function L(D,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),D.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),D.push(o.mask)}function R(D){let T=y[D.type],I;if(T){let Me=js[T];I=Mr.clone(Me.uniforms)}else I=D.uniforms;return I}function q(D,T){let I;for(let Me=0,he=h.length;Me<he;Me++){let de=h[Me];if(de.cacheKey===T){I=de,++I.usedTimes;break}}return I===void 0&&(I=new HM(i,T,D,r),h.push(I)),I}function H(D){if(--D.usedTimes===0){let T=h.indexOf(D);h[T]=h[h.length-1],h.pop(),D.destroy()}}function G(D){l.remove(D)}function j(){l.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:R,acquireProgram:q,releaseProgram:H,releaseShaderCache:G,programs:h,dispose:j}}function WM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function qM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m,p,f,y,E,x){let g=i[e];return g===void 0?(g={id:m.id,object:m,geometry:p,material:f,groupOrder:y,renderOrder:m.renderOrder,z:E,group:x},i[e]=g):(g.id=m.id,g.object=m,g.geometry=p,g.material=f,g.groupOrder=y,g.renderOrder=m.renderOrder,g.z=E,g.group=x),e++,g}function o(m,p,f,y,E,x){let g=a(m,p,f,y,E,x);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function l(m,p,f,y,E,x){let g=a(m,p,f,y,E,x);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function u(m,p){t.length>1&&t.sort(m||qM),n.length>1&&n.sort(p||mg),s.length>1&&s.sort(p||mg)}function h(){for(let m=e,p=i.length;m<p;m++){let f=i[m];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function XM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new gg,i.set(n,[a])):s>=r.length?(a=new gg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ZM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new nn};break;case"SpotLight":t={position:new X,direction:new X,color:new nn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new nn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new nn,groundColor:new nn};break;case"RectAreaLight":t={color:new nn,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function YM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var KM=0;function $M(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function JM(i){let e=new ZM,t=YM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new X);let s=new X,r=new ii,a=new ii;function o(u){let h=0,m=0,p=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,y=0,E=0,x=0,g=0,O=0,L=0,R=0,q=0,H=0,G=0;u.sort($M);for(let D=0,T=u.length;D<T;D++){let I=u[D],Me=I.color,he=I.intensity,de=I.distance,Te=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=Me.r*he,m+=Me.g*he,p+=Me.b*he;else if(I.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(I.sh.coefficients[J],he);G++}else if(I.isDirectionalLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ze=I.shadow,le=t.get(I);le.shadowIntensity=ze.intensity,le.shadowBias=ze.bias,le.shadowNormalBias=ze.normalBias,le.shadowRadius=ze.radius,le.shadowMapSize=ze.mapSize,n.directionalShadow[f]=le,n.directionalShadowMap[f]=Te,n.directionalShadowMatrix[f]=I.shadow.matrix,O++}n.directional[f]=J,f++}else if(I.isSpotLight){let J=e.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(Me).multiplyScalar(he),J.distance=de,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[E]=J;let ze=I.shadow;if(I.map&&(n.spotLightMap[q]=I.map,q++,ze.updateMatrices(I),I.castShadow&&H++),n.spotLightMatrix[E]=ze.matrix,I.castShadow){let le=t.get(I);le.shadowIntensity=ze.intensity,le.shadowBias=ze.bias,le.shadowNormalBias=ze.normalBias,le.shadowRadius=ze.radius,le.shadowMapSize=ze.mapSize,n.spotShadow[E]=le,n.spotShadowMap[E]=Te,R++}E++}else if(I.isRectAreaLight){let J=e.get(I);J.color.copy(Me).multiplyScalar(he),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[x]=J,x++}else if(I.isPointLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let ze=I.shadow,le=t.get(I);le.shadowIntensity=ze.intensity,le.shadowBias=ze.bias,le.shadowNormalBias=ze.normalBias,le.shadowRadius=ze.radius,le.shadowMapSize=ze.mapSize,le.shadowCameraNear=ze.camera.near,le.shadowCameraFar=ze.camera.far,n.pointShadow[y]=le,n.pointShadowMap[y]=Te,n.pointShadowMatrix[y]=I.shadow.matrix,L++}n.point[y]=J,y++}else if(I.isHemisphereLight){let J=e.get(I);J.skyColor.copy(I.color).multiplyScalar(he),J.groundColor.copy(I.groundColor).multiplyScalar(he),n.hemi[g]=J,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=p;let j=n.hash;(j.directionalLength!==f||j.pointLength!==y||j.spotLength!==E||j.rectAreaLength!==x||j.hemiLength!==g||j.numDirectionalShadows!==O||j.numPointShadows!==L||j.numSpotShadows!==R||j.numSpotMaps!==q||j.numLightProbes!==G)&&(n.directional.length=f,n.spot.length=E,n.rectArea.length=x,n.point.length=y,n.hemi.length=g,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.pointShadow.length=L,n.pointShadowMap.length=L,n.spotShadow.length=R,n.spotShadowMap.length=R,n.directionalShadowMatrix.length=O,n.pointShadowMatrix.length=L,n.spotLightMatrix.length=R+q-H,n.spotLightMap.length=q,n.numSpotLightShadowsWithMaps=H,n.numLightProbes=G,j.directionalLength=f,j.pointLength=y,j.spotLength=E,j.rectAreaLength=x,j.hemiLength=g,j.numDirectionalShadows=O,j.numPointShadows=L,j.numSpotShadows=R,j.numSpotMaps=q,j.numLightProbes=G,n.version=KM++)}function l(u,h){let m=0,p=0,f=0,y=0,E=0,x=h.matrixWorldInverse;for(let g=0,O=u.length;g<O;g++){let L=u[g];if(L.isDirectionalLight){let R=n.directional[m];R.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),m++}else if(L.isSpotLight){let R=n.spot[f];R.position.setFromMatrixPosition(L.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),f++}else if(L.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(L.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(L.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(L.width*.5,0,0),R.halfHeight.set(0,L.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(L.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(L.matrixWorld),R.position.applyMatrix4(x),p++}else if(L.isHemisphereLight){let R=n.hemi[E];R.direction.setFromMatrixPosition(L.matrixWorld),R.direction.transformDirection(x),E++}}}return{setup:o,setupView:l,state:n}}function vg(i){let e=new JM(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function QM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new vg(i),e.set(s,[o])):r>=a.length?(o=new vg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eb=`uniform sampler2D shadow_pass;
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
}`;function tb(i,e,t){let n=new Rl,s=new He,r=new He,a=new Bn,o=new Au({depthPacking:P0}),l=new Ru,u={},h=t.maxTextureSize,m={[Ns]:Bi,[Bi]:Ns,[Ti]:Ti},p=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:jM,fragmentShader:eb}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let y=new Gn;y.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new In(y,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ld;let g=this.type;this.render=function(H,G,j){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||H.length===0)return;let D=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),Me=i.state;Me.setBlending(Bs),Me.buffers.color.setClear(1,1,1,1),Me.buffers.depth.setTest(!0),Me.setScissorTest(!1);let he=g!==Js&&this.type===Js,de=g===Js&&this.type!==Js;for(let Te=0,J=H.length;Te<J;Te++){let ze=H[Te],le=ze.shadow;if(le===void 0){console.warn("THREE.WebGLShadowMap:",ze,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;s.copy(le.mapSize);let Ze=le.getFrameExtents();if(s.multiply(Ze),r.copy(le.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ze.x),s.x=r.x*Ze.x,le.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ze.y),s.y=r.y*Ze.y,le.mapSize.y=r.y)),le.map===null||he===!0||de===!0){let xt=this.type!==Js?{minFilter:Xi,magFilter:Xi}:{};le.map!==null&&le.map.dispose(),le.map=new _i(s.x,s.y,xt),le.map.texture.name=ze.name+".shadowMap",le.camera.updateProjectionMatrix()}i.setRenderTarget(le.map),i.clear();let Ye=le.getViewportCount();for(let xt=0;xt<Ye;xt++){let tn=le.getViewport(xt);a.set(r.x*tn.x,r.y*tn.y,r.x*tn.z,r.y*tn.w),Me.viewport(a),le.updateMatrices(ze,xt),n=le.getFrustum(),R(G,j,le.camera,ze,this.type)}le.isPointLightShadow!==!0&&this.type===Js&&O(le,j),le.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(D,T,I)};function O(H,G){let j=e.update(E);p.defines.VSM_SAMPLES!==H.blurSamples&&(p.defines.VSM_SAMPLES=H.blurSamples,f.defines.VSM_SAMPLES=H.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new _i(s.x,s.y)),p.uniforms.shadow_pass.value=H.map.texture,p.uniforms.resolution.value=H.mapSize,p.uniforms.radius.value=H.radius,i.setRenderTarget(H.mapPass),i.clear(),i.renderBufferDirect(G,null,j,p,E,null),f.uniforms.shadow_pass.value=H.mapPass.texture,f.uniforms.resolution.value=H.mapSize,f.uniforms.radius.value=H.radius,i.setRenderTarget(H.map),i.clear(),i.renderBufferDirect(G,null,j,f,E,null)}function L(H,G,j,D){let T=null,I=j.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(I!==void 0)T=I;else if(T=j.isPointLight===!0?l:o,i.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0){let Me=T.uuid,he=G.uuid,de=u[Me];de===void 0&&(de={},u[Me]=de);let Te=de[he];Te===void 0&&(Te=T.clone(),de[he]=Te,G.addEventListener("dispose",q)),T=Te}if(T.visible=G.visible,T.wireframe=G.wireframe,D===Js?T.side=G.shadowSide!==null?G.shadowSide:G.side:T.side=G.shadowSide!==null?G.shadowSide:m[G.side],T.alphaMap=G.alphaMap,T.alphaTest=G.alphaTest,T.map=G.map,T.clipShadows=G.clipShadows,T.clippingPlanes=G.clippingPlanes,T.clipIntersection=G.clipIntersection,T.displacementMap=G.displacementMap,T.displacementScale=G.displacementScale,T.displacementBias=G.displacementBias,T.wireframeLinewidth=G.wireframeLinewidth,T.linewidth=G.linewidth,j.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Me=i.properties.get(T);Me.light=j}return T}function R(H,G,j,D,T){if(H.visible===!1)return;if(H.layers.test(G.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&T===Js)&&(!H.frustumCulled||n.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,H.matrixWorld);let he=e.update(H),de=H.material;if(Array.isArray(de)){let Te=he.groups;for(let J=0,ze=Te.length;J<ze;J++){let le=Te[J],Ze=de[le.materialIndex];if(Ze&&Ze.visible){let Ye=L(H,Ze,D,T);H.onBeforeShadow(i,H,G,j,he,Ye,le),i.renderBufferDirect(j,null,he,Ye,H,le),H.onAfterShadow(i,H,G,j,he,Ye,le)}}}else if(de.visible){let Te=L(H,de,D,T);H.onBeforeShadow(i,H,G,j,he,Te,null),i.renderBufferDirect(j,null,he,Te,H,null),H.onAfterShadow(i,H,G,j,he,Te,null)}}let Me=H.children;for(let he=0,de=Me.length;he<de;he++)R(Me[he],G,j,D,T)}function q(H){H.target.removeEventListener("dispose",q);for(let j in u){let D=u[j],T=H.target.uuid;T in D&&(D[T].dispose(),delete D[T])}}}var nb={[Hu]:Vu,[Gu]:Xu,[Wu]:Zu,[_a]:qu,[Vu]:Hu,[Xu]:Gu,[Zu]:Wu,[qu]:_a};function ib(i,e){function t(){let V=!1,tt=new Bn,pe=null,Ee=new Bn(0,0,0,0);return{setMask:function(nt){pe!==nt&&!V&&(i.colorMask(nt,nt,nt,nt),pe=nt)},setLocked:function(nt){V=nt},setClear:function(nt,it,Qt,Hn,vi){vi===!0&&(nt*=Hn,it*=Hn,Qt*=Hn),tt.set(nt,it,Qt,Hn),Ee.equals(tt)===!1&&(i.clearColor(nt,it,Qt,Hn),Ee.copy(tt))},reset:function(){V=!1,pe=null,Ee.set(-1,0,0,0)}}}function n(){let V=!1,tt=!1,pe=null,Ee=null,nt=null;return{setReversed:function(it){if(tt!==it){let Qt=e.get("EXT_clip_control");tt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);let Hn=nt;nt=null,this.setClear(Hn)}tt=it},getReversed:function(){return tt},setTest:function(it){it?Fe(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(it){pe!==it&&!V&&(i.depthMask(it),pe=it)},setFunc:function(it){if(tt&&(it=nb[it]),Ee!==it){switch(it){case Hu:i.depthFunc(i.NEVER);break;case Vu:i.depthFunc(i.ALWAYS);break;case Gu:i.depthFunc(i.LESS);break;case _a:i.depthFunc(i.LEQUAL);break;case Wu:i.depthFunc(i.EQUAL);break;case qu:i.depthFunc(i.GEQUAL);break;case Xu:i.depthFunc(i.GREATER);break;case Zu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=it}},setLocked:function(it){V=it},setClear:function(it){nt!==it&&(tt&&(it=1-it),i.clearDepth(it),nt=it)},reset:function(){V=!1,pe=null,Ee=null,nt=null,tt=!1}}}function s(){let V=!1,tt=null,pe=null,Ee=null,nt=null,it=null,Qt=null,Hn=null,vi=null;return{setTest:function(Cn){V||(Cn?Fe(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(Cn){tt!==Cn&&!V&&(i.stencilMask(Cn),tt=Cn)},setFunc:function(Cn,Ki,ls){(pe!==Cn||Ee!==Ki||nt!==ls)&&(i.stencilFunc(Cn,Ki,ls),pe=Cn,Ee=Ki,nt=ls)},setOp:function(Cn,Ki,ls){(it!==Cn||Qt!==Ki||Hn!==ls)&&(i.stencilOp(Cn,Ki,ls),it=Cn,Qt=Ki,Hn=ls)},setLocked:function(Cn){V=Cn},setClear:function(Cn){vi!==Cn&&(i.clearStencil(Cn),vi=Cn)},reset:function(){V=!1,tt=null,pe=null,Ee=null,nt=null,it=null,Qt=null,Hn=null,vi=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,h={},m={},p=new WeakMap,f=[],y=null,E=!1,x=null,g=null,O=null,L=null,R=null,q=null,H=null,G=new nn(0,0,0),j=0,D=!1,T=null,I=null,Me=null,he=null,de=null,Te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ze=0,le=i.getParameter(i.VERSION);le.indexOf("WebGL")!==-1?(ze=parseFloat(/^WebGL (\d)/.exec(le)[1]),J=ze>=1):le.indexOf("OpenGL ES")!==-1&&(ze=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),J=ze>=2);let Ze=null,Ye={},xt=i.getParameter(i.SCISSOR_BOX),tn=i.getParameter(i.VIEWPORT),Rn=new Bn().fromArray(xt),be=new Bn().fromArray(tn);function Ge(V,tt,pe,Ee){let nt=new Uint8Array(4),it=i.createTexture();i.bindTexture(V,it),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<pe;Qt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(tt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return it}let wt={};wt[i.TEXTURE_2D]=Ge(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=Ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=Ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=Ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Fe(i.DEPTH_TEST),a.setFunc(_a),Ue(!1),$e(Id),Fe(i.CULL_FACE),U(Bs);function Fe(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function vt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Et(V,tt){return m[V]!==tt?(i.bindFramebuffer(V,tt),m[V]=tt,V===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=tt),V===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Vt(V,tt){let pe=f,Ee=!1;if(V){pe=p.get(tt),pe===void 0&&(pe=[],p.set(tt,pe));let nt=V.textures;if(pe.length!==nt.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Qt=nt.length;it<Qt;it++)pe[it]=i.COLOR_ATTACHMENT0+it;pe.length=nt.length,Ee=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(pe)}function Xt(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let Ce={[Wr]:i.FUNC_ADD,[c0]:i.FUNC_SUBTRACT,[u0]:i.FUNC_REVERSE_SUBTRACT};Ce[h0]=i.MIN,Ce[f0]=i.MAX;let Ne={[d0]:i.ZERO,[ku]:i.ONE,[p0]:i.SRC_COLOR,[au]:i.SRC_ALPHA,[y0]:i.SRC_ALPHA_SATURATE,[x0]:i.DST_COLOR,[g0]:i.DST_ALPHA,[m0]:i.ONE_MINUS_SRC_COLOR,[_o]:i.ONE_MINUS_SRC_ALPHA,[_0]:i.ONE_MINUS_DST_COLOR,[v0]:i.ONE_MINUS_DST_ALPHA,[M0]:i.CONSTANT_COLOR,[b0]:i.ONE_MINUS_CONSTANT_COLOR,[S0]:i.CONSTANT_ALPHA,[w0]:i.ONE_MINUS_CONSTANT_ALPHA};function U(V,tt,pe,Ee,nt,it,Qt,Hn,vi,Cn){if(V===Bs){E===!0&&(vt(i.BLEND),E=!1);return}if(E===!1&&(Fe(i.BLEND),E=!0),V!==zu){if(V!==x||Cn!==D){if((g!==Wr||R!==Wr)&&(i.blendEquation(i.FUNC_ADD),g=Wr,R=Wr),Cn)switch(V){case xa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFunc(i.ONE,i.ONE);break;case Dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ud:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case xa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ud:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}O=null,L=null,q=null,H=null,G.set(0,0,0),j=0,x=V,D=Cn}return}nt=nt||tt,it=it||pe,Qt=Qt||Ee,(tt!==g||nt!==R)&&(i.blendEquationSeparate(Ce[tt],Ce[nt]),g=tt,R=nt),(pe!==O||Ee!==L||it!==q||Qt!==H)&&(i.blendFuncSeparate(Ne[pe],Ne[Ee],Ne[it],Ne[Qt]),O=pe,L=Ee,q=it,H=Qt),(Hn.equals(G)===!1||vi!==j)&&(i.blendColor(Hn.r,Hn.g,Hn.b,vi),G.copy(Hn),j=vi),x=V,D=!1}function Tt(V,tt){V.side===Ti?vt(i.CULL_FACE):Fe(i.CULL_FACE);let pe=V.side===Bi;tt&&(pe=!pe),Ue(pe),V.blending===xa&&V.transparent===!1?U(Bs):U(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ee=V.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Gt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Fe(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(V){T!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),T=V)}function $e(V){V!==a0?(Fe(i.CULL_FACE),V!==I&&(V===Id?i.cullFace(i.BACK):V===o0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),I=V}function Ve(V){V!==Me&&(J&&i.lineWidth(V),Me=V)}function Gt(V,tt,pe){V?(Fe(i.POLYGON_OFFSET_FILL),(he!==tt||de!==pe)&&(i.polygonOffset(tt,pe),he=tt,de=pe)):vt(i.POLYGON_OFFSET_FILL)}function ct(V){V?Fe(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function P(V){V===void 0&&(V=i.TEXTURE0+Te-1),Ze!==V&&(i.activeTexture(V),Ze=V)}function b(V,tt,pe){pe===void 0&&(Ze===null?pe=i.TEXTURE0+Te-1:pe=Ze);let Ee=Ye[pe];Ee===void 0&&(Ee={type:void 0,texture:void 0},Ye[pe]=Ee),(Ee.type!==V||Ee.texture!==tt)&&(Ze!==pe&&(i.activeTexture(pe),Ze=pe),i.bindTexture(V,tt||wt[V]),Ee.type=V,Ee.texture=tt)}function te(){let V=Ye[Ze];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function _e(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ye(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function un(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function et(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Je(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function zt(V){Rn.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Rn.copy(V))}function dt(V){be.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),be.copy(V))}function xn(V,tt){let pe=u.get(tt);pe===void 0&&(pe=new WeakMap,u.set(tt,pe));let Ee=pe.get(V);Ee===void 0&&(Ee=i.getUniformBlockIndex(tt,V.name),pe.set(V,Ee))}function sn(V,tt){let Ee=u.get(tt).get(V);l.get(tt)!==Ee&&(i.uniformBlockBinding(tt,Ee,V.__bindingPointIndex),l.set(tt,Ee))}function On(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Ze=null,Ye={},m={},p=new WeakMap,f=[],y=null,E=!1,x=null,g=null,O=null,L=null,R=null,q=null,H=null,G=new nn(0,0,0),j=0,D=!1,T=null,I=null,Me=null,he=null,de=null,Rn.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Fe,disable:vt,bindFramebuffer:Et,drawBuffers:Vt,useProgram:Xt,setBlending:U,setMaterial:Tt,setFlipSided:Ue,setCullFace:$e,setLineWidth:Ve,setPolygonOffset:Gt,setScissorTest:ct,activeTexture:P,bindTexture:b,unbindTexture:te,compressedTexImage2D:_e,compressedTexImage3D:Le,texImage2D:et,texImage3D:Je,updateUBOMapping:xn,uniformBlockBinding:sn,texStorage2D:un,texStorage3D:De,texSubImage2D:ye,texSubImage3D:bt,compressedTexSubImage2D:qe,compressedTexSubImage3D:mt,scissor:zt,viewport:dt,reset:On}}function sb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new He,h=new WeakMap,m,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(P,b){return f?new OffscreenCanvas(P,b):yo("canvas")}function E(P,b,te){let _e=1,Le=ct(P);if((Le.width>te||Le.height>te)&&(_e=te/Math.max(Le.width,Le.height)),_e<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ye=Math.floor(_e*Le.width),bt=Math.floor(_e*Le.height);m===void 0&&(m=y(ye,bt));let qe=b?y(ye,bt):m;return qe.width=ye,qe.height=bt,qe.getContext("2d").drawImage(P,0,0,ye,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Le.width+"x"+Le.height+") to ("+ye+"x"+bt+")."),qe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Le.width+"x"+Le.height+")."),P;return P}function x(P){return P.generateMipmaps}function g(P){i.generateMipmap(P)}function O(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(P,b,te,_e,Le=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ye=b;if(b===i.RED&&(te===i.FLOAT&&(ye=i.R32F),te===i.HALF_FLOAT&&(ye=i.R16F),te===i.UNSIGNED_BYTE&&(ye=i.R8)),b===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(ye=i.R8UI),te===i.UNSIGNED_SHORT&&(ye=i.R16UI),te===i.UNSIGNED_INT&&(ye=i.R32UI),te===i.BYTE&&(ye=i.R8I),te===i.SHORT&&(ye=i.R16I),te===i.INT&&(ye=i.R32I)),b===i.RG&&(te===i.FLOAT&&(ye=i.RG32F),te===i.HALF_FLOAT&&(ye=i.RG16F),te===i.UNSIGNED_BYTE&&(ye=i.RG8)),b===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(ye=i.RG8UI),te===i.UNSIGNED_SHORT&&(ye=i.RG16UI),te===i.UNSIGNED_INT&&(ye=i.RG32UI),te===i.BYTE&&(ye=i.RG8I),te===i.SHORT&&(ye=i.RG16I),te===i.INT&&(ye=i.RG32I)),b===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(ye=i.RGB8UI),te===i.UNSIGNED_SHORT&&(ye=i.RGB16UI),te===i.UNSIGNED_INT&&(ye=i.RGB32UI),te===i.BYTE&&(ye=i.RGB8I),te===i.SHORT&&(ye=i.RGB16I),te===i.INT&&(ye=i.RGB32I)),b===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(ye=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(ye=i.RGBA16UI),te===i.UNSIGNED_INT&&(ye=i.RGBA32UI),te===i.BYTE&&(ye=i.RGBA8I),te===i.SHORT&&(ye=i.RGBA16I),te===i.INT&&(ye=i.RGBA32I)),b===i.RGB&&te===i.UNSIGNED_INT_5_9_9_9_REV&&(ye=i.RGB9_E5),b===i.RGBA){let bt=Le?_l:En.getTransfer(_e);te===i.FLOAT&&(ye=i.RGBA32F),te===i.HALF_FLOAT&&(ye=i.RGBA16F),te===i.UNSIGNED_BYTE&&(ye=bt===Un?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT_4_4_4_4&&(ye=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(ye=i.RGB5_A1)}return(ye===i.R16F||ye===i.R32F||ye===i.RG16F||ye===i.RG32F||ye===i.RGBA16F||ye===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ye}function R(P,b){let te;return P?b===null||b===Qr||b===Ca?te=i.DEPTH24_STENCIL8:b===As?te=i.DEPTH32F_STENCIL8:b===Co&&(te=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Qr||b===Ca?te=i.DEPTH_COMPONENT24:b===As?te=i.DEPTH_COMPONENT32F:b===Co&&(te=i.DEPTH_COMPONENT16),te}function q(P,b){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Xi&&P.minFilter!==xs?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function H(P){let b=P.target;b.removeEventListener("dispose",H),j(b),b.isVideoTexture&&h.delete(b)}function G(P){let b=P.target;b.removeEventListener("dispose",G),T(b)}function j(P){let b=n.get(P);if(b.__webglInit===void 0)return;let te=P.source,_e=p.get(te);if(_e){let Le=_e[b.__cacheKey];Le.usedTimes--,Le.usedTimes===0&&D(P),Object.keys(_e).length===0&&p.delete(te)}n.remove(P)}function D(P){let b=n.get(P);i.deleteTexture(b.__webglTexture);let te=P.source,_e=p.get(te);delete _e[b.__cacheKey],a.memory.textures--}function T(P){let b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(b.__webglFramebuffer[_e]))for(let Le=0;Le<b.__webglFramebuffer[_e].length;Le++)i.deleteFramebuffer(b.__webglFramebuffer[_e][Le]);else i.deleteFramebuffer(b.__webglFramebuffer[_e]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[_e])}else{if(Array.isArray(b.__webglFramebuffer))for(let _e=0;_e<b.__webglFramebuffer.length;_e++)i.deleteFramebuffer(b.__webglFramebuffer[_e]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let _e=0;_e<b.__webglColorRenderbuffer.length;_e++)b.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[_e]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let te=P.textures;for(let _e=0,Le=te.length;_e<Le;_e++){let ye=n.get(te[_e]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(te[_e])}n.remove(P)}let I=0;function Me(){I=0}function he(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function de(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function Te(P,b){let te=n.get(P);if(P.isVideoTexture&&Ve(P),P.isRenderTargetTexture===!1&&P.version>0&&te.__version!==P.version){let _e=P.image;if(_e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{be(te,P,b);return}}t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+b)}function J(P,b){let te=n.get(P);if(P.version>0&&te.__version!==P.version){be(te,P,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+b)}function ze(P,b){let te=n.get(P);if(P.version>0&&te.__version!==P.version){be(te,P,b);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+b)}function le(P,b){let te=n.get(P);if(P.version>0&&te.__version!==P.version){Ge(te,P,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+b)}let Ze={[ou]:i.REPEAT,[Gr]:i.CLAMP_TO_EDGE,[lu]:i.MIRRORED_REPEAT},Ye={[Xi]:i.NEAREST,[R0]:i.NEAREST_MIPMAP_NEAREST,[Xl]:i.NEAREST_MIPMAP_LINEAR,[xs]:i.LINEAR,[th]:i.LINEAR_MIPMAP_NEAREST,[Jr]:i.LINEAR_MIPMAP_LINEAR},xt={[D0]:i.NEVER,[z0]:i.ALWAYS,[U0]:i.LESS,[Zd]:i.LEQUAL,[F0]:i.EQUAL,[O0]:i.GEQUAL,[N0]:i.GREATER,[B0]:i.NOTEQUAL};function tn(P,b){if(b.type===As&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===xs||b.magFilter===th||b.magFilter===Xl||b.magFilter===Jr||b.minFilter===xs||b.minFilter===th||b.minFilter===Xl||b.minFilter===Jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Ze[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ze[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ze[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ye[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ye[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,xt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Xi||b.minFilter!==Xl&&b.minFilter!==Jr||b.type===As&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Rn(P,b){let te=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",H));let _e=b.source,Le=p.get(_e);Le===void 0&&(Le={},p.set(_e,Le));let ye=de(b);if(ye!==P.__cacheKey){Le[ye]===void 0&&(Le[ye]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,te=!0),Le[ye].usedTimes++;let bt=Le[P.__cacheKey];bt!==void 0&&(Le[P.__cacheKey].usedTimes--,bt.usedTimes===0&&D(b)),P.__cacheKey=ye,P.__webglTexture=Le[ye].texture}return te}function be(P,b,te){let _e=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(_e=i.TEXTURE_3D);let Le=Rn(P,b),ye=b.source;t.bindTexture(_e,P.__webglTexture,i.TEXTURE0+te);let bt=n.get(ye);if(ye.version!==bt.__version||Le===!0){t.activeTexture(i.TEXTURE0+te);let qe=En.getPrimaries(En.workingColorSpace),mt=b.colorSpace===yr?null:En.getPrimaries(b.colorSpace),un=b.colorSpace===yr||qe===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,un);let De=E(b.image,!1,s.maxTextureSize);De=Gt(b,De);let et=r.convert(b.format,b.colorSpace),Je=r.convert(b.type),zt=L(b.internalFormat,et,Je,b.colorSpace,b.isVideoTexture);tn(_e,b);let dt,xn=b.mipmaps,sn=b.isVideoTexture!==!0,On=bt.__version===void 0||Le===!0,V=ye.dataReady,tt=q(b,De);if(b.isDepthTexture)zt=R(b.format===ya,b.type),On&&(sn?t.texStorage2D(i.TEXTURE_2D,1,zt,De.width,De.height):t.texImage2D(i.TEXTURE_2D,0,zt,De.width,De.height,0,et,Je,null));else if(b.isDataTexture)if(xn.length>0){sn&&On&&t.texStorage2D(i.TEXTURE_2D,tt,zt,xn[0].width,xn[0].height);for(let pe=0,Ee=xn.length;pe<Ee;pe++)dt=xn[pe],sn?V&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,dt.width,dt.height,et,Je,dt.data):t.texImage2D(i.TEXTURE_2D,pe,zt,dt.width,dt.height,0,et,Je,dt.data);b.generateMipmaps=!1}else sn?(On&&t.texStorage2D(i.TEXTURE_2D,tt,zt,De.width,De.height),V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De.width,De.height,et,Je,De.data)):t.texImage2D(i.TEXTURE_2D,0,zt,De.width,De.height,0,et,Je,De.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){sn&&On&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,zt,xn[0].width,xn[0].height,De.depth);for(let pe=0,Ee=xn.length;pe<Ee;pe++)if(dt=xn[pe],b.format!==os)if(et!==null)if(sn){if(V)if(b.layerUpdates.size>0){let nt=ep(dt.width,dt.height,b.format,b.type);for(let it of b.layerUpdates){let Qt=dt.data.subarray(it*nt/dt.data.BYTES_PER_ELEMENT,(it+1)*nt/dt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,it,dt.width,dt.height,1,et,Qt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,dt.width,dt.height,De.depth,et,dt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,zt,dt.width,dt.height,De.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else sn?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,dt.width,dt.height,De.depth,et,Je,dt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,zt,dt.width,dt.height,De.depth,0,et,Je,dt.data)}else{sn&&On&&t.texStorage2D(i.TEXTURE_2D,tt,zt,xn[0].width,xn[0].height);for(let pe=0,Ee=xn.length;pe<Ee;pe++)dt=xn[pe],b.format!==os?et!==null?sn?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,dt.width,dt.height,et,dt.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,zt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):sn?V&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,dt.width,dt.height,et,Je,dt.data):t.texImage2D(i.TEXTURE_2D,pe,zt,dt.width,dt.height,0,et,Je,dt.data)}else if(b.isDataArrayTexture)if(sn){if(On&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,zt,De.width,De.height,De.depth),V)if(b.layerUpdates.size>0){let pe=ep(De.width,De.height,b.format,b.type);for(let Ee of b.layerUpdates){let nt=De.data.subarray(Ee*pe/De.data.BYTES_PER_ELEMENT,(Ee+1)*pe/De.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ee,De.width,De.height,1,et,Je,nt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,De.width,De.height,De.depth,et,Je,De.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,De.width,De.height,De.depth,0,et,Je,De.data);else if(b.isData3DTexture)sn?(On&&t.texStorage3D(i.TEXTURE_3D,tt,zt,De.width,De.height,De.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,De.width,De.height,De.depth,et,Je,De.data)):t.texImage3D(i.TEXTURE_3D,0,zt,De.width,De.height,De.depth,0,et,Je,De.data);else if(b.isFramebufferTexture){if(On)if(sn)t.texStorage2D(i.TEXTURE_2D,tt,zt,De.width,De.height);else{let pe=De.width,Ee=De.height;for(let nt=0;nt<tt;nt++)t.texImage2D(i.TEXTURE_2D,nt,zt,pe,Ee,0,et,Je,null),pe>>=1,Ee>>=1}}else if(xn.length>0){if(sn&&On){let pe=ct(xn[0]);t.texStorage2D(i.TEXTURE_2D,tt,zt,pe.width,pe.height)}for(let pe=0,Ee=xn.length;pe<Ee;pe++)dt=xn[pe],sn?V&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,et,Je,dt):t.texImage2D(i.TEXTURE_2D,pe,zt,et,Je,dt);b.generateMipmaps=!1}else if(sn){if(On){let pe=ct(De);t.texStorage2D(i.TEXTURE_2D,tt,zt,pe.width,pe.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,et,Je,De)}else t.texImage2D(i.TEXTURE_2D,0,zt,et,Je,De);x(b)&&g(_e),bt.__version=ye.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ge(P,b,te){if(b.image.length!==6)return;let _e=Rn(P,b),Le=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+te);let ye=n.get(Le);if(Le.version!==ye.__version||_e===!0){t.activeTexture(i.TEXTURE0+te);let bt=En.getPrimaries(En.workingColorSpace),qe=b.colorSpace===yr?null:En.getPrimaries(b.colorSpace),mt=b.colorSpace===yr||bt===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let un=b.isCompressedTexture||b.image[0].isCompressedTexture,De=b.image[0]&&b.image[0].isDataTexture,et=[];for(let Ee=0;Ee<6;Ee++)!un&&!De?et[Ee]=E(b.image[Ee],!0,s.maxCubemapSize):et[Ee]=De?b.image[Ee].image:b.image[Ee],et[Ee]=Gt(b,et[Ee]);let Je=et[0],zt=r.convert(b.format,b.colorSpace),dt=r.convert(b.type),xn=L(b.internalFormat,zt,dt,b.colorSpace),sn=b.isVideoTexture!==!0,On=ye.__version===void 0||_e===!0,V=Le.dataReady,tt=q(b,Je);tn(i.TEXTURE_CUBE_MAP,b);let pe;if(un){sn&&On&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,xn,Je.width,Je.height);for(let Ee=0;Ee<6;Ee++){pe=et[Ee].mipmaps;for(let nt=0;nt<pe.length;nt++){let it=pe[nt];b.format!==os?zt!==null?sn?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,it.width,it.height,zt,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,xn,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):sn?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,it.width,it.height,zt,dt,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,xn,it.width,it.height,0,zt,dt,it.data)}}}else{if(pe=b.mipmaps,sn&&On){pe.length>0&&tt++;let Ee=ct(et[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,xn,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(De){sn?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,et[Ee].width,et[Ee].height,zt,dt,et[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,xn,et[Ee].width,et[Ee].height,0,zt,dt,et[Ee].data);for(let nt=0;nt<pe.length;nt++){let Qt=pe[nt].image[Ee].image;sn?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,Qt.width,Qt.height,zt,dt,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,xn,Qt.width,Qt.height,0,zt,dt,Qt.data)}}else{sn?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,zt,dt,et[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,xn,zt,dt,et[Ee]);for(let nt=0;nt<pe.length;nt++){let it=pe[nt];sn?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,zt,dt,it.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,xn,zt,dt,it.image[Ee])}}}x(b)&&g(i.TEXTURE_CUBE_MAP),ye.__version=Le.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function wt(P,b,te,_e,Le,ye){let bt=r.convert(te.format,te.colorSpace),qe=r.convert(te.type),mt=L(te.internalFormat,bt,qe,te.colorSpace),un=n.get(b),De=n.get(te);if(De.__renderTarget=b,!un.__hasExternalTextures){let et=Math.max(1,b.width>>ye),Je=Math.max(1,b.height>>ye);Le===i.TEXTURE_3D||Le===i.TEXTURE_2D_ARRAY?t.texImage3D(Le,ye,mt,et,Je,b.depth,0,bt,qe,null):t.texImage2D(Le,ye,mt,et,Je,0,bt,qe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),$e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,Le,De.__webglTexture,0,Ue(b)):(Le===i.TEXTURE_2D||Le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,Le,De.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(P,b,te){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){let _e=b.depthTexture,Le=_e&&_e.isDepthTexture?_e.type:null,ye=R(b.stencilBuffer,Le),bt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qe=Ue(b);$e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,ye,b.width,b.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,ye,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ye,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,P)}else{let _e=b.textures;for(let Le=0;Le<_e.length;Le++){let ye=_e[Le],bt=r.convert(ye.format,ye.colorSpace),qe=r.convert(ye.type),mt=L(ye.internalFormat,bt,qe,ye.colorSpace),un=Ue(b);te&&$e(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,un,mt,b.width,b.height):$e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,un,mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,mt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let _e=n.get(b.depthTexture);_e.__renderTarget=b,(!_e.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Te(b.depthTexture,0);let Le=_e.__webglTexture,ye=Ue(b);if(b.depthTexture.format===va)$e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Le,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Le,0);else if(b.depthTexture.format===ya)$e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Le,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Le,0);else throw new Error("Unknown depthTexture format")}function Et(P){let b=n.get(P),te=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let _e=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),_e){let Le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,_e.removeEventListener("dispose",Le)};_e.addEventListener("dispose",Le),b.__depthDisposeCallback=Le}b.__boundDepthTexture=_e}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");vt(b.__webglFramebuffer,P)}else if(te){b.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[_e]),b.__webglDepthbuffer[_e]===void 0)b.__webglDepthbuffer[_e]=i.createRenderbuffer(),Fe(b.__webglDepthbuffer[_e],P,!1);else{let Le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,ye)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Fe(b.__webglDepthbuffer,P,!1);else{let _e=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(P,b,te){let _e=n.get(P);b!==void 0&&wt(_e.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Et(P)}function Xt(P){let b=P.texture,te=n.get(P),_e=n.get(b);P.addEventListener("dispose",G);let Le=P.textures,ye=P.isWebGLCubeRenderTarget===!0,bt=Le.length>1;if(bt||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=b.version,a.memory.textures++),ye){te.__webglFramebuffer=[];for(let qe=0;qe<6;qe++)if(b.mipmaps&&b.mipmaps.length>0){te.__webglFramebuffer[qe]=[];for(let mt=0;mt<b.mipmaps.length;mt++)te.__webglFramebuffer[qe][mt]=i.createFramebuffer()}else te.__webglFramebuffer[qe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){te.__webglFramebuffer=[];for(let qe=0;qe<b.mipmaps.length;qe++)te.__webglFramebuffer[qe]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(bt)for(let qe=0,mt=Le.length;qe<mt;qe++){let un=n.get(Le[qe]);un.__webglTexture===void 0&&(un.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&$e(P)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let qe=0;qe<Le.length;qe++){let mt=Le[qe];te.__webglColorRenderbuffer[qe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[qe]);let un=r.convert(mt.format,mt.colorSpace),De=r.convert(mt.type),et=L(mt.internalFormat,un,De,mt.colorSpace,P.isXRRenderTarget===!0),Je=Ue(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,et,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.RENDERBUFFER,te.__webglColorRenderbuffer[qe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(te.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),tn(i.TEXTURE_CUBE_MAP,b);for(let qe=0;qe<6;qe++)if(b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)wt(te.__webglFramebuffer[qe][mt],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,mt);else wt(te.__webglFramebuffer[qe],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0);x(b)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(bt){for(let qe=0,mt=Le.length;qe<mt;qe++){let un=Le[qe],De=n.get(un);t.bindTexture(i.TEXTURE_2D,De.__webglTexture),tn(i.TEXTURE_2D,un),wt(te.__webglFramebuffer,P,un,i.COLOR_ATTACHMENT0+qe,i.TEXTURE_2D,0),x(un)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let qe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(qe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(qe,_e.__webglTexture),tn(qe,b),b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)wt(te.__webglFramebuffer[mt],P,b,i.COLOR_ATTACHMENT0,qe,mt);else wt(te.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,qe,0);x(b)&&g(qe),t.unbindTexture()}P.depthBuffer&&Et(P)}function Ce(P){let b=P.textures;for(let te=0,_e=b.length;te<_e;te++){let Le=b[te];if(x(Le)){let ye=O(P),bt=n.get(Le).__webglTexture;t.bindTexture(ye,bt),g(ye),t.unbindTexture()}}}let Ne=[],U=[];function Tt(P){if(P.samples>0){if($e(P)===!1){let b=P.textures,te=P.width,_e=P.height,Le=i.COLOR_BUFFER_BIT,ye=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(P),qe=b.length>1;if(qe)for(let mt=0;mt<b.length;mt++)t.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Le|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Le|=i.STENCIL_BUFFER_BIT)),qe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[mt]);let un=n.get(b[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,un,0)}i.blitFramebuffer(0,0,te,_e,0,0,te,_e,Le,i.NEAREST),l===!0&&(Ne.length=0,U.length=0,Ne.push(i.COLOR_ATTACHMENT0+mt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ne.push(ye),U.push(ye),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),qe)for(let mt=0;mt<b.length;mt++){t.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[mt]);let un=n.get(b[mt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,un,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ue(P){return Math.min(s.maxSamples,P.samples)}function $e(P){let b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ve(P){let b=a.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Gt(P,b){let te=P.colorSpace,_e=P.format,Le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||te!==Ma&&te!==yr&&(En.getTransfer(te)===Un?(_e!==os||Le!==Qs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),b}function ct(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=he,this.resetTextureUnits=Me,this.setTexture2D=Te,this.setTexture2DArray=J,this.setTexture3D=ze,this.setTextureCube=le,this.rebindTextures=Vt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=$e}function rb(i,e){function t(n,s=yr){let r,a=En.getTransfer(s);if(n===Qs)return i.UNSIGNED_BYTE;if(n===ih)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bd)return i.BYTE;if(n===Od)return i.SHORT;if(n===Co)return i.UNSIGNED_SHORT;if(n===nh)return i.INT;if(n===Qr)return i.UNSIGNED_INT;if(n===As)return i.FLOAT;if(n===Zi)return i.HALF_FLOAT;if(n===kd)return i.ALPHA;if(n===Hd)return i.RGB;if(n===os)return i.RGBA;if(n===Vd)return i.LUMINANCE;if(n===Gd)return i.LUMINANCE_ALPHA;if(n===va)return i.DEPTH_COMPONENT;if(n===ya)return i.DEPTH_STENCIL;if(n===Wd)return i.RED;if(n===rh)return i.RED_INTEGER;if(n===qd)return i.RG;if(n===ah)return i.RG_INTEGER;if(n===oh)return i.RGBA_INTEGER;if(n===Zl||n===Yl||n===Kl||n===$l)if(a===Un)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$l)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lh||n===ch||n===uh||n===hh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fh||n===dh||n===ph)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fh||n===dh)return a===Un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ph)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mh||n===gh||n===vh||n===xh||n===_h||n===yh||n===Mh||n===bh||n===Sh||n===wh||n===Eh||n===Th||n===Ah||n===Rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_h)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Th)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ah)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Ch||n===Ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return a===Un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xd||n===Ih||n===Lh||n===Dh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ca?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ab={type:"move"},jl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let E of e.hand.values()){let x=t.getJointPose(E,n),g=this._getHandJoint(u,E);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],p=h.position.distanceTo(m.position),f=.02,y=.005;u.inputState.pinching&&p>f+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=f-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ab)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $s;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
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

}`,dp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Ni,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:ob,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new In(new as(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pp=class extends gr{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,m=null,p=null,f=null,y=null,E=new dp,x=t.getContextAttributes(),g=null,O=null,L=[],R=[],q=new He,H=null,G=new qi;G.viewport=new Bn;let j=new qi;j.viewport=new Bn;let D=[G,j],T=new Ou,I=null,Me=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(be){let Ge=L[be];return Ge===void 0&&(Ge=new jl,L[be]=Ge),Ge.getTargetRaySpace()},this.getControllerGrip=function(be){let Ge=L[be];return Ge===void 0&&(Ge=new jl,L[be]=Ge),Ge.getGripSpace()},this.getHand=function(be){let Ge=L[be];return Ge===void 0&&(Ge=new jl,L[be]=Ge),Ge.getHandSpace()};function he(be){let Ge=R.indexOf(be.inputSource);if(Ge===-1)return;let wt=L[Ge];wt!==void 0&&(wt.update(be.inputSource,be.frame,u||a),wt.dispatchEvent({type:be.type,data:be.inputSource}))}function de(){s.removeEventListener("select",he),s.removeEventListener("selectstart",he),s.removeEventListener("selectend",he),s.removeEventListener("squeeze",he),s.removeEventListener("squeezestart",he),s.removeEventListener("squeezeend",he),s.removeEventListener("end",de),s.removeEventListener("inputsourceschange",Te);for(let be=0;be<L.length;be++){let Ge=R[be];Ge!==null&&(R[be]=null,L[be].disconnect(Ge))}I=null,Me=null,E.reset(),e.setRenderTarget(g),f=null,p=null,m=null,s=null,O=null,Rn.stop(),n.isPresenting=!1,e.setPixelRatio(H),e.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(be){r=be,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(be){o=be,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(be){u=be},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return m},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(be){if(s=be,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",he),s.addEventListener("selectstart",he),s.addEventListener("selectend",he),s.addEventListener("squeeze",he),s.addEventListener("squeezestart",he),s.addEventListener("squeezeend",he),s.addEventListener("end",de),s.addEventListener("inputsourceschange",Te),x.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(q),s.renderState.layers===void 0){let Ge={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),O=new _i(f.framebufferWidth,f.framebufferHeight,{format:os,type:Qs,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let Ge=null,wt=null,Fe=null;x.depth&&(Fe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ge=x.stencil?ya:va,wt=x.stencil?Ca:Qr);let vt={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};m=new XRWebGLBinding(s,t),p=m.createProjectionLayer(vt),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),O=new _i(p.textureWidth,p.textureHeight,{format:os,type:Qs,depthTexture:new Pl(p.textureWidth,p.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,Ge),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),Rn.setContext(s),Rn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function Te(be){for(let Ge=0;Ge<be.removed.length;Ge++){let wt=be.removed[Ge],Fe=R.indexOf(wt);Fe>=0&&(R[Fe]=null,L[Fe].disconnect(wt))}for(let Ge=0;Ge<be.added.length;Ge++){let wt=be.added[Ge],Fe=R.indexOf(wt);if(Fe===-1){for(let Et=0;Et<L.length;Et++)if(Et>=R.length){R.push(wt),Fe=Et;break}else if(R[Et]===null){R[Et]=wt,Fe=Et;break}if(Fe===-1)break}let vt=L[Fe];vt&&vt.connect(wt)}}let J=new X,ze=new X;function le(be,Ge,wt){J.setFromMatrixPosition(Ge.matrixWorld),ze.setFromMatrixPosition(wt.matrixWorld);let Fe=J.distanceTo(ze),vt=Ge.projectionMatrix.elements,Et=wt.projectionMatrix.elements,Vt=vt[14]/(vt[10]-1),Xt=vt[14]/(vt[10]+1),Ce=(vt[9]+1)/vt[5],Ne=(vt[9]-1)/vt[5],U=(vt[8]-1)/vt[0],Tt=(Et[8]+1)/Et[0],Ue=Vt*U,$e=Vt*Tt,Ve=Fe/(-U+Tt),Gt=Ve*-U;if(Ge.matrixWorld.decompose(be.position,be.quaternion,be.scale),be.translateX(Gt),be.translateZ(Ve),be.matrixWorld.compose(be.position,be.quaternion,be.scale),be.matrixWorldInverse.copy(be.matrixWorld).invert(),vt[10]===-1)be.projectionMatrix.copy(Ge.projectionMatrix),be.projectionMatrixInverse.copy(Ge.projectionMatrixInverse);else{let ct=Vt+Ve,P=Xt+Ve,b=Ue-Gt,te=$e+(Fe-Gt),_e=Ce*Xt/P*ct,Le=Ne*Xt/P*ct;be.projectionMatrix.makePerspective(b,te,_e,Le,ct,P),be.projectionMatrixInverse.copy(be.projectionMatrix).invert()}}function Ze(be,Ge){Ge===null?be.matrixWorld.copy(be.matrix):be.matrixWorld.multiplyMatrices(Ge.matrixWorld,be.matrix),be.matrixWorldInverse.copy(be.matrixWorld).invert()}this.updateCamera=function(be){if(s===null)return;let Ge=be.near,wt=be.far;E.texture!==null&&(E.depthNear>0&&(Ge=E.depthNear),E.depthFar>0&&(wt=E.depthFar)),T.near=j.near=G.near=Ge,T.far=j.far=G.far=wt,(I!==T.near||Me!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),I=T.near,Me=T.far),G.layers.mask=be.layers.mask|2,j.layers.mask=be.layers.mask|4,T.layers.mask=G.layers.mask|j.layers.mask;let Fe=be.parent,vt=T.cameras;Ze(T,Fe);for(let Et=0;Et<vt.length;Et++)Ze(vt[Et],Fe);vt.length===2?le(T,G,j):T.projectionMatrix.copy(G.projectionMatrix),Ye(be,T,Fe)};function Ye(be,Ge,wt){wt===null?be.matrix.copy(Ge.matrixWorld):(be.matrix.copy(wt.matrixWorld),be.matrix.invert(),be.matrix.multiply(Ge.matrixWorld)),be.matrix.decompose(be.position,be.quaternion,be.scale),be.updateMatrixWorld(!0),be.projectionMatrix.copy(Ge.projectionMatrix),be.projectionMatrixInverse.copy(Ge.projectionMatrixInverse),be.isPerspectiveCamera&&(be.fov=uu*2*Math.atan(1/be.projectionMatrix.elements[5]),be.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(be){l=be,p!==null&&(p.fixedFoveation=be),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=be)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(T)};let xt=null;function tn(be,Ge){if(h=Ge.getViewerPose(u||a),y=Ge,h!==null){let wt=h.views;f!==null&&(e.setRenderTargetFramebuffer(O,f.framebuffer),e.setRenderTarget(O));let Fe=!1;wt.length!==T.cameras.length&&(T.cameras.length=0,Fe=!0);for(let Et=0;Et<wt.length;Et++){let Vt=wt[Et],Xt=null;if(f!==null)Xt=f.getViewport(Vt);else{let Ne=m.getViewSubImage(p,Vt);Xt=Ne.viewport,Et===0&&(e.setRenderTargetTextures(O,Ne.colorTexture,p.ignoreDepthValues?void 0:Ne.depthStencilTexture),e.setRenderTarget(O))}let Ce=D[Et];Ce===void 0&&(Ce=new qi,Ce.layers.enable(Et),Ce.viewport=new Bn,D[Et]=Ce),Ce.matrix.fromArray(Vt.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Vt.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Et===0&&(T.matrix.copy(Ce.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Fe===!0&&T.cameras.push(Ce)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let Et=m.getDepthInformation(wt[0]);Et&&Et.isValid&&Et.texture&&E.init(e,Et,s.renderState)}}for(let wt=0;wt<L.length;wt++){let Fe=R[wt],vt=L[wt];Fe!==null&&vt!==void 0&&vt.update(Fe,Ge,u||a)}xt&&xt(be,Ge),Ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ge}),y=null}let Rn=new xg;Rn.setAnimationLoop(tn),this.setAnimationLoop=function(be){xt=be},this.dispose=function(){}}},Da=new Es,cb=new ii;function ub(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,$d(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,O,L,R){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),m(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&f(x,g,R)):g.isMeshMatcapMaterial?(r(x,g),y(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),E(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,O,L):g.isSpriteMaterial?u(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Bi&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Bi&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let O=e.get(g),L=O.envMap,R=O.envMapRotation;L&&(x.envMap.value=L,Da.copy(R),Da.x*=-1,Da.y*=-1,Da.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Da.y*=-1,Da.z*=-1),x.envMapRotation.value.setFromMatrix4(cb.makeRotationFromEuler(Da)),x.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,O,L){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*O,x.scale.value=L*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function m(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,O){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bi&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=O.texture,x.transmissionSamplerSize.value.set(O.width,O.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,g){g.matcap&&(x.matcap.value=g.matcap)}function E(x,g){let O=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(O.matrixWorld),x.nearDistance.value=O.shadow.camera.near,x.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(O,L){let R=L.program;n.uniformBlockBinding(O,R)}function u(O,L){let R=s[O.id];R===void 0&&(y(O),R=h(O),s[O.id]=R,O.addEventListener("dispose",x));let q=L.program;n.updateUBOMapping(O,q);let H=e.render.frame;r[O.id]!==H&&(p(O),r[O.id]=H)}function h(O){let L=m();O.__bindingPointIndex=L;let R=i.createBuffer(),q=O.__size,H=O.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,q,H),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,L,R),R}function m(){for(let O=0;O<o;O++)if(a.indexOf(O)===-1)return a.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(O){let L=s[O.id],R=O.uniforms,q=O.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let H=0,G=R.length;H<G;H++){let j=Array.isArray(R[H])?R[H]:[R[H]];for(let D=0,T=j.length;D<T;D++){let I=j[D];if(f(I,H,D,q)===!0){let Me=I.__offset,he=Array.isArray(I.value)?I.value:[I.value],de=0;for(let Te=0;Te<he.length;Te++){let J=he[Te],ze=E(J);typeof J=="number"||typeof J=="boolean"?(I.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,Me+de,I.__data)):J.isMatrix3?(I.__data[0]=J.elements[0],I.__data[1]=J.elements[1],I.__data[2]=J.elements[2],I.__data[3]=0,I.__data[4]=J.elements[3],I.__data[5]=J.elements[4],I.__data[6]=J.elements[5],I.__data[7]=0,I.__data[8]=J.elements[6],I.__data[9]=J.elements[7],I.__data[10]=J.elements[8],I.__data[11]=0):(J.toArray(I.__data,de),de+=ze.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Me,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(O,L,R,q){let H=O.value,G=L+"_"+R;if(q[G]===void 0)return typeof H=="number"||typeof H=="boolean"?q[G]=H:q[G]=H.clone(),!0;{let j=q[G];if(typeof H=="number"||typeof H=="boolean"){if(j!==H)return q[G]=H,!0}else if(j.equals(H)===!1)return j.copy(H),!0}return!1}function y(O){let L=O.uniforms,R=0,q=16;for(let G=0,j=L.length;G<j;G++){let D=Array.isArray(L[G])?L[G]:[L[G]];for(let T=0,I=D.length;T<I;T++){let Me=D[T],he=Array.isArray(Me.value)?Me.value:[Me.value];for(let de=0,Te=he.length;de<Te;de++){let J=he[de],ze=E(J),le=R%q,Ze=le%ze.boundary,Ye=le+Ze;R+=Ze,Ye!==0&&q-Ye<ze.storage&&(R+=q-Ye),Me.__data=new Float32Array(ze.storage/Float32Array.BYTES_PER_ELEMENT),Me.__offset=R,R+=ze.storage}}}let H=R%q;return H>0&&(R+=q-H),O.__size=R,O.__cache={},this}function E(O){let L={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(L.boundary=4,L.storage=4):O.isVector2?(L.boundary=8,L.storage=8):O.isVector3||O.isColor?(L.boundary=16,L.storage=12):O.isVector4?(L.boundary=16,L.storage=16):O.isMatrix3?(L.boundary=48,L.storage=48):O.isMatrix4?(L.boundary=64,L.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),L}function x(O){let L=O.target;L.removeEventListener("dispose",x);let R=a.indexOf(L.__bindingPointIndex);a.splice(R,1),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function g(){for(let O in s)i.deleteBuffer(s[O]);a=[],s={},r={}}return{bind:l,update:u,dispose:g}}var zh=class{constructor(e={}){let{canvas:t=k0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let y=new Uint32Array(4),E=new Int32Array(4),x=null,g=null,O=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fi,this.toneMapping=_r,this.toneMappingExposure=1;let R=this,q=!1,H=0,G=0,j=null,D=-1,T=null,I=new Bn,Me=new Bn,he=null,de=new nn(0),Te=0,J=t.width,ze=t.height,le=1,Ze=null,Ye=null,xt=new Bn(0,0,J,ze),tn=new Bn(0,0,J,ze),Rn=!1,be=new Rl,Ge=!1,wt=!1,Fe=new ii,vt=new ii,Et=new X,Vt=new Bn,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Ne(){return j===null?le:1}let U=n;function Tt(w,Z){return t.getContext(w,Z)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",it,!1),U===null){let Z="webgl2";if(U=Tt(Z,w),U===null)throw Tt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ue,$e,Ve,Gt,ct,P,b,te,_e,Le,ye,bt,qe,mt,un,De,et,Je,zt,dt,xn,sn,On,V;function tt(){Ue=new Ry(U),Ue.init(),sn=new rb(U,Ue),$e=new by(U,Ue,e,sn),Ve=new ib(U,Ue),$e.reverseDepthBuffer&&p&&Ve.buffers.depth.setReversed(!0),Gt=new Iy(U),ct=new WM,P=new sb(U,Ue,Ve,ct,$e,sn,Gt),b=new wy(R),te=new Ay(R),_e=new Ox(U),On=new yy(U,_e),Le=new Cy(U,_e,Gt,On),ye=new Dy(U,Le,_e,Gt),zt=new Ly(U,$e,P),De=new Sy(ct),bt=new GM(R,b,te,Ue,$e,On,De),qe=new ub(R,ct),mt=new XM,un=new QM(Ue),Je=new _y(R,b,te,Ve,ye,f,l),et=new tb(R,ye,$e),V=new hb(U,Gt,$e,Ve),dt=new My(U,Ue,Gt),xn=new Py(U,Ue,Gt),Gt.programs=bt.programs,R.capabilities=$e,R.extensions=Ue,R.properties=ct,R.renderLists=mt,R.shadowMap=et,R.state=Ve,R.info=Gt}tt();let pe=new pp(R,U);this.xr=pe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=Ue.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ue.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(w){w!==void 0&&(le=w,this.setSize(J,ze,!1))},this.getSize=function(w){return w.set(J,ze)},this.setSize=function(w,Z,oe=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=w,ze=Z,t.width=Math.floor(w*le),t.height=Math.floor(Z*le),oe===!0&&(t.style.width=w+"px",t.style.height=Z+"px"),this.setViewport(0,0,w,Z)},this.getDrawingBufferSize=function(w){return w.set(J*le,ze*le).floor()},this.setDrawingBufferSize=function(w,Z,oe){J=w,ze=Z,le=oe,t.width=Math.floor(w*oe),t.height=Math.floor(Z*oe),this.setViewport(0,0,w,Z)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(xt)},this.setViewport=function(w,Z,oe,re){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,Z,oe,re),Ve.viewport(I.copy(xt).multiplyScalar(le).round())},this.getScissor=function(w){return w.copy(tn)},this.setScissor=function(w,Z,oe,re){w.isVector4?tn.set(w.x,w.y,w.z,w.w):tn.set(w,Z,oe,re),Ve.scissor(Me.copy(tn).multiplyScalar(le).round())},this.getScissorTest=function(){return Rn},this.setScissorTest=function(w){Ve.setScissorTest(Rn=w)},this.setOpaqueSort=function(w){Ze=w},this.setTransparentSort=function(w){Ye=w},this.getClearColor=function(w){return w.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(w=!0,Z=!0,oe=!0){let re=0;if(w){let $=!1;if(j!==null){let ke=j.texture.format;$=ke===oh||ke===ah||ke===rh}if($){let ke=j.texture.type,lt=ke===Qs||ke===Qr||ke===Co||ke===Ca||ke===ih||ke===sh,ut=Je.getClearColor(),_t=Je.getClearAlpha(),Pt=ut.r,Nt=ut.g,St=ut.b;lt?(y[0]=Pt,y[1]=Nt,y[2]=St,y[3]=_t,U.clearBufferuiv(U.COLOR,0,y)):(E[0]=Pt,E[1]=Nt,E[2]=St,E[3]=_t,U.clearBufferiv(U.COLOR,0,E))}else re|=U.COLOR_BUFFER_BIT}Z&&(re|=U.DEPTH_BUFFER_BIT),oe&&(re|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",it,!1),Je.dispose(),mt.dispose(),un.dispose(),ct.dispose(),b.dispose(),te.dispose(),ye.dispose(),On.dispose(),V.dispose(),bt.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Bo),pe.removeEventListener("sessionend",tc),Jn.stop()};function Ee(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function nt(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;let w=Gt.autoReset,Z=et.enabled,oe=et.autoUpdate,re=et.needsUpdate,$=et.type;tt(),Gt.autoReset=w,et.enabled=Z,et.autoUpdate=oe,et.needsUpdate=re,et.type=$}function it(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Qt(w){let Z=w.target;Z.removeEventListener("dispose",Qt),Hn(Z)}function Hn(w){vi(w),ct.remove(w)}function vi(w){let Z=ct.get(w).programs;Z!==void 0&&(Z.forEach(function(oe){bt.releaseProgram(oe)}),w.isShaderMaterial&&bt.releaseShaderCache(w))}this.renderBufferDirect=function(w,Z,oe,re,$,ke){Z===null&&(Z=Xt);let lt=$.isMesh&&$.matrixWorld.determinant()<0,ut=Cs(w,Z,oe,re,$);Ve.setMaterial(re,lt);let _t=oe.index,Pt=1;if(re.wireframe===!0){if(_t=Le.getWireframeAttribute(oe),_t===void 0)return;Pt=2}let Nt=oe.drawRange,St=oe.attributes.position,cn=Nt.start*Pt,Pn=(Nt.start+Nt.count)*Pt;ke!==null&&(cn=Math.max(cn,ke.start*Pt),Pn=Math.min(Pn,(ke.start+ke.count)*Pt)),_t!==null?(cn=Math.max(cn,0),Pn=Math.min(Pn,_t.count)):St!=null&&(cn=Math.max(cn,0),Pn=Math.min(Pn,St.count));let di=Pn-cn;if(di<0||di===1/0)return;On.setup($,re,ut,oe,_t);let Qn,pn=dt;if(_t!==null&&(Qn=_e.get(_t),pn=xn,pn.setIndex(Qn)),$.isMesh)re.wireframe===!0?(Ve.setLineWidth(re.wireframeLinewidth*Ne()),pn.setMode(U.LINES)):pn.setMode(U.TRIANGLES);else if($.isLine){let Lt=re.linewidth;Lt===void 0&&(Lt=1),Ve.setLineWidth(Lt*Ne()),$.isLineSegments?pn.setMode(U.LINES):$.isLineLoop?pn.setMode(U.LINE_LOOP):pn.setMode(U.LINE_STRIP)}else $.isPoints?pn.setMode(U.POINTS):$.isSprite&&pn.setMode(U.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)pn.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))pn.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Lt=$._multiDrawStarts,Fn=$._multiDrawCounts,mn=$._multiDrawCount,us=_t?_e.get(_t).bytesPerElement:1,tr=ct.get(re).currentProgram.getUniforms();for(let Ci=0;Ci<mn;Ci++)tr.setValue(U,"_gl_DrawID",Ci),pn.render(Lt[Ci]/us,Fn[Ci])}else if($.isInstancedMesh)pn.renderInstances(cn,di,$.count);else if(oe.isInstancedBufferGeometry){let Lt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Fn=Math.min(oe.instanceCount,Lt);pn.renderInstances(cn,di,Fn)}else pn.render(cn,di)};function Cn(w,Z,oe){w.transparent===!0&&w.side===Ti&&w.forceSinglePass===!1?(w.side=Bi,w.needsUpdate=!0,zn(w,Z,oe),w.side=Ns,w.needsUpdate=!0,zn(w,Z,oe),w.side=Ti):zn(w,Z,oe)}this.compile=function(w,Z,oe=null){oe===null&&(oe=w),g=un.get(oe),g.init(Z),L.push(g),oe.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),w!==oe&&w.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights();let re=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ke=$.material;if(ke)if(Array.isArray(ke))for(let lt=0;lt<ke.length;lt++){let ut=ke[lt];Cn(ut,oe,$),re.add(ut)}else Cn(ke,oe,$),re.add(ke)}),L.pop(),g=null,re},this.compileAsync=function(w,Z,oe=null){let re=this.compile(w,Z,oe);return new Promise($=>{function ke(){if(re.forEach(function(lt){ct.get(lt).currentProgram.isReady()&&re.delete(lt)}),re.size===0){$(w);return}setTimeout(ke,10)}Ue.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let Ki=null;function ls(w){Ki&&Ki(w)}function Bo(){Jn.stop()}function tc(){Jn.start()}let Jn=new xg;Jn.setAnimationLoop(ls),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(w){Ki=w,pe.setAnimationLoop(w),w===null?Jn.stop():Jn.start()},pe.addEventListener("sessionstart",Bo),pe.addEventListener("sessionend",tc),this.render=function(w,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(Z),Z=pe.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,Z,j),g=un.get(w,L.length),g.init(Z),L.push(g),vt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),be.setFromProjectionMatrix(vt),wt=this.localClippingEnabled,Ge=De.init(this.clippingPlanes,wt),x=mt.get(w,O.length),x.init(),O.push(x),pe.enabled===!0&&pe.isPresenting===!0){let ke=R.xr.getDepthSensingMesh();ke!==null&&Na(ke,Z,-1/0,R.sortObjects)}Na(w,Z,0,R.sortObjects),x.finish(),R.sortObjects===!0&&x.sort(Ze,Ye),Ce=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Ce&&Je.addToRenderList(x,w),this.info.render.frame++,Ge===!0&&De.beginShadows();let oe=g.state.shadowsArray;et.render(oe,w,Z),Ge===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=x.opaque,$=x.transmissive;if(g.setupLights(),Z.isArrayCamera){let ke=Z.cameras;if($.length>0)for(let lt=0,ut=ke.length;lt<ut;lt++){let _t=ke[lt];ic(re,$,w,_t)}Ce&&Je.render(w);for(let lt=0,ut=ke.length;lt<ut;lt++){let _t=ke[lt];nc(x,w,_t,_t.viewport)}}else $.length>0&&ic(re,$,w,Z),Ce&&Je.render(w),nc(x,w,Z);j!==null&&(P.updateMultisampleRenderTarget(j),P.updateRenderTargetMipmap(j)),w.isScene===!0&&w.onAfterRender(R,w,Z),On.resetDefaultState(),D=-1,T=null,L.pop(),L.length>0?(g=L[L.length-1],Ge===!0&&De.setGlobalState(R.clippingPlanes,g.state.camera)):g=null,O.pop(),O.length>0?x=O[O.length-1]:x=null};function Na(w,Z,oe,re){if(w.visible===!1)return;if(w.layers.test(Z.layers)){if(w.isGroup)oe=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Z);else if(w.isLight)g.pushLight(w),w.castShadow&&g.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||be.intersectsSprite(w)){re&&Vt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(vt);let lt=ye.update(w),ut=w.material;ut.visible&&x.push(w,lt,ut,oe,Vt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||be.intersectsObject(w))){let lt=ye.update(w),ut=w.material;if(re&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Vt.copy(w.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Vt.copy(lt.boundingSphere.center)),Vt.applyMatrix4(w.matrixWorld).applyMatrix4(vt)),Array.isArray(ut)){let _t=lt.groups;for(let Pt=0,Nt=_t.length;Pt<Nt;Pt++){let St=_t[Pt],cn=ut[St.materialIndex];cn&&cn.visible&&x.push(w,lt,cn,oe,Vt.z,St)}}else ut.visible&&x.push(w,lt,ut,oe,Vt.z,null)}}let ke=w.children;for(let lt=0,ut=ke.length;lt<ut;lt++)Na(ke[lt],Z,oe,re)}function nc(w,Z,oe,re){let $=w.opaque,ke=w.transmissive,lt=w.transparent;g.setupLightsView(oe),Ge===!0&&De.setGlobalState(R.clippingPlanes,oe),re&&Ve.viewport(I.copy(re)),$.length>0&&cs($,Z,oe),ke.length>0&&cs(ke,Z,oe),lt.length>0&&cs(lt,Z,oe),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function ic(w,Z,oe,re){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[re.id]===void 0&&(g.state.transmissionRenderTarget[re.id]=new _i(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?Zi:Qs,minFilter:Jr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:En.workingColorSpace}));let ke=g.state.transmissionRenderTarget[re.id],lt=re.viewport||I;ke.setSize(lt.z,lt.w);let ut=R.getRenderTarget();R.setRenderTarget(ke),R.getClearColor(de),Te=R.getClearAlpha(),Te<1&&R.setClearColor(16777215,.5),R.clear(),Ce&&Je.render(oe);let _t=R.toneMapping;R.toneMapping=_r;let Pt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),g.setupLightsView(re),Ge===!0&&De.setGlobalState(R.clippingPlanes,re),cs(w,oe,re),P.updateMultisampleRenderTarget(ke),P.updateRenderTargetMipmap(ke),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let St=0,cn=Z.length;St<cn;St++){let Pn=Z[St],di=Pn.object,Qn=Pn.geometry,pn=Pn.material,Lt=Pn.group;if(pn.side===Ti&&di.layers.test(re.layers)){let Fn=pn.side;pn.side=Bi,pn.needsUpdate=!0,er(di,oe,re,Qn,pn,Lt),pn.side=Fn,pn.needsUpdate=!0,Nt=!0}}Nt===!0&&(P.updateMultisampleRenderTarget(ke),P.updateRenderTargetMipmap(ke))}R.setRenderTarget(ut),R.setClearColor(de,Te),Pt!==void 0&&(re.viewport=Pt),R.toneMapping=_t}function cs(w,Z,oe){let re=Z.isScene===!0?Z.overrideMaterial:null;for(let $=0,ke=w.length;$<ke;$++){let lt=w[$],ut=lt.object,_t=lt.geometry,Pt=re===null?lt.material:re,Nt=lt.group;ut.layers.test(oe.layers)&&er(ut,Z,oe,_t,Pt,Nt)}}function er(w,Z,oe,re,$,ke){w.onBeforeRender(R,Z,oe,re,$,ke),w.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(R,Z,oe,re,w,ke),$.transparent===!0&&$.side===Ti&&$.forceSinglePass===!1?($.side=Bi,$.needsUpdate=!0,R.renderBufferDirect(oe,Z,re,$,w,ke),$.side=Ns,$.needsUpdate=!0,R.renderBufferDirect(oe,Z,re,$,w,ke),$.side=Ti):R.renderBufferDirect(oe,Z,re,$,w,ke),w.onAfterRender(R,Z,oe,re,$,ke)}function zn(w,Z,oe){Z.isScene!==!0&&(Z=Xt);let re=ct.get(w),$=g.state.lights,ke=g.state.shadowsArray,lt=$.state.version,ut=bt.getParameters(w,$.state,ke,Z,oe),_t=bt.getProgramCacheKey(ut),Pt=re.programs;re.environment=w.isMeshStandardMaterial?Z.environment:null,re.fog=Z.fog,re.envMap=(w.isMeshStandardMaterial?te:b).get(w.envMap||re.environment),re.envMapRotation=re.environment!==null&&w.envMap===null?Z.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",Qt),Pt=new Map,re.programs=Pt);let Nt=Pt.get(_t);if(Nt!==void 0){if(re.currentProgram===Nt&&re.lightsStateVersion===lt)return pt(w,ut),Nt}else ut.uniforms=bt.getUniforms(w),w.onBeforeCompile(ut,R),Nt=bt.acquireProgram(ut,_t),Pt.set(_t,Nt),re.uniforms=ut.uniforms;let St=re.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(St.clippingPlanes=De.uniform),pt(w,ut),re.needsLights=Oi(w),re.lightsStateVersion=lt,re.needsLights&&(St.ambientLightColor.value=$.state.ambient,St.lightProbe.value=$.state.probe,St.directionalLights.value=$.state.directional,St.directionalLightShadows.value=$.state.directionalShadow,St.spotLights.value=$.state.spot,St.spotLightShadows.value=$.state.spotShadow,St.rectAreaLights.value=$.state.rectArea,St.ltc_1.value=$.state.rectAreaLTC1,St.ltc_2.value=$.state.rectAreaLTC2,St.pointLights.value=$.state.point,St.pointLightShadows.value=$.state.pointShadow,St.hemisphereLights.value=$.state.hemi,St.directionalShadowMap.value=$.state.directionalShadowMap,St.directionalShadowMatrix.value=$.state.directionalShadowMatrix,St.spotShadowMap.value=$.state.spotShadowMap,St.spotLightMatrix.value=$.state.spotLightMatrix,St.spotLightMap.value=$.state.spotLightMap,St.pointShadowMap.value=$.state.pointShadowMap,St.pointShadowMatrix.value=$.state.pointShadowMatrix),re.currentProgram=Nt,re.uniformsList=null,Nt}function qt(w){if(w.uniformsList===null){let Z=w.currentProgram.getUniforms();w.uniformsList=Do.seqWithValue(Z.seq,w.uniforms)}return w.uniformsList}function pt(w,Z){let oe=ct.get(w);oe.outputColorSpace=Z.outputColorSpace,oe.batching=Z.batching,oe.batchingColor=Z.batchingColor,oe.instancing=Z.instancing,oe.instancingColor=Z.instancingColor,oe.instancingMorph=Z.instancingMorph,oe.skinning=Z.skinning,oe.morphTargets=Z.morphTargets,oe.morphNormals=Z.morphNormals,oe.morphColors=Z.morphColors,oe.morphTargetsCount=Z.morphTargetsCount,oe.numClippingPlanes=Z.numClippingPlanes,oe.numIntersection=Z.numClipIntersection,oe.vertexAlphas=Z.vertexAlphas,oe.vertexTangents=Z.vertexTangents,oe.toneMapping=Z.toneMapping}function Cs(w,Z,oe,re,$){Z.isScene!==!0&&(Z=Xt),P.resetTextureUnits();let ke=Z.fog,lt=re.isMeshStandardMaterial?Z.environment:null,ut=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ma,_t=(re.isMeshStandardMaterial?te:b).get(re.envMap||lt),Pt=re.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Nt=!!oe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),St=!!oe.morphAttributes.position,cn=!!oe.morphAttributes.normal,Pn=!!oe.morphAttributes.color,di=_r;re.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(di=R.toneMapping);let Qn=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,pn=Qn!==void 0?Qn.length:0,Lt=ct.get(re),Fn=g.state.lights;if(Ge===!0&&(wt===!0||w!==T)){let Mi=w===T&&re.id===D;De.setState(re,w,Mi)}let mn=!1;re.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Fn.state.version||Lt.outputColorSpace!==ut||$.isBatchedMesh&&Lt.batching===!1||!$.isBatchedMesh&&Lt.batching===!0||$.isBatchedMesh&&Lt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Lt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Lt.instancing===!1||!$.isInstancedMesh&&Lt.instancing===!0||$.isSkinnedMesh&&Lt.skinning===!1||!$.isSkinnedMesh&&Lt.skinning===!0||$.isInstancedMesh&&Lt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Lt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Lt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Lt.instancingMorph===!1&&$.morphTexture!==null||Lt.envMap!==_t||re.fog===!0&&Lt.fog!==ke||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==De.numPlanes||Lt.numIntersection!==De.numIntersection)||Lt.vertexAlphas!==Pt||Lt.vertexTangents!==Nt||Lt.morphTargets!==St||Lt.morphNormals!==cn||Lt.morphColors!==Pn||Lt.toneMapping!==di||Lt.morphTargetsCount!==pn)&&(mn=!0):(mn=!0,Lt.__version=re.version);let us=Lt.currentProgram;mn===!0&&(us=zn(re,Z,$));let tr=!1,Ci=!1,jn=!1,Be=us.getUniforms(),Zn=Lt.uniforms;if(Ve.useProgram(us.program)&&(tr=!0,Ci=!0,jn=!0),re.id!==D&&(D=re.id,Ci=!0),tr||T!==w){Ve.buffers.depth.getReversed()?(Fe.copy(w.projectionMatrix),V0(Fe),G0(Fe),Be.setValue(U,"projectionMatrix",Fe)):Be.setValue(U,"projectionMatrix",w.projectionMatrix),Be.setValue(U,"viewMatrix",w.matrixWorldInverse);let bi=Be.map.cameraPosition;bi!==void 0&&bi.setValue(U,Et.setFromMatrixPosition(w.matrixWorld)),$e.logarithmicDepthBuffer&&Be.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Be.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),T!==w&&(T=w,Ci=!0,jn=!0)}if($.isSkinnedMesh){Be.setOptional(U,$,"bindMatrix"),Be.setOptional(U,$,"bindMatrixInverse");let Mi=$.skeleton;Mi&&(Mi.boneTexture===null&&Mi.computeBoneTexture(),Be.setValue(U,"boneTexture",Mi.boneTexture,P))}$.isBatchedMesh&&(Be.setOptional(U,$,"batchingTexture"),Be.setValue(U,"batchingTexture",$._matricesTexture,P),Be.setOptional(U,$,"batchingIdTexture"),Be.setValue(U,"batchingIdTexture",$._indirectTexture,P),Be.setOptional(U,$,"batchingColorTexture"),$._colorsTexture!==null&&Be.setValue(U,"batchingColorTexture",$._colorsTexture,P));let $i=oe.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&zt.update($,oe,us),(Ci||Lt.receiveShadow!==$.receiveShadow)&&(Lt.receiveShadow=$.receiveShadow,Be.setValue(U,"receiveShadow",$.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Zn.envMap.value=_t,Zn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Z.environment!==null&&(Zn.envMapIntensity.value=Z.environmentIntensity),Ci&&(Be.setValue(U,"toneMappingExposure",R.toneMappingExposure),Lt.needsLights&&fi(Zn,jn),ke&&re.fog===!0&&qe.refreshFogUniforms(Zn,ke),qe.refreshMaterialUniforms(Zn,re,le,ze,g.state.transmissionRenderTarget[w.id]),Do.upload(U,qt(Lt),Zn,P)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Do.upload(U,qt(Lt),Zn,P),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Be.setValue(U,"center",$.center),Be.setValue(U,"modelViewMatrix",$.modelViewMatrix),Be.setValue(U,"normalMatrix",$.normalMatrix),Be.setValue(U,"modelMatrix",$.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Mi=re.uniformsGroups;for(let bi=0,Oa=Mi.length;bi<Oa;bi++){let Ps=Mi[bi];V.update(Ps,us),V.bind(Ps,us)}}return us}function fi(w,Z){w.ambientLightColor.needsUpdate=Z,w.lightProbe.needsUpdate=Z,w.directionalLights.needsUpdate=Z,w.directionalLightShadows.needsUpdate=Z,w.pointLights.needsUpdate=Z,w.pointLightShadows.needsUpdate=Z,w.spotLights.needsUpdate=Z,w.spotLightShadows.needsUpdate=Z,w.rectAreaLights.needsUpdate=Z,w.hemisphereLights.needsUpdate=Z}function Oi(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,Z,oe){ct.get(w.texture).__webglTexture=Z,ct.get(w.depthTexture).__webglTexture=oe;let re=ct.get(w);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=oe===void 0,re.__autoAllocateDepthBuffer||Ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,Z){let oe=ct.get(w);oe.__webglFramebuffer=Z,oe.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(w,Z=0,oe=0){j=w,H=Z,G=oe;let re=!0,$=null,ke=!1,lt=!1;if(w){let _t=ct.get(w);if(_t.__useDefaultFramebuffer!==void 0)Ve.bindFramebuffer(U.FRAMEBUFFER,null),re=!1;else if(_t.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(_t.__hasExternalTextures)P.rebindTextures(w,ct.get(w.texture).__webglTexture,ct.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let St=w.depthTexture;if(_t.__boundDepthTexture!==St){if(St!==null&&ct.has(St)&&(w.width!==St.image.width||w.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}let Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(lt=!0);let Nt=ct.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[Z])?$=Nt[Z][oe]:$=Nt[Z],ke=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?$=ct.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?$=Nt[oe]:$=Nt,I.copy(w.viewport),Me.copy(w.scissor),he=w.scissorTest}else I.copy(xt).multiplyScalar(le).floor(),Me.copy(tn).multiplyScalar(le).floor(),he=Rn;if(Ve.bindFramebuffer(U.FRAMEBUFFER,$)&&re&&Ve.drawBuffers(w,$),Ve.viewport(I),Ve.scissor(Me),Ve.setScissorTest(he),ke){let _t=ct.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t.__webglTexture,oe)}else if(lt){let _t=ct.get(w.texture),Pt=Z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,_t.__webglTexture,oe||0,Pt)}D=-1},this.readRenderTargetPixels=function(w,Z,oe,re,$,ke,lt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(ut=ut[lt]),ut){Ve.bindFramebuffer(U.FRAMEBUFFER,ut);try{let _t=w.texture,Pt=_t.format,Nt=_t.type;if(!$e.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$e.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=w.width-re&&oe>=0&&oe<=w.height-$&&U.readPixels(Z,oe,re,$,sn.convert(Pt),sn.convert(Nt),ke)}finally{let _t=j!==null?ct.get(j).__webglFramebuffer:null;Ve.bindFramebuffer(U.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(w,Z,oe,re,$,ke,lt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(ut=ut[lt]),ut){let _t=w.texture,Pt=_t.format,Nt=_t.type;if(!$e.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$e.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=w.width-re&&oe>=0&&oe<=w.height-$){Ve.bindFramebuffer(U.FRAMEBUFFER,ut);let St=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.bufferData(U.PIXEL_PACK_BUFFER,ke.byteLength,U.STREAM_READ),U.readPixels(Z,oe,re,$,sn.convert(Pt),sn.convert(Nt),0);let cn=j!==null?ct.get(j).__webglFramebuffer:null;Ve.bindFramebuffer(U.FRAMEBUFFER,cn);let Pn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await H0(U,Pn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ke),U.deleteBuffer(St),U.deleteSync(Pn),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,Z=null,oe=0){w.isTexture!==!0&&(Pa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,w=arguments[1]);let re=Math.pow(2,-oe),$=Math.floor(w.image.width*re),ke=Math.floor(w.image.height*re),lt=Z!==null?Z.x:0,ut=Z!==null?Z.y:0;P.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,oe,0,0,lt,ut,$,ke),Ve.unbindTexture()};let ea=U.createFramebuffer(),Ba=U.createFramebuffer();this.copyTextureToTexture=function(w,Z,oe=null,re=null,$=0,ke=null){w.isTexture!==!0&&(Pa("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,w=arguments[1],Z=arguments[2],ke=arguments[3]||0,oe=null),ke===null&&($!==0?(Pa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ke=$,$=0):ke=0);let lt,ut,_t,Pt,Nt,St,cn,Pn,di,Qn=w.isCompressedTexture?w.mipmaps[ke]:w.image;if(oe!==null)lt=oe.max.x-oe.min.x,ut=oe.max.y-oe.min.y,_t=oe.isBox3?oe.max.z-oe.min.z:1,Pt=oe.min.x,Nt=oe.min.y,St=oe.isBox3?oe.min.z:0;else{let $i=Math.pow(2,-$);lt=Math.floor(Qn.width*$i),ut=Math.floor(Qn.height*$i),w.isDataArrayTexture?_t=Qn.depth:w.isData3DTexture?_t=Math.floor(Qn.depth*$i):_t=1,Pt=0,Nt=0,St=0}re!==null?(cn=re.x,Pn=re.y,di=re.z):(cn=0,Pn=0,di=0);let pn=sn.convert(Z.format),Lt=sn.convert(Z.type),Fn;Z.isData3DTexture?(P.setTexture3D(Z,0),Fn=U.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(P.setTexture2DArray(Z,0),Fn=U.TEXTURE_2D_ARRAY):(P.setTexture2D(Z,0),Fn=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Z.unpackAlignment);let mn=U.getParameter(U.UNPACK_ROW_LENGTH),us=U.getParameter(U.UNPACK_IMAGE_HEIGHT),tr=U.getParameter(U.UNPACK_SKIP_PIXELS),Ci=U.getParameter(U.UNPACK_SKIP_ROWS),jn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Qn.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qn.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Pt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Nt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,St);let Be=w.isDataArrayTexture||w.isData3DTexture,Zn=Z.isDataArrayTexture||Z.isData3DTexture;if(w.isDepthTexture){let $i=ct.get(w),Mi=ct.get(Z),bi=ct.get($i.__renderTarget),Oa=ct.get(Mi.__renderTarget);Ve.bindFramebuffer(U.READ_FRAMEBUFFER,bi.__webglFramebuffer),Ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,Oa.__webglFramebuffer);for(let Ps=0;Ps<_t;Ps++)Be&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ct.get(w).__webglTexture,$,St+Ps),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ct.get(Z).__webglTexture,ke,di+Ps)),U.blitFramebuffer(Pt,Nt,lt,ut,cn,Pn,lt,ut,U.DEPTH_BUFFER_BIT,U.NEAREST);Ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||ct.has(w)){let $i=ct.get(w),Mi=ct.get(Z);Ve.bindFramebuffer(U.READ_FRAMEBUFFER,ea),Ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ba);for(let bi=0;bi<_t;bi++)Be?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$i.__webglTexture,$,St+bi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$i.__webglTexture,$),Zn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mi.__webglTexture,ke,di+bi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mi.__webglTexture,ke),$!==0?U.blitFramebuffer(Pt,Nt,lt,ut,cn,Pn,lt,ut,U.COLOR_BUFFER_BIT,U.NEAREST):Zn?U.copyTexSubImage3D(Fn,ke,cn,Pn,di+bi,Pt,Nt,lt,ut):U.copyTexSubImage2D(Fn,ke,cn,Pn,Pt,Nt,lt,ut);Ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Zn?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Fn,ke,cn,Pn,di,lt,ut,_t,pn,Lt,Qn.data):Z.isCompressedArrayTexture?U.compressedTexSubImage3D(Fn,ke,cn,Pn,di,lt,ut,_t,pn,Qn.data):U.texSubImage3D(Fn,ke,cn,Pn,di,lt,ut,_t,pn,Lt,Qn):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ke,cn,Pn,lt,ut,pn,Lt,Qn.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ke,cn,Pn,Qn.width,Qn.height,pn,Qn.data):U.texSubImage2D(U.TEXTURE_2D,ke,cn,Pn,lt,ut,pn,Lt,Qn);U.pixelStorei(U.UNPACK_ROW_LENGTH,mn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,us),U.pixelStorei(U.UNPACK_SKIP_PIXELS,tr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ci),U.pixelStorei(U.UNPACK_SKIP_IMAGES,jn),ke===0&&Z.generateMipmaps&&U.generateMipmap(Fn),Ve.unbindTexture()},this.copyTextureToTexture3D=function(w,Z,oe=null,re=null,$=0){return w.isTexture!==!0&&(Pa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,re=arguments[1]||null,w=arguments[2],Z=arguments[3],$=arguments[4]||0),Pa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,Z,oe,re,$)},this.initRenderTarget=function(w){ct.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),Ve.unbindTexture()},this.resetState=function(){H=0,G=0,j=null,Ve.reset(),On.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ks}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=En._getDrawingBufferColorSpace(e),t.unpackColorSpace=En._getUnpackColorSpace()}};var Hh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ys=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},db=new Ao(-1,1,1,-1,0,1),gp=class extends Gn{constructor(){super(),this.setAttribute("position",new $n([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $n([0,2,0,0,2,0],2))}},pb=new gp,jr=class{constructor(e){this._mesh=new In(pb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,db)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Fo=class extends ys{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Mr.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new jr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ec=class extends ys{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Vh=class extends ys{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Gh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new He);this._width=n.width,this._height=n.height,t=new _i(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fo(Hh),this.copyPass.material.blending=Bs,this.clock=new Ta}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ec!==void 0&&(a instanceof ec?n=!0:a instanceof Vh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new He);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Wh=class extends ys{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new nn}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Sg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new nn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var No=class i extends ys{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new He(e.x,e.y):new He(256,256),this.clearColor=new nn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _i(r,a,{type:Zi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){let p=new _i(r,a,{type:Zi});p.texture.name="UnrealBloomPass.h"+m,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new _i(r,a,{type:Zi});f.texture.name="UnrealBloomPass.v"+m,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Sg;this.highPassUniforms=Mr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new He(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Hh;this.copyUniforms=Mr.clone(h.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:$r,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new nn,this.oldClearAlpha=1,this.basic=new Sa,this.fsQuad=new jr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new He(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new an({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new He(.5,.5)},direction:{value:new He(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};No.BlurDirectionX=new He(1,0);No.BlurDirectionY=new He(0,1);var wg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var qh=class extends ys{constructor(){super();let e=wg;this.uniforms=Mr.clone(e.uniforms),this.material=new Hl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new jr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},En.getTransfer(this._outputColorSpace)===Un&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Yu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ku?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$u?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ju?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ro&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=X,h=(c,d,v)=>new u(c,d,v),m=Math.PI*2,p=(c,d,v)=>Math.min(v,Math.max(d,c)),f=(c,d,v)=>{let _=p((v-c)/(d-c),0,1);return _*_*(3-2*_)},y=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),E=()=>{let c=0;for(let d=0;d<4;d++)c+=y();return(c-2)*.87},x=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new nn().setRGB(c[0],c[1],c[2],Fi));function g(c,d){c=p(c,0,1)*6;let v=Math.min(5,Math.floor(c));return(d||new nn).copy(x[v]).lerp(x[v+1],c-v)}let O=new nn(1,.97,.92),L=c=>1.47+.15*c,R=1.05,q={x:0,z:.34};function H(c){let d=[];for(let v=0;v<3;v++){let _=c+v*m/3;d.push([q.x+R*Math.cos(_),q.z+R*Math.sin(_)])}return d}function G(c,d,v,_,C,k){let W=-(c*v+d*_),z=C/k,ne=1-z*z*(1-W*W);if(ne<0)return null;let ie=z*W-Math.sqrt(ne);return[z*c+ie*v,z*d+ie*_]}function j(c,d){let v=H(c),_=-50,C=0,k=1,W=0,z=!1,ne=[];for(let ie=0;ie<6;ie++){let ae=null;for(let ve=0;ve<3;ve++){let ge=v[ve],Ae=v[(ve+1)%3],Oe=Ae[0]-ge[0],ht=Ae[1]-ge[1],At=k*ht-W*Oe;if(Math.abs(At)<1e-9)continue;let ft=((ge[0]-_)*ht-(ge[1]-C)*Oe)/At,jt=((ge[0]-_)*W-(ge[1]-C)*k)/At;if(ft>1e-6&&jt>=0&&jt<=1&&(!ae||ft<ae.t)){let st=ht,Qe=-Oe,Rt=Math.hypot(st,Qe);st/=Rt,Qe/=Rt;let dn=(ge[0]+Ae[0])/2-q.x,Nn=(ge[1]+Ae[1])/2-q.z;st*dn+Qe*Nn<0&&(st=-st,Qe=-Qe),ae={t:ft,nx:st,nz:Qe,s:jt,k:ve}}}if(!ae)return null;if(_+=k*ae.t,C+=W*ae.t,ne.push([_,C,ae.s,ae.k]),z){let ve=G(k,W,-ae.nx,-ae.nz,d,1);if(ve)return{ein:ne[0],aus:[_,C],d:ve};let ge=k*ae.nx+W*ae.nz;k-=2*ge*ae.nx,W-=2*ge*ae.nz}else{let ve=G(k,W,ae.nx,ae.nz,1,d);if(!ve)return null;k=ve[0],W=ve[1],z=!0}}return null}let D=0,T=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let d=j(c,L(.5));if(!d)continue;let v=Math.atan2(d.d[1],d.d[0]);v>.2&&v<T&&d.ein[2]>.3&&d.ein[2]<.7&&(T=v,D=c)}let I={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},Me=c=>p((c-I.geburt[0])/(I.geburt[1]-I.geburt[0]),0,1),he=I.bruch,de=I.ideen[1]+8e-4,Te={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},J=7,ze=l?.4:.25,le=-22,Ze=[28,45],Ye=60,xt=-18.5,tn=-4.6,Rn=-8.6,be=3.6,Ge=1.1,wt=c=>be*(1-.93*f(Rn,tn,c)),Fe=le+.8,vt=xt-.75,Et=vt+.3,Vt=2.6,Xt=8,Ce=1.26,Ne=l?1.4:1.9,U=.55,Tt=Et+Vt+2.45,Ue=c=>Tt+c*Ce,$e=8.6,Ve=1,Gt=.35,ct=1.5,P=9.4,b=1,te=P+(J-1)*b,_e=c=>$e+(c-3)*Ve,Le=c=>ct*(c-3)*(c-3)/9,ye=c=>2*ct*(c-3)/(9*Ve),bt=c=>P+c*b,qe=Math.ceil(Ye/ze)+1,mt=Math.ceil((te+2)/ze)+1,un=c=>c/(J-1),De=[];for(let c=0;c<J;c++)De.push(j(D,L(un(c))));let et=De[0].ein[0],Je=[{s:Ze[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:Ze[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Je.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=g(c.u)});let zt=new Float32Array(J),dt=l?te+1.05:te+.15;function xn(c,d,v){let _=Je[c];return d!==_.leit?0:c===Je.length-1?1-f(_.unten_s+.6,_.unten_s+3,v):1}let sn=h(),On=h(),V=[0,0,0,0];function tt(c,d,v){let _=d.d[1]/d.d[0],C=d.aus[1],k=d.aus[0],W=_e(c),z=bt(c),ne=2*(k+(W-C)/_)-z,ie=Math.max(z-ne,.5),ae=p((v-ne)/ie,0,1);return v<=ne?(V[0]=C+_*(v-k),V[1]=_):v>=z?(V[0]=W,V[1]=0):(V[0]=C+_*(ne-k)+_*(v-ne-ie*ae*ae*ae*(1-.5*ae)),V[1]=_*(1-ae*ae*(3-2*ae))),V[2]=ae,V[3]=Le(c)*f(ne,z+1.5,v),V}function pe(c,d,v,_,C){let k=v[c],W=f(1.5,6,d),z=(k.aus[0]+k.d[0]*d)*(1-W)+d*W,ne=tt(c,k,z),ie=ne[0],ae=ne[1],ve=ne[2],ge=ne[3],Ae=c===3?0:ge/Le(c);_.set(ie,-z,ge),C.set(1,ae,ye(c)*Ae+.42*Math.sin(Math.PI*ve)).normalize();let Oe=c<J-1?c+1:c-1;ne=tt(Oe,v[Oe],z);let ht=Math.max(.012,Math.hypot(ne[0]-ie,ne[3]-ge)/Math.sqrt(1+ae*ae)*.52),At=Math.min(ht,Gt)*(1+(c===Je[0].leit?.78:.55)*zt[c]*f(P-1.2,P-.2,d)),ft=1-f(.8,1.15,ht/Gt);for(let Qe=0;Qe<Je.length;Qe++){let Rt=Je[Qe],dn=Qe===Je.length-1;if(d<Rt.oben_s-7||!dn&&d>Rt.unten_s+6.4)continue;let Nn=f(Rt.oben_s-7,Rt.oben_s-.8,d)*(dn?1:1-f(Rt.unten_s+.8,Rt.unten_s+6.4,d)),rt=0,_n=0;for(let we=0;we<J;we++){let Wt=1+1.4*xn(Qe,we,d);rt+=Wt,we<c&&(_n+=Wt)}let en=1+1.4*xn(Qe,c,d);sn.set($e+((_n+en/2)/rt-.5)*Rt.b,-d,-.06),_.lerp(sn,Nn),On.set(1,0,0),C.lerp(On,Nn).normalize(),At+=(en/rt*Rt.b/2*1.02-At)*Nn,ft=Math.max(ft,Nn)}let jt=Je[1].unten_s+.8,st=p((d-jt)/(Ye-.15-jt),0,1);return st>0&&(_.x+=($e-_.x)*st,_.z*=1-st,At=Math.max(.012,At*(1-st)*(1+1.8*st))),[At,ft]}let Ee=new Float32Array(qe*J*4),nt=new Float32Array(qe*J*4),it=h(),Qt=h(),Hn=De;function vi(c,d){Hn=c;for(let v=0;v<J;v++)for(let _=0;_<d;_++){let C=pe(v,_*ze,c,it,Qt),k=(v*qe+_)*4;Ee[k]=it.x,Ee[k+1]=it.y,Ee[k+2]=it.z,Ee[k+3]=C[0],nt[k]=Qt.x,nt[k+1]=Qt.y,nt[k+2]=Qt.z,nt[k+3]=C[1]}}vi(De,qe);function Cn(c){let d=new So(c,qe,J,os,As);return d.minFilter=d.magFilter=Xi,d.needsUpdate=!0,d}let Ki=Cn(Ee),ls=Cn(nt),Bo=!1;function tc(c,d){let[v,_]=Je,C=1-Math.exp(-d*7),k=[f(dt,dt+.6,c)*(1-f(v.unten_s+2,v.unten_s+4,c)),f(v.unten_s+5.15,v.unten_s+5.75,c)*(1-f(_.unten_s+2,_.unten_s+4,c))],W=!1;[v.leit,_.leit].forEach((z,ne)=>{let ie=zt[z]+(k[ne]-zt[z])*C;Math.abs(k[ne]-ie)<.002&&(ie=k[ne]),ie!==zt[z]&&(zt[z]=ie,W=!0)}),pt.uLeitA.value=zt[v.leit],pt.uLeitB.value=zt[_.leit],(W||!Bo)&&(Bo=!0,vi(Hn,qe),Ki.needsUpdate=!0,ls.needsUpdate=!0)}let Jn=new zh({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Na=window.devicePixelRatio||1,nc=Math.min(Na,l?1.5:2),ic=Math.min(Na,l?1:1.25),cs=(function(){let c=[nc];[1.5,1.25,1].forEach(_=>{_<c[c.length-1]-.01&&_>=ic-.01&&c.push(_)});let d=c.map(_=>({pr:_,schein:1,menge:1})),v=c[c.length-1];return d.push({pr:v,schein:.62,menge:1},{pr:v,schein:.62,menge:.55}),d})(),er=1;Jn.setPixelRatio(cs[0].pr),Jn.setClearColor(0,1);let zn=new Al,qt=new qi(45,1,.05,300),pt={uFront:{value:le},uZeit:{value:0},uMaus:{value:new He(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:x},tC:{value:Ki},tB:{value:ls},uWelle0:{value:new Bn(0,0,0,-99)},uWelle1:{value:new Bn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new Bn(0,22,0,0)},uStrahlL:{value:new Bn(0,0,0,0)},uRingL:{value:new Bn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},Cs=(c,d)=>{let v={};return c.forEach(_=>{v[_]=pt[_]}),Object.assign(v,d||{})},fi={blending:$r,depthWrite:!1,depthTest:!1,transparent:!0},Oi=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,ea=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Ba=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,w=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,Z=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${qe}.0; const float NB = ${J}.0; const float DS = ${ze.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Je[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Je[1].leit}.0))) * uLeitB) * smoothstep(${(P-1.2).toFixed(2)}, ${(P-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(P-1.2).toFixed(2)}, ${(P-.2).toFixed(2)}, s); }`;(function(){let c=J*qe*2,d=new Float32Array(c),v=new Float32Array(c),_=new Float32Array(c),C=[];for(let st=0,Qe=0;st<J;st++)for(let Rt=0;Rt<qe;Rt++)for(let dn=0;dn<2;dn++,Qe++)d[Qe]=Rt*ze,v[Qe]=dn?1:-1,_[Qe]=st;for(let st=0;st<J;st++)for(let Qe=0;Qe<qe-1;Qe++){let Rt=(st*qe+Qe)*2;C.push(Rt,Rt+1,Rt+2,Rt+1,Rt+3,Rt+2)}let k=new Gn;k.setAttribute("position",new Ht(new Float32Array(c*3),3)),k.setAttribute("aS",new Ht(d,1)),k.setAttribute("aU",new Ht(v,1)),k.setAttribute("aI",new Ht(_,1)),k.setIndex(C);let W=new In(k,new an(Object.assign({side:Ti,uniforms:Cs(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:Oi+ea+Z+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Oi+`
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
          gl_FragColor = vec4(c, 1.0); }`},fi)));W.frustumCulled=!1,W.renderOrder=3,zn.add(W),pt.bandHell=W.material.uniforms.uHell;let z=l?900:2600,ne=z*2,ie=new Float32Array(ne),ae=new Float32Array(ne),ve=new Float32Array(ne),ge=new Float32Array(ne),Ae=new Float32Array(ne),Oe=new Float32Array(ne);for(let st=0;st<z;st++){let Qe=Math.floor(y()*J),Rt=y()*Ye,dn=(y()*2-1)*.95,Nn=1.6+y()*3.4,rt=y()*100;for(let _n=0;_n<2;_n++){let en=st*2+_n;ie[en]=Qe,ae[en]=Rt,ve[en]=dn,ge[en]=Nn,Ae[en]=rt,Oe[en]=_n}}let ht=new Gn;ht.setAttribute("position",new Ht(new Float32Array(ne*3),3)),[["aI",ie],["aS0",ae],["aU",ve],["aV",ge],["aK",Ae],["aEnde",Oe]].forEach(st=>ht.setAttribute(st[0],new Ht(st[1],1)));let At=st=>new an(Object.assign({uniforms:Cs(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Oi+ea+Z+Ba+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Ye.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${st?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:st?w+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},fi)),ft=new xr(ht,At(!1)),jt=new Zr(ht,At(!0));ft.frustumCulled=jt.frustumCulled=!1,ft.renderOrder=jt.renderOrder=4,zn.add(ft,jt),pt.flussGroesse=jt.material.uniforms.uGroesse})();let oe=(function(){let c=l?240:420,d=c*2,v=new Float32Array(d),_=new Float32Array(d),C=[],k=Et-.3,W=et+.02;for(let ae=0;ae<c;ae++)for(let ve=0;ve<2;ve++)v[ae*2+ve]=k+(W-k)*ae/(c-1),_[ae*2+ve]=ve?1:-1;for(let ae=0;ae<c-1;ae++){let ve=ae*2;C.push(ve,ve+1,ve+2,ve+1,ve+3,ve+2)}let z=new Gn;z.setAttribute("position",new Ht(new Float32Array(d*3),3)),z.setAttribute("aS",new Ht(v,1)),z.setAttribute("aSeite",new Ht(_,1)),z.setIndex(C);let ne=[];for(let ae=0;ae<Xt;ae++)ne.push(new Bn(99,0,99,0));let ie=new In(z,new an(Object.assign({side:Ti,uniforms:Cs(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:ne}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Oi+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Xt}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Xt}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(Et-.06).toFixed(3)}, ${(Et+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},fi)));return ie.frustumCulled=!1,ie.renderOrder=6,ie.visible=!1,zn.add(ie),ie})(),re=.46,$=h(1,0,0),ke=h(0,Math.sin(re),-Math.cos(re)),lt=h(0,Math.cos(re),Math.sin(re)),ut=l?.7:1.02,_t=.085,Pt=new In(new as(2*ut+1.8,2*ut+1.8),new an(Object.assign({side:Ti,uniforms:{uZeit:pt.uZeit,uR:{value:ut},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:ut+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Oi+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},fi)));Pt.rotation.x=-Math.PI/2+re,Pt.renderOrder=5,Pt.frustumCulled=!1,Pt.visible=!1,zn.add(Pt);let Nt=new In(new as(1,1),new an(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},fi)));Nt.renderOrder=11,Nt.frustumCulled=!1,Nt.visible=!1,zn.add(Nt);let St=new In(new as(16,16),new an(Object.assign({side:Ti,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},fi)));St.rotation.x=-Math.PI/2+re,St.renderOrder=8,St.frustumCulled=!1,St.visible=!1,zn.add(St);let cn=Te.linie.map((c,d)=>({text:c,j:d,seite:d%2?-1:1,p:[h(),h(),h(),h()],z:new Bn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Pn=(function(){let c=l?56:90,d=Xt*c*2,v=new Float32Array(d),_=new Float32Array(d),C=new Float32Array(d),k=[];for(let ie=0,ae=0;ie<Xt;ie++)for(let ve=0;ve<c;ve++)for(let ge=0;ge<2;ge++,ae++)v[ae]=ie,_[ae]=ve/(c-1),C[ae]=ge?1:-1;for(let ie=0;ie<Xt;ie++)for(let ae=0;ae<c-1;ae++){let ve=(ie*c+ae)*2;k.push(ve,ve+1,ve+2,ve+1,ve+3,ve+2)}let W=new Gn;W.setAttribute("position",new Ht(new Float32Array(d*3),3)),W.setAttribute("aJ",new Ht(v,1)),W.setAttribute("aT",new Ht(_,1)),W.setAttribute("aSeite",new Ht(C,1)),W.setIndex(k);let z=ie=>cn.map(ae=>ae.p[ie]),ne=new In(W,new an(Object.assign({side:Ti,uniforms:Cs(["uFront","uZeit"],{uP0:{value:z(0)},uP1:{value:z(1)},uP2:{value:z(2)},uP3:{value:z(3)},uZ:{value:cn.map(ie=>ie.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${Xt}]; uniform vec3 uP1[${Xt}]; uniform vec3 uP2[${Xt}]; uniform vec3 uP3[${Xt}]; uniform vec4 uZ[${Xt}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Oi+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},fi)));return ne.frustumCulled=!1,ne.renderOrder=6,ne.visible=!1,zn.add(ne),ne})();function di(c,d,v){let _=1-d,[C,k,W,z]=c.p;return v.set(_*_*_*C.x+3*_*_*d*k.x+3*_*d*d*W.x+d*d*d*z.x,_*_*_*C.y+3*_*_*d*k.y+3*_*d*d*W.y+d*d*d*z.y,_*_*_*C.z+3*_*_*d*k.z+3*_*d*d*W.z+d*d*d*z.z)}function Qn(c){cn.forEach(function(d,v){let _=Ue(v),C=(c?.98:1.5)+(c?.1:.2)*(v*7%3)/2,k=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][v]*(c?.45:1),W=(c?1.75:2.05)+.14*(v*5%3),[z,ne,ie,ae]=d.p;ae.set(0,-(_-U),0),z.set(d.seite*C,ae.y+W,k),ne.set(z.x*.42,z.y-.22,z.z*.42),ie.copy(ae),ie.y+=.95})}let pn=Zh();pn.visible=!1;let Lt=l?8:16,Fn=14,mn=(function(){let c=Lt*(Fn+1)*2,d=new Float32Array(c*3),v=new Float32Array(c*3),_=new Float32Array(c),C=new Float32Array(c),k=new Float32Array(c),W=new Float32Array(c),z=[];for(let ve=0;ve<Lt;ve++)for(let ge=0;ge<=Fn;ge++)for(let Ae=0;Ae<2;Ae++){let Oe=(ve*(Fn+1)+ge)*2+Ae;_[Oe]=Ae?1:-1,C[Oe]=ge/Fn}for(let ve=0;ve<Lt;ve++)for(let ge=0;ge<Fn;ge++){let Ae=(ve*(Fn+1)+ge)*2;z.push(Ae,Ae+1,Ae+2,Ae+1,Ae+3,Ae+2)}let ne=new Gn;ne.setAttribute("position",new Ht(d,3).setUsage(Rs)),ne.setAttribute("aTan",new Ht(v,3).setUsage(Rs)),ne.setAttribute("aSeite",new Ht(_,1)),ne.setAttribute("aK",new Ht(C,1)),ne.setAttribute("aA",new Ht(k,1).setUsage(Rs)),ne.setAttribute("aB",new Ht(W,1).setUsage(Rs)),ne.setIndex(z);let ie=new In(ne,new an(Object.assign({side:Ti,uniforms:Cs(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},fi)));ie.frustumCulled=!1,ie.renderOrder=7,ie.visible=!1,zn.add(ie);let ae=[];for(let ve=Lt-1;ve>=0;ve--)ae.push(ve);return{m:ie,g:ne,pos:d,tan:v,aa:k,bb:W,frei:ae}})();function us(){return mn.frei.length?mn.frei.pop():-1}function tr(c){c.schweif>=0&&(mn.frei.push(c.schweif),c.schweif=-1)}let Ci=[-1,-.9,1.5,1.6],jn=l?88:156,Be=[],Zn=new Gn,$i=new Float32Array(jn*6),Mi=new Float32Array(jn*2),bi=new Float32Array(jn*2),Oa=new Float32Array(jn*2),Ps=new Float32Array(jn*2);(function(){let c=Te.ideen,d=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],v=[.24,.36,.48,.9],_=0,C=0;for(let W=0;W<jn;W++){let z=(W+y()*.8)/jn,ne=!1,ie=z<.55?.26+.58*z/.55:.84+.145*(z-.55)/.45,ae,ve,ge;if(ne)ae=d[W][0],ve=d[W][1],ge=d[W][2];else{let _n=y()*m,en=(.55+.45*y())*(.85+.75*ie);ae=Math.cos(_n)*en*(l?1:1.3),ve=Math.sin(_n)*en*(l?1.5:1),ve<.12&&(ve=.12+(.12-ve)*.7),ge=E()*1}let Ae=ie-.25*y()*y(),Oe=y()*m,ht=Math.acos(y()*2-1),At=(l?1.3:1.75)+Math.pow(y(),.8)*(l?1.25:2.15),ft=h(Math.sin(ht)*Math.cos(Oe)*At*(l?.85:1.25),Math.cos(ht)*At,Math.sin(ht)*Math.sin(Oe)*At);ft.y<0?ft.y*=.4:l&&(ft.y*=1.4);let jt="",st=ie>.84?.1+.04*y():.14+.04*y(),Qe=y()*100,Rt=y(),dn=Math.pow(y(),2.6),Nn=.62+.45*Rt+1*dn,rt=.42+1.9*dn;Be.push({g:ie,auf:Math.max(0,ie-Ae),reise:st,ab:h(ae,ve,ge),heim:h(),weit:ft,k:Qe,gr:Nn,hell:rt,text:jt,versteckt:!ne,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Oa[W*2+1]=1}Be.forEach(function(W){let z=W.k*.6180339%1;W.geb=p(Math.min(.74*z,.06+1.5*(W.g-W.reise)-.1),0,.74)}),Zn.setAttribute("position",new Ht($i,3).setUsage(Rs)),Zn.setAttribute("aA",new Ht(Mi,1).setUsage(Rs)),Zn.setAttribute("aG",new Ht(bi,1)),Zn.setAttribute("aEnde",new Ht(Oa,1)),Zn.setAttribute("aS",new Ht(Ps,1).setUsage(Rs));for(let W=0;W<jn;W++)bi[W*2]=bi[W*2+1]=Be[W].gr;let k=new Float32Array(jn*2);for(let W=0;W<jn;W++)k[W*2]=k[W*2+1]=Be[W].k;Zn.setAttribute("aK",new Ht(k,1))})();let Xh=(function(){let c=_=>new an(Object.assign({uniforms:Cs(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Oi+ea+Ba+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${_?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${_?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:_?w+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},fi)),d=new Zr(Zn,c(!0)),v=new xr(Zn,c(!1));return d.frustumCulled=v.frustumCulled=!1,d.renderOrder=v.renderOrder=7,zn.add(d,v),pt.ideenGroesse=d.material.uniforms.uGroesse,{punkte:d,striche:v}})(),za=(function(){let c=l?3200:8200,d=new Float32Array(c*3),v=new Float32Array(c),_=new Float32Array(c),C=new Float32Array(c);for(let ae=0;ae<c;ae++){let ve=le-12+y()*(Ye-le+26),ge=ve<3,Ae=(ge?5.2:5)+Math.pow(y(),.65)*17,Oe=y()*m;ge&&Math.sin(Oe)*Ae>1.2&&(Oe=-Oe),d.set([Math.cos(Oe)*Ae+$e*f(1,9,ve),-ve,Math.sin(Oe)*Ae],ae*3),v[ae]=y()*100,_[ae]=(.2+y()*.42)*(1+1.6*f(0,Ye,ve)),C[ae]=ve<0?0:f(0,20,ve)*(y()<.55?1:0)}let k=new Gn;k.setAttribute("position",new Ht(d,3)),k.setAttribute("aK",new Ht(v,1)),k.setAttribute("aH",new Ht(_,1)),k.setAttribute("aF",new Ht(C,1));let W={value:1},z=()=>{let ae=new Zr(k,new an(Object.assign({uniforms:Cs(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:W,uDa:{value:1}}),vertexShader:Oi+ea+Ba+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:w+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},fi)));return ae.frustumCulled=!1,ae.renderOrder=1,zn.add(ae),ae},ne=z(),ie=z();return ie.visible=!1,pt.leereGroesse=W,{a:ne,b:ie}})(),Oo=(function(){let c=l?1300:3400,d=l?8:20,v=l?260:620,_=c+d+v,C=new Float32Array(_*3),k=new Float32Array(_),W=new Float32Array(_),z=new Float32Array(_);for(let Ae=0;Ae<c;Ae++){let Oe=y()<.2,ht=Oe?le-5+y()*(Et+5-le+5):le-3+y()*(et+.5-le+3),At=Oe?3.8+y()*5.4:.3+3.3*y(),ft=y()*m,jt=Math.cos(ft)*At,st=Math.sin(ft)*At;st>.8&&Math.abs(jt)<2.4&&(st=-st),C.set([jt,-ht,st],Ae*3),k[Ae]=y()*100,W[Ae]=.35+.9*Math.pow(y(),2.2)}{let Ae=(ht,At)=>{let ft=Math.sin(ht*12.9898+At*78.233)*43758.5453;return ft-Math.floor(ft)},Oe=(Fe+vt)/2;for(let ht=0;ht<d;ht++){let At=c+ht,ft=Ae(ht,1)*2-1,jt=Ae(ht,2)*m,st=Math.sqrt(1-ft*ft),Qe=4.3+1.2*Ae(ht,3),Rt=st*Math.cos(jt),dn=st*Math.sin(jt)*.8,Nn=ft;Nn>.55&&(Nn=-Nn),C.set([Rt*Qe,-Oe+dn*Qe,Nn*Qe],At*3),k[At]=Ae(ht,4)*100,W[At]=4+3*Ae(ht,5)}for(let ht=0;ht<v;ht++){let At=c+d+ht,ft=Ae(ht,6)*m,jt=(Ae(ht,7)<.7?.17:.5)*Math.sqrt(Ae(ht,8)),st=Et+.2+Ae(ht,9)*(et+.1-Et-.2);C.set([Math.cos(ft)*jt,-st,Math.sin(ft)*jt],At*3),k[At]=Ae(ht,10)*100,W[At]=1,z[At]=1}}let ne=new Gn;ne.setAttribute("position",new Ht(C,3)),ne.setAttribute("aK",new Ht(k,1)),ne.setAttribute("aH",new Ht(W,1)),ne.setAttribute("aT",new Ht(z,1));let ie={value:1},ae=()=>{let Ae=new Zr(ne,new an(Object.assign({uniforms:Cs(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:ie,uHell:{value:1}}),vertexShader:Oi+ea+Ba+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(re).toFixed(4)}, ${Math.sin(re).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:w+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},fi)));return Ae.frustumCulled=!1,Ae.renderOrder=2,zn.add(Ae),Ae},ve=ae(),ge=ae();return ge.visible=!1,pt.staubGroesse=ie,{a:ve,b:ge}})(),ka=new In(new kl(150,40,20),new an({side:Bi,depthWrite:!1,depthTest:!1,blending:$r,transparent:!0,uniforms:Cs(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Oi+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));ka.renderOrder=0,ka.frustumCulled=!1,zn.add(ka);function Zh(){let c=new In(new as(1,1),new an(Object.assign({uniforms:{uZeit:pt.uZeit,uSp:pt.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new He(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Oi+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},fi)));return c.frustumCulled=!1,c.renderOrder=9,zn.add(c),c}function Yh(c,d,v,_,C){let k=c.material.uniforms,W=2*(_*3.2+36);k.uKern.value=v,k.uHof.value=_,k.uPx.value=W,c.position.copy(d),c.scale.setScalar(W*C)}let Ha=Zh(),sc=Zh(),vp=h($e,-Ye,0),br=1,Va=new $s;Va.position.set(q.z,-q.x,0);let Ga=H(D).map(c=>new He(c[1]-q.z,-(c[0]-q.x))),xp=(function(){let c=new Eo(Ga),d=new zl(c,{depth:2*br-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return d.translate(0,0,-br+.07),d.computeVertexNormals(),d})(),_p=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Kh=new _i(4,4,{type:Zi,depthBuffer:!1}),ta=new an({transparent:!0,depthWrite:!1,depthTest:!1,side:Ns,uniforms:{tHinter:{value:Kh.texture},uAufl:{value:new He(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new X},uZeit:pt.uZeit,uSp:pt.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Oi+_p+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),yp=new an(Object.assign({side:Bi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:_p+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},fi)),zo=new In(xp,ta),$h=new In(xp,yp);zo.renderOrder=12,$h.renderOrder=8;let ko=(function(){let c=[],d=[],v=[];for(let z=0;z<3;z++){let ne=Ga[z],ie=Ga[(z+1)%3];v.push([ne.x,ne.y,br,ie.x,ie.y,br])}for(let z=0;z<3;z++){let ne=Ga[z];v.push([ne.x,ne.y,br,ne.x,ne.y,-br])}for(let z=0;z<3;z++){let ne=Ga[z],ie=Ga[(z+1)%3];v.push([ne.x,ne.y,-br,ie.x,ie.y,-br])}let _=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],C=[.18,.36,.54,.7,.7,.7,.82,.91,1];v.forEach((z,ne)=>{let ie=ne<3?_[ne]:ne<6?.54:[.7,.8,.9][ne-6],ae=ne<3?C[ne]:ne<6?.7:[.8,.9,1][ne-6];c.push(...z),d.push(ie,ae)});let k=new Gn;k.setAttribute("position",new $n(c,3)),k.setAttribute("aL",new $n(d,1));let W=new xr(k,new an(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},fi)));return W.renderOrder=13,W})();Va.add($h,zo,ko),zn.add(Va);let Wa=new Gn,Jh=new Float32Array((J+1)*2*3),Qh=new Float32Array((J+1)*2*3),jh=new Float32Array((J+1)*2),rc=new nn;{let c=[];for(let d=0;d<J;d++){let v=d*2;c.push(v,v+1,v+2,v+1,v+3,v+2)}Wa.setIndex(c);for(let d=0;d<=J;d++)g((d-.5)/(J-1),rc).lerp(O,.35),Qh.set([1,.97,.92],d*6),Qh.set([rc.r,rc.g,rc.b],d*6+3),jh[d*2]=0,jh[d*2+1]=1}Wa.setAttribute("position",new Ht(Jh,3).setUsage(Rs)),Wa.setAttribute("color",new Ht(Qh,3)),Wa.setAttribute("aD",new Ht(jh,1));let Ho=new In(Wa,new an(Object.assign({side:Ti,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:pt.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},fi)));Ho.frustumCulled=!1,Ho.renderOrder=10,zn.add(Ho);function Mp(c){for(let v=0;v<=J;v++){let _=c[Math.min(v,J-1)],C=c[Math.max(v-1,0)],k=(v/J-.5)*2*.07;Jh.set([_.ein[1]+k,-_.ein[0],0],v*6);let W=(_.aus[1]+C.aus[1])/2,z=-(_.aus[0]+C.aus[0])/2,ne=v===0?_.aus[1]-(c[1].aus[1]-_.aus[1])*.5:v===J?C.aus[1]+(C.aus[1]-c[J-2].aus[1])*.5:W,ie=v===0?-_.aus[0]+(c[1].aus[0]-_.aus[0])*.5:v===J?-C.aus[0]-(C.aus[0]-c[J-2].aus[0])*.5:z;Jh.set([ne,ie,0],v*6+3)}Wa.attributes.position.needsUpdate=!0}Mp(De),ta.uniforms.uEin.value.set(De[0].ein[1],-De[0].ein[0],0);let Sr=h((De[0].aus[1]+De[J-1].aus[1])/2,-(De[0].aus[0]+De[J-1].aus[0])/2,0),nr=new In(new as(15,15),new an(Object.assign({uniforms:{uZeit:pt.uZeit,uSp:pt.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Oi+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},fi)));nr.position.copy(Sr),nr.frustumCulled=!1,nr.renderOrder=14,zn.add(nr);let Os=new In(new as(56,56),new an(Object.assign({side:Ti,uniforms:{uSp:pt.uSp,uZeit:pt.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Oi+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},fi)));Os.position.copy(Sr),Os.frustumCulled=!1,Os.renderOrder=14,zn.add(Os);let bp=[zo,nr,Os];function Eg(c){let d=[];for(let v=0;v<J;v++)d.push(j(c,L(un(v)))||De[v]);vi(d,mt),Ki.needsUpdate=!0,ls.needsUpdate=!0,Mp(d)}let Tg=new Gl,ac=null;function Ag(){return ac||(ac=new Promise(function(c){try{let d=navigator.userAgent,v=/^((?!chrome|android).)*safari/i.test(d),_=v?+(d.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||v&&_<17){c(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(C){let k=document.createElement("canvas");k.width=1,k.height=2;let W=k.getContext("2d");W.drawImage(C,0,0);let z=W.getImageData(0,0,1,1).data;c(z[2]>200&&z[0]<50)},function(){c(!1)})}catch{c(!1)}}),ac)}function oc(c,d){let v=new Ni;v.colorSpace=Fi,v.anisotropy=4;let _=function(){let W=function(){try{Jn.initTexture(v)}catch{}};window.requestIdleCallback?requestIdleCallback(W,{timeout:1500}):setTimeout(W,60)},C=function(){Tg.load(c,function(W){v.image=W.image,v.flipY=!0,v.needsUpdate=!0,_()})},k=function(){Ag().then(function(W){if(!W){C();return}fetch(c).then(function(z){if(!z.ok)throw new Error(z.status);return z.blob()}).then(function(z){return createImageBitmap(z,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(z){v.image=z,v.flipY=!1,v.needsUpdate=!0,_()}).catch(C)})};return d>0?setTimeout(k,d):k(),v}let lc=new So(new Uint8Array([6,7,10,255]),1,1);lc.needsUpdate=!0,Je.forEach(function(c){let d=new $s;d.position.set($e,-c.s,0),zn.add(d);let v=new In(new as(c.b,c.h),new an({transparent:!0,depthWrite:!1,depthTest:!1,blending:zu,blendSrc:ku,blendDst:_o,uniforms:{uBild:{value:lc},uBild2:{value:lc},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:pt.uZeit,uSp:pt.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Oi+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));v.renderOrder=15,v.frustumCulled=!1;let _=new In(new as(c.b+5,c.h+5),new an(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new He(c.b/(c.b+5),c.h/(c.h+5))},uZeit:pt.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},fi)));_.position.z=-.08,_.renderOrder=2,_.frustumCulled=!1,d.add(_,v);let C=new In(Os.geometry,Os.material.clone());C.position.z=-.12,C.renderOrder=14,C.frustumCulled=!1,C.visible=!1,d.add(C),c.ring=C,c.moment=-99,c.gruppe=d,c.flaeche=v.material.uniforms,c.schein=_.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let ef=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),wr=[],cc=0,uc=0,Rg=oc(ef[0]);Je[0].flaeche.uBild.value=Rg;let Cg=oc("/assets/img/ref-golf-film.webp");Je[1].flaeche.uBild.value=Cg;let Ji=null,Vo=null;function Pg(){Ji||(Ji=document.createElement("video"),Ji.muted=!0,Ji.loop=!0,Ji.playsInline=!0,Ji.setAttribute("playsinline",""),Ji.preload="auto",Ji.src="/assets/img/ref-golf-film.mp4",Ji.addEventListener("playing",function(){Vo||(Vo=new Cl(Ji),Vo.colorSpace=Fi,Je[1].flaeche.uBild2.value=Vo)}))}let Ig=new _i(4,4,{type:Zi,samples:l?0:4}),na=new Gh(Jn,Ig);na.addPass(new Wh(zn,qt));let hs=new No(new He(256,256),.5,.6,.78);na.addPass(hs),(function(){let c=[1.36,2.45,3.53,4.6,5.7];hs.separableBlurMaterials.forEach(d=>d.dispose()),hs.separableBlurMaterials=c.map(function(d){let v=Math.ceil(d*3)+1,_=hs.getSeperableBlurMaterial(v),C=[];for(let k=0;k<v;k++)C.push(Math.exp(-.5*k*k/(d*d)));return _.uniforms.gaussianCoefficients.value=C,_}),hs.threshold=.6,hs.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=hs.compositeMaterial;hs.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new He(1,1))};let d=(C,k)=>`bik(blurTexture${C}, vUv, uTexel[${k}])`,v=C=>`texture2D(blurTexture${C}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${v(1)} + bloomFactors[1] * ${l?v(2):d(2,1)} + bloomFactors[2] * ${d(3,2)}
        + bloomFactors[3] * ${d(4,3)} + bloomFactors[4] * ${d(5,4)}); }`,c.needsUpdate=!0;let _=hs.setSize.bind(hs);hs.setSize=function(C,k){_(Math.max(8,Math.round(C*er)),Math.max(8,Math.round(k*er))),hs.renderTargetsVertical.forEach((W,z)=>{c.uniforms.uTexel.value[z].set(1/W.width,1/W.height)})}})(),Jn.toneMapping=Ro,Jn.toneMappingExposure=1,na.addPass(new qh);let tf=new Fo({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});na.addPass(tf);function Lg(c){let d=c==="p",v=d?4:8,_=null,C,k,W,z,ne,ie,ae,ve,ge,Ae,Oe,ht=[],At=!1,ft=!1,jt=!1,st=0,Qe=0;try{At=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Rt=d?.8:.5,dn=()=>At||jt?0:Rt*(1-.8*st)*(1-.85*Qe),Nn=Y=>440*Math.pow(2,(Y-69)/12),rt=0,_n=0,en=0,we=0,Wt=0,$t=0,Tn=0,si=0,Zt=0;function Ln(Y,Pe){let Ie=Math.floor(_.sampleRate*Y),Ke=_.createBuffer(2,Ie,_.sampleRate);for(let Ft=0;Ft<2;Ft++){let kt=Ke.getChannelData(Ft);for(let Mn=0;Mn<Ie;Mn++)kt[Mn]=(Math.random()*2-1)*(Pe?Math.pow(1-Mn/Ie,Pe):1)}return Ke}let Yn={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Jt=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Xs=["F","C","Dm","Bb"],ds={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},ci=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],cr=60/76/4,ei=0,Zs=0,It="Dm",Ys=!0,Wn=0,ji=0,Dn=0,bs=[],la=[38,45,50,52,57,62,64,69],ue=[38,45,50,54,57,62,64,69],We=[38,45,50,54,57,62,66,69],Mt=[33,45,52,57,61,64,69,73],yn=[We,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Mt],Yt=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],fe=0,ot=0,qn=0,wn=2.5,pi=-1,ui=0,Xn=0,ri=0,zi=0,Li=0,on=0,gn=d?Yn.Dm.pad:la;function ti(){let Y=window.AudioContext||window.webkitAudioContext;if(!Y)return!1;_=(function(){try{return new Y(l?{latencyHint:"playback"}:{})}catch{return new Y}})(),C=_.createGain(),C.gain.value=0;let Pe=_.createDynamicsCompressor();Pe.threshold.value=-16,Pe.ratio.value=4,Pe.attack.value=.01,Pe.release.value=.3,W=_.createAnalyser(),W.fftSize=1024,C.connect(Pe),Pe.connect(W),W.connect(_.destination),k=_.createConvolver(),k.buffer=Ln(4.2,2.4);let Ie=_.createGain();Ie.gain.value=.55,k.connect(Ie),Ie.connect(C),ne=_.createBiquadFilter(),ne.type="lowpass",ne.frequency.value=220,ne.Q.value=.4,ne.connect(C),ne.connect(k),z=_.createGain(),z.gain.value=1,z.connect(ne),ie=_.createOscillator(),ie.frequency.value=5,ae=_.createGain(),ae.gain.value=0,ie.connect(ae),ae.connect(z.gain),ie.start();for(let kt=0;kt<v;kt++){let Mn=_.createGain();Mn.gain.value=0,Mn.connect(z);let vn=[-6,7].map(function(Dt){let hn=_.createOscillator();return hn.type="sawtooth",hn.frequency.value=Nn(gn[kt]),hn.detune.value=Dt+(kt-v/2)*1.3,hn.connect(Mn),hn.start(),hn}),Hi=_.createOscillator(),me=_.createGain();Hi.frequency.value=.05+kt*.021,me.gain.value=.008,Hi.connect(me),me.connect(Mn.gain),Hi.start(),ht.push({g:Mn,os:vn})}Oe=Ln(2,0);let Ke=_.createBufferSource();Ke.buffer=Oe,Ke.loop=!0,ge=_.createBiquadFilter(),ge.type="bandpass",ge.frequency.value=500,ge.Q.value=.7,ve=_.createGain(),ve.gain.value=0,Ke.connect(ge),ge.connect(ve),ve.connect(C),ve.connect(k);let Ft=_.createBiquadFilter();return Ft.type="highpass",Ft.frequency.value=4200,Ae=_.createGain(),Ae.gain.value=0,Ke.connect(Ft),Ft.connect(Ae),Ae.connect(C),Ae.connect(k),Ke.start(),!0}function Ot(Y,Pe,Ie){gn=Y,ht.forEach((Ke,Ft)=>Ke.os.forEach(kt=>kt.frequency.setTargetAtTime(Nn(Y[Ft]),Ie,Pe)))}function K(Y,Pe,Ie){ht.forEach((Ke,Ft)=>Ke.g.gain.setTargetAtTime(Y[Ft]||0,Ie,Pe))}function ee(Y,Pe,Ie,Ke,Ft,kt,Mn){if(!ft||At||!(Pe>0))return;let vn=Math.max(_.currentTime,Ie||0),Hi=Nn(Y),me=Ke||1.6,Dt=Ft||.006,hn=_.createGain();hn.gain.setValueAtTime(1e-4,vn),hn.gain.exponentialRampToValueAtTime(Pe,vn+Dt),hn.gain.exponentialRampToValueAtTime(1e-4,vn+Dt+me);let ps=_.createBiquadFilter();ps.type="lowpass",ps.frequency.value=Math.min(9e3,Hi*(kt||4)),ps.Q.value=.3,ps.connect(hn);let Vi=_.createOscillator();Vi.type=Mn||"triangle",Vi.frequency.value=Hi,Vi.connect(ps);let ca=_.createOscillator(),al=_.createGain();ca.type="sine",ca.frequency.value=Hi*2,al.gain.value=.16,ca.connect(al),al.connect(ps);let ol=hn;if(_.createStereoPanner){let to=_.createStereoPanner();to.pan.value=Math.random()-.5,hn.connect(to),ol=to}let Fr=_.createGain();Fr.gain.value=.55,ol.connect(Fr),Fr.connect(C),ol.connect(k),Vi.start(vn),ca.start(vn),Vi.stop(vn+Dt+me+.1),ca.stop(vn+Dt+me+.1)}function Se(Y,Pe,Ie,Ke){if(!ft||At||!(Pe>0))return;let Ft=Math.max(_.currentTime,Ie||0),kt=_.createOscillator(),Mn=_.createGain();kt.type="sine",kt.frequency.value=Nn(Y),Mn.gain.setValueAtTime(1e-4,Ft),Mn.gain.exponentialRampToValueAtTime(Pe,Ft+.012),Mn.gain.exponentialRampToValueAtTime(1e-4,Ft+Ke),kt.connect(Mn),Mn.connect(C),kt.start(Ft),kt.stop(Ft+Ke+.1)}function Ut(Y,Pe,Ie,Ke,Ft,kt,Mn){if(!ft||At||!(Y>0))return;let vn=Math.max(_.currentTime,Pe||0),Hi=Mn||.01,me=_.createBufferSource(),Dt=_.createBiquadFilter(),hn=_.createGain();me.buffer=Oe,me.loop=!0,Dt.type=Ke,Dt.frequency.value=Ft,Dt.Q.value=kt||.7,hn.gain.setValueAtTime(1e-4,vn),hn.gain.exponentialRampToValueAtTime(Y,vn+Hi),hn.gain.exponentialRampToValueAtTime(1e-4,vn+Hi+Ie),me.connect(Dt),Dt.connect(hn),hn.connect(C),hn.connect(k),me.start(vn),me.stop(vn+Hi+Ie+.1)}function Sn(){if(At||!_&&!ti())return!1;if(_.state==="suspended"&&_.resume(),!ft){ft=!0,C.gain.setTargetAtTime(dn(),_.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function mi(){return rt<=1?"Dm":rt===2?"As":rt===3?Jt[en]:rt===4?"Cs":Xs[Math.floor(Math.max(0,Dn-1)/2)%4]}function ni(Y){let Pe=Zs%16;Pe===0&&rt===5&&Dn++;let Ie=mi();(Ie!==It||Ys)&&(It=Ie,Ys=!1,Ot(Yn[It].pad,.012,Y));let Ke=Yn[It],Ft=1-$t;if(bs.length){let kt=bs.shift();ee(kt[0],kt[1],Y,kt[2]),kt[3]&&ee(kt[3],kt[1]*.5,Y+cr,kt[2])}else if(Wn>0&&rt<=2){Wn--;let kt=p(Math.floor(_n*ci.length)+[0,1,0,2][ji++%4]-1,0,ci.length-1);ee(ci[kt],.05+.04*_n,Y,1.1)}if(rt===0)Pe%8===0&&Math.random()<.5&&ee(Ke.toene[Math.floor(Math.random()*4)],.04,Y,2.6);else if(rt===1)Pe%8===0&&!Wn&&Math.random()<.5&&ee(Ke.toene[Math.floor(Math.random()*3)]-12,.04,Y,2.4);else if(rt===2)Pe%4===0&&ee(Pe%8?69:57,.03+.05*Wt,Y,.9),Pe%8===0&&Se(33,.08+.1*Wt,Y,.8);else if(rt===3||rt===4){(Pe===0||Pe===8)&&Se(Ke.pad[0]<34?Ke.pad[0]+12:Ke.pad[0],.12+.012*en,Y,1.4);let kt=rt===4&&we>.5&&Tn>.2;if(Tn>.06?kt||Pe%2===0:Pe%4===0&&Math.random()<.6){let Mn=ji++;ee(Ke.toene[[0,1,2,3,2,1][Mn%6]]+(rt===4&&Mn%12>5?12:0),(.028+.03*Tn)*(1+.5*we),Y,1)}rt===4&&Pe%4===0&&Se(36,.05+.12*we,Y,.5)}else{(Pe===0||Pe===8||Pe===14)&&Se(Ke.pad[0]+12,(Pe===14?.1:.16)*(.4+.6*Ft),Y,1.3),(Pe===0||Pe===8)&&Tn>.05&&Se(31,.16*Math.min(1,Tn*2)*Ft,Y,.22);let kt=ji++;if((Tn>.06?Pe%2===0:Pe%4===0)&&ee(Ke.toene[[0,2,1,3,2,1,3,2][kt%8]]+(kt%16>7?12:0),(.022+.03*Tn)*(.3+.7*Ft),Y,1.1),Pe===0||Pe===8){let Mn=ds[It];Mn&&ee(Mn[Math.max(0,Dn-1)%2*2+(Pe?1:0)],.05*(.5+.5*Ft),Y,2.6,.03,3)}}Zs++}function gi(Y,Pe){if(si+=Y,si>.15){si=0;let Ie=rt===0?240:rt===1?240+420*_n:rt===2?700+500*Wt:rt===3?900+150*en:rt===4?2100+1500*we:500+2900*(1-.75*$t),Ke=rt<=1?.6+.3*_n:rt===2?.95:rt===3?.8+.04*en:rt===4?1.1+.2*we:1.15-.45*$t;ne.frequency.setTargetAtTime(Ie+2400*Zt,Pe,.4),K([.1,.085,.075,.065].map(Ft=>Ft*Ke),.6,Pe)}for(ei<Pe-.5&&(ei=Pe+.02);ei<Pe+.14;)ni(ei),ei+=cr}function An(Y,Pe){let Ie=rt===4?f(.93,1,we):0;if(on-=Y,rt===5){if(ri+=Xn,ri>1e3&&on<=0){ri=0,fe=(fe+1)%yn.length;let Ft=1-.7*$t;Se(yn[fe][0]+12,.12*Ft,Pe,1.8),ee(yn[fe][7]+12,.04*Ft,Pe,3,.08,3),Zt=Math.max(Zt,.25*Ft)}}else ri=0;rt===5||rt===3?(zi+=Xn,zi>130&&(zi=0,ee(gn[2+[0,2,1,3,2,4,3,5][Li++%8]]+12,(.018+.03*Tn)*(1-.6*$t)*(rt===3?.7:1),Pe,1.8,.02,3))):zi=0;let Ke=rt<=2?la:rt===3?en>=5?We:en>=2?ue:la:rt===4?Mt:yn[fe];if(Ke!==gn&&Ot(Ke,.015,Pe),si+=Y,si>.12){si=0;let Ft=rt===2||rt===4?1:.72+.6*Tn,kt=[.085,.075,.07,.06,.055,.05,.045,.04],Mn=kt.map(function(Hi,me){let Dt=rt===0?me<2?.5:0:rt===1?me<2?.5+.3*_n:p(_n*7-(me-2),0,1)*.9:rt===2?1+.15*Wt:rt===3?1+.05*en:rt===4?(1.25+.35*we)*(1-.75*Ie):(1.2-.6*$t)*(me>5?.8:1);return Hi*Dt*Ft});K(Mn,rt===4?.25:.4,Pe);let vn=rt===0?200:rt===1?200+700*_n:rt===2?950+400*Wt:rt===3?1100+170*en:rt===4?(2400+2200*we)*(1-.6*Ie):600+2200*(1-.7*$t);ne.frequency.setTargetAtTime(vn*.6*(.8+.55*Tn)+1300*Zt,Pe,rt===4?.2:.35),ae.gain.setTargetAtTime(rt===4?.3*we*(1-Ie):0,Pe,.2),ie.frequency.setTargetAtTime(5+5*we,Pe,.3),Ae.gain.setTargetAtTime(rt===4?.02*we*(1-Ie):rt===5?.005*(1-$t):0,Pe,.3)}rt===4&&(qn-=Y,qn<=0&&(qn=.62-.36*we,Se(33,(.06+.16*we)*(1-Ie),Pe,.28))),wn-=Y,wn<=0&&rt!==4&&rt!==2&&(wn=rt===5?2+Math.random()*3:3.5+Math.random()*4,ee(gn[3+Math.floor(Math.random()*5)]+12,(rt===5?.028:.018)*(1-.5*$t),Pe,3.2,.12,3))}return{start:Sn,laeuft:()=>ft&&!At,aus:()=>At,schalte(){At=!At;try{sessionStorage.setItem("lw-ton",At?"aus":"an")}catch{}return At?(_&&C.gain.setTargetAtTime(0,_.currentTime,.15),ft=!1):Sn(),!At},takt(Y,Pe,Ie,Ke,Ft){if(!ft||At)return;let kt=_.currentTime;Math.abs((Ft||0)-st)>.02&&(st=Ft||0,jt||C.gain.setTargetAtTime(dn(),kt,2.2)),rt=Ke?5:Pe<I.ideen[0]?0:Pe<I.ring[0]?1:Pe<I.zuend?2:Pe<I.linie?3:4,Pe<I.loesungen-.02?en=0:Pe>=I.linie&&(en=8),Pe<I.ideen[0]?_n=0:Pe>=I.ring[0]&&(_n=1),we=f(I.linie,he,Pe),Wt=f(I.ring[0],I.zuend,Pe),$t=f(.84,.97,Pe);let Mn=Math.min(1,Math.abs(Ie)*9);if(Tn+=(Mn-Tn)*(1-Math.exp(-Y*4)),Zt*=Math.exp(-Y*.55),ve.gain.setTargetAtTime(Mn*(d?.06:.1),kt,.12),ge.frequency.setTargetAtTime(350+Mn*1500,kt,.2),!ui){let vn=document.querySelector(".lw-weg");ui=Math.max(4e3,(vn?vn.offsetHeight:0)-innerHeight)}Xn=pi<0?0:Math.abs(Pe-pi)*ui,pi=Pe,d?gi(Y,kt):An(Y,kt)},ereignis(Y,Pe){if(!ft||At)return;let Ie=_.currentTime;if(d)if(Y==="idee")_n=p(Pe,0,1);else if(Y==="wunsch"){let Ke=p(Math.floor(_n*ci.length),0,ci.length-1);Ut(.05,Ie,.035,"bandpass",2600,1,.003),ee(ci[Ke],.095,Ie,2.2,.004),ee(ci[Ke]+7,.045,Ie+.09,2.2)}else if(Y==="ring")Ys=!0,ee(69,.07,Ie,3,.05),ee(76,.04,Ie+.1,2.8,.05);else if(Y==="enger")Ut(.035,Ie,1,"bandpass",1400,.8,2.2);else if(Y==="zuenden2")rt=3,en=0,Zs=0,ei=Ie+.03,Ys=!0,Se(34,.42,Ie,2.4),Se(46,.2,Ie,2),Ut(.1,Ie,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((Ke,Ft)=>ee(Ke,.07,Ie+.035*Ft,3.4)),Zt=.4;else if(Y==="muendung"){en=Math.max(en,Math.min(8,Pe+1)),Ys=!0;let Ke=Yn[Jt[en]];ee(Ke.toene[3]+12,.055,Ie,2.6,.02),Se(Ke.pad[0]<34?Ke.pad[0]+12:Ke.pad[0],.14,Ie,1.6)}else if(Y==="bruch")rt=5,Dn=0,Zs=0,ei=Ie+.03,Ys=!0,ji=0,Se(29,.5,Ie,3.2),Se(41,.3,Ie,2.8),Ut(.12,Ie,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((Ke,Ft)=>ee(Ke,.075,Ie+.03*Ft,4.2)),Zt=1;else if(Y==="bahn")bs.length<4&&bs.push([[65,67,69,72,74,77,81][Pe%7],.06,2.2]);else if(Y==="werk"){let Ke=Yn[It];Se(Ke.pad[0]+12,.25,Ie,2.2),Ut(.05,Ie,2,"highpass",2500,.5,.25),Ke.toene.concat([Ke.toene[0]+12,Ke.toene[2]+12]).forEach((Ft,kt)=>ee(Ft+12,.055,Ie+.04*kt,3.6)),Zt=.5}else Y==="welle"?bs.length<3&&bs.push([Yn[It].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Y==="zuenden"?(ee(74,.09,Ie,2.6),ee(81,.05,Ie+.12,2.4)):Y==="funke"?(ee(62,.08,Ie,2.6),ee(69,.06,Ie+.14,2.6),ee(74,.05,Ie+.28,2.8)):Y==="feld"?(ee(77,.04,Ie,2.4),ee(81,.03,Ie+.12,2.4)):Y==="tipp"&&ee([72,74,77,79,81,84][Pe%6],.018,Ie,.7);else if(Y==="idee")_n=p(Pe,0,1);else if(Y==="wunsch"){let Ke=Yt[p(Math.floor(_n*Yt.length),0,Yt.length-1)];Ut(.05,Ie,.035,"bandpass",2600,1,.003),ee(Ke,.09,Ie,2.6,.006,3),ee(Ke+7,.04,Ie+.08,2.4,.01,3),z.gain.setTargetAtTime(1.18,Ie,.03),z.gain.setTargetAtTime(1,Ie+.09,.22)}else Y==="ring"?(ee(69,.05,Ie,3.6,.45,2.5),ee(76,.03,Ie+.1,3.4,.5,2.5)):Y==="enger"?Ut(.05,Ie,1,"bandpass",1400,.8,2.2):Y==="zuenden2"?(Se(26,.5,Ie,2.6),Se(38,.3,Ie,2.2),Ut(.14,Ie,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((Ke,Ft)=>ee(Ke,.05,Ie+.02*Ft,4,.15,2.5)),Zt=.5):Y==="muendung"?(en=Math.max(en,Math.min(8,Pe+1)),ee([62,64,66,69,71,74,76,78][Pe%8],.055,Ie,3.2,.18,2.5),Se(38,.1,Ie,1.6)):Y==="bruch"?(rt=5,fe=0,ot=0,Se(26,.6,Ie,3.6),Se(38,.35,Ie,3.2),Ut(.07,Ie,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Ke,Ft)=>ee(Ke,.05,Ie+.015*Ft,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(Ke=>ee(Ke[0],.075,Ie+Ke[1],Ke[2],.07,3.5)),Zt=1):Y==="bahn"?(fe=[0,2,1,3,0,2,3][Pe%7],on=2.5,ri=0,Se(yn[fe][0]+12,.16,Ie,2),Ut(.03,Ie,1.2,"highpass",2200,.5,.15),ee([62,66,69,74,78,81,86][Pe%7],.06,Ie,2.8,.05,3),ee(yn[fe][5]+12,.035,Ie+.12,2.6,.05,3),Zt=Math.max(Zt,.4)):Y==="werk"?(fe=0,on=4,ri=0,Se(26,.42,Ie,3),Se(38,.3,Ie,2.6),Ut(.05,Ie,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Ke,Ft)=>ee(Ke,.045,Ie+.015*Ft,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(Ke=>ee(Ke[0],.06,Ie+Ke[1],Ke[2],.07,3.5)),Zt=.8):Y==="welle"?ee(gn[4+Math.floor(Math.random()*4)]+12,.035,Ie,2.6,.06,2.5):Y==="zuenden"?(ee(74,.06,Ie,2.8,.02,3),ee(81,.03,Ie+.1,2.6,.02,3)):Y==="funke"?(ee(62,.05,Ie,3,.05,3),ee(69,.04,Ie+.15,3,.05,3),ee(74,.035,Ie+.3,3,.05,3)):Y==="feld"?(ee(74,.03,Ie,2.4,.03,3),ee(81,.02,Ie+.12,2.4,.03,3)):Y==="tipp"&&ee([74,76,78,81,83,86][Pe%6],.014,Ie,.7,.02,2.5)},ducke(Y){jt=Y,_&&ft&&C.gain.setTargetAtTime(dn(),_.currentTime,Y?.25:.8)},pegel(){if(!W)return 0;let Y=new Float32Array(W.fftSize);W.getFloatTimeDomainData(Y);let Pe=0;for(let Ie=0;Ie<Y.length;Ie++)Pe+=Y[Ie]*Y[Ie];return Math.sqrt(Pe/Y.length)},zustand(){return _?_.state:"keiner"},leiser(){return st},stille(Y){Math.abs(Y-Qe)<.01||(Qe=Y,_&&ft&&!jt&&C.gain.setTargetAtTime(dn(),_.currentTime,.6))},stilleWert(){return Qe}}}let rn=r==="p"||r==="q"?Lg(r):(function(c){let d=null,v,_,C,k,W=[],z,ne,ie=!1,ae=!1,ve=!1,ge=0,Ae=0,Oe=0,ht=0,At=1.5;try{ie=sessionStorage.getItem("lw-ton")==="aus"}catch{}let ft=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],jt=c==="x"||c==="y",st=c==="v"||c==="w"||jt,Qe=c==="x"?"t":c==="y"?"w":c,Rt=Qe==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:Qe==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:Qe==="t"?[ft[2],ft[3],ft[0],ft[1]]:Qe==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:ft,dn=Qe==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:Qe==="u"||Qe==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Nn=Qe==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:Qe==="u"||Qe==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],rt=Qe==="t"?41:Qe==="w"?40:38,_n=Qe==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:Qe==="u"||Qe==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],en=1,we=0,Wt=null,$t=-1,Tn=null,si=null,Zt=0,Ln=c==="s"||c==="t"||c==="u"||st,Yn=c==="r"||Ln,Jt=1,Xs=.55,ds=0,ci=()=>ie||ve?0:Xs*(1-.8*ge)*(1-.85*ds)*(1-.75*Zt),cr={};function ei(M,A){let S=M+"/"+(A||0);if(cr[S])return cr[S];let N=Math.floor(d.sampleRate*M),F=cr[S]=d.createBuffer(2,N,d.sampleRate);for(let B=0;B<2;B++){let Q=F.getChannelData(B);for(let se=0;se<N;se++)Q[se]=(Math.random()*2-1)*(A?Math.pow(1-se/N,A):1)}return F}function Zs(){let M=window.AudioContext||window.webkitAudioContext;if(!M)return!1;d=(function(){try{return new M(l?{latencyHint:"playback"}:{})}catch{return new M}})(),v=d.createGain(),v.gain.value=0;let A=d.createDynamicsCompressor();A.threshold.value=-16,A.ratio.value=4,A.attack.value=.01,A.release.value=.3,k=d.createAnalyser(),k.fftSize=1024,v.connect(A),A.connect(k),k.connect(d.destination),C=d.createConvolver(),C.buffer=ei(l?2.4:3.8,2.6);let S=d.createGain();S.gain.value=.6,C.connect(S),S.connect(v),_=d.createBiquadFilter(),_.type="lowpass",_.frequency.value=230,_.Q.value=.5,_.connect(v),_.connect(C),Rt[0].forEach(function(F,B){let Q=d.createGain();Q.gain.value=0,Q.connect(_);let se=[-7,6].map(function(Xe){let gt=d.createOscillator();return gt.type="sawtooth",gt.frequency.value=F,gt.detune.value=Xe+(B-2)*1.5,gt.connect(Q),gt.start(),gt}),xe=d.createOscillator(),Re=d.createGain();xe.frequency.value=.05+B*.023,Re.gain.value=.012,xe.connect(Re),Re.connect(Q.gain),xe.start(),W.push({g:Q,os:se})});let N=d.createBufferSource();return N.buffer=ei(2,0),N.loop=!0,ne=d.createBiquadFilter(),ne.type="bandpass",ne.frequency.value=500,ne.Q.value=.7,z=d.createGain(),z.gain.value=0,N.connect(ne),ne.connect(z),z.connect(v),z.connect(C),N.start(),Wt=ei(.05,1.5),Yn&&(Tn=ei(.3,2),si=ei(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(F=>ei(F[0],F[1])),!0}function It(M,A,S,N,F){if(!ae||ie)return;let B=d.currentTime+(S||0),Q=N||2.4;M*=Jt;let se=d.createGain();se.gain.setValueAtTime(0,B),se.gain.linearRampToValueAtTime(A,B+.008),se.gain.exponentialRampToValueAtTime(1e-4,B+Q);let xe=d.createOscillator();xe.type="sine",xe.frequency.value=M,xe.connect(se);let Re=d.createOscillator(),Xe=d.createGain();Re.type="sine",Re.frequency.value=M*2.76,Xe.gain.value=.22,Re.connect(Xe),Xe.connect(se);let gt=se;F&&(gt=d.createGain(),se.connect(gt),F.push({g:gt,von:B,bis:B+Q}));let ce=gt;if(d.createStereoPanner){let Ct=d.createStereoPanner();Ct.pan.value=Math.random()*1.4-.7,gt.connect(Ct),ce=Ct}let je=d.createGain();je.gain.value=.45,ce.connect(je),je.connect(v),ce.connect(C),xe.start(B),Re.start(B),xe.stop(B+Q+.1),Re.stop(B+Q+.1)}function Ys(M,A){if(!ae||ie)return;let S=d.currentTime;It(M,A,0,1.1),M<900&&It(M*2,A*.5,0,.8);let N=d.createBufferSource(),F=d.createBiquadFilter(),B=d.createGain();N.buffer=Wt,F.type="bandpass",F.frequency.value=2600,F.Q.value=1,B.gain.setValueAtTime(A*1.1,S),B.gain.exponentialRampToValueAtTime(1e-4,S+.04),N.connect(F),F.connect(B),B.connect(v),N.start(S)}let Wn=M=>440*Math.pow(2,(M-69)/12)*Jt,ji=M=>Math.max(d.currentTime,M||0),Dn=Qe==="v"?[43,40,36,38]:Qe==="w"?[45,49,50,52]:Qe==="t"?[41,36,38,34]:Qe==="u"?[38,36,43,45]:[38,34,41,36],bs=[38,41,43,45],la=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],ue=60/(Qe==="u"?104:Qe==="w"?80:92)/2,We=0,Mt=0,yn=0,Yt=0,fe=0,ot=0,qn=0,wn=-1,pi=0,ui=0,Xn=0,ri=0,zi=0,Li=-1,on=-1,gn=0,ti=0,Ot=0,K=0,ee=0,Se=0,Ut=0,Sn=0,mi=0,ni=[],gi=!1;function An(M,A){Oe=M;let S=ji(A);W.forEach((N,F)=>N.os.forEach(function(B){B.frequency.cancelScheduledValues(S),B.frequency.setTargetAtTime(Rt[M][F]*Jt,S,.04)}))}function Y(M,A,S,N,F,B){if(ni.length>40){let Ct=d?d.currentTime:0;ni=ni.filter(hi=>hi.bis>Ct)}if(!ae||ie||!(A>0))return;A*=2.8;let Q=ji(S),se=Wn(M),xe=F||.07,Re=Math.max(.2,N||1.2),Xe=d.createGain();Xe.gain.setValueAtTime(1e-4,Q),Xe.gain.linearRampToValueAtTime(A,Q+xe),Xe.gain.setTargetAtTime(A*.7,Q+xe,.35),Xe.gain.setTargetAtTime(1e-4,Q+Re,.18);let gt=d.createBiquadFilter();gt.type="lowpass",gt.Q.value=.4,gt.frequency.value=Math.min(B?3200:2400,se*(B||3.2)),gt.connect(Xe),[[se,"sawtooth",.5],[se,"triangle",.6],[se/2,"triangle",.45]].forEach(function(Ct){let hi=d.createOscillator(),Di=d.createGain();hi.type=Ct[1],hi.frequency.value=Ct[0],Di.gain.value=Ct[2],hi.connect(Di),Di.connect(gt),hi.start(Q),hi.stop(Q+Re+1.3)});let ce=d.createGain();Xe.connect(ce),ni.push({g:ce,von:Q,bis:Q+Re+1.4});let je=d.createGain();je.gain.value=.5,ce.connect(je),je.connect(v),ce.connect(C)}function Pe(M){ni.forEach(A=>{A.bis>M&&A.g.gain.setTargetAtTime(0,M,.045)}),ni=[]}let Ie=l?.45:.25,Ke=[],Ft=0,kt=-9;function Mn(M,A,S){if(!(A<d.currentTime+.03)&&(Ke.push({g:M,von:A,bis:S}),Ke.length>120)){let N=d.currentTime;Ke=Ke.filter(F=>F.von>N)}}function vn(M){Ke.forEach(function(A){A.von>M+.012&&(A.g.gain.cancelScheduledValues(M),A.g.gain.setValueAtTime(0,M))}),Ke=[],ni=ni.filter(function(A){return A.von>M+.012?(A.g.gain.cancelScheduledValues(M),A.g.gain.setValueAtTime(0,M),!1):!0})}function Hi(M){for(K<M-.5&&(K=M+.02);K<M-.06;)ee%8===0&&(ee>>3)%4===0&&Se++,ee++,K+=ue;for(;K<M+Ie;)(jt?Lv:st?Av:c==="t"?yv:c==="u"?bv:ol)(K),K+=ue}function me(M,A,S){if(!ae||ie||!(A>0))return;A*=1.3;let N=ji(S),F=Wn(M),B=d.createOscillator(),Q=d.createOscillator(),se=d.createGain(),xe=d.createGain();B.type="sine",B.frequency.value=F,Q.type="sine",Q.frequency.value=F*2,se.gain.value=.5,Q.connect(se),se.connect(xe),B.connect(xe),xe.gain.setValueAtTime(1e-4,N),xe.gain.exponentialRampToValueAtTime(A,N+.005),xe.gain.exponentialRampToValueAtTime(1e-4,N+1.1);let Re=d.createGain();Re.gain.value=.4,xe.connect(v),xe.connect(Re),Re.connect(C),B.start(N),Q.start(N),B.stop(N+1.2),Q.stop(N+1.2);let Xe=d.createBufferSource(),gt=d.createBiquadFilter(),ce=d.createGain();Xe.buffer=Tn,gt.type="lowpass",gt.frequency.value=260,gt.Q.value=.7,ce.gain.setValueAtTime(A*1.2,N),ce.gain.exponentialRampToValueAtTime(1e-4,N+.22),Xe.connect(gt),gt.connect(ce),ce.connect(v),Xe.start(N),Mn(xe,N,N+1.2),Mn(ce,N,N+.3)}function Dt(M,A,S){if(!ae||ie||!(A>0))return;A*=2.6;let N=ji(S),F=Wn(M),B=d.createGain(),Q=d.createBiquadFilter();B.gain.setValueAtTime(1e-4,N),B.gain.exponentialRampToValueAtTime(A,N+.01),B.gain.exponentialRampToValueAtTime(1e-4,N+.24),Q.type="lowpass",Q.frequency.value=1e3,Q.Q.value=.5,Q.connect(B),[[F,.6],[F*2,.3]].forEach(function(xe){let Re=d.createOscillator(),Xe=d.createGain();Re.type="sawtooth",Re.frequency.value=xe[0],Xe.gain.value=xe[1],Re.connect(Xe),Xe.connect(Q),Re.start(N),Re.stop(N+.3)});let se=d.createGain();se.gain.value=.6,B.connect(se),se.connect(v),B.connect(C),Mn(B,N,N+.3)}function hn(M,A){if(!ae||ie||!(M>0))return;let S=ji(A),N=d.createBufferSource(),F=d.createBiquadFilter(),B=d.createGain();N.buffer=Wt,F.type="bandpass",F.frequency.value=1500,F.Q.value=.6,B.gain.setValueAtTime(M,S),B.gain.exponentialRampToValueAtTime(1e-4,S+.045),N.connect(F),F.connect(B),B.connect(v),B.connect(C),N.start(S),Mn(B,S,S+.1)}function ps(M,A,S){if(!ae||ie)return;let N=ji(A),F=d.createBufferSource(),B=d.createBiquadFilter(),Q=d.createGain();F.buffer=si,F.loop=!0,B.type="bandpass",B.frequency.value=2600,B.Q.value=.4,Q.gain.setValueAtTime(1e-4,N),Q.gain.exponentialRampToValueAtTime(M,N+S),Q.gain.exponentialRampToValueAtTime(1e-4,N+S+.08),F.connect(B),B.connect(Q),Q.connect(v),Q.connect(C),F.start(N),F.stop(N+S+.2)}function Vi(M,A,S,N,F,B,Q){(Q||la)[M].forEach(function(se){Y(se[0],N,A+se[1]*S,se[2]*S*.95),B&&Y(se[0]-12,N*.55,A+se[1]*S,se[2]*S*.95,.06,4.2),F&&It(Wn(se[0]+12)/Jt,N*.5,Math.max(0,A+se[1]*S-d.currentTime),2.2,ni)})}function ca(M,A,S,N,F,B){if(!pi){let gt=document.querySelector(".lw-weg");pi=Math.max(4e3,(gt?gt.offsetHeight:0)-innerHeight)}let Q=wn<0?0:A-wn,se=Math.abs(Q)*pi,xe=Q>0;wn=A,qn=A,We=N?5:A<I.ideen[0]?0:A<I.ring[0]?1:A<I.zuend?2:A<I.linie?3:4,A<I.loesungen-.02?Mt=0:A>=I.linie&&(Mt=8),A<I.ideen[0]?we=0:A>=I.ring[0]&&(we=1),yn=We===4?p((A-I.linie)/(he-I.linie),0,1):0,Yt=f(.84,.97,A),fe+=(B-fe)*(1-Math.exp(-M*4));let Re=Math.min(1,fe*1.6);ot+=(Re-ot)*(1-Math.exp(-M*(Re>ot?5:.7))),Ln&&F<Ut&&(ot=Math.max(ot,.7));let Xe=We===4&&!Ln?f(.93,.985,yn):0;(Math.abs(Xe-Zt)>.03||Xe===0!=(Zt===0))&&(Zt=Xe,ve||v.gain.setTargetAtTime(ci(),F,.08)),c==="r"?al(se,xe,F):Hi(F)}function al(M,A,S){if(We===0||We===2)Oe!==0&&S>ti&&An(0),gn=0;else if(We===1){let F=Math.min(3,Math.floor(we*4));F!==gn&&(gn=F,An(F),A&&(Y(Dn[F]+12,.05,0,2.8,.25),me(Dn[F],.12)))}let N=-1;if(We===4&&yn<.93&&(N=Math.min(31,Math.floor(yn/.93*32))),N!==Li){if(N>=0&&A&&S-zi>.05){zi=S;let F=N>>3;F!==on&&(on=F,An([0,2,1,0][F]),Y([69,72,74,76][F],.06+.012*F,0,2.4,.12),me(bs[F],.22+.06*F)),Dt(bs[F]+(N%2?12:0),(.05+.05*yn)*(N%4===0?1.3:1)),N%4===2&&me(bs[F],.08+.12*yn),N===26&&ps(.05,0,1.2)}Li=N}if(We!==4&&(on=-1),(We===3||We===5)&&S>ti){ui+=M;let F=We===3?115:95*(1+1.5*Yt);if(ui>=F&&(ui=0,S-zi>.07)){zi=S;let B=Xn%16,Q=1-.65*Yt;We===5&&B===0&&Xn>0&&(ri=(ri+1)%4,An(ri),me(Dn[ri],.2*Q),Yt<.3&&S-Ot>1.7&&(Ot=S,Vi(ri,S+.02,.36,.06,!1))),Dt(Dn[Oe]+[0,12,7,12][B%4],We===3?.03+.03*fe:(.035+.045*fe)*Q),Xn++}}else ui=0}function ol(M){let A=ee%8,S=(ee>>3)%4;A===0&&S===0&&Se++;let N=We===0||We===2||We===4&&yn>.55,F=N?0:S,B=Dn[F],Q=ot,se=1-.7*Yt;if(A===0&&F!==Oe&&An(F,M),We===0)A===0&&me(38,.04,M);else if(We===1)A===0&&(me(B,.07+.1*Q,M),Y(B+12,.023+.016*we,M,ue*7,.3)),Q>.12&&Dt(B+(A%2?12:0),.02+.035*Q,M);else if(We===2){let xe=f(I.ring[0],I.zuend,qn);A%2===0&&me(A%4?45:38,.06+.2*xe,M),Dt(38+(A%2?12:0),.03+.05*xe,M),A===0&&Y(57,.04+.03*xe,M,ue*7,.2)}else if(We===3)A===0?me(B,.16+.1*Q,M):A===4&&me(B,.07+.06*Q,M),Dt(B+(A%2?12:0),.03+.04*Q,M),A===0&&Mt>=[1,3,5,7][S]&&Vi(S,M,ue*2,.05+.03*Q+.004*Mt,Mt>=7);else if(We===4){let xe=yn;if(Zt<.5){A===0||A===4||xe>.5&&(A===3||A===6)?me(B,(A===0?.2:.12)+.14*xe,M):xe>.72&&me(38,.05+.5*(xe-.72),M),xe>.84&&me(38,.04+.45*(xe-.72),M+ue/2),Dt(B+(A%2?12:0),.045+.05*xe,M),xe>.3&&(hn(.012+.035*xe,M),hn(.008+.025*xe,M+ue/2));let Re=Math.min(3,Math.floor(xe*4));if(Re!==on||A===0&&M-mi>ue*3.5){let Xe=Re!==on;on=Re,mi=M,Y([69,72,74,76][Re],.06+.04*xe,M,ue*(Xe&&A?5:7.5),.1),Re===3&&(Y(64,.05,M,ue*7.5,.12),Y(57,.05,M,ue*7.5,.12))}}}else{let xe=(.25+.75*Q)*se,Re=[.4,0,0,.16,.28,0,.2,0][A],Xe=Se===1&&gi,gt=Math.abs(M-kt)>.05;Re&&gt&&(Yt<.6||A===0)&&me(B,Re*xe,M),Xe&&A===0&&me(B-12,.19*xe,M),Yt<.6&&gt&&Dt(B+(A%2?12:0),(.03+.05*Q)*se,M),A===0&&(Se%2===1&&Yt<.5?Vi(S,M,ue*2,(.05+.05*Q)*se,!0,Xe):Y(B+24,(.035+.02*Q)*se,M,ue*7.5,.25)),Se%2===0&&(A===2||A===5)&&Yt<.6&&It(dn[4+ee*3%6],.03*xe,Math.max(0,M-d.currentTime),2)}We!==4&&(on=-1),ee++}let Fr=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],to=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],xv=[69,67,74,76],_v=[[66,67,71,74],[69,72,74,76]],Em=[0,7,12,0,7,12,0,7],Tm=[1.4,.8,.85,1.25,.8,.85,1.25,.8],Dc=0;function ll(M,A,S,N,F){Dt(M+12+Em[N],A*Tm[N],S),F&&Dt(M+24+Em[N],A*Tm[N]*.45,S)}function qf(M){let A=Math.max(M,K);for(;A-ue>M+.01;)A-=ue;if(A-Sn>ue*.9){Sn=A;let S=Dn[Oe]||Dn[0];me(S>46?S-12:S,.14,A),Dt(S+12,.07,A)}}function no(M,A){let S=d.createBufferSource(),N=d.createBiquadFilter(),F=d.createGain();S.buffer=ei(1.3,1.8),N.type="highpass",N.frequency.value=3200,N.Q.value=.5,F.gain.setValueAtTime(1e-4,M),F.gain.exponentialRampToValueAtTime(A,M+.03),F.gain.exponentialRampToValueAtTime(1e-4,M+1.25),S.connect(N),N.connect(F),F.connect(v),F.connect(C),S.start(M)}function yv(M){let A=ee%8,S=(ee>>3)%4;A===0&&S===0&&Se++,Jt!==1&&We!==5&&A===0&&(Jt=1,Oe=-1);let N=We===0||We===2?0:We===4&&yn>.55?1:S,F=Dn[N],B=ot,Q=1-.7*Yt;if(A===0&&N!==Oe&&An(N,M),We===0)A===0&&me(41,.04,M);else if(We===1)A===0&&(me(F,.07+.1*B,M),Y(F+12,.023+.016*we,M,ue*7,.3),Y(F+19,.011+.01*we,M,ue*7,.4)),B>.12&&Dt(F+(A%2?12:0),.02+.035*B,M);else if(We===2){let se=f(I.ring[0],I.zuend,qn);A%2===0&&me(A%4?36:41,.06+.2*se,M),Dt(41+(A%2?12:0),.03+.05*se,M),A===0&&Y(60,.04+.03*se,M,ue*7,.2)}else if(We===3)A===0?me(F,.16+.1*B,M):A===4&&me(F,.07+.06*B,M),Dt(F+[0,12,7,12][A%4],.03+.04*B,M),A===0&&Mt>=[1,3,5,7][S]&&Vi(S,M,ue*2,.05+.03*B+.004*Mt,Mt>=7,!1,Fr);else if(We===4){let se=yn;A===0||A===4||se>.5&&(A===3||A===6)?me(F,(A===0?.2:.12)+.14*se,M):se>.72&&me(36,.05+.5*(se-.72),M),se>.84&&me(36,.04+.45*(se-.72),M+ue/2),Dt(F+(A%2?12:0),.045+.05*se,M),se>.3&&(hn(.012+.035*se,M),hn(.008+.025*se,M+ue/2));let xe=Math.min(3,Math.floor(se*4));if(xe!==on||A===0&&M-mi>ue*3.5){let Re=xe!==on;on=xe,mi=M,Y([67,72,74,76][xe],.06+.04*se,M,ue*(Re&&A?5:7.5),.1),xe===3&&(Y(72,.042,M,ue*7.5,.12),Y(67,.042,M,ue*7.5,.12),Y(60,.036,M,ue*7.5,.12))}}else{let se=(.25+.75*B)*Q,xe=[.42,0,0,.14,.28,0,.2,.1][A],Re=Se===1&&gi,Xe=Se%2===1;xe&&(Yt<.6||A===0)&&me(F,xe*se,M),Re&&A===0&&me(F-12,.19*se,M),Yt<.6&&Dt(F+[0,12,7,12][A%4],(.03+.05*B)*Q,M),A===0&&(Yt<.5?(Y(F+12,(.026+.02*B)*Q,M,ue*7.5,.2,4.5),Vi(S,M,ue*2,(.05+.05*B)*Q,Xe||Re,!Xe||Re,Xe?Fr:to)):Y(F+24,(.035+.02*B)*Q,M,ue*7.5,.25))}We!==4&&(on=-1),ee++}function Mv(M,A,S){let N=ue*2;if(M==="ring")Y(48,.05,0,3.2,.3),Y(55,.04,0,3.2,.3),me(48,.22);else if(M==="muendung")Mt=Math.max(Mt,Math.min(8,A+1)),qf(S);else if(M==="zuenden2")Jt=1,vn(S),Mt=0,We=3,ee=0,K=S+.03,me(29,.28),Vi(0,S+.04,N,.08,!0,!1,Fr);else if(M==="bruch"){let F=S+2*N;Jt=1,vn(S),Pe(S),We=5,ee=0,Se=0,gi=!0,K=F,ot=Math.max(ot,.8),Ut=F+8*N,on=-1,Zt=0,ve||v.gain.setTargetAtTime(ci(),S,.015),An(0,S),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(B=>Y(B[0],B[1],S+.015,N*2.3,.045,B[2])),me(41,.3,S+.015),me(41,.15,S+N),Dt(41,.07,S+N),me(48,.2,S+1.5*N),Dt(48,.08,S+1.5*N),me(48,.25,S+1.75*N),Dt(53,.09,S+1.75*N),ps(.035,S+.9*N,1.05*N)}else if(M==="werk"){let F=S+2*N;vn(S),Pe(S),Jt=A?Math.pow(2,2/12):1,ee=0,Se=0,gi=!0,K=F,ot=Math.max(ot,.7),Ut=F+8*N,An(0,S),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(B=>Y(B[0],B[1],S+.012,N*2.2,.04,B[2])),me(41,.4,S+.012),me(29,.2,S+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(B=>It(Wn(B[0])/Jt,B[1],.015,4.5)),no(S,.06),me(36,.14,S+N),me(36,.19,S+1.5*N),Dt(48,.07,S+1.5*N),me(36,.25,S+1.75*N),Dt(48,.09,S+1.75*N),ps(.03,S+.9*N,1.05*N)}}function bv(M){let A=ee%8,S=(ee>>3)%4;A===0&&S===0&&Se++;let N=We===0||We===2||We===4&&yn>.55,F=N?0:S,B=Dn[F],Q=ot,se=1-.7*Yt,xe=A===0||A===3||A===6;if(A===0&&F!==Oe&&An(F,M),We===0)A===0&&me(38,.04,M);else if(We===1)A===0&&(me(B,.07+.1*Q,M),Y(B+12,.022+.015*we,M,ue*7,.3),Y(B+19,.013+.012*we,M,ue*7,.4)),Q>.12&&ll(B,.018+.03*Q,M,A);else if(We===2){let Re=f(I.ring[0],I.zuend,qn);xe&&me(38,.06+.2*Re,M),ll(38,.03+.045*Re,M,A),A===0&&(Y(57,.04+.03*Re,M,ue*7,.2),Y(50,.03+.02*Re,M,ue*7,.2))}else if(We===3){if(A===0?me(B,.16+.1*Q,M):xe&&me(B,.06+.06*Q,M),ll(B,.028+.038*Q,M,A,Mt>=5),A===0&&Mt>=[1,3,5,7][S]){let Re=xv[S];Y(Re,.045+.03*Q+.004*Mt,M,ue*7.5,.2,4),Y(Re-12,.03+.015*Q,M,ue*7.5,.25,4),Mt>=7&&It(Wn(Re+12)/Jt,.03,Math.max(0,M-d.currentTime),2.6,ni)}}else if(We===4){let Re=yn;xe?me(B,(A===0?.2:.11)+.14*Re,M):Re>.72&&me(38,.05+.5*(Re-.72),M),Re>.84&&me(38,.04+.45*(Re-.72),M+ue/2),ll(B,.04+.045*Re,M,A,Re>.4),Re>.3&&(hn(.012+.035*Re,M),hn(.008+.025*Re,M+ue/2));let Xe=Math.min(3,Math.floor(Re*4));if(Xe!==on||A===0&&M-mi>ue*3.5){let gt=Xe!==on;on=Xe,mi=M,Y([69,71,74,76][Xe],.06+.04*Re,M,ue*(gt&&A?5:7.5),.1),Xe===3&&(Y(69,.05,M,ue*7.5,.12),Y(62,.05,M,ue*7.5,.12))}}else{let Re=(.25+.75*Q)*se,Xe=[.44,0,0,.24,0,0,.3,0][A],gt=Se===1&&gi,ce=gt||Dc>0;if(Xe&&(Yt<.6||A===0)&&me(B,Xe*Re,M),A===0&&(gt||Q>.5)&&me(B-12,.17*Re,M),Yt<.6&&(ll(B,(.03+.045*Q)*se,M,A,ce||Q>.35),Q>.3&&A%2&&hn(.008+.02*Q,M)),A===0){let je=_v[(Se+1)%2][S],Ct=(.05+.045*Q)*se;Yt<.5?(Y(je,Ct,M,ue*7.6,.16,4),Y(je-12,Ct*.6,M,ue*7.6,.2,4.2),Y(B+12,Ct*.5,M,ue*7.6,.25,4.5),(ce||Se%2===0)&&It(Wn(je+12)/Jt,Ct*.5,Math.max(0,M-d.currentTime),3,ni)):Y(B+24,(.035+.02*Q)*se,M,ue*7.5,.25)}}We!==4&&(on=-1),ee++}function Sv(M,A,S){let N=ue*2;if(M==="ring")Y(45,.05,0,3.2,.3),Y(52,.04,0,3.2,.3),me(45,.22);else if(M==="muendung")Mt=Math.max(Mt,Math.min(8,A+1)),qf(S);else if(M==="zuenden2")vn(S),Mt=0,We=3,ee=0,K=S+.03,Dc=0,me(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(F=>Y(F[0],F[1],S+.04,N*3.4,.08,4));else if(M==="bruch"){let F=S+2*N;vn(S),Pe(S),We=5,ee=0,Se=0,gi=!0,Dc=0,K=F,ot=Math.max(ot,.8),Ut=F+8*N,on=-1,Zt=0,ve||v.gain.setTargetAtTime(ci(),S,.015),An(0,S),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(B=>Y(B[0],B[1],S+.015,N*2.3,.045,B[2])),me(38,.3,S+.015),Dt(50,.06,S+N),Dt(57,.075,S+1.5*N),Dt(62,.09,S+1.75*N),hn(.03,S+1.5*N),hn(.04,S+1.75*N),ps(.035,S+.9*N,1.05*N)}else if(M==="werk"){let F=S+2*N;vn(S),Pe(S),ee=0,Se=0,gi=!0,Dc=A?1:0,K=F,ot=Math.max(ot,.7),Ut=F+8*N,An(0,S),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(B=>Y(B[0],B[1],S+.012,N*2.6,.03,B[2])),me(38,.42,S+.012),me(26,.24,S+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(B=>It(Wn(B[0])/Jt,B[1],.015,5)),no(S,.055),hn(.025,S+1.5*N),hn(.035,S+1.75*N),ps(.03,S+.8*N,1.15*N)}}let Vn=st?c==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;Vn&&!Vn.episch&&(Vn.episch=Vn.sanft);let wv=I.werk1[0]+.68*(I.werk1[1]-I.werk1[0]),Ev=I.werk2[0]+.68*(I.werk2[1]-I.werk2[0]),ms=0,cl=M=>M>46?M-12:M,Tv=M=>M.map(A=>[A[0]-12,A[1],A[2]]);function Am(){let M=qn;if(M<I.werk1[0]-.01?ms=0:M>I.werk2[1]+.012?ms=2:M>I.werk1[1]+.012?ms=M<I.werk2[0]-.01?1:Math.max(1,ms):ms=Math.min(1,ms),We<2)return{m:We,e:0};if(We<4)return{m:2,e:0};if(We===4)return{m:3,e:yn,halt:yn>.86};if(ms===0){let A=p((M-he)/(wv-he),0,1);return{m:4,e:.4+.6*A,halt:A>.9}}if(ms===1){let A=p((M-I.werk1[2])/(Ev-I.werk1[2]),0,1);return A>.08?{m:4,e:.4+.56*A,halt:A>.82}:{m:5,e:0}}return{m:5,e:0}}function ns(M,A,S,N){if(ni.length>60){let gt=d?d.currentTime:0;ni=ni.filter(ce=>ce.bis>gt)}if(!ae||ie||!(A>0))return;A*=2.2;let F=ji(S),B=Wn(M),Q=Math.max(.3,N||1.2),se=d.createGain(),xe=d.createBiquadFilter();se.gain.setValueAtTime(1e-4,F),se.gain.linearRampToValueAtTime(A,F+.014),se.gain.setTargetAtTime(A*.28,F+.014,.32),se.gain.setTargetAtTime(1e-4,F+Q,.22),xe.type="lowpass",xe.Q.value=.3,xe.frequency.value=Math.min(1900,B*3.6),xe.connect(se),[[B,"triangle",.75],[B,"sine",.4],[B*2,"sine",.16]].forEach(function(gt){let ce=d.createOscillator(),je=d.createGain();ce.type=gt[1],ce.frequency.value=gt[0],je.gain.value=gt[2],ce.connect(je),je.connect(xe),ce.start(F),ce.stop(F+Q+1.4)});let Re=d.createGain();se.connect(Re),ni.push({g:Re,von:F,bis:F+Q+1.4});let Xe=d.createGain();Xe.gain.value=.55,Re.connect(Xe),Xe.connect(v),Re.connect(C)}function is(M,A,S,N,F,B,Q){let se=ue*2;M.forEach(function(xe){let Re=A+xe[1]*se,Xe=xe[2]*se*.95;N===1?ns(xe[0],S,Re,Xe+.4):Y(xe[0],S,Re,Xe,.07,Q),F&&Y(xe[0]-12,S*F,Re,Xe,.06,4.2),B&&It(Wn(xe[0]+12)/Jt,S*B,Math.max(0,Re-d.currentTime),2.2,ni)})}function Av(M){let A=ee%8,S=(ee>>3)%8,N=S%4;A===0&&S===0&&Se++;let F=Am(),B=ot,Q=1-.7*Yt,se=c==="v",xe=We===5?Vn.hub:1;Jt!==xe&&A===0&&(Jt=xe,Oe=-1);let Re=F.m<2?0:F.halt?Vn.dom:(F.m===4||F.m===3&&F.e>.6?Vn.epischF:Vn.sanftF)[N],Xe=Dn[Re],gt=cl(Xe);if(A===0&&Re!==Oe&&An(Re,M),A===0){let ce=F.m<2?1:F.m===2?.85:F.m===3?.9+.25*F.e:F.m===4?.6+.55*F.e:.42;Math.abs(ce-en)>.04&&(en=ce,ua(F.m===5?.5:1.1))}if(F.m===0)A===0&&me(gt,.04,M);else if(F.m===1)A===0&&(me(gt,.06+.08*B,M),Y(Xe+12,.02+.014*we,M,ue*7,.3),Y(Xe+19,.01+.01*we,M,ue*7,.4));else if(F.m===2||F.m===5){let ce=F.m===2&&We===3,je=F.m===5?.5*Q:We===2?1.1:.74+.035*Mt,Ct=(.5+.5*B)*je;A===0&&(Y(Xe+12,.022*Ct,M,ue*7.6,.3,3.6),ce&&me(gt,(.05+.07*B)*je,M),se?is(Vn.sanft[S],M,(.044+.03*B)*je,0,0,ce&&Mt>=4?.4:0,3.2):is(Vn.sanft[S],M,(.052+.03*B)*je,1,0,0)),se?(B>.1||ce)&&Dt(Xe+[0,7,12,7,12,7,12,7][A],(.012+.028*B)*je,M):(A%2===0&&Vn.tasten[Re].forEach(hi=>ns(hi,(.014+.012*B)*je*(A===0?1.2:.85),M,ue*1.8)),ce&&Mt>=4&&B>.1&&Dt(Xe+(A%2?12:0),(.008+.02*B)*je,M))}else if(F.m===3){let ce=F.e,je=(.5+.5*B)*(1.15+.5*ce),Ct=1-f(.15,.55,ce);A===0||A===4||ce>.6&&(A===3||A===6)?me(gt,((A===0?.1:.06)+.16*ce)*je,M):F.halt&&me(gt,(.05+.5*(ce-.72))*je,M),ce>.93&&me(gt,(.04+.45*(ce-.72))*je,M+ue/2),Dt(Xe+(A%2?12:0),(.028+.06*ce)*je,M),ce>.5&&(hn((.008+.03*ce)*je,M),ce>.8&&hn((.006+.02*ce)*je,M+ue/2)),!se&&A%2===0&&!F.halt&&Vn.tasten[Re].forEach(hi=>ns(hi,.02*je*(A===0?1.2:.85),M,ue*1.8)),A===0&&(Y(Xe+12,(.03+.03*ce)*je,M,ue*7.6,.25,4),F.halt?Vn.halt.forEach((hi,Di)=>Y(hi,(.045+.04*ce)*je*(Di===2?1:.8),M,ue*7.6,.1)):se?(Ct>.05&&is(Vn.sanft[S],M,(.04+.025*B)*Ct,0,0,0,3.2),ce>.6?is(Vn.episch[N],M,(.03+.05*ce)*je,0,.5,0):ce>.3?is(Tv(Vn.episch[N%2]),M,(.036+.04*ce)*je,0,0,0,4):N%2===0&&is([[50,0,1],[55,1,3]],M,(.034+.03*ce)*je,0,0,0,4)):(is(Vn.sanft[S],M,.056*je,1,0,0),ce>.45?is(Vn.sanft[S],M,(.02+.05*ce)*je,0,ce>.7?.5:0,0):ce>.12&&is([[Vn.sanft[S][0][0]-12,0,2]],M,(.03+.03*ce)*je,0,0,0,4)))}else{let ce=F.e,je=Se===1&&gi,Ct=(.3+.7*B)*(.6+ce),hi=[1,0,0,ce>.45?.45:0,.6,0,ce>.45?.5:0,ce>.7?.3:0][A];F.halt?(me(gt,(A===0?.2:.06+.3*(ce-.5))*Ct,M),ce>.93&&me(gt,(.05+.3*(ce-.5))*Ct,M+ue/2)):hi&&me(gt,.34*hi*Ct,M),A===0&&(je||ce>.7)&&gt-12>=28&&me(gt-12,.16*Ct,M),Dt(Xe+(A%2?12:0),(.03+.05*ce)*Ct,M),ce>.55&&Dt(Xe+12+[0,7,12,7][A%4],(.018+.03*ce)*Ct,M),ce>.8&&Dt(Xe+(A%2?0:12),(.02+.03*ce)*Ct,M+ue/2),ce>.6&&(A%2&&hn((.01+.03*ce)*Ct,M),ce>.85&&hn((.008+.02*ce)*Ct,M+ue/2)),!se&&A%2===0&&Vn.tasten[Re].forEach(Di=>ns(Di,.02*Ct,M,ue*1.8)),A===0&&(Y(Xe+12,(.026+.02*ce)*Ct,M,ue*7.6,.2,4.5),F.halt?Vn.halt.forEach((Di,ha)=>{Y(Di,(.045+.035*ce)*Ct,M,ue*7.6,.1),ha===2&&Y(Di+12,(.03+.03*ce)*Ct,M,ue*7.6,.1)}):is(Vn.episch[S],M,(.05+.05*ce)*Ct,0,je||ce>.5?.55:0,je||ce>.66?.5:0))}ee++}function Rv(M,A,S){let N=ue*2,F=Vn.klang,B=cl(Dn[0]);M==="ring"?(vn(S),Pe(S),ee=0,Se=0,K=S+.03,An(0,S),Vn.tasten&&F.slice(0,6).forEach((Q,se)=>ns(Q,.034,S+.03+se*.09,3)),F.slice(0,6).forEach((Q,se)=>Y(Q,(.06-.004*se)*(Vn.tasten?.6:1),S+.02+se*.06,N*4.5,.35,3.8)),me(B,.28,S+.02)):M==="muendung"?(Mt=Math.max(Mt,Math.min(8,A+1)),qf(S)):M==="zuenden2"?(Jt=1,vn(S),Pe(S),Mt=0,We=3,ee=0,Se=0,K=S+.03,An(0,S),me(B,.24,S+.02),Y(F[0],.042,S+.02,N*4,.12,4),Y(F[1],.03,S+.02,N*4,.12,4)):M==="bruch"?(vn(S),Pe(S),Jt=Vn.hub,We=5,ms=0,ee=0,Se=0,gi=!0,K=S+.02,ot=Math.max(ot,.8),Ut=S+8*N,on=-1,Zt=0,ve||v.gain.setTargetAtTime(ci(),S,.015),An(0,S),[[F[0],.034,5.5],[F[1],.024,5],[F[2],.032,5],[F[3],.026,4.5],[F[4],.024,4]].forEach(Q=>Y(Q[0],Q[1],S+.015,N*3.2,.045,Q[2])),B-12>=28&&me(B-12,.2,S+.015),no(S,.04)):M==="werk"&&(vn(S),Pe(S),ms=A+1,ee=0,Se=0,gi=!1,K=S+4*N,Ut=0,en=.42,ua(.45),An(0,S),F.forEach((Q,se)=>Y(Q,[.042,.03,.042,.034,.034,.04,.034,.03,.034][se],S+.012,N*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][se])),me(B,.46,S+.012),B-12>=28&&me(B-12,.26,S+.012),Vn.glocken.forEach((Q,se)=>It(Wn(Q)/Jt,[.09,.075,.065,.05][se],.015,5)),no(S,.065))}let kn=jt?c==="x"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Fr.concat(to)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]}:null,Cv=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],Rm=-99;function Xf(M,A,S,N,F){let B=kn.tasten[M],Q=[B[0],B[1],B[2],B[1],B[0]+12,B[1],B[2],B[1]][A],se=S*(A===0?1.25:A===4?1.1:.8);ns(Q,se,N,ue*2.4),F>0&&ns(Q+12,se*F*.7,N,ue*2)}function Pv(M,A,S,N,F){let B=Cv[A%4][S];if(B<0||!(N>0))return;let Q=kn.tasten[M],se=[Q[0]+24,Q[1]+24,Q[2]+24,Q[0]+36,Q[1]+36][B];It(Wn(se)/Jt,N,Math.max(0,F-d.currentTime),2.6,ni),ns(se-12,N*(S%4===0?.55:.4),F,ue*3)}function Iv(M,A){let S=Math.max(A,K);for(;S-ue>A+.01;)S-=ue;if(S<Sn+ue*.9&&(S=Sn+ue),S>A+ue*6)return;Sn=S;let N=kn.lsg[Math.max(0,Math.min(7,M))],F=Math.max(0,S-d.currentTime);ns(N,.09,S,1.7),ns(N-12,.04,S,1.5),It(Wn(N+12)/Jt,.075,F,3.2),It(Wn(N+19)/Jt,.028,F+ue,2.4),M>=7&&It(Wn(N+24)/Jt,.03,F+2*ue,3.2),me(cl(Dn[Oe]||Dn[0]),.06,S)}function Lv(M){let A=ee%8,S=(ee>>3)%8,N=S%4;A===0&&S===0&&Se++;let F=Am(),B=ot,Q=1-.7*Yt,se=We===5?kn.hub:1;Jt!==se&&A===0&&(Jt=se,Oe=-1);let xe=F.m===3&&F.e>.55,Re=F.m<2?0:F.halt||xe?kn.dom:kn.folge[N],Xe=Dn[Re],gt=cl(Xe);if(A===0&&Re!==Oe&&An(Re,M),A===0){let ce=F.m<2?.5:F.m===2?.3:F.m===3?.3+.25*F.e:F.m===4?.32+.28*F.e:.1;Math.abs(ce-en)>.03&&(en=ce,ua(F.m===5?.5:1.1))}if(F.m===0)A===0&&me(gt,.04,M);else if(F.m===1)A===0&&(me(gt,.05+.07*B,M),Y(Xe+12,.018+.012*we,M,ue*7,.3,3.4)),A%2===0&&we>.3&&ns(kn.tasten[0][(A>>1)%3],.01+.014*we,M,ue*2.4);else if(F.m===2){let ce=We===3,je=ce?.82+.04*Mt:.9,Ct=(.6+.4*B)*je;Xf(Re,A,(.02+.012*B)*je,M,0),A===0&&(Y(Xe+12,.02*Ct,M,ue*7.6,.3,3.4),ce&&me(gt,(.05+.06*B)*je,M),is(kn.mel[S],M,(.056+.028*B)*je,kn.wie,kn.wie?ce&&Mt>=4?.35:0:ce&&Mt>=6?.4:0,kn.wie||ce&&Mt>=3?.4:.22,3.2)),ce&&Mt>=2&&Dt(Xe+(A%2?12:0),(.006+.004*Mt+.016*B)*je,M),ce&&Mt>=5&&A===4&&me(gt,.045*je,M)}else if(F.m===3){let ce=F.e,je=(.55+.45*B)*(1.15+.75*ce)*(kn.wie?1.35:1);if(A===0||A===4||ce>.5&&(A===3||A===6)?me(gt,((A===0?.12:.07)+.16*ce)*je,M):ce>.72&&me(gt,(.04+.5*(ce-.72))*je,M),ce>.86&&me(gt,(.04+.45*(ce-.72))*je,M+ue/2),Dt(Xe+(A%2?12:0),(.03+.06*ce)*je,M),ce>.4&&Dt(Xe+12+[0,7,12,7][A%4],(.012+.035*ce)*je,M),ce>.82&&Dt(Xe+(A%2?0:12),(.02+.03*ce)*je,M+ue/2),ce>.3&&(hn((.01+.03*ce)*je,M),ce>.6&&hn((.006+.022*ce)*je,M+ue/2)),Xf(Re,A,(.022+.014*ce)*je,M,ce>.3?ce:0),!xe)A===0&&(Y(Xe+12,(.03+.03*ce)*je,M,ue*7.6,.25,3.8),is(kn.mel[S],M,(.06+.04*ce)*je,kn.wie,kn.wie?0:.3+.5*ce,.4,3.4),kn.wie&&ce>.15&&is(kn.mel[S],M,(.02+.07*ce)*je,0,ce>.35?.5:0,0,3.4));else{let Ct=Math.min(3,Math.floor((ce-.55)/.45*4));if(Ct!==on||A===0&&M-mi>ue*3.5){let hi=Ct!==on,Di=ue*(hi&&A?5:7.5),ha=kn.steig[Ct];on=Ct,mi=M,Y(ha,(.065+.045*ce)*je,M,Di,.1),Y(ha-12,(.04+.03*ce)*je,M,Di,.1,4.2),hi&&It(Wn(ha+12)/Jt,.04,Math.max(0,M-d.currentTime),2.4,ni),Ct>=2&&Y(kn.halt[0]-12,.04*je,M,Di,.12,4),Ct===3&&kn.halt.forEach(Fv=>Y(Fv,.044*je,M,Di,.12))}}}else if(F.m===4){let ce=F.e,je=Se===1&&gi,Ct=(.3+.7*B)*(.75+1.25*ce),hi=[1,0,0,ce>.45?.45:0,.6,0,ce>.45?.5:0,ce>.7?.3:0][A];F.halt?(me(gt,(A===0?.2:.06+.3*(ce-.5))*Ct,M),ce>.93&&me(gt,(.05+.3*(ce-.5))*Ct,M+ue/2)):hi&&me(gt,.34*hi*Ct,M),A===0&&(je||ce>.7)&&gt-12>=28&&me(gt-12,.16*Ct,M),Dt(Xe+(A%2?12:0),(.03+.05*ce)*Ct,M),ce>.55&&Dt(Xe+12+[0,7,12,7][A%4],(.018+.03*ce)*Ct,M),ce>.8&&Dt(Xe+(A%2?0:12),(.02+.03*ce)*Ct,M+ue/2),ce>.6&&(A%2&&hn((.01+.03*ce)*Ct,M),ce>.85&&hn((.008+.02*ce)*Ct,M+ue/2)),F.halt||Xf(Re,A,.026*Ct,M,.7),A===0&&(Y(Xe+12,(.02+.014*ce)*Ct,M,ue*7.6,.2,3.6),F.halt?kn.halt.forEach((Di,ha)=>{Y(Di,(.045+.035*ce)*Ct,M,ue*7.6,.1),ha===2&&Y(Di+12,(.03+.03*ce)*Ct,M,ue*7.6,.1)}):is(kn.mel[S],M,(.052+.05*ce)*Ct,0,je||ce>.5?.55:.25,je||ce>.66?.5:.28))}else{let ce=f(0,8*ue,M-Rm),je=(.62+.38*B)*Q*(.4+.6*ce);Pv(Re,S,A,.085*je,M),A===0&&(Y(Xe+12,.019*je,M,ue*7.6,.4,3.2),ns(kn.tasten[Re][0],.032*je,M,ue*6),ns(kn.tasten[Re][2],.022*je,M,ue*6))}xe||(on=-1),ee++}function Dv(M,A,S){let N=ue*2,F=kn.klang,B=cl(Dn[0]);M==="ring"?(vn(S),Pe(S),ee=0,Se=0,K=S+2*N,An(0,S),F.slice(1,8).forEach((Q,se)=>ns(Q,(kn.wie?.05:.04)+.003*se,S+.03+se*.085,3.2)),It(Wn(F[8])/Jt,.055,.03+7*.085,3.4),F.slice(0,5).forEach((Q,se)=>Y(Q,.034-.003*se,S+.02+se*.06,N*4,.35,3.6)),me(B,.26,S+.02)):M==="muendung"?(Mt=Math.max(Mt,Math.min(8,A+1)),Iv(A,S)):M==="zuenden2"?(Jt=1,vn(S),Pe(S),Mt=0,We=3,ee=0,Se=0,K=S+.03,An(0,S),me(B,.22,S+.02),Y(F[0],.036,S+.02,N*4,.12,3.8),Y(F[1],.026,S+.02,N*4,.12,3.8)):M==="bruch"?(vn(S),Pe(S),Jt=kn.hub,We=5,ms=0,ee=0,Se=0,gi=!0,K=S+.02,ot=Math.max(ot,.8),Ut=S+8*N,on=-1,Zt=0,ve||v.gain.setTargetAtTime(ci(),S,.015),An(0,S),[[F[0],.034,5],[F[1],.024,4.6],[F[2],.032,4.6],[F[3],.026,4.2],[F[4],.024,4]].forEach(Q=>Y(Q[0],Q[1],S+.015,N*3.2,.045,Q[2])),B-12>=28&&me(B-12,.2,S+.015),no(S,.04)):M==="werk"&&(vn(S),Pe(S),ms=A+1,ee=0,Se=0,gi=!1,K=S+2*N,Ut=0,Rm=S,en=.1,ua(.45),An(0,S),F.forEach((Q,se)=>Y(Q,[.04,.028,.04,.034,.034,.04,.034,.03,.034][se],S+.012,N*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][se])),me(B,.46,S+.012),B-12>=28&&me(B-12,.26,S+.012),kn.glocken.forEach((Q,se)=>It(Wn(Q)/Jt,[.09,.075,.065,.05][se],.015,5)),no(S,.065))}function Uv(M,A,S){if(jt){Dv(M,A,S);return}if(st){Rv(M,A,S);return}if(c==="t"){Mv(M,A,S);return}if(c==="u"){Sv(M,A,S);return}if(M==="ring"?(Y(45,.05,0,3.2,.3),Y(52,.04,0,3.2,.3),me(45,.22)):M==="muendung"&&(Mt=Math.max(Mt,Math.min(8,A+1))),M==="werk"&&c==="r"&&(me(38,.45),me(26,.25),A===0?(An(3),[48,55,64].forEach(N=>Y(N,.06,0,3,.1))):(An(0),[50,57,62].forEach(N=>Y(N,.06,0,3,.1))),ri=Oe,Xn=1,Ot=S),c==="r"){if(M==="zuenden2")Mt=0,An(0),me(38,.45),me(26,.28),Vi(0,S+.06,.3,.085,!0),Ot=S;else if(M==="muendung"){let N=A%4;An(N),me(Dn[N],A>=4?.3:.16),Vi(N,S+.03,.27,A>=4?.08:.06,A>=4),Ot=S,Xn=0}else if(M==="bruch"){We=5,Xn=0,ri=0,ui=0;let N=.7,F=4*N,B=S+.3;ti=B+4*F+2.5;for(let se=0;se<4;se++){let xe=B+se*F;An(se,xe),Vi(se,xe,N,.1,!0),me(Dn[se],.42,xe),me(Dn[se],.2,xe+2*N),me(Dn[se],.14,xe+3.5*N);for(let Re=0;Re<8;Re++)Dt(Dn[se]+(Re%2?12:0),.05,xe+Re*N/2)}let Q=B+4*F;An(0,Q),Y(74,.11,Q,3.2),Y(62,.08,Q,3.2),me(38,.5,Q),me(26,.3,Q),It(Wn(86),.06,Q-d.currentTime,4)}}else if(M==="zuenden2")vn(S),Mt=0,We=3,ee=0,K=S+.03,me(26,.28),Vi(0,S+.04,ue*2,.08,!0);else if(M==="muendung"){let N=Math.max(S,K);for(;N-ue>S+.01;)N-=ue;N-Sn>ue*.9&&(Sn=N,me(Dn[Oe],.14,N),Dt(Dn[Oe]+12,.07,N))}else if(M==="bruch"){let N=ue*2,F=S+2*N;vn(S),We=5,ee=0,Se=0,gi=!0,K=F,ot=Math.max(ot,.8),Ut=F+8*N,on=-1,Pe(S),Zt=0,ve||v.gain.setTargetAtTime(ci(),S,.015),An(0,S),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(B=>Y(B[0],B[1],S+.015,N*2.3,.045,B[2])),me(38,.3,S+.015),me(38,.15,S+N),Dt(38,.07,S+N),me(45,.2,S+1.5*N),Dt(45,.08,S+1.5*N),me(45,.25,S+1.75*N),Dt(50,.09,S+1.75*N),ps(.035,S+.9*N,1.05*N)}else if(M==="werk"){let N=ue*2,F=Dn[Oe]||38,B=0;for(let Q=K-ue;Q>S+.012;Q-=ue)B++;vn(S),Pe(S);for(let Q=1;Q<=B;Q++)(ee-Q)%32===0&&Se--;ee=Math.max(0,ee-B),K=S+.012,kt=K,gi=!1,ot=Math.max(ot,.6),Ut=S+4*N,[[F,.05,5.5],[F+12,.06,5],[F+19,.05,5],[F+24,.06,4],[F+31,.045,3.4],[F+36,.05,3.2]].forEach(Q=>Y(Q[0],Q[1],S+.012,N*2.1,.04,Q[2])),me(F,.4,S+.012),me(F-12,.2,S+.012),[[F+36,.085],[F+43,.07],[F+48,.055]].forEach((Q,se)=>It(Wn(Q[0]),Q[1],.015+se*.012,4.2));{let Q=d.createBufferSource(),se=d.createBiquadFilter(),xe=d.createGain();Q.buffer=ei(1.3,1.8),se.type="highpass",se.frequency.value=2600,se.Q.value=.5,xe.gain.setValueAtTime(1e-4,S),xe.gain.exponentialRampToValueAtTime(.055,S+.03),xe.gain.exponentialRampToValueAtTime(1e-4,S+1.2),Q.connect(se),se.connect(xe),xe.connect(v),xe.connect(C),Q.start(S)}}}function ua(M){if(!d)return;let A=d.currentTime,S=[.17,.13,.1*Ae,.085*Ae,.07*Ae];W.forEach((N,F)=>{N.g.gain.setTargetAtTime(S[F]*en,A,M||1.4)}),_.frequency.setTargetAtTime(230+2500*Math.pow(Ae,1.4),A,1)}function Cm(){if(ie||!d&&!Zs())return!1;if(d.state==="suspended"&&d.resume(),!ae){ae=!0,v.gain.setTargetAtTime(ci(),d.currentTime,.9),ua();try{sessionStorage.setItem("lw-ton","an")}catch{}}return Ln&&!Ft&&(Ft=setInterval(function(){ae&&!ie&&!ve&&!document.hidden&&d.state==="running"&&wn>=0&&Hi(d.currentTime)},90)),!0}return{start:Cm,laeuft:()=>ae&&!ie,aus:()=>ie,voraus:()=>d&&Ln?+(K-d.currentTime).toFixed(3):null,schalte(){ie=!ie;try{sessionStorage.setItem("lw-ton",ie?"aus":"an")}catch{}return ie?(d&&v.gain.setTargetAtTime(0,d.currentTime,.15),ae=!1):Cm(),!ie},takt(M,A,S,N,F){if(!ae||ie)return;let B=d.currentTime;Math.abs((F||0)-ge)>.02&&(ge=F||0,ve||v.gain.setTargetAtTime(ci(),B,2.2));let Q=(jt?.55:1)*(N?(.35+.65*f(he+.005,.62,A))*(1-.72*f(.84,.97,A))*(st&&ms?.5:1):st&&A>=I.ring[0]?.2+.12*f(I.linie,he,A):0);Math.abs(Q-Ae)>.02&&(Ae=Q,ua());let se=Math.min(1,Math.abs(S)*9);z.gain.setTargetAtTime(se*.16,B,.12),ne.frequency.setTargetAtTime(350+se*1500,B,.2),Yn&&ca(M,A,S,N,B,se);{let xe=A>=I.eng[0]&&A<I.zuend?Math.floor((A-I.eng[0])/(I.zuend-I.eng[0])*6):-1;xe>$t&&xe>=0&&S>0&&(It(Nn[xe],.03+.006*xe,0,1.3),Yn&&me(xe%2?rt+7:rt,.1+.035*xe)),$t=xe}if(ht+=M,!Yn&&ht>13&&(ht=0,Oe=(Oe+1)%Rt.length,W.forEach((xe,Re)=>xe.os.forEach(Xe=>Xe.frequency.setTargetAtTime(Rt[Oe][Re],B,1.3)))),At-=M*(1+se*2),At<=0){At=((N?.7:1.8)+Math.random()*(N?1.9:3.2))*(1+2.5*ge);let xe=N?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);st&&A>=I.ring[0]||It(dn[xe]*(Oe===1&&!Yn?.943874:1),(N?.05:.035)*(1-.5*ge),0,3)}},ereignis(M,A){if(!ae||ie)return;let S=d.currentTime;if(Yn&&Uv(M,A,S),M==="bruch"){let N=d.createOscillator(),F=d.createGain();N.type="sine",N.frequency.setValueAtTime(96,S),N.frequency.exponentialRampToValueAtTime(30,S+1.5);let B=st?.36:Ln?.6:1;F.gain.setValueAtTime(.9*B,S),F.gain.exponentialRampToValueAtTime(1e-4,S+2),N.connect(F),F.connect(v),N.start(S),N.stop(S+2.1);let Q=d.createBufferSource(),se=d.createBiquadFilter(),xe=d.createGain();Q.buffer=ei(1.6,1.5),se.type="lowpass",se.frequency.setValueAtTime(8e3,S),se.frequency.exponentialRampToValueAtTime(160,S+1.4),xe.gain.value=.4*B,Q.connect(se),se.connect(xe),xe.connect(v),xe.connect(C),Q.start(S),(Qe==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:Qe==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:c==="u"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((Re,Xe)=>It(Re,(st?.07:.11)*(B<1?.7:1),.03+Xe*.07,4.5)),Ae=.5,ua()}else if(M==="werk"&&!Ln){let N=d.createOscillator(),F=d.createGain();N.type="sine",N.frequency.setValueAtTime(110,S),N.frequency.exponentialRampToValueAtTime(41,S+1.2),F.gain.setValueAtTime(.55,S),F.gain.exponentialRampToValueAtTime(1e-4,S+1.6),N.connect(F),F.connect(v),N.start(S),N.stop(S+1.7);let B=d.createBufferSource(),Q=d.createBiquadFilter(),se=d.createGain();B.buffer=ei(1.3,1.8),Q.type="lowpass",Q.frequency.setValueAtTime(400,S),Q.frequency.exponentialRampToValueAtTime(5200,S+.5),se.gain.value=.16,B.connect(Q),Q.connect(se),se.connect(v),se.connect(C),B.start(S),(c==="s"?A?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:A?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((xe,Re)=>It(xe,.1-Re*.012,.04+Re*.09,4.2))}else if(M==="ring"){Qe==="w"?(It(1318.51,.075,0,3.6),It(2637.02,.03,.02,3),It(1760,.035,.09,3.2)):(It(1174.66,.075,0,3.6),It(2349.32,.04,.02,3),It(1760,.035,.09,3.2));let N=d.createBufferSource(),F=d.createBiquadFilter(),B=d.createGain();N.buffer=ei(1.1,1.6),F.type="bandpass",F.Q.value=1.1,F.frequency.value=1500,B.gain.setValueAtTime(1e-4,S),B.gain.exponentialRampToValueAtTime(.04,S+.12),B.gain.exponentialRampToValueAtTime(1e-4,S+1),N.connect(F),F.connect(B),B.connect(v),B.connect(C),N.start(S)}else if(M==="enger")It(Qe==="w"?659.25:587.33,.03,.1,2);else if(M==="zuenden2"){let N=d.createOscillator(),F=d.createOscillator(),B=d.createGain();N.type="sine",F.type="sine",N.frequency.value=Qe==="v"?98:Qe==="w"?110:65.41,F.frequency.value=N.frequency.value*2;let Q=d.createGain();Q.gain.value=.3,F.connect(Q),Q.connect(B),B.gain.setValueAtTime(1e-4,S),B.gain.exponentialRampToValueAtTime(.4,S+.02),B.gain.exponentialRampToValueAtTime(1e-4,S+1.4),N.connect(B),B.connect(v),B.connect(C),N.start(S),F.start(S),N.stop(S+1.5),F.stop(S+1.5);let se=d.createBufferSource(),xe=d.createBiquadFilter(),Re=d.createGain();se.buffer=ei(.7,3),xe.type="lowpass",xe.frequency.value=1500,xe.Q.value=.5,Re.gain.value=.13,se.connect(xe),xe.connect(Re),Re.connect(v),Re.connect(C),se.start(S),(Qe==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((Xe,gt)=>It(Xe[0],Xe[1],.02+gt*.045,4.2))}else if(M==="muendung"&&!jt){let N=dn[2+A%8];It(N,.05,0,3.4),It(N*1.5,.018,.06,2.6);let F=d.createOscillator(),B=d.createGain();F.type="sine",F.frequency.value=N/4,B.gain.setValueAtTime(1e-4,S),B.gain.exponentialRampToValueAtTime(.07,S+.12),B.gain.exponentialRampToValueAtTime(1e-4,S+1.6),F.connect(B),B.connect(v),F.start(S),F.stop(S+1.7)}else if(M==="zuenden")It(1174.66,.11,0,3.6),It(2349.32,.035,.015,2.2),It(1760,.045,.11,3.2);else if(M==="welle")It(dn[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(M==="tipp")It(dn[4+A%9],.016,0,.8);else if(M==="funke")It(1174.66,.09,0,3),It(1760,.06,.12,3.4);else if(M==="feld")It(1174.66,.045,0,2.6),It(1760,.03,.12,2.8);else if(M==="bahn")It(dn[2+A%7],.04,0,2.2);else if(M==="idee")we=p(A,0,1);else if(M==="wunsch"){let N=_n[Math.min(_n.length-1,Math.floor(we*_n.length))];Ys(N,.13),It(N*1.5,.04,.07,2.2)}},ducke(M){ve=M,d&&ae&&v.gain.setTargetAtTime(ci(),d.currentTime,M?Ln?.7:.25:.8)},pegel(){if(!k)return 0;let M=new Float32Array(k.fftSize);k.getFloatTimeDomainData(M);let A=0;for(let S=0;S<M.length;S++)A+=M[S]*M[S];return Math.sqrt(A/M.length)},zustand(){return d?d.state:"keiner"},messer(){return k},leiser(){return ge},stille(M){Math.abs(M-ds)<.01||(ds=M,d&&ae&&!ve&&v.gain.setTargetAtTime(ci(),d.currentTime,.6))},stilleWert(){return ds}}})(r);function ir(c){let d=c.length,v=[];for(let _=0;_<d;_++){let C=c[Math.max(0,_-1)],k=c[Math.min(d-1,_+1)],W=(k[1]-C[1])/(k[0]-C[0]);if(_>0&&_<d-1){let z=(c[_][1]-C[1])/(c[_][0]-C[0]),ne=(k[1]-c[_][1])/(k[0]-c[_][0]);W=z*ne<=0?0:Math.sign(z)*Math.min(Math.abs(W),3*Math.abs(z),3*Math.abs(ne))}v.push(W)}return function(_){let C=0;for(;C<d-2&&_>c[C+1][0];)C++;let k=c[C],W=c[C+1],z=W[0]-k[0],ne=p((_-k[0])/z,0,1),ie=ne*ne,ae=ie*ne;return(2*ae-3*ie+1)*k[1]+(ae-2*ie+ne)*z*v[C]+(-2*ae+3*ie)*W[1]+(ae-ie)*z*v[C+1]}}let Dg=1.35,Sp=.25,nf=[5,5],sf=null,Go=null,wp=null,Ep=null,Tp=null,Ap=null,Rp=null,Cp=null,Pp=null,qa=45,Ug=112;function Fg(){let c=qt.aspect,d=Math.tan(qa*Math.PI/360),v=c<.8;nf=Je.map(Oe=>Math.max(Oe.b/((v?.94:.7)*2*d*c),Oe.h/(.62*2*d)));let[_,C]=Je,k=nf,W=Ye,z=I,ne=v?1.25:1;Go=ir([[0,le],[z.auftakt,le+.1],[z.ideen[0],Fe],[.106,Fe+(vt-Fe)*.205],[.13,Fe+(vt-Fe)*.494],[.152,Fe+(vt-Fe)*.759],[z.ideen[1],vt],[z.zuend,Et],[z.schuss,Et+Vt],[z.loesungen,Et+Vt+.55],[z.linie,Ue(Xt-1)+.35],[.32,-2.3],[.347,-1.15],[z.eintritt,et-.05],[z.bruch,0],[.378,3.4],[.392,5.2],[z.faecher,7.6],[z.lenken[0],P],[z.lenken[1],te],[z.bahnen,te+2.2],[.62,_.oben_s-2.8],[z.werk1[0],_.oben_s],[z.werk1[1],_.unten_s+.4],[z.werk1[2],_.unten_s+1.3],[z.andere,_.unten_s+4.8],[.762,C.oben_s-3.85],[z.werk2[0],C.oben_s],[z.werk2[1],C.unten_s+.4],[z.werk2[2],C.unten_s+1.3],[.875,C.unten_s+5],[.915,W-2.5],[z.schluss,W],[.945,W+1.5],[1,W+3]]);let ie=v?.74:1,ae=[[0,.05,4.4],[z.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[z.ideen[1],.03,6.4],[.1815,-.02,5.95],[z.zuend,-.06,5],[z.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Oe=>[Oe[0],Go(Oe[0])-Oe[1]*2*Oe[2]*ie*d,Oe[2]*ie]),ve=Oe=>[Oe,Go(Oe)-Dg];sf=ir(ae.map(Oe=>[Oe[0],Oe[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],ve(.408),ve(z.faecher),ve(z.lenken[0]),ve(z.lenken[1]),ve(z.bahnen),ve(.62),[.638,_.s-2.9],[z.werk1[1],_.s-.12],[z.werk1[2],_.s+.45],ve(z.andere),ve(.762),[.779,C.s-3],[z.werk2[1],C.s-.12],[z.werk2[2],C.s+.45],ve(.875),[.915,W-3.2],[.935,W-.1],[1,W]]));let ge=v?(6*Ve+1.6)/(2*d*c):Math.max(p(innerHeight/(224*d)*.93,6.4,9.2),4.9/(d*c)),Ae=6.2;Ug=v?0:112,wp=ir(ae.map(Oe=>[Oe[1],Oe[2]]).concat([[-3.3,6.3*ie],[-1.6,(v?5.3:6)*ne],[-.4,(v?5.35:5.45)*ne],[1.5,5.6*ne],[4.2,ge*.94],[6.5,ge],[_.s-6.2,ge],[_.s-1.6,k[0]],[_.s+.8,k[0]],[_.s+5.5,ge],[C.s-6.5,ge],[C.s-1.6,k[1]],[C.s+.8,k[1]],[W-2,Ae],[W,Ae]])),Ep=ir([[le-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[W,0]]),Tp=ir([[le-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[_.s-5.5,.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,.5],[C.s-5.5,.5],[C.s-1.2,0],[C.s+.8,0],[C.s+4.5,.5],[W-6,.5],[W-1,0],[W,0]]),Ap=ir([[le-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[_.s-5.5,1.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,1.5],[C.s-5.5,1.5],[C.s-1.2,0],[C.s+.8,0],[C.s+4.5,1.5],[W-6,1.5],[W-1,0],[W,0]]),Rc=Sm(),Rp=ir([[le-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,$e],[W,$e]]),Cp=ir([[le-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,$e],[W,$e]]),Pp=ir([[le-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[_.s-4,.42],[_.s-1.2,.24],[_.s+.8,.24],[_.s+5,.42],[C.s-4,.42],[C.s-1.2,.24],[C.s+.8,.24],[C.s+5,.42],[W-3,.4],[W-.5,.17],[W,.17]]),Sp=.04*2*4.5*ie*d*c,pt.uRadK.value=v?.85:1,Qn(v),Kg()}let ki=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(c=>{let d=c.getAttribute("data-lw-st").split(",");return{el:c,von:+d[0],bis:+d[1],ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(v=>({el:v,ab:+v.getAttribute("data-lw-ab")})),bleibt:c.querySelector(".lw-bleibt")}}),Ip=ki.find(c=>c.ort==="anfrage"),hc=Ip?Ip.von:.935;function Lp(c){let d=ki.length?ki[0].ort:"";return ki.forEach(v=>{v.ort&&c>=v.von-.004&&(d=v.ort)}),d}l&&ki.forEach(c=>{c.daV=!1,c.el.style.visibility="hidden"});let Dp=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),fc=e.querySelector(".lw-weg"),Xa=0;function Up(){return Xa||(Xa=Math.max(1,(fc?fc.offsetHeight:i.scrollHeight)-innerHeight)),Xa}window.addEventListener("resize",function(){Xa=0}),window.addEventListener("load",function(){Xa=0});let Wo=1,Ng=0;function Bg(){if(Wo>ki.length||Ng++%3)return;let c=Wo>1?ki[Wo-1]:null,d=ki[Wo]||null;c&&!(c.sicht>0)&&(c.el.style.opacity="0",l&&(c.el.style.visibility="hidden")),d&&!(d.sicht>0)&&(d.el.style.visibility="visible",d.el.style.opacity=".012"),Wo++}let Fp=-9,Np=-9,Bp=0;function Og(c,d){let v=innerHeight;Math.abs(c-Fp)<1e-6&&Math.abs(d-Np)<.004&&v===Bp||(Fp=c,Np=d,Bp=v,ki.forEach((_,C)=>{let k=_.dv||(_.dv=1/df(_.von)),W=_.db||(_.db=1/df(_.bis)),z=_.von<=0?1:f(_.von-.004*k,_.von+.012*k,c),ne=_.bis>=1?1:1-f(_.bis-.012*W,_.bis+.004*W,c),ie=Math.min(z,ne);if(ie<=0&&_.sicht===0&&!(_.bleibt&&c>_.bis&&c<_.bis+.06))return;let ae=ie;if(_.bleibt){let ge=1-f(_.bis+.03*W,_.bis+.044*W,c),Ae=Math.min(z,ge);ae=Math.max(ie,Ae);let Oe=ae>.001?ie/ae:0;_.el.style.setProperty("--lw-rest",Oe.toFixed(3)),_.el.style.setProperty("--lw-glanz",p((Ae-ie)*1.4,0,1).toFixed(3))}if(_.sicht=ae,_.el.style.opacity=ae.toFixed(3),l){let ge=ae>.001;ge!==_.daV&&(_.daV=ge,_.el.style.visibility=ge?"":"hidden")}let ve=C===0?-f(0,I.auftakt*1.12,c)*.12*v:(ne-z)*.07*v+((_.von+_.bis)/2-c)*60;_.el.style.transform="translate3d("+(_.ort==="anfrage"?0:-d*9).toFixed(1)+"px,"+ve.toFixed(1)+"px,0)",_.el.classList.toggle("lw-da",ie>.6),_.spaet.forEach(ge=>{ge.el.style.opacity=(f(ge.ab,ge.ab+.014/df(ge.ab),c)*(_.bleibt&&ae>.001?ie/ae:1)).toFixed(3)})}),Dp.forEach(_=>{let C=+_.getAttribute("data-lw-sprung");_.setAttribute("aria-current",Math.abs(c-C)<.06?"true":"false")}))}function dc(c,d){window.scrollTo({top:pf(c)*Up(),behavior:d?"auto":"smooth"})}ki.forEach((c,d)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||dc(d===0?0:(c.von+c.bis)/2,!0)})}),Dp.forEach(c=>{c.addEventListener("click",function(){dc(+c.getAttribute("data-lw-sprung"))})});let Op=document.querySelector("#menue [data-kontakt]");Op&&Op.addEventListener("click",function(c){c.preventDefault(),dc(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let d=Lp(Math.max(0,Kt));d==="loesungen"&&!/\/lichtwerk\/([o-y]\/)?$/.test(c.getAttribute("href").split("#")[0])&&(d="linie"),c.href=c.getAttribute("href").split("#")[0]+(d&&d!=="anfang"?"#zu="+d:"")})});let qo=e.querySelector(".lw-weiter"),rf=qo?qo.querySelector("span"):null,zp=performance.now(),af=!1,of=0,mb=e.querySelector(".lw-start"),zs=null;function Er(){let c=rn.laeuft();i.classList.toggle("lw-ton-an",c),zs&&(zs.setAttribute("aria-pressed",c?"true":"false"),zs.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),zs.title=c?"Musik aus":"Musik an")}function lf(){i.classList.add("lw-gewaehlt"),of=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(zs=document.createElement("button"),zs.type="button",zs.className="rund lw-ton",zs.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(zs,c.firstChild),zs.addEventListener("click",function(){rn.laeuft()||rn.aus()?rn.schalte():rn.start(),Er(),lf()}));let d=e.querySelector("[data-lw-los]"),v=e.querySelector("[data-lw-leise]");d&&d.addEventListener("click",function(){rn.aus()?rn.schalte():rn.start(),Er(),lf(),rn.ereignis("funke"),pt.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),v&&v.addEventListener("click",function(){rn.aus()||rn.schalte(),Er(),lf()});let _="";try{_=sessionStorage.getItem("lw-ton")||""}catch{}if(_&&i.classList.add("lw-gewaehlt"),_==="an"){rn.start();let C=function(){rn.start(),Er(),window.removeEventListener("pointerdown",C,!0),window.removeEventListener("keydown",C,!0)};window.addEventListener("pointerdown",C,!0),window.addEventListener("keydown",C,!0)}Er()})();let cf=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Si=e.querySelector(".lw-live"),uf=Si?Si.querySelector("iframe"):null,zg=Si?Si.querySelector("[data-lw-live-name]"):null,kg=Si?Si.querySelector("[data-lw-live-neu]"):null,Ms=!1;function kp(c){let d=Je[c],v=cf[c];if(!Si||Ms)return;let _=v.getBoundingClientRect();Si.style.setProperty("--x",_.left+"px"),Si.style.setProperty("--y",_.top+"px"),Si.style.setProperty("--w",_.width+"px"),Si.style.setProperty("--h",_.height+"px"),zg.textContent=d.name,kg.href=d.url.split("?")[0],uf.title="Website "+d.name,uf.src=d.url,Si.hidden=!1,Si.offsetWidth,Si.classList.add("lw-auf"),i.classList.add("lw-fest"),Ms=!0,rn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+d.name);let C=Si.querySelector("[data-lw-live-zu]");C&&C.focus()}function pc(c){if(Ms){if(Ms=!1,Si.classList.remove("lw-auf"),i.classList.remove("lw-fest"),rn.ducke(!1),setTimeout(function(){Ms||(Si.hidden=!0,uf.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}Ff.getDelta(),of=performance.now()+7e3}}if(cf.forEach((c,d)=>{c.addEventListener("click",function(){rn.start(),Er(),kp(d)})}),Si){let c=Si.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){pc(!1)})}window.addEventListener("popstate",function(){pc(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&Ms&&pc(!1)});let Tr=e.querySelector("form"),Za=0,Hg=0;function Vg(){if(!Tr)return;let c=v=>{let _=Tr.querySelector('[name="'+v+'"]');return _&&_.value.trim()?1:0},d=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");d>Za&&rn.ereignis("feld"),Za=d,Tr.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}Tr&&(Tr.addEventListener("input",function(){pt.uPuls.value=Math.min(1,pt.uPuls.value+.5),rn.ereignis("tipp",Hg++),Vg()}),Tr.addEventListener("focusin",function(){pt.uPuls.value=Math.max(pt.uPuls.value,.6),rn.start(),Er()}));let hf=!1,Ar=0,Kt=-1,Xo=0,wi=0,Rr=0,Cr=0,sr=0,Pr=0,Ir=!1,ks=null,Hp=0,ia=0,Lr=0,Zo=0;window.addEventListener("wheel",function(c){!Ms&&c.deltaX&&(Lr=p(Lr+c.deltaX*.0018,-1,1)),!Ms&&Kt>.985&&c.deltaY&&(Hs=p(Hs+c.deltaY*.0011,0,1))},{passive:!0});let Hs=0,mc=null;window.addEventListener("touchstart",function(c){mc=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(mc===null||!c.touches[0]||Kt<.985)return;let d=c.touches[0].clientY;Hs=p(Hs+(mc-d)*.0025,0,1),mc=d},{passive:!0}),document.addEventListener("keydown",function(c){Kt<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?Hs=p(Hs+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(Hs=p(Hs-.15,0,1)))}),document.addEventListener("keydown",function(c){Ms||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?Lr=p(Lr-.55,-1,1):c.key==="ArrowRight"&&(Lr=p(Lr+.55,-1,1)))});let Vp=1960,Gp=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Gg=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Wp=c=>d=>{let v=0;for(;v<c.length-2&&d>c[v+1][0];)v++;let _=c[v],C=c[v+1];return _[1]+(C[1]-_[1])*f(_[0],C[0],d)},ff=Wp(l?Gg:Gp),Vs={r:Vp/1400},rr=4e3,Gs=new Float64Array(rr+1);{let c=1/rr,d=C=>{let k=0,W=C(0);for(let z=1;z<=rr;z++){let ne=C(z*c);k+=(W+ne)*c/2,W=ne}return k};Vs.f=1+(Vs.r-1)/d(Wp(Gp));let v=0,_=ff(0);for(let C=1;C<=rr;C++){let k=ff(C*c);v+=(_+k)*c/2,_=k,Gs[C]=v}if(l){Vs.r=1+(Vs.f-1)*v;let C=Vs.r*1400-Vp;if(fc&&C>.5){let k=document.createElement("div");k.style.height=C.toFixed(1)+"vh",fc.appendChild(k),Xa=0}}for(let C=0;C<=rr;C++)Gs[C]=C*c+(Vs.f-1)*Gs[C]}function df(c){return 1+(Vs.f-1)*ff(c)}function pf(c){let d=p(c,0,1)*rr,v=Math.min(rr-1,Math.floor(d));return p((Gs[v]+(Gs[v+1]-Gs[v])*(d-v))/Vs.r,0,1)}function Wg(c){let d=p(c,0,1)*Vs.r,v=0,_=rr;for(;_-v>1;){let C=v+_>>1;Gs[C]<=d?v=C:_=C}return p((v+(d-Gs[v])/Math.max(1e-12,Gs[_]-Gs[v]))/rr,0,1)}function gc(){Ar=ks!==null?ks:Wg(p((window.scrollY||i.scrollTop)/Up(),0,1))}window.addEventListener("scroll",function(){gc(),zp=performance.now(),(window.scrollY||0)>30&&(af=!0,Ar>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let ar=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let d=c.clientX/innerWidth*2-1,v=c.clientY/innerHeight*2-1;if(Hp+=Math.hypot(d-Rr,v-Cr),Rr=d,Cr=v,Ir=!0,hf=c.pointerType==="mouse",ar&&c.pointerType==="mouse"){ar.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",ar.classList.add("lw-an");let _=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;ar.classList.toggle("lw-tauchen",!!(_&&_.hasAttribute("data-lw-tauch"))),ar.classList.toggle("lw-klick",!!(_&&!_.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Ir=!1,ar&&ar.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(Ir=!1)});let vc=new Wl,gb=h(),Is=h(),qp=new ws,Ya=h();function qg(c,d,v){return vc.setFromCamera({x:c,y:-d},qt),qt.getWorldDirection(Is),qp.setFromNormalAndCoplanarPoint(Is,Ya),vc.ray.intersectPlane(qp,v)}window.addEventListener("pointerdown",function(c){if(Ms)return;let d=c.target;if(d&&d.closest&&d.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let v=qg(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,h());v&&(pt.uWelle1.value.set(v.x,v.y,v.z,pt.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!rn.aus()&&(rn.start(),Er()),rn.ereignis("welle"))});let Xp=e.querySelector(".lw-buehne"),es={w:0,h:0,pr:0,sch:0};function mf(){let c=Xp.clientWidth||innerWidth,d=Xp.clientHeight||innerHeight,v=c/d,_=Jn.getPixelRatio(),C=d;l&&es.w===c&&es.pr===_&&es.sch===er&&Math.abs(d-es.h)<es.h*.22&&(C=es.h),(es.w!==c||es.h!==C||es.pr!==_||es.sch!==er)&&(es.w=c,es.h=C,es.pr=_,es.sch=er,Jn.setSize(c,C,!1),na.setPixelRatio(_),na.setSize(c,C),Kh.setSize(Math.max(2,Math.round(c*_*(l?.5:.75))),Math.max(2,Math.round(C*_*(l?.5:.75))))),ta.uniforms.uAufl.value.set(c*_,C*_),qt.aspect=v,qa=v>=1.25?45:p(2*Math.atan(Math.tan(27*Math.PI/180)/v)*180/Math.PI,45,92),qt.fov=qa,qt.updateProjectionMatrix();let k=C*_;pt.uSeit.value=v,pt.uTanH.value=Math.tan(qa*Math.PI/360),pt.uBildPx.value=k,pt.leereGroesse.value=k*.012,pt.staubGroesse.value=k*.014,pt.ideenGroesse.value=k*.028,pt.flussGroesse.value=k*.01,Fg(),Kt=-1,Ka.forEach(W=>{W.breit=0})}let Zp=e.querySelector(".lw-schilder"),Ka=[],Yo=h();function xc(c,d){let v=document.createElement("span");v.className="lw-schild"+(d?" "+d:""),v.innerHTML=c,Zp&&Zp.appendChild(v);let _={el:v,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(C,k,W){let z=p(C||0,0,1),ne=1;if(_.k=1,z>.004){Yo.copy(_.ort).applyMatrix4(qt.matrixWorldInverse);let ie=-Yo.z;if(ie<.3)z=0;else{z*=f(_.nah*.5,_.nah,ie)*(1-f(_.fern*.7,_.fern,ie)),ne=_.fest?1:p(5.5/ie,_.kMin||.55,_.kMax||1.3),_.zug&&(ne*=1-.3*_.zug),_.k=ne,Yo.applyMatrix4(qt.projectionMatrix),_.breit||(_.breit=Math.max(v.offsetWidth,_.platz?_.platz.offsetWidth:0)||1);let ae=_.breit*ne/2;_.x=_.randX?_.randX>0?innerWidth-16-ae:16+ae:p((Yo.x*.5+.5)*innerWidth+(k||0)+_.seite*(ae+_.luft),ae+10,innerWidth-ae-10),_.y=(-Yo.y*.5+.5)*innerHeight+(W||0)+_.hoch,z*=f(l?112:64,l?150:104,_.y)}}if(z<=.004){_.da&&(_.da=!1,v.style.opacity="0",v.style.visibility="hidden");return}_.da||(_.da=!0,v.style.visibility="visible"),v.style.opacity=z.toFixed(3),v.style.transform="translate3d("+_.x.toFixed(1)+"px,"+_.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+ne.toFixed(3)+")"}};return Ka.push(_),_}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Ka.forEach(c=>{c.breit=0})});let _c=e.querySelector(".lw-satzpunkt"),$a=ki.length?ki[0].el:null,oi=h(),Ko=h(),vb=h(),Pi=h(),sa=0,xb=0,_b=0,yb=0,Xg=-1,ra=0,Mb=0,Yp=0,Kp=0,$p=0,Dr=h(),Jp=h(),bb=h(),ts=h(),Qp=h(),Ja=new yi,jp=new yi;function Sb(c,d){if(sa<.3)return-1;let v=-1,_=l?38:26;for(let C=0;C<jn;C++){let k=Be[C];if(k.sx<-900)continue;let W=Math.hypot(k.sx-c,k.sy-d);W<_&&(_=W,v=C)}return v}let Zg=null,wb=6,yc=-9,gf=.5,vf=2.2,Mc=-1,em=0,xf=!1,tm=0,nm=0,Eb=null,Qa=-9,_f=-99,yf=0,im=.8,Yg=.02,sm=.095,Ii=0,Ls=0,aa=0,bc=ut,oa=null,Ws=-99,Mf=-99,bf=null,rm=new yi,am=new yi,Sf=h(),om=new yi,$o=0,ja=0,wf=-9,lm=!1,Jo=h(0,-Et,0),Qo=0,jo=0;function cm(c,d){let v=f(le+.05,le+.7,c)*(1-f(Fe+.9,vt-.45,c));return d.set(Math.sin((c-le)*1.9)*Sp*v,-c,0)}function Tb(c,d,v){vc.setFromCamera({x:c/innerWidth*2-1,y:-(d/innerHeight*2-1)},qt);let _=vc.ray;return Math.abs(_.direction.z)<1e-5?null:v.copy(_.direction).multiplyScalar(-_.origin.z/_.direction.z).add(_.origin)}function Kg(){Be.forEach(function(c){cm(Fe+(vt-Fe)*c.g,c.heim).add(c.ab)})}let el=xc(Te.funke,l?"lw-marke lw-mittig":"lw-marke");l?el.hoch=30:(el.seite=1,el.luft=20),el.wo=function(){return el.ort.copy(oi),f(I.funke[0]+.001,I.funke[0]+.012,Kt)*(1-f(I.funke[1]-.01,I.funke[1]+.001,Kt))};function Sc(c,d){let v=xc(c,"lw-wunsch");return v.kMin=.98,l?(v.seite=d?1:-1,v.luft=-22,v.hoch=-19,v.kMax=1):(v.seite=d?1:-1,v.luft=13,v.el.classList.add(d?"lw-nach-rechts":"lw-nach-links")),v}let um=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',$g=Te.fest.slice(),wc=[];function Jg(){let c=$g.shift();if(!c){let d=Te.versteckt.filter(v=>wc.indexOf(v)<0);c=d[Math.floor(Math.random()*d.length)]||Te.versteckt[0]}return wc.push(c),wc.length>10&&wc.shift(),c}let Qg=[];for(let c=0;c<6;c++){let d=Sc("",!0);d.el.classList.add("lw-versteckt"),d.pt=-1,d.a=0,d.ziel=0,d.rechts=null,d.wo=function(){if(d.pt<0||d.a<.004)return 0;let v=Be[d.pt];d.ort.copy(v.ort);let _=v.sx>=innerWidth/2;return _!==d.rechts&&(d.rechts=_,d.seite=_?1:-1,d.breit=0,l||(d.el.classList.toggle("lw-nach-rechts",_),d.el.classList.toggle("lw-nach-links",!_))),d.a},Qg.push(d)}let Ei=Be.map((c,d)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,d)),Ef=(function(){let c=Te.versteckt.slice();for(let d=c.length-1;d>0;d--){let v=Math.floor(y()*(d+1)),_=c[d];c[d]=c[v],c[v]=_}return Te.fest.concat(c).map(function(d){let v=Sc(um(d),!0);v.el.classList.add("lw-versteckt"),v.text=d,v.id=null,v.hoch0=v.hoch;let _=null;return v.wo=function(){let C=v.id;return!C||C.lbl<.004?(_=null,v.zug=0,0):(v.ort.copy(C.ort),_===null&&(_=C.sx>=Qi||C.sx<-900,v.seite=l?0:_?1:-1,v.breit=0,l||(v.el.classList.toggle("lw-nach-rechts",_),v.el.classList.toggle("lw-nach-links",!_)),v.el.classList.remove("lw-plopp"),v.el.offsetWidth,v.el.classList.add("lw-plopp")),v.hoch=v.hoch0+(C.schieb||0),v.zug=C.zug||0,C.lbl*(C.dimm===void 0?1:C.dimm)*f(fs-8,fs-34,C.sy+v.hoch+12))},v})})(),Ec=()=>Ef.find(c=>!c.id)||Ef.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||Ef.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,d)=>(c.id.seit||0)-(d.id.seit||0))[0];function jg(c){if(c.schild)return!0;let d=Ec();return d?(d.id&&(d.id.schild=null,d.id.spruch=null),d.id=c,c.schild=d,c.spruch=d.text,!0):!1}Be.forEach(function(c){if(!c.text)return;let d=Sc(c.text,c.ab.x>0);if(!c.versteckt){d.wo=function(){return d.ort.copy(c.ort),c.sicht};return}d.el.classList.add("lw-versteckt");let v=null,_=!1;d.wo=function(){if(c.sicht<.004)return _=!1,0;_||(_=!0,d.el.innerHTML=um(Jg()),d.breit=0),d.ort.copy(c.ort);let C=c.sx>=innerWidth/2;return C!==v&&(v=C,d.seite=C?1:-1,d.breit=0,l||(d.el.classList.toggle("lw-nach-rechts",C),d.el.classList.toggle("lw-nach-links",!C))),c.sicht}});let Qi=0,or=0,Tf=ki.find(c=>c.ort==="ideen")||null,hm=Tf?Tf.el.querySelector("h2"):null,fs=600,ev=["funke","linie","loesungen"].map(c=>ki.find(d=>d.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function tv(){let c=hm?hm.getBoundingClientRect().top-(Tf.sicht<.5?innerHeight*.075:0):innerHeight*.74;ev.forEach(d=>{d.s.sicht>.03&&(c=Math.min(c,d.h2.getBoundingClientRect().top))}),fs=c}function Af(c,d){let v=innerWidth,_=innerHeight;if(c.sx<-900)return!1;let C=c.schild||Ec(),k=(C&&(C.breit||C.el.offsetWidth)||230)*p(5.5/Math.max(.5,pt.uFokus.value-c.nah),.98,1.3);if(l)return(d?c.vz<.3||c.nah<.35||c.sy<172||c.sy>fs-60:c.vz<.1||c.sy<120||c.sy>fs-26)?!1:!(Math.abs(c.sy-19-or)<32&&Math.abs(p(c.sx,k/2+10,v-k/2-10)-Qi)<k/2+22);if(d){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(_*.69,fs-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>fs-30||c.sx<8||c.sx>v-8)return!1;let W=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=Qi;if((W?v-c.sx:c.sx)<13+k+(d?18:0))return!1;let z=W?c.sx:c.sx-13-k,ne=W?c.sx+13+k:c.sx;return!(Math.abs(c.sy-or)<34&&Qi>z-26&&Qi<ne+26)}function nv(c){let d=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=fs-26&&c.sx>20&&c.sx<d-20;if(c.sy<80||c.sy>fs-30||c.sx<8||c.sx>d-8)return!1;let v=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?d-c.sx:c.sx)>=13+v*.9}let fm=new yi,Rf=h(),dm=h(),tl=h();function iv(c){let d=ra;if(d<.05)return 1.5;dm.set(ts.x/d,ts.y/d,0),Rf.copy(c.weit).applyQuaternion(Ja);let v=innerHeight/(2*Math.tan(qt.fov*Math.PI/360)),_=pt.uFokus.value,C=Math.max(.01,Rf.length()),k=0;for(let W=1;W<=6;W++){let z=W*.25;fm.setFromAxisAngle(dm,d*z),tl.copy(Rf).applyQuaternion(fm);let ne=v/Math.max(1,_-tl.z),ie=Qi+tl.x*ne,ae=or-tl.y*ne;if(tl.z/C<.06||ae<96||ae>fs-36||ie<40||ie>innerWidth-40)break;k=z}return k}function sv(c){let d=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>fs-56)return!1;if(l)return!0;let v=c.schild||Ec(),_=(v&&(v.breit||v.el.offsetWidth)||230)*1.06,C=c.sx>=Qi;if((C?d-c.sx:c.sx)<13+_+10)return!1;let k=C?c.sx:c.sx-13-_,W=C?c.sx+13+_:c.sx;return!(Math.abs(c.sy-or)<34&&Qi>k-26&&Qi<W+26)}function rv(c){let d=c.schild||Ec(),v=(d&&d.breit||230)*1.1,_=c.sx>=Qi,C=l?p(c.sx,v/2+10,innerWidth-v/2-10)-v/2:_?c.sx:c.sx-15-v,k=C+v+(l?0:15),W=c.sy+(l?-19:0);for(let z=0;z<Ei.length;z++){let ne=Be[Ei[z]];if(ne===c||!(ne.zeigen&&ne.t===0||ne.lbl>.02)||ne.sx<-900)continue;if(Math.abs(ne.sy-c.sy)<26&&Math.abs(ne.sx-c.sx)<70)return!1;let ie=ne.schild;if(!ie)continue;let ae=(ie.breit||230)*(ie.k||1)/2,ve=ie.da?ie.x:ne.sx+(ie.seite||0)*(ae+13),ge=ie.da?ie.y:ne.sy;if(Math.abs(ge-W)<42&&C<ve+ae+16&&k>ve-ae-16)return!1}return!0}function pm(c){let d=c.schild;if(!d||c.sx<-900)return 0;let v=(d.breit||230)*(d.k||1)/2,_=(d.seite||0)*(v+(d.luft||13));for(let C=0;C<Ei.length;C++){let k=Be[Ei[C]];if(k===c||!(k.lbl>.03)||!k.schild||!k.schild.da)continue;let W=k.schild,z=W.breit*(W.k||1)/2;for(let ne=1;ne<=5;ne++){let ie=ne/6,ae=c.sx+(Qi-c.sx)*ie+_,ve=c.sy+(or-c.sy)*ie+(d.hoch||0);if(Math.abs(ae-W.x)<v+z+10&&Math.abs(ve-W.y)<30)return 0}}return 1}cn.forEach(function(c,d){let v=Sc(c.text,c.seite>0),_=Ue(d),C=d===0,k=d===Xt-1;v.el.classList.add("lw-antwort","lw-zufluss"),c.schild=v,l?(v.randX=c.seite,v.hoch=-34,v.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(v.luft=6,v.hoch=2),v.wo=function(){let W=pt.uFront.value,z=W-_;return!(Kt>I.zuend)||z<-Ne-Ce||z>1.6?0:(v.ort.copy(c.p[0]),l?(C?f(-Ne+.05,-Ne+.3,z):f(-Ce-.02,-Ce+.08,z))*(1-(k?f(.25,.5,z):f(-.08,.02,z))):f(-Ne,-Ne+.28,z)*(1-f(.9,1.3,z)))}});let av=1.9,mm=.14,ov=.96,lv=2.2,gm=.995,Cf=c=>gm-sm-c*Yg,vm=-9,xm=0;function cv(c,d,v){let _=Math.tan(qt.fov*Math.PI/360),C=p(v,le,et);cm(C,Ko),qt.getWorldDirection(Is);let k=2*Math.max(.5,Pi.copy(Ko).sub(qt.position).dot(Is))*_/innerHeight,W=1-f(Fe+.9,vt-.45,C);Ko.x+=sr*20*k*W*ia,Ko.y-=Pr*12*k*W*ia,oi.copy(Ko),li.copy(oi).project(qt),Qi=(li.x*.5+.5)*innerWidth,or=(-li.y*.5+.5)*innerHeight;let z=Ha.material.uniforms,ne=1,ie=0,ae=2.4,ve=d*.045/I.auftakt,ge=Math.exp(-Math.pow((ve-.036)/.0055,2));nm<.034&&ve>=.034&&ve<.05&&wi>0&&(rn.ereignis("zuenden"),yc=yt,gf=yt*7.31%1),nm=ve,ve<.05?(ne=f(.031,.037,ve),ie=0,ae=2.4,_c&&(_c.style.opacity=(1-f(.016,.025,ve)).toFixed(3)),$a&&($a.style.setProperty("--lw-weg",f(.004,.026,ve).toFixed(3)),$a.style.setProperty("--lw-fort",f(.002,.012,ve).toFixed(3))),xf=!1):xf||(xf=!0,_c&&(_c.style.opacity="0"),$a&&($a.style.setProperty("--lw-weg","1"),$a.style.setProperty("--lw-fort","1")));let Ae=(v-Fe)/(vt-Fe),Oe=Me(d),ht=Oe>0&&d<de;yf=Ae;let At=!ht&&d>=de?jn:0,ft=0,jt=0,st=0,Qe=!1;{let ue=p((d-I.ring[0])/(I.ring[1]-I.ring[0]),0,1);aa=1-(1-ue)*(1-ue)*(1-ue)}{let ue=p((d-I.eng[0])/(I.zuend-I.eng[0]),0,1);Ii=ue*ue*(.55+.45*ue)}if(Ls=f(I.zuend-.003,I.zuend+.0015,d),bc=(_t+(ut-_t)*Math.pow(1-Ii,1.25))*(.1+.9*aa),ht){let ue=pt.uZug.value*.18/(vt-Fe),We=f(.03,.4,Math.abs(pt.uZug.value)),Mt=f(.3,1,Oe)*(1-f(de-.0035,de-4e-4,d));sa=f(Ci[0],Ci[1],Ae)*(1-f(Ci[2],Ci[3],Ae));{let Yt=Ir?Rr-Yp:0,fe=Ir?Cr-Kp:0;Yp=Rr,Kp=Cr;let ot=Math.abs(Yt)<.4&&Math.abs(fe)<.4?1:0,qn=1-Math.exp(-c*5),wn=Math.max(c,.008),pi=1-Math.exp(-c*9);Qo+=(Rr-Qo)*pi,jo+=(Cr-jo)*pi;let ui=Math.max(Math.abs(Qo),Math.abs(jo)),Xn=Math.hypot(Qo,jo)||1,ri=av*Math.pow(p((ui-mm)/(ov-mm),0,1),lv)*ia*(hf?1:0),zi=(-(Yt/wn)*1.35*ot-Qo/Xn*ri-Zo*1+(l?.3:.03))*Mt,Li=(-(fe/wn)*1.35*ot-jo/Xn*ri-p(wi*22,-.5,.5)*Mt*(1-f(.45,.62,Ae)))*Mt;ts.x+=(Li-ts.x)*qn,ts.y+=(zi-ts.y)*qn;{let gn=Math.hypot(ts.x,ts.y);gn>3.4&&ts.multiplyScalar(3.4/gn)}let on=Math.hypot(ts.x,ts.y);on>1e-5&&(Qp.set(ts.x/on,ts.y/on,0),jp.setFromAxisAngle(Qp,on*c),Ja.premultiply(jp).normalize(),$p+=on*c),ra=on}qt.getWorldDirection(Is),Jp.copy(qt.position).sub(oi).normalize(),Sf.set(0,-v,0),rm.copy(om).invert().premultiply(Ur),om.copy(Ur);let yn=mn;for(let Yt=0;Yt<jn;Yt++){let fe=Be[Yt],ot=p((Ae-(fe.g-fe.reise))/fe.reise,0,1);ot>0&&!fe.los&&(fe.flugMit=!!(fe.zeigen&&fe.schild));let qn=ot>0&&fe.flugMit,wn=qn?ot*(.55+.45*ot):ot*ot*(.3+.7*ot);if(fe.eFlug=wn,ot>0&&ot<1){(fe.eAlt===null||fe.eAlt===void 0)&&(fe.eAlt=wn,fe.ev=0,fe.bew=0);let gn=(wn-fe.eAlt)/Math.max(c,.001),ti=Math.sign(fe.ev)*f(.05,.25,Math.abs(fe.ev));fe.eAlt=wn,fe.ev+=(gn-fe.ev)*(1-Math.exp(-c*6)),fe.bew+=(ti-fe.bew)*(1-Math.exp(-c*(ti*fe.bew>=0&&Math.abs(ti)>Math.abs(fe.bew)?7:4.5)))}else fe.eAlt=null,fe.ev=0,fe.bew=0;let pi=f(fe.geb,fe.geb+.26,Oe);fe.eb=pi;let ui=.8+.2*Math.sin(yt*(.45+fe.k%.9)+fe.k)+.55*Math.pow(Math.max(0,Math.sin(yt*(.11+fe.k*7.7%.09)+fe.k*3.1)),60),Xn=pi*(1-f(.88,1,ot)),ri=.024*(1-wn);if(Dr.copy(fe.heim),!fe.text||fe.versteckt){li.copy(oi).addScaledVector(fe.weit,1+.6*(1-pi)*(1-pi)),Dr.lerp(li,sa);let gn=fe.weit.dot(Jp),ti=gn/Math.max(.01,fe.weit.length());fe.dvz=(fe.dvz||0)+((ti-(fe.vz||0))/Math.max(c,.001)-(fe.dvz||0))*(1-Math.exp(-c*4)),fe.vz=ti,fe.nah=gn}if(ot>0){if(fe.los||(fe.los=h().copy(Dr),fe.tVor=ot,fe.tBew=yt,ot<.7&&(fe.flugMit||fe.hell>1.2)&&(fe.schweif=us())),ot>fe.tVor+1e-6&&(fe.tBew=yt),qn){let gn=f(0,.4,ot)*p((ot-fe.tVor)/Math.max(c,.001)/.25,0,1);gn>.001&&(am.identity().slerp(rm,gn),fe.los.sub(Sf).applyQuaternion(am).add(Sf))}fe.tVor=ot,Dr.copy(fe.los)}else fe.los=null,fe.flugMit=!1;if((ot<=0||ot>=1)&&fe.schweif>=0){let gn=fe.schweif*(Fn+1)*2;for(let ti=0;ti<(Fn+1)*2;ti++)yn.aa[gn+ti]=0;tr(fe)}fe.t=ot;let zi=Math.exp(-Math.max(0,yt-fe.klick)*1.6),Li=p(ot-ue/fe.reise,0,1);fe.ort.set(Dr.x+Math.sin(yt*.33+fe.k)*ri,Dr.y+Math.sin(yt*.29+fe.k*1.7)*ri,Dr.z).lerp(oi,wn);{let gn=qn?Li*(.55+.45*Li):Li*Li*(.3+.7*Li);Pi.copy(Dr).lerp(oi,gn)}if(fe.schweif>=0&&fe.los){let gn=Math.abs(fe.bew||0),ti=(fe.bew||0)<0,Ot=(qn?.24:.17)*f(0,.7,gn),K=Xn*f(0,.09,ot)*(1-f(.8,.97,ot))*(qn?.62:.2*Math.min(1.5,fe.hell))*f(0,.45,gn),ee=(qn?7.5:4.2)*(l?.8:1);lr.copy(oi).sub(fe.los).normalize();for(let Se=0;Se<=Fn;Se++){let Ut=(fe.schweif*(Fn+1)+Se)*2,Sn=Se*Ot/Fn,mi=ti?Math.min(1,wn+Sn):Math.max(0,wn-Sn);li.copy(fe.los).lerp(oi,mi),yn.pos.set([li.x,li.y,li.z,li.x,li.y,li.z],Ut*3),yn.tan.set([lr.x,lr.y,lr.z,lr.x,lr.y,lr.z],Ut*3),yn.aa[Ut]=yn.aa[Ut+1]=(ti?wn+Sn<1:wn>Sn)?K:0,yn.bb[Ut]=yn.bb[Ut+1]=ee*(1-.82*Se/Fn)}Qe=!0}Xn>.05?(li.copy(fe.ort).project(qt),fe.sx=(li.x*.5+.5)*innerWidth,fe.sy=(-li.y*.5+.5)*innerHeight):fe.sx=-999,fe.hov=fe.lbl,$i.set([fe.ort.x,fe.ort.y,fe.ort.z,Pi.x,Pi.y,Pi.z],Yt*6);let on=fe.schweif>=0&&ot>0?f(0,.12,ot)*f(0,.5,Math.abs(fe.bew||0)):0;Mi[Yt*2]=Xn*fe.hell*(ui+1.3*wn)*(1+1.4*fe.hov+2.2*zi+(qn?.9:.5)*on),Mi[Yt*2+1]=Xn*fe.hell*(ot>0&&ot<1?1:0)*We*(fe.schweif>=0?.35:1),bi[Yt*2]=fe.gr*(1+.6*fe.hov+.9*zi+(qn?.35:.15)*on),Ps[Yt*2]=Ps[Yt*2+1]=Math.min(1,fe.hov*1.6+(qn?1:0)),fe.sicht=fe.versteckt?fe.hov*Xn:f(fe.auf,fe.auf+.07,Ae)*(1-f(.55,.92,ot)),At+=f(0,.028,Ae-fe.g);{let gn=(Ae-fe.g)/.06;gn>0&&gn<1&&(ft+=Math.sin(gn*Math.PI)*(1-gn))}Ae>=fe.g&&jt++,ot>=.94&&st++}ft=Math.min(ft,1.1),ja+=(ft-ja)*(1-Math.exp(-c*5)),ft=ja;{let Yt=l?2:6,fe=1-Math.exp(-c*7),ot=Ae>im,qn=innerWidth,wn=ra<.5,pi=wn?1.5:.7;tv(),Ae<im-.02&&Be.forEach(Ot=>{Ot.fin=!1}),Ei.forEach(Ot=>{let K=Be[Ot];K.t>=.985?K.zeigen&&(K.zeigen=!1,K.sperre=yt+2):K.t>0&&K.t<.9&&wi<0&&K.flugMit&&!K.zeigen&&K.schild&&K.schild.id===K?(K.zeigen=!0,K.seit=yt,K.dimm=1):K.zeigen&&K.t===0&&!(ot&&K.fin?K.sx>0&&K.sx<qn&&K.sy>60&&K.sy<fs-24&&K.vz>-.3:yt-K.seit<pi?nv(K):Af(K,!1))&&(K.zeigen=!1,K.fin=!1,K.sperre=yt+1.2)}),Ae<Qa-.02&&(Qa=-9);let ui=-1,Xn=9;for(let Ot=0;Ot<jn;Ot++){let K=Be[Ot],ee=K.g-K.reise;K.t===0&&ee>Ae&&ee<Xn&&(Xn=ee,ui=Ot)}let ri=(Ot,K)=>pm(Be[K])-pm(Be[Ot])||Be[Ot].seit-Be[K].seit,zi=Ot=>!Ei.some(K=>Be[K].fin&&Be[K].finPlatz===Ot&&(Be[K].zeigen||Be[K].t>0&&Be[K].t<1));if(ot){let Ot=Ei.filter(K=>{let ee=Be[K];return ee.zeigen&&ee.t===0&&!ee.fin}).sort(ri);for(let K=Ot.length-1;K>=0;K--){let ee=Be[Ot[K]],Se=0;for(;Se<Yt&&!(zi(Se)&&Cf(Se)>=Ae+.003);)Se++;let Ut=Se<Yt?Cf(Se):Ae+.003,Sn=Math.min(sm,gm-Ut);if(Sn<.03){ee.zeigen=!1;continue}ee.g=Ut+Sn,ee.reise=Sn,ee.fin=!0,ee.finPlatz=Se<Yt?Se:-1}}else if(ui>=0&&!Be[ui].zeigen&&Xn-Ae<.03&&wi>0&&Xn-Qa>.055){let Ot=Ei.filter(ee=>Be[ee].t>0&&Be[ee].t<.985&&Be[ee].flugMit&&Be[ee].schild).map(ee=>Be[ee].schild.seite),K=Ei.filter(ee=>{let Se=Be[ee];return Se.zeigen&&Se.t===0&&Se.lbl>.5&&yt-Se.seit>.9&&(l?!Ot.length:Ot.indexOf(Se.schild.seite)<0)}).sort(ri)[0];if(K!==void 0){let ee=Be[ui],Se=Be[K];[ee.g,Se.g]=[Se.g,ee.g],[ee.reise,Se.reise]=[Se.reise,ee.reise],Se.reise=.17,Se.g=Xn+.17,Qa=Xn}}let Li=Ei.filter(Ot=>{let K=Be[Ot];return K.zeigen&&K.t===0||K.lbl>.02&&(!l||K.t===0)}).length,on=wn?Oe<.95?.4:.22:.14,gn=!ot;if(ot)for(let Ot=0;Ot<Yt;Ot++)zi(Ot)&&Cf(Ot)>=Ae+.03&&(gn=!0);let ti=ot&&!gn&&Li<2;if(ti&&(gn=!0),Li<Yt&&gn&&Oe>.2&&yt-wf>on){let Ot=Ei.filter(K=>{let ee=Be[K];return!ee.zeigen&&ee.t===0&&ee.eb>.55&&!(ee.sperre>yt)&&(ot&&!ti||ee.g-ee.reise-Ae>(ti?.015:.035))&&(wn?Af(ee,!0):sv(ee)&&(ee.dauer=iv(ee))>=(Li<2?.5:.75))}).sort((K,ee)=>wn?Be[ee].nah-Be[K].nah:Be[ee].dauer-Be[K].dauer||Be[ee].nah-Be[K].nah);for(let K=0;K<Ot.length&&Li<Yt&&yt-wf>on;K++){let ee=Be[Ot[K]];if(rv(ee)&&jg(ee)&&(ee.zeigen=!0,ee.seit=yt,ee.schieb=0,ee.dimm=1,ee.fin=ti,ee.finPlatz=-1,ee.vzMin=wn?.1:-.02,Li++,wf=yt,ra>.2&&yt-vm>.28&&(vm=yt,rn.ereignis("tipp",Ot[K])),!ot)){let Se=null;for(let Ut=0;Ut<jn;Ut++){let Sn=Be[Ut];!Sn.zeigen&&Sn.t===0&&(!Se||Sn.g-Sn.reise>Se.g-Se.reise)&&(Se=Sn)}Se&&Se.g-Se.reise>ee.g-ee.reise&&([ee.g,Se.g]=[Se.g,ee.g],[ee.reise,Se.reise]=[Se.reise,ee.reise])}}}Be.forEach(Ot=>{Ot.vorn=0}),Ei.forEach(Ot=>{let K=Be[Ot];K.dimmZ=1,K.schiebZ=0});{let Ot=Ei.filter(K=>Be[K].lbl>.03&&Be[K].schild&&Be[K].schild.da);Ot.forEach(K=>{let ee=Be[K],Se=ee.schild,Ut=Se.breit*(Se.k||1)/2+14,Sn=11*(Se.k||1)+14;Math.abs(Qi-Se.x)<Ut&&Math.abs(or-Se.y)<Sn&&(ee.dimmZ=0,ee.t>0&&(ee.wegF=!0))});for(let K=0;K<Ot.length;K++)for(let ee=K+1;ee<Ot.length;ee++){let Se=Be[Ot[K]],Ut=Be[Ot[ee]],Sn=Se.schild,mi=Ut.schild,ni=Sn.y-(Se.schieb||0),gi=mi.y-(Ut.schieb||0),An=Se.t>0&&yt-(Se.tBew||-9)<.4,Y=Ut.t>0&&yt-(Ut.tBew||-9)<.4,Pe=An||Y;if(Math.abs(Sn.x-mi.x)>(Sn.breit*(Sn.k||1)+mi.breit*(mi.k||1))/2+(Pe?34:12)||Math.abs(ni-gi)>=(Pe?62:44))continue;if(Pe){(An&&Y?Se.t>Ut.t?Se:Ut:An?Ut:Se).dimmZ=0;continue}let Ie=(44-Math.abs(ni-gi))/2,Ke=ni<=gi?Se:Ut,Ft=Ke===Se?Ut:Se;if(Ke.schiebZ-=Ie,Ft.schiebZ+=Ie,Math.abs(Sn.y-mi.y)<(wn?21:34)&&Math.abs(Sn.x-mi.x)<(Sn.breit*(Sn.k||1)+mi.breit*(mi.k||1))/2+(wn?-4:10)){let kt=Se.seit>Ut.seit?Se:Ut;kt.dimmZ=0,wn||(kt.dimm=Math.min(kt.dimm===void 0?1:kt.dimm,.5))}}Ei.forEach(K=>{let ee=Be[K];ee.t>0&&ee.wegF?ee.dimmZ=0:ee.t===0&&(ee.wegF=!1)})}$o=0,Ei.forEach(Ot=>{let K=Be[Ot];K.dimm=(K.dimm===void 0?1:K.dimm)+(K.dimmZ-(K.dimm===void 0?1:K.dimm))*(1-Math.exp(-c*(K.dimmZ<K.dimm?15:9))),K.schieb=(K.schieb||0)+(K.schiebZ-(K.schieb||0))*(1-Math.exp(-c*5));let ee=K.zeigen?(K.t>0?1:K.fin?f(-.35,-.05,K.vz):f(K.vzMin===void 0?.1:K.vzMin,(K.vzMin===void 0?.1:K.vzMin)+.2,K.vz))*f(.3,.7,sa):0;if(K.lbl+=(ee-K.lbl)*fe,K.t>0){let Se=K.sx>-900?Math.hypot(K.sx-Qi,K.sy-or):0;(K.d0===null||K.d0===void 0)&&(K.d0=Math.max(Se,40));let Ut=Math.min(f(.08,.26,Se/K.d0),f(22,58,Se))*(1-f(.9,.975,K.t));Ut*=1-f(.15,.5,Pi.copy(K.ort).distanceTo(qt.position)-oi.distanceTo(qt.position)),K.lbl=Math.min(K.lbl,Ut),K.zug=1-Ut}else K.d0=null,K.zug=0;K.vorn=K.lbl,K.zeigen&&K.t>0&&(K.mit=!0),K.mit&&K.t<.985&&($o=Math.max($o,f(.8,.985,K.t))),K.mit&&K.t>=.95?(K.mit=!1,wi>0&&!K.wTon&&(K.wTon=!0,_f=yt,rn.ereignis("wunsch",Ot))):K.t===0&&(K.mit=!1,K.wTon=!1)})}Zn.attributes.position.needsUpdate=!0,Zn.attributes.aA.needsUpdate=!0,Zn.attributes.aG.needsUpdate=!0,Zn.attributes.aS.needsUpdate=!0,Xh.striche.material.uniforms.uStrich.value=We,(Qe||yn.m.visible)&&["position","aTan","aA","aB"].forEach(Yt=>{yn.g.attributes[Yt].needsUpdate=!0}),yn.m.visible=Qe,st>Mc&&Mc>=0&&wi>0&&yt-em>.075&&(em=yt,rn.ereignis("idee",st/jn)),Mc=st}else Mc=Ae<=-.02?0:jn,sa=0,Xg=-1,Qa=-9,$o=0,ra=0,ts.set(0,0,0),ja*=Math.exp(-c*1.6),d<de&&(ja=0),ft=ja,mn.m.visible&&(mn.m.visible=!1,mn.aa.fill(0),Be.forEach(tr)),Ei.forEach(ue=>{let We=Be[ue];We.zeigen=!1,We.lbl=0,We.mit=!1,We.zug=0});Xh.punkte.visible=Xh.striche.visible=ht;{let ue=ht&&sa>.5&&!l;ue!==lm&&(lm=ue,i.classList.toggle("lw-o-wolke",ue))}oa!==null&&oa<I.ring[0]&&d>=I.ring[0]&&d<I.eng[0]&&wi>0&&(Mf=yt,rn.ereignis("ring")),oa!==null&&oa<I.eng[0]+.003&&d>=I.eng[0]+.003&&wi>0&&rn.ereignis("enger"),oa!==null&&oa<I.zuend&&d>=I.zuend&&wi>0&&(Ws=yt,pt.uWelle0.value.set(Jo.x,Jo.y,Jo.z,yt),rn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),oa=d;let Rt=yt-Ws,dn=Ws>0&&Rt>=0&&Rt<4,Nn=dn?(1-Math.exp(-Rt*30))*Math.exp(-Rt*3):0,rt=yt-Mf,_n=Mf>0&&rt>=0&&rt<3&&d<I.zuend?(1-Math.exp(-rt*20))*Math.exp(-rt*2.4):0,en=Pt.material.uniforms;Pt.visible=aa>.002&&Ls<1&&d<I.zuend+.004,Pt.visible&&(Pt.position.copy(oi),en.uR.value=bc,en.uB.value=(l?.019:.0165)*(1-.4*Ii)+.005,en.uA.value=f(0,.22,aa)*(.8+2*Ii*Ii+.55*_n)*(1-Ls),en.uEng.value=Ii,en.uInnen.value=.1*aa+1.25*Math.pow(Ii,1.5));let we=Nt.material.uniforms;if(Nt.visible=dn||Ii>.02&&Ls<1,Nt.visible){let ue=dn?Jo:oi,We=2*Math.max(.5,Pi.copy(ue).sub(qt.position).dot(Is))*_/innerHeight;Nt.position.copy(ue),we.uPx.value=l?620:900,Nt.scale.setScalar(we.uPx.value*We),we.uA.value=dn?Rt:-1,we.uEng.value=Ii*Ii*(1-Ls)}if(St.visible=dn&&Rt<1,St.visible){let ue=St.material.uniforms;St.position.copy(Jo),ue.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-Rt*4.5)),ue.uB.value=.012+.03*Rt,ue.uA.value=Math.exp(-Rt*5.5)*.55*(1-Math.exp(-Rt*40))}let Wt=oe.material.uniforms,$t=d>I.zuend,Tn=0,si=-1,Zt=0,Ln=0;if(cn.forEach(function(ue,We){let Mt=Ue(We),yn=$t?p((v-(Mt-Ne))/Ne,0,1):0;ue.z.set(yn*yn*(3-2*yn)*.55+yn*.45,f(Mt+.05,Mt+1.05,v),f(Mt-Ne+.3,Mt-.2,v)*(1-f(Mt+.9,Mt+2.7,v)),$t?f(Mt-Ne,Mt-Ne+.32,v):0);let Yt=$t?f(Mt,Mt+.32,v):0;Tn+=Yt,bf!==null&&bf<Mt&&v>=Mt&&wi>0&&$t?(ue.blitzZeit=yt,ue.tAn=-99,rn.ereignis("muendung",We)):v<Mt-.05&&(ue.blitzZeit=-99,ue.tAn=-99);let fe=yt-ue.blitzZeit,ot=ue.blitzZeit>0&&fe>=0&&fe<4,qn=ot?Math.exp(-fe*2.1)*(1-Math.exp(-fe*16)):0,wn=Mt-U,pi=ot?wn+fe*2.6:99;if(ue.blitz=$t?.45*Math.exp(-Math.pow((v-Mt)/.38,2))+.9*qn:0,ot&&pi>=v-.05&&ue.tAn<0&&(ue.tAn=yt),Wt.uKom.value[We].set(wn,Yt,pi,ot?Math.exp(-fe*.9)*(1-Math.exp(-fe*25))*(1-f(v-.1,v+.3,pi))*1.1:0),ue.tAn>0){let ui=yt-ue.tAn;ui<2.5&&(Ln=Math.max(Ln,(1-Math.exp(-ui*14))*Math.exp(-ui*2.4)))}ue.blitz>Zt&&(Zt=ue.blitz,si=We)}),bf=v,Pn.visible=$t&&v>Ue(0)-Ne-.05&&v<Ue(Xt-1)+2.8,pn.visible=Zt>.01,pn.visible){let ue=cn[si],We=pn.material.uniforms,Mt=2*Math.max(.5,Pi.copy(ue.p[3]).sub(qt.position).dot(Is))*_/innerHeight;We.uStark.value=Math.min(.9,.75*Zt),We.uUnruhe.value=.15,We.uGlimm.value=0,We.uSplit.value.set(9,0),We.uBunt.value=0,We.uWeich.value=1,Yh(pn,ue.p[3],1.4+1.4*Zt,(15+26*Zt)*(l?.7:1),Mt)}let Yn=2*Math.max(.5,Math.hypot(qt.position.x,qt.position.z))*_/innerHeight;oe.visible=d>=I.zuend-.001&&v>Et+.005&&v<30,oe.visible&&(Wt.uKern.value=(l?1.3:1.55)*Yn,Wt.uEnde.value=v,Wt.uAn.value=1,Wt.uZuend.value=dn?Math.exp(-Rt*5)*.6:0,Wt.uBreit.value=Math.min(1.8,((Wt.uKern.value*(1+Xt*Wt.uSchritt.value)*2.7+2*Yn)*2+4*Yn)*2.8*3.4));let Jt=At/jn,Xs=f(Et,tn,v),ds=1-f(.5,.9,Jt),ci=Math.abs(wi);vf-=c,(vf<=0||ci>.02&&tm<=.02&&yt-yc>.7)&&ds>0&&ne>.9&&(yc=yt,gf=yt*7.31%1,vf=3+yt*3.7%1*1.4),tm=ci;let cr=yt-yc;z.uSplit.value.set(ds>0?cr:9,gf);let ei=yt-_f,Zs=Math.max($o,ei>=0&&ei<3.5?Math.exp(-ei*2.3):0)*1.45;z.uGlimm.value=(Math.exp(-cr*5)*.55+Math.min(.6,ci*7))*(.35+.65*ds)+ft*.7+pt.uPuls.value*.5+ge*1.4+Zs*1.05+_n*.9+Ii*Ii*(1-Ls)*.8+Nn*1.2+Ln*.9,z.uGlimm.value+=.7*f(.92,1,Jt)*(1-Ls),z.uUnruhe.value=(1-.62*Jt)*(1-.5*Xs)+Ii*(1-Ls)*.5,z.uFlach.value=ie,z.uStark.value=ne*(1-f(-.2,4,v)*.85);let It=f(I.zuend-.0015,I.zuend+.0025,d),Ys=1-.5*Math.pow(Ii,1.4),Wn=f(.92,1,Jt)*(1-It),ji=(ve<.05?ae:2.4+4.6*Jt+.6*Xs+ft*.9)*(1+.9*ge+.36*Zs+.3*_n+.25*Ln),Dn=(13+37*Jt+14*Xs)*(1+ft*.12+1.5*ge+.42*Zs+.3*_n+.18*Ln)*(l?.65:1)*Ys*(1+.3*Wn),bs=(2.2+.22*Tn)*(1+.35*Ln)*(l?.85:1),la=(13+1.6*Tn)*(1+.45*Ln+.35*Nn)*(l?.75:1);Yh(Ha,oi,ji+(bs-ji)*It,Dn+(la-Dn)*It,k),Ha.visible=z.uStark.value>.002,z.uWarm.value=f(0,.3,Jt)*(1-It)*(1-.6*Ii),pt.uFunkeL.value.set(oi.x,oi.y,oi.z,z.uStark.value*(.6+.9*Jt+.5*_n+.5*Ii*(1-Ls)+1.6*Nn+.6*Ln)),pt.uRingL.value.set(oi.x,oi.y,oi.z,bc),pt.uRingHell.value=Pt.visible?f(0,.5,aa)*(.35+2*Ii)*(1-Ls):0,pt.uStrahlL.value.set(Et,v,oe.visible?(.42+.085*Tn)*(1+1.5*Nn):0,Wt.uKern.value*(1+Wt.uSchritt.value*Tn)*2.7+2*Yn),xm=Tn}Je.forEach(function(c){let d=c.b/2+.04,v=c.h/2+.04,_=[],C=[];[[0,v,d,v,0,.25],[d,v,d,-v,.25,.7],[d,-v,0,-v,.7,1]].forEach(z=>{[1,-1].forEach(ne=>{_.push(z[0]*ne,z[1],0,z[2]*ne,z[3],0),C.push(z[4],z[5])})});let k=new Gn;k.setAttribute("position",new $n(_,3)),k.setAttribute("aL",new $n(C,1));let W=new xr(k,ko.material.clone());W.renderOrder=16,W.frustumCulled=!1,c.gruppe.add(W),c.rahmen=W.material.uniforms});let _m=Te.farben.map(function(c,d){let v=xc("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");v.fest=!0,v.platz=v.el.querySelector("i"),v.platzA=-1,v.sicht=0;let _={};return g(un(d)).getRGB(_,Fi),v.el.style.setProperty("--lw-f","rgb("+[_.r,_.g,_.b].map(C=>Math.round((C*.42+.58)*255)).join(",")+")"),v.wo=function(){return v.sicht},v}),eo=[],Pf=[],ym=new Float32Array(J),If=new Float32Array(J),Lf=h(),Tc=h(),li=h(),lr=h();for(let c=0;c<J;c++)eo.push(h()),Pf.push({x:0,y:0,w:0});let nl=new Gn,Mm=new Float32Array(J*6),Df=new Float32Array(J*2);nl.setAttribute("position",new Ht(Mm,3).setUsage(Rs)),nl.setAttribute("aA",new Ht(Df,1).setUsage(Rs));let Ac=new xr(nl,new an(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},fi)));Ac.frustumCulled=!1,Ac.renderOrder=5,zn.add(Ac);let Uf=-1,bm=0,Rc=1.4,Cc=null;function Sm(){let c=Math.tan(qa*Math.PI/360),d=qt.aspect<.8;!Cc&&Tr&&(Cc=Tr.closest(".lw-text"));let v=Cc?Cc.offsetTop:0;return(v>20?1-2*Math.max(d?120:96,v-(d?26:58))/innerHeight:d?.7:.53)*6.2*c}function uv(c,d){let v=Math.tan(qt.fov*Math.PI/360),[_,C]=Je;if(d>4.7&&d<C.oben_s-3){qt.getWorldDirection(Is),Lf.setFromMatrixColumn(qt.matrixWorld,0),Tc.setFromMatrixColumn(qt.matrixWorld,1);let ie=0;for(let ge=0;ge<J;ge++){let Ae=Pf[ge];pe(ge,d,Hn,eo[ge],lr),Ae.w=2*Math.max(.5,Pi.copy(eo[ge]).sub(qt.position).dot(Is))*v/innerHeight,Pi.copy(eo[ge]).project(qt),Ae.x=(Pi.x*.5+.5)*innerWidth,Ae.y=(-Pi.y*.5+.5)*innerHeight,ie=Math.max(ie,Ae.y),pe(ge,d+.85,Hn,li,lr),li.project(qt),ym[ge]=(li.x*.5+.5)*innerWidth}let ae=ie+(l?46:70);for(let ge=0;ge<J;ge++)If[ge]=p(ym[ge],70,innerWidth-70);let ve=1-f(te+2.6,te+4.2,d);for(let ge=0;ge<J;ge++){let Ae=_m[ge],Oe=Pf[ge],ht=bt(ge),At=l?4.9+.5*ge:5+.29*ge,ft,jt;if(l)ft=f(ht-.83,ht-.63,d)*(ge<J-1?1-f(ht-.05,ht+.13,d):1-f(ht+.35,ht+.7,d)),jt=f(ht-.83,ht-.63,d);else{ft=f(ht-.95,ht-.45,d)*ve,jt=f(ht-.4,ht-.15,d)*(ge<J-1?1-f(ht+b-.65,ht+b-.42,d):1)*(1-f(te+1.6,te+2.6,d));let Rt=p(Math.round((d-P)/b),0,J-1),dn=f(P-1.2,P-.7,d)*(1-f(te+.4,te+1.2,d));ge!==Rt&&(ft*=1-.55*dn)}let st=ge===_.leit?f(dt+.05,dt+1.05,d)*(1-f(_.oben_s-3.9,_.oben_s-2.7,d)):ge===C.leit?f(_.unten_s+5.2,_.unten_s+6.2,d)*(1-f(C.oben_s-3.9,C.oben_s-2.7,d)):0;ft=Math.max(ft,st),jt=Math.max(jt,f(.5,1,st));{let Rt=st>.02?ge===_.leit?_.leitText:C.leitText:Te.farben[ge][1];Ae.platz.textContent!==Rt&&(Ae.el.classList.toggle("lw-leit",st>.02),Ae.platz.textContent=Rt,Ae.breit=Math.max(Ae.el.offsetWidth,Ae.platz.offsetWidth)+8||0)}Ae.sicht=ft,Ae.ort.copy(eo[ge]).addScaledVector(Lf,(If[ge]-Oe.x)*Oe.w).addScaledVector(Tc,(Oe.y-ae)*Oe.w),Math.abs(jt-Ae.platzA)>.004&&(Ae.platzA=jt,Ae.platz.style.opacity=jt.toFixed(3));let Qe=(ae-15-Oe.y-10)/Math.max(1,ae-Oe.y);Pi.copy(eo[ge]).addScaledVector(Tc,-10*Oe.w),li.copy(Pi).addScaledVector(Lf,(If[ge]-Oe.x)*Oe.w*Qe).addScaledVector(Tc,-(ae-15-Oe.y-10)*Oe.w),Mm.set([Pi.x,Pi.y,Pi.z,li.x,li.y,li.z],ge*6),Df[ge*2]=ft*.22,Df[ge*2+1]=ft*.8}nl.attributes.position.needsUpdate=!0,nl.attributes.aA.needsUpdate=!0}else for(let ie=0;ie<J;ie++)_m[ie].sicht=0;Ac.visible=!1;let W=p(Math.floor((d-P)/b)+1,0,J);W>Uf&&Uf>=0&&wi>0&&yt-bm>.09&&(bm=yt,rn.ereignis("bahn",W-1)),Uf=W;let z=f(Ye-1.5,Ye+1.2,d),ne=sc.material.uniforms;if(sc.visible=z>.001,sc.visible){qt.getWorldDirection(Is);let ie=2*Math.max(.5,Pi.copy(vp).sub(qt.position).dot(Is))*v/innerHeight;Rc+=(Sm()-Rc)*(1-Math.exp(-c*5)),ne.uStark.value=z,ne.uGlimm.value=pt.uPuls.value*.7,ne.uUnruhe.value=.8-.1*Za,ne.uBunt.value=.6+.1*Za,Yh(sc,vp,3.2+Za*1.5+pt.uPuls.value*1.2,(24+Za*13)*(l?.7:1),ie)}}window.addEventListener("resize",mf),mf(),gc();let Ff=new Ta,il=D,Nf=!0,Bf=!document.hidden,yt=0,sl=null,Pc=-99,Of=null,Ic=0,wm=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){Bf=!document.hidden,Bf&&(Ff.getDelta(),Lc(1500),Bt.letzt=0,requestAnimationFrame(Vf))}),window.addEventListener("resize",function(){Lc(1500)});let zf=h(),qs=h(),rl=h(),kf=h(),Ur=new yi,hv=new yi,fv=new yi,dv=new Es,Hf=h(),pv=new yi;function mv(c,d){let v=1-f(-1.5,1.5,c),_=d&&Kt<I.zuend?1-f(de+.0015,I.zuend-.005,Kt):0,C=d?1-_:1;za.a.material.uniforms.uDa.value=C,za.b.visible=_>.002,za.b.material.uniforms.uDa.value=_,Oo.a.visible=v*C>.001,Oo.a.material.uniforms.uHell.value=v*C,Oo.b.visible=v*_>.002,Oo.b.material.uniforms.uHell.value=v*_,_>.002&&(Hf.set(0,-c,0),[za.b,Oo.b].forEach(function(k){k.quaternion.copy(Ja),k.position.copy(Hf).applyQuaternion(Ja).negate().add(Hf)})),ka.quaternion.copy(d?Ja:pv)}function Vf(){if(!Bf)return;requestAnimationFrame(Vf);let c=Math.min(Ff.getDelta(),.05);if(Ms)return;yt+=c,Kt<0?(Kt=Ar,Xo=Kt):Kt+=(Ar-Kt)*(1-Math.exp(-c*6.5)),Math.abs(Ar-Kt)<2e-5&&(Kt=Ar),wi+=((Kt-Xo)/Math.max(c,.001)-wi)*(1-Math.exp(-c*8)),Xo=Kt;let d=sf(Kt),v=Go(Kt);tc(v,Nf?9:c),Ic+=((v-(Of===null?v:Of))/Math.max(c,.001)-Ic)*(1-Math.exp(-c*10)),Of=v,pt.uZug.value=p(Ic*.11,-1.3,1.3),pt.uFront.value=v,pt.uZeit.value=yt,tf.uniforms.uZeit.value=yt%10,pt.uPuls.value*=Math.exp(-c*2.2),pt.uFluss.value+=c*(.85+1.25*Math.max(0,Ic)),pt.uNebel.value=1-f(-3,2,v),ka.visible=pt.uNebel.value>.001,sr+=(Rr-sr)*(1-Math.exp(-c*3.5)),Pr+=(Cr-Pr)*(1-Math.exp(-c*3.5)),ia+=((Ir?1:0)-ia)*(1-Math.exp(-c*5)),pt.uMausAn.value=ia,Ir&&pt.uMaus.value.set(Rr,-Cr),Lr*=Math.exp(-c*1.4),Zo+=(Lr-Zo)*(1-Math.exp(-c*5));let _=p(sr+Zo,-1.4,1.4);Og(Kt,_),Bg(),sl===null?v>=0&&i.classList.add("lw-gebrochen"):sl<0&&v>=0?(Pc=yt,i.classList.add("lw-gebrochen"),pt.uWelle0.value.set(Sr.x,Sr.y,Sr.z,yt),rn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):v<-.3&&sl>=-.3&&i.classList.remove("lw-gebrochen"),sl=v,wm!==null&&(Pc=yt-wm,pt.uWelle0.value.set(Sr.x,Sr.y,Sr.z,Pc));let C=yt-Pc,k=C<6?Math.exp(-C*1.7):0,W=C<2?Math.exp(-C*11):0,z=C<3?Math.exp(-C*2.4)*(1-Math.exp(-C*22)):0,ne=f(-2,-1.3,v),ie=f(-1.5,-1,v)*(1-f(14,22,v)),ae=.44*(1-f(-1.6,-.9,v)),ve=Math.exp(-Math.pow((v+.86)/.1,2));ko.material.uniforms.uZeichne.value=ne,ko.material.uniforms.uAn.value=1-f(12,20,v)*.9+ve*1.5,ko.visible=ne>0&&v<24,ta.uniforms.uLicht.value=ie,yp.uniforms.uLicht.value=ie,ta.uniforms.uBruch.value=k,ta.uniforms.uGlut.value=f(et-2.5,et+.1,v)*(1-f(10,20,v)*.7)+k*1.2,ta.uniforms.uFarbig.value=f(-.1,.3,v),zo.visible=$h.visible=ie>.002,Ho.material.uniforms.uInnen.value=p((v-et)/-et,0,1)*1.15,Ho.visible=v>et&&v<26;let ge=f(-2,-1.3,v)*(1-f(.6,3.5,v)),Ae=D+(Math.sin(yt*.5)*.012+sr*.13)*ge;Math.abs(Ae-il)>1e-5&&(il+=(Ae-il)*(1-Math.exp(-c*7)),Eg(il)),Va.rotation.z=il-D+ae,Va.rotation.x=Pr*.1*ge,Va.rotation.y=Math.sin(yt*.3)*.03+sr*.06*ge,nr.material.uniforms.uBruch.value=k,nr.material.uniforms.uGrell.value=W,nr.material.uniforms.uRest.value=f(-.05,.4,v)*(1-f(3,7,v)),nr.visible=v>-.1&&v<8,Os.material.uniforms.uR.value=C*.16,Os.material.uniforms.uA.value=C<5?Math.exp(-C*1.1)*1.4:0,Os.visible=C<5,pt.bandHell.value=1+k*.9;let Oe=-1,ht=-1,At=0,ft=0;if(Je.forEach((we,Wt)=>{let $t=p((v-we.oben_s)/(we.unten_s+.4-we.oben_s),0,1),Tn=f(we.s+1,we.s+2.6,d),si=f(we.oben_s-2.2,we.oben_s-.3,v);we.auf=$t,we.fern=Tn,we.flaeche.uAuf.value=$t,we.schein.uAn.value=f(.1,1,$t),we.rahmen.uZeichne.value=si,we.rahmen.uAn.value=1-.8*f(.05,.9,$t),we.gruppe.visible=si>0&&d<we.s+9,$t>.985&&Tn<.03&&(Oe=Wt),$t>.3&&Tn<.6&&(ht=Wt),$t>.805&&!we.fertig?(we.fertig=!0,sl!==null&&wi>1e-5&&(we.moment=yt,pt.uWelle0.value.set($e,-we.s,0,yt),pt.uWelle1.value.set($e,-we.s,0,yt),rn.ereignis("werk",Wt))):$t<.5&&(we.fertig=!1);let Zt=yt-we.moment,Ln=Zt<3?Math.exp(-Zt*3.2)*(1-Math.exp(-Zt*30)):0;we.flaeche.uBlitz.value=Ln,we.schein.uAn.value*=1+2.6*Ln,we.ring.visible=Zt<4.5,we.ring.visible&&(we.ring.material.uniforms.uR.value=Zt*.2+.12,we.ring.material.uniforms.uA.value=Math.exp(-Zt*1.2)*1.1),At=Math.max(At,Ln),ft=Math.max(ft,Zt<3?Math.exp(-Zt*2.6)*(1-Math.exp(-Zt*22)):0);let Yn=Oe===Wt?1:0;we.gruppe.rotation.y+=(sr*.09*Yn-we.gruppe.rotation.y)*(1-Math.exp(-c*4)),we.gruppe.rotation.x+=(Pr*.06*Yn-we.gruppe.rotation.x)*(1-Math.exp(-c*4))}),v>Ze[0]-9&&!wr.length&&(wr=ef.map(we=>oc(we,0))),Oe===0&&wr.length){uc+=c;let we=Je[0].flaeche;uc>4.2?(we.uBild.value=wr[cc],cc=(cc+1)%wr.length,we.uBild2.value=wr[cc],we.uMisch.value=0,uc=0):we.uBild2.value!==lc&&(we.uMisch.value=f(3,4.2,uc))}if(v>Ze[1]-12&&Pg(),Ji){let we=Je[1].auf>.5&&Je[1].fern<.6;if(we&&Ji.paused){let $t=Ji.play();$t&&$t.catch&&$t.catch(function(){})}else!we&&!Ji.paused&&Ji.pause();let Wt=Je[1].flaeche;Wt.uMisch.value+=((Vo&&we?1:0)-Wt.uMisch.value)*(1-Math.exp(-c*3))}let jt=Ws>0&&yt-Ws>=0&&yt-Ws<2?Math.exp(-(yt-Ws)*9)*.6:0;hs.strength=.5+.22*f(.3,1,Kt)+W*.9+k*.2+At*.45+jt*.5,tf.uniforms.uSaum.value=7e-4*f(-.5,.5,v)+k*.012+Math.min(.004,Math.abs(wi)*.02)*f(-.6,.4,v);let st=Pp(d),Qe=yt-Ws,Rt=Ws>0&&Qe>=0&&Qe<3?Math.exp(-Qe*2.6)*(1-Math.exp(-Qe*22)):0,dn=wp(d)+z*1.3+ft*.55+Rt*.45,Nn=Ep(d)+_*.3*st+Math.sin(yt*.17)*.015*st,rt=Tp(d)-Pr*.5*st+Math.sin(yt*.23)*.03*st;if(qs.set(Cp(d)+Math.sin(Nn)*dn,-d+rt,Math.cos(Nn)*dn),Ya.set(Rp(d)+_*.42*st,-d-Ap(d)-f(Ye-6,Ye-1,d)*Rc-Pr*.2*st,0),z>.001&&(qs.x+=Math.sin(C*41)*.05*z,qs.y+=Math.cos(C*53)*.05*z),Rt>.001&&(qs.x+=Math.sin(Qe*37)*.025*Rt,qs.y+=Math.cos(Qe*47)*.03*Rt),l){let we=Je[0],Wt=f(dt-.2,dt+1.3,v)*(1-f(we.oben_s-7,we.oben_s-3.2,v))*1.05;qs.x-=Wt,Ya.x-=Wt}{let we=f(.15,.85,Me(Kt)),Wt=Kt>=de,$t=we*ia*(1-f(I.eng[0],I.zuend-.002,Kt));Ur.identity(),kf.set(0,1,0),we>.001&&Kt<I.zuend&&(rl.set(0,-v,0),Wt||Ur.slerp(hv.copy(Ja).invert(),we),Ur.multiply(fv.setFromEuler(dv.set(Pr*.05*$t,sr*.07*$t,0))),qs.sub(rl).applyQuaternion(Ur).add(rl),Ya.sub(rl).applyQuaternion(Ur).add(rl),kf.applyQuaternion(Ur)),mv(v,Wt)}qt.position.copy(qs),qt.up.copy(kf),qt.lookAt(Ya),ka.position.copy(qs),pt.uFokus.value=qs.distanceTo(Ya);let _n=f(I.zuend-.004,I.zuend+.004,Kt)*(1-f(he-.01,he+.02,Kt));qt.rotateZ(p(wi*1.4,-.07,.07)*(1-.7*f(1,6,d))*(1-_n)-_*.055*st*(1-.6*_n));let en=qa+p(Math.abs(wi)*70,0,7)+z*6+ft*3.5+Rt*2.5;Math.abs(qt.fov-en)>.01&&(qt.fov+=(en-qt.fov)*(1-Math.exp(-c*6)),qt.updateProjectionMatrix()),qt.updateMatrixWorld(),cv(c,Kt,v),uv(c,v);for(let we=0;we<Ka.length;we++){let Wt=Ka[we];Wt.wo&&Wt.zeige(Wt.wo())}if(cf.forEach((we,Wt)=>{let $t=Je[Wt],Tn=ht===Wt;if(Tn){$t.gruppe.updateMatrixWorld();let si=1e9,Zt=1e9,Ln=-1e9,Yn=-1e9;for(let Jt=0;Jt<4;Jt++){zf.set((Jt%2?.5:-.5)*$t.b,(Jt<2?.5:-.5)*$t.h,0).applyMatrix4($t.gruppe.matrixWorld).project(qt);let Xs=(zf.x*.5+.5)*innerWidth,ds=(-zf.y*.5+.5)*innerHeight;si=Math.min(si,Xs),Zt=Math.min(Zt,ds),Ln=Math.max(Ln,Xs),Yn=Math.max(Yn,ds)}we.style.left=si+"px",we.style.top=Zt+"px",we.style.width=Ln-si+"px",we.style.height=Yn-Zt+"px"}we.hidden===Tn&&(we.hidden=!Tn,!Tn&&ar&&ar.classList.remove("lw-tauchen"))}),qo){let we=performance.now(),Wt=we-zp,$t=!af&&Kt<.02,Tn=we<of&&Wt>250,si=sa>.5&&Kt<de,Zt=($t||Tn||Wt>(si?900:1800)&&Kt<hc-.04)&&!Ms&&Kt<hc-.005;if(qo.classList.toggle("lw-an",Zt),qo.classList.toggle("lw-gross",$t||Tn||si&&Wt>2600),rf){let Ln=$t?"Nach unten scrollen":ht>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";rf.textContent!==Ln&&(rf.textContent=Ln)}}Kt<hc-.01&&(Hs*=Math.exp(-c*.8)),rn.stille(Hs),rn.takt(c,Kt,wi,v>=0,f(.86,hc+.02,Kt)),zo.visible&&(bp.forEach(we=>{we.userData.s=we.visible,we.visible=!1}),Jn.setRenderTarget(Kh),Jn.clear(),Jn.render(zn,qt),Jn.setRenderTarget(null),bp.forEach(we=>{we.visible=we.userData.s})),na.render(c),Nf&&(Nf=!1,i.classList.add("lw-bereit"),Lc(l?5e3:3500),setTimeout(function(){wr.length||(wr=ef.map((Wt,$t)=>oc(Wt,$t*450)))},3200)),gv()}let Bt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function Lc(c){Bt.ruhBis=Math.max(Bt.ruhBis,performance.now()+c),Bt.t=0,Bt.n=0}function Gf(c){let d=Bt.stufe,v=cs[d],_=cs[c],C=performance.now();if(c>d&&C-Bt.hochZeit<2e4&&(Bt.gesperrt[d]=!0),c<d&&(Bt.hochZeit=C),Bt.stufe=c,Bt.gut=0,Bt.schlecht=0,Bt.wechsel++,i.setAttribute("data-lw-stufe",c),pt.uMenge.value=_.menge,_.pr!==v.pr||_.schein!==v.schein){er=_.schein,Jn.setPixelRatio(_.pr);let k=Kt;mf(),Kt=k,Xo=k}Lc(1500)}function gv(){let c=performance.now(),d=Bt.letzt?(c-Bt.letzt)/1e3:0;if(Bt.letzt=c,!d||c<Bt.ruhBis){Bt.t=0,Bt.n=0;return}if(d>.2){Bt.t=0,Bt.n=0;return}if(Bt.t+=d,Bt.n++,Bt.t<2)return;let v=Bt.n/Bt.t;Bt.bps=v,Bt.t=0,Bt.n=0,Bt.pruef&&(v<Bt.pruef*1.1&&(Bt.fest=!0),Bt.pruef=0),v<(l?42:30)?(Bt.gut=0,++Bt.schlecht>=(l?2:3)&&Bt.stufe<cs.length-1&&!Bt.fest&&(Gf(Bt.stufe+1),Bt.pruef=v)):v>50?(Bt.schlecht=0,++Bt.gut>=(l?8:5)&&Bt.stufe>0&&!Bt.gesperrt[Bt.stufe-1]&&(Bt.fest=!1,Gf(Bt.stufe-1))):(Bt.schlecht=0,Bt.gut=0)}n.has("p")&&(ks=p(parseFloat(n.get("p"))||0,0,1),Ar=ks);let Wf=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),vv={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Wf&&ks===null){let c=ki.find(d=>d.ort===Wf[1])||ki.find(d=>d.ort===vv[Wf[1]]);c&&c.von>0&&(dc((c.von+c.bis)/2,!0),gc(),af=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Kt,ort:Lp(Math.max(0,Kt)),tau:sf(Math.max(0,Kt)),front:pt.uFront.value,leicht:l,abstand:nf,ton:rn.zustand(),pegel:rn.pegel(),voraus:rn.voraus?rn.voraus():null,tonAn:rn.laeuft(),leiser:rn.leiser(),neigung:sr+Zo,sEin:et,funke:[oi.x,oi.y,oi.z],punktOk:Zg}},wolke:function(){return Be.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Ei.map(c=>[+Be[c].vz.toFixed(2),+(Be[c].g-Be[c].reise).toFixed(3),+Be[c].t.toFixed(2),Math.round(Be[c].sx),Math.round(Be[c].sy),Be[c].zeigen?1:0,+Be[c].lbl.toFixed(2),+(Be[c].nah||0).toFixed(2),(Be[c].spruch||"").replace(/<[^>]+>/g,""),+(Be[c].bew||0).toFixed(2),Be[c].schweif])},wolkeStand:function(){return{g:(Go(Math.max(0,Kt))-Fe)/(vt-Fe),geburt:Me(Math.max(0,Kt)),wunschLetzt:Qa,wunschAb:_f,zeit:yt,roh:pf(Math.max(0,Kt)),dehnF:Vs.f}},roh:function(c){return pf(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+ra.toFixed(2)};return Ei.forEach(d=>{let v=Be[d];if(v.zeigen){c.zeigen++;return}if(v.t>0){c.fliegt++;return}if(v.sperre>yt){c.sperre++;return}if(!(v.g-v.reise-yf>.035)){c.baldLos++;return}if(!Af(v,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return Ei.forEach(d=>{let v=Be[d],_=v.schild;if(!_||!_.da)return;let C=+_.el.style.opacity;if(!(C>.05))return;let k=_.el.getBoundingClientRect();c.push({text:(v.spruch||"").replace(/<[^>]+>/g,""),a:+C.toFixed(2),x0:Math.round(k.left),y0:Math.round(k.top),x1:Math.round(k.right),y1:Math.round(k.bottom),t:+v.t.toFixed(2),vz:+v.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(fs),funke:[Math.round(Qi),Math.round(or)],tempo:+ra.toFixed(3),g:+yf.toFixed(3),winkel:+$p.toFixed(3),punkte:Be.filter(d=>d.sx>-900).length}},zuendung:function(){return{ringDa:+aa.toFixed(3),kEng:+Ii.toFixed(3),koll:+Ls.toFixed(3),rRing:+bc.toFixed(3),ring:Pt.visible,front:+pt.uFront.value.toFixed(3),sZuend:Et,zuendZeit:Ws,strahl:oe.visible,eingemuendet:+xm.toFixed(2),funke:[Ha.visible,+Ha.material.uniforms.uStark.value.toFixed(3),+Ha.scale.x.toFixed(4)],zufluesse:cn.map(c=>[+Ue(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:oe.material.uniforms.uKom.value.map(c=>c.toArray().map(d=>+d.toFixed(2))),hand:Kt>=de,umweltGedreht:za.b.visible?+za.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=cs[Bt.stufe];return{stufe:Bt.stufe,von:cs.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Bt.bps),wechsel:Bt.wechsel,gesperrt:Object.keys(Bt.gesperrt).join(",")}},stufe:function(c){return Gf(p(c|0,0,cs.length-1)),cs[Bt.stufe]},szene:zn,oeffne:kp,zu:pc,klang:rn,schild:xc,schilder:Ka,kamera:qt,zeiger:function(c,d){Rr=c,Cr=d,Ir=!0,hf=!0,Hp+=.05},setze:function(c,d){if(c===null){ks=null,gc();return}ks=p(+c||0,0,1),Ar=ks,d&&(Kt=ks,Xo=ks)}},(function(){let d=[],v=[],_=null;try{zn.traverse(function(C){C.visible||(d.push(C),C.visible=!0),C.frustumCulled&&(v.push(C),C.frustumCulled=!1)}),_=new _i(32,32,{type:Zi}),Jn.setRenderTarget(_),Jn.render(zn,qt)}catch(C){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",C)}finally{try{Jn.setRenderTarget(null),_&&_.dispose()}catch{}d.forEach(function(C){C.visible=!1}),v.forEach(function(C){C.frustumCulled=!0})}})(),requestAnimationFrame(Vf)})();
