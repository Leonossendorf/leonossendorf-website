/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-handy.src.js */
var Sg=0,Fp=1,wg=2;var Np=1,Eg=2,yr=3,ar=0,Bi=1,Oi=2,or=0,Ka=1,Yr=2,Bp=3,Op=4,Ih=5,Sa=100,Tg=101,Ag=102,Rg=103,Cg=104,Pg=200,Lh=201,Ig=202,Lg=203,eh=204,$o=205,Dg=206,Ug=207,Fg=208,Ng=209,Bg=210,Og=211,zg=212,kg=213,Hg=214,Dh=0,Uh=1,Fh=2,$a=3,Nh=4,Bh=5,Oh=6,zh=7,zp=0,Vg=1,Gg=2,lr=0,kh=1,Hh=2,Vh=3,Gh=4,Wg=5,Wh=6,ll=7;var kp=300,ro=301,ao=302,qh=303,Xh=304,Cc=306,th=1e3,ba=1001,nh=1002,hs=1003,qg=1004;var Pc=1005;var Ki=1006,Zh=1007;var Ca=1008;var Mr=1009,Hp=1010,Vp=1011,cl=1012,Yh=1013,Pa=1014,Ks=1015,Ji=1016,Kh=1017,$h=1018,oo=1020,Gp=35902,Wp=1021,qp=1022,As=1023,Xp=1024,Zp=1025,Ya=1026,Ja=1027,Yp=1028,Jh=1029,Kp=1030,Qh=1031;var jh=1033,Ic=33776,Lc=33777,Dc=33778,Uc=33779,ef=35840,tf=35841,nf=35842,sf=35843,rf=36196,af=37492,of=37496,lf=37808,cf=37809,uf=37810,hf=37811,ff=37812,df=37813,pf=37814,mf=37815,gf=37816,vf=37817,xf=37818,_f=37819,yf=37820,Mf=37821,Fc=36492,bf=36494,Sf=36495,$p=36283,wf=36284,Ef=36285,Tf=36286;var sc=2300,ih=2301,ju=2302,Sp=2400,wp=2401,Ep=2402;var Xg=3200,Zg=3201;var Yg=0,Kg=1,Kr="",Pi="srgb",Qa="srgb-linear",rc="linear",Zn="srgb";var Za=7680;var Tp=519,$g=512,Jg=513,Qg=514,Jp=515,jg=516,ev=517,tv=518,nv=519,Ap=35044,$s=35048;var Qp="300 es",xr=2e3,ac=2001,qr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ls=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jd=Math.PI/180,sh=180/Math.PI;function ul(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ls[i&255]+ls[i>>8&255]+ls[i>>16&255]+ls[i>>24&255]+"-"+ls[e&255]+ls[e>>8&255]+"-"+ls[e>>16&15|64]+ls[e>>24&255]+"-"+ls[t&63|128]+ls[t>>8&255]+"-"+ls[t>>16&255]+ls[t>>24&255]+ls[n&255]+ls[n>>8&255]+ls[n>>16&255]+ls[n>>24&255]).toLowerCase()}function Dn(i,e,t){return Math.max(e,Math.min(t,i))}function bx(i,e){return(i%e+e)%e}function Qd(i,e,t){return(1-t)*i+t*e}function $l(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ws(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dn(this.x,e.x,t.x),this.y=Dn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dn(this.x,e,t),this.y=Dn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class i{constructor(e,t,n,s,r,a,o,c,d){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,d)}set(e,t,n,s,r,a,o,c,d){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],d=n[1],h=n[4],v=n[7],_=n[2],M=n[5],E=n[8],C=s[0],y=s[3],f=s[6],V=s[1],O=s[4],D=s[7],se=s[2],$=s[5],ee=s[8];return r[0]=a*C+o*V+c*se,r[3]=a*y+o*O+c*$,r[6]=a*f+o*D+c*ee,r[1]=d*C+h*V+v*se,r[4]=d*y+h*O+v*$,r[7]=d*f+h*D+v*ee,r[2]=_*C+M*V+E*se,r[5]=_*y+M*O+E*$,r[8]=_*f+M*D+E*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],d=e[7],h=e[8];return t*a*h-t*o*d-n*r*h+n*o*c+s*r*d-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],d=e[7],h=e[8],v=h*a-o*d,_=o*c-h*r,M=d*r-a*c,E=t*v+n*_+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/E;return e[0]=v*C,e[1]=(s*d-h*n)*C,e[2]=(o*n-s*a)*C,e[3]=_*C,e[4]=(h*t-s*c)*C,e[5]=(s*r-o*t)*C,e[6]=M*C,e[7]=(n*c-d*t)*C,e[8]=(a*t-n*r)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),d=Math.sin(r);return this.set(n*c,n*d,-n*(c*a+d*o)+a+e,-s*d,s*c,-s*(-d*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(jd.makeScale(e,t)),this}rotate(e){return this.premultiply(jd.makeRotation(-e)),this}translate(e,t){return this.premultiply(jd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jd=new yn;function jp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function iv(){let i=Jo("canvas");return i.style.display="block",i}var Z0={};function lo(i){i in Z0||(Z0[i]=!0,console.warn(i))}function sv(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function rv(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function av(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Y0=new yn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),K0=new yn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sx(){let i={enabled:!0,workingColorSpace:Qa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zn&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zn&&(s.r=Yo(s.r),s.g=Yo(s.g),s.b=Yo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kr?rc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qa]:{primaries:e,whitePoint:n,transfer:rc,toXYZ:Y0,fromXYZ:K0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pi},outputColorSpaceConfig:{drawingBufferColorSpace:Pi}},[Pi]:{primaries:e,whitePoint:n,transfer:Zn,toXYZ:Y0,fromXYZ:K0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pi}}}),i}var On=Sx();function Wr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fo,rh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fo===void 0&&(Fo=Jo("canvas")),Fo.width=e.width,Fo.height=e.height;let n=Fo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wr(t[n]/255)*255):t[n]=Wr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wx=0,oc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=ul(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ep(s[a].image)):r.push(ep(s[a]))}else r=ep(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ep(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ex=0,$i=class i extends qr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ba,s=ba,r=Ki,a=Ca,o=As,c=Mr,d=i.DEFAULT_ANISOTROPY,h=Kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=ul(),this.name="",this.source=new oc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=c,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case th:e.x=e.x-Math.floor(e.x);break;case ba:e.x=e.x<0?0:1;break;case nh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case th:e.y=e.y-Math.floor(e.y);break;case ba:e.y=e.y<0?0:1;break;case nh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$i.DEFAULT_IMAGE=null;$i.DEFAULT_MAPPING=kp;$i.DEFAULT_ANISOTROPY=1;var $n=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,d=c[0],h=c[4],v=c[8],_=c[1],M=c[5],E=c[9],C=c[2],y=c[6],f=c[10];if(Math.abs(h-_)<.01&&Math.abs(v-C)<.01&&Math.abs(E-y)<.01){if(Math.abs(h+_)<.1&&Math.abs(v+C)<.1&&Math.abs(E+y)<.1&&Math.abs(d+M+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let O=(d+1)/2,D=(M+1)/2,se=(f+1)/2,$=(h+_)/4,ee=(v+C)/4,ce=(E+y)/4;return O>D&&O>se?O<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(O),s=$/n,r=ee/n):D>se?D<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(D),n=$/s,r=ce/s):se<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(se),n=ee/r,s=ce/r),this.set(n,s,r,t),this}let V=Math.sqrt((y-E)*(y-E)+(v-C)*(v-C)+(_-h)*(_-h));return Math.abs(V)<.001&&(V=1),this.x=(y-E)/V,this.y=(v-C)/V,this.z=(_-h)/V,this.w=Math.acos((d+M+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dn(this.x,e.x,t.x),this.y=Dn(this.y,e.y,t.y),this.z=Dn(this.z,e.z,t.z),this.w=Dn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dn(this.x,e,t),this.y=Dn(this.y,e,t),this.z=Dn(this.z,e,t),this.w=Dn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ah=class extends qr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $n(0,0,e,t),this.scissorTest=!1,this.viewport=new $n(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $i(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new oc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends ah{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lc=class extends $i{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hs,this.minFilter=hs,this.wrapR=ba,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oh=class extends $i{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hs,this.minFilter=hs,this.wrapR=ba,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],d=n[s+1],h=n[s+2],v=n[s+3],_=r[a+0],M=r[a+1],E=r[a+2],C=r[a+3];if(o===0){e[t+0]=c,e[t+1]=d,e[t+2]=h,e[t+3]=v;return}if(o===1){e[t+0]=_,e[t+1]=M,e[t+2]=E,e[t+3]=C;return}if(v!==C||c!==_||d!==M||h!==E){let y=1-o,f=c*_+d*M+h*E+v*C,V=f>=0?1:-1,O=1-f*f;if(O>Number.EPSILON){let se=Math.sqrt(O),$=Math.atan2(se,f*V);y=Math.sin(y*$)/se,o=Math.sin(o*$)/se}let D=o*V;if(c=c*y+_*D,d=d*y+M*D,h=h*y+E*D,v=v*y+C*D,y===1-o){let se=1/Math.sqrt(c*c+d*d+h*h+v*v);c*=se,d*=se,h*=se,v*=se}}e[t]=c,e[t+1]=d,e[t+2]=h,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],d=n[s+2],h=n[s+3],v=r[a],_=r[a+1],M=r[a+2],E=r[a+3];return e[t]=o*E+h*v+c*M-d*_,e[t+1]=c*E+h*_+d*v-o*M,e[t+2]=d*E+h*M+o*_-c*v,e[t+3]=h*E-o*v-c*_-d*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,d=o(n/2),h=o(s/2),v=o(r/2),_=c(n/2),M=c(s/2),E=c(r/2);switch(a){case"XYZ":this._x=_*h*v+d*M*E,this._y=d*M*v-_*h*E,this._z=d*h*E+_*M*v,this._w=d*h*v-_*M*E;break;case"YXZ":this._x=_*h*v+d*M*E,this._y=d*M*v-_*h*E,this._z=d*h*E-_*M*v,this._w=d*h*v+_*M*E;break;case"ZXY":this._x=_*h*v-d*M*E,this._y=d*M*v+_*h*E,this._z=d*h*E+_*M*v,this._w=d*h*v-_*M*E;break;case"ZYX":this._x=_*h*v-d*M*E,this._y=d*M*v+_*h*E,this._z=d*h*E-_*M*v,this._w=d*h*v+_*M*E;break;case"YZX":this._x=_*h*v+d*M*E,this._y=d*M*v+_*h*E,this._z=d*h*E-_*M*v,this._w=d*h*v-_*M*E;break;case"XZY":this._x=_*h*v-d*M*E,this._y=d*M*v-_*h*E,this._z=d*h*E+_*M*v,this._w=d*h*v+_*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],d=t[2],h=t[6],v=t[10],_=n+o+v;if(_>0){let M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(h-c)*M,this._y=(r-d)*M,this._z=(a-s)*M}else if(n>o&&n>v){let M=2*Math.sqrt(1+n-o-v);this._w=(h-c)/M,this._x=.25*M,this._y=(s+a)/M,this._z=(r+d)/M}else if(o>v){let M=2*Math.sqrt(1+o-n-v);this._w=(r-d)/M,this._x=(s+a)/M,this._y=.25*M,this._z=(c+h)/M}else{let M=2*Math.sqrt(1+v-n-o);this._w=(a-s)/M,this._x=(r+d)/M,this._y=(c+h)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,d=t._z,h=t._w;return this._x=n*h+a*o+s*d-r*c,this._y=s*h+a*c+r*o-n*d,this._z=r*h+a*d+n*c-s*o,this._w=a*h-n*o-s*c-r*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let M=1-t;return this._w=M*a+t*this._w,this._x=M*n+t*this._x,this._y=M*s+t*this._y,this._z=M*r+t*this._z,this.normalize(),this}let d=Math.sqrt(c),h=Math.atan2(d,o),v=Math.sin((1-t)*h)/d,_=Math.sin(t*h)/d;return this._w=a*v+this._w*_,this._x=n*v+this._x*_,this._y=s*v+this._y*_,this._z=r*v+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ie=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,d=2*(a*s-o*n),h=2*(o*t-r*s),v=2*(r*n-a*t);return this.x=t+c*d+a*v-o*h,this.y=n+c*h+o*d-r*v,this.z=s+c*v+r*h-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dn(this.x,e.x,t.x),this.y=Dn(this.y,e.y,t.y),this.z=Dn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dn(this.x,e,t),this.y=Dn(this.y,e,t),this.z=Dn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tp.copy(this).projectOnVector(e),this.sub(tp)}reflect(e){return this.sub(tp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tp=new ie,$0=new Ii,wa=class{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ir.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ir.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ir.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ir):ir.fromBufferAttribute(r,a),ir.applyMatrix4(e.matrixWorld),this.expandByPoint(ir);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ru.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ru.copy(n.boundingBox)),Ru.applyMatrix4(e.matrixWorld),this.union(Ru)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ir),ir.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jl),Cu.subVectors(this.max,Jl),No.subVectors(e.a,Jl),Bo.subVectors(e.b,Jl),Oo.subVectors(e.c,Jl),ma.subVectors(Bo,No),ga.subVectors(Oo,Bo),Ga.subVectors(No,Oo);let t=[0,-ma.z,ma.y,0,-ga.z,ga.y,0,-Ga.z,Ga.y,ma.z,0,-ma.x,ga.z,0,-ga.x,Ga.z,0,-Ga.x,-ma.y,ma.x,0,-ga.y,ga.x,0,-Ga.y,Ga.x,0];return!np(t,No,Bo,Oo,Cu)||(t=[1,0,0,0,1,0,0,0,1],!np(t,No,Bo,Oo,Cu))?!1:(Pu.crossVectors(ma,ga),t=[Pu.x,Pu.y,Pu.z],np(t,No,Bo,Oo,Cu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ir).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ir).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zr=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],ir=new ie,Ru=new wa,No=new ie,Bo=new ie,Oo=new ie,ma=new ie,ga=new ie,Ga=new ie,Jl=new ie,Cu=new ie,Pu=new ie,Wa=new ie;function np(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wa.fromArray(i,r);let o=s.x*Math.abs(Wa.x)+s.y*Math.abs(Wa.y)+s.z*Math.abs(Wa.z),c=e.dot(Wa),d=t.dot(Wa),h=n.dot(Wa);if(Math.max(-Math.max(c,d,h),Math.min(c,d,h))>o)return!1}return!0}var Tx=new wa,Ql=new ie,ip=new ie,Ea=class{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ql.subVectors(e,this.center);let t=Ql.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ql,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ip.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ql.copy(e.center).add(ip)),this.expandByPoint(Ql.copy(e.center).sub(ip))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},kr=new ie,sp=new ie,Iu=new ie,va=new ie,rp=new ie,Lu=new ie,ap=new ie,ja=class{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kr.copy(this.origin).addScaledVector(this.direction,t),kr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sp.copy(e).add(t).multiplyScalar(.5),Iu.copy(t).sub(e).normalize(),va.copy(this.origin).sub(sp);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Iu),o=va.dot(this.direction),c=-va.dot(Iu),d=va.lengthSq(),h=Math.abs(1-a*a),v,_,M,E;if(h>0)if(v=a*c-o,_=a*o-c,E=r*h,v>=0)if(_>=-E)if(_<=E){let C=1/h;v*=C,_*=C,M=v*(v+a*_+2*o)+_*(a*v+_+2*c)+d}else _=r,v=Math.max(0,-(a*_+o)),M=-v*v+_*(_+2*c)+d;else _=-r,v=Math.max(0,-(a*_+o)),M=-v*v+_*(_+2*c)+d;else _<=-E?(v=Math.max(0,-(-a*r+o)),_=v>0?-r:Math.min(Math.max(-r,-c),r),M=-v*v+_*(_+2*c)+d):_<=E?(v=0,_=Math.min(Math.max(-r,-c),r),M=_*(_+2*c)+d):(v=Math.max(0,-(a*r+o)),_=v>0?r:Math.min(Math.max(-r,-c),r),M=-v*v+_*(_+2*c)+d);else _=a>0?-r:r,v=Math.max(0,-(a*_+o)),M=-v*v+_*(_+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(sp).addScaledVector(Iu,_),M}intersectSphere(e,t){kr.subVectors(e.center,this.origin);let n=kr.dot(this.direction),s=kr.dot(kr)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,d=1/this.direction.x,h=1/this.direction.y,v=1/this.direction.z,_=this.origin;return d>=0?(n=(e.min.x-_.x)*d,s=(e.max.x-_.x)*d):(n=(e.max.x-_.x)*d,s=(e.min.x-_.x)*d),h>=0?(r=(e.min.y-_.y)*h,a=(e.max.y-_.y)*h):(r=(e.max.y-_.y)*h,a=(e.min.y-_.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),v>=0?(o=(e.min.z-_.z)*v,c=(e.max.z-_.z)*v):(o=(e.max.z-_.z)*v,c=(e.min.z-_.z)*v),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,kr)!==null}intersectTriangle(e,t,n,s,r){rp.subVectors(t,e),Lu.subVectors(n,e),ap.crossVectors(rp,Lu);let a=this.direction.dot(ap),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;va.subVectors(this.origin,e);let c=o*this.direction.dot(Lu.crossVectors(va,Lu));if(c<0)return null;let d=o*this.direction.dot(rp.cross(va));if(d<0||c+d>a)return null;let h=-o*va.dot(ap);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hi=class i{constructor(e,t,n,s,r,a,o,c,d,h,v,_,M,E,C,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,d,h,v,_,M,E,C,y)}set(e,t,n,s,r,a,o,c,d,h,v,_,M,E,C,y){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=d,f[6]=h,f[10]=v,f[14]=_,f[3]=M,f[7]=E,f[11]=C,f[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/zo.setFromMatrixColumn(e,0).length(),r=1/zo.setFromMatrixColumn(e,1).length(),a=1/zo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),d=Math.sin(s),h=Math.cos(r),v=Math.sin(r);if(e.order==="XYZ"){let _=a*h,M=a*v,E=o*h,C=o*v;t[0]=c*h,t[4]=-c*v,t[8]=d,t[1]=M+E*d,t[5]=_-C*d,t[9]=-o*c,t[2]=C-_*d,t[6]=E+M*d,t[10]=a*c}else if(e.order==="YXZ"){let _=c*h,M=c*v,E=d*h,C=d*v;t[0]=_+C*o,t[4]=E*o-M,t[8]=a*d,t[1]=a*v,t[5]=a*h,t[9]=-o,t[2]=M*o-E,t[6]=C+_*o,t[10]=a*c}else if(e.order==="ZXY"){let _=c*h,M=c*v,E=d*h,C=d*v;t[0]=_-C*o,t[4]=-a*v,t[8]=E+M*o,t[1]=M+E*o,t[5]=a*h,t[9]=C-_*o,t[2]=-a*d,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let _=a*h,M=a*v,E=o*h,C=o*v;t[0]=c*h,t[4]=E*d-M,t[8]=_*d+C,t[1]=c*v,t[5]=C*d+_,t[9]=M*d-E,t[2]=-d,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let _=a*c,M=a*d,E=o*c,C=o*d;t[0]=c*h,t[4]=C-_*v,t[8]=E*v+M,t[1]=v,t[5]=a*h,t[9]=-o*h,t[2]=-d*h,t[6]=M*v+E,t[10]=_-C*v}else if(e.order==="XZY"){let _=a*c,M=a*d,E=o*c,C=o*d;t[0]=c*h,t[4]=-v,t[8]=d*h,t[1]=_*v+C,t[5]=a*h,t[9]=M*v-E,t[2]=E*v-M,t[6]=o*h,t[10]=C*v+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ax,e,Rx)}lookAt(e,t,n){let s=this.elements;return Us.subVectors(e,t),Us.lengthSq()===0&&(Us.z=1),Us.normalize(),xa.crossVectors(n,Us),xa.lengthSq()===0&&(Math.abs(n.z)===1?Us.x+=1e-4:Us.z+=1e-4,Us.normalize(),xa.crossVectors(n,Us)),xa.normalize(),Du.crossVectors(Us,xa),s[0]=xa.x,s[4]=Du.x,s[8]=Us.x,s[1]=xa.y,s[5]=Du.y,s[9]=Us.y,s[2]=xa.z,s[6]=Du.z,s[10]=Us.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],d=n[12],h=n[1],v=n[5],_=n[9],M=n[13],E=n[2],C=n[6],y=n[10],f=n[14],V=n[3],O=n[7],D=n[11],se=n[15],$=s[0],ee=s[4],ce=s[8],N=s[12],L=s[1],K=s[5],Ue=s[9],ve=s[13],Re=s[2],Z=s[6],we=s[10],Ze=s[14],_e=s[3],st=s[7],Be=s[11],Tt=s[15];return r[0]=a*$+o*L+c*Re+d*_e,r[4]=a*ee+o*K+c*Z+d*st,r[8]=a*ce+o*Ue+c*we+d*Be,r[12]=a*N+o*ve+c*Ze+d*Tt,r[1]=h*$+v*L+_*Re+M*_e,r[5]=h*ee+v*K+_*Z+M*st,r[9]=h*ce+v*Ue+_*we+M*Be,r[13]=h*N+v*ve+_*Ze+M*Tt,r[2]=E*$+C*L+y*Re+f*_e,r[6]=E*ee+C*K+y*Z+f*st,r[10]=E*ce+C*Ue+y*we+f*Be,r[14]=E*N+C*ve+y*Ze+f*Tt,r[3]=V*$+O*L+D*Re+se*_e,r[7]=V*ee+O*K+D*Z+se*st,r[11]=V*ce+O*Ue+D*we+se*Be,r[15]=V*N+O*ve+D*Ze+se*Tt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],d=e[13],h=e[2],v=e[6],_=e[10],M=e[14],E=e[3],C=e[7],y=e[11],f=e[15];return E*(+r*c*v-s*d*v-r*o*_+n*d*_+s*o*M-n*c*M)+C*(+t*c*M-t*d*_+r*a*_-s*a*M+s*d*h-r*c*h)+y*(+t*d*v-t*o*M-r*a*v+n*a*M+r*o*h-n*d*h)+f*(-s*o*h-t*c*v+t*o*_+s*a*v-n*a*_+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],d=e[7],h=e[8],v=e[9],_=e[10],M=e[11],E=e[12],C=e[13],y=e[14],f=e[15],V=v*y*d-C*_*d+C*c*M-o*y*M-v*c*f+o*_*f,O=E*_*d-h*y*d-E*c*M+a*y*M+h*c*f-a*_*f,D=h*C*d-E*v*d+E*o*M-a*C*M-h*o*f+a*v*f,se=E*v*c-h*C*c-E*o*_+a*C*_+h*o*y-a*v*y,$=t*V+n*O+s*D+r*se;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ee=1/$;return e[0]=V*ee,e[1]=(C*_*r-v*y*r-C*s*M+n*y*M+v*s*f-n*_*f)*ee,e[2]=(o*y*r-C*c*r+C*s*d-n*y*d-o*s*f+n*c*f)*ee,e[3]=(v*c*r-o*_*r-v*s*d+n*_*d+o*s*M-n*c*M)*ee,e[4]=O*ee,e[5]=(h*y*r-E*_*r+E*s*M-t*y*M-h*s*f+t*_*f)*ee,e[6]=(E*c*r-a*y*r-E*s*d+t*y*d+a*s*f-t*c*f)*ee,e[7]=(a*_*r-h*c*r+h*s*d-t*_*d-a*s*M+t*c*M)*ee,e[8]=D*ee,e[9]=(E*v*r-h*C*r-E*n*M+t*C*M+h*n*f-t*v*f)*ee,e[10]=(a*C*r-E*o*r+E*n*d-t*C*d-a*n*f+t*o*f)*ee,e[11]=(h*o*r-a*v*r-h*n*d+t*v*d+a*n*M-t*o*M)*ee,e[12]=se*ee,e[13]=(h*C*s-E*v*s+E*n*_-t*C*_-h*n*y+t*v*y)*ee,e[14]=(E*o*s-a*C*s-E*n*c+t*C*c+a*n*y-t*o*y)*ee,e[15]=(a*v*s-h*o*s+h*n*c-t*v*c-a*n*_+t*o*_)*ee,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,d=r*a,h=r*o;return this.set(d*a+n,d*o-s*c,d*c+s*o,0,d*o+s*c,h*o+n,h*c-s*a,0,d*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,d=r+r,h=a+a,v=o+o,_=r*d,M=r*h,E=r*v,C=a*h,y=a*v,f=o*v,V=c*d,O=c*h,D=c*v,se=n.x,$=n.y,ee=n.z;return s[0]=(1-(C+f))*se,s[1]=(M+D)*se,s[2]=(E-O)*se,s[3]=0,s[4]=(M-D)*$,s[5]=(1-(_+f))*$,s[6]=(y+V)*$,s[7]=0,s[8]=(E+O)*ee,s[9]=(y-V)*ee,s[10]=(1-(_+C))*ee,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=zo.set(s[0],s[1],s[2]).length(),a=zo.set(s[4],s[5],s[6]).length(),o=zo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],sr.copy(this);let d=1/r,h=1/a,v=1/o;return sr.elements[0]*=d,sr.elements[1]*=d,sr.elements[2]*=d,sr.elements[4]*=h,sr.elements[5]*=h,sr.elements[6]*=h,sr.elements[8]*=v,sr.elements[9]*=v,sr.elements[10]*=v,t.setFromRotationMatrix(sr),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=xr){let c=this.elements,d=2*r/(t-e),h=2*r/(n-s),v=(t+e)/(t-e),_=(n+s)/(n-s),M,E;if(o===xr)M=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(o===ac)M=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=v,c[12]=0,c[1]=0,c[5]=h,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=M,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=xr){let c=this.elements,d=1/(t-e),h=1/(n-s),v=1/(a-r),_=(t+e)*d,M=(n+s)*h,E,C;if(o===xr)E=(a+r)*v,C=-2*v;else if(o===ac)E=r*v,C=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-_,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-M,c[2]=0,c[6]=0,c[10]=C,c[14]=-E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zo=new ie,sr=new hi,Ax=new ie(0,0,0),Rx=new ie(1,1,1),xa=new ie,Du=new ie,Us=new ie,J0=new hi,Q0=new Ii,Zs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],d=s[5],h=s[9],v=s[2],_=s[6],M=s[10];switch(t){case"XYZ":this._y=Math.asin(Dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,M),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,M),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Dn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,d),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(o,M));break;case"XZY":this._z=Math.asin(-Dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return J0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(J0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Q0.setFromEuler(this),this.setFromQuaternion(Q0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zs.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cx=0,j0=new ie,ko=new Ii,Hr=new hi,Uu=new ie,jl=new ie,Px=new ie,Ix=new Ii,eg=new ie(1,0,0),tg=new ie(0,1,0),ng=new ie(0,0,1),ig={type:"added"},Lx={type:"removed"},Ho={type:"childadded",child:null},op={type:"childremoved",child:null},Es=class i extends qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=ul(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ie,t=new Zs,n=new Ii,s=new ie(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new hi},normalMatrix:{value:new yn}}),this.matrix=new hi,this.matrixWorld=new hi,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ko.setFromAxisAngle(e,t),this.quaternion.multiply(ko),this}rotateOnWorldAxis(e,t){return ko.setFromAxisAngle(e,t),this.quaternion.premultiply(ko),this}rotateX(e){return this.rotateOnAxis(eg,e)}rotateY(e){return this.rotateOnAxis(tg,e)}rotateZ(e){return this.rotateOnAxis(ng,e)}translateOnAxis(e,t){return j0.copy(e).applyQuaternion(this.quaternion),this.position.add(j0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eg,e)}translateY(e){return this.translateOnAxis(tg,e)}translateZ(e){return this.translateOnAxis(ng,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uu.copy(e):Uu.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hr.lookAt(jl,Uu,this.up):Hr.lookAt(Uu,jl,this.up),this.quaternion.setFromRotationMatrix(Hr),s&&(Hr.extractRotation(s.matrixWorld),ko.setFromRotationMatrix(Hr),this.quaternion.premultiply(ko.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ig),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lx),op.child=e,this.dispatchEvent(op),op.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ig),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,e,Px),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,Ix,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let d=0,h=c.length;d<h;d++){let v=c[d];r(e.shapes,v)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,d=this.material.length;c<d;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),d=a(e.textures),h=a(e.images),v=a(e.shapes),_=a(e.skeletons),M=a(e.animations),E=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),h.length>0&&(n.images=h),v.length>0&&(n.shapes=v),_.length>0&&(n.skeletons=_),M.length>0&&(n.animations=M),E.length>0&&(n.nodes=E)}return n.object=s,n;function a(o){let c=[];for(let d in o){let h=o[d];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Es.DEFAULT_UP=new ie(0,1,0);Es.DEFAULT_MATRIX_AUTO_UPDATE=!0;Es.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rr=new ie,Vr=new ie,lp=new ie,Gr=new ie,Vo=new ie,Go=new ie,sg=new ie,cp=new ie,up=new ie,hp=new ie,fp=new $n,dp=new $n,pp=new $n,Ma=class i{constructor(e=new ie,t=new ie,n=new ie){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),rr.subVectors(e,t),s.cross(rr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){rr.subVectors(s,t),Vr.subVectors(n,t),lp.subVectors(e,t);let a=rr.dot(rr),o=rr.dot(Vr),c=rr.dot(lp),d=Vr.dot(Vr),h=Vr.dot(lp),v=a*d-o*o;if(v===0)return r.set(0,0,0),null;let _=1/v,M=(d*c-o*h)*_,E=(a*h-o*c)*_;return r.set(1-M-E,E,M)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gr)===null?!1:Gr.x>=0&&Gr.y>=0&&Gr.x+Gr.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Gr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gr.x),c.addScaledVector(a,Gr.y),c.addScaledVector(o,Gr.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return fp.setScalar(0),dp.setScalar(0),pp.setScalar(0),fp.fromBufferAttribute(e,t),dp.fromBufferAttribute(e,n),pp.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fp,r.x),a.addScaledVector(dp,r.y),a.addScaledVector(pp,r.z),a}static isFrontFacing(e,t,n,s){return rr.subVectors(n,t),Vr.subVectors(e,t),rr.cross(Vr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rr.subVectors(this.c,this.b),Vr.subVectors(this.a,this.b),rr.cross(Vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Vo.subVectors(s,n),Go.subVectors(r,n),cp.subVectors(e,n);let c=Vo.dot(cp),d=Go.dot(cp);if(c<=0&&d<=0)return t.copy(n);up.subVectors(e,s);let h=Vo.dot(up),v=Go.dot(up);if(h>=0&&v<=h)return t.copy(s);let _=c*v-h*d;if(_<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Vo,a);hp.subVectors(e,r);let M=Vo.dot(hp),E=Go.dot(hp);if(E>=0&&M<=E)return t.copy(r);let C=M*d-c*E;if(C<=0&&d>=0&&E<=0)return o=d/(d-E),t.copy(n).addScaledVector(Go,o);let y=h*E-M*v;if(y<=0&&v-h>=0&&M-E>=0)return sg.subVectors(r,s),o=(v-h)/(v-h+(M-E)),t.copy(s).addScaledVector(sg,o);let f=1/(y+C+_);return a=C*f,o=_*f,t.copy(n).addScaledVector(Vo,a).addScaledVector(Go,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ov={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_a={h:0,s:0,l:0},Fu={h:0,s:0,l:0};function mp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,On.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=On.workingColorSpace){return this.r=e,this.g=t,this.b=n,On.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=On.workingColorSpace){if(e=bx(e,1),t=Dn(t,0,1),n=Dn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=mp(a,r,e+1/3),this.g=mp(a,r,e),this.b=mp(a,r,e-1/3)}return On.toWorkingColorSpace(this,s),this}setStyle(e,t=Pi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pi){let n=ov[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}copyLinearToSRGB(e){return this.r=Yo(e.r),this.g=Yo(e.g),this.b=Yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pi){return On.fromWorkingColorSpace(cs.copy(this),e),Math.round(Dn(cs.r*255,0,255))*65536+Math.round(Dn(cs.g*255,0,255))*256+Math.round(Dn(cs.b*255,0,255))}getHexString(e=Pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=On.workingColorSpace){On.fromWorkingColorSpace(cs.copy(this),t);let n=cs.r,s=cs.g,r=cs.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,d,h=(o+a)/2;if(o===a)c=0,d=0;else{let v=a-o;switch(d=h<=.5?v/(a+o):v/(2-a-o),a){case n:c=(s-r)/v+(s<r?6:0);break;case s:c=(r-n)/v+2;break;case r:c=(n-s)/v+4;break}c/=6}return e.h=c,e.s=d,e.l=h,e}getRGB(e,t=On.workingColorSpace){return On.fromWorkingColorSpace(cs.copy(this),t),e.r=cs.r,e.g=cs.g,e.b=cs.b,e}getStyle(e=Pi){On.fromWorkingColorSpace(cs.copy(this),e);let t=cs.r,n=cs.g,s=cs.b;return e!==Pi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_a),this.setHSL(_a.h+e,_a.s+t,_a.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_a),e.getHSL(Fu);let n=Qd(_a.h,Fu.h,t),s=Qd(_a.s,Fu.s,t),r=Qd(_a.l,Fu.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cs=new mn;mn.NAMES=ov;var Dx=0,Xr=class extends qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=ul(),this.name="",this.type="Material",this.blending=Ka,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=$o,this.blendEquation=Sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mn(0,0,0),this.blendAlpha=0,this.depthFunc=$a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ka&&(n.blending=this.blending),this.side!==ar&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==eh&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==Sa&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$a&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Za&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Za&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Za&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},eo=class extends Xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zs,this.combine=zp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ci=new ie,Nu=new je,sn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ap,this.updateRanges=[],this.gpuType=Ks,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nu.fromBufferAttribute(this,t),Nu.applyMatrix3(e),this.setXY(t,Nu.x,Nu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.applyMatrix3(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.applyMatrix4(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.applyNormalMatrix(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.transformDirection(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$l(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ws(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$l(t,this.array)),t}setX(e,t){return this.normalized&&(t=ws(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$l(t,this.array)),t}setY(e,t){return this.normalized&&(t=ws(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$l(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ws(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$l(t,this.array)),t}setW(e,t){return this.normalized&&(t=ws(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ws(t,this.array),n=ws(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ws(t,this.array),n=ws(n,this.array),s=ws(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ws(t,this.array),n=ws(n,this.array),s=ws(s,this.array),r=ws(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ap&&(e.usage=this.usage),e}};var cc=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var uc=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var li=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ux=0,qs=new hi,gp=new Es,Wo=new ie,Fs=new wa,ec=new wa,Yi=new ie,ni=class i extends qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=ul(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jp(e)?uc:cc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qs.makeRotationFromQuaternion(e),this.applyMatrix4(qs),this}rotateX(e){return qs.makeRotationX(e),this.applyMatrix4(qs),this}rotateY(e){return qs.makeRotationY(e),this.applyMatrix4(qs),this}rotateZ(e){return qs.makeRotationZ(e),this.applyMatrix4(qs),this}translate(e,t,n){return qs.makeTranslation(e,t,n),this.applyMatrix4(qs),this}scale(e,t,n){return qs.makeScale(e,t,n),this.applyMatrix4(qs),this}lookAt(e){return gp.lookAt(e),gp.updateMatrix(),this.applyMatrix4(gp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wo).negate(),this.translate(Wo.x,Wo.y,Wo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new li(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fs.setFromBufferAttribute(r),this.morphTargetsRelative?(Yi.addVectors(this.boundingBox.min,Fs.min),this.boundingBox.expandByPoint(Yi),Yi.addVectors(this.boundingBox.max,Fs.max),this.boundingBox.expandByPoint(Yi)):(this.boundingBox.expandByPoint(Fs.min),this.boundingBox.expandByPoint(Fs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){let n=this.boundingSphere.center;if(Fs.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ec.setFromBufferAttribute(o),this.morphTargetsRelative?(Yi.addVectors(Fs.min,ec.min),Fs.expandByPoint(Yi),Yi.addVectors(Fs.max,ec.max),Fs.expandByPoint(Yi)):(Fs.expandByPoint(ec.min),Fs.expandByPoint(ec.max))}Fs.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let d=0,h=o.count;d<h;d++)Yi.fromBufferAttribute(o,d),c&&(Wo.fromBufferAttribute(e,d),Yi.add(Wo)),s=Math.max(s,n.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let ce=0;ce<n.count;ce++)o[ce]=new ie,c[ce]=new ie;let d=new ie,h=new ie,v=new ie,_=new je,M=new je,E=new je,C=new ie,y=new ie;function f(ce,N,L){d.fromBufferAttribute(n,ce),h.fromBufferAttribute(n,N),v.fromBufferAttribute(n,L),_.fromBufferAttribute(r,ce),M.fromBufferAttribute(r,N),E.fromBufferAttribute(r,L),h.sub(d),v.sub(d),M.sub(_),E.sub(_);let K=1/(M.x*E.y-E.x*M.y);isFinite(K)&&(C.copy(h).multiplyScalar(E.y).addScaledVector(v,-M.y).multiplyScalar(K),y.copy(v).multiplyScalar(M.x).addScaledVector(h,-E.x).multiplyScalar(K),o[ce].add(C),o[N].add(C),o[L].add(C),c[ce].add(y),c[N].add(y),c[L].add(y))}let V=this.groups;V.length===0&&(V=[{start:0,count:e.count}]);for(let ce=0,N=V.length;ce<N;++ce){let L=V[ce],K=L.start,Ue=L.count;for(let ve=K,Re=K+Ue;ve<Re;ve+=3)f(e.getX(ve+0),e.getX(ve+1),e.getX(ve+2))}let O=new ie,D=new ie,se=new ie,$=new ie;function ee(ce){se.fromBufferAttribute(s,ce),$.copy(se);let N=o[ce];O.copy(N),O.sub(se.multiplyScalar(se.dot(N))).normalize(),D.crossVectors($,N);let K=D.dot(c[ce])<0?-1:1;a.setXYZW(ce,O.x,O.y,O.z,K)}for(let ce=0,N=V.length;ce<N;++ce){let L=V[ce],K=L.start,Ue=L.count;for(let ve=K,Re=K+Ue;ve<Re;ve+=3)ee(e.getX(ve+0)),ee(e.getX(ve+1)),ee(e.getX(ve+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,M=n.count;_<M;_++)n.setXYZ(_,0,0,0);let s=new ie,r=new ie,a=new ie,o=new ie,c=new ie,d=new ie,h=new ie,v=new ie;if(e)for(let _=0,M=e.count;_<M;_+=3){let E=e.getX(_+0),C=e.getX(_+1),y=e.getX(_+2);s.fromBufferAttribute(t,E),r.fromBufferAttribute(t,C),a.fromBufferAttribute(t,y),h.subVectors(a,r),v.subVectors(s,r),h.cross(v),o.fromBufferAttribute(n,E),c.fromBufferAttribute(n,C),d.fromBufferAttribute(n,y),o.add(h),c.add(h),d.add(h),n.setXYZ(E,o.x,o.y,o.z),n.setXYZ(C,c.x,c.y,c.z),n.setXYZ(y,d.x,d.y,d.z)}else for(let _=0,M=t.count;_<M;_+=3)s.fromBufferAttribute(t,_+0),r.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),h.subVectors(a,r),v.subVectors(s,r),h.cross(v),n.setXYZ(_+0,h.x,h.y,h.z),n.setXYZ(_+1,h.x,h.y,h.z),n.setXYZ(_+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yi.fromBufferAttribute(e,t),Yi.normalize(),e.setXYZ(t,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function e(o,c){let d=o.array,h=o.itemSize,v=o.normalized,_=new d.constructor(c.length*h),M=0,E=0;for(let C=0,y=c.length;C<y;C++){o.isInterleavedBufferAttribute?M=c[C]*o.data.stride+o.offset:M=c[C]*h;for(let f=0;f<h;f++)_[E++]=d[M++]}return new sn(_,h,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],d=e(c,n);t.setAttribute(o,d)}let r=this.morphAttributes;for(let o in r){let c=[],d=r[o];for(let h=0,v=d.length;h<v;h++){let _=d[h],M=e(_,n);c.push(M)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let d=a[o];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let d=n[c];e.data.attributes[c]=d.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],h=[];for(let v=0,_=d.length;v<_;v++){let M=d[v];h.push(M.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let d in s){let h=s[d];this.setAttribute(d,h.clone(t))}let r=e.morphAttributes;for(let d in r){let h=[],v=r[d];for(let _=0,M=v.length;_<M;_++)h.push(v[_].clone(t));this.morphAttributes[d]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let d=0,h=a.length;d<h;d++){let v=a[d];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rg=new hi,qa=new ja,Bu=new Ea,ag=new ie,Ou=new ie,zu=new ie,ku=new ie,vp=new ie,Hu=new ie,og=new ie,Vu=new ie,Gn=class extends Es{constructor(e=new ni,t=new eo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Hu.set(0,0,0);for(let c=0,d=r.length;c<d;c++){let h=o[c],v=r[c];h!==0&&(vp.fromBufferAttribute(v,e),a?Hu.addScaledVector(vp,h):Hu.addScaledVector(vp.sub(t),h))}t.add(Hu)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bu.copy(n.boundingSphere),Bu.applyMatrix4(r),qa.copy(e.ray).recast(e.near),!(Bu.containsPoint(qa.origin)===!1&&(qa.intersectSphere(Bu,ag)===null||qa.origin.distanceToSquared(ag)>(e.far-e.near)**2))&&(rg.copy(r).invert(),qa.copy(e.ray).applyMatrix4(rg),!(n.boundingBox!==null&&qa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qa)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,d=r.attributes.uv,h=r.attributes.uv1,v=r.attributes.normal,_=r.groups,M=r.drawRange;if(o!==null)if(Array.isArray(a))for(let E=0,C=_.length;E<C;E++){let y=_[E],f=a[y.materialIndex],V=Math.max(y.start,M.start),O=Math.min(o.count,Math.min(y.start+y.count,M.start+M.count));for(let D=V,se=O;D<se;D+=3){let $=o.getX(D),ee=o.getX(D+1),ce=o.getX(D+2);s=Gu(this,f,e,n,d,h,v,$,ee,ce),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let E=Math.max(0,M.start),C=Math.min(o.count,M.start+M.count);for(let y=E,f=C;y<f;y+=3){let V=o.getX(y),O=o.getX(y+1),D=o.getX(y+2);s=Gu(this,a,e,n,d,h,v,V,O,D),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let E=0,C=_.length;E<C;E++){let y=_[E],f=a[y.materialIndex],V=Math.max(y.start,M.start),O=Math.min(c.count,Math.min(y.start+y.count,M.start+M.count));for(let D=V,se=O;D<se;D+=3){let $=D,ee=D+1,ce=D+2;s=Gu(this,f,e,n,d,h,v,$,ee,ce),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let E=Math.max(0,M.start),C=Math.min(c.count,M.start+M.count);for(let y=E,f=C;y<f;y+=3){let V=y,O=y+1,D=y+2;s=Gu(this,a,e,n,d,h,v,V,O,D),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Fx(i,e,t,n,s,r,a,o){let c;if(e.side===Bi?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ar,o),c===null)return null;Vu.copy(o),Vu.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(Vu);return d<t.near||d>t.far?null:{distance:d,point:Vu.clone(),object:i}}function Gu(i,e,t,n,s,r,a,o,c,d){i.getVertexPosition(o,Ou),i.getVertexPosition(c,zu),i.getVertexPosition(d,ku);let h=Fx(i,e,t,n,Ou,zu,ku,og);if(h){let v=new ie;Ma.getBarycoord(og,Ou,zu,ku,v),s&&(h.uv=Ma.getInterpolatedAttribute(s,o,c,d,v,new je)),r&&(h.uv1=Ma.getInterpolatedAttribute(r,o,c,d,v,new je)),a&&(h.normal=Ma.getInterpolatedAttribute(a,o,c,d,v,new ie),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let _={a:o,b:c,c:d,normal:new ie,materialIndex:0};Ma.getNormal(Ou,zu,ku,_.normal),h.face=_,h.barycoord=v}return h}var jo=class i extends ni{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],d=[],h=[],v=[],_=0,M=0;E("z","y","x",-1,-1,n,t,e,a,r,0),E("z","y","x",1,-1,n,t,-e,a,r,1),E("x","z","y",1,1,e,n,t,s,a,2),E("x","z","y",1,-1,e,n,-t,s,a,3),E("x","y","z",1,-1,e,t,n,s,r,4),E("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new li(d,3)),this.setAttribute("normal",new li(h,3)),this.setAttribute("uv",new li(v,2));function E(C,y,f,V,O,D,se,$,ee,ce,N){let L=D/ee,K=se/ce,Ue=D/2,ve=se/2,Re=$/2,Z=ee+1,we=ce+1,Ze=0,_e=0,st=new ie;for(let Be=0;Be<we;Be++){let Tt=Be*K-ve;for(let Ot=0;Ot<Z;Ot++){let Mn=Ot*L-Ue;st[C]=Mn*V,st[y]=Tt*O,st[f]=Re,d.push(st.x,st.y,st.z),st[C]=0,st[y]=0,st[f]=$>0?1:-1,h.push(st.x,st.y,st.z),v.push(Ot/ee),v.push(1-Be/ce),Ze+=1}}for(let Be=0;Be<ce;Be++)for(let Tt=0;Tt<ee;Tt++){let Ot=_+Tt+Z*Be,Mn=_+Tt+Z*(Be+1),De=_+(Tt+1)+Z*(Be+1),qe=_+(Tt+1)+Z*Be;c.push(Ot,Mn,qe),c.push(Mn,De,qe),_e+=6}o.addGroup(M,_e,N),M+=_e,_+=Ze}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function co(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function fs(i){let e={};for(let t=0;t<i.length;t++){let n=co(i[t]);for(let s in n)e[s]=n[s]}return e}function Nx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function em(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:On.workingColorSpace}var $r={clone:co,merge:fs},Bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bx,this.fragmentShader=Ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=Nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},hc=class extends Es{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hi,this.projectionMatrix=new hi,this.projectionMatrixInverse=new hi,this.coordinateSystem=xr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ya=new ie,lg=new je,cg=new je,us=class extends hc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sh*2*Math.atan(Math.tan(Jd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ya.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ya.x,ya.y).multiplyScalar(-e/ya.z),ya.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ya.x,ya.y).multiplyScalar(-e/ya.z)}getViewSize(e,t){return this.getViewBounds(e,lg,cg),t.subVectors(cg,lg)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,d=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/d,s*=a.width/c,n*=a.height/d}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qo=-90,Xo=1,el=class extends Es{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new us(qo,Xo,e,t);s.layers=this.layers,this.add(s);let r=new us(qo,Xo,e,t);r.layers=this.layers,this.add(r);let a=new us(qo,Xo,e,t);a.layers=this.layers,this.add(a);let o=new us(qo,Xo,e,t);o.layers=this.layers,this.add(o);let c=new us(qo,Xo,e,t);c.layers=this.layers,this.add(c);let d=new us(qo,Xo,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let d of t)this.remove(d);if(e===xr)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ac)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,d,h]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;let C=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,d),n.texture.generateMipmaps=C,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(v,_,M),e.xr.enabled=E,n.texture.needsPMREMUpdate=!0}},fc=class extends $i{constructor(e,t,n,s,r,a,o,c,d,h){e=e!==void 0?e:[],t=t!==void 0?t:ro,super(e,t,n,s,r,a,o,c,d,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ki}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jo(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:co(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bi,blending:or});r.uniforms.tEquirect.value=t;let a=new Gn(s,r),o=t.minFilter;return t.minFilter===Ca&&(t.minFilter=Ki),new el(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var nl=class extends Es{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zs,this.environmentIntensity=1,this.environmentRotation=new Zs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var il=class extends $i{constructor(e=null,t=1,n=1,s,r,a,o,c,d=hs,h=hs,v,_){super(null,a,o,c,d,h,s,r,v,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xp=new ie,zx=new ie,kx=new yn,Xs=class{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xp.subVectors(n,t).cross(zx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xp),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kx.getNormalMatrix(e),s=this.coplanarPoint(xp).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xa=new Ea,Wu=new ie,dc=class{constructor(e=new Xs,t=new Xs,n=new Xs,s=new Xs,r=new Xs,a=new Xs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xr){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],d=s[4],h=s[5],v=s[6],_=s[7],M=s[8],E=s[9],C=s[10],y=s[11],f=s[12],V=s[13],O=s[14],D=s[15];if(n[0].setComponents(c-r,_-d,y-M,D-f).normalize(),n[1].setComponents(c+r,_+d,y+M,D+f).normalize(),n[2].setComponents(c+a,_+h,y+E,D+V).normalize(),n[3].setComponents(c-a,_-h,y-E,D-V).normalize(),n[4].setComponents(c-o,_-v,y-C,D-O).normalize(),t===xr)n[5].setComponents(c+o,_+v,y+C,D+O).normalize();else if(t===ac)n[5].setComponents(o,v,C,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xa)}intersectsSprite(e){return Xa.center.set(0,0,0),Xa.radius=.7071067811865476,Xa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xa)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wu.x=s.normal.x>0?e.max.x:e.min.x,Wu.y=s.normal.y>0?e.max.y:e.min.y,Wu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lh=class extends Xr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ch=new ie,uh=new ie,ug=new hi,tc=new ja,qu=new Ea,_p=new ie,hg=new ie,hh=class extends Es{constructor(e=new ni,t=new lh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ch.fromBufferAttribute(t,s-1),uh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ch.distanceTo(uh);e.setAttribute("lineDistance",new li(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qu.copy(n.boundingSphere),qu.applyMatrix4(s),qu.radius+=r,e.ray.intersectsSphere(qu)===!1)return;ug.copy(s).invert(),tc.copy(e.ray).applyMatrix4(ug);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=this.isLineSegments?2:1,h=n.index,_=n.attributes.position;if(h!==null){let M=Math.max(0,a.start),E=Math.min(h.count,a.start+a.count);for(let C=M,y=E-1;C<y;C+=d){let f=h.getX(C),V=h.getX(C+1),O=Xu(this,e,tc,c,f,V);O&&t.push(O)}if(this.isLineLoop){let C=h.getX(E-1),y=h.getX(M),f=Xu(this,e,tc,c,C,y);f&&t.push(f)}}else{let M=Math.max(0,a.start),E=Math.min(_.count,a.start+a.count);for(let C=M,y=E-1;C<y;C+=d){let f=Xu(this,e,tc,c,C,C+1);f&&t.push(f)}if(this.isLineLoop){let C=Xu(this,e,tc,c,E-1,M);C&&t.push(C)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xu(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ch.fromBufferAttribute(a,s),uh.fromBufferAttribute(a,r),t.distanceSqToSegment(ch,uh,_p,hg)>n)return;_p.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_p);if(!(c<e.near||c>e.far))return{distance:c,point:hg.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var fg=new ie,dg=new ie,Zr=class extends hh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)fg.fromBufferAttribute(t,s),dg.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+fg.distanceTo(dg);e.setAttribute("lineDistance",new li(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fh=class extends Xr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pg=new hi,Rp=new ja,Zu=new Ea,Yu=new ie,Ta=class extends Es{constructor(e=new ni,t=new fh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zu.copy(n.boundingSphere),Zu.applyMatrix4(s),Zu.radius+=r,e.ray.intersectsSphere(Zu)===!1)return;pg.copy(s).invert(),Rp.copy(e.ray).applyMatrix4(pg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=n.index,v=n.attributes.position;if(d!==null){let _=Math.max(0,a.start),M=Math.min(d.count,a.start+a.count);for(let E=_,C=M;E<C;E++){let y=d.getX(E);Yu.fromBufferAttribute(v,y),mg(Yu,y,c,s,e,t,this)}}else{let _=Math.max(0,a.start),M=Math.min(v.count,a.start+a.count);for(let E=_,C=M;E<C;E++)Yu.fromBufferAttribute(v,E),mg(Yu,E,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mg(i,e,t,n,s,r,a){let o=Rp.distanceSqToPoint(i);if(o<t){let c=new ie;Rp.closestPointToPoint(i,c),c.applyMatrix4(n);let d=s.ray.origin.distanceTo(c);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var _r=class extends Es{constructor(){super(),this.isGroup=!0,this.type="Group"}},to=class extends $i{constructor(e,t,n,s,r,a,o,c,d){super(e,t,n,s,r,a,o,c,d),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Ki,this.magFilter=r!==void 0?r:Ki,this.generateMipmaps=!1;let h=this;function v(){h.needsUpdate=!0,e.requestVideoFrameCallback(v)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(v)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var pc=class extends $i{constructor(e,t,n,s,r,a,o,c,d,h=Ya){if(h!==Ya&&h!==Ja)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ya&&(n=Pa),n===void 0&&h===Ja&&(n=oo),super(null,s,r,a,o,c,h,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:hs,this.minFilter=c!==void 0?c:hs,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ns=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,d;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),d=n[s]-a,d<0)o=s+1;else if(d>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],_=n[s+1]-h,M=(a-h)/_;return(s+M)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new je:new ie);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new ie,s=[],r=[],a=[],o=new ie,c=new hi;for(let M=0;M<=e;M++){let E=M/e;s[M]=this.getTangentAt(E,new ie)}r[0]=new ie,a[0]=new ie;let d=Number.MAX_VALUE,h=Math.abs(s[0].x),v=Math.abs(s[0].y),_=Math.abs(s[0].z);h<=d&&(d=h,n.set(1,0,0)),v<=d&&(d=v,n.set(0,1,0)),_<=d&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let M=1;M<=e;M++){if(r[M]=r[M-1].clone(),a[M]=a[M-1].clone(),o.crossVectors(s[M-1],s[M]),o.length()>Number.EPSILON){o.normalize();let E=Math.acos(Dn(s[M-1].dot(s[M]),-1,1));r[M].applyMatrix4(c.makeRotationAxis(o,E))}a[M].crossVectors(s[M],r[M])}if(t===!0){let M=Math.acos(Dn(r[0].dot(r[e]),-1,1));M/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(M=-M);for(let E=1;E<=e;E++)r[E].applyMatrix4(c.makeRotationAxis(s[E],M*E)),a[E].crossVectors(s[E],r[E])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sl=class extends Ns{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new je){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),d=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),v=Math.sin(this.aRotation),_=c-this.aX,M=d-this.aY;c=_*h-M*v+this.aX,d=_*v+M*h+this.aY}return n.set(c,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dh=class extends sl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tm(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,d){s(a,o,d*(o-r),d*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,d,h,v){let _=(a-r)/d-(o-r)/(d+h)+(o-a)/h,M=(o-a)/h-(c-a)/(h+v)+(c-o)/v;_*=h,M*=h,s(a,o,_,M)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ku=new ie,yp=new tm,Mp=new tm,bp=new tm,ph=class extends Ns{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new ie){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let d,h;this.closed||o>0?d=s[(o-1)%r]:(Ku.subVectors(s[0],s[1]).add(s[0]),d=Ku);let v=s[o%r],_=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ku.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ku),this.curveType==="centripetal"||this.curveType==="chordal"){let M=this.curveType==="chordal"?.5:.25,E=Math.pow(d.distanceToSquared(v),M),C=Math.pow(v.distanceToSquared(_),M),y=Math.pow(_.distanceToSquared(h),M);C<1e-4&&(C=1),E<1e-4&&(E=C),y<1e-4&&(y=C),yp.initNonuniformCatmullRom(d.x,v.x,_.x,h.x,E,C,y),Mp.initNonuniformCatmullRom(d.y,v.y,_.y,h.y,E,C,y),bp.initNonuniformCatmullRom(d.z,v.z,_.z,h.z,E,C,y)}else this.curveType==="catmullrom"&&(yp.initCatmullRom(d.x,v.x,_.x,h.x,this.tension),Mp.initCatmullRom(d.y,v.y,_.y,h.y,this.tension),bp.initCatmullRom(d.z,v.z,_.z,h.z,this.tension));return n.set(yp.calc(c),Mp.calc(c),bp.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gg(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Hx(i,e){let t=1-i;return t*t*e}function Vx(i,e){return 2*(1-i)*i*e}function Gx(i,e){return i*i*e}function nc(i,e,t,n){return Hx(i,e)+Vx(i,t)+Gx(i,n)}function Wx(i,e){let t=1-i;return t*t*t*e}function qx(i,e){let t=1-i;return 3*t*t*i*e}function Xx(i,e){return 3*(1-i)*i*i*e}function Zx(i,e){return i*i*i*e}function ic(i,e,t,n,s){return Wx(i,e)+qx(i,t)+Xx(i,n)+Zx(i,s)}var mc=class extends Ns{constructor(e=new je,t=new je,n=new je,s=new je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new je){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ic(e,s.x,r.x,a.x,o.x),ic(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mh=class extends Ns{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ic(e,s.x,r.x,a.x,o.x),ic(e,s.y,r.y,a.y,o.y),ic(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gc=class extends Ns{constructor(e=new je,t=new je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new je){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new je){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gh=class extends Ns{constructor(e=new ie,t=new ie){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends Ns{constructor(e=new je,t=new je,n=new je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new je){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(nc(e,s.x,r.x,a.x),nc(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vh=class extends Ns{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(nc(e,s.x,r.x,a.x),nc(e,s.y,r.y,a.y),nc(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xc=class extends Ns{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new je){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],d=s[a],h=s[a>s.length-2?s.length-1:a+1],v=s[a>s.length-3?s.length-1:a+2];return n.set(gg(o,c.x,d.x,h.x,v.x),gg(o,c.y,d.y,h.y,v.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new je().fromArray(s))}return this}},Cp=Object.freeze({__proto__:null,ArcCurve:dh,CatmullRomCurve3:ph,CubicBezierCurve:mc,CubicBezierCurve3:mh,EllipseCurve:sl,LineCurve:gc,LineCurve3:gh,QuadraticBezierCurve:vc,QuadraticBezierCurve3:vh,SplineCurve:xc}),xh=class extends Ns{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),d=c===0?0:1-a/c;return o.getPointAt(d,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let d=0;d<c.length;d++){let h=c[d];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Cp[s.type]().fromJSON(s))}return this}},_c=class extends xh{constructor(e){super(),this.type="Path",this.currentPoint=new je,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gc(this.currentPoint.clone(),new je(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new vc(this.currentPoint.clone(),new je(e,t),new je(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new mc(this.currentPoint.clone(),new je(e,t),new je(n,s),new je(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let d=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+d,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let d=new sl(e,t,n,s,r,a,o,c);if(this.curves.length>0){let v=d.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(d);let h=d.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var rl=class extends _c{constructor(e){super(e),this.uuid=ul(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _c().fromJSON(s))}return this}},Yx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lv(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,d,h,v,_,M;if(n&&(r=jx(i,e,r,t)),i.length>80*t){o=d=i[0],c=h=i[1];for(let E=t;E<s;E+=t)v=i[E],_=i[E+1],v<o&&(o=v),_<c&&(c=_),v>d&&(d=v),_>h&&(h=_);M=Math.max(d-o,h-c),M=M!==0?32767/M:0}return yc(r,a,t,o,c,M,0),a}};function lv(i,e,t,n,s){let r,a;if(s===u_(i,e,t,n)>0)for(r=e;r<t;r+=n)a=vg(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=vg(r,i[r],i[r+1],a);return a&&Af(a,a.next)&&(bc(a),a=a.next),a}function no(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Af(t,t.next)||pi(t.prev,t,t.next)===0)){if(bc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yc(i,e,t,n,s,r,a){if(!i)return;!a&&r&&s_(i,n,s,r);let o=i,c,d;for(;i.prev!==i.next;){if(c=i.prev,d=i.next,r?$x(i,n,s,r):Kx(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(d.i/t|0),bc(i),i=d.next,o=d.next;continue}if(i=d,i===o){a?a===1?(i=Jx(no(i),e,t),yc(i,e,t,n,s,r,2)):a===2&&Qx(i,e,t,n,s,r):yc(no(i),e,t,n,s,r,1);break}}}function Kx(i){let e=i.prev,t=i,n=i.next;if(pi(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,d=n.y,h=s<r?s<a?s:a:r<a?r:a,v=o<c?o<d?o:d:c<d?c:d,_=s>r?s>a?s:a:r>a?r:a,M=o>c?o>d?o:d:c>d?c:d,E=n.next;for(;E!==e;){if(E.x>=h&&E.x<=_&&E.y>=v&&E.y<=M&&Zo(s,o,r,c,a,d,E.x,E.y)&&pi(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function $x(i,e,t,n){let s=i.prev,r=i,a=i.next;if(pi(s,r,a)>=0)return!1;let o=s.x,c=r.x,d=a.x,h=s.y,v=r.y,_=a.y,M=o<c?o<d?o:d:c<d?c:d,E=h<v?h<_?h:_:v<_?v:_,C=o>c?o>d?o:d:c>d?c:d,y=h>v?h>_?h:_:v>_?v:_,f=Pp(M,E,e,t,n),V=Pp(C,y,e,t,n),O=i.prevZ,D=i.nextZ;for(;O&&O.z>=f&&D&&D.z<=V;){if(O.x>=M&&O.x<=C&&O.y>=E&&O.y<=y&&O!==s&&O!==a&&Zo(o,h,c,v,d,_,O.x,O.y)&&pi(O.prev,O,O.next)>=0||(O=O.prevZ,D.x>=M&&D.x<=C&&D.y>=E&&D.y<=y&&D!==s&&D!==a&&Zo(o,h,c,v,d,_,D.x,D.y)&&pi(D.prev,D,D.next)>=0))return!1;D=D.nextZ}for(;O&&O.z>=f;){if(O.x>=M&&O.x<=C&&O.y>=E&&O.y<=y&&O!==s&&O!==a&&Zo(o,h,c,v,d,_,O.x,O.y)&&pi(O.prev,O,O.next)>=0)return!1;O=O.prevZ}for(;D&&D.z<=V;){if(D.x>=M&&D.x<=C&&D.y>=E&&D.y<=y&&D!==s&&D!==a&&Zo(o,h,c,v,d,_,D.x,D.y)&&pi(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function Jx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Af(s,r)&&cv(s,n,n.next,r)&&Mc(s,r)&&Mc(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),bc(n),bc(n.next),n=i=r),n=n.next}while(n!==i);return no(n)}function Qx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&o_(a,o)){let c=uv(a,o);a=no(a,a.next),c=no(c,c.next),yc(a,e,t,n,s,r,0),yc(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jx(i,e,t,n){let s=[],r,a,o,c,d;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,d=lv(i,o,c,n,!1),d===d.next&&(d.steiner=!0),s.push(a_(d));for(s.sort(e_),r=0;r<s.length;r++)t=t_(s[r],t);return t}function e_(i,e){return i.x-e.x}function t_(i,e){let t=n_(i,e);if(!t)return e;let n=uv(t,i);return no(n,n.next),no(t,t.next)}function n_(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=r&&_>n&&(n=_,s=t.x<t.next.x?t:t.next,_===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,d=s.y,h=1/0,v;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Zo(a<d?r:n,a,c,d,a<d?n:r,a,t.x,t.y)&&(v=Math.abs(a-t.y)/(r-t.x),Mc(t,i)&&(v<h||v===h&&(t.x>s.x||t.x===s.x&&i_(s,t)))&&(s=t,h=v)),t=t.next;while(t!==o);return s}function i_(i,e){return pi(i.prev,i,e.prev)<0&&pi(e.next,i,i.next)<0}function s_(i,e,t,n){let s=i;do s.z===0&&(s.z=Pp(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r_(s)}function r_(i){let e,t,n,s,r,a,o,c,d=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<d&&(o++,n=n.nextZ,!!n);e++);for(c=d;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,d*=2}while(a>1);return i}function Pp(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function a_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zo(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function o_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!l_(i,e)&&(Mc(i,e)&&Mc(e,i)&&c_(i,e)&&(pi(i.prev,i,e.prev)||pi(i,e.prev,e))||Af(i,e)&&pi(i.prev,i,i.next)>0&&pi(e.prev,e,e.next)>0)}function pi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Af(i,e){return i.x===e.x&&i.y===e.y}function cv(i,e,t,n){let s=Ju(pi(i,e,t)),r=Ju(pi(i,e,n)),a=Ju(pi(t,n,i)),o=Ju(pi(t,n,e));return!!(s!==r&&a!==o||s===0&&$u(i,t,e)||r===0&&$u(i,n,e)||a===0&&$u(t,i,n)||o===0&&$u(t,e,n))}function $u(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ju(i){return i>0?1:i<0?-1:0}function l_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Mc(i,e){return pi(i.prev,i,i.next)<0?pi(i,e,i.next)>=0&&pi(i,i.prev,e)>=0:pi(i,e,i.prev)<0||pi(i,i.next,e)<0}function c_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function uv(i,e){let t=new Ip(i.i,i.x,i.y),n=new Ip(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function vg(i,e,t,n){let s=new Ip(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function bc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ip(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function u_(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ko=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];xg(e),_g(n,e);let a=e.length;t.forEach(xg);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,_g(n,t[c]);let o=Yx.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function xg(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function _g(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Sc=class i extends ni{constructor(e=new rl([new je(.5,.5),new je(-.5,.5),new je(-.5,-.5),new je(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let d=e[o];a(d)}this.setAttribute("position",new li(s,3)),this.setAttribute("uv",new li(r,2)),this.computeVertexNormals();function a(o){let c=[],d=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1,_=t.bevelEnabled!==void 0?t.bevelEnabled:!0,M=t.bevelThickness!==void 0?t.bevelThickness:.2,E=t.bevelSize!==void 0?t.bevelSize:M-.1,C=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,V=t.UVGenerator!==void 0?t.UVGenerator:h_,O,D=!1,se,$,ee,ce;f&&(O=f.getSpacedPoints(h),D=!0,_=!1,se=f.computeFrenetFrames(h,!1),$=new ie,ee=new ie,ce=new ie),_||(y=0,M=0,E=0,C=0);let N=o.extractPoints(d),L=N.shape,K=N.holes;if(!Ko.isClockWise(L)){L=L.reverse();for(let Ve=0,tt=K.length;Ve<tt;Ve++){let z=K[Ve];Ko.isClockWise(z)&&(K[Ve]=z.reverse())}}let ve=Ko.triangulateShape(L,K),Re=L;for(let Ve=0,tt=K.length;Ve<tt;Ve++){let z=K[Ve];L=L.concat(z)}function Z(Ve,tt,z){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ve.clone().addScaledVector(tt,z)}let we=L.length,Ze=ve.length;function _e(Ve,tt,z){let Gt,Je,At,ot=Ve.x-tt.x,an=Ve.y-tt.y,St=z.x-Ve.x,F=z.y-Ve.y,A=ot*ot+an*an,le=ot*F-an*St;if(Math.abs(le)>Number.EPSILON){let ye=Math.sqrt(A),We=Math.sqrt(St*St+F*F),be=tt.x-an/ye,Nt=tt.y+ot/ye,at=z.x-F/We,wt=z.y+St/We,An=((at-be)*F-(wt-Nt)*St)/(ot*F-an*St);Gt=be+ot*An-Ve.x,Je=Nt+an*An-Ve.y;let Ke=Gt*Gt+Je*Je;if(Ke<=2)return new je(Gt,Je);At=Math.sqrt(Ke/2)}else{let ye=!1;ot>Number.EPSILON?St>Number.EPSILON&&(ye=!0):ot<-Number.EPSILON?St<-Number.EPSILON&&(ye=!0):Math.sign(an)===Math.sign(F)&&(ye=!0),ye?(Gt=-an,Je=ot,At=Math.sqrt(A)):(Gt=ot,Je=an,At=Math.sqrt(A/2))}return new je(Gt/At,Je/At)}let st=[];for(let Ve=0,tt=Re.length,z=tt-1,Gt=Ve+1;Ve<tt;Ve++,z++,Gt++)z===tt&&(z=0),Gt===tt&&(Gt=0),st[Ve]=_e(Re[Ve],Re[z],Re[Gt]);let Be=[],Tt,Ot=st.concat();for(let Ve=0,tt=K.length;Ve<tt;Ve++){let z=K[Ve];Tt=[];for(let Gt=0,Je=z.length,At=Je-1,ot=Gt+1;Gt<Je;Gt++,At++,ot++)At===Je&&(At=0),ot===Je&&(ot=0),Tt[Gt]=_e(z[Gt],z[At],z[ot]);Be.push(Tt),Ot=Ot.concat(Tt)}for(let Ve=0;Ve<y;Ve++){let tt=Ve/y,z=M*Math.cos(tt*Math.PI/2),Gt=E*Math.sin(tt*Math.PI/2)+C;for(let Je=0,At=Re.length;Je<At;Je++){let ot=Z(Re[Je],st[Je],Gt);rt(ot.x,ot.y,-z)}for(let Je=0,At=K.length;Je<At;Je++){let ot=K[Je];Tt=Be[Je];for(let an=0,St=ot.length;an<St;an++){let F=Z(ot[an],Tt[an],Gt);rt(F.x,F.y,-z)}}}let Mn=E+C;for(let Ve=0;Ve<we;Ve++){let tt=_?Z(L[Ve],Ot[Ve],Mn):L[Ve];D?(ee.copy(se.normals[0]).multiplyScalar(tt.x),$.copy(se.binormals[0]).multiplyScalar(tt.y),ce.copy(O[0]).add(ee).add($),rt(ce.x,ce.y,ce.z)):rt(tt.x,tt.y,0)}for(let Ve=1;Ve<=h;Ve++)for(let tt=0;tt<we;tt++){let z=_?Z(L[tt],Ot[tt],Mn):L[tt];D?(ee.copy(se.normals[Ve]).multiplyScalar(z.x),$.copy(se.binormals[Ve]).multiplyScalar(z.y),ce.copy(O[Ve]).add(ee).add($),rt(ce.x,ce.y,ce.z)):rt(z.x,z.y,v/h*Ve)}for(let Ve=y-1;Ve>=0;Ve--){let tt=Ve/y,z=M*Math.cos(tt*Math.PI/2),Gt=E*Math.sin(tt*Math.PI/2)+C;for(let Je=0,At=Re.length;Je<At;Je++){let ot=Z(Re[Je],st[Je],Gt);rt(ot.x,ot.y,v+z)}for(let Je=0,At=K.length;Je<At;Je++){let ot=K[Je];Tt=Be[Je];for(let an=0,St=ot.length;an<St;an++){let F=Z(ot[an],Tt[an],Gt);D?rt(F.x,F.y+O[h-1].y,O[h-1].x+z):rt(F.x,F.y,v+z)}}}De(),qe();function De(){let Ve=s.length/3;if(_){let tt=0,z=we*tt;for(let Gt=0;Gt<Ze;Gt++){let Je=ve[Gt];Kt(Je[2]+z,Je[1]+z,Je[0]+z)}tt=h+y*2,z=we*tt;for(let Gt=0;Gt<Ze;Gt++){let Je=ve[Gt];Kt(Je[0]+z,Je[1]+z,Je[2]+z)}}else{for(let tt=0;tt<Ze;tt++){let z=ve[tt];Kt(z[2],z[1],z[0])}for(let tt=0;tt<Ze;tt++){let z=ve[tt];Kt(z[0]+we*h,z[1]+we*h,z[2]+we*h)}}n.addGroup(Ve,s.length/3-Ve,0)}function qe(){let Ve=s.length/3,tt=0;Dt(Re,tt),tt+=Re.length;for(let z=0,Gt=K.length;z<Gt;z++){let Je=K[z];Dt(Je,tt),tt+=Je.length}n.addGroup(Ve,s.length/3-Ve,1)}function Dt(Ve,tt){let z=Ve.length;for(;--z>=0;){let Gt=z,Je=z-1;Je<0&&(Je=Ve.length-1);for(let At=0,ot=h+y*2;At<ot;At++){let an=we*At,St=we*(At+1),F=tt+Gt+an,A=tt+Je+an,le=tt+Je+St,ye=tt+Gt+St;Zt(F,A,le,ye)}}}function rt(Ve,tt,z){c.push(Ve),c.push(tt),c.push(z)}function Kt(Ve,tt,z){Ft(Ve),Ft(tt),Ft(z);let Gt=s.length/3,Je=V.generateTopUV(n,s,Gt-3,Gt-2,Gt-1);bn(Je[0]),bn(Je[1]),bn(Je[2])}function Zt(Ve,tt,z,Gt){Ft(Ve),Ft(tt),Ft(Gt),Ft(tt),Ft(z),Ft(Gt);let Je=s.length/3,At=V.generateSideWallUV(n,s,Je-6,Je-3,Je-2,Je-1);bn(At[0]),bn(At[1]),bn(At[3]),bn(At[1]),bn(At[2]),bn(At[3])}function Ft(Ve){s.push(c[Ve*3+0]),s.push(c[Ve*3+1]),s.push(c[Ve*3+2])}function bn(Ve){r.push(Ve.x),r.push(Ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return f_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cp[s.type]().fromJSON(s)),new i(n,e.options)}},h_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],d=e[s*3],h=e[s*3+1];return[new je(r,a),new je(o,c),new je(d,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],d=e[n*3],h=e[n*3+1],v=e[n*3+2],_=e[s*3],M=e[s*3+1],E=e[s*3+2],C=e[r*3],y=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-d)?[new je(a,1-c),new je(d,1-v),new je(_,1-E),new je(C,1-f)]:[new je(o,1-c),new je(h,1-v),new je(M,1-E),new je(y,1-f)]}};function f_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ts=class i extends ni{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),d=o+1,h=c+1,v=e/o,_=t/c,M=[],E=[],C=[],y=[];for(let f=0;f<h;f++){let V=f*_-a;for(let O=0;O<d;O++){let D=O*v-r;E.push(D,-V,0),C.push(0,0,1),y.push(O/o),y.push(1-f/c)}}for(let f=0;f<c;f++)for(let V=0;V<o;V++){let O=V+d*f,D=V+d*(f+1),se=V+1+d*(f+1),$=V+1+d*f;M.push(O,D,$),M.push(D,se,$)}this.setIndex(M),this.setAttribute("position",new li(E,3)),this.setAttribute("normal",new li(C,3)),this.setAttribute("uv",new li(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var wc=class i extends ni{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),d=0,h=[],v=new ie,_=new ie,M=[],E=[],C=[],y=[];for(let f=0;f<=n;f++){let V=[],O=f/n,D=0;f===0&&a===0?D=.5/t:f===n&&c===Math.PI&&(D=-.5/t);for(let se=0;se<=t;se++){let $=se/t;v.x=-e*Math.cos(s+$*r)*Math.sin(a+O*o),v.y=e*Math.cos(a+O*o),v.z=e*Math.sin(s+$*r)*Math.sin(a+O*o),E.push(v.x,v.y,v.z),_.copy(v).normalize(),C.push(_.x,_.y,_.z),y.push($+D,1-O),V.push(d++)}h.push(V)}for(let f=0;f<n;f++)for(let V=0;V<t;V++){let O=h[f][V+1],D=h[f][V],se=h[f+1][V],$=h[f+1][V+1];(f!==0||a>0)&&M.push(O,D,$),(f!==n-1||c<Math.PI)&&M.push(D,se,$)}this.setIndex(M),this.setAttribute("position",new li(E,3)),this.setAttribute("normal",new li(C,3)),this.setAttribute("uv",new li(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ec=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var _h=class extends Xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yh=class extends Xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qu(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function d_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var io=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mh=class extends io{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sp,endingEnd:Sp}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wp:r=e,o=2*t-n;break;case Ep:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wp:a=e,c=2*n-t;break;case Ep:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let d=(n-t)*.5,h=this.valueSize;this._weightPrev=d/(t-o),this._weightNext=d/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,h=this._offsetPrev,v=this._offsetNext,_=this._weightPrev,M=this._weightNext,E=(n-t)/(s-t),C=E*E,y=C*E,f=-_*y+2*_*C-_*E,V=(1+_)*y+(-1.5-2*_)*C+(-.5+_)*E+1,O=(-1-M)*y+(1.5+M)*C+.5*E,D=M*y-M*C;for(let se=0;se!==o;++se)r[se]=f*a[h+se]+V*a[d+se]+O*a[c+se]+D*a[v+se];return r}},bh=class extends io{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,h=(n-t)/(s-t),v=1-h;for(let _=0;_!==o;++_)r[_]=a[d+_]*v+a[c+_]*h;return r}},Sh=class extends io{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ys=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qu(t,this.TimeBufferType),this.values=Qu(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qu(e.times,Array),values:Qu(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sc:t=this.InterpolantFactoryMethodDiscrete;break;case ih:t=this.InterpolantFactoryMethodLinear;break;case ju:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sc;case this.InterpolantFactoryMethodLinear:return ih;case this.InterpolantFactoryMethodSmooth:return ju}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&d_(s))for(let o=0,c=s.length;o!==c;++o){let d=s[o];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ju,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,d=e[o],h=e[o+1];if(d!==h&&(o!==1||d!==e[0]))if(s)c=!0;else{let v=o*n,_=v-n,M=v+n;for(let E=0;E!==n;++E){let C=t[v+E];if(C!==t[_+E]||C!==t[M+E]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let v=o*n,_=a*n;for(let M=0;M!==n;++M)t[_+M]=t[v+M]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,d=0;d!==n;++d)t[c+d]=t[o+d];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ys.prototype.TimeBufferType=Float32Array;Ys.prototype.ValueBufferType=Float32Array;Ys.prototype.DefaultInterpolation=ih;var Aa=class extends Ys{constructor(e,t,n){super(e,t,n)}};Aa.prototype.ValueTypeName="bool";Aa.prototype.ValueBufferType=Array;Aa.prototype.DefaultInterpolation=sc;Aa.prototype.InterpolantFactoryMethodLinear=void 0;Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends Ys{};wh.prototype.ValueTypeName="color";var Eh=class extends Ys{};Eh.prototype.ValueTypeName="number";var Th=class extends io{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),d=e*o;for(let h=d+o;d!==h;d+=4)Ii.slerpFlat(r,0,a,d-o,a,d,c);return r}},Tc=class extends Ys{InterpolantFactoryMethodLinear(e){return new Th(this.times,this.values,this.getValueSize(),e)}};Tc.prototype.ValueTypeName="quaternion";Tc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Ys{constructor(e,t,n){super(e,t,n)}};Ra.prototype.ValueTypeName="string";Ra.prototype.ValueBufferType=Array;Ra.prototype.DefaultInterpolation=sc;Ra.prototype.InterpolantFactoryMethodLinear=void 0;Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends Ys{};Ah.prototype.ValueTypeName="vector";var Lp={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Rh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,v){return d.push(h,v),this},this.removeHandler=function(h){let v=d.indexOf(h);return v!==-1&&d.splice(v,2),this},this.getHandler=function(h){for(let v=0,_=d.length;v<_;v+=2){let M=d[v],E=d[v+1];if(M.global&&(M.lastIndex=0),M.test(h))return E}return null}}},hv=new Rh,al=class{constructor(e){this.manager=e!==void 0?e:hv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ch=class extends al{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Lp.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Jo("img");function c(){h(),Lp.add(e,this),t&&t(this),r.manager.itemEnd(e)}function d(v){h(),s&&s(v),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",d,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Ac=class extends al{constructor(e){super(e)}load(e,t,n,s){let r=new $i,a=new Ch(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ol=class extends hc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,a=r+d*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ph=class extends us{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},so=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=yg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function yg(){return performance.now()}var nm="\\[\\]\\.:\\/",p_=new RegExp("["+nm+"]","g"),im="[^"+nm+"]",m_="[^"+nm.replace("\\.","")+"]",g_=/((?:WC+[\/:])*)/.source.replace("WC",im),v_=/(WCOD+)?/.source.replace("WCOD",m_),x_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",im),__=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",im),y_=new RegExp("^"+g_+v_+x_+__+"$"),M_=["material","materials","bones","map"],Dp=class{constructor(e,t,n){let s=n||oi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},oi=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p_,"")}static parseTrackName(e){let t=y_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);M_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===d){d=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let a=e[s];if(a===void 0){let d=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oi.Composite=Dp;oi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oi.prototype.GetterByBindingType=[oi.prototype._getValue_direct,oi.prototype._getValue_array,oi.prototype._getValue_arrayElement,oi.prototype._getValue_toArray];oi.prototype.SetterByBindingTypeAndVersioning=[[oi.prototype._setValue_direct,oi.prototype._setValue_direct_setNeedsUpdate,oi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_array,oi.prototype._setValue_array_setNeedsUpdate,oi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_arrayElement,oi.prototype._setValue_arrayElement_setNeedsUpdate,oi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_fromArray,oi.prototype._setValue_fromArray_setNeedsUpdate,oi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pS=new Float32Array(1);var Mg=new hi,Rc=class{constructor(e,t,n=0,s=1/0){this.ray=new ja(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Qo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mg),this}intersectObject(e,t=!0,n=[]){return Up(e,this,n,t),n.sort(bg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Up(e[s],this,n,t);return n.sort(bg),n}};function bg(i,e){return i.distance-e.distance}function Up(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Up(r[a],e,t,!0)}}function sm(i,e,t,n){let s=b_(n);switch(t){case Wp:return i*e;case Xp:return i*e;case Zp:return i*e*2;case Yp:return i*e/s.components*s.byteLength;case Jh:return i*e/s.components*s.byteLength;case Kp:return i*e*2/s.components*s.byteLength;case Qh:return i*e*2/s.components*s.byteLength;case qp:return i*e*3/s.components*s.byteLength;case As:return i*e*4/s.components*s.byteLength;case jh:return i*e*4/s.components*s.byteLength;case Ic:case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dc:case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tf:case sf:return Math.max(i,16)*Math.max(e,8)/4;case ef:case nf:return Math.max(i,8)*Math.max(e,8)/2;case rf:case af:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case of:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ff:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case df:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _f:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fc:case bf:case Sf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $p:case wf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ef:case Tf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b_(i){switch(i){case Mr:case Hp:return{byteLength:1,components:1};case cl:case Vp:case Ji:return{byteLength:2,components:1};case Kh:case $h:return{byteLength:2,components:4};case Pa:case Yh:case Ks:return{byteLength:4,components:1};case Gp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Fv(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function w_(i){let e=new WeakMap;function t(o,c){let d=o.array,h=o.usage,v=d.byteLength,_=i.createBuffer();i.bindBuffer(c,_),i.bufferData(c,d,h),o.onUploadCallback();let M;if(d instanceof Float32Array)M=i.FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?M=i.HALF_FLOAT:M=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)M=i.SHORT;else if(d instanceof Uint32Array)M=i.UNSIGNED_INT;else if(d instanceof Int32Array)M=i.INT;else if(d instanceof Int8Array)M=i.BYTE;else if(d instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:M,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:v}}function n(o,c,d){let h=c.array,v=c.updateRanges;if(i.bindBuffer(d,o),v.length===0)i.bufferSubData(d,0,h);else{v.sort((M,E)=>M.start-E.start);let _=0;for(let M=1;M<v.length;M++){let E=v[_],C=v[M];C.start<=E.start+E.count+1?E.count=Math.max(E.count,C.start+C.count-E.start):(++_,v[_]=C)}v.length=_+1;for(let M=0,E=v.length;M<E;M++){let C=v[M];i.bufferSubData(d,C.start*h.BYTES_PER_ELEMENT,h,C.start,C.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let d=e.get(o);if(d===void 0)e.set(o,t(o,c));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,c),d.version=o.version}}return{get:s,remove:r,update:a}}var E_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T_=`#ifdef USE_ALPHAHASH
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
#endif`,A_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I_=`#ifdef USE_AOMAP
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
#endif`,L_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D_=`#ifdef USE_BATCHING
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
#endif`,U_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O_=`#ifdef USE_IRIDESCENCE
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
#endif`,z_=`#ifdef USE_BUMPMAP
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
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Y_=`#define PI 3.141592653589793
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
} // validated`,K_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$_=`vec3 transformedNormal = objectNormal;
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
#endif`,J_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ey=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ty="gl_FragColor = linearToOutputTexel( gl_FragColor );",ny=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iy=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ry=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fy=`#ifdef USE_GRADIENTMAP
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
}`,dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,py=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gy=`uniform bool receiveShadow;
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
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,xy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,by=`PhysicalMaterial material;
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
#endif`,Sy=`struct PhysicalMaterial {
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
}`,wy=`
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
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ty=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ay=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ry=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Py=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ly=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uy=`#if defined( USE_POINTS_UV )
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
#endif`,Fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,By=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Oy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ky=`#ifdef USE_MORPHTARGETS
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
#endif`,Hy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zy=`#ifdef USE_NORMALMAP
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
#endif`,Yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c2=`float getShadowMask() {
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
}`,u2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h2=`#ifdef USE_SKINNING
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
#endif`,f2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d2=`#ifdef USE_SKINNING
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
#endif`,p2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x2=`#ifdef USE_TRANSMISSION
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
#endif`,_2=`#ifdef USE_TRANSMISSION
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
#endif`,y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E2=`uniform sampler2D t2D;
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
}`,T2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`#include <common>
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
}`,I2=`#if DEPTH_PACKING == 3200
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
}`,L2=`#define DISTANCE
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
}`,D2=`#define DISTANCE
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
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N2=`uniform float scale;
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
}`,B2=`uniform vec3 diffuse;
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
}`,O2=`#include <common>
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
}`,z2=`uniform vec3 diffuse;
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
}`,k2=`#define LAMBERT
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
}`,H2=`#define LAMBERT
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
}`,V2=`#define MATCAP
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
}`,G2=`#define MATCAP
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
}`,W2=`#define NORMAL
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
}`,q2=`#define NORMAL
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
}`,X2=`#define PHONG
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
}`,Z2=`#define PHONG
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
}`,Y2=`#define STANDARD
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
}`,K2=`#define STANDARD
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
}`,$2=`#define TOON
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
}`,J2=`#define TOON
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
}`,Q2=`uniform float size;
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
}`,j2=`uniform vec3 diffuse;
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
}`,eM=`#include <common>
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
}`,tM=`uniform vec3 color;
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
}`,nM=`uniform float rotation;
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
}`,iM=`uniform vec3 diffuse;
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
}`,wn={alphahash_fragment:E_,alphahash_pars_fragment:T_,alphamap_fragment:A_,alphamap_pars_fragment:R_,alphatest_fragment:C_,alphatest_pars_fragment:P_,aomap_fragment:I_,aomap_pars_fragment:L_,batching_pars_vertex:D_,batching_vertex:U_,begin_vertex:F_,beginnormal_vertex:N_,bsdfs:B_,iridescence_fragment:O_,bumpmap_pars_fragment:z_,clipping_planes_fragment:k_,clipping_planes_pars_fragment:H_,clipping_planes_pars_vertex:V_,clipping_planes_vertex:G_,color_fragment:W_,color_pars_fragment:q_,color_pars_vertex:X_,color_vertex:Z_,common:Y_,cube_uv_reflection_fragment:K_,defaultnormal_vertex:$_,displacementmap_pars_vertex:J_,displacementmap_vertex:Q_,emissivemap_fragment:j_,emissivemap_pars_fragment:ey,colorspace_fragment:ty,colorspace_pars_fragment:ny,envmap_fragment:iy,envmap_common_pars_fragment:sy,envmap_pars_fragment:ry,envmap_pars_vertex:ay,envmap_physical_pars_fragment:vy,envmap_vertex:oy,fog_vertex:ly,fog_pars_vertex:cy,fog_fragment:uy,fog_pars_fragment:hy,gradientmap_pars_fragment:fy,lightmap_pars_fragment:dy,lights_lambert_fragment:py,lights_lambert_pars_fragment:my,lights_pars_begin:gy,lights_toon_fragment:xy,lights_toon_pars_fragment:_y,lights_phong_fragment:yy,lights_phong_pars_fragment:My,lights_physical_fragment:by,lights_physical_pars_fragment:Sy,lights_fragment_begin:wy,lights_fragment_maps:Ey,lights_fragment_end:Ty,logdepthbuf_fragment:Ay,logdepthbuf_pars_fragment:Ry,logdepthbuf_pars_vertex:Cy,logdepthbuf_vertex:Py,map_fragment:Iy,map_pars_fragment:Ly,map_particle_fragment:Dy,map_particle_pars_fragment:Uy,metalnessmap_fragment:Fy,metalnessmap_pars_fragment:Ny,morphinstance_vertex:By,morphcolor_vertex:Oy,morphnormal_vertex:zy,morphtarget_pars_vertex:ky,morphtarget_vertex:Hy,normal_fragment_begin:Vy,normal_fragment_maps:Gy,normal_pars_fragment:Wy,normal_pars_vertex:qy,normal_vertex:Xy,normalmap_pars_fragment:Zy,clearcoat_normal_fragment_begin:Yy,clearcoat_normal_fragment_maps:Ky,clearcoat_pars_fragment:$y,iridescence_pars_fragment:Jy,opaque_fragment:Qy,packing:jy,premultiplied_alpha_fragment:e2,project_vertex:t2,dithering_fragment:n2,dithering_pars_fragment:i2,roughnessmap_fragment:s2,roughnessmap_pars_fragment:r2,shadowmap_pars_fragment:a2,shadowmap_pars_vertex:o2,shadowmap_vertex:l2,shadowmask_pars_fragment:c2,skinbase_vertex:u2,skinning_pars_vertex:h2,skinning_vertex:f2,skinnormal_vertex:d2,specularmap_fragment:p2,specularmap_pars_fragment:m2,tonemapping_fragment:g2,tonemapping_pars_fragment:v2,transmission_fragment:x2,transmission_pars_fragment:_2,uv_pars_fragment:y2,uv_pars_vertex:M2,uv_vertex:b2,worldpos_vertex:S2,background_vert:w2,background_frag:E2,backgroundCube_vert:T2,backgroundCube_frag:A2,cube_vert:R2,cube_frag:C2,depth_vert:P2,depth_frag:I2,distanceRGBA_vert:L2,distanceRGBA_frag:D2,equirect_vert:U2,equirect_frag:F2,linedashed_vert:N2,linedashed_frag:B2,meshbasic_vert:O2,meshbasic_frag:z2,meshlambert_vert:k2,meshlambert_frag:H2,meshmatcap_vert:V2,meshmatcap_frag:G2,meshnormal_vert:W2,meshnormal_frag:q2,meshphong_vert:X2,meshphong_frag:Z2,meshphysical_vert:Y2,meshphysical_frag:K2,meshtoon_vert:$2,meshtoon_frag:J2,points_vert:Q2,points_frag:j2,shadow_vert:eM,shadow_frag:tM,sprite_vert:nM,sprite_frag:iM},_t={common:{diffuse:{value:new mn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yn}},envmap:{envMap:{value:null},envMapRotation:{value:new yn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yn},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0},uvTransform:{value:new yn}},sprite:{diffuse:{value:new mn(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}}},br={basic:{uniforms:fs([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:wn.meshbasic_vert,fragmentShader:wn.meshbasic_frag},lambert:{uniforms:fs([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new mn(0)}}]),vertexShader:wn.meshlambert_vert,fragmentShader:wn.meshlambert_frag},phong:{uniforms:fs([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new mn(0)},specular:{value:new mn(1118481)},shininess:{value:30}}]),vertexShader:wn.meshphong_vert,fragmentShader:wn.meshphong_frag},standard:{uniforms:fs([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new mn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wn.meshphysical_vert,fragmentShader:wn.meshphysical_frag},toon:{uniforms:fs([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new mn(0)}}]),vertexShader:wn.meshtoon_vert,fragmentShader:wn.meshtoon_frag},matcap:{uniforms:fs([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:wn.meshmatcap_vert,fragmentShader:wn.meshmatcap_frag},points:{uniforms:fs([_t.points,_t.fog]),vertexShader:wn.points_vert,fragmentShader:wn.points_frag},dashed:{uniforms:fs([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wn.linedashed_vert,fragmentShader:wn.linedashed_frag},depth:{uniforms:fs([_t.common,_t.displacementmap]),vertexShader:wn.depth_vert,fragmentShader:wn.depth_frag},normal:{uniforms:fs([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:wn.meshnormal_vert,fragmentShader:wn.meshnormal_frag},sprite:{uniforms:fs([_t.sprite,_t.fog]),vertexShader:wn.sprite_vert,fragmentShader:wn.sprite_frag},background:{uniforms:{uvTransform:{value:new yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wn.background_vert,fragmentShader:wn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yn}},vertexShader:wn.backgroundCube_vert,fragmentShader:wn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wn.cube_vert,fragmentShader:wn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wn.equirect_vert,fragmentShader:wn.equirect_frag},distanceRGBA:{uniforms:fs([_t.common,_t.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wn.distanceRGBA_vert,fragmentShader:wn.distanceRGBA_frag},shadow:{uniforms:fs([_t.lights,_t.fog,{color:{value:new mn(0)},opacity:{value:1}}]),vertexShader:wn.shadow_vert,fragmentShader:wn.shadow_frag}};br.physical={uniforms:fs([br.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yn},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yn},sheen:{value:0},sheenColor:{value:new mn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yn},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yn},attenuationDistance:{value:0},attenuationColor:{value:new mn(0)},specularColor:{value:new mn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yn},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yn}}]),vertexShader:wn.meshphysical_vert,fragmentShader:wn.meshphysical_frag};var Rf={r:0,b:0,g:0},uo=new Zs,sM=new hi;function rM(i,e,t,n,s,r,a){let o=new mn(0),c=r===!0?0:1,d,h,v=null,_=0,M=null;function E(O){let D=O.isScene===!0?O.background:null;return D&&D.isTexture&&(D=(O.backgroundBlurriness>0?t:e).get(D)),D}function C(O){let D=!1,se=E(O);se===null?f(o,c):se&&se.isColor&&(f(se,1),D=!0);let $=i.xr.getEnvironmentBlendMode();$==="additive"?n.buffers.color.setClear(0,0,0,1,a):$==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||D)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(O,D){let se=E(D);se&&(se.isCubeTexture||se.mapping===Cc)?(h===void 0&&(h=new Gn(new jo(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:co(br.backgroundCube.uniforms),vertexShader:br.backgroundCube.vertexShader,fragmentShader:br.backgroundCube.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function($,ee,ce){this.matrixWorld.copyPosition(ce.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),uo.copy(D.backgroundRotation),uo.x*=-1,uo.y*=-1,uo.z*=-1,se.isCubeTexture&&se.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),h.material.uniforms.envMap.value=se,h.material.uniforms.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sM.makeRotationFromEuler(uo)),h.material.toneMapped=On.getTransfer(se.colorSpace)!==Zn,(v!==se||_!==se.version||M!==i.toneMapping)&&(h.material.needsUpdate=!0,v=se,_=se.version,M=i.toneMapping),h.layers.enableAll(),O.unshift(h,h.geometry,h.material,0,0,null)):se&&se.isTexture&&(d===void 0&&(d=new Gn(new Ts(2,2),new gn({name:"BackgroundMaterial",uniforms:co(br.background.uniforms),vertexShader:br.background.vertexShader,fragmentShader:br.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=se,d.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,d.material.toneMapped=On.getTransfer(se.colorSpace)!==Zn,se.matrixAutoUpdate===!0&&se.updateMatrix(),d.material.uniforms.uvTransform.value.copy(se.matrix),(v!==se||_!==se.version||M!==i.toneMapping)&&(d.material.needsUpdate=!0,v=se,_=se.version,M=i.toneMapping),d.layers.enableAll(),O.unshift(d,d.geometry,d.material,0,0,null))}function f(O,D){O.getRGB(Rf,em(i)),n.buffers.color.setClear(Rf.r,Rf.g,Rf.b,D,a)}function V(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),d!==void 0&&(d.geometry.dispose(),d.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(O,D=1){o.set(O),c=D,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(O){c=O,f(o,c)},render:C,addToRenderList:y,dispose:V}}function aM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=_(null),r=s,a=!1;function o(L,K,Ue,ve,Re){let Z=!1,we=v(ve,Ue,K);r!==we&&(r=we,d(r.object)),Z=M(L,ve,Ue,Re),Z&&E(L,ve,Ue,Re),Re!==null&&e.update(Re,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,D(L,K,Ue,ve),Re!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Re).buffer))}function c(){return i.createVertexArray()}function d(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function v(L,K,Ue){let ve=Ue.wireframe===!0,Re=n[L.id];Re===void 0&&(Re={},n[L.id]=Re);let Z=Re[K.id];Z===void 0&&(Z={},Re[K.id]=Z);let we=Z[ve];return we===void 0&&(we=_(c()),Z[ve]=we),we}function _(L){let K=[],Ue=[],ve=[];for(let Re=0;Re<t;Re++)K[Re]=0,Ue[Re]=0,ve[Re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:Ue,attributeDivisors:ve,object:L,attributes:{},index:null}}function M(L,K,Ue,ve){let Re=r.attributes,Z=K.attributes,we=0,Ze=Ue.getAttributes();for(let _e in Ze)if(Ze[_e].location>=0){let Be=Re[_e],Tt=Z[_e];if(Tt===void 0&&(_e==="instanceMatrix"&&L.instanceMatrix&&(Tt=L.instanceMatrix),_e==="instanceColor"&&L.instanceColor&&(Tt=L.instanceColor)),Be===void 0||Be.attribute!==Tt||Tt&&Be.data!==Tt.data)return!0;we++}return r.attributesNum!==we||r.index!==ve}function E(L,K,Ue,ve){let Re={},Z=K.attributes,we=0,Ze=Ue.getAttributes();for(let _e in Ze)if(Ze[_e].location>=0){let Be=Z[_e];Be===void 0&&(_e==="instanceMatrix"&&L.instanceMatrix&&(Be=L.instanceMatrix),_e==="instanceColor"&&L.instanceColor&&(Be=L.instanceColor));let Tt={};Tt.attribute=Be,Be&&Be.data&&(Tt.data=Be.data),Re[_e]=Tt,we++}r.attributes=Re,r.attributesNum=we,r.index=ve}function C(){let L=r.newAttributes;for(let K=0,Ue=L.length;K<Ue;K++)L[K]=0}function y(L){f(L,0)}function f(L,K){let Ue=r.newAttributes,ve=r.enabledAttributes,Re=r.attributeDivisors;Ue[L]=1,ve[L]===0&&(i.enableVertexAttribArray(L),ve[L]=1),Re[L]!==K&&(i.vertexAttribDivisor(L,K),Re[L]=K)}function V(){let L=r.newAttributes,K=r.enabledAttributes;for(let Ue=0,ve=K.length;Ue<ve;Ue++)K[Ue]!==L[Ue]&&(i.disableVertexAttribArray(Ue),K[Ue]=0)}function O(L,K,Ue,ve,Re,Z,we){we===!0?i.vertexAttribIPointer(L,K,Ue,Re,Z):i.vertexAttribPointer(L,K,Ue,ve,Re,Z)}function D(L,K,Ue,ve){C();let Re=ve.attributes,Z=Ue.getAttributes(),we=K.defaultAttributeValues;for(let Ze in Z){let _e=Z[Ze];if(_e.location>=0){let st=Re[Ze];if(st===void 0&&(Ze==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),Ze==="instanceColor"&&L.instanceColor&&(st=L.instanceColor)),st!==void 0){let Be=st.normalized,Tt=st.itemSize,Ot=e.get(st);if(Ot===void 0)continue;let Mn=Ot.buffer,De=Ot.type,qe=Ot.bytesPerElement,Dt=De===i.INT||De===i.UNSIGNED_INT||st.gpuType===Yh;if(st.isInterleavedBufferAttribute){let rt=st.data,Kt=rt.stride,Zt=st.offset;if(rt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<_e.locationSize;Ft++)f(_e.location+Ft,rt.meshPerAttribute);L.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ft=0;Ft<_e.locationSize;Ft++)y(_e.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Mn);for(let Ft=0;Ft<_e.locationSize;Ft++)O(_e.location+Ft,Tt/_e.locationSize,De,Be,Kt*qe,(Zt+Tt/_e.locationSize*Ft)*qe,Dt)}else{if(st.isInstancedBufferAttribute){for(let rt=0;rt<_e.locationSize;rt++)f(_e.location+rt,st.meshPerAttribute);L.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let rt=0;rt<_e.locationSize;rt++)y(_e.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Mn);for(let rt=0;rt<_e.locationSize;rt++)O(_e.location+rt,Tt/_e.locationSize,De,Be,Tt*qe,Tt/_e.locationSize*rt*qe,Dt)}}else if(we!==void 0){let Be=we[Ze];if(Be!==void 0)switch(Be.length){case 2:i.vertexAttrib2fv(_e.location,Be);break;case 3:i.vertexAttrib3fv(_e.location,Be);break;case 4:i.vertexAttrib4fv(_e.location,Be);break;default:i.vertexAttrib1fv(_e.location,Be)}}}}V()}function se(){ce();for(let L in n){let K=n[L];for(let Ue in K){let ve=K[Ue];for(let Re in ve)h(ve[Re].object),delete ve[Re];delete K[Ue]}delete n[L]}}function $(L){if(n[L.id]===void 0)return;let K=n[L.id];for(let Ue in K){let ve=K[Ue];for(let Re in ve)h(ve[Re].object),delete ve[Re];delete K[Ue]}delete n[L.id]}function ee(L){for(let K in n){let Ue=n[K];if(Ue[L.id]===void 0)continue;let ve=Ue[L.id];for(let Re in ve)h(ve[Re].object),delete ve[Re];delete Ue[L.id]}}function ce(){N(),a=!0,r!==s&&(r=s,d(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:ce,resetDefaultState:N,dispose:se,releaseStatesOfGeometry:$,releaseStatesOfProgram:ee,initAttributes:C,enableAttribute:y,disableUnusedAttributes:V}}function oM(i,e,t){let n;function s(d){n=d}function r(d,h){i.drawArrays(n,d,h),t.update(h,n,1)}function a(d,h,v){v!==0&&(i.drawArraysInstanced(n,d,h,v),t.update(h,n,v))}function o(d,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,h,0,v);let M=0;for(let E=0;E<v;E++)M+=h[E];t.update(M,n,1)}function c(d,h,v,_){if(v===0)return;let M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<d.length;E++)a(d[E],h[E],_[E]);else{M.multiDrawArraysInstancedWEBGL(n,d,0,h,0,_,0,v);let E=0;for(let C=0;C<v;C++)E+=h[C]*_[C];t.update(E,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function lM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let ee=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(ee.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(ee){return!(ee!==As&&n.convert(ee)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(ee){let ce=ee===Ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(ee!==Mr&&n.convert(ee)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&ee!==Ks&&!ce)}function c(ee){if(ee==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";ee="mediump"}return ee==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",h=c(d);h!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",h,"instead."),d=h);let v=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),V=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),O=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),se=E>0,$=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:v,reverseDepthBuffer:_,maxTextures:M,maxVertexTextures:E,maxTextureSize:C,maxCubemapSize:y,maxAttributes:f,maxVertexUniforms:V,maxVaryings:O,maxFragmentUniforms:D,vertexTextures:se,maxSamples:$}}function cM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Xs,o=new yn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){let M=v.length!==0||_||n!==0||s;return s=_,n=v.length,M},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,_){t=h(v,_,0)},this.setState=function(v,_,M){let E=v.clippingPlanes,C=v.clipIntersection,y=v.clipShadows,f=i.get(v);if(!s||E===null||E.length===0||r&&!y)r?h(null):d();else{let V=r?0:n,O=V*4,D=f.clippingState||null;c.value=D,D=h(E,_,O,M);for(let se=0;se!==O;++se)D[se]=t[se];f.clippingState=D,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=V}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(v,_,M,E){let C=v!==null?v.length:0,y=null;if(C!==0){if(y=c.value,E!==!0||y===null){let f=M+C*4,V=_.matrixWorldInverse;o.getNormalMatrix(V),(y===null||y.length<f)&&(y=new Float32Array(f));for(let O=0,D=M;O!==C;++O,D+=4)a.copy(v[O]).applyMatrix4(V,o),a.normal.toArray(y,D),y[D+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,y}}function uM(i){let e=new WeakMap;function t(a,o){return o===qh?a.mapping=ro:o===Xh&&(a.mapping=ao),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===qh||o===Xh)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let d=new tl(c.height);return d.fromEquirectangularTexture(i,a),e.set(a,d),a.addEventListener("dispose",s),t(d.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var fl=4,fv=[.125,.215,.35,.446,.526,.582],po=20,rm=new ol,dv=new mn,am=null,om=0,lm=0,cm=!1,fo=(1+Math.sqrt(5))/2,hl=1/fo,pv=[new ie(-fo,hl,0),new ie(fo,hl,0),new ie(-hl,0,fo),new ie(hl,0,fo),new ie(0,fo,-hl),new ie(0,fo,hl),new ie(-1,1,-1),new ie(1,1,-1),new ie(-1,1,1),new ie(1,1,1)],If=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){am=this._renderer.getRenderTarget(),om=this._renderer.getActiveCubeFace(),lm=this._renderer.getActiveMipmapLevel(),cm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(am,om,lm),this._renderer.xr.enabled=cm,e.scissorTest=!1,Cf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ro||e.mapping===ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),am=this._renderer.getRenderTarget(),om=this._renderer.getActiveCubeFace(),lm=this._renderer.getActiveMipmapLevel(),cm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:Ji,format:As,colorSpace:Qa,depthBuffer:!1},s=mv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mv(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hM(r)),this._blurMaterial=fM(r,e,t)}return s}_compileMaterial(e){let t=new Gn(this._lodPlanes[0],e);this._renderer.compile(t,rm)}_sceneToCubeUV(e,t,n,s){let o=new us(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,v=h.autoClear,_=h.toneMapping;h.getClearColor(dv),h.toneMapping=lr,h.autoClear=!1;let M=new eo({name:"PMREM.Background",side:Bi,depthWrite:!1,depthTest:!1}),E=new Gn(new jo,M),C=!1,y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,C=!0):(M.color.copy(dv),C=!0);for(let f=0;f<6;f++){let V=f%3;V===0?(o.up.set(0,c[f],0),o.lookAt(d[f],0,0)):V===1?(o.up.set(0,0,c[f]),o.lookAt(0,d[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,d[f]));let O=this._cubeSize;Cf(s,V*O,f>2?O:0,O,O),h.setRenderTarget(s),C&&h.render(E,o),h.render(e,o)}E.geometry.dispose(),E.material.dispose(),h.toneMapping=_,h.autoClear=v,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ro||e.mapping===ao;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gv());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Gn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Cf(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,rm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=pv[(s-r-1)%pv.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,v=new Gn(this._lodPlanes[s],d),_=d.uniforms,M=this._sizeLods[n]-1,E=isFinite(r)?Math.PI/(2*M):2*Math.PI/(2*po-1),C=r/E,y=isFinite(r)?1+Math.floor(h*C):po;y>po&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${po}`);let f=[],V=0;for(let ee=0;ee<po;++ee){let ce=ee/C,N=Math.exp(-ce*ce/2);f.push(N),ee===0?V+=N:ee<y&&(V+=2*N)}for(let ee=0;ee<f.length;ee++)f[ee]=f[ee]/V;_.envMap.value=e.texture,_.samples.value=y,_.weights.value=f,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:O}=this;_.dTheta.value=E,_.mipInt.value=O-n;let D=this._sizeLods[s],se=3*D*(s>O-fl?s-O+fl:0),$=4*(this._cubeSize-D);Cf(t,se,$,3*D,2*D),c.setRenderTarget(t),c.render(v,rm)}};function hM(i){let e=[],t=[],n=[],s=i,r=i-fl+1+fv.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-fl?c=fv[a-i+fl-1]:a===0&&(c=0),n.push(c);let d=1/(o-2),h=-d,v=1+d,_=[h,h,v,h,v,v,h,h,v,v,h,v],M=6,E=6,C=3,y=2,f=1,V=new Float32Array(C*E*M),O=new Float32Array(y*E*M),D=new Float32Array(f*E*M);for(let $=0;$<M;$++){let ee=$%3*2/3-1,ce=$>2?0:-1,N=[ee,ce,0,ee+2/3,ce,0,ee+2/3,ce+1,0,ee,ce,0,ee+2/3,ce+1,0,ee,ce+1,0];V.set(N,C*E*$),O.set(_,y*E*$);let L=[$,$,$,$,$,$];D.set(L,f*E*$)}let se=new ni;se.setAttribute("position",new sn(V,C)),se.setAttribute("uv",new sn(O,y)),se.setAttribute("faceIndex",new sn(D,f)),e.push(se),s>fl&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function mv(i,e,t){let n=new Si(i,e,t);return n.texture.mapping=Cc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cf(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function fM(i,e,t){let n=new Float32Array(po),s=new ie(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:po,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_m(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function gv(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_m(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function vv(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_m(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function _m(){return`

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
	`}function dM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,d=c===qh||c===Xh,h=c===ro||c===ao;if(d||h){let v=e.get(o),_=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return t===null&&(t=new If(i)),v=d?t.fromEquirectangular(o,v):t.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),v.texture;if(v!==void 0)return v.texture;{let M=o.image;return d&&M&&M.height>0||h&&M&&s(M)?(t===null&&(t=new If(i)),v=d?t.fromEquirectangular(o):t.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),o.addEventListener("dispose",r),v.texture):null}}}return o}function s(o){let c=0,d=6;for(let h=0;h<d;h++)o[h]!==void 0&&c++;return c===d}function r(o){let c=o.target;c.removeEventListener("dispose",r);let d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function pM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&lo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mM(i,e,t,n){let s={},r=new WeakMap;function a(v){let _=v.target;_.index!==null&&e.remove(_.index);for(let E in _.attributes)e.remove(_.attributes[E]);_.removeEventListener("dispose",a),delete s[_.id];let M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(v,_){return s[_.id]===!0||(_.addEventListener("dispose",a),s[_.id]=!0,t.memory.geometries++),_}function c(v){let _=v.attributes;for(let M in _)e.update(_[M],i.ARRAY_BUFFER)}function d(v){let _=[],M=v.index,E=v.attributes.position,C=0;if(M!==null){let V=M.array;C=M.version;for(let O=0,D=V.length;O<D;O+=3){let se=V[O+0],$=V[O+1],ee=V[O+2];_.push(se,$,$,ee,ee,se)}}else if(E!==void 0){let V=E.array;C=E.version;for(let O=0,D=V.length/3-1;O<D;O+=3){let se=O+0,$=O+1,ee=O+2;_.push(se,$,$,ee,ee,se)}}else return;let y=new(jp(_)?uc:cc)(_,1);y.version=C;let f=r.get(v);f&&e.remove(f),r.set(v,y)}function h(v){let _=r.get(v);if(_){let M=v.index;M!==null&&_.version<M.version&&d(v)}else d(v);return r.get(v)}return{get:o,update:c,getWireframeAttribute:h}}function gM(i,e,t){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function c(_,M){i.drawElements(n,M,r,_*a),t.update(M,n,1)}function d(_,M,E){E!==0&&(i.drawElementsInstanced(n,M,r,_*a,E),t.update(M,n,E))}function h(_,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,M,0,r,_,0,E);let y=0;for(let f=0;f<E;f++)y+=M[f];t.update(y,n,1)}function v(_,M,E,C){if(E===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let f=0;f<_.length;f++)d(_[f]/a,M[f],C[f]);else{y.multiDrawElementsInstancedWEBGL(n,M,0,r,_,0,C,0,E);let f=0;for(let V=0;V<E;V++)f+=M[V]*C[V];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=v}function vM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xM(i,e,t){let n=new WeakMap,s=new $n;function r(a,o,c){let d=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=h!==void 0?h.length:0,_=n.get(o);if(_===void 0||_.count!==v){let N=function(){ee.dispose(),n.delete(o),o.removeEventListener("dispose",N)};_!==void 0&&_.texture.dispose();let M=o.morphAttributes.position!==void 0,E=o.morphAttributes.normal!==void 0,C=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],V=o.morphAttributes.color||[],O=0;M===!0&&(O=1),E===!0&&(O=2),C===!0&&(O=3);let D=o.attributes.position.count*O,se=1;D>e.maxTextureSize&&(se=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let $=new Float32Array(D*se*4*v),ee=new lc($,D,se,v);ee.type=Ks,ee.needsUpdate=!0;let ce=O*4;for(let L=0;L<v;L++){let K=y[L],Ue=f[L],ve=V[L],Re=D*se*4*L;for(let Z=0;Z<K.count;Z++){let we=Z*ce;M===!0&&(s.fromBufferAttribute(K,Z),$[Re+we+0]=s.x,$[Re+we+1]=s.y,$[Re+we+2]=s.z,$[Re+we+3]=0),E===!0&&(s.fromBufferAttribute(Ue,Z),$[Re+we+4]=s.x,$[Re+we+5]=s.y,$[Re+we+6]=s.z,$[Re+we+7]=0),C===!0&&(s.fromBufferAttribute(ve,Z),$[Re+we+8]=s.x,$[Re+we+9]=s.y,$[Re+we+10]=s.z,$[Re+we+11]=ve.itemSize===4?s.w:1)}}_={count:v,texture:ee,size:new je(D,se)},n.set(o,_),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let M=0;for(let C=0;C<d.length;C++)M+=d[C];let E=o.morphTargetsRelative?1:1-M;c.getUniforms().setValue(i,"morphTargetBaseInfluence",E),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:r}}function _M(i,e,t,n){let s=new WeakMap;function r(c){let d=n.render.frame,h=c.geometry,v=e.get(c,h);if(s.get(v)!==d&&(e.update(v),s.set(v,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){let _=c.skeleton;s.get(_)!==d&&(_.update(),s.set(_,d))}return v}function a(){s=new WeakMap}function o(c){let d=c.target;d.removeEventListener("dispose",o),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:a}}var Nv=new $i,xv=new pc(1,1),Bv=new lc,Ov=new oh,zv=new fc,_v=[],yv=[],Mv=new Float32Array(16),bv=new Float32Array(9),Sv=new Float32Array(4);function pl(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_v[s];if(r===void 0&&(r=new Float32Array(s),_v[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function zi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ki(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Df(i,e){let t=yv[e];t===void 0&&(t=new Int32Array(e),yv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zi(t,e))return;i.uniform2fv(this.addr,e),ki(t,e)}}function bM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zi(t,e))return;i.uniform3fv(this.addr,e),ki(t,e)}}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zi(t,e))return;i.uniform4fv(this.addr,e),ki(t,e)}}function wM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ki(t,e)}else{if(zi(t,n))return;Sv.set(n),i.uniformMatrix2fv(this.addr,!1,Sv),ki(t,n)}}function EM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ki(t,e)}else{if(zi(t,n))return;bv.set(n),i.uniformMatrix3fv(this.addr,!1,bv),ki(t,n)}}function TM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ki(t,e)}else{if(zi(t,n))return;Mv.set(n),i.uniformMatrix4fv(this.addr,!1,Mv),ki(t,n)}}function AM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zi(t,e))return;i.uniform2iv(this.addr,e),ki(t,e)}}function CM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zi(t,e))return;i.uniform3iv(this.addr,e),ki(t,e)}}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zi(t,e))return;i.uniform4iv(this.addr,e),ki(t,e)}}function IM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function LM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zi(t,e))return;i.uniform2uiv(this.addr,e),ki(t,e)}}function DM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zi(t,e))return;i.uniform3uiv(this.addr,e),ki(t,e)}}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zi(t,e))return;i.uniform4uiv(this.addr,e),ki(t,e)}}function FM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xv.compareFunction=Jp,r=xv):r=Nv,t.setTexture2D(e||r,s)}function NM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ov,s)}function BM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||zv,s)}function OM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bv,s)}function zM(i){switch(i){case 5126:return yM;case 35664:return MM;case 35665:return bM;case 35666:return SM;case 35674:return wM;case 35675:return EM;case 35676:return TM;case 5124:case 35670:return AM;case 35667:case 35671:return RM;case 35668:case 35672:return CM;case 35669:case 35673:return PM;case 5125:return IM;case 36294:return LM;case 36295:return DM;case 36296:return UM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return NM;case 35680:case 36300:case 36308:case 36293:return BM;case 36289:case 36303:case 36311:case 36292:return OM}}function kM(i,e){i.uniform1fv(this.addr,e)}function HM(i,e){let t=pl(e,this.size,2);i.uniform2fv(this.addr,t)}function VM(i,e){let t=pl(e,this.size,3);i.uniform3fv(this.addr,t)}function GM(i,e){let t=pl(e,this.size,4);i.uniform4fv(this.addr,t)}function WM(i,e){let t=pl(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qM(i,e){let t=pl(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function XM(i,e){let t=pl(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ZM(i,e){i.uniform1iv(this.addr,e)}function YM(i,e){i.uniform2iv(this.addr,e)}function KM(i,e){i.uniform3iv(this.addr,e)}function $M(i,e){i.uniform4iv(this.addr,e)}function JM(i,e){i.uniform1uiv(this.addr,e)}function QM(i,e){i.uniform2uiv(this.addr,e)}function jM(i,e){i.uniform3uiv(this.addr,e)}function eb(i,e){i.uniform4uiv(this.addr,e)}function tb(i,e,t){let n=this.cache,s=e.length,r=Df(t,s);zi(n,r)||(i.uniform1iv(this.addr,r),ki(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Nv,r[a])}function nb(i,e,t){let n=this.cache,s=e.length,r=Df(t,s);zi(n,r)||(i.uniform1iv(this.addr,r),ki(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ov,r[a])}function ib(i,e,t){let n=this.cache,s=e.length,r=Df(t,s);zi(n,r)||(i.uniform1iv(this.addr,r),ki(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||zv,r[a])}function sb(i,e,t){let n=this.cache,s=e.length,r=Df(t,s);zi(n,r)||(i.uniform1iv(this.addr,r),ki(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bv,r[a])}function rb(i){switch(i){case 5126:return kM;case 35664:return HM;case 35665:return VM;case 35666:return GM;case 35674:return WM;case 35675:return qM;case 35676:return XM;case 5124:case 35670:return ZM;case 35667:case 35671:return YM;case 35668:case 35672:return KM;case 35669:case 35673:return $M;case 5125:return JM;case 36294:return QM;case 36295:return jM;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return sb}}var hm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zM(t.type)}},fm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rb(t.type)}},dm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},um=/(\w+)(\])?(\[|\.)?/g;function wv(i,e){i.seq.push(e),i.map[e.id]=e}function ab(i,e,t){let n=i.name,s=n.length;for(um.lastIndex=0;;){let r=um.exec(n),a=um.lastIndex,o=r[1],c=r[2]==="]",d=r[3];if(c&&(o=o|0),d===void 0||d==="["&&a+2===s){wv(t,d===void 0?new hm(o,i,e):new fm(o,i,e));break}else{let v=t.map[o];v===void 0&&(v=new dm(o),wv(t,v)),t=v}}}var dl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);ab(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ev(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ob=37297,lb=0;function cb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Tv=new yn;function ub(i){On._getMatrix(Tv,On.workingColorSpace,i);let e=`mat3( ${Tv.elements.map(t=>t.toFixed(4))} )`;switch(On.getTransfer(i)){case rc:return[e,"LinearTransferOETF"];case Zn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Av(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+cb(i.getShaderSource(e),a)}else return s}function hb(i,e){let t=ub(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fb(i,e){let t;switch(e){case kh:t="Linear";break;case Hh:t="Reinhard";break;case Vh:t="Cineon";break;case Gh:t="ACESFilmic";break;case Wh:t="AgX";break;case ll:t="Neutral";break;case Wg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pf=new ie;function db(){On.getLuminanceCoefficients(Pf);let i=Pf.x.toFixed(4),e=Pf.y.toFixed(4),t=Pf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nc).join(`
`)}function mb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Nc(i){return i!==""}function Rv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function pm(i){return i.replace(vb,_b)}var xb=new Map;function _b(i,e){let t=wn[e];if(t===void 0){let n=xb.get(e);if(n!==void 0)t=wn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pm(t)}var yb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pv(i){return i.replace(yb,Mb)}function Mb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Iv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function bb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Np?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Eg?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yr&&(e="SHADOWMAP_TYPE_VSM"),e}function Sb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ro:case ao:e="ENVMAP_TYPE_CUBE";break;case Cc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wb(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ao&&(e="ENVMAP_MODE_REFRACTION"),e}function Eb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zp:e="ENVMAP_BLENDING_MULTIPLY";break;case Vg:e="ENVMAP_BLENDING_MIX";break;case Gg:e="ENVMAP_BLENDING_ADD";break}return e}function Tb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ab(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=bb(t),d=Sb(t),h=wb(t),v=Eb(t),_=Tb(t),M=pb(t),E=mb(r),C=s.createProgram(),y,f,V=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Nc).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Nc).join(`
`),f.length>0&&(f+=`
`)):(y=[Iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nc).join(`
`),f=[Iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==lr?"#define TONE_MAPPING":"",t.toneMapping!==lr?wn.tonemapping_pars_fragment:"",t.toneMapping!==lr?fb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wn.colorspace_pars_fragment,hb("linearToOutputTexel",t.outputColorSpace),db(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nc).join(`
`)),a=pm(a),a=Rv(a,t),a=Cv(a,t),o=pm(o),o=Rv(o,t),o=Cv(o,t),a=Pv(a),o=Pv(o),t.isRawShaderMaterial!==!0&&(V=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===Qp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let O=V+y+a,D=V+f+o,se=Ev(s,s.VERTEX_SHADER,O),$=Ev(s,s.FRAGMENT_SHADER,D);s.attachShader(C,se),s.attachShader(C,$),t.index0AttributeName!==void 0?s.bindAttribLocation(C,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(C,0,"position"),s.linkProgram(C);function ee(K){if(i.debug.checkShaderErrors){let Ue=s.getProgramInfoLog(C).trim(),ve=s.getShaderInfoLog(se).trim(),Re=s.getShaderInfoLog($).trim(),Z=!0,we=!0;if(s.getProgramParameter(C,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,C,se,$);else{let Ze=Av(s,se,"vertex"),_e=Av(s,$,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(C,s.VALIDATE_STATUS)+`

Material Name: `+K.name+`
Material Type: `+K.type+`

Program Info Log: `+Ue+`
`+Ze+`
`+_e)}else Ue!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ue):(ve===""||Re==="")&&(we=!1);we&&(K.diagnostics={runnable:Z,programLog:Ue,vertexShader:{log:ve,prefix:y},fragmentShader:{log:Re,prefix:f}})}s.deleteShader(se),s.deleteShader($),ce=new dl(s,C),N=gb(s,C)}let ce;this.getUniforms=function(){return ce===void 0&&ee(this),ce};let N;this.getAttributes=function(){return N===void 0&&ee(this),N};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(C,ob)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(C),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lb++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=se,this.fragmentShader=$,this}var Rb=0,mm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gm(e),t.set(e,n)),n}},gm=class{constructor(e){this.id=Rb++,this.code=e,this.usedTimes=0}};function Cb(i,e,t,n,s,r,a){let o=new Qo,c=new mm,d=new Set,h=[],v=s.logarithmicDepthBuffer,_=s.vertexTextures,M=s.precision,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(N){return d.add(N),N===0?"uv":`uv${N}`}function y(N,L,K,Ue,ve){let Re=Ue.fog,Z=ve.geometry,we=N.isMeshStandardMaterial?Ue.environment:null,Ze=(N.isMeshStandardMaterial?t:e).get(N.envMap||we),_e=Ze&&Ze.mapping===Cc?Ze.image.height:null,st=E[N.type];N.precision!==null&&(M=s.getMaxPrecision(N.precision),M!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",M,"instead."));let Be=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Tt=Be!==void 0?Be.length:0,Ot=0;Z.morphAttributes.position!==void 0&&(Ot=1),Z.morphAttributes.normal!==void 0&&(Ot=2),Z.morphAttributes.color!==void 0&&(Ot=3);let Mn,De,qe,Dt;if(st){let Pt=br[st];Mn=Pt.vertexShader,De=Pt.fragmentShader}else Mn=N.vertexShader,De=N.fragmentShader,c.update(N),qe=c.getVertexShaderID(N),Dt=c.getFragmentShaderID(N);let rt=i.getRenderTarget(),Kt=i.state.buffers.depth.getReversed(),Zt=ve.isInstancedMesh===!0,Ft=ve.isBatchedMesh===!0,bn=!!N.map,Ve=!!N.matcap,tt=!!Ze,z=!!N.aoMap,Gt=!!N.lightMap,Je=!!N.bumpMap,At=!!N.normalMap,ot=!!N.displacementMap,an=!!N.emissiveMap,St=!!N.metalnessMap,F=!!N.roughnessMap,A=N.anisotropy>0,le=N.clearcoat>0,ye=N.dispersion>0,We=N.iridescence>0,be=N.sheen>0,Nt=N.transmission>0,at=A&&!!N.anisotropyMap,wt=le&&!!N.clearcoatMap,An=le&&!!N.clearcoatNormalMap,Ke=le&&!!N.clearcoatRoughnessMap,gt=We&&!!N.iridescenceMap,nn=We&&!!N.iridescenceThicknessMap,ln=be&&!!N.sheenColorMap,Ct=be&&!!N.sheenRoughnessMap,cn=!!N.specularMap,un=!!N.specularColorMap,Rn=!!N.specularIntensityMap,te=Nt&&!!N.transmissionMap,xt=Nt&&!!N.thicknessMap,Ee=!!N.gradientMap,He=!!N.alphaMap,ct=N.alphaTest>0,Mt=!!N.alphaHash,dn=!!N.extensions,Nn=lr;N.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Nn=i.toneMapping);let Jn={shaderID:st,shaderType:N.type,shaderName:N.name,vertexShader:Mn,fragmentShader:De,defines:N.defines,customVertexShaderID:qe,customFragmentShaderID:Dt,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:M,batching:Ft,batchingColor:Ft&&ve._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&ve.instanceColor!==null,instancingMorph:Zt&&ve.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Qa,alphaToCoverage:!!N.alphaToCoverage,map:bn,matcap:Ve,envMap:tt,envMapMode:tt&&Ze.mapping,envMapCubeUVHeight:_e,aoMap:z,lightMap:Gt,bumpMap:Je,normalMap:At,displacementMap:_&&ot,emissiveMap:an,normalMapObjectSpace:At&&N.normalMapType===Kg,normalMapTangentSpace:At&&N.normalMapType===Yg,metalnessMap:St,roughnessMap:F,anisotropy:A,anisotropyMap:at,clearcoat:le,clearcoatMap:wt,clearcoatNormalMap:An,clearcoatRoughnessMap:Ke,dispersion:ye,iridescence:We,iridescenceMap:gt,iridescenceThicknessMap:nn,sheen:be,sheenColorMap:ln,sheenRoughnessMap:Ct,specularMap:cn,specularColorMap:un,specularIntensityMap:Rn,transmission:Nt,transmissionMap:te,thicknessMap:xt,gradientMap:Ee,opaque:N.transparent===!1&&N.blending===Ka&&N.alphaToCoverage===!1,alphaMap:He,alphaTest:ct,alphaHash:Mt,combine:N.combine,mapUv:bn&&C(N.map.channel),aoMapUv:z&&C(N.aoMap.channel),lightMapUv:Gt&&C(N.lightMap.channel),bumpMapUv:Je&&C(N.bumpMap.channel),normalMapUv:At&&C(N.normalMap.channel),displacementMapUv:ot&&C(N.displacementMap.channel),emissiveMapUv:an&&C(N.emissiveMap.channel),metalnessMapUv:St&&C(N.metalnessMap.channel),roughnessMapUv:F&&C(N.roughnessMap.channel),anisotropyMapUv:at&&C(N.anisotropyMap.channel),clearcoatMapUv:wt&&C(N.clearcoatMap.channel),clearcoatNormalMapUv:An&&C(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ke&&C(N.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&C(N.iridescenceMap.channel),iridescenceThicknessMapUv:nn&&C(N.iridescenceThicknessMap.channel),sheenColorMapUv:ln&&C(N.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&C(N.sheenRoughnessMap.channel),specularMapUv:cn&&C(N.specularMap.channel),specularColorMapUv:un&&C(N.specularColorMap.channel),specularIntensityMapUv:Rn&&C(N.specularIntensityMap.channel),transmissionMapUv:te&&C(N.transmissionMap.channel),thicknessMapUv:xt&&C(N.thicknessMap.channel),alphaMapUv:He&&C(N.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(At||A),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:ve.isPoints===!0&&!!Z.attributes.uv&&(bn||He),fog:!!Re,useFog:N.fog===!0,fogExp2:!!Re&&Re.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Kt,skinning:ve.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Ot,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:N.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nn,decodeVideoTexture:bn&&N.map.isVideoTexture===!0&&On.getTransfer(N.map.colorSpace)===Zn,decodeVideoTextureEmissive:an&&N.emissiveMap.isVideoTexture===!0&&On.getTransfer(N.emissiveMap.colorSpace)===Zn,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Oi,flipSided:N.side===Bi,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:dn&&N.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dn&&N.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return Jn.vertexUv1s=d.has(1),Jn.vertexUv2s=d.has(2),Jn.vertexUv3s=d.has(3),d.clear(),Jn}function f(N){let L=[];if(N.shaderID?L.push(N.shaderID):(L.push(N.customVertexShaderID),L.push(N.customFragmentShaderID)),N.defines!==void 0)for(let K in N.defines)L.push(K),L.push(N.defines[K]);return N.isRawShaderMaterial===!1&&(V(L,N),O(L,N),L.push(i.outputColorSpace)),L.push(N.customProgramCacheKey),L.join()}function V(N,L){N.push(L.precision),N.push(L.outputColorSpace),N.push(L.envMapMode),N.push(L.envMapCubeUVHeight),N.push(L.mapUv),N.push(L.alphaMapUv),N.push(L.lightMapUv),N.push(L.aoMapUv),N.push(L.bumpMapUv),N.push(L.normalMapUv),N.push(L.displacementMapUv),N.push(L.emissiveMapUv),N.push(L.metalnessMapUv),N.push(L.roughnessMapUv),N.push(L.anisotropyMapUv),N.push(L.clearcoatMapUv),N.push(L.clearcoatNormalMapUv),N.push(L.clearcoatRoughnessMapUv),N.push(L.iridescenceMapUv),N.push(L.iridescenceThicknessMapUv),N.push(L.sheenColorMapUv),N.push(L.sheenRoughnessMapUv),N.push(L.specularMapUv),N.push(L.specularColorMapUv),N.push(L.specularIntensityMapUv),N.push(L.transmissionMapUv),N.push(L.thicknessMapUv),N.push(L.combine),N.push(L.fogExp2),N.push(L.sizeAttenuation),N.push(L.morphTargetsCount),N.push(L.morphAttributeCount),N.push(L.numDirLights),N.push(L.numPointLights),N.push(L.numSpotLights),N.push(L.numSpotLightMaps),N.push(L.numHemiLights),N.push(L.numRectAreaLights),N.push(L.numDirLightShadows),N.push(L.numPointLightShadows),N.push(L.numSpotLightShadows),N.push(L.numSpotLightShadowsWithMaps),N.push(L.numLightProbes),N.push(L.shadowMapType),N.push(L.toneMapping),N.push(L.numClippingPlanes),N.push(L.numClipIntersection),N.push(L.depthPacking)}function O(N,L){o.disableAll(),L.supportsVertexTextures&&o.enable(0),L.instancing&&o.enable(1),L.instancingColor&&o.enable(2),L.instancingMorph&&o.enable(3),L.matcap&&o.enable(4),L.envMap&&o.enable(5),L.normalMapObjectSpace&&o.enable(6),L.normalMapTangentSpace&&o.enable(7),L.clearcoat&&o.enable(8),L.iridescence&&o.enable(9),L.alphaTest&&o.enable(10),L.vertexColors&&o.enable(11),L.vertexAlphas&&o.enable(12),L.vertexUv1s&&o.enable(13),L.vertexUv2s&&o.enable(14),L.vertexUv3s&&o.enable(15),L.vertexTangents&&o.enable(16),L.anisotropy&&o.enable(17),L.alphaHash&&o.enable(18),L.batching&&o.enable(19),L.dispersion&&o.enable(20),L.batchingColor&&o.enable(21),N.push(o.mask),o.disableAll(),L.fog&&o.enable(0),L.useFog&&o.enable(1),L.flatShading&&o.enable(2),L.logarithmicDepthBuffer&&o.enable(3),L.reverseDepthBuffer&&o.enable(4),L.skinning&&o.enable(5),L.morphTargets&&o.enable(6),L.morphNormals&&o.enable(7),L.morphColors&&o.enable(8),L.premultipliedAlpha&&o.enable(9),L.shadowMapEnabled&&o.enable(10),L.doubleSided&&o.enable(11),L.flipSided&&o.enable(12),L.useDepthPacking&&o.enable(13),L.dithering&&o.enable(14),L.transmission&&o.enable(15),L.sheen&&o.enable(16),L.opaque&&o.enable(17),L.pointsUvs&&o.enable(18),L.decodeVideoTexture&&o.enable(19),L.decodeVideoTextureEmissive&&o.enable(20),L.alphaToCoverage&&o.enable(21),N.push(o.mask)}function D(N){let L=E[N.type],K;if(L){let Ue=br[L];K=$r.clone(Ue.uniforms)}else K=N.uniforms;return K}function se(N,L){let K;for(let Ue=0,ve=h.length;Ue<ve;Ue++){let Re=h[Ue];if(Re.cacheKey===L){K=Re,++K.usedTimes;break}}return K===void 0&&(K=new Ab(i,L,N,r),h.push(K)),K}function $(N){if(--N.usedTimes===0){let L=h.indexOf(N);h[L]=h[h.length-1],h.pop(),N.destroy()}}function ee(N){c.remove(N)}function ce(){c.dispose()}return{getParameters:y,getProgramCacheKey:f,getUniforms:D,acquireProgram:se,releaseProgram:$,releaseShaderCache:ee,programs:h,dispose:ce}}function Pb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ib(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Lv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dv(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(v,_,M,E,C,y){let f=i[e];return f===void 0?(f={id:v.id,object:v,geometry:_,material:M,groupOrder:E,renderOrder:v.renderOrder,z:C,group:y},i[e]=f):(f.id=v.id,f.object=v,f.geometry=_,f.material=M,f.groupOrder=E,f.renderOrder=v.renderOrder,f.z=C,f.group=y),e++,f}function o(v,_,M,E,C,y){let f=a(v,_,M,E,C,y);M.transmission>0?n.push(f):M.transparent===!0?s.push(f):t.push(f)}function c(v,_,M,E,C,y){let f=a(v,_,M,E,C,y);M.transmission>0?n.unshift(f):M.transparent===!0?s.unshift(f):t.unshift(f)}function d(v,_){t.length>1&&t.sort(v||Ib),n.length>1&&n.sort(_||Lv),s.length>1&&s.sort(_||Lv)}function h(){for(let v=e,_=i.length;v<_;v++){let M=i[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:d}}function Lb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Dv,i.set(n,[a])):s>=r.length?(a=new Dv,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Db(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ie,color:new mn};break;case"SpotLight":t={position:new ie,direction:new ie,color:new mn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new mn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new mn,groundColor:new mn};break;case"RectAreaLight":t={color:new mn,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return i[e.id]=t,t}}}function Ub(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fb=0;function Nb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bb(i){let e=new Db,t=Ub(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new ie);let s=new ie,r=new hi,a=new hi;function o(d){let h=0,v=0,_=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let M=0,E=0,C=0,y=0,f=0,V=0,O=0,D=0,se=0,$=0,ee=0;d.sort(Nb);for(let N=0,L=d.length;N<L;N++){let K=d[N],Ue=K.color,ve=K.intensity,Re=K.distance,Z=K.shadow&&K.shadow.map?K.shadow.map.texture:null;if(K.isAmbientLight)h+=Ue.r*ve,v+=Ue.g*ve,_+=Ue.b*ve;else if(K.isLightProbe){for(let we=0;we<9;we++)n.probe[we].addScaledVector(K.sh.coefficients[we],ve);ee++}else if(K.isDirectionalLight){let we=e.get(K);if(we.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let Ze=K.shadow,_e=t.get(K);_e.shadowIntensity=Ze.intensity,_e.shadowBias=Ze.bias,_e.shadowNormalBias=Ze.normalBias,_e.shadowRadius=Ze.radius,_e.shadowMapSize=Ze.mapSize,n.directionalShadow[M]=_e,n.directionalShadowMap[M]=Z,n.directionalShadowMatrix[M]=K.shadow.matrix,V++}n.directional[M]=we,M++}else if(K.isSpotLight){let we=e.get(K);we.position.setFromMatrixPosition(K.matrixWorld),we.color.copy(Ue).multiplyScalar(ve),we.distance=Re,we.coneCos=Math.cos(K.angle),we.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),we.decay=K.decay,n.spot[C]=we;let Ze=K.shadow;if(K.map&&(n.spotLightMap[se]=K.map,se++,Ze.updateMatrices(K),K.castShadow&&$++),n.spotLightMatrix[C]=Ze.matrix,K.castShadow){let _e=t.get(K);_e.shadowIntensity=Ze.intensity,_e.shadowBias=Ze.bias,_e.shadowNormalBias=Ze.normalBias,_e.shadowRadius=Ze.radius,_e.shadowMapSize=Ze.mapSize,n.spotShadow[C]=_e,n.spotShadowMap[C]=Z,D++}C++}else if(K.isRectAreaLight){let we=e.get(K);we.color.copy(Ue).multiplyScalar(ve),we.halfWidth.set(K.width*.5,0,0),we.halfHeight.set(0,K.height*.5,0),n.rectArea[y]=we,y++}else if(K.isPointLight){let we=e.get(K);if(we.color.copy(K.color).multiplyScalar(K.intensity),we.distance=K.distance,we.decay=K.decay,K.castShadow){let Ze=K.shadow,_e=t.get(K);_e.shadowIntensity=Ze.intensity,_e.shadowBias=Ze.bias,_e.shadowNormalBias=Ze.normalBias,_e.shadowRadius=Ze.radius,_e.shadowMapSize=Ze.mapSize,_e.shadowCameraNear=Ze.camera.near,_e.shadowCameraFar=Ze.camera.far,n.pointShadow[E]=_e,n.pointShadowMap[E]=Z,n.pointShadowMatrix[E]=K.shadow.matrix,O++}n.point[E]=we,E++}else if(K.isHemisphereLight){let we=e.get(K);we.skyColor.copy(K.color).multiplyScalar(ve),we.groundColor.copy(K.groundColor).multiplyScalar(ve),n.hemi[f]=we,f++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=v,n.ambient[2]=_;let ce=n.hash;(ce.directionalLength!==M||ce.pointLength!==E||ce.spotLength!==C||ce.rectAreaLength!==y||ce.hemiLength!==f||ce.numDirectionalShadows!==V||ce.numPointShadows!==O||ce.numSpotShadows!==D||ce.numSpotMaps!==se||ce.numLightProbes!==ee)&&(n.directional.length=M,n.spot.length=C,n.rectArea.length=y,n.point.length=E,n.hemi.length=f,n.directionalShadow.length=V,n.directionalShadowMap.length=V,n.pointShadow.length=O,n.pointShadowMap.length=O,n.spotShadow.length=D,n.spotShadowMap.length=D,n.directionalShadowMatrix.length=V,n.pointShadowMatrix.length=O,n.spotLightMatrix.length=D+se-$,n.spotLightMap.length=se,n.numSpotLightShadowsWithMaps=$,n.numLightProbes=ee,ce.directionalLength=M,ce.pointLength=E,ce.spotLength=C,ce.rectAreaLength=y,ce.hemiLength=f,ce.numDirectionalShadows=V,ce.numPointShadows=O,ce.numSpotShadows=D,ce.numSpotMaps=se,ce.numLightProbes=ee,n.version=Fb++)}function c(d,h){let v=0,_=0,M=0,E=0,C=0,y=h.matrixWorldInverse;for(let f=0,V=d.length;f<V;f++){let O=d[f];if(O.isDirectionalLight){let D=n.directional[v];D.direction.setFromMatrixPosition(O.matrixWorld),s.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(y),v++}else if(O.isSpotLight){let D=n.spot[M];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(O.matrixWorld),s.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(y),M++}else if(O.isRectAreaLight){let D=n.rectArea[E];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(y),a.identity(),r.copy(O.matrixWorld),r.premultiply(y),a.extractRotation(r),D.halfWidth.set(O.width*.5,0,0),D.halfHeight.set(0,O.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),E++}else if(O.isPointLight){let D=n.point[_];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(y),_++}else if(O.isHemisphereLight){let D=n.hemi[C];D.direction.setFromMatrixPosition(O.matrixWorld),D.direction.transformDirection(y),C++}}}return{setup:o,setupView:c,state:n}}function Uv(i){let e=new Bb(i),t=[],n=[];function s(h){d.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Ob(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Uv(i),e.set(s,[o])):r>=a.length?(o=new Uv(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kb=`uniform sampler2D shadow_pass;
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
}`;function Hb(i,e,t){let n=new dc,s=new je,r=new je,a=new $n,o=new _h({depthPacking:Zg}),c=new yh,d={},h=t.maxTextureSize,v={[ar]:Bi,[Bi]:ar,[Oi]:Oi},_=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:zb,fragmentShader:kb}),M=_.clone();M.defines.HORIZONTAL_PASS=1;let E=new ni;E.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new Gn(E,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Np;let f=this.type;this.render=function($,ee,ce){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||$.length===0)return;let N=i.getRenderTarget(),L=i.getActiveCubeFace(),K=i.getActiveMipmapLevel(),Ue=i.state;Ue.setBlending(or),Ue.buffers.color.setClear(1,1,1,1),Ue.buffers.depth.setTest(!0),Ue.setScissorTest(!1);let ve=f!==yr&&this.type===yr,Re=f===yr&&this.type!==yr;for(let Z=0,we=$.length;Z<we;Z++){let Ze=$[Z],_e=Ze.shadow;if(_e===void 0){console.warn("THREE.WebGLShadowMap:",Ze,"has no shadow.");continue}if(_e.autoUpdate===!1&&_e.needsUpdate===!1)continue;s.copy(_e.mapSize);let st=_e.getFrameExtents();if(s.multiply(st),r.copy(_e.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,_e.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,_e.mapSize.y=r.y)),_e.map===null||ve===!0||Re===!0){let Tt=this.type!==yr?{minFilter:hs,magFilter:hs}:{};_e.map!==null&&_e.map.dispose(),_e.map=new Si(s.x,s.y,Tt),_e.map.texture.name=Ze.name+".shadowMap",_e.camera.updateProjectionMatrix()}i.setRenderTarget(_e.map),i.clear();let Be=_e.getViewportCount();for(let Tt=0;Tt<Be;Tt++){let Ot=_e.getViewport(Tt);a.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),Ue.viewport(a),_e.updateMatrices(Ze,Tt),n=_e.getFrustum(),D(ee,ce,_e.camera,Ze,this.type)}_e.isPointLightShadow!==!0&&this.type===yr&&V(_e,ce),_e.needsUpdate=!1}f=this.type,y.needsUpdate=!1,i.setRenderTarget(N,L,K)};function V($,ee){let ce=e.update(C);_.defines.VSM_SAMPLES!==$.blurSamples&&(_.defines.VSM_SAMPLES=$.blurSamples,M.defines.VSM_SAMPLES=$.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),$.mapPass===null&&($.mapPass=new Si(s.x,s.y)),_.uniforms.shadow_pass.value=$.map.texture,_.uniforms.resolution.value=$.mapSize,_.uniforms.radius.value=$.radius,i.setRenderTarget($.mapPass),i.clear(),i.renderBufferDirect(ee,null,ce,_,C,null),M.uniforms.shadow_pass.value=$.mapPass.texture,M.uniforms.resolution.value=$.mapSize,M.uniforms.radius.value=$.radius,i.setRenderTarget($.map),i.clear(),i.renderBufferDirect(ee,null,ce,M,C,null)}function O($,ee,ce,N){let L=null,K=ce.isPointLight===!0?$.customDistanceMaterial:$.customDepthMaterial;if(K!==void 0)L=K;else if(L=ce.isPointLight===!0?c:o,i.localClippingEnabled&&ee.clipShadows===!0&&Array.isArray(ee.clippingPlanes)&&ee.clippingPlanes.length!==0||ee.displacementMap&&ee.displacementScale!==0||ee.alphaMap&&ee.alphaTest>0||ee.map&&ee.alphaTest>0){let Ue=L.uuid,ve=ee.uuid,Re=d[Ue];Re===void 0&&(Re={},d[Ue]=Re);let Z=Re[ve];Z===void 0&&(Z=L.clone(),Re[ve]=Z,ee.addEventListener("dispose",se)),L=Z}if(L.visible=ee.visible,L.wireframe=ee.wireframe,N===yr?L.side=ee.shadowSide!==null?ee.shadowSide:ee.side:L.side=ee.shadowSide!==null?ee.shadowSide:v[ee.side],L.alphaMap=ee.alphaMap,L.alphaTest=ee.alphaTest,L.map=ee.map,L.clipShadows=ee.clipShadows,L.clippingPlanes=ee.clippingPlanes,L.clipIntersection=ee.clipIntersection,L.displacementMap=ee.displacementMap,L.displacementScale=ee.displacementScale,L.displacementBias=ee.displacementBias,L.wireframeLinewidth=ee.wireframeLinewidth,L.linewidth=ee.linewidth,ce.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let Ue=i.properties.get(L);Ue.light=ce}return L}function D($,ee,ce,N,L){if($.visible===!1)return;if($.layers.test(ee.layers)&&($.isMesh||$.isLine||$.isPoints)&&($.castShadow||$.receiveShadow&&L===yr)&&(!$.frustumCulled||n.intersectsObject($))){$.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,$.matrixWorld);let ve=e.update($),Re=$.material;if(Array.isArray(Re)){let Z=ve.groups;for(let we=0,Ze=Z.length;we<Ze;we++){let _e=Z[we],st=Re[_e.materialIndex];if(st&&st.visible){let Be=O($,st,N,L);$.onBeforeShadow(i,$,ee,ce,ve,Be,_e),i.renderBufferDirect(ce,null,ve,Be,$,_e),$.onAfterShadow(i,$,ee,ce,ve,Be,_e)}}}else if(Re.visible){let Z=O($,Re,N,L);$.onBeforeShadow(i,$,ee,ce,ve,Z,null),i.renderBufferDirect(ce,null,ve,Z,$,null),$.onAfterShadow(i,$,ee,ce,ve,Z,null)}}let Ue=$.children;for(let ve=0,Re=Ue.length;ve<Re;ve++)D(Ue[ve],ee,ce,N,L)}function se($){$.target.removeEventListener("dispose",se);for(let ce in d){let N=d[ce],L=$.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}var Vb={[Dh]:Uh,[Fh]:Oh,[Nh]:zh,[$a]:Bh,[Uh]:Dh,[Oh]:Fh,[zh]:Nh,[Bh]:$a};function Gb(i,e){function t(){let te=!1,xt=new $n,Ee=null,He=new $n(0,0,0,0);return{setMask:function(ct){Ee!==ct&&!te&&(i.colorMask(ct,ct,ct,ct),Ee=ct)},setLocked:function(ct){te=ct},setClear:function(ct,Mt,dn,Nn,Jn){Jn===!0&&(ct*=Nn,Mt*=Nn,dn*=Nn),xt.set(ct,Mt,dn,Nn),He.equals(xt)===!1&&(i.clearColor(ct,Mt,dn,Nn),He.copy(xt))},reset:function(){te=!1,Ee=null,He.set(-1,0,0,0)}}}function n(){let te=!1,xt=!1,Ee=null,He=null,ct=null;return{setReversed:function(Mt){if(xt!==Mt){let dn=e.get("EXT_clip_control");xt?dn.clipControlEXT(dn.LOWER_LEFT_EXT,dn.ZERO_TO_ONE_EXT):dn.clipControlEXT(dn.LOWER_LEFT_EXT,dn.NEGATIVE_ONE_TO_ONE_EXT);let Nn=ct;ct=null,this.setClear(Nn)}xt=Mt},getReversed:function(){return xt},setTest:function(Mt){Mt?rt(i.DEPTH_TEST):Kt(i.DEPTH_TEST)},setMask:function(Mt){Ee!==Mt&&!te&&(i.depthMask(Mt),Ee=Mt)},setFunc:function(Mt){if(xt&&(Mt=Vb[Mt]),He!==Mt){switch(Mt){case Dh:i.depthFunc(i.NEVER);break;case Uh:i.depthFunc(i.ALWAYS);break;case Fh:i.depthFunc(i.LESS);break;case $a:i.depthFunc(i.LEQUAL);break;case Nh:i.depthFunc(i.EQUAL);break;case Bh:i.depthFunc(i.GEQUAL);break;case Oh:i.depthFunc(i.GREATER);break;case zh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}He=Mt}},setLocked:function(Mt){te=Mt},setClear:function(Mt){ct!==Mt&&(xt&&(Mt=1-Mt),i.clearDepth(Mt),ct=Mt)},reset:function(){te=!1,Ee=null,He=null,ct=null,xt=!1}}}function s(){let te=!1,xt=null,Ee=null,He=null,ct=null,Mt=null,dn=null,Nn=null,Jn=null;return{setTest:function(Pt){te||(Pt?rt(i.STENCIL_TEST):Kt(i.STENCIL_TEST))},setMask:function(Pt){xt!==Pt&&!te&&(i.stencilMask(Pt),xt=Pt)},setFunc:function(Pt,wi,is){(Ee!==Pt||He!==wi||ct!==is)&&(i.stencilFunc(Pt,wi,is),Ee=Pt,He=wi,ct=is)},setOp:function(Pt,wi,is){(Mt!==Pt||dn!==wi||Nn!==is)&&(i.stencilOp(Pt,wi,is),Mt=Pt,dn=wi,Nn=is)},setLocked:function(Pt){te=Pt},setClear:function(Pt){Jn!==Pt&&(i.clearStencil(Pt),Jn=Pt)},reset:function(){te=!1,xt=null,Ee=null,He=null,ct=null,Mt=null,dn=null,Nn=null,Jn=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,d=new WeakMap,h={},v={},_=new WeakMap,M=[],E=null,C=!1,y=null,f=null,V=null,O=null,D=null,se=null,$=null,ee=new mn(0,0,0),ce=0,N=!1,L=null,K=null,Ue=null,ve=null,Re=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),we=!1,Ze=0,_e=i.getParameter(i.VERSION);_e.indexOf("WebGL")!==-1?(Ze=parseFloat(/^WebGL (\d)/.exec(_e)[1]),we=Ze>=1):_e.indexOf("OpenGL ES")!==-1&&(Ze=parseFloat(/^OpenGL ES (\d)/.exec(_e)[1]),we=Ze>=2);let st=null,Be={},Tt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Mn=new $n().fromArray(Tt),De=new $n().fromArray(Ot);function qe(te,xt,Ee,He){let ct=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(te,Mt),i.texParameteri(te,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(te,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dn=0;dn<Ee;dn++)te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,He,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(xt+dn,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return Mt}let Dt={};Dt[i.TEXTURE_2D]=qe(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc($a),Je(!1),At(Fp),rt(i.CULL_FACE),z(or);function rt(te){h[te]!==!0&&(i.enable(te),h[te]=!0)}function Kt(te){h[te]!==!1&&(i.disable(te),h[te]=!1)}function Zt(te,xt){return v[te]!==xt?(i.bindFramebuffer(te,xt),v[te]=xt,te===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=xt),te===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function Ft(te,xt){let Ee=M,He=!1;if(te){Ee=_.get(xt),Ee===void 0&&(Ee=[],_.set(xt,Ee));let ct=te.textures;if(Ee.length!==ct.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,dn=ct.length;Mt<dn;Mt++)Ee[Mt]=i.COLOR_ATTACHMENT0+Mt;Ee.length=ct.length,He=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,He=!0);He&&i.drawBuffers(Ee)}function bn(te){return E!==te?(i.useProgram(te),E=te,!0):!1}let Ve={[Sa]:i.FUNC_ADD,[Tg]:i.FUNC_SUBTRACT,[Ag]:i.FUNC_REVERSE_SUBTRACT};Ve[Rg]=i.MIN,Ve[Cg]=i.MAX;let tt={[Pg]:i.ZERO,[Lh]:i.ONE,[Ig]:i.SRC_COLOR,[eh]:i.SRC_ALPHA,[Bg]:i.SRC_ALPHA_SATURATE,[Fg]:i.DST_COLOR,[Dg]:i.DST_ALPHA,[Lg]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[Ng]:i.ONE_MINUS_DST_COLOR,[Ug]:i.ONE_MINUS_DST_ALPHA,[Og]:i.CONSTANT_COLOR,[zg]:i.ONE_MINUS_CONSTANT_COLOR,[kg]:i.CONSTANT_ALPHA,[Hg]:i.ONE_MINUS_CONSTANT_ALPHA};function z(te,xt,Ee,He,ct,Mt,dn,Nn,Jn,Pt){if(te===or){C===!0&&(Kt(i.BLEND),C=!1);return}if(C===!1&&(rt(i.BLEND),C=!0),te!==Ih){if(te!==y||Pt!==N){if((f!==Sa||D!==Sa)&&(i.blendEquation(i.FUNC_ADD),f=Sa,D=Sa),Pt)switch(te){case Ka:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yr:i.blendFunc(i.ONE,i.ONE);break;case Bp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Op:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}else switch(te){case Ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Op:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}V=null,O=null,se=null,$=null,ee.set(0,0,0),ce=0,y=te,N=Pt}return}ct=ct||xt,Mt=Mt||Ee,dn=dn||He,(xt!==f||ct!==D)&&(i.blendEquationSeparate(Ve[xt],Ve[ct]),f=xt,D=ct),(Ee!==V||He!==O||Mt!==se||dn!==$)&&(i.blendFuncSeparate(tt[Ee],tt[He],tt[Mt],tt[dn]),V=Ee,O=He,se=Mt,$=dn),(Nn.equals(ee)===!1||Jn!==ce)&&(i.blendColor(Nn.r,Nn.g,Nn.b,Jn),ee.copy(Nn),ce=Jn),y=te,N=!1}function Gt(te,xt){te.side===Oi?Kt(i.CULL_FACE):rt(i.CULL_FACE);let Ee=te.side===Bi;xt&&(Ee=!Ee),Je(Ee),te.blending===Ka&&te.transparent===!1?z(or):z(te.blending,te.blendEquation,te.blendSrc,te.blendDst,te.blendEquationAlpha,te.blendSrcAlpha,te.blendDstAlpha,te.blendColor,te.blendAlpha,te.premultipliedAlpha),a.setFunc(te.depthFunc),a.setTest(te.depthTest),a.setMask(te.depthWrite),r.setMask(te.colorWrite);let He=te.stencilWrite;o.setTest(He),He&&(o.setMask(te.stencilWriteMask),o.setFunc(te.stencilFunc,te.stencilRef,te.stencilFuncMask),o.setOp(te.stencilFail,te.stencilZFail,te.stencilZPass)),an(te.polygonOffset,te.polygonOffsetFactor,te.polygonOffsetUnits),te.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Je(te){L!==te&&(te?i.frontFace(i.CW):i.frontFace(i.CCW),L=te)}function At(te){te!==Sg?(rt(i.CULL_FACE),te!==K&&(te===Fp?i.cullFace(i.BACK):te===wg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Kt(i.CULL_FACE),K=te}function ot(te){te!==Ue&&(we&&i.lineWidth(te),Ue=te)}function an(te,xt,Ee){te?(rt(i.POLYGON_OFFSET_FILL),(ve!==xt||Re!==Ee)&&(i.polygonOffset(xt,Ee),ve=xt,Re=Ee)):Kt(i.POLYGON_OFFSET_FILL)}function St(te){te?rt(i.SCISSOR_TEST):Kt(i.SCISSOR_TEST)}function F(te){te===void 0&&(te=i.TEXTURE0+Z-1),st!==te&&(i.activeTexture(te),st=te)}function A(te,xt,Ee){Ee===void 0&&(st===null?Ee=i.TEXTURE0+Z-1:Ee=st);let He=Be[Ee];He===void 0&&(He={type:void 0,texture:void 0},Be[Ee]=He),(He.type!==te||He.texture!==xt)&&(st!==Ee&&(i.activeTexture(Ee),st=Ee),i.bindTexture(te,xt||Dt[te]),He.type=te,He.texture=xt)}function le(){let te=Be[st];te!==void 0&&te.type!==void 0&&(i.bindTexture(te.type,null),te.type=void 0,te.texture=void 0)}function ye(){try{i.compressedTexImage2D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function We(){try{i.compressedTexImage3D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function be(){try{i.texSubImage2D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function at(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function An(){try{i.texStorage2D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Ke(){try{i.texStorage3D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function nn(){try{i.texImage3D.apply(i,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function ln(te){Mn.equals(te)===!1&&(i.scissor(te.x,te.y,te.z,te.w),Mn.copy(te))}function Ct(te){De.equals(te)===!1&&(i.viewport(te.x,te.y,te.z,te.w),De.copy(te))}function cn(te,xt){let Ee=d.get(xt);Ee===void 0&&(Ee=new WeakMap,d.set(xt,Ee));let He=Ee.get(te);He===void 0&&(He=i.getUniformBlockIndex(xt,te.name),Ee.set(te,He))}function un(te,xt){let He=d.get(xt).get(te);c.get(xt)!==He&&(i.uniformBlockBinding(xt,He,te.__bindingPointIndex),c.set(xt,He))}function Rn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,Be={},v={},_=new WeakMap,M=[],E=null,C=!1,y=null,f=null,V=null,O=null,D=null,se=null,$=null,ee=new mn(0,0,0),ce=0,N=!1,L=null,K=null,Ue=null,ve=null,Re=null,Mn.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Kt,bindFramebuffer:Zt,drawBuffers:Ft,useProgram:bn,setBlending:z,setMaterial:Gt,setFlipSided:Je,setCullFace:At,setLineWidth:ot,setPolygonOffset:an,setScissorTest:St,activeTexture:F,bindTexture:A,unbindTexture:le,compressedTexImage2D:ye,compressedTexImage3D:We,texImage2D:gt,texImage3D:nn,updateUBOMapping:cn,uniformBlockBinding:un,texStorage2D:An,texStorage3D:Ke,texSubImage2D:be,texSubImage3D:Nt,compressedTexSubImage2D:at,compressedTexSubImage3D:wt,scissor:ln,viewport:Ct,reset:Rn}}function Wb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new je,h=new WeakMap,v,_=new WeakMap,M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(F,A){return M?new OffscreenCanvas(F,A):Jo("canvas")}function C(F,A,le){let ye=1,We=St(F);if((We.width>le||We.height>le)&&(ye=le/Math.max(We.width,We.height)),ye<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let be=Math.floor(ye*We.width),Nt=Math.floor(ye*We.height);v===void 0&&(v=E(be,Nt));let at=A?E(be,Nt):v;return at.width=be,at.height=Nt,at.getContext("2d").drawImage(F,0,0,be,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+We.width+"x"+We.height+") to ("+be+"x"+Nt+")."),at}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+We.width+"x"+We.height+")."),F;return F}function y(F){return F.generateMipmaps}function f(F){i.generateMipmap(F)}function V(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function O(F,A,le,ye,We=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let be=A;if(A===i.RED&&(le===i.FLOAT&&(be=i.R32F),le===i.HALF_FLOAT&&(be=i.R16F),le===i.UNSIGNED_BYTE&&(be=i.R8)),A===i.RED_INTEGER&&(le===i.UNSIGNED_BYTE&&(be=i.R8UI),le===i.UNSIGNED_SHORT&&(be=i.R16UI),le===i.UNSIGNED_INT&&(be=i.R32UI),le===i.BYTE&&(be=i.R8I),le===i.SHORT&&(be=i.R16I),le===i.INT&&(be=i.R32I)),A===i.RG&&(le===i.FLOAT&&(be=i.RG32F),le===i.HALF_FLOAT&&(be=i.RG16F),le===i.UNSIGNED_BYTE&&(be=i.RG8)),A===i.RG_INTEGER&&(le===i.UNSIGNED_BYTE&&(be=i.RG8UI),le===i.UNSIGNED_SHORT&&(be=i.RG16UI),le===i.UNSIGNED_INT&&(be=i.RG32UI),le===i.BYTE&&(be=i.RG8I),le===i.SHORT&&(be=i.RG16I),le===i.INT&&(be=i.RG32I)),A===i.RGB_INTEGER&&(le===i.UNSIGNED_BYTE&&(be=i.RGB8UI),le===i.UNSIGNED_SHORT&&(be=i.RGB16UI),le===i.UNSIGNED_INT&&(be=i.RGB32UI),le===i.BYTE&&(be=i.RGB8I),le===i.SHORT&&(be=i.RGB16I),le===i.INT&&(be=i.RGB32I)),A===i.RGBA_INTEGER&&(le===i.UNSIGNED_BYTE&&(be=i.RGBA8UI),le===i.UNSIGNED_SHORT&&(be=i.RGBA16UI),le===i.UNSIGNED_INT&&(be=i.RGBA32UI),le===i.BYTE&&(be=i.RGBA8I),le===i.SHORT&&(be=i.RGBA16I),le===i.INT&&(be=i.RGBA32I)),A===i.RGB&&le===i.UNSIGNED_INT_5_9_9_9_REV&&(be=i.RGB9_E5),A===i.RGBA){let Nt=We?rc:On.getTransfer(ye);le===i.FLOAT&&(be=i.RGBA32F),le===i.HALF_FLOAT&&(be=i.RGBA16F),le===i.UNSIGNED_BYTE&&(be=Nt===Zn?i.SRGB8_ALPHA8:i.RGBA8),le===i.UNSIGNED_SHORT_4_4_4_4&&(be=i.RGBA4),le===i.UNSIGNED_SHORT_5_5_5_1&&(be=i.RGB5_A1)}return(be===i.R16F||be===i.R32F||be===i.RG16F||be===i.RG32F||be===i.RGBA16F||be===i.RGBA32F)&&e.get("EXT_color_buffer_float"),be}function D(F,A){let le;return F?A===null||A===Pa||A===oo?le=i.DEPTH24_STENCIL8:A===Ks?le=i.DEPTH32F_STENCIL8:A===cl&&(le=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Pa||A===oo?le=i.DEPTH_COMPONENT24:A===Ks?le=i.DEPTH_COMPONENT32F:A===cl&&(le=i.DEPTH_COMPONENT16),le}function se(F,A){return y(F)===!0||F.isFramebufferTexture&&F.minFilter!==hs&&F.minFilter!==Ki?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function $(F){let A=F.target;A.removeEventListener("dispose",$),ce(A),A.isVideoTexture&&h.delete(A)}function ee(F){let A=F.target;A.removeEventListener("dispose",ee),L(A)}function ce(F){let A=n.get(F);if(A.__webglInit===void 0)return;let le=F.source,ye=_.get(le);if(ye){let We=ye[A.__cacheKey];We.usedTimes--,We.usedTimes===0&&N(F),Object.keys(ye).length===0&&_.delete(le)}n.remove(F)}function N(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let le=F.source,ye=_.get(le);delete ye[A.__cacheKey],a.memory.textures--}function L(F){let A=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(A.__webglFramebuffer[ye]))for(let We=0;We<A.__webglFramebuffer[ye].length;We++)i.deleteFramebuffer(A.__webglFramebuffer[ye][We]);else i.deleteFramebuffer(A.__webglFramebuffer[ye]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ye])}else{if(Array.isArray(A.__webglFramebuffer))for(let ye=0;ye<A.__webglFramebuffer.length;ye++)i.deleteFramebuffer(A.__webglFramebuffer[ye]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ye=0;ye<A.__webglColorRenderbuffer.length;ye++)A.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ye]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let le=F.textures;for(let ye=0,We=le.length;ye<We;ye++){let be=n.get(le[ye]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(le[ye])}n.remove(F)}let K=0;function Ue(){K=0}function ve(){let F=K;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),K+=1,F}function Re(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function Z(F,A){let le=n.get(F);if(F.isVideoTexture&&ot(F),F.isRenderTargetTexture===!1&&F.version>0&&le.__version!==F.version){let ye=F.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{De(le,F,A);return}}t.bindTexture(i.TEXTURE_2D,le.__webglTexture,i.TEXTURE0+A)}function we(F,A){let le=n.get(F);if(F.version>0&&le.__version!==F.version){De(le,F,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,le.__webglTexture,i.TEXTURE0+A)}function Ze(F,A){let le=n.get(F);if(F.version>0&&le.__version!==F.version){De(le,F,A);return}t.bindTexture(i.TEXTURE_3D,le.__webglTexture,i.TEXTURE0+A)}function _e(F,A){let le=n.get(F);if(F.version>0&&le.__version!==F.version){qe(le,F,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture,i.TEXTURE0+A)}let st={[th]:i.REPEAT,[ba]:i.CLAMP_TO_EDGE,[nh]:i.MIRRORED_REPEAT},Be={[hs]:i.NEAREST,[qg]:i.NEAREST_MIPMAP_NEAREST,[Pc]:i.NEAREST_MIPMAP_LINEAR,[Ki]:i.LINEAR,[Zh]:i.LINEAR_MIPMAP_NEAREST,[Ca]:i.LINEAR_MIPMAP_LINEAR},Tt={[$g]:i.NEVER,[nv]:i.ALWAYS,[Jg]:i.LESS,[Jp]:i.LEQUAL,[Qg]:i.EQUAL,[tv]:i.GEQUAL,[jg]:i.GREATER,[ev]:i.NOTEQUAL};function Ot(F,A){if(A.type===Ks&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ki||A.magFilter===Zh||A.magFilter===Pc||A.magFilter===Ca||A.minFilter===Ki||A.minFilter===Zh||A.minFilter===Pc||A.minFilter===Ca)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,st[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,st[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,st[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Be[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Be[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Tt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===hs||A.minFilter!==Pc&&A.minFilter!==Ca||A.type===Ks&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Mn(F,A){let le=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",$));let ye=A.source,We=_.get(ye);We===void 0&&(We={},_.set(ye,We));let be=Re(A);if(be!==F.__cacheKey){We[be]===void 0&&(We[be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,le=!0),We[be].usedTimes++;let Nt=We[F.__cacheKey];Nt!==void 0&&(We[F.__cacheKey].usedTimes--,Nt.usedTimes===0&&N(A)),F.__cacheKey=be,F.__webglTexture=We[be].texture}return le}function De(F,A,le){let ye=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ye=i.TEXTURE_3D);let We=Mn(F,A),be=A.source;t.bindTexture(ye,F.__webglTexture,i.TEXTURE0+le);let Nt=n.get(be);if(be.version!==Nt.__version||We===!0){t.activeTexture(i.TEXTURE0+le);let at=On.getPrimaries(On.workingColorSpace),wt=A.colorSpace===Kr?null:On.getPrimaries(A.colorSpace),An=A.colorSpace===Kr||at===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,An);let Ke=C(A.image,!1,s.maxTextureSize);Ke=an(A,Ke);let gt=r.convert(A.format,A.colorSpace),nn=r.convert(A.type),ln=O(A.internalFormat,gt,nn,A.colorSpace,A.isVideoTexture);Ot(ye,A);let Ct,cn=A.mipmaps,un=A.isVideoTexture!==!0,Rn=Nt.__version===void 0||We===!0,te=be.dataReady,xt=se(A,Ke);if(A.isDepthTexture)ln=D(A.format===Ja,A.type),Rn&&(un?t.texStorage2D(i.TEXTURE_2D,1,ln,Ke.width,Ke.height):t.texImage2D(i.TEXTURE_2D,0,ln,Ke.width,Ke.height,0,gt,nn,null));else if(A.isDataTexture)if(cn.length>0){un&&Rn&&t.texStorage2D(i.TEXTURE_2D,xt,ln,cn[0].width,cn[0].height);for(let Ee=0,He=cn.length;Ee<He;Ee++)Ct=cn[Ee],un?te&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Ct.width,Ct.height,gt,nn,Ct.data):t.texImage2D(i.TEXTURE_2D,Ee,ln,Ct.width,Ct.height,0,gt,nn,Ct.data);A.generateMipmaps=!1}else un?(Rn&&t.texStorage2D(i.TEXTURE_2D,xt,ln,Ke.width,Ke.height),te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ke.width,Ke.height,gt,nn,Ke.data)):t.texImage2D(i.TEXTURE_2D,0,ln,Ke.width,Ke.height,0,gt,nn,Ke.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){un&&Rn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,ln,cn[0].width,cn[0].height,Ke.depth);for(let Ee=0,He=cn.length;Ee<He;Ee++)if(Ct=cn[Ee],A.format!==As)if(gt!==null)if(un){if(te)if(A.layerUpdates.size>0){let ct=sm(Ct.width,Ct.height,A.format,A.type);for(let Mt of A.layerUpdates){let dn=Ct.data.subarray(Mt*ct/Ct.data.BYTES_PER_ELEMENT,(Mt+1)*ct/Ct.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,Mt,Ct.width,Ct.height,1,gt,dn)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,Ct.width,Ct.height,Ke.depth,gt,Ct.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,ln,Ct.width,Ct.height,Ke.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else un?te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,Ct.width,Ct.height,Ke.depth,gt,nn,Ct.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,ln,Ct.width,Ct.height,Ke.depth,0,gt,nn,Ct.data)}else{un&&Rn&&t.texStorage2D(i.TEXTURE_2D,xt,ln,cn[0].width,cn[0].height);for(let Ee=0,He=cn.length;Ee<He;Ee++)Ct=cn[Ee],A.format!==As?gt!==null?un?te&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,Ct.width,Ct.height,gt,Ct.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,ln,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):un?te&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Ct.width,Ct.height,gt,nn,Ct.data):t.texImage2D(i.TEXTURE_2D,Ee,ln,Ct.width,Ct.height,0,gt,nn,Ct.data)}else if(A.isDataArrayTexture)if(un){if(Rn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,ln,Ke.width,Ke.height,Ke.depth),te)if(A.layerUpdates.size>0){let Ee=sm(Ke.width,Ke.height,A.format,A.type);for(let He of A.layerUpdates){let ct=Ke.data.subarray(He*Ee/Ke.data.BYTES_PER_ELEMENT,(He+1)*Ee/Ke.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,Ke.width,Ke.height,1,gt,nn,ct)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ke.width,Ke.height,Ke.depth,gt,nn,Ke.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ln,Ke.width,Ke.height,Ke.depth,0,gt,nn,Ke.data);else if(A.isData3DTexture)un?(Rn&&t.texStorage3D(i.TEXTURE_3D,xt,ln,Ke.width,Ke.height,Ke.depth),te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ke.width,Ke.height,Ke.depth,gt,nn,Ke.data)):t.texImage3D(i.TEXTURE_3D,0,ln,Ke.width,Ke.height,Ke.depth,0,gt,nn,Ke.data);else if(A.isFramebufferTexture){if(Rn)if(un)t.texStorage2D(i.TEXTURE_2D,xt,ln,Ke.width,Ke.height);else{let Ee=Ke.width,He=Ke.height;for(let ct=0;ct<xt;ct++)t.texImage2D(i.TEXTURE_2D,ct,ln,Ee,He,0,gt,nn,null),Ee>>=1,He>>=1}}else if(cn.length>0){if(un&&Rn){let Ee=St(cn[0]);t.texStorage2D(i.TEXTURE_2D,xt,ln,Ee.width,Ee.height)}for(let Ee=0,He=cn.length;Ee<He;Ee++)Ct=cn[Ee],un?te&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,gt,nn,Ct):t.texImage2D(i.TEXTURE_2D,Ee,ln,gt,nn,Ct);A.generateMipmaps=!1}else if(un){if(Rn){let Ee=St(Ke);t.texStorage2D(i.TEXTURE_2D,xt,ln,Ee.width,Ee.height)}te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,nn,Ke)}else t.texImage2D(i.TEXTURE_2D,0,ln,gt,nn,Ke);y(A)&&f(ye),Nt.__version=be.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function qe(F,A,le){if(A.image.length!==6)return;let ye=Mn(F,A),We=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+le);let be=n.get(We);if(We.version!==be.__version||ye===!0){t.activeTexture(i.TEXTURE0+le);let Nt=On.getPrimaries(On.workingColorSpace),at=A.colorSpace===Kr?null:On.getPrimaries(A.colorSpace),wt=A.colorSpace===Kr||Nt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let An=A.isCompressedTexture||A.image[0].isCompressedTexture,Ke=A.image[0]&&A.image[0].isDataTexture,gt=[];for(let He=0;He<6;He++)!An&&!Ke?gt[He]=C(A.image[He],!0,s.maxCubemapSize):gt[He]=Ke?A.image[He].image:A.image[He],gt[He]=an(A,gt[He]);let nn=gt[0],ln=r.convert(A.format,A.colorSpace),Ct=r.convert(A.type),cn=O(A.internalFormat,ln,Ct,A.colorSpace),un=A.isVideoTexture!==!0,Rn=be.__version===void 0||ye===!0,te=We.dataReady,xt=se(A,nn);Ot(i.TEXTURE_CUBE_MAP,A);let Ee;if(An){un&&Rn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,cn,nn.width,nn.height);for(let He=0;He<6;He++){Ee=gt[He].mipmaps;for(let ct=0;ct<Ee.length;ct++){let Mt=Ee[ct];A.format!==As?ln!==null?un?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ct,0,0,Mt.width,Mt.height,ln,Mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ct,cn,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):un?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ct,0,0,Mt.width,Mt.height,ln,Ct,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ct,cn,Mt.width,Mt.height,0,ln,Ct,Mt.data)}}}else{if(Ee=A.mipmaps,un&&Rn){Ee.length>0&&xt++;let He=St(gt[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,cn,He.width,He.height)}for(let He=0;He<6;He++)if(Ke){un?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,gt[He].width,gt[He].height,ln,Ct,gt[He].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,cn,gt[He].width,gt[He].height,0,ln,Ct,gt[He].data);for(let ct=0;ct<Ee.length;ct++){let dn=Ee[ct].image[He].image;un?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ct+1,0,0,dn.width,dn.height,ln,Ct,dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ct+1,cn,dn.width,dn.height,0,ln,Ct,dn.data)}}else{un?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,ln,Ct,gt[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,cn,ln,Ct,gt[He]);for(let ct=0;ct<Ee.length;ct++){let Mt=Ee[ct];un?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ct+1,0,0,ln,Ct,Mt.image[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,ct+1,cn,ln,Ct,Mt.image[He])}}}y(A)&&f(i.TEXTURE_CUBE_MAP),be.__version=We.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Dt(F,A,le,ye,We,be){let Nt=r.convert(le.format,le.colorSpace),at=r.convert(le.type),wt=O(le.internalFormat,Nt,at,le.colorSpace),An=n.get(A),Ke=n.get(le);if(Ke.__renderTarget=A,!An.__hasExternalTextures){let gt=Math.max(1,A.width>>be),nn=Math.max(1,A.height>>be);We===i.TEXTURE_3D||We===i.TEXTURE_2D_ARRAY?t.texImage3D(We,be,wt,gt,nn,A.depth,0,Nt,at,null):t.texImage2D(We,be,wt,gt,nn,0,Nt,at,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),At(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,We,Ke.__webglTexture,0,Je(A)):(We===i.TEXTURE_2D||We>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&We<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,We,Ke.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(F,A,le){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let ye=A.depthTexture,We=ye&&ye.isDepthTexture?ye.type:null,be=D(A.stencilBuffer,We),Nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=Je(A);At(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,be,A.width,A.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,be,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,be,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,F)}else{let ye=A.textures;for(let We=0;We<ye.length;We++){let be=ye[We],Nt=r.convert(be.format,be.colorSpace),at=r.convert(be.type),wt=O(be.internalFormat,Nt,at,be.colorSpace),An=Je(A);le&&At(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,An,wt,A.width,A.height):At(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,An,wt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,wt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ye=n.get(A.depthTexture);ye.__renderTarget=A,(!ye.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Z(A.depthTexture,0);let We=ye.__webglTexture,be=Je(A);if(A.depthTexture.format===Ya)At(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,We,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,We,0);else if(A.depthTexture.format===Ja)At(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,We,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,We,0);else throw new Error("Unknown depthTexture format")}function Zt(F){let A=n.get(F),le=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let ye=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ye){let We=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ye.removeEventListener("dispose",We)};ye.addEventListener("dispose",We),A.__depthDisposeCallback=We}A.__boundDepthTexture=ye}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(le)throw new Error("target.depthTexture not supported in Cube render targets");Kt(A.__webglFramebuffer,F)}else if(le){A.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ye]),A.__webglDepthbuffer[ye]===void 0)A.__webglDepthbuffer[ye]=i.createRenderbuffer(),rt(A.__webglDepthbuffer[ye],F,!1);else{let We=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,We,i.RENDERBUFFER,be)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),rt(A.__webglDepthbuffer,F,!1);else{let ye=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,We=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,We),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,We)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(F,A,le){let ye=n.get(F);A!==void 0&&Dt(ye.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),le!==void 0&&Zt(F)}function bn(F){let A=F.texture,le=n.get(F),ye=n.get(A);F.addEventListener("dispose",ee);let We=F.textures,be=F.isWebGLCubeRenderTarget===!0,Nt=We.length>1;if(Nt||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=A.version,a.memory.textures++),be){le.__webglFramebuffer=[];for(let at=0;at<6;at++)if(A.mipmaps&&A.mipmaps.length>0){le.__webglFramebuffer[at]=[];for(let wt=0;wt<A.mipmaps.length;wt++)le.__webglFramebuffer[at][wt]=i.createFramebuffer()}else le.__webglFramebuffer[at]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){le.__webglFramebuffer=[];for(let at=0;at<A.mipmaps.length;at++)le.__webglFramebuffer[at]=i.createFramebuffer()}else le.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let at=0,wt=We.length;at<wt;at++){let An=n.get(We[at]);An.__webglTexture===void 0&&(An.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&At(F)===!1){le.__webglMultisampledFramebuffer=i.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let at=0;at<We.length;at++){let wt=We[at];le.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,le.__webglColorRenderbuffer[at]);let An=r.convert(wt.format,wt.colorSpace),Ke=r.convert(wt.type),gt=O(wt.internalFormat,An,Ke,wt.colorSpace,F.isXRRenderTarget===!0),nn=Je(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,nn,gt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,le.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(le.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(le.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,A);for(let at=0;at<6;at++)if(A.mipmaps&&A.mipmaps.length>0)for(let wt=0;wt<A.mipmaps.length;wt++)Dt(le.__webglFramebuffer[at][wt],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,wt);else Dt(le.__webglFramebuffer[at],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);y(A)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Nt){for(let at=0,wt=We.length;at<wt;at++){let An=We[at],Ke=n.get(An);t.bindTexture(i.TEXTURE_2D,Ke.__webglTexture),Ot(i.TEXTURE_2D,An),Dt(le.__webglFramebuffer,F,An,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,0),y(An)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let at=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(at=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(at,ye.__webglTexture),Ot(at,A),A.mipmaps&&A.mipmaps.length>0)for(let wt=0;wt<A.mipmaps.length;wt++)Dt(le.__webglFramebuffer[wt],F,A,i.COLOR_ATTACHMENT0,at,wt);else Dt(le.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,at,0);y(A)&&f(at),t.unbindTexture()}F.depthBuffer&&Zt(F)}function Ve(F){let A=F.textures;for(let le=0,ye=A.length;le<ye;le++){let We=A[le];if(y(We)){let be=V(F),Nt=n.get(We).__webglTexture;t.bindTexture(be,Nt),f(be),t.unbindTexture()}}}let tt=[],z=[];function Gt(F){if(F.samples>0){if(At(F)===!1){let A=F.textures,le=F.width,ye=F.height,We=i.COLOR_BUFFER_BIT,be=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(F),at=A.length>1;if(at)for(let wt=0;wt<A.length;wt++)t.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let wt=0;wt<A.length;wt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(We|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(We|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[wt]);let An=n.get(A[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,An,0)}i.blitFramebuffer(0,0,le,ye,0,0,le,ye,We,i.NEAREST),c===!0&&(tt.length=0,z.length=0,tt.push(i.COLOR_ATTACHMENT0+wt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(tt.push(be),z.push(be),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let wt=0;wt<A.length;wt++){t.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[wt]);let An=n.get(A[wt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,An,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Je(F){return Math.min(s.maxSamples,F.samples)}function At(F){let A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ot(F){let A=a.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function an(F,A){let le=F.colorSpace,ye=F.format,We=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||le!==Qa&&le!==Kr&&(On.getTransfer(le)===Zn?(ye!==As||We!==Mr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",le)),A}function St(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(d.width=F.naturalWidth||F.width,d.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(d.width=F.displayWidth,d.height=F.displayHeight):(d.width=F.width,d.height=F.height),d}this.allocateTextureUnit=ve,this.resetTextureUnits=Ue,this.setTexture2D=Z,this.setTexture2DArray=we,this.setTexture3D=Ze,this.setTextureCube=_e,this.rebindTextures=Ft,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=At}function qb(i,e){function t(n,s=Kr){let r,a=On.getTransfer(s);if(n===Mr)return i.UNSIGNED_BYTE;if(n===Kh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$h)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hp)return i.BYTE;if(n===Vp)return i.SHORT;if(n===cl)return i.UNSIGNED_SHORT;if(n===Yh)return i.INT;if(n===Pa)return i.UNSIGNED_INT;if(n===Ks)return i.FLOAT;if(n===Ji)return i.HALF_FLOAT;if(n===Wp)return i.ALPHA;if(n===qp)return i.RGB;if(n===As)return i.RGBA;if(n===Xp)return i.LUMINANCE;if(n===Zp)return i.LUMINANCE_ALPHA;if(n===Ya)return i.DEPTH_COMPONENT;if(n===Ja)return i.DEPTH_STENCIL;if(n===Yp)return i.RED;if(n===Jh)return i.RED_INTEGER;if(n===Kp)return i.RG;if(n===Qh)return i.RG_INTEGER;if(n===jh)return i.RGBA_INTEGER;if(n===Ic||n===Lc||n===Dc||n===Uc)if(a===Zn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ic)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ic)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ef||n===tf||n===nf||n===sf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ef)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rf||n===af||n===of)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rf||n===af)return a===Zn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===of)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lf||n===cf||n===uf||n===hf||n===ff||n===df||n===pf||n===mf||n===gf||n===vf||n===xf||n===_f||n===yf||n===Mf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ff)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===df)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_f)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mf)return a===Zn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===bf||n===Sf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return a===Zn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$p||n===wf||n===Ef||n===Tf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ef)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xb={type:"move"},Bc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _r,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _r,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _r,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(let C of e.hand.values()){let y=t.getJointPose(C,n),f=this._getHandJoint(d,C);y!==null&&(f.matrix.fromArray(y.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=y.radius),f.visible=y!==null}let h=d.joints["index-finger-tip"],v=d.joints["thumb-tip"],_=h.position.distanceTo(v.position),M=.02,E=.005;d.inputState.pinching&&_>M+E?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&_<=M-E&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _r;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yb=`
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

}`,vm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new $i,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:Zb,fragmentShader:Yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gn(new Ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xm=class extends qr{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,d=null,h=null,v=null,_=null,M=null,E=null,C=new vm,y=t.getContextAttributes(),f=null,V=null,O=[],D=[],se=new je,$=null,ee=new us;ee.viewport=new $n;let ce=new us;ce.viewport=new $n;let N=[ee,ce],L=new Ph,K=null,Ue=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(De){let qe=O[De];return qe===void 0&&(qe=new Bc,O[De]=qe),qe.getTargetRaySpace()},this.getControllerGrip=function(De){let qe=O[De];return qe===void 0&&(qe=new Bc,O[De]=qe),qe.getGripSpace()},this.getHand=function(De){let qe=O[De];return qe===void 0&&(qe=new Bc,O[De]=qe),qe.getHandSpace()};function ve(De){let qe=D.indexOf(De.inputSource);if(qe===-1)return;let Dt=O[qe];Dt!==void 0&&(Dt.update(De.inputSource,De.frame,d||a),Dt.dispatchEvent({type:De.type,data:De.inputSource}))}function Re(){s.removeEventListener("select",ve),s.removeEventListener("selectstart",ve),s.removeEventListener("selectend",ve),s.removeEventListener("squeeze",ve),s.removeEventListener("squeezestart",ve),s.removeEventListener("squeezeend",ve),s.removeEventListener("end",Re),s.removeEventListener("inputsourceschange",Z);for(let De=0;De<O.length;De++){let qe=D[De];qe!==null&&(D[De]=null,O[De].disconnect(qe))}K=null,Ue=null,C.reset(),e.setRenderTarget(f),M=null,_=null,v=null,s=null,V=null,Mn.stop(),n.isPresenting=!1,e.setPixelRatio($),e.setSize(se.width,se.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(De){r=De,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(De){o=De,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(De){d=De},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return s},this.setSession=async function(De){if(s=De,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",ve),s.addEventListener("selectstart",ve),s.addEventListener("selectend",ve),s.addEventListener("squeeze",ve),s.addEventListener("squeezestart",ve),s.addEventListener("squeezeend",ve),s.addEventListener("end",Re),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),$=e.getPixelRatio(),e.getSize(se),s.renderState.layers===void 0){let qe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};M=new XRWebGLLayer(s,t,qe),s.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),V=new Si(M.framebufferWidth,M.framebufferHeight,{format:As,type:Mr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let qe=null,Dt=null,rt=null;y.depth&&(rt=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,qe=y.stencil?Ja:Ya,Dt=y.stencil?oo:Pa);let Kt={colorFormat:t.RGBA8,depthFormat:rt,scaleFactor:r};v=new XRWebGLBinding(s,t),_=v.createProjectionLayer(Kt),s.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),V=new Si(_.textureWidth,_.textureHeight,{format:As,type:Mr,depthTexture:new pc(_.textureWidth,_.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,qe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}V.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await s.requestReferenceSpace(o),Mn.setContext(s),Mn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function Z(De){for(let qe=0;qe<De.removed.length;qe++){let Dt=De.removed[qe],rt=D.indexOf(Dt);rt>=0&&(D[rt]=null,O[rt].disconnect(Dt))}for(let qe=0;qe<De.added.length;qe++){let Dt=De.added[qe],rt=D.indexOf(Dt);if(rt===-1){for(let Zt=0;Zt<O.length;Zt++)if(Zt>=D.length){D.push(Dt),rt=Zt;break}else if(D[Zt]===null){D[Zt]=Dt,rt=Zt;break}if(rt===-1)break}let Kt=O[rt];Kt&&Kt.connect(Dt)}}let we=new ie,Ze=new ie;function _e(De,qe,Dt){we.setFromMatrixPosition(qe.matrixWorld),Ze.setFromMatrixPosition(Dt.matrixWorld);let rt=we.distanceTo(Ze),Kt=qe.projectionMatrix.elements,Zt=Dt.projectionMatrix.elements,Ft=Kt[14]/(Kt[10]-1),bn=Kt[14]/(Kt[10]+1),Ve=(Kt[9]+1)/Kt[5],tt=(Kt[9]-1)/Kt[5],z=(Kt[8]-1)/Kt[0],Gt=(Zt[8]+1)/Zt[0],Je=Ft*z,At=Ft*Gt,ot=rt/(-z+Gt),an=ot*-z;if(qe.matrixWorld.decompose(De.position,De.quaternion,De.scale),De.translateX(an),De.translateZ(ot),De.matrixWorld.compose(De.position,De.quaternion,De.scale),De.matrixWorldInverse.copy(De.matrixWorld).invert(),Kt[10]===-1)De.projectionMatrix.copy(qe.projectionMatrix),De.projectionMatrixInverse.copy(qe.projectionMatrixInverse);else{let St=Ft+ot,F=bn+ot,A=Je-an,le=At+(rt-an),ye=Ve*bn/F*St,We=tt*bn/F*St;De.projectionMatrix.makePerspective(A,le,ye,We,St,F),De.projectionMatrixInverse.copy(De.projectionMatrix).invert()}}function st(De,qe){qe===null?De.matrixWorld.copy(De.matrix):De.matrixWorld.multiplyMatrices(qe.matrixWorld,De.matrix),De.matrixWorldInverse.copy(De.matrixWorld).invert()}this.updateCamera=function(De){if(s===null)return;let qe=De.near,Dt=De.far;C.texture!==null&&(C.depthNear>0&&(qe=C.depthNear),C.depthFar>0&&(Dt=C.depthFar)),L.near=ce.near=ee.near=qe,L.far=ce.far=ee.far=Dt,(K!==L.near||Ue!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),K=L.near,Ue=L.far),ee.layers.mask=De.layers.mask|2,ce.layers.mask=De.layers.mask|4,L.layers.mask=ee.layers.mask|ce.layers.mask;let rt=De.parent,Kt=L.cameras;st(L,rt);for(let Zt=0;Zt<Kt.length;Zt++)st(Kt[Zt],rt);Kt.length===2?_e(L,ee,ce):L.projectionMatrix.copy(ee.projectionMatrix),Be(De,L,rt)};function Be(De,qe,Dt){Dt===null?De.matrix.copy(qe.matrixWorld):(De.matrix.copy(Dt.matrixWorld),De.matrix.invert(),De.matrix.multiply(qe.matrixWorld)),De.matrix.decompose(De.position,De.quaternion,De.scale),De.updateMatrixWorld(!0),De.projectionMatrix.copy(qe.projectionMatrix),De.projectionMatrixInverse.copy(qe.projectionMatrixInverse),De.isPerspectiveCamera&&(De.fov=sh*2*Math.atan(1/De.projectionMatrix.elements[5]),De.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(_===null&&M===null))return c},this.setFoveation=function(De){c=De,_!==null&&(_.fixedFoveation=De),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=De)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(L)};let Tt=null;function Ot(De,qe){if(h=qe.getViewerPose(d||a),E=qe,h!==null){let Dt=h.views;M!==null&&(e.setRenderTargetFramebuffer(V,M.framebuffer),e.setRenderTarget(V));let rt=!1;Dt.length!==L.cameras.length&&(L.cameras.length=0,rt=!0);for(let Zt=0;Zt<Dt.length;Zt++){let Ft=Dt[Zt],bn=null;if(M!==null)bn=M.getViewport(Ft);else{let tt=v.getViewSubImage(_,Ft);bn=tt.viewport,Zt===0&&(e.setRenderTargetTextures(V,tt.colorTexture,_.ignoreDepthValues?void 0:tt.depthStencilTexture),e.setRenderTarget(V))}let Ve=N[Zt];Ve===void 0&&(Ve=new us,Ve.layers.enable(Zt),Ve.viewport=new $n,N[Zt]=Ve),Ve.matrix.fromArray(Ft.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ft.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(bn.x,bn.y,bn.width,bn.height),Zt===0&&(L.matrix.copy(Ve.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),rt===!0&&L.cameras.push(Ve)}let Kt=s.enabledFeatures;if(Kt&&Kt.includes("depth-sensing")){let Zt=v.getDepthInformation(Dt[0]);Zt&&Zt.isValid&&Zt.texture&&C.init(e,Zt,s.renderState)}}for(let Dt=0;Dt<O.length;Dt++){let rt=D[Dt],Kt=O[Dt];rt!==null&&Kt!==void 0&&Kt.update(rt,qe,d||a)}Tt&&Tt(De,qe),qe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:qe}),E=null}let Mn=new Fv;Mn.setAnimationLoop(Ot),this.setAnimationLoop=function(De){Tt=De},this.dispose=function(){}}},ho=new Zs,Kb=new hi;function $b(i,e){function t(y,f){y.matrixAutoUpdate===!0&&y.updateMatrix(),f.value.copy(y.matrix)}function n(y,f){f.color.getRGB(y.fogColor.value,em(i)),f.isFog?(y.fogNear.value=f.near,y.fogFar.value=f.far):f.isFogExp2&&(y.fogDensity.value=f.density)}function s(y,f,V,O,D){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(y,f):f.isMeshToonMaterial?(r(y,f),v(y,f)):f.isMeshPhongMaterial?(r(y,f),h(y,f)):f.isMeshStandardMaterial?(r(y,f),_(y,f),f.isMeshPhysicalMaterial&&M(y,f,D)):f.isMeshMatcapMaterial?(r(y,f),E(y,f)):f.isMeshDepthMaterial?r(y,f):f.isMeshDistanceMaterial?(r(y,f),C(y,f)):f.isMeshNormalMaterial?r(y,f):f.isLineBasicMaterial?(a(y,f),f.isLineDashedMaterial&&o(y,f)):f.isPointsMaterial?c(y,f,V,O):f.isSpriteMaterial?d(y,f):f.isShadowMaterial?(y.color.value.copy(f.color),y.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(y,f){y.opacity.value=f.opacity,f.color&&y.diffuse.value.copy(f.color),f.emissive&&y.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(y.map.value=f.map,t(f.map,y.mapTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.bumpMap&&(y.bumpMap.value=f.bumpMap,t(f.bumpMap,y.bumpMapTransform),y.bumpScale.value=f.bumpScale,f.side===Bi&&(y.bumpScale.value*=-1)),f.normalMap&&(y.normalMap.value=f.normalMap,t(f.normalMap,y.normalMapTransform),y.normalScale.value.copy(f.normalScale),f.side===Bi&&y.normalScale.value.negate()),f.displacementMap&&(y.displacementMap.value=f.displacementMap,t(f.displacementMap,y.displacementMapTransform),y.displacementScale.value=f.displacementScale,y.displacementBias.value=f.displacementBias),f.emissiveMap&&(y.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,y.emissiveMapTransform)),f.specularMap&&(y.specularMap.value=f.specularMap,t(f.specularMap,y.specularMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest);let V=e.get(f),O=V.envMap,D=V.envMapRotation;O&&(y.envMap.value=O,ho.copy(D),ho.x*=-1,ho.y*=-1,ho.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(ho.y*=-1,ho.z*=-1),y.envMapRotation.value.setFromMatrix4(Kb.makeRotationFromEuler(ho)),y.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=f.reflectivity,y.ior.value=f.ior,y.refractionRatio.value=f.refractionRatio),f.lightMap&&(y.lightMap.value=f.lightMap,y.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,y.lightMapTransform)),f.aoMap&&(y.aoMap.value=f.aoMap,y.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,y.aoMapTransform))}function a(y,f){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,f.map&&(y.map.value=f.map,t(f.map,y.mapTransform))}function o(y,f){y.dashSize.value=f.dashSize,y.totalSize.value=f.dashSize+f.gapSize,y.scale.value=f.scale}function c(y,f,V,O){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,y.size.value=f.size*V,y.scale.value=O*.5,f.map&&(y.map.value=f.map,t(f.map,y.uvTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest)}function d(y,f){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,y.rotation.value=f.rotation,f.map&&(y.map.value=f.map,t(f.map,y.mapTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest)}function h(y,f){y.specular.value.copy(f.specular),y.shininess.value=Math.max(f.shininess,1e-4)}function v(y,f){f.gradientMap&&(y.gradientMap.value=f.gradientMap)}function _(y,f){y.metalness.value=f.metalness,f.metalnessMap&&(y.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,y.metalnessMapTransform)),y.roughness.value=f.roughness,f.roughnessMap&&(y.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,y.roughnessMapTransform)),f.envMap&&(y.envMapIntensity.value=f.envMapIntensity)}function M(y,f,V){y.ior.value=f.ior,f.sheen>0&&(y.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),y.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(y.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,y.sheenColorMapTransform)),f.sheenRoughnessMap&&(y.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,y.sheenRoughnessMapTransform))),f.clearcoat>0&&(y.clearcoat.value=f.clearcoat,y.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(y.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,y.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(y.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Bi&&y.clearcoatNormalScale.value.negate())),f.dispersion>0&&(y.dispersion.value=f.dispersion),f.iridescence>0&&(y.iridescence.value=f.iridescence,y.iridescenceIOR.value=f.iridescenceIOR,y.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(y.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,y.iridescenceMapTransform)),f.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),f.transmission>0&&(y.transmission.value=f.transmission,y.transmissionSamplerMap.value=V.texture,y.transmissionSamplerSize.value.set(V.width,V.height),f.transmissionMap&&(y.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,y.transmissionMapTransform)),y.thickness.value=f.thickness,f.thicknessMap&&(y.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=f.attenuationDistance,y.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(y.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(y.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=f.specularIntensity,y.specularColor.value.copy(f.specularColor),f.specularColorMap&&(y.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,y.specularColorMapTransform)),f.specularIntensityMap&&(y.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,f){f.matcap&&(y.matcap.value=f.matcap)}function C(y,f){let V=e.get(f).light;y.referencePosition.value.setFromMatrixPosition(V.matrixWorld),y.nearDistance.value=V.shadow.camera.near,y.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(V,O){let D=O.program;n.uniformBlockBinding(V,D)}function d(V,O){let D=s[V.id];D===void 0&&(E(V),D=h(V),s[V.id]=D,V.addEventListener("dispose",y));let se=O.program;n.updateUBOMapping(V,se);let $=e.render.frame;r[V.id]!==$&&(_(V),r[V.id]=$)}function h(V){let O=v();V.__bindingPointIndex=O;let D=i.createBuffer(),se=V.__size,$=V.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,se,$),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,O,D),D}function v(){for(let V=0;V<o;V++)if(a.indexOf(V)===-1)return a.push(V),V;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(V){let O=s[V.id],D=V.uniforms,se=V.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let $=0,ee=D.length;$<ee;$++){let ce=Array.isArray(D[$])?D[$]:[D[$]];for(let N=0,L=ce.length;N<L;N++){let K=ce[N];if(M(K,$,N,se)===!0){let Ue=K.__offset,ve=Array.isArray(K.value)?K.value:[K.value],Re=0;for(let Z=0;Z<ve.length;Z++){let we=ve[Z],Ze=C(we);typeof we=="number"||typeof we=="boolean"?(K.__data[0]=we,i.bufferSubData(i.UNIFORM_BUFFER,Ue+Re,K.__data)):we.isMatrix3?(K.__data[0]=we.elements[0],K.__data[1]=we.elements[1],K.__data[2]=we.elements[2],K.__data[3]=0,K.__data[4]=we.elements[3],K.__data[5]=we.elements[4],K.__data[6]=we.elements[5],K.__data[7]=0,K.__data[8]=we.elements[6],K.__data[9]=we.elements[7],K.__data[10]=we.elements[8],K.__data[11]=0):(we.toArray(K.__data,Re),Re+=Ze.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Ue,K.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function M(V,O,D,se){let $=V.value,ee=O+"_"+D;if(se[ee]===void 0)return typeof $=="number"||typeof $=="boolean"?se[ee]=$:se[ee]=$.clone(),!0;{let ce=se[ee];if(typeof $=="number"||typeof $=="boolean"){if(ce!==$)return se[ee]=$,!0}else if(ce.equals($)===!1)return ce.copy($),!0}return!1}function E(V){let O=V.uniforms,D=0,se=16;for(let ee=0,ce=O.length;ee<ce;ee++){let N=Array.isArray(O[ee])?O[ee]:[O[ee]];for(let L=0,K=N.length;L<K;L++){let Ue=N[L],ve=Array.isArray(Ue.value)?Ue.value:[Ue.value];for(let Re=0,Z=ve.length;Re<Z;Re++){let we=ve[Re],Ze=C(we),_e=D%se,st=_e%Ze.boundary,Be=_e+st;D+=st,Be!==0&&se-Be<Ze.storage&&(D+=se-Be),Ue.__data=new Float32Array(Ze.storage/Float32Array.BYTES_PER_ELEMENT),Ue.__offset=D,D+=Ze.storage}}}let $=D%se;return $>0&&(D+=se-$),V.__size=D,V.__cache={},this}function C(V){let O={boundary:0,storage:0};return typeof V=="number"||typeof V=="boolean"?(O.boundary=4,O.storage=4):V.isVector2?(O.boundary=8,O.storage=8):V.isVector3||V.isColor?(O.boundary=16,O.storage=12):V.isVector4?(O.boundary=16,O.storage=16):V.isMatrix3?(O.boundary=48,O.storage=48):V.isMatrix4?(O.boundary=64,O.storage=64):V.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",V),O}function y(V){let O=V.target;O.removeEventListener("dispose",y);let D=a.indexOf(O.__bindingPointIndex);a.splice(D,1),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function f(){for(let V in s)i.deleteBuffer(s[V]);a=[],s={},r={}}return{bind:c,update:d,dispose:f}}var Lf=class{constructor(e={}){let{canvas:t=iv(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=a;let E=new Uint32Array(4),C=new Int32Array(4),y=null,f=null,V=[],O=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pi,this.toneMapping=lr,this.toneMappingExposure=1;let D=this,se=!1,$=0,ee=0,ce=null,N=-1,L=null,K=new $n,Ue=new $n,ve=null,Re=new mn(0),Z=0,we=t.width,Ze=t.height,_e=1,st=null,Be=null,Tt=new $n(0,0,we,Ze),Ot=new $n(0,0,we,Ze),Mn=!1,De=new dc,qe=!1,Dt=!1,rt=new hi,Kt=new hi,Zt=new ie,Ft=new $n,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function tt(){return ce===null?_e:1}let z=n;function Gt(P,Y){return t.getContext(P,Y)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:h,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Mt,!1),z===null){let Y="webgl2";if(z=Gt(Y,P),z===null)throw Gt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Je,At,ot,an,St,F,A,le,ye,We,be,Nt,at,wt,An,Ke,gt,nn,ln,Ct,cn,un,Rn,te;function xt(){Je=new pM(z),Je.init(),un=new qb(z,Je),At=new lM(z,Je,e,un),ot=new Gb(z,Je),At.reverseDepthBuffer&&_&&ot.buffers.depth.setReversed(!0),an=new vM(z),St=new Pb,F=new Wb(z,Je,ot,St,At,un,an),A=new uM(D),le=new dM(D),ye=new w_(z),Rn=new aM(z,ye),We=new mM(z,ye,an,Rn),be=new _M(z,We,ye,an),ln=new xM(z,At,F),Ke=new cM(St),Nt=new Cb(D,A,le,Je,At,Rn,Ke),at=new $b(D,St),wt=new Lb,An=new Ob(Je),nn=new rM(D,A,le,ot,be,M,c),gt=new Hb(D,be,At),te=new Jb(z,an,At,ot),Ct=new oM(z,Je,an),cn=new gM(z,Je,an),an.programs=Nt.programs,D.capabilities=At,D.extensions=Je,D.properties=St,D.renderLists=wt,D.shadowMap=gt,D.state=ot,D.info=an}xt();let Ee=new xm(D,z);this.xr=Ee,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=Je.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Je.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(P){P!==void 0&&(_e=P,this.setSize(we,Ze,!1))},this.getSize=function(P){return P.set(we,Ze)},this.setSize=function(P,Y,pe=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}we=P,Ze=Y,t.width=Math.floor(P*_e),t.height=Math.floor(Y*_e),pe===!0&&(t.style.width=P+"px",t.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(we*_e,Ze*_e).floor()},this.setDrawingBufferSize=function(P,Y,pe){we=P,Ze=Y,_e=pe,t.width=Math.floor(P*pe),t.height=Math.floor(Y*pe),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(K)},this.getViewport=function(P){return P.copy(Tt)},this.setViewport=function(P,Y,pe,xe){P.isVector4?Tt.set(P.x,P.y,P.z,P.w):Tt.set(P,Y,pe,xe),ot.viewport(K.copy(Tt).multiplyScalar(_e).round())},this.getScissor=function(P){return P.copy(Ot)},this.setScissor=function(P,Y,pe,xe){P.isVector4?Ot.set(P.x,P.y,P.z,P.w):Ot.set(P,Y,pe,xe),ot.scissor(Ue.copy(Ot).multiplyScalar(_e).round())},this.getScissorTest=function(){return Mn},this.setScissorTest=function(P){ot.setScissorTest(Mn=P)},this.setOpaqueSort=function(P){st=P},this.setTransparentSort=function(P){Be=P},this.getClearColor=function(P){return P.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor.apply(nn,arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha.apply(nn,arguments)},this.clear=function(P=!0,Y=!0,pe=!0){let xe=0;if(P){let oe=!1;if(ce!==null){let Xe=ce.texture.format;oe=Xe===jh||Xe===Qh||Xe===Jh}if(oe){let Xe=ce.texture.type,ut=Xe===Mr||Xe===Pa||Xe===cl||Xe===oo||Xe===Kh||Xe===$h,$e=nn.getClearColor(),Oe=nn.getClearAlpha(),Fe=$e.r,en=$e.g,bt=$e.b;ut?(E[0]=Fe,E[1]=en,E[2]=bt,E[3]=Oe,z.clearBufferuiv(z.COLOR,0,E)):(C[0]=Fe,C[1]=en,C[2]=bt,C[3]=Oe,z.clearBufferiv(z.COLOR,0,C))}else xe|=z.COLOR_BUFFER_BIT}Y&&(xe|=z.DEPTH_BUFFER_BIT),pe&&(xe|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Mt,!1),nn.dispose(),wt.dispose(),An.dispose(),St.dispose(),A.dispose(),le.dispose(),be.dispose(),Rn.dispose(),te.dispose(),Nt.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",vl),Ee.removeEventListener("sessionend",xl),cr.stop()};function He(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),se=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),se=!1;let P=an.autoReset,Y=gt.enabled,pe=gt.autoUpdate,xe=gt.needsUpdate,oe=gt.type;xt(),an.autoReset=P,gt.enabled=Y,gt.autoUpdate=pe,gt.needsUpdate=xe,gt.type=oe}function Mt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function dn(P){let Y=P.target;Y.removeEventListener("dispose",dn),Nn(Y)}function Nn(P){Jn(P),St.remove(P)}function Jn(P){let Y=St.get(P).programs;Y!==void 0&&(Y.forEach(function(pe){Nt.releaseProgram(pe)}),P.isShaderMaterial&&Nt.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,pe,xe,oe,Xe){Y===null&&(Y=bn);let ut=oe.isMesh&&oe.matrixWorld.determinant()<0,$e=yl(P,Y,pe,xe,oe);ot.setMaterial(xe,ut);let Oe=pe.index,Fe=1;if(xe.wireframe===!0){if(Oe=We.getWireframeAttribute(pe),Oe===void 0)return;Fe=2}let en=pe.drawRange,bt=pe.attributes.position,on=en.start*Fe,Un=(en.start+en.count)*Fe;Xe!==null&&(on=Math.max(on,Xe.start*Fe),Un=Math.min(Un,(Xe.start+Xe.count)*Fe)),Oe!==null?(on=Math.max(on,0),Un=Math.min(Un,Oe.count)):bt!=null&&(on=Math.max(on,0),Un=Math.min(Un,bt.count));let ri=Un-on;if(ri<0||ri===1/0)return;Rn.setup(oe,xe,$e,pe,Oe);let Qn,Bn=Ct;if(Oe!==null&&(Qn=ye.get(Oe),Bn=cn,Bn.setIndex(Qn)),oe.isMesh)xe.wireframe===!0?(ot.setLineWidth(xe.wireframeLinewidth*tt()),Bn.setMode(z.LINES)):Bn.setMode(z.TRIANGLES);else if(oe.isLine){let qt=xe.linewidth;qt===void 0&&(qt=1),ot.setLineWidth(qt*tt()),oe.isLineSegments?Bn.setMode(z.LINES):oe.isLineLoop?Bn.setMode(z.LINE_LOOP):Bn.setMode(z.LINE_STRIP)}else oe.isPoints?Bn.setMode(z.POINTS):oe.isSprite&&Bn.setMode(z.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Bn.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(Je.get("WEBGL_multi_draw"))Bn.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let qt=oe._multiDrawStarts,ii=oe._multiDrawCounts,Wn=oe._multiDrawCount,Os=Oe?ye.get(Oe).bytesPerElement:1,Da=St.get(xe).currentProgram.getUniforms();for(let Ei=0;Ei<Wn;Ei++)Da.setValue(z,"_gl_DrawID",Ei),Bn.render(qt[Ei]/Os,ii[Ei])}else if(oe.isInstancedMesh)Bn.renderInstances(on,ri,oe.count);else if(pe.isInstancedBufferGeometry){let qt=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,ii=Math.min(pe.instanceCount,qt);Bn.renderInstances(on,ri,ii)}else Bn.render(on,ri)};function Pt(P,Y,pe){P.transparent===!0&&P.side===Oi&&P.forceSinglePass===!1?(P.side=Bi,P.needsUpdate=!0,wr(P,Y,pe),P.side=ar,P.needsUpdate=!0,wr(P,Y,pe),P.side=Oi):wr(P,Y,pe)}this.compile=function(P,Y,pe=null){pe===null&&(pe=P),f=An.get(pe),f.init(Y),O.push(f),pe.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Y.layers)&&(f.pushLight(oe),oe.castShadow&&f.pushShadow(oe))}),P!==pe&&P.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Y.layers)&&(f.pushLight(oe),oe.castShadow&&f.pushShadow(oe))}),f.setupLights();let xe=new Set;return P.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Xe=oe.material;if(Xe)if(Array.isArray(Xe))for(let ut=0;ut<Xe.length;ut++){let $e=Xe[ut];Pt($e,pe,oe),xe.add($e)}else Pt(Xe,pe,oe),xe.add(Xe)}),O.pop(),f=null,xe},this.compileAsync=function(P,Y,pe=null){let xe=this.compile(P,Y,pe);return new Promise(oe=>{function Xe(){if(xe.forEach(function(ut){St.get(ut).currentProgram.isReady()&&xe.delete(ut)}),xe.size===0){oe(P);return}setTimeout(Xe,10)}Je.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let wi=null;function is(P){wi&&wi(P)}function vl(){cr.stop()}function xl(){cr.start()}let cr=new Fv;cr.setAnimationLoop(is),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(P){wi=P,Ee.setAnimationLoop(P),P===null?cr.stop():cr.start()},Ee.addEventListener("sessionstart",vl),Ee.addEventListener("sessionend",xl),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(se===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(Y),Y=Ee.getCamera()),P.isScene===!0&&P.onBeforeRender(D,P,Y,ce),f=An.get(P,O.length),f.init(Y),O.push(f),Kt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),De.setFromProjectionMatrix(Kt),Dt=this.localClippingEnabled,qe=Ke.init(this.clippingPlanes,Dt),y=wt.get(P,V.length),y.init(),V.push(y),Ee.enabled===!0&&Ee.isPresenting===!0){let Xe=D.xr.getDepthSensingMesh();Xe!==null&&Rs(Xe,Y,-1/0,D.sortObjects)}Rs(P,Y,0,D.sortObjects),y.finish(),D.sortObjects===!0&&y.sort(st,Be),Ve=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Ve&&nn.addToRenderList(y,P),this.info.render.frame++,qe===!0&&Ke.beginShadows();let pe=f.state.shadowsArray;gt.render(pe,P,Y),qe===!0&&Ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let xe=y.opaque,oe=y.transmissive;if(f.setupLights(),Y.isArrayCamera){let Xe=Y.cameras;if(oe.length>0)for(let ut=0,$e=Xe.length;ut<$e;ut++){let Oe=Xe[ut];mo(xe,oe,P,Oe)}Ve&&nn.render(P);for(let ut=0,$e=Xe.length;ut<$e;ut++){let Oe=Xe[ut];_l(y,P,Oe,Oe.viewport)}}else oe.length>0&&mo(xe,oe,P,Y),Ve&&nn.render(P),_l(y,P,Y);ce!==null&&(F.updateMultisampleRenderTarget(ce),F.updateRenderTargetMipmap(ce)),P.isScene===!0&&P.onAfterRender(D,P,Y),Rn.resetDefaultState(),N=-1,L=null,O.pop(),O.length>0?(f=O[O.length-1],qe===!0&&Ke.setGlobalState(D.clippingPlanes,f.state.camera)):f=null,V.pop(),V.length>0?y=V[V.length-1]:y=null};function Rs(P,Y,pe,xe){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)pe=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||De.intersectsSprite(P)){xe&&Ft.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Kt);let ut=be.update(P),$e=P.material;$e.visible&&y.push(P,ut,$e,pe,Ft.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||De.intersectsObject(P))){let ut=be.update(P),$e=P.material;if(xe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ft.copy(P.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ft.copy(ut.boundingSphere.center)),Ft.applyMatrix4(P.matrixWorld).applyMatrix4(Kt)),Array.isArray($e)){let Oe=ut.groups;for(let Fe=0,en=Oe.length;Fe<en;Fe++){let bt=Oe[Fe],on=$e[bt.materialIndex];on&&on.visible&&y.push(P,ut,on,pe,Ft.z,bt)}}else $e.visible&&y.push(P,ut,$e,pe,Ft.z,null)}}let Xe=P.children;for(let ut=0,$e=Xe.length;ut<$e;ut++)Rs(Xe[ut],Y,pe,xe)}function _l(P,Y,pe,xe){let oe=P.opaque,Xe=P.transmissive,ut=P.transparent;f.setupLightsView(pe),qe===!0&&Ke.setGlobalState(D.clippingPlanes,pe),xe&&ot.viewport(K.copy(xe)),oe.length>0&&ur(oe,Y,pe),Xe.length>0&&ur(Xe,Y,pe),ut.length>0&&ur(ut,Y,pe),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function mo(P,Y,pe,xe){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[xe.id]===void 0&&(f.state.transmissionRenderTarget[xe.id]=new Si(1,1,{generateMipmaps:!0,type:Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float")?Ji:Mr,minFilter:Ca,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:On.workingColorSpace}));let Xe=f.state.transmissionRenderTarget[xe.id],ut=xe.viewport||K;Xe.setSize(ut.z,ut.w);let $e=D.getRenderTarget();D.setRenderTarget(Xe),D.getClearColor(Re),Z=D.getClearAlpha(),Z<1&&D.setClearColor(16777215,.5),D.clear(),Ve&&nn.render(pe);let Oe=D.toneMapping;D.toneMapping=lr;let Fe=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),f.setupLightsView(xe),qe===!0&&Ke.setGlobalState(D.clippingPlanes,xe),ur(P,pe,xe),F.updateMultisampleRenderTarget(Xe),F.updateRenderTargetMipmap(Xe),Je.has("WEBGL_multisampled_render_to_texture")===!1){let en=!1;for(let bt=0,on=Y.length;bt<on;bt++){let Un=Y[bt],ri=Un.object,Qn=Un.geometry,Bn=Un.material,qt=Un.group;if(Bn.side===Oi&&ri.layers.test(xe.layers)){let ii=Bn.side;Bn.side=Bi,Bn.needsUpdate=!0,Jr(ri,pe,xe,Qn,Bn,qt),Bn.side=ii,Bn.needsUpdate=!0,en=!0}}en===!0&&(F.updateMultisampleRenderTarget(Xe),F.updateRenderTargetMipmap(Xe))}D.setRenderTarget($e),D.setClearColor(Re,Z),Fe!==void 0&&(xe.viewport=Fe),D.toneMapping=Oe}function ur(P,Y,pe){let xe=Y.isScene===!0?Y.overrideMaterial:null;for(let oe=0,Xe=P.length;oe<Xe;oe++){let ut=P[oe],$e=ut.object,Oe=ut.geometry,Fe=xe===null?ut.material:xe,en=ut.group;$e.layers.test(pe.layers)&&Jr($e,Y,pe,Oe,Fe,en)}}function Jr(P,Y,pe,xe,oe,Xe){P.onBeforeRender(D,Y,pe,xe,oe,Xe),P.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),oe.onBeforeRender(D,Y,pe,xe,P,Xe),oe.transparent===!0&&oe.side===Oi&&oe.forceSinglePass===!1?(oe.side=Bi,oe.needsUpdate=!0,D.renderBufferDirect(pe,Y,xe,oe,P,Xe),oe.side=ar,oe.needsUpdate=!0,D.renderBufferDirect(pe,Y,xe,oe,P,Xe),oe.side=Oi):D.renderBufferDirect(pe,Y,xe,oe,P,Xe),P.onAfterRender(D,Y,pe,xe,oe,Xe)}function wr(P,Y,pe){Y.isScene!==!0&&(Y=bn);let xe=St.get(P),oe=f.state.lights,Xe=f.state.shadowsArray,ut=oe.state.version,$e=Nt.getParameters(P,oe.state,Xe,Y,pe),Oe=Nt.getProgramCacheKey($e),Fe=xe.programs;xe.environment=P.isMeshStandardMaterial?Y.environment:null,xe.fog=Y.fog,xe.envMap=(P.isMeshStandardMaterial?le:A).get(P.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,Fe===void 0&&(P.addEventListener("dispose",dn),Fe=new Map,xe.programs=Fe);let en=Fe.get(Oe);if(en!==void 0){if(xe.currentProgram===en&&xe.lightsStateVersion===ut)return La(P,$e),en}else $e.uniforms=Nt.getUniforms(P),P.onBeforeCompile($e,D),en=Nt.acquireProgram($e,Oe),Fe.set(Oe,en),xe.uniforms=$e.uniforms;let bt=xe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(bt.clippingPlanes=Ke.uniform),La(P,$e),xe.needsLights=Ml(P),xe.lightsStateVersion=ut,xe.needsLights&&(bt.ambientLightColor.value=oe.state.ambient,bt.lightProbe.value=oe.state.probe,bt.directionalLights.value=oe.state.directional,bt.directionalLightShadows.value=oe.state.directionalShadow,bt.spotLights.value=oe.state.spot,bt.spotLightShadows.value=oe.state.spotShadow,bt.rectAreaLights.value=oe.state.rectArea,bt.ltc_1.value=oe.state.rectAreaLTC1,bt.ltc_2.value=oe.state.rectAreaLTC2,bt.pointLights.value=oe.state.point,bt.pointLightShadows.value=oe.state.pointShadow,bt.hemisphereLights.value=oe.state.hemi,bt.directionalShadowMap.value=oe.state.directionalShadowMap,bt.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,bt.spotShadowMap.value=oe.state.spotShadowMap,bt.spotLightMatrix.value=oe.state.spotLightMatrix,bt.spotLightMap.value=oe.state.spotLightMap,bt.pointShadowMap.value=oe.state.pointShadowMap,bt.pointShadowMatrix.value=oe.state.pointShadowMatrix),xe.currentProgram=en,xe.uniformsList=null,en}function Ia(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=dl.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function La(P,Y){let pe=St.get(P);pe.outputColorSpace=Y.outputColorSpace,pe.batching=Y.batching,pe.batchingColor=Y.batchingColor,pe.instancing=Y.instancing,pe.instancingColor=Y.instancingColor,pe.instancingMorph=Y.instancingMorph,pe.skinning=Y.skinning,pe.morphTargets=Y.morphTargets,pe.morphNormals=Y.morphNormals,pe.morphColors=Y.morphColors,pe.morphTargetsCount=Y.morphTargetsCount,pe.numClippingPlanes=Y.numClippingPlanes,pe.numIntersection=Y.numClipIntersection,pe.vertexAlphas=Y.vertexAlphas,pe.vertexTangents=Y.vertexTangents,pe.toneMapping=Y.toneMapping}function yl(P,Y,pe,xe,oe){Y.isScene!==!0&&(Y=bn),F.resetTextureUnits();let Xe=Y.fog,ut=xe.isMeshStandardMaterial?Y.environment:null,$e=ce===null?D.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Qa,Oe=(xe.isMeshStandardMaterial?le:A).get(xe.envMap||ut),Fe=xe.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,en=!!pe.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),bt=!!pe.morphAttributes.position,on=!!pe.morphAttributes.normal,Un=!!pe.morphAttributes.color,ri=lr;xe.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ri=D.toneMapping);let Qn=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Bn=Qn!==void 0?Qn.length:0,qt=St.get(xe),ii=f.state.lights;if(qe===!0&&(Dt===!0||P!==L)){let ci=P===L&&xe.id===N;Ke.setState(xe,P,ci)}let Wn=!1;xe.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==ii.state.version||qt.outputColorSpace!==$e||oe.isBatchedMesh&&qt.batching===!1||!oe.isBatchedMesh&&qt.batching===!0||oe.isBatchedMesh&&qt.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&qt.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&qt.instancing===!1||!oe.isInstancedMesh&&qt.instancing===!0||oe.isSkinnedMesh&&qt.skinning===!1||!oe.isSkinnedMesh&&qt.skinning===!0||oe.isInstancedMesh&&qt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&qt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&qt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&qt.instancingMorph===!1&&oe.morphTexture!==null||qt.envMap!==Oe||xe.fog===!0&&qt.fog!==Xe||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Ke.numPlanes||qt.numIntersection!==Ke.numIntersection)||qt.vertexAlphas!==Fe||qt.vertexTangents!==en||qt.morphTargets!==bt||qt.morphNormals!==on||qt.morphColors!==Un||qt.toneMapping!==ri||qt.morphTargetsCount!==Bn)&&(Wn=!0):(Wn=!0,qt.__version=xe.version);let Os=qt.currentProgram;Wn===!0&&(Os=wr(xe,Y,oe));let Da=!1,Ei=!1,Qr=!1,Fn=Os.getUniforms(),mi=qt.uniforms;if(ot.useProgram(Os.program)&&(Da=!0,Ei=!0,Qr=!0),xe.id!==N&&(N=xe.id,Ei=!0),Da||L!==P){ot.buffers.depth.getReversed()?(rt.copy(P.projectionMatrix),rv(rt),av(rt),Fn.setValue(z,"projectionMatrix",rt)):Fn.setValue(z,"projectionMatrix",P.projectionMatrix),Fn.setValue(z,"viewMatrix",P.matrixWorldInverse);let ss=Fn.map.cameraPosition;ss!==void 0&&ss.setValue(z,Zt.setFromMatrixPosition(P.matrixWorld)),At.logarithmicDepthBuffer&&Fn.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&Fn.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),L!==P&&(L=P,Ei=!0,Qr=!0)}if(oe.isSkinnedMesh){Fn.setOptional(z,oe,"bindMatrix"),Fn.setOptional(z,oe,"bindMatrixInverse");let ci=oe.skeleton;ci&&(ci.boneTexture===null&&ci.computeBoneTexture(),Fn.setValue(z,"boneTexture",ci.boneTexture,F))}oe.isBatchedMesh&&(Fn.setOptional(z,oe,"batchingTexture"),Fn.setValue(z,"batchingTexture",oe._matricesTexture,F),Fn.setOptional(z,oe,"batchingIdTexture"),Fn.setValue(z,"batchingIdTexture",oe._indirectTexture,F),Fn.setOptional(z,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Fn.setValue(z,"batchingColorTexture",oe._colorsTexture,F));let gi=pe.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&ln.update(oe,pe,Os),(Ei||qt.receiveShadow!==oe.receiveShadow)&&(qt.receiveShadow=oe.receiveShadow,Fn.setValue(z,"receiveShadow",oe.receiveShadow)),xe.isMeshGouraudMaterial&&xe.envMap!==null&&(mi.envMap.value=Oe,mi.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),xe.isMeshStandardMaterial&&xe.envMap===null&&Y.environment!==null&&(mi.envMapIntensity.value=Y.environmentIntensity),Ei&&(Fn.setValue(z,"toneMappingExposure",D.toneMappingExposure),qt.needsLights&&zc(mi,Qr),Xe&&xe.fog===!0&&at.refreshFogUniforms(mi,Xe),at.refreshMaterialUniforms(mi,xe,_e,Ze,f.state.transmissionRenderTarget[P.id]),dl.upload(z,Ia(qt),mi,F)),xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(dl.upload(z,Ia(qt),mi,F),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&Fn.setValue(z,"center",oe.center),Fn.setValue(z,"modelViewMatrix",oe.modelViewMatrix),Fn.setValue(z,"normalMatrix",oe.normalMatrix),Fn.setValue(z,"modelMatrix",oe.matrixWorld),xe.isShaderMaterial||xe.isRawShaderMaterial){let ci=xe.uniformsGroups;for(let ss=0,go=ci.length;ss<go;ss++){let Er=ci[ss];te.update(Er,Os),te.bind(Er,Os)}}return Os}function zc(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function Ml(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(P,Y,pe){St.get(P.texture).__webglTexture=Y,St.get(P.depthTexture).__webglTexture=pe;let xe=St.get(P);xe.__hasExternalTextures=!0,xe.__autoAllocateDepthBuffer=pe===void 0,xe.__autoAllocateDepthBuffer||Je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),xe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,Y){let pe=St.get(P);pe.__webglFramebuffer=Y,pe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,pe=0){ce=P,$=Y,ee=pe;let xe=!0,oe=null,Xe=!1,ut=!1;if(P){let Oe=St.get(P);if(Oe.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(z.FRAMEBUFFER,null),xe=!1;else if(Oe.__webglFramebuffer===void 0)F.setupRenderTarget(P);else if(Oe.__hasExternalTextures)F.rebindTextures(P,St.get(P.texture).__webglTexture,St.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let bt=P.depthTexture;if(Oe.__boundDepthTexture!==bt){if(bt!==null&&St.has(bt)&&(P.width!==bt.image.width||P.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(P)}}let Fe=P.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ut=!0);let en=St.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(en[Y])?oe=en[Y][pe]:oe=en[Y],Xe=!0):P.samples>0&&F.useMultisampledRTT(P)===!1?oe=St.get(P).__webglMultisampledFramebuffer:Array.isArray(en)?oe=en[pe]:oe=en,K.copy(P.viewport),Ue.copy(P.scissor),ve=P.scissorTest}else K.copy(Tt).multiplyScalar(_e).floor(),Ue.copy(Ot).multiplyScalar(_e).floor(),ve=Mn;if(ot.bindFramebuffer(z.FRAMEBUFFER,oe)&&xe&&ot.drawBuffers(P,oe),ot.viewport(K),ot.scissor(Ue),ot.setScissorTest(ve),Xe){let Oe=St.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Oe.__webglTexture,pe)}else if(ut){let Oe=St.get(P.texture),Fe=Y||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.__webglTexture,pe||0,Fe)}N=-1},this.readRenderTargetPixels=function(P,Y,pe,xe,oe,Xe,ut){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=St.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ut!==void 0&&($e=$e[ut]),$e){ot.bindFramebuffer(z.FRAMEBUFFER,$e);try{let Oe=P.texture,Fe=Oe.format,en=Oe.type;if(!At.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(en)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-xe&&pe>=0&&pe<=P.height-oe&&z.readPixels(Y,pe,xe,oe,un.convert(Fe),un.convert(en),Xe)}finally{let Oe=ce!==null?St.get(ce).__webglFramebuffer:null;ot.bindFramebuffer(z.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(P,Y,pe,xe,oe,Xe,ut){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=St.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ut!==void 0&&($e=$e[ut]),$e){let Oe=P.texture,Fe=Oe.format,en=Oe.type;if(!At.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(en))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=P.width-xe&&pe>=0&&pe<=P.height-oe){ot.bindFramebuffer(z.FRAMEBUFFER,$e);let bt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,bt),z.bufferData(z.PIXEL_PACK_BUFFER,Xe.byteLength,z.STREAM_READ),z.readPixels(Y,pe,xe,oe,un.convert(Fe),un.convert(en),0);let on=ce!==null?St.get(ce).__webglFramebuffer:null;ot.bindFramebuffer(z.FRAMEBUFFER,on);let Un=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await sv(z,Un,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,bt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Xe),z.deleteBuffer(bt),z.deleteSync(Un),Xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,Y=null,pe=0){P.isTexture!==!0&&(lo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,P=arguments[1]);let xe=Math.pow(2,-pe),oe=Math.floor(P.image.width*xe),Xe=Math.floor(P.image.height*xe),ut=Y!==null?Y.x:0,$e=Y!==null?Y.y:0;F.setTexture2D(P,0),z.copyTexSubImage2D(z.TEXTURE_2D,pe,0,0,ut,$e,oe,Xe),ot.unbindTexture()};let bl=z.createFramebuffer(),kc=z.createFramebuffer();this.copyTextureToTexture=function(P,Y,pe=null,xe=null,oe=0,Xe=null){P.isTexture!==!0&&(lo("WebGLRenderer: copyTextureToTexture function signature has changed."),xe=arguments[0]||null,P=arguments[1],Y=arguments[2],Xe=arguments[3]||0,pe=null),Xe===null&&(oe!==0?(lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Xe=oe,oe=0):Xe=0);let ut,$e,Oe,Fe,en,bt,on,Un,ri,Qn=P.isCompressedTexture?P.mipmaps[Xe]:P.image;if(pe!==null)ut=pe.max.x-pe.min.x,$e=pe.max.y-pe.min.y,Oe=pe.isBox3?pe.max.z-pe.min.z:1,Fe=pe.min.x,en=pe.min.y,bt=pe.isBox3?pe.min.z:0;else{let gi=Math.pow(2,-oe);ut=Math.floor(Qn.width*gi),$e=Math.floor(Qn.height*gi),P.isDataArrayTexture?Oe=Qn.depth:P.isData3DTexture?Oe=Math.floor(Qn.depth*gi):Oe=1,Fe=0,en=0,bt=0}xe!==null?(on=xe.x,Un=xe.y,ri=xe.z):(on=0,Un=0,ri=0);let Bn=un.convert(Y.format),qt=un.convert(Y.type),ii;Y.isData3DTexture?(F.setTexture3D(Y,0),ii=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(F.setTexture2DArray(Y,0),ii=z.TEXTURE_2D_ARRAY):(F.setTexture2D(Y,0),ii=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let Wn=z.getParameter(z.UNPACK_ROW_LENGTH),Os=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Da=z.getParameter(z.UNPACK_SKIP_PIXELS),Ei=z.getParameter(z.UNPACK_SKIP_ROWS),Qr=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Qn.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qn.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Fe),z.pixelStorei(z.UNPACK_SKIP_ROWS,en),z.pixelStorei(z.UNPACK_SKIP_IMAGES,bt);let Fn=P.isDataArrayTexture||P.isData3DTexture,mi=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){let gi=St.get(P),ci=St.get(Y),ss=St.get(gi.__renderTarget),go=St.get(ci.__renderTarget);ot.bindFramebuffer(z.READ_FRAMEBUFFER,ss.__webglFramebuffer),ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,go.__webglFramebuffer);for(let Er=0;Er<Oe;Er++)Fn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(P).__webglTexture,oe,bt+Er),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(Y).__webglTexture,Xe,ri+Er)),z.blitFramebuffer(Fe,en,ut,$e,on,Un,ut,$e,z.DEPTH_BUFFER_BIT,z.NEAREST);ot.bindFramebuffer(z.READ_FRAMEBUFFER,null),ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(oe!==0||P.isRenderTargetTexture||St.has(P)){let gi=St.get(P),ci=St.get(Y);ot.bindFramebuffer(z.READ_FRAMEBUFFER,bl),ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,kc);for(let ss=0;ss<Oe;ss++)Fn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gi.__webglTexture,oe,bt+ss):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gi.__webglTexture,oe),mi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ci.__webglTexture,Xe,ri+ss):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ci.__webglTexture,Xe),oe!==0?z.blitFramebuffer(Fe,en,ut,$e,on,Un,ut,$e,z.COLOR_BUFFER_BIT,z.NEAREST):mi?z.copyTexSubImage3D(ii,Xe,on,Un,ri+ss,Fe,en,ut,$e):z.copyTexSubImage2D(ii,Xe,on,Un,Fe,en,ut,$e);ot.bindFramebuffer(z.READ_FRAMEBUFFER,null),ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else mi?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(ii,Xe,on,Un,ri,ut,$e,Oe,Bn,qt,Qn.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(ii,Xe,on,Un,ri,ut,$e,Oe,Bn,Qn.data):z.texSubImage3D(ii,Xe,on,Un,ri,ut,$e,Oe,Bn,qt,Qn):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Xe,on,Un,ut,$e,Bn,qt,Qn.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Xe,on,Un,Qn.width,Qn.height,Bn,Qn.data):z.texSubImage2D(z.TEXTURE_2D,Xe,on,Un,ut,$e,Bn,qt,Qn);z.pixelStorei(z.UNPACK_ROW_LENGTH,Wn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Os),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Da),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ei),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Qr),Xe===0&&Y.generateMipmaps&&z.generateMipmap(ii),ot.unbindTexture()},this.copyTextureToTexture3D=function(P,Y,pe=null,xe=null,oe=0){return P.isTexture!==!0&&(lo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),pe=arguments[0]||null,xe=arguments[1]||null,P=arguments[2],Y=arguments[3],oe=arguments[4]||0),lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Y,pe,xe,oe)},this.initRenderTarget=function(P){St.get(P).__webglFramebuffer===void 0&&F.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?F.setTextureCube(P,0):P.isData3DTexture?F.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?F.setTexture2DArray(P,0):F.setTexture2D(P,0),ot.unbindTexture()},this.resetState=function(){$=0,ee=0,ce=null,ot.reset(),Rn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=On._getDrawingBufferColorSpace(e),t.unpackColorSpace=On._getUnpackColorSpace()}};var Uf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Bs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},jb=new ol(-1,1,1,-1,0,1),ym=class extends ni{constructor(){super(),this.setAttribute("position",new li([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new li([0,2,0,0,2,0],2))}},eS=new ym,Sr=class{constructor(e){this._mesh=new Gn(eS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ml=class extends Bs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof gn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$r.clone(e.uniforms),this.material=new gn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Sr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Oc=class extends Bs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ff=class extends Bs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Nf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new je);this._width=n.width,this._height=n.height,t=new Si(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ji}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ml(Uf),this.copyPass.material.blending=or,this.clock=new so}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Oc!==void 0&&(a instanceof Oc?n=!0:a instanceof Ff&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new je);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Bf=class extends Bs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new mn}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var kv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new mn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gl=class i extends Bs{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new je(e.x,e.y):new je(256,256),this.clearColor=new mn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Si(r,a,{type:Ji}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){let _=new Si(r,a,{type:Ji});_.texture.name="UnrealBloomPass.h"+v,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);let M=new Si(r,a,{type:Ji});M.texture.name="UnrealBloomPass.v"+v,M.texture.generateMipmaps=!1,this.renderTargetsVertical.push(M),r=Math.round(r/2),a=Math.round(a/2)}let o=kv;this.highPassUniforms=$r.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new je(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new ie(1,1,1),new ie(1,1,1),new ie(1,1,1),new ie(1,1,1),new ie(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Uf;this.copyUniforms=$r.clone(h.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Yr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new mn,this.oldClearAlpha=1,this.basic=new eo,this.fsQuad=new Sr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new je(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new je(.5,.5)},direction:{value:new je(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};gl.BlurDirectionX=new je(1,0);gl.BlurDirectionY=new je(0,1);var Hv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Of=class extends Bs{constructor(){super();let e=Hv;this.uniforms=$r.clone(e.uniforms),this.material=new Ec({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Sr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},On.getTransfer(this._outputColorSpace)===Zn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ll&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(r);function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let c=null;try{c=document.createElement("canvas").getContext("webgl2")}catch{}if(!c){o("kein-webgl2");return}i.classList.add("lw-3d");let d="";try{let l=c.getExtension("WEBGL_debug_renderer_info");l&&(d=String(c.getParameter(l.UNMASKED_RENDERER_WEBGL)||""));let x=c.getExtension("WEBGL_lose_context");x&&x.loseContext()}catch{}c=null;let h=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),v=h&&!n.has("alt"),_=(n.get("aus")||"").split(","),M=ie,E=(l,x,w)=>new M(l,x,w),C=Math.PI*2,y=(l,x,w)=>Math.min(w,Math.max(x,l)),f=(l,x,w)=>{let p=y((w-l)/(x-l),0,1);return p*p*(3-2*p)},V=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),O=()=>{let l=0;for(let x=0;x<4;x++)l+=V();return(l-2)*.87},D=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new mn().setRGB(l[0],l[1],l[2],Pi));function se(l,x){l=y(l,0,1)*6;let w=Math.min(5,Math.floor(l));return(x||new mn).copy(D[w]).lerp(D[w+1],l-w)}let $=new mn(1,.97,.92),ee=l=>1.47+.15*l,ce=1.05,N={x:0,z:.34};function L(l){let x=[];for(let w=0;w<3;w++){let p=l+w*C/3;x.push([N.x+ce*Math.cos(p),N.z+ce*Math.sin(p)])}return x}function K(l,x,w,p,I,W){let q=-(l*w+x*p),G=I/W,ae=1-G*G*(1-q*q);if(ae<0)return null;let re=G*q-Math.sqrt(ae);return[G*l+re*w,G*x+re*p]}function Ue(l,x){let w=L(l),p=-50,I=0,W=1,q=0,G=!1,ae=[];for(let re=0;re<6;re++){let ue=null;for(let de=0;de<3;de++){let Ne=w[de],he=w[(de+1)%3],ke=he[0]-Ne[0],nt=he[1]-Ne[1],fe=W*nt-q*ke;if(Math.abs(fe)<1e-9)continue;let pt=((Ne[0]-p)*nt-(Ne[1]-I)*ke)/fe,Yt=((Ne[0]-p)*q-(Ne[1]-I)*W)/fe;if(pt>1e-6&&Yt>=0&&Yt<=1&&(!ue||pt<ue.t)){let vt=nt,et=-ke,lt=Math.hypot(vt,et);vt/=lt,et/=lt;let Rt=(Ne[0]+he[0])/2-N.x,ht=(Ne[1]+he[1])/2-N.z;vt*Rt+et*ht<0&&(vt=-vt,et=-et),ue={t:pt,nx:vt,nz:et,s:Yt,k:de}}}if(!ue)return null;if(p+=W*ue.t,I+=q*ue.t,ae.push([p,I,ue.s,ue.k]),G){let de=K(W,q,-ue.nx,-ue.nz,x,1);if(de)return{ein:ae[0],aus:[p,I],d:de};let Ne=W*ue.nx+q*ue.nz;W-=2*Ne*ue.nx,q-=2*Ne*ue.nz}else{let de=K(W,q,ue.nx,ue.nz,1,x);if(!de)return null;W=de[0],q=de[1],G=!0}}return null}let ve=0,Re=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let x=Ue(l,ee(.5));if(!x)continue;let w=Math.atan2(x.d[1],x.d[0]);w>.2&&w<Re&&x.ein[2]>.3&&x.ein[2]<.7&&(Re=w,ve=l)}let Z={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},we=l=>y((l-Z.geburt[0])/(Z.geburt[1]-Z.geburt[0]),0,1),Ze=Z.bruch,_e=Z.ideen[1]+8e-4,st={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},Be=7,Tt=h?.4:.25,Ot=-22,Mn=[28,45],De=60,qe=.875,Dt=.74,rt=[3.25,5.4*9/16,3.25],Kt=Mn[1]+rt[1]/2+5-(Mn[0]+rt[0]/2+4.8),Zt=De+Kt;Mn.push(Mn[1]+Kt);let Ft=0,bn=1,Ve=0,tt=l=>l>qe?l+Ft:l,z=l=>l<=qe?l:l<=qe+Ft?qe:l-Ft,Gt=l=>Ft?y((l-qe)/Ft,0,1):0,Je=-18.5,At=-4.6,ot=-8.6,an=3.6,St=1.1,F=l=>an*(1-.93*f(ot,At,l)),A=Ot+.8,le=Je-.75,ye=le+.3,We=2.6,be=8,Nt=1.26,at=h?1.4:1.9,wt=.55,An=ye+We+2.45,Ke=l=>An+l*Nt,gt=8.6,nn=1,ln=.35,Ct=1.5,cn=9.4,un=1,Rn=cn+(Be-1)*un,te=l=>gt+(l-3)*nn,xt=l=>Ct*(l-3)*(l-3)/9,Ee=l=>2*Ct*(l-3)/(9*nn),He=l=>cn+l*un,ct=Math.ceil(Zt/Tt)+1,Mt=Math.ceil((Rn+2)/Tt)+1,dn=l=>l/(Be-1),Nn=[];for(let l=0;l<Be;l++)Nn.push(Ue(ve,ee(dn(l))));let Jn=Nn[0].ein[0],Pt=[{s:Mn[0],b:5.2,h:rt[0],u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:Mn[1],b:5.4,h:rt[1],u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"},{s:Mn[2],b:5.2,h:rt[2],u:.42,leit:3,leitText:"den eigenen Carport selbst planen, in 3D",name:"Zimmerei Schophuis",url:"https://schophuis.leonossendorf.de/bausatz/",hell:.64,gamma:1.3}];Pt.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=se(l.u)});let wi=new Float32Array(Be),is=h?Rn+1.05:Rn+.15;function vl(l,x,w){let p=Pt[l];return x!==p.leit?0:l===Pt.length-1?1-f(p.unten_s+.6,p.unten_s+3,w):1}let xl=E(),cr=E(),Rs=[0,0,0,0];function _l(l,x,w){let p=x.d[1]/x.d[0],I=x.aus[1],W=x.aus[0],q=te(l),G=He(l),ae=2*(W+(q-I)/p)-G,re=Math.max(G-ae,.5),ue=y((w-ae)/re,0,1);return w<=ae?(Rs[0]=I+p*(w-W),Rs[1]=p):w>=G?(Rs[0]=q,Rs[1]=0):(Rs[0]=I+p*(ae-W)+p*(w-ae-re*ue*ue*ue*(1-.5*ue)),Rs[1]=p*(1-ue*ue*(3-2*ue))),Rs[2]=ue,Rs[3]=xt(l)*f(ae,G+1.5,w),Rs}function mo(l,x,w,p,I){let W=w[l],q=f(1.5,6,x),G=(W.aus[0]+W.d[0]*x)*(1-q)+x*q,ae=_l(l,W,G),re=ae[0],ue=ae[1],de=ae[2],Ne=ae[3],he=l===3?0:Ne/xt(l);p.set(re,-G,Ne),I.set(1,ue,Ee(l)*he+.42*Math.sin(Math.PI*de)).normalize();let ke=l<Be-1?l+1:l-1;ae=_l(ke,w[ke],G);let nt=Math.max(.012,Math.hypot(ae[0]-re,ae[3]-Ne)/Math.sqrt(1+ue*ue)*.52),fe=Math.min(nt,ln)*(1+(l===Pt[0].leit?.78:.55)*wi[l]*f(cn-1.2,cn-.2,x)),pt=1-f(.8,1.15,nt/ln);for(let et=0;et<Pt.length;et++){let lt=Pt[et],Rt=et===Pt.length-1;if(x<lt.oben_s-7||!Rt&&x>lt.unten_s+6.4)continue;let ht=f(lt.oben_s-7,lt.oben_s-.8,x)*(Rt?1:1-f(lt.unten_s+.8,lt.unten_s+6.4,x)),ge=0,Xt=0;for(let xn=0;xn<Be;xn++){let En=1+1.4*vl(et,xn,x);ge+=En,xn<l&&(Xt+=En)}let ft=1+1.4*vl(et,l,x);xl.set(gt+((Xt+ft/2)/ge-.5)*lt.b,-x,-.06),p.lerp(xl,ht),cr.set(1,0,0),I.lerp(cr,ht).normalize(),fe+=(ft/ge*lt.b/2*1.02-fe)*ht,pt=Math.max(pt,ht)}let Yt=Pt[Pt.length-1].unten_s+.8,vt=y((x-Yt)/(Zt-.15-Yt),0,1);return vt>0&&(p.x+=(gt-p.x)*vt,p.z*=1-vt,fe=Math.max(.012,fe*(1-vt)*(1+1.8*vt))),[fe,pt]}let ur=new Float32Array(ct*Be*4),Jr=new Float32Array(ct*Be*4),wr=E(),Ia=E(),La=Nn;function yl(l,x){La=l;for(let w=0;w<Be;w++)for(let p=0;p<x;p++){let I=mo(w,p*Tt,l,wr,Ia),W=(w*ct+p)*4;ur[W]=wr.x,ur[W+1]=wr.y,ur[W+2]=wr.z,ur[W+3]=I[0],Jr[W]=Ia.x,Jr[W+1]=Ia.y,Jr[W+2]=Ia.z,Jr[W+3]=I[1]}}yl(Nn,ct);function zc(l){let x=new il(l,ct,Be,As,Ks);return x.minFilter=x.magFilter=hs,x.needsUpdate=!0,x}let Ml=zc(ur),bl=zc(Jr),kc=!1;function P(l,x){let[w,p,I]=Pt,W=1-Math.exp(-x*7),q=[f(is,is+.6,l)*(1-f(w.unten_s+2,w.unten_s+4,l)),f(w.unten_s+5.15,w.unten_s+5.75,l)*(1-f(p.unten_s+2,p.unten_s+4,l)),f(p.unten_s+5.15,p.unten_s+5.75,l)*(1-f(I.unten_s+2,I.unten_s+4,l))],G=!1;[w.leit,p.leit,I.leit].forEach((ae,re)=>{let ue=wi[ae]+(q[re]-wi[ae])*W;Math.abs(q[re]-ue)<.002&&(ue=q[re]),ue!==wi[ae]&&(wi[ae]=ue,G=!0)}),Fe.uLeitA.value=wi[w.leit],Fe.uLeitB.value=wi[p.leit],Fe.uLeitC.value=wi[I.leit],(G||!kc)&&(kc=!0,yl(La,ct),Ml.needsUpdate=!0,bl.needsUpdate=!0)}let Y=new Lf({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),pe=window.devicePixelRatio||1,xe=Math.min(pe,h?1.5:2),oe=Math.min(pe,h?1:1.25),Xe=v?(function(){let l=[1.5,1.25,1].filter(w=>w<=pe+.01);l.length||l.push(pe);let x=l.map(w=>({pr:w,schein:1,menge:1}));return x.push({pr:Math.min(pe,.85),schein:1,menge:.55}),x})():(function(){let l=[xe];[1.5,1.25,1].forEach(p=>{p<l[l.length-1]-.01&&p>=oe-.01&&l.push(p)});let x=l.map(p=>({pr:p,schein:1,menge:1})),w=l[l.length-1];return x.push({pr:w,schein:.62,menge:1},{pr:w,schein:.62,menge:.55}),x})(),ut=1;Y.setPixelRatio(Xe[0].pr),Y.setClearColor(0,1);let $e=new nl,Oe=new us(45,1,.05,300),Fe={uFront:{value:Ot},uZeit:{value:0},uMaus:{value:new je(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:D},tC:{value:Ml},tB:{value:bl},uWelle0:{value:new $n(0,0,0,-99)},uWelle1:{value:new $n(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new $n(0,22,0,0)},uStrahlL:{value:new $n(0,0,0,0)},uRingL:{value:new $n(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},en=(l,x)=>{let w={};return l.forEach(p=>{w[p]=Fe[p]}),Object.assign(w,x||{})},bt={blending:Yr,depthWrite:!1,depthTest:!1,transparent:!0},on=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Un=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,ri=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,Qn=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,Bn=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${ct}.0; const float NB = ${Be}.0; const float DS = ${Tt.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Pt[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Pt[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${Pt[2].leit}.0))) * uLeitC) * smoothstep(${(cn-1.2).toFixed(2)}, ${(cn-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(cn-1.2).toFixed(2)}, ${(cn-.2).toFixed(2)}, s); }`;(function(){let l=Be*ct*2,x=new Float32Array(l),w=new Float32Array(l),p=new Float32Array(l),I=[];for(let vt=0,et=0;vt<Be;vt++)for(let lt=0;lt<ct;lt++)for(let Rt=0;Rt<2;Rt++,et++)x[et]=lt*Tt,w[et]=Rt?1:-1,p[et]=vt;for(let vt=0;vt<Be;vt++)for(let et=0;et<ct-1;et++){let lt=(vt*ct+et)*2;I.push(lt,lt+1,lt+2,lt+1,lt+3,lt+2)}let W=new ni;W.setAttribute("position",new sn(new Float32Array(l*3),3)),W.setAttribute("aS",new sn(x,1)),W.setAttribute("aU",new sn(w,1)),W.setAttribute("aI",new sn(p,1)),W.setIndex(I);let q=new Gn(W,new gn(Object.assign({side:Oi,uniforms:en(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:on+Un+Bn+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:on+`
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
          gl_FragColor = vec4(c, 1.0); }`},bt)));q.frustumCulled=!1,q.renderOrder=3,$e.add(q),Fe.bandHell=q.material.uniforms.uHell;let G=h?900:2600,ae=G*2,re=new Float32Array(ae),ue=new Float32Array(ae),de=new Float32Array(ae),Ne=new Float32Array(ae),he=new Float32Array(ae),ke=new Float32Array(ae);for(let vt=0;vt<G;vt++){let et=Math.floor(V()*Be),lt=V()*Zt,Rt=(V()*2-1)*.95,ht=1.6+V()*3.4,ge=V()*100;for(let Xt=0;Xt<2;Xt++){let ft=vt*2+Xt;re[ft]=et,ue[ft]=lt,de[ft]=Rt,Ne[ft]=ht,he[ft]=ge,ke[ft]=Xt}}let nt=new ni;nt.setAttribute("position",new sn(new Float32Array(ae*3),3)),[["aI",re],["aS0",ue],["aU",de],["aV",Ne],["aK",he],["aEnde",ke]].forEach(vt=>nt.setAttribute(vt[0],new sn(vt[1],1)));let fe=vt=>new gn(Object.assign({uniforms:en(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:on+Un+Bn+ri+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Zt.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${vt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:vt?Qn+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},bt)),pt=new Zr(nt,fe(!1)),Yt=new Ta(nt,fe(!0));pt.frustumCulled=Yt.frustumCulled=!1,pt.renderOrder=Yt.renderOrder=4,$e.add(pt,Yt),Fe.flussGroesse=Yt.material.uniforms.uGroesse})();let qt=(function(){let l=h?240:420,x=l*2,w=new Float32Array(x),p=new Float32Array(x),I=[],W=ye-.3,q=Jn+.02;for(let ue=0;ue<l;ue++)for(let de=0;de<2;de++)w[ue*2+de]=W+(q-W)*ue/(l-1),p[ue*2+de]=de?1:-1;for(let ue=0;ue<l-1;ue++){let de=ue*2;I.push(de,de+1,de+2,de+1,de+3,de+2)}let G=new ni;G.setAttribute("position",new sn(new Float32Array(x*3),3)),G.setAttribute("aS",new sn(w,1)),G.setAttribute("aSeite",new sn(p,1)),G.setIndex(I);let ae=[];for(let ue=0;ue<be;ue++)ae.push(new $n(99,0,99,0));let re=new Gn(G,new gn(Object.assign({side:Oi,uniforms:en(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:ae}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:on+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${be}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${be}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(ye-.06).toFixed(3)}, ${(ye+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},bt)));return re.frustumCulled=!1,re.renderOrder=6,re.visible=!1,$e.add(re),re})(),ii=.46,Wn=E(1,0,0),Os=E(0,Math.sin(ii),-Math.cos(ii)),Da=E(0,Math.cos(ii),Math.sin(ii)),Ei=h?.7:1.02,Qr=.085,Fn=new Gn(new Ts(2*Ei+1.8,2*Ei+1.8),new gn(Object.assign({side:Oi,uniforms:{uZeit:Fe.uZeit,uR:{value:Ei},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Ei+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:on+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},bt)));Fn.rotation.x=-Math.PI/2+ii,Fn.renderOrder=5,Fn.frustumCulled=!1,Fn.visible=!1,$e.add(Fn);let mi=new Gn(new Ts(1,1),new gn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},bt)));mi.renderOrder=11,mi.frustumCulled=!1,mi.visible=!1,$e.add(mi);let gi=new Gn(new Ts(16,16),new gn(Object.assign({side:Oi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},bt)));gi.rotation.x=-Math.PI/2+ii,gi.renderOrder=8,gi.frustumCulled=!1,gi.visible=!1,$e.add(gi);let ci=st.linie.map((l,x)=>({text:l,j:x,seite:x%2?-1:1,p:[E(),E(),E(),E()],z:new $n,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),ss=(function(){let l=h?56:90,x=be*l*2,w=new Float32Array(x),p=new Float32Array(x),I=new Float32Array(x),W=[];for(let re=0,ue=0;re<be;re++)for(let de=0;de<l;de++)for(let Ne=0;Ne<2;Ne++,ue++)w[ue]=re,p[ue]=de/(l-1),I[ue]=Ne?1:-1;for(let re=0;re<be;re++)for(let ue=0;ue<l-1;ue++){let de=(re*l+ue)*2;W.push(de,de+1,de+2,de+1,de+3,de+2)}let q=new ni;q.setAttribute("position",new sn(new Float32Array(x*3),3)),q.setAttribute("aJ",new sn(w,1)),q.setAttribute("aT",new sn(p,1)),q.setAttribute("aSeite",new sn(I,1)),q.setIndex(W);let G=re=>ci.map(ue=>ue.p[re]),ae=new Gn(q,new gn(Object.assign({side:Oi,uniforms:en(["uFront","uZeit"],{uP0:{value:G(0)},uP1:{value:G(1)},uP2:{value:G(2)},uP3:{value:G(3)},uZ:{value:ci.map(re=>re.z)},uBreite:{value:h?.034:.03}}),vertexShader:`uniform vec3 uP0[${be}]; uniform vec3 uP1[${be}]; uniform vec3 uP2[${be}]; uniform vec3 uP3[${be}]; uniform vec4 uZ[${be}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:on+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},bt)));return ae.frustumCulled=!1,ae.renderOrder=6,ae.visible=!1,$e.add(ae),ae})();function go(l,x,w){let p=1-x,[I,W,q,G]=l.p;return w.set(p*p*p*I.x+3*p*p*x*W.x+3*p*x*x*q.x+x*x*x*G.x,p*p*p*I.y+3*p*p*x*W.y+3*p*x*x*q.y+x*x*x*G.y,p*p*p*I.z+3*p*p*x*W.z+3*p*x*x*q.z+x*x*x*G.z)}function Er(l){ci.forEach(function(x,w){let p=Ke(w),I=(l?.98:1.5)+(l?.1:.2)*(w*7%3)/2,W=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][w]*(l?.45:1),q=(l?1.75:2.05)+.14*(w*5%3),[G,ae,re,ue]=x.p;if(ue.set(0,-(p-wt),0),G.set(x.seite*I,ue.y+q,W),ae.set(G.x*.42,G.y-.22,G.z*.42),re.copy(ue),re.y+=.95,a){let de=new ie,Ne=0,he=1;for(let fe=0;fe<22;fe++){let pt=(Ne+he)/2;go(x,pt,de),Math.hypot(de.x,de.z)>.09?Ne=pt:he=pt}go(x,he,de),x.pT=(x.pT||new ie).copy(de);let ke=0,nt=1;for(let fe=0;fe<22;fe++){let pt=(ke+nt)/2;pt*pt*(3-2*pt)*.55+pt*.45<he?ke=pt:nt=pt}x.vor=(1-nt)*at}})}let Sl=Vf();Sl.visible=!1;let Hc=h?8:16,zs=14,Ua=(function(){let l=Hc*(zs+1)*2,x=new Float32Array(l*3),w=new Float32Array(l*3),p=new Float32Array(l),I=new Float32Array(l),W=new Float32Array(l),q=new Float32Array(l),G=[];for(let de=0;de<Hc;de++)for(let Ne=0;Ne<=zs;Ne++)for(let he=0;he<2;he++){let ke=(de*(zs+1)+Ne)*2+he;p[ke]=he?1:-1,I[ke]=Ne/zs}for(let de=0;de<Hc;de++)for(let Ne=0;Ne<zs;Ne++){let he=(de*(zs+1)+Ne)*2;G.push(he,he+1,he+2,he+1,he+3,he+2)}let ae=new ni;ae.setAttribute("position",new sn(x,3).setUsage($s)),ae.setAttribute("aTan",new sn(w,3).setUsage($s)),ae.setAttribute("aSeite",new sn(p,1)),ae.setAttribute("aK",new sn(I,1)),ae.setAttribute("aA",new sn(W,1).setUsage($s)),ae.setAttribute("aB",new sn(q,1).setUsage($s)),ae.setIndex(G);let re=new Gn(ae,new gn(Object.assign({side:Oi,uniforms:en(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},bt)));re.frustumCulled=!1,re.renderOrder=7,re.visible=!1,$e.add(re);let ue=[];for(let de=Hc-1;de>=0;de--)ue.push(de);return{m:re,g:ae,pos:x,tan:w,aa:W,bb:q,frei:ue}})();function Vv(){return Ua.frei.length?Ua.frei.pop():-1}function Mm(l){l.schweif>=0&&(Ua.frei.push(l.schweif),l.schweif=-1)}let Vc=[-1,-.9,1.5,1.6],Hi=h?88:156,yt=[],ks=new ni,bm=new Float32Array(Hi*6),zf=new Float32Array(Hi*2),Gc=new Float32Array(Hi*2),Sm=new Float32Array(Hi*2),kf=new Float32Array(Hi*2);(function(){let l=st.ideen,x=h?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],w=[.24,.36,.48,.9],p=0,I=0;for(let q=0;q<Hi;q++){let G=(q+V()*.8)/Hi,ae=!1,re=G<.55?.26+.58*G/.55:.84+.145*(G-.55)/.45,ue,de,Ne;if(ae)ue=x[q][0],de=x[q][1],Ne=x[q][2];else{let Xt=V()*C,ft=(.55+.45*V())*(.85+.75*re);ue=Math.cos(Xt)*ft*(h?1:1.3),de=Math.sin(Xt)*ft*(h?1.5:1),de<.12&&(de=.12+(.12-de)*.7),Ne=O()*1}let he=re-.25*V()*V(),ke=V()*C,nt=Math.acos(V()*2-1),fe=(h?1.3:1.75)+Math.pow(V(),.8)*(h?1.25:2.15),pt=E(Math.sin(nt)*Math.cos(ke)*fe*(h?.85:1.25),Math.cos(nt)*fe,Math.sin(nt)*Math.sin(ke)*fe);pt.y<0?pt.y*=.4:h&&(pt.y*=1.4);let Yt="",vt=re>.84?.1+.04*V():.14+.04*V(),et=V()*100,lt=V(),Rt=Math.pow(V(),2.6),ht=.62+.45*lt+1*Rt,ge=.42+1.9*Rt;yt.push({g:re,auf:Math.max(0,re-he),reise:vt,ab:E(ue,de,Ne),heim:E(),weit:pt,k:et,gr:ht,hell:ge,text:Yt,versteckt:!ae,sicht:0,ort:E(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Sm[q*2+1]=1}yt.forEach(function(q){let G=q.k*.6180339%1;q.geb=y(Math.min(.74*G,.06+1.5*(q.g-q.reise)-.1),0,.74)}),ks.setAttribute("position",new sn(bm,3).setUsage($s)),ks.setAttribute("aA",new sn(zf,1).setUsage($s)),ks.setAttribute("aG",new sn(Gc,1)),ks.setAttribute("aEnde",new sn(Sm,1)),ks.setAttribute("aS",new sn(kf,1).setUsage($s));for(let q=0;q<Hi;q++)Gc[q*2]=Gc[q*2+1]=yt[q].gr;let W=new Float32Array(Hi*2);for(let q=0;q<Hi;q++)W[q*2]=W[q*2+1]=yt[q].k;ks.setAttribute("aK",new sn(W,1))})();let Hf=(function(){let l=p=>new gn(Object.assign({uniforms:en(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:on+Un+ri+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${p?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${p?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:p?Qn+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},bt)),x=new Ta(ks,l(!0)),w=new Zr(ks,l(!1));return x.frustumCulled=w.frustumCulled=!1,x.renderOrder=w.renderOrder=7,$e.add(x,w),Fe.ideenGroesse=x.material.uniforms.uGroesse,{punkte:x,striche:w}})(),vo=(function(){let l=h?3200:8200,x=new Float32Array(l*3),w=new Float32Array(l),p=new Float32Array(l),I=new Float32Array(l);for(let ue=0;ue<l;ue++){let de=Ot-12+V()*(Zt-Ot+26),Ne=de<3,he=(Ne?5.2:5)+Math.pow(V(),.65)*17,ke=V()*C;Ne&&Math.sin(ke)*he>1.2&&(ke=-ke),x.set([Math.cos(ke)*he+gt*f(1,9,de),-de,Math.sin(ke)*he],ue*3),w[ue]=V()*100,p[ue]=(.2+V()*.42)*(1+1.6*f(0,Zt,de)),I[ue]=de<0?0:f(0,20,de)*(V()<.55?1:0)}let W=new ni;W.setAttribute("position",new sn(x,3)),W.setAttribute("aK",new sn(w,1)),W.setAttribute("aH",new sn(p,1)),W.setAttribute("aF",new sn(I,1));let q={value:1},G=()=>{let ue=new Ta(W,new gn(Object.assign({uniforms:en(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:q,uDa:{value:1}}),vertexShader:on+Un+ri+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:Qn+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},bt)));return ue.frustumCulled=!1,ue.renderOrder=1,$e.add(ue),ue},ae=G(),re=G();return re.visible=!1,Fe.leereGroesse=q,{a:ae,b:re}})(),wl=(function(){let l=h?1300:3400,x=h?8:20,w=h?260:620,p=l+x+w,I=new Float32Array(p*3),W=new Float32Array(p),q=new Float32Array(p),G=new Float32Array(p);for(let he=0;he<l;he++){let ke=V()<.2,nt=ke?Ot-5+V()*(ye+5-Ot+5):Ot-3+V()*(Jn+.5-Ot+3),fe=ke?3.8+V()*5.4:.3+3.3*V(),pt=V()*C,Yt=Math.cos(pt)*fe,vt=Math.sin(pt)*fe;vt>.8&&Math.abs(Yt)<2.4&&(vt=-vt),I.set([Yt,-nt,vt],he*3),W[he]=V()*100,q[he]=.35+.9*Math.pow(V(),2.2)}{let he=(nt,fe)=>{let pt=Math.sin(nt*12.9898+fe*78.233)*43758.5453;return pt-Math.floor(pt)},ke=(A+le)/2;for(let nt=0;nt<x;nt++){let fe=l+nt,pt=he(nt,1)*2-1,Yt=he(nt,2)*C,vt=Math.sqrt(1-pt*pt),et=4.3+1.2*he(nt,3),lt=vt*Math.cos(Yt),Rt=vt*Math.sin(Yt)*.8,ht=pt;ht>.55&&(ht=-ht),I.set([lt*et,-ke+Rt*et,ht*et],fe*3),W[fe]=he(nt,4)*100,q[fe]=4+3*he(nt,5)}for(let nt=0;nt<w;nt++){let fe=l+x+nt,pt=he(nt,6)*C,Yt=(he(nt,7)<.7?.17:.5)*Math.sqrt(he(nt,8)),vt=ye+.2+he(nt,9)*(Jn+.1-ye-.2);I.set([Math.cos(pt)*Yt,-vt,Math.sin(pt)*Yt],fe*3),W[fe]=he(nt,10)*100,q[fe]=1,G[fe]=1}}let ae=new ni;ae.setAttribute("position",new sn(I,3)),ae.setAttribute("aK",new sn(W,1)),ae.setAttribute("aH",new sn(q,1)),ae.setAttribute("aT",new sn(G,1));let re={value:1},ue=()=>{let he=new Ta(ae,new gn(Object.assign({uniforms:en(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:re,uHell:{value:1}}),vertexShader:on+Un+ri+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(ii).toFixed(4)}, ${Math.sin(ii).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:Qn+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},bt)));return he.frustumCulled=!1,he.renderOrder=2,$e.add(he),he},de=ue(),Ne=ue();return Ne.visible=!1,Fe.staubGroesse=re,{a:de,b:Ne}})(),Hs=new Gn(new wc(150,40,20),new gn({side:Bi,depthWrite:!1,depthTest:!1,blending:Yr,transparent:!0,uniforms:en(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:on+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));if(Hs.renderOrder=0,Hs.frustumCulled=!1,$e.add(Hs),v&&_.indexOf("nebelbild")<0)try{let l=new tl(256,{type:Ji,generateMipmaps:!1,minFilter:Ki,magFilter:Ki}),x=new nl,w=Hs.material;x.add(Hs),new el(1,400,l).update(Y,x),$e.add(Hs),Hs.material=new gn({side:Bi,depthWrite:!1,depthTest:!1,blending:Yr,transparent:!0,uniforms:{tN:{value:l.texture},uNebel:Fe.uNebel},vertexShader:w.vertexShader,fragmentShader:"uniform samplerCube tN; uniform float uNebel; varying vec3 vR; void main() { gl_FragColor = vec4(textureCube(tN, vR).rgb * uNebel, 1.0); }"}),w.dispose()}catch{Hs.parent!==$e&&$e.add(Hs)}function Vf(){let l=new Gn(new Ts(1,1),new gn(Object.assign({uniforms:{uZeit:Fe.uZeit,uSp:Fe.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new je(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:on+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},bt)));return l.frustumCulled=!1,l.renderOrder=9,$e.add(l),l}function Gf(l,x,w,p,I){let W=l.material.uniforms,q=2*(p*3.2+36);W.uKern.value=w,W.uHof.value=p,W.uPx.value=q,l.position.copy(x),l.scale.setScalar(q*I)}let xo=Vf(),Wc=Vf(),wm=E(gt,-Zt,0),jr=1,_o=new _r;_o.position.set(N.z,-N.x,0);let yo=L(ve).map(l=>new je(l[1]-N.z,-(l[0]-N.x))),Em=(function(){let l=new rl(yo),x=new Sc(l,{depth:2*jr-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return x.translate(0,0,-jr+.07),x.computeVertexNormals(),x})(),Tm=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Wf=new Si(4,4,{type:Ji,depthBuffer:!1}),Fa=new gn({transparent:!0,depthWrite:!1,depthTest:!1,side:ar,uniforms:{tHinter:{value:Wf.texture},uAufl:{value:new je(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new ie},uZeit:Fe.uZeit,uSp:Fe.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:on+Tm+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Am=new gn(Object.assign({side:Bi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Tm+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},bt)),El=new Gn(Em,Fa),qf=new Gn(Em,Am);El.renderOrder=12,qf.renderOrder=8;let Tl=(function(){let l=[],x=[],w=[];for(let G=0;G<3;G++){let ae=yo[G],re=yo[(G+1)%3];w.push([ae.x,ae.y,jr,re.x,re.y,jr])}for(let G=0;G<3;G++){let ae=yo[G];w.push([ae.x,ae.y,jr,ae.x,ae.y,-jr])}for(let G=0;G<3;G++){let ae=yo[G],re=yo[(G+1)%3];w.push([ae.x,ae.y,-jr,re.x,re.y,-jr])}let p=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],I=[.18,.36,.54,.7,.7,.7,.82,.91,1];w.forEach((G,ae)=>{let re=ae<3?p[ae]:ae<6?.54:[.7,.8,.9][ae-6],ue=ae<3?I[ae]:ae<6?.7:[.8,.9,1][ae-6];l.push(...G),x.push(re,ue)});let W=new ni;W.setAttribute("position",new li(l,3)),W.setAttribute("aL",new li(x,1));let q=new Zr(W,new gn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},bt)));return q.renderOrder=13,q})();_o.add(qf,El,Tl),$e.add(_o);let Mo=new ni,Xf=new Float32Array((Be+1)*2*3),Zf=new Float32Array((Be+1)*2*3),Yf=new Float32Array((Be+1)*2),qc=new mn;{let l=[];for(let x=0;x<Be;x++){let w=x*2;l.push(w,w+1,w+2,w+1,w+3,w+2)}Mo.setIndex(l);for(let x=0;x<=Be;x++)se((x-.5)/(Be-1),qc).lerp($,.35),Zf.set([1,.97,.92],x*6),Zf.set([qc.r,qc.g,qc.b],x*6+3),Yf[x*2]=0,Yf[x*2+1]=1}Mo.setAttribute("position",new sn(Xf,3).setUsage($s)),Mo.setAttribute("color",new sn(Zf,3)),Mo.setAttribute("aD",new sn(Yf,1));let Al=new Gn(Mo,new gn(Object.assign({side:Oi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:Fe.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},bt)));Al.frustumCulled=!1,Al.renderOrder=10,$e.add(Al);function Rm(l){for(let w=0;w<=Be;w++){let p=l[Math.min(w,Be-1)],I=l[Math.max(w-1,0)],W=(w/Be-.5)*2*.07;Xf.set([p.ein[1]+W,-p.ein[0],0],w*6);let q=(p.aus[1]+I.aus[1])/2,G=-(p.aus[0]+I.aus[0])/2,ae=w===0?p.aus[1]-(l[1].aus[1]-p.aus[1])*.5:w===Be?I.aus[1]+(I.aus[1]-l[Be-2].aus[1])*.5:q,re=w===0?-p.aus[0]+(l[1].aus[0]-p.aus[0])*.5:w===Be?-I.aus[0]-(I.aus[0]-l[Be-2].aus[0])*.5:G;Xf.set([ae,re,0],w*6+3)}Mo.attributes.position.needsUpdate=!0}Rm(Nn),Fa.uniforms.uEin.value.set(Nn[0].ein[1],-Nn[0].ein[0],0);let ea=E((Nn[0].aus[1]+Nn[Be-1].aus[1])/2,-(Nn[0].aus[0]+Nn[Be-1].aus[0])/2,0),Tr=new Gn(new Ts(15,15),new gn(Object.assign({uniforms:{uZeit:Fe.uZeit,uSp:Fe.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:on+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},bt)));Tr.position.copy(ea),Tr.frustumCulled=!1,Tr.renderOrder=14,$e.add(Tr);let hr=new Gn(new Ts(56,56),new gn(Object.assign({side:Oi,uniforms:{uSp:Fe.uSp,uZeit:Fe.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:on+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},bt)));hr.position.copy(ea),hr.frustumCulled=!1,hr.renderOrder=14,$e.add(hr);let Cm=[El,Tr,hr];function Gv(l){let x=[];for(let w=0;w<Be;w++)x.push(Ue(l,ee(dn(w)))||Nn[w]);yl(x,Mt),Ml.needsUpdate=!0,bl.needsUpdate=!0,Rm(x)}let Wv=new Ac,Xc=null;function qv(){return Xc||(Xc=new Promise(function(l){try{let x=navigator.userAgent,w=/^((?!chrome|android).)*safari/i.test(x),p=w?+(x.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||w&&p<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(I){let W=document.createElement("canvas");W.width=1,W.height=2;let q=W.getContext("2d");q.drawImage(I,0,0);let G=q.getImageData(0,0,1,1).data;l(G[2]>200&&G[0]<50)},function(){l(!1)})}catch{l(!1)}}),Xc)}function Rl(l,x){let w=new $i;w.colorSpace=Pi,w.anisotropy=4;let p=function(){let q=function(){try{Y.initTexture(w)}catch{}};window.requestIdleCallback?requestIdleCallback(q,{timeout:1500}):setTimeout(q,60)},I=function(){Wv.load(l,function(q){w.image=q.image,w.flipY=!0,w.needsUpdate=!0,p()})},W=function(){qv().then(function(q){if(!q){I();return}fetch(l).then(function(G){if(!G.ok)throw new Error(G.status);return G.blob()}).then(function(G){return createImageBitmap(G,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(G){w.image=G,w.flipY=!1,w.needsUpdate=!0,p()}).catch(I)})};return x>0?setTimeout(W,x):W(),w}let Zc=new il(new Uint8Array([6,7,10,255]),1,1);Zc.needsUpdate=!0,Pt.forEach(function(l){let x=new _r;x.position.set(gt,-l.s,0),$e.add(x);let w=new Gn(new Ts(l.b,l.h),new gn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ih,blendSrc:Lh,blendDst:$o,uniforms:{uBild:{value:Zc},uBild2:{value:Zc},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:Fe.uZeit,uSp:Fe.uSp,uHell:{value:l.hell||.8},uGamma:{value:l.gamma||1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:on+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; uniform float uHell; uniform float uGamma; varying vec2 vUv;
        vec3 seite(vec2 uv) { return mix(texture2D(uBild, uv).rgb, texture2D(uBild2, uv).rgb, uMisch); }
        void main() {
          float y = 1.0 - vUv.y, linie = uAuf * 1.5 - .2;
          float da = smoothstep(linie, linie - .012, y);
          float frisch = 1.0 - smoothstep(0.0, .3, linie - y);
          float sp = frisch * .04;
          vec3 c = pow(vec3(seite(vUv + vec2(sp * .35, sp)).r, seite(vUv).g, seite(vUv - vec2(sp * .35, sp)).b), vec3(uGamma)) * uHell;   /* uHell, uGamma: eine sehr helle Seite (Schophuis) wird etwas zur\xFCckgenommen, sonst \xFCberstrahlt sie */
          vec3 bunt = spektrum(vUv.x);
          c += bunt * frisch * .55 * (.6 + .4 * sin(y * 240.0 - uZeit * 14.0));
          float scan = exp(-abs(y - linie) * 80.0) * step(.002, uAuf) * step(uAuf, .995);
          c += (bunt * 1.8 + vec3(1.0)) * scan;
          c = c * (1.0 + uBlitz * .75) + bunt * uBlitz * .16;                                /* D: die fertige Seite blitzt einmal auf */
          float alpha = max(da, scan);
          gl_FragColor = vec4(c * alpha, alpha); }`}));w.renderOrder=15,w.frustumCulled=!1;let p=new Gn(new Ts(l.b+5,l.h+5),new gn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new je(l.b/(l.b+5),l.h/(l.h+5))},uZeit:Fe.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},bt)));p.position.z=-.08,p.renderOrder=2,p.frustumCulled=!1,x.add(p,w);let I=new Gn(hr.geometry,hr.material.clone());I.position.z=-.12,I.renderOrder=14,I.frustumCulled=!1,I.visible=!1,x.add(I),l.ring=I,l.moment=-99,l.gruppe=x,l.flaeche=w.material.uniforms,l.schein=p.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let Kf=["hero",1,2,4,5].map(l=>"/assets/img/ref-eh-"+l+".webp"),ta=[],Yc=0,Kc=0,Xv=Rl(Kf[0]);Pt[0].flaeche.uBild.value=Xv;let Zv=Rl("/assets/img/ref-golf-film.webp");Pt[1].flaeche.uBild.value=Zv,Pt[2].flaeche.uBild.value=Rl("/assets/img/ref-schophuis-planer.webp",1500);let kn=null,fr=null,Ar=r==="z2"?17.72:-1;function Yv(){kn||(kn=document.createElement("video"),kn.muted=!0,kn.loop=!0,kn.playsInline=!0,kn.setAttribute("playsinline",""),kn.preload="auto",kn.src="/assets/img/ref-golf-film.mp4",kn.addEventListener("playing",function(){fr||(fr=new to(kn),fr.colorSpace=Pi,Pt[1].flaeche.uBild2.value=fr)}),Ar>=0&&(kn.addEventListener("loadeddata",function(){kn.paused&&(kn.currentTime=Ar)},{once:!0}),kn.load(),kn.addEventListener("seeked",function(){fr||(fr=new to(kn),fr.colorSpace=Pi,Pt[1].flaeche.uBild2.value=fr),fr.needsUpdate=!0})))}let rs=null,Cl=null;function Kv(){rs||(rs=document.createElement("video"),rs.muted=!0,rs.loop=!0,rs.playsInline=!0,rs.setAttribute("playsinline",""),rs.preload="auto",rs.src="/assets/img/ref-schophuis-film.mp4",rs.addEventListener("playing",function(){Cl||(Cl=new to(rs),Cl.colorSpace=Pi,Pt[2].flaeche.uBild2.value=Cl)}))}let Rr,Qi,bo;if(v){Y.toneMapping=lr;let l=new Sr,x="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",w=(ke,nt)=>new gn({uniforms:ke,vertexShader:x,fragmentShader:nt,depthTest:!1,depthWrite:!1,toneMapped:!1}),p=ke=>new Si(4,4,{type:Ji,depthBuffer:ke,minFilter:Ki,magFilter:Ki,generateMipmaps:!1}),I=p(!0),W=5,q=[1.243,0,.597,.044,.277],G=[],ae=[];for(let ke=0;ke<W;ke++)G.push(p(!1)),ke<W-1&&ae.push(p(!1));let re=w({tBild:{value:I.texture},uSchwelle:{value:.6},uWeich:{value:.38},uT:{value:new je}},`uniform sampler2D tBild; uniform float uSchwelle; uniform float uWeich; uniform vec2 uT; varying vec2 vUv;
      vec3 hell(vec2 o) { vec3 c = texture2D(tBild, vUv + o).rgb; return c * smoothstep(uSchwelle, uSchwelle + uWeich, dot(c, vec3(.2126729, .7151522, .072175))); }
      void main() { gl_FragColor = vec4((hell(-uT) + hell(uT) + hell(vec2(uT.x, -uT.y)) + hell(vec2(-uT.x, uT.y))) * .25, 1.0); }`),ue=w({tBild:{value:null},uT:{value:new je}},`uniform sampler2D tBild; uniform vec2 uT; varying vec2 vUv;
      void main() { vec3 s = texture2D(tBild, vUv).rgb * 4.0 + texture2D(tBild, vUv - uT).rgb + texture2D(tBild, vUv + uT).rgb
        + texture2D(tBild, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tBild, vUv + vec2(-uT.x, uT.y)).rgb; gl_FragColor = vec4(s * .125, 1.0); }`),de=w({tKlein:{value:null},tEbene:{value:null},uT:{value:new je},uGew:{value:1},uGewKlein:{value:1}},`uniform sampler2D tKlein; uniform sampler2D tEbene; uniform vec2 uT; uniform float uGew; uniform float uGewKlein; varying vec2 vUv;
      void main() { vec3 s = texture2D(tKlein, vUv + vec2(uT.x * 2.0, 0.0)).rgb + texture2D(tKlein, vUv - vec2(uT.x * 2.0, 0.0)).rgb
        + texture2D(tKlein, vUv + vec2(0.0, uT.y * 2.0)).rgb + texture2D(tKlein, vUv - vec2(0.0, uT.y * 2.0)).rgb
        + 2.0 * (texture2D(tKlein, vUv + uT).rgb + texture2D(tKlein, vUv - uT).rgb + texture2D(tKlein, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tKlein, vUv + vec2(-uT.x, uT.y)).rgb);
        gl_FragColor = vec4(s * (uGewKlein / 12.0) + uGew * texture2D(tEbene, vUv).rgb, 1.0); }`),Ne=w({tBild:{value:I.texture},tSchein:{value:ae[0].texture},uStaerke:{value:.5},uZeit:{value:0},uSaum:{value:7e-4}},`uniform sampler2D tBild; uniform sampler2D tSchein; uniform float uStaerke; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      vec3 neutral(vec3 color) { float x = min(color.r, min(color.g, color.b)), offset = x < .08 ? x - 6.25 * x * x : .04; color -= offset;
        float peak = max(color.r, max(color.g, color.b)); if (peak < .76) return color;
        float d = .24, newPeak = 1.0 - d * d / (peak + d - .76); color *= newPeak / peak;
        float g = 1.0 - 1.0 / (.15 * (peak - newPeak) + 1.0); return mix(color, vec3(newPeak), g); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = texture2D(tBild, vUv).rgb;
        if (uSaum > .000001) { c.r = texture2D(tBild, vUv - v).r; c.b = texture2D(tBild, vUv + v).b; }      /* Farbsaum wie im Korn-Durchgang; vor dem Brechen ist er 0 */
        c = max(neutral(c + uStaerke * texture2D(tSchein, vUv).rgb), 0.0);
        c = mix(pow(c, vec3(.41666)) * 1.055 - .055, c * 12.92, vec3(lessThanEqual(c, vec3(.0031308))));
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`);Qi={strength:.5},bo={uniforms:Ne.uniforms};let he=1;Rr={setPixelRatio(ke){he=ke},setSize(ke,nt){let fe=Math.max(2,Math.round(ke*he)),pt=Math.max(2,Math.round(nt*he));I.setSize(fe,pt),re.uniforms.uT.value.set(1/fe,1/pt);for(let Yt=0;Yt<W;Yt++){let vt=Math.max(2,Math.round(fe*ut/(4<<Yt))),et=Math.max(2,Math.round(pt*ut/(4<<Yt)));G[Yt].setSize(vt,et),ae[Yt]&&ae[Yt].setSize(vt,et)}},render(){if(Y.setRenderTarget(I),Y.render($e,Oe),_.indexOf("schein")<0){l.material=re,Y.setRenderTarget(G[0]),l.render(Y),l.material=ue;for(let ke=1;ke<W;ke++)ue.uniforms.tBild.value=G[ke-1].texture,ue.uniforms.uT.value.set(1/G[ke-1].width,1/G[ke-1].height),Y.setRenderTarget(G[ke]),l.render(Y);l.material=de;for(let ke=W-2;ke>=0;ke--){let nt=ke===W-2?G[W-1]:ae[ke+1],fe=de.uniforms;fe.tKlein.value=nt.texture,fe.tEbene.value=G[ke].texture,fe.uT.value.set(.5/nt.width,.5/nt.height),fe.uGew.value=q[ke],fe.uGewKlein.value=ke===W-2?q[W-1]:1,Y.setRenderTarget(ae[ke]),l.render(Y)}Ne.uniforms.uStaerke.value=Qi.strength}else Ne.uniforms.uStaerke.value=0;l.material=Ne,Y.setRenderTarget(null),l.render(Y)}}}else{let l=new Si(4,4,{type:Ji,samples:h?0:4});Rr=new Nf(Y,l),Rr.addPass(new Bf($e,Oe)),Qi=new gl(new je(256,256),.5,.6,.78),Rr.addPass(Qi),(function(){let x=[1.36,2.45,3.53,4.6,5.7];Qi.separableBlurMaterials.forEach(w=>w.dispose()),Qi.separableBlurMaterials=x.map(function(w){let p=Math.ceil(w*3)+1,I=Qi.getSeperableBlurMaterial(p),W=[];for(let q=0;q<p;q++)W.push(Math.exp(-.5*q*q/(w*w)));return I.uniforms.gaussianCoefficients.value=W,I}),Qi.threshold=.6,Qi.highPassUniforms.smoothWidth.value=.38})(),(function(){let x=Qi.compositeMaterial;Qi.radius=0,x.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],x.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new je(1,1))};let w=(W,q)=>`bik(blurTexture${W}, vUv, uTexel[${q}])`,p=W=>`texture2D(blurTexture${W}, vUv)`;x.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${p(1)} + bloomFactors[1] * ${h?p(2):w(2,1)} + bloomFactors[2] * ${w(3,2)}
        + bloomFactors[3] * ${w(4,3)} + bloomFactors[4] * ${w(5,4)}); }`,x.needsUpdate=!0;let I=Qi.setSize.bind(Qi);Qi.setSize=function(W,q){I(Math.max(8,Math.round(W*ut)),Math.max(8,Math.round(q*ut))),Qi.renderTargetsVertical.forEach((G,ae)=>{x.uniforms.uTexel.value[ae].set(1/G.width,1/G.height)})}})(),Y.toneMapping=ll,Y.toneMappingExposure=1,Rr.addPass(new Of),bo=new ml({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`}),Rr.addPass(bo),_.indexOf("schein")>=0&&(Qi.enabled=!1),_.indexOf("korn")>=0&&(bo.enabled=!1)}function $v(l){let x=l==="p",w=x?4:8,p=null,I,W,q,G,ae,re,ue,de,Ne,he,ke,nt=[],fe=!1,pt=!1,Yt=!1,vt=0,et=0;try{fe=sessionStorage.getItem("lw-ton")==="aus"}catch{}let lt=x?.8:.5,Rt=()=>fe||Yt?0:lt*(1-.8*vt)*(1-.85*et),ht=Le=>440*Math.pow(2,(Le-69)/12),ge=0,Xt=0,ft=0,xn=0,En=0,ui=0,jn=0,Mi=0,Ie=0;function Bt(Le,ze){let Pe=Math.floor(p.sampleRate*Le),Ye=p.createBuffer(2,Pe,p.sampleRate);for(let mt=0;mt<2;mt++){let Qe=Ye.getChannelData(mt);for(let j=0;j<Pe;j++)Qe[j]=(Math.random()*2-1)*(ze?Math.pow(1-j/Pe,ze):1)}return Ye}let pn={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Yn=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],_i=["F","C","Dm","Bb"],Kn={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},In=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],yi=60/76/4,fi=0,kt=0,ts="Dm",Is=!0,Ui=0,tr=0,Ai=0,vr=[],Ht=[38,45,50,52,57,62,64,69],$t=[38,45,50,54,57,62,64,69],Jt=[38,45,50,54,57,62,66,69],_n=[33,45,52,57,61,64,69,73],zt=[Jt,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],_n],Pn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Ce=0,U=0,Me=0,Ge=2.5,Tn=-1,jt=0,Hn=0,Ut=0,si=0,Ri=0,bi=0,Sn=x?pn.Dm.pad:Ht;function ei(){let Le=window.AudioContext||window.webkitAudioContext;if(!Le)return!1;p=(function(){try{return new Le(v?{latencyHint:"playback",sampleRate:32e3}:h?{latencyHint:"playback"}:{})}catch{return new Le}})(),I=p.createGain(),I.gain.value=0;let ze=p.createDynamicsCompressor();ze.threshold.value=-16,ze.ratio.value=4,ze.attack.value=.01,ze.release.value=.3,q=p.createAnalyser(),q.fftSize=1024,I.connect(ze),ze.connect(q),q.connect(p.destination),W=p.createConvolver(),W.buffer=Bt(4.2,2.4);let Pe=p.createGain();Pe.gain.value=.55,W.connect(Pe),Pe.connect(I),ae=p.createBiquadFilter(),ae.type="lowpass",ae.frequency.value=220,ae.Q.value=.4,ae.connect(I),ae.connect(W),G=p.createGain(),G.gain.value=1,G.connect(ae),re=p.createOscillator(),re.frequency.value=5,ue=p.createGain(),ue.gain.value=0,re.connect(ue),ue.connect(G.gain),re.start();for(let Qe=0;Qe<w;Qe++){let j=p.createGain();j.gain.value=0,j.connect(G);let vn=[-6,7].map(function(ns){let di=p.createOscillator();return di.type="sawtooth",di.frequency.value=ht(Sn[Qe]),di.detune.value=ns+(Qe-w/2)*1.3,di.connect(j),di.start(),di}),ps=p.createOscillator(),ai=p.createGain();ps.frequency.value=.05+Qe*.021,ai.gain.value=.008,ps.connect(ai),ai.connect(j.gain),ps.start(),nt.push({g:j,os:vn})}ke=Bt(2,0);let Ye=p.createBufferSource();Ye.buffer=ke,Ye.loop=!0,Ne=p.createBiquadFilter(),Ne.type="bandpass",Ne.frequency.value=500,Ne.Q.value=.7,de=p.createGain(),de.gain.value=0,Ye.connect(Ne),Ne.connect(de),de.connect(I),de.connect(W);let mt=p.createBiquadFilter();return mt.type="highpass",mt.frequency.value=4200,he=p.createGain(),he.gain.value=0,Ye.connect(mt),mt.connect(he),he.connect(I),he.connect(W),Ye.start(),!0}function Qt(Le,ze,Pe){Sn=Le,nt.forEach((Ye,mt)=>Ye.os.forEach(Qe=>Qe.frequency.setTargetAtTime(ht(Le[mt]),Pe,ze)))}function me(Le,ze,Pe){nt.forEach((Ye,mt)=>Ye.g.gain.setTargetAtTime(Le[mt]||0,Pe,ze))}function Se(Le,ze,Pe,Ye,mt,Qe,j){if(!pt||fe||!(ze>0))return;let vn=Math.max(p.currentTime,Pe||0),ps=ht(Le),ai=Ye||1.6,ns=mt||.006,di=p.createGain();di.gain.setValueAtTime(1e-4,vn),di.gain.exponentialRampToValueAtTime(ze,vn+ns),di.gain.exponentialRampToValueAtTime(1e-4,vn+ns+ai);let qi=p.createBiquadFilter();qi.type="lowpass",qi.frequency.value=Math.min(9e3,ps*(Qe||4)),qi.Q.value=.3,qi.connect(di);let qn=p.createOscillator();qn.type=j||"triangle",qn.frequency.value=ps,qn.connect(qi);let Fr=p.createOscillator(),ne=p.createGain();Fr.type="sine",Fr.frequency.value=ps*2,ne.gain.value=.16,Fr.connect(ne),ne.connect(qi);let dt=di;if(p.createStereoPanner){let Ls=p.createStereoPanner();Ls.pan.value=Math.random()-.5,di.connect(Ls),dt=Ls}let zn=p.createGain();zn.gain.value=.55,dt.connect(zn),zn.connect(I),dt.connect(W),qn.start(vn),Fr.start(vn),qn.stop(vn+ns+ai+.1),Fr.stop(vn+ns+ai+.1)}function Te(Le,ze,Pe,Ye){if(!pt||fe||!(ze>0))return;let mt=Math.max(p.currentTime,Pe||0),Qe=p.createOscillator(),j=p.createGain();Qe.type="sine",Qe.frequency.value=ht(Le),j.gain.setValueAtTime(1e-4,mt),j.gain.exponentialRampToValueAtTime(ze,mt+.012),j.gain.exponentialRampToValueAtTime(1e-4,mt+Ye),Qe.connect(j),j.connect(I),Qe.start(mt),Qe.stop(mt+Ye+.1)}function hn(Le,ze,Pe,Ye,mt,Qe,j){if(!pt||fe||!(Le>0))return;let vn=Math.max(p.currentTime,ze||0),ps=j||.01,ai=p.createBufferSource(),ns=p.createBiquadFilter(),di=p.createGain();ai.buffer=ke,ai.loop=!0,ns.type=Ye,ns.frequency.value=mt,ns.Q.value=Qe||.7,di.gain.setValueAtTime(1e-4,vn),di.gain.exponentialRampToValueAtTime(Le,vn+ps),di.gain.exponentialRampToValueAtTime(1e-4,vn+ps+Pe),ai.connect(ns),ns.connect(di),di.connect(I),di.connect(W),ai.start(vn),ai.stop(vn+ps+Pe+.1)}function Vn(){if(fe||!p&&!ei())return!1;if(p.state==="suspended"&&p.resume(),!pt){pt=!0,I.gain.setTargetAtTime(Rt(),p.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Wi(){return ge<=1?"Dm":ge===2?"As":ge===3?Yn[ft]:ge===4?"Cs":_i[Math.floor(Math.max(0,Ai-1)/2)%4]}function rn(Le){let ze=kt%16;ze===0&&ge===5&&Ai++;let Pe=Wi();(Pe!==ts||Is)&&(ts=Pe,Is=!1,Qt(pn[ts].pad,.012,Le));let Ye=pn[ts],mt=1-ui;if(vr.length){let Qe=vr.shift();Se(Qe[0],Qe[1],Le,Qe[2]),Qe[3]&&Se(Qe[3],Qe[1]*.5,Le+yi,Qe[2])}else if(Ui>0&&ge<=2){Ui--;let Qe=y(Math.floor(Xt*In.length)+[0,1,0,2][tr++%4]-1,0,In.length-1);Se(In[Qe],.05+.04*Xt,Le,1.1)}if(ge===0)ze%8===0&&Math.random()<.5&&Se(Ye.toene[Math.floor(Math.random()*4)],.04,Le,2.6);else if(ge===1)ze%8===0&&!Ui&&Math.random()<.5&&Se(Ye.toene[Math.floor(Math.random()*3)]-12,.04,Le,2.4);else if(ge===2)ze%4===0&&Se(ze%8?69:57,.03+.05*En,Le,.9),ze%8===0&&Te(33,.08+.1*En,Le,.8);else if(ge===3||ge===4){(ze===0||ze===8)&&Te(Ye.pad[0]<34?Ye.pad[0]+12:Ye.pad[0],.12+.012*ft,Le,1.4);let Qe=ge===4&&xn>.5&&jn>.2;if(jn>.06?Qe||ze%2===0:ze%4===0&&Math.random()<.6){let j=tr++;Se(Ye.toene[[0,1,2,3,2,1][j%6]]+(ge===4&&j%12>5?12:0),(.028+.03*jn)*(1+.5*xn),Le,1)}ge===4&&ze%4===0&&Te(36,.05+.12*xn,Le,.5)}else{(ze===0||ze===8||ze===14)&&Te(Ye.pad[0]+12,(ze===14?.1:.16)*(.4+.6*mt),Le,1.3),(ze===0||ze===8)&&jn>.05&&Te(31,.16*Math.min(1,jn*2)*mt,Le,.22);let Qe=tr++;if((jn>.06?ze%2===0:ze%4===0)&&Se(Ye.toene[[0,2,1,3,2,1,3,2][Qe%8]]+(Qe%16>7?12:0),(.022+.03*jn)*(.3+.7*mt),Le,1.1),ze===0||ze===8){let j=Kn[ts];j&&Se(j[Math.max(0,Ai-1)%2*2+(ze?1:0)],.05*(.5+.5*mt),Le,2.6,.03,3)}}kt++}function Et(Le,ze){if(Mi+=Le,Mi>.15){Mi=0;let Pe=ge===0?240:ge===1?240+420*Xt:ge===2?700+500*En:ge===3?900+150*ft:ge===4?2100+1500*xn:500+2900*(1-.75*ui),Ye=ge<=1?.6+.3*Xt:ge===2?.95:ge===3?.8+.04*ft:ge===4?1.1+.2*xn:1.15-.45*ui;ae.frequency.setTargetAtTime(Pe+2400*Ie,ze,.4),me([.1,.085,.075,.065].map(mt=>mt*Ye),.6,ze)}for(fi<ze-.5&&(fi=ze+.02);fi<ze+.14;)rn(fi),fi+=yi}function Wt(Le,ze){let Pe=ge===4?f(.93,1,xn):0;if(bi-=Le,ge===5){if(Ut+=Hn,Ut>1e3&&bi<=0){Ut=0,Ce=(Ce+1)%zt.length;let mt=1-.7*ui;Te(zt[Ce][0]+12,.12*mt,ze,1.8),Se(zt[Ce][7]+12,.04*mt,ze,3,.08,3),Ie=Math.max(Ie,.25*mt)}}else Ut=0;ge===5||ge===3?(si+=Hn,si>130&&(si=0,Se(Sn[2+[0,2,1,3,2,4,3,5][Ri++%8]]+12,(.018+.03*jn)*(1-.6*ui)*(ge===3?.7:1),ze,1.8,.02,3))):si=0;let Ye=ge<=2?Ht:ge===3?ft>=5?Jt:ft>=2?$t:Ht:ge===4?_n:zt[Ce];if(Ye!==Sn&&Qt(Ye,.015,ze),Mi+=Le,Mi>.12){Mi=0;let mt=ge===2||ge===4?1:.72+.6*jn,Qe=[.085,.075,.07,.06,.055,.05,.045,.04],j=Qe.map(function(ps,ai){let ns=ge===0?ai<2?.5:0:ge===1?ai<2?.5+.3*Xt:y(Xt*7-(ai-2),0,1)*.9:ge===2?1+.15*En:ge===3?1+.05*ft:ge===4?(1.25+.35*xn)*(1-.75*Pe):(1.2-.6*ui)*(ai>5?.8:1);return ps*ns*mt});me(j,ge===4?.25:.4,ze);let vn=ge===0?200:ge===1?200+700*Xt:ge===2?950+400*En:ge===3?1100+170*ft:ge===4?(2400+2200*xn)*(1-.6*Pe):600+2200*(1-.7*ui);ae.frequency.setTargetAtTime(vn*.6*(.8+.55*jn)+1300*Ie,ze,ge===4?.2:.35),ue.gain.setTargetAtTime(ge===4?.3*xn*(1-Pe):0,ze,.2),re.frequency.setTargetAtTime(5+5*xn,ze,.3),he.gain.setTargetAtTime(ge===4?.02*xn*(1-Pe):ge===5?.005*(1-ui):0,ze,.3)}ge===4&&(Me-=Le,Me<=0&&(Me=.62-.36*xn,Te(33,(.06+.16*xn)*(1-Pe),ze,.28))),Ge-=Le,Ge<=0&&ge!==4&&ge!==2&&(Ge=ge===5?2+Math.random()*3:3.5+Math.random()*4,Se(Sn[3+Math.floor(Math.random()*5)]+12,(ge===5?.028:.018)*(1-.5*ui),ze,3.2,.12,3))}return{start:Vn,laeuft:()=>pt&&!fe,aus:()=>fe,schalte(){fe=!fe;try{sessionStorage.setItem("lw-ton",fe?"aus":"an")}catch{}return fe?(p&&I.gain.setTargetAtTime(0,p.currentTime,.15),pt=!1):Vn(),!fe},takt(Le,ze,Pe,Ye,mt){if(!pt||fe)return;let Qe=p.currentTime;Math.abs((mt||0)-vt)>.02&&(vt=mt||0,Yt||I.gain.setTargetAtTime(Rt(),Qe,2.2)),ge=Ye?5:ze<Z.ideen[0]?0:ze<Z.ring[0]?1:ze<Z.zuend?2:ze<Z.linie?3:4,ze<Z.loesungen-.02?ft=0:ze>=Z.linie&&(ft=8),ze<Z.ideen[0]?Xt=0:ze>=Z.ring[0]&&(Xt=1),xn=f(Z.linie,Ze,ze),En=f(Z.ring[0],Z.zuend,ze),ui=f(.84,.97,ze);let j=Math.min(1,Math.abs(Pe)*9);if(jn+=(j-jn)*(1-Math.exp(-Le*4)),Ie*=Math.exp(-Le*.55),de.gain.setTargetAtTime(j*(x?.06:.1),Qe,.12),Ne.frequency.setTargetAtTime(350+j*1500,Qe,.2),!jt){let vn=document.querySelector(".lw-weg");jt=Math.max(4e3,(vn?vn.offsetHeight:0)-innerHeight)}Hn=Tn<0?0:Math.abs(ze-Tn)*jt,Tn=ze,x?Et(Le,Qe):Wt(Le,Qe)},ereignis(Le,ze){if(!pt||fe)return;let Pe=p.currentTime;if(x)if(Le==="idee")Xt=y(ze,0,1);else if(Le==="wunsch"){let Ye=y(Math.floor(Xt*In.length),0,In.length-1);hn(.05,Pe,.035,"bandpass",2600,1,.003),Se(In[Ye],.095,Pe,2.2,.004),Se(In[Ye]+7,.045,Pe+.09,2.2)}else if(Le==="ring")Is=!0,Se(69,.07,Pe,3,.05),Se(76,.04,Pe+.1,2.8,.05);else if(Le==="enger")hn(.035,Pe,1,"bandpass",1400,.8,2.2);else if(Le==="zuenden2")ge=3,ft=0,kt=0,fi=Pe+.03,Is=!0,Te(34,.42,Pe,2.4),Te(46,.2,Pe,2),hn(.1,Pe,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((Ye,mt)=>Se(Ye,.07,Pe+.035*mt,3.4)),Ie=.4;else if(Le==="muendung"){ft=Math.max(ft,Math.min(8,ze+1)),Is=!0;let Ye=pn[Yn[ft]];Se(Ye.toene[3]+12,.055,Pe,2.6,.02),Te(Ye.pad[0]<34?Ye.pad[0]+12:Ye.pad[0],.14,Pe,1.6)}else if(Le==="bruch")ge=5,Ai=0,kt=0,fi=Pe+.03,Is=!0,tr=0,Te(29,.5,Pe,3.2),Te(41,.3,Pe,2.8),hn(.12,Pe,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((Ye,mt)=>Se(Ye,.075,Pe+.03*mt,4.2)),Ie=1;else if(Le==="bahn")vr.length<4&&vr.push([[65,67,69,72,74,77,81][ze%7],.06,2.2]);else if(Le==="werk"){let Ye=pn[ts];Te(Ye.pad[0]+12,.25,Pe,2.2),hn(.05,Pe,2,"highpass",2500,.5,.25),Ye.toene.concat([Ye.toene[0]+12,Ye.toene[2]+12]).forEach((mt,Qe)=>Se(mt+12,.055,Pe+.04*Qe,3.6)),Ie=.5}else Le==="welle"?vr.length<3&&vr.push([pn[ts].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Le==="zuenden"?(Se(74,.09,Pe,2.6),Se(81,.05,Pe+.12,2.4)):Le==="funke"?(Se(62,.08,Pe,2.6),Se(69,.06,Pe+.14,2.6),Se(74,.05,Pe+.28,2.8)):Le==="feld"?(Se(77,.04,Pe,2.4),Se(81,.03,Pe+.12,2.4)):Le==="tipp"&&Se([72,74,77,79,81,84][ze%6],.018,Pe,.7);else if(Le==="idee")Xt=y(ze,0,1);else if(Le==="wunsch"){let Ye=Pn[y(Math.floor(Xt*Pn.length),0,Pn.length-1)];hn(.05,Pe,.035,"bandpass",2600,1,.003),Se(Ye,.09,Pe,2.6,.006,3),Se(Ye+7,.04,Pe+.08,2.4,.01,3),G.gain.setTargetAtTime(1.18,Pe,.03),G.gain.setTargetAtTime(1,Pe+.09,.22)}else Le==="ring"?(Se(69,.05,Pe,3.6,.45,2.5),Se(76,.03,Pe+.1,3.4,.5,2.5)):Le==="enger"?hn(.05,Pe,1,"bandpass",1400,.8,2.2):Le==="zuenden2"?(Te(26,.5,Pe,2.6),Te(38,.3,Pe,2.2),hn(.14,Pe,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((Ye,mt)=>Se(Ye,.05,Pe+.02*mt,4,.15,2.5)),Ie=.5):Le==="muendung"?(ft=Math.max(ft,Math.min(8,ze+1)),Se([62,64,66,69,71,74,76,78][ze%8],.055,Pe,3.2,.18,2.5),Te(38,.1,Pe,1.6)):Le==="bruch"?(ge=5,Ce=0,U=0,Te(26,.6,Pe,3.6),Te(38,.35,Pe,3.2),hn(.07,Pe,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Ye,mt)=>Se(Ye,.05,Pe+.015*mt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(Ye=>Se(Ye[0],.075,Pe+Ye[1],Ye[2],.07,3.5)),Ie=1):Le==="bahn"?(Ce=[0,2,1,3,0,2,3][ze%7],bi=2.5,Ut=0,Te(zt[Ce][0]+12,.16,Pe,2),hn(.03,Pe,1.2,"highpass",2200,.5,.15),Se([62,66,69,74,78,81,86][ze%7],.06,Pe,2.8,.05,3),Se(zt[Ce][5]+12,.035,Pe+.12,2.6,.05,3),Ie=Math.max(Ie,.4)):Le==="werk"?(Ce=0,bi=4,Ut=0,Te(26,.42,Pe,3),Te(38,.3,Pe,2.6),hn(.05,Pe,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Ye,mt)=>Se(Ye,.045,Pe+.015*mt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(Ye=>Se(Ye[0],.06,Pe+Ye[1],Ye[2],.07,3.5)),Ie=.8):Le==="welle"?Se(Sn[4+Math.floor(Math.random()*4)]+12,.035,Pe,2.6,.06,2.5):Le==="zuenden"?(Se(74,.06,Pe,2.8,.02,3),Se(81,.03,Pe+.1,2.6,.02,3)):Le==="funke"?(Se(62,.05,Pe,3,.05,3),Se(69,.04,Pe+.15,3,.05,3),Se(74,.035,Pe+.3,3,.05,3)):Le==="feld"?(Se(74,.03,Pe,2.4,.03,3),Se(81,.02,Pe+.12,2.4,.03,3)):Le==="tipp"&&Se([74,76,78,81,83,86][ze%6],.014,Pe,.7,.02,2.5)},ducke(Le){Yt=Le,p&&pt&&I.gain.setTargetAtTime(Rt(),p.currentTime,Le?.25:.8)},pegel(){if(!q)return 0;let Le=new Float32Array(q.fftSize);q.getFloatTimeDomainData(Le);let ze=0;for(let Pe=0;Pe<Le.length;Pe++)ze+=Le[Pe]*Le[Pe];return Math.sqrt(ze/Le.length)},zustand(){return p?p.state:"keiner"},leiser(){return vt},stille(Le){Math.abs(Le-et)<.01||(et=Le,p&&pt&&!Yt&&I.gain.setTargetAtTime(Rt(),p.currentTime,.6))},stilleWert(){return et}}}let tn=r==="p"||r==="q"?$v(r):(function(l){let x=/^s[2-5]$/.test(l)?+l[1]:0,w=x>=2;w&&(l="s");let p=null,I,W,q,G,ae=[],re,ue,de=!1,Ne=!1,he=!1,ke=0,nt=0,fe=0,pt=0,Yt=1.5;try{de=sessionStorage.getItem("lw-ton")==="aus"}catch{}let vt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],et=l==="x"||l==="y",lt=l==="v"||l==="w"||et,Rt=l==="z"||l==="zz",ht=l==="zz",ge=/^z[1-4]$/.test(l),Xt=ge?+l[1]:0,ft=l==="x"||Rt?"t":l==="y"?"w":ge?["t","u","w","v"][Xt-1]:l,xn=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:ft==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:ft==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:ft==="t"?[vt[2],vt[3],vt[0],vt[1]]:ft==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:vt,En=ft==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:ft==="u"||ft==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],ui=ft==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:ft==="u"||ft==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],jn=ft==="t"?41:ft==="w"?40:38,Mi=ft==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:ft==="u"||ft==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Ie=1,Bt=0,pn=null,Yn=-1,_i=null,Kn=null,In=0,yi=l==="s"||l==="t"||l==="u"||lt||Rt||ge,fi=l==="r"||yi,kt=1,ts=.55,Is=0,Ui=()=>de||he?0:ts*(1-.8*ke)*(1-.85*Is)*(1-.75*In),tr={};function Ai(u,g){let m=u+"/"+(g||0);if(tr[m])return tr[m];let b=Math.floor(p.sampleRate*u),S=tr[m]=p.createBuffer(2,b,p.sampleRate);for(let T=0;T<2;T++){let R=S.getChannelData(T);for(let B=0;B<b;B++)R[B]=(Math.random()*2-1)*(g?Math.pow(1-B/b,g):1)}return S}function vr(){let u=window.AudioContext||window.webkitAudioContext;if(!u)return!1;p=(function(){try{return new u(v?{latencyHint:"playback",sampleRate:32e3}:h?{latencyHint:"playback"}:{})}catch{return new u}})(),I=p.createGain(),I.gain.value=0;let g=p.createDynamicsCompressor();g.threshold.value=-16,g.ratio.value=4,g.attack.value=.01,g.release.value=.3,G=p.createAnalyser(),G.fftSize=1024,I.connect(g),g.connect(G),G.connect(p.destination),q=p.createConvolver(),q.buffer=Ai(h?2.4:3.8,2.6);let m=p.createGain();m.gain.value=.6,q.connect(m),m.connect(I),W=p.createBiquadFilter(),W.type="lowpass",W.frequency.value=230,W.Q.value=.5,W.connect(I),W.connect(q),xn[0].forEach(function(S,T){let R=p.createGain();R.gain.value=0,R.connect(W);let B=[-7,6].map(function(J){let Q=p.createOscillator();return Q.type="sawtooth",Q.frequency.value=S,Q.detune.value=J+(T-2)*1.5,Q.connect(R),Q.start(),Q}),H=p.createOscillator(),X=p.createGain();H.frequency.value=.05+T*.023,X.gain.value=.012,H.connect(X),X.connect(R.gain),H.start(),ae.push({g:R,os:B})});let b=p.createBufferSource();return b.buffer=Ai(2,0),b.loop=!0,ue=p.createBiquadFilter(),ue.type="bandpass",ue.frequency.value=500,ue.Q.value=.7,re=p.createGain(),re.gain.value=0,b.connect(ue),ue.connect(re),re.connect(I),re.connect(q),b.start(),pn=Ai(.05,1.5),fi&&(_i=Ai(.3,2),Kn=Ai(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(S=>Ai(S[0],S[1])),!0}function Ht(u,g,m,b,S){if(!Ne||de)return;let T=p.currentTime+(m||0),R=b||2.4;u*=kt;let B=p.createGain();B.gain.setValueAtTime(0,T),B.gain.linearRampToValueAtTime(g,T+.008),B.gain.exponentialRampToValueAtTime(1e-4,T+R);let H=p.createOscillator();H.type="sine",H.frequency.value=u,H.connect(B);let X=p.createOscillator(),J=p.createGain();X.type="sine",X.frequency.value=u*2.76,J.gain.value=.22,X.connect(J),J.connect(B);let Q=B;S&&(Q=p.createGain(),B.connect(Q),S.push({g:Q,von:T,bis:T+R}));let k=Q;if(p.createStereoPanner){let it=p.createStereoPanner();it.pan.value=Math.random()*1.4-.7,Q.connect(it),k=it}let Ae=p.createGain();Ae.gain.value=.45,k.connect(Ae),Ae.connect(I),k.connect(q),H.start(T),X.start(T),H.stop(T+R+.1),X.stop(T+R+.1)}function $t(u,g){if(!Ne||de)return;let m=p.currentTime;Ht(u,g,0,1.1),u<900&&Ht(u*2,g*.5,0,.8);let b=p.createBufferSource(),S=p.createBiquadFilter(),T=p.createGain();b.buffer=pn,S.type="bandpass",S.frequency.value=2600,S.Q.value=1,T.gain.setValueAtTime(g*1.1,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.04),b.connect(S),S.connect(T),T.connect(I),b.start(m)}let Jt=u=>440*Math.pow(2,(u-69)/12)*kt,_n=u=>Math.max(p.currentTime,u||0),zt=ge?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][Xt-1]:ft==="v"?[43,40,36,38]:ft==="w"?[45,49,50,52]:ft==="t"?[41,36,38,34]:ft==="u"?[38,36,43,45]:[38,34,41,36],Pn=[38,41,43,45],Ce=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],U=60/(ge?[92,100,112,76][Xt-1]:ft==="u"?104:ft==="w"?80:92)/2,Me=0,Ge=0,Tn=0,jt=0,Hn=0,Ut=0,si=0,Ri=-1,bi=0,Sn=0,ei=0,Qt=0,me=0,Se=-1,Te=-1,hn=0,Vn=0,Wi=0,rn=0,Et=0,Wt=0,Le=0,ze=0,Pe=0,Ye=[],mt=!1;function Qe(u,g){fe=u;let m=_n(g);ae.forEach((b,S)=>b.os.forEach(function(T){T.frequency.cancelScheduledValues(m),T.frequency.setTargetAtTime(xn[u][S]*kt,m,.04)}))}function j(u,g,m,b,S,T){if(Ye.length>40){let it=p?p.currentTime:0;Ye=Ye.filter(Vt=>Vt.bis>it)}if(!Ne||de||!(g>0))return;g*=2.8;let R=_n(m),B=Jt(u),H=S||.07,X=Math.max(.2,b||1.2),J=p.createGain();J.gain.setValueAtTime(1e-4,R),J.gain.linearRampToValueAtTime(g,R+H),J.gain.setTargetAtTime(g*.7,R+H,.35),J.gain.setTargetAtTime(1e-4,R+X,.18);let Q=p.createBiquadFilter();Q.type="lowpass",Q.Q.value=.4,Q.frequency.value=Math.min(T?3200:2400,B*(T||3.2)),Q.connect(J),[[B,"sawtooth",.5],[B,"triangle",.6],[B/2,"triangle",.45]].forEach(function(it){let Vt=p.createOscillator(),fn=p.createGain();Vt.type=it[1],Vt.frequency.value=it[0],fn.gain.value=it[2],Vt.connect(fn),fn.connect(Q),Vt.start(R),Vt.stop(R+X+1.3)});let k=p.createGain();J.connect(k),Ye.push({g:k,von:R,bis:R+X+1.4});let Ae=p.createGain();Ae.gain.value=.5,k.connect(Ae),Ae.connect(I),k.connect(q)}function vn(u){Ye.forEach(g=>{g.bis>u&&g.g.gain.setTargetAtTime(0,u,.045)}),Ye=[]}let ps=h?.45:.25,ai=[],ns=0,di=-9;function qi(u,g,m){if(!(g<p.currentTime+.03)&&(ai.push({g:u,von:g,bis:m}),ai.length>120)){let b=p.currentTime;ai=ai.filter(S=>S.von>b)}}function qn(u){ai.forEach(function(g){g.von>u+.012&&(g.g.gain.cancelScheduledValues(u),g.g.gain.setValueAtTime(0,u))}),ai=[],Ye=Ye.filter(function(g){return g.von>u+.012?(g.g.gain.cancelScheduledValues(u),g.g.gain.setValueAtTime(0,u),!1):!0})}function Fr(u){for(rn<u-.5&&(rn=u+.02);rn<u-.06;)Et%8===0&&(Et>>3)%4===0&&Wt++,Et++,rn+=U;for(;rn<u+ps;)(ge?ox:Rt?j1:et?$1:lt?Z1:l==="t"?V1:l==="u"?W1:w?px:z1)(rn),rn+=U}function ne(u,g,m){if(!Ne||de||!(g>0))return;g*=1.3;let b=_n(m),S=Jt(u),T=p.createOscillator(),R=p.createOscillator(),B=p.createGain(),H=p.createGain();T.type="sine",T.frequency.value=S,R.type="sine",R.frequency.value=S*2,B.gain.value=.5,R.connect(B),B.connect(H),T.connect(H),H.gain.setValueAtTime(1e-4,b),H.gain.exponentialRampToValueAtTime(g,b+.005),H.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let X=p.createGain();X.gain.value=.4,H.connect(I),H.connect(X),X.connect(q),T.start(b),R.start(b),T.stop(b+1.2),R.stop(b+1.2);let J=p.createBufferSource(),Q=p.createBiquadFilter(),k=p.createGain();J.buffer=_i,Q.type="lowpass",Q.frequency.value=260,Q.Q.value=.7,k.gain.setValueAtTime(g*1.2,b),k.gain.exponentialRampToValueAtTime(1e-4,b+.22),J.connect(Q),Q.connect(k),k.connect(I),J.start(b),qi(H,b,b+1.2),qi(k,b,b+.3)}function dt(u,g,m){if(!Ne||de||!(g>0))return;g*=2.6;let b=_n(m),S=Jt(u),T=p.createGain(),R=p.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(g,b+.01),T.gain.exponentialRampToValueAtTime(1e-4,b+.24),R.type="lowpass",R.frequency.value=1e3,R.Q.value=.5,R.connect(T),[[S,.6],[S*2,.3]].forEach(function(H){let X=p.createOscillator(),J=p.createGain();X.type="sawtooth",X.frequency.value=H[0],J.gain.value=H[1],X.connect(J),J.connect(R),X.start(b),X.stop(b+.3)});let B=p.createGain();B.gain.value=.6,T.connect(B),B.connect(I),T.connect(q),qi(T,b,b+.3)}function zn(u,g){if(!Ne||de||!(u>0))return;let m=_n(g),b=p.createBufferSource(),S=p.createBiquadFilter(),T=p.createGain();b.buffer=pn,S.type="bandpass",S.frequency.value=1500,S.Q.value=.6,T.gain.setValueAtTime(u,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.045),b.connect(S),S.connect(T),T.connect(I),T.connect(q),b.start(m),qi(T,m,m+.1)}function Ls(u,g,m){if(!Ne||de)return;let b=_n(g),S=p.createBufferSource(),T=p.createBiquadFilter(),R=p.createGain();S.buffer=Kn,S.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(u,b+m),R.gain.exponentialRampToValueAtTime(1e-4,b+m+.08),S.connect(T),T.connect(R),R.connect(I),R.connect(q),S.start(b),S.stop(b+m+.2)}function as(u,g,m,b,S,T,R){(R||Ce)[u].forEach(function(B){j(B[0],b,g+B[1]*m,B[2]*m*.95),T&&j(B[0]-12,b*.55,g+B[1]*m,B[2]*m*.95,.06,4.2),S&&Ht(Jt(B[0]+12)/kt,b*.5,Math.max(0,g+B[1]*m-p.currentTime),2.2,Ye)})}function B1(u,g,m,b,S,T){if(!bi){let Q=document.querySelector(".lw-weg");bi=Math.max(4e3,(Q?Q.offsetHeight:0)-innerHeight)}let R=Ri<0?0:g-Ri,B=Math.abs(R)*bi,H=R>0;Ri=g,si=g,Me=b?5:g<Z.ideen[0]?0:g<Z.ring[0]?1:g<Z.zuend?2:g<Z.linie?3:4,g<Z.loesungen-.02?Ge=0:g>=Z.linie&&(Ge=8),g<Z.ideen[0]?Bt=0:g>=Z.ring[0]&&(Bt=1),Tn=Me===4?y((g-Z.linie)/(Ze-Z.linie),0,1):0,jt=f(.84,.97,g),Hn+=(T-Hn)*(1-Math.exp(-u*4));let X=Math.min(1,Hn*1.6);Ut+=(X-Ut)*(1-Math.exp(-u*(X>Ut?5:.7))),yi&&S<Le&&(Ut=Math.max(Ut,.7));let J=Me===4&&!yi?f(.93,.985,Tn):0;(Math.abs(J-In)>.03||J===0!=(In===0))&&(In=J,he||I.gain.setTargetAtTime(Ui(),S,.08)),w&&fx(u,S,T),l==="r"?O1(B,H,S):Fr(S)}function O1(u,g,m){if(Me===0||Me===2)fe!==0&&m>Vn&&Qe(0),hn=0;else if(Me===1){let S=Math.min(3,Math.floor(Bt*4));S!==hn&&(hn=S,Qe(S),g&&(j(zt[S]+12,.05,0,2.8,.25),ne(zt[S],.12)))}let b=-1;if(Me===4&&Tn<.93&&(b=Math.min(31,Math.floor(Tn/.93*32))),b!==Se){if(b>=0&&g&&m-me>.05){me=m;let S=b>>3;S!==Te&&(Te=S,Qe([0,2,1,0][S]),j([69,72,74,76][S],.06+.012*S,0,2.4,.12),ne(Pn[S],.22+.06*S)),dt(Pn[S]+(b%2?12:0),(.05+.05*Tn)*(b%4===0?1.3:1)),b%4===2&&ne(Pn[S],.08+.12*Tn),b===26&&Ls(.05,0,1.2)}Se=b}if(Me!==4&&(Te=-1),(Me===3||Me===5)&&m>Vn){Sn+=u;let S=Me===3?115:95*(1+1.5*jt);if(Sn>=S&&(Sn=0,m-me>.07)){me=m;let T=ei%16,R=1-.65*jt;Me===5&&T===0&&ei>0&&(Qt=(Qt+1)%4,Qe(Qt),ne(zt[Qt],.2*R),jt<.3&&m-Wi>1.7&&(Wi=m,as(Qt,m+.02,.36,.06,!1))),dt(zt[fe]+[0,12,7,12][T%4],Me===3?.03+.03*Hn:(.035+.045*Hn)*R),ei++}}else Sn=0}function z1(u){let g=Et%8,m=(Et>>3)%4;g===0&&m===0&&Wt++;let b=Me===0||Me===2||Me===4&&Tn>.55,S=b?0:m,T=zt[S],R=Ut,B=1-.7*jt;if(g===0&&S!==fe&&Qe(S,u),Me===0)g===0&&ne(38,.04,u);else if(Me===1)g===0&&(ne(T,.07+.1*R,u),j(T+12,.023+.016*Bt,u,U*7,.3)),R>.12&&dt(T+(g%2?12:0),.02+.035*R,u);else if(Me===2){let H=f(Z.ring[0],Z.zuend,si);g%2===0&&ne(g%4?45:38,.06+.2*H,u),dt(38+(g%2?12:0),.03+.05*H,u),g===0&&j(57,.04+.03*H,u,U*7,.2)}else if(Me===3)g===0?ne(T,.16+.1*R,u):g===4&&ne(T,.07+.06*R,u),dt(T+(g%2?12:0),.03+.04*R,u),g===0&&Ge>=[1,3,5,7][m]&&as(m,u,U*2,.05+.03*R+.004*Ge,Ge>=7);else if(Me===4){let H=Tn;if(In<.5){g===0||g===4||H>.5&&(g===3||g===6)?ne(T,(g===0?.2:.12)+.14*H,u):H>.72&&ne(38,.05+.5*(H-.72),u),H>.84&&ne(38,.04+.45*(H-.72),u+U/2),dt(T+(g%2?12:0),.045+.05*H,u),H>.3&&(zn(.012+.035*H,u),zn(.008+.025*H,u+U/2));let X=Math.min(3,Math.floor(H*4));if(X!==Te||g===0&&u-Pe>U*3.5){let J=X!==Te;Te=X,Pe=u,j([69,72,74,76][X],.06+.04*H,u,U*(J&&g?5:7.5),.1),X===3&&(j(64,.05,u,U*7.5,.12),j(57,.05,u,U*7.5,.12))}}}else{let H=(.25+.75*R)*B,X=[.4,0,0,.16,.28,0,.2,0][g],J=Wt===1&&mt,Q=Math.abs(u-di)>.05;X&&Q&&(jt<.6||g===0)&&ne(T,X*H,u),J&&g===0&&ne(T-12,.19*H,u),jt<.6&&Q&&dt(T+(g%2?12:0),(.03+.05*R)*B,u),g===0&&(Wt%2===1&&jt<.5?as(m,u,U*2,(.05+.05*R)*B,!0,J):j(T+24,(.035+.02*R)*B,u,U*7.5,.25)),Wt%2===0&&(g===2||g===5)&&jt<.6&&Ht(En[4+Et*3%6],.03*H,Math.max(0,u-p.currentTime),2)}Me!==4&&(Te=-1),Et++}let Nr=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Do=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],k1=[69,67,74,76],H1=[[66,67,71,74],[69,72,74,76]],Su=[0,7,12,0,7,12,0,7],zd=[1.4,.8,.85,1.25,.8,.85,1.25,.8],wu=0;function kd(u){let g=Math.max(u,rn);for(;g-U>u+.01;)g-=U;if(g-ze>U*.9){ze=g;let m=zt[fe]||zt[0];ne(m>46?m-12:m,.14,g),dt(m+12,.07,g)}}function ys(u,g){let m=p.createBufferSource(),b=p.createBiquadFilter(),S=p.createGain();m.buffer=Ai(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,S.gain.setValueAtTime(1e-4,u),S.gain.exponentialRampToValueAtTime(g,u+.03),S.gain.exponentialRampToValueAtTime(1e-4,u+1.25),m.connect(b),b.connect(S),S.connect(I),S.connect(q),m.start(u)}function V1(u){let g=Et%8,m=(Et>>3)%4;g===0&&m===0&&Wt++,kt!==1&&Me!==5&&g===0&&(kt=1,fe=-1);let b=Me===0||Me===2?0:Me===4&&Tn>.55?1:m,S=zt[b],T=Ut,R=1-.7*jt;if(g===0&&b!==fe&&Qe(b,u),Me===0)g===0&&ne(41,.04,u);else if(Me===1)g===0&&(ne(S,.07+.1*T,u),j(S+12,.023+.016*Bt,u,U*7,.3),j(S+19,.011+.01*Bt,u,U*7,.4)),T>.12&&dt(S+(g%2?12:0),.02+.035*T,u);else if(Me===2){let B=f(Z.ring[0],Z.zuend,si);g%2===0&&ne(g%4?36:41,.06+.2*B,u),dt(41+(g%2?12:0),.03+.05*B,u),g===0&&j(60,.04+.03*B,u,U*7,.2)}else if(Me===3)g===0?ne(S,.16+.1*T,u):g===4&&ne(S,.07+.06*T,u),dt(S+[0,12,7,12][g%4],.03+.04*T,u),g===0&&Ge>=[1,3,5,7][m]&&as(m,u,U*2,.05+.03*T+.004*Ge,Ge>=7,!1,Nr);else if(Me===4){let B=Tn;g===0||g===4||B>.5&&(g===3||g===6)?ne(S,(g===0?.2:.12)+.14*B,u):B>.72&&ne(36,.05+.5*(B-.72),u),B>.84&&ne(36,.04+.45*(B-.72),u+U/2),dt(S+(g%2?12:0),.045+.05*B,u),B>.3&&(zn(.012+.035*B,u),zn(.008+.025*B,u+U/2));let H=Math.min(3,Math.floor(B*4));if(H!==Te||g===0&&u-Pe>U*3.5){let X=H!==Te;Te=H,Pe=u,j([67,72,74,76][H],.06+.04*B,u,U*(X&&g?5:7.5),.1),H===3&&(j(72,.042,u,U*7.5,.12),j(67,.042,u,U*7.5,.12),j(60,.036,u,U*7.5,.12))}}else{let B=(.25+.75*T)*R,H=[.42,0,0,.14,.28,0,.2,.1][g],X=Wt===1&&mt,J=Wt%2===1;H&&(jt<.6||g===0)&&ne(S,H*B,u),X&&g===0&&ne(S-12,.19*B,u),jt<.6&&dt(S+[0,12,7,12][g%4],(.03+.05*T)*R,u),g===0&&(jt<.5?(j(S+12,(.026+.02*T)*R,u,U*7.5,.2,4.5),as(m,u,U*2,(.05+.05*T)*R,J||X,!J||X,J?Nr:Do)):j(S+24,(.035+.02*T)*R,u,U*7.5,.25))}Me!==4&&(Te=-1),Et++}function G1(u,g,m){let b=U*2;if(u==="ring")j(48,.05,0,3.2,.3),j(55,.04,0,3.2,.3),ne(48,.22);else if(u==="muendung")Ge=Math.max(Ge,Math.min(8,g+1)),kd(m);else if(u==="zuenden2")kt=1,qn(m),Ge=0,Me=3,Et=0,rn=m+.03,ne(29,.28),as(0,m+.04,b,.08,!0,!1,Nr);else if(u==="bruch"){let S=m+2*b;kt=1,qn(m),vn(m),Me=5,Et=0,Wt=0,mt=!0,rn=S,Ut=Math.max(Ut,.8),Le=S+8*b,Te=-1,In=0,he||I.gain.setTargetAtTime(Ui(),m,.015),Qe(0,m),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>j(T[0],T[1],m+.015,b*2.3,.045,T[2])),ne(41,.3,m+.015),ne(41,.15,m+b),dt(41,.07,m+b),ne(48,.2,m+1.5*b),dt(48,.08,m+1.5*b),ne(48,.25,m+1.75*b),dt(53,.09,m+1.75*b),Ls(.035,m+.9*b,1.05*b)}else if(u==="werk"){let S=m+2*b;qn(m),vn(m),kt=g?Math.pow(2,2/12):1,Et=0,Wt=0,mt=!0,rn=S,Ut=Math.max(Ut,.7),Le=S+8*b,Qe(0,m),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>j(T[0],T[1],m+.012,b*2.2,.04,T[2])),ne(41,.4,m+.012),ne(29,.2,m+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>Ht(Jt(T[0])/kt,T[1],.015,4.5)),ys(m,.06),ne(36,.14,m+b),ne(36,.19,m+1.5*b),dt(48,.07,m+1.5*b),ne(36,.25,m+1.75*b),dt(48,.09,m+1.75*b),Ls(.03,m+.9*b,1.05*b)}}function W1(u){let g=Et%8,m=(Et>>3)%4;g===0&&m===0&&Wt++;let b=Me===0||Me===2||Me===4&&Tn>.55,S=b?0:m,T=zt[S],R=Ut,B=1-.7*jt,H=g===0||g===3||g===6;if(g===0&&S!==fe&&Qe(S,u),Me===0)g===0&&ne(38,.04,u);else if(Me===1)g===0&&(ne(T,.07+.1*R,u),j(T+12,.022+.015*Bt,u,U*7,.3),j(T+19,.013+.012*Bt,u,U*7,.4)),R>.12&&da(T,.018+.03*R,u,g);else if(Me===2){let X=f(Z.ring[0],Z.zuend,si);H&&ne(38,.06+.2*X,u),da(38,.03+.045*X,u,g),g===0&&(j(57,.04+.03*X,u,U*7,.2),j(50,.03+.02*X,u,U*7,.2))}else if(Me===3){if(g===0?ne(T,.16+.1*R,u):H&&ne(T,.06+.06*R,u),da(T,.028+.038*R,u,g,Ge>=5),g===0&&Ge>=[1,3,5,7][m]){let X=k1[m];j(X,.045+.03*R+.004*Ge,u,U*7.5,.2,4),j(X-12,.03+.015*R,u,U*7.5,.25,4),Ge>=7&&Ht(Jt(X+12)/kt,.03,Math.max(0,u-p.currentTime),2.6,Ye)}}else if(Me===4){let X=Tn;H?ne(T,(g===0?.2:.11)+.14*X,u):X>.72&&ne(38,.05+.5*(X-.72),u),X>.84&&ne(38,.04+.45*(X-.72),u+U/2),da(T,.04+.045*X,u,g,X>.4),X>.3&&(zn(.012+.035*X,u),zn(.008+.025*X,u+U/2));let J=Math.min(3,Math.floor(X*4));if(J!==Te||g===0&&u-Pe>U*3.5){let Q=J!==Te;Te=J,Pe=u,j([69,71,74,76][J],.06+.04*X,u,U*(Q&&g?5:7.5),.1),J===3&&(j(69,.05,u,U*7.5,.12),j(62,.05,u,U*7.5,.12))}}else{let X=(.25+.75*R)*B,J=[.44,0,0,.24,0,0,.3,0][g],Q=Wt===1&&mt,k=Q||wu>0;if(J&&(jt<.6||g===0)&&ne(T,J*X,u),g===0&&(Q||R>.5)&&ne(T-12,.17*X,u),jt<.6&&(da(T,(.03+.045*R)*B,u,g,k||R>.35),R>.3&&g%2&&zn(.008+.02*R,u)),g===0){let Ae=H1[(Wt+1)%2][m],it=(.05+.045*R)*B;jt<.5?(j(Ae,it,u,U*7.6,.16,4),j(Ae-12,it*.6,u,U*7.6,.2,4.2),j(T+12,it*.5,u,U*7.6,.25,4.5),(k||Wt%2===0)&&Ht(Jt(Ae+12)/kt,it*.5,Math.max(0,u-p.currentTime),3,Ye)):j(T+24,(.035+.02*R)*B,u,U*7.5,.25)}}Me!==4&&(Te=-1),Et++}function q1(u,g,m){let b=U*2;if(u==="ring")j(45,.05,0,3.2,.3),j(52,.04,0,3.2,.3),ne(45,.22);else if(u==="muendung")Ge=Math.max(Ge,Math.min(8,g+1)),kd(m);else if(u==="zuenden2")qn(m),Ge=0,Me=3,Et=0,rn=m+.03,wu=0,ne(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(S=>j(S[0],S[1],m+.04,b*3.4,.08,4));else if(u==="bruch"){let S=m+2*b;qn(m),vn(m),Me=5,Et=0,Wt=0,mt=!0,wu=0,rn=S,Ut=Math.max(Ut,.8),Le=S+8*b,Te=-1,In=0,he||I.gain.setTargetAtTime(Ui(),m,.015),Qe(0,m),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>j(T[0],T[1],m+.015,b*2.3,.045,T[2])),ne(38,.3,m+.015),dt(50,.06,m+b),dt(57,.075,m+1.5*b),dt(62,.09,m+1.75*b),zn(.03,m+1.5*b),zn(.04,m+1.75*b),Ls(.035,m+.9*b,1.05*b)}else if(u==="werk"){let S=m+2*b;qn(m),vn(m),Et=0,Wt=0,mt=!0,wu=g?1:0,rn=S,Ut=Math.max(Ut,.7),Le=S+8*b,Qe(0,m),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>j(T[0],T[1],m+.012,b*2.6,.03,T[2])),ne(38,.42,m+.012),ne(26,.24,m+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>Ht(Jt(T[0])/kt,T[1],.015,5)),ys(m,.055),zn(.025,m+1.5*b),zn(.035,m+1.75*b),Ls(.03,m+.8*b,1.15*b)}}let ti=lt?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;ti&&!ti.episch&&(ti.episch=ti.sanft);let Hd=Z.werk1[0]+.68*(Z.werk1[1]-Z.werk1[0]),Vd=Z.werk2[0]+.68*(Z.werk2[1]-Z.werk2[0]),Ln=0,Fi=u=>u>46?u-12:u,X1=u=>u.map(g=>[g[0]-12,g[1],g[2]]);function Gd(){let u=si;if(u<Z.werk1[0]-.01?Ln=0:u>Z.werk2[1]+.012?Ln=2:u>Z.werk1[1]+.012?Ln=u<Z.werk2[0]-.01?1:Math.max(1,Ln):Ln=Math.min(1,Ln),Me<2)return{m:Me,e:0};if(Me<4)return{m:2,e:0};if(Me===4)return{m:3,e:Tn,halt:Tn>.86};if(Ln===0){let g=y((u-Ze)/(Hd-Ze),0,1);return{m:4,e:.4+.6*g,halt:g>.9}}if(Ln===1){let g=y((u-Z.werk1[2])/(Vd-Z.werk1[2]),0,1);return g>.08?{m:4,e:.4+.56*g,halt:g>.82}:{m:5,e:0}}return{m:5,e:0}}function ms(u,g,m,b){if(Ye.length>60){let Q=p?p.currentTime:0;Ye=Ye.filter(k=>k.bis>Q)}if(!Ne||de||!(g>0))return;g*=2.2;let S=_n(m),T=Jt(u),R=Math.max(.3,b||1.2),B=p.createGain(),H=p.createBiquadFilter();B.gain.setValueAtTime(1e-4,S),B.gain.linearRampToValueAtTime(g,S+.014),B.gain.setTargetAtTime(g*.28,S+.014,.32),B.gain.setTargetAtTime(1e-4,S+R,.22),H.type="lowpass",H.Q.value=.3,H.frequency.value=Math.min(1900,T*3.6),H.connect(B),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(Q){let k=p.createOscillator(),Ae=p.createGain();k.type=Q[1],k.frequency.value=Q[0],Ae.gain.value=Q[2],k.connect(Ae),Ae.connect(H),k.start(S),k.stop(S+R+1.4)});let X=p.createGain();B.connect(X),Ye.push({g:X,von:S,bis:S+R+1.4});let J=p.createGain();J.gain.value=.55,X.connect(J),J.connect(I),X.connect(q)}function Ms(u,g,m,b,S,T,R){let B=U*2;u.forEach(function(H){let X=g+H[1]*B,J=H[2]*B*.95;b===1?ms(H[0],m,X,J+.4):j(H[0],m,X,J,.07,R),S&&j(H[0]-12,m*S,X,J,.06,4.2),T&&Ht(Jt(H[0]+12)/kt,m*T,Math.max(0,X-p.currentTime),2.2,Ye)})}function Z1(u){let g=Et%8,m=(Et>>3)%8,b=m%4;g===0&&m===0&&Wt++;let S=Gd(),T=Ut,R=1-.7*jt,B=l==="v",H=Me===5?ti.hub:1;kt!==H&&g===0&&(kt=H,fe=-1);let X=S.m<2?0:S.halt?ti.dom:(S.m===4||S.m===3&&S.e>.6?ti.epischF:ti.sanftF)[b],J=zt[X],Q=Fi(J);if(g===0&&X!==fe&&Qe(X,u),g===0){let k=S.m<2?1:S.m===2?.85:S.m===3?.9+.25*S.e:S.m===4?.6+.55*S.e:.42;Math.abs(k-Ie)>.04&&(Ie=k,vs(S.m===5?.5:1.1))}if(S.m===0)g===0&&ne(Q,.04,u);else if(S.m===1)g===0&&(ne(Q,.06+.08*T,u),j(J+12,.02+.014*Bt,u,U*7,.3),j(J+19,.01+.01*Bt,u,U*7,.4));else if(S.m===2||S.m===5){let k=S.m===2&&Me===3,Ae=S.m===5?.5*R:Me===2?1.1:.74+.035*Ge,it=(.5+.5*T)*Ae;g===0&&(j(J+12,.022*it,u,U*7.6,.3,3.6),k&&ne(Q,(.05+.07*T)*Ae,u),B?Ms(ti.sanft[m],u,(.044+.03*T)*Ae,0,0,k&&Ge>=4?.4:0,3.2):Ms(ti.sanft[m],u,(.052+.03*T)*Ae,1,0,0)),B?(T>.1||k)&&dt(J+[0,7,12,7,12,7,12,7][g],(.012+.028*T)*Ae,u):(g%2===0&&ti.tasten[X].forEach(Vt=>ms(Vt,(.014+.012*T)*Ae*(g===0?1.2:.85),u,U*1.8)),k&&Ge>=4&&T>.1&&dt(J+(g%2?12:0),(.008+.02*T)*Ae,u))}else if(S.m===3){let k=S.e,Ae=(.5+.5*T)*(1.15+.5*k),it=1-f(.15,.55,k);g===0||g===4||k>.6&&(g===3||g===6)?ne(Q,((g===0?.1:.06)+.16*k)*Ae,u):S.halt&&ne(Q,(.05+.5*(k-.72))*Ae,u),k>.93&&ne(Q,(.04+.45*(k-.72))*Ae,u+U/2),dt(J+(g%2?12:0),(.028+.06*k)*Ae,u),k>.5&&(zn((.008+.03*k)*Ae,u),k>.8&&zn((.006+.02*k)*Ae,u+U/2)),!B&&g%2===0&&!S.halt&&ti.tasten[X].forEach(Vt=>ms(Vt,.02*Ae*(g===0?1.2:.85),u,U*1.8)),g===0&&(j(J+12,(.03+.03*k)*Ae,u,U*7.6,.25,4),S.halt?ti.halt.forEach((Vt,fn)=>j(Vt,(.045+.04*k)*Ae*(fn===2?1:.8),u,U*7.6,.1)):B?(it>.05&&Ms(ti.sanft[m],u,(.04+.025*T)*it,0,0,0,3.2),k>.6?Ms(ti.episch[b],u,(.03+.05*k)*Ae,0,.5,0):k>.3?Ms(X1(ti.episch[b%2]),u,(.036+.04*k)*Ae,0,0,0,4):b%2===0&&Ms([[50,0,1],[55,1,3]],u,(.034+.03*k)*Ae,0,0,0,4)):(Ms(ti.sanft[m],u,.056*Ae,1,0,0),k>.45?Ms(ti.sanft[m],u,(.02+.05*k)*Ae,0,k>.7?.5:0,0):k>.12&&Ms([[ti.sanft[m][0][0]-12,0,2]],u,(.03+.03*k)*Ae,0,0,0,4)))}else{let k=S.e,Ae=Wt===1&&mt,it=(.3+.7*T)*(.6+k),Vt=[1,0,0,k>.45?.45:0,.6,0,k>.45?.5:0,k>.7?.3:0][g];S.halt?(ne(Q,(g===0?.2:.06+.3*(k-.5))*it,u),k>.93&&ne(Q,(.05+.3*(k-.5))*it,u+U/2)):Vt&&ne(Q,.34*Vt*it,u),g===0&&(Ae||k>.7)&&Q-12>=28&&ne(Q-12,.16*it,u),dt(J+(g%2?12:0),(.03+.05*k)*it,u),k>.55&&dt(J+12+[0,7,12,7][g%4],(.018+.03*k)*it,u),k>.8&&dt(J+(g%2?0:12),(.02+.03*k)*it,u+U/2),k>.6&&(g%2&&zn((.01+.03*k)*it,u),k>.85&&zn((.008+.02*k)*it,u+U/2)),!B&&g%2===0&&ti.tasten[X].forEach(fn=>ms(fn,.02*it,u,U*1.8)),g===0&&(j(J+12,(.026+.02*k)*it,u,U*7.6,.2,4.5),S.halt?ti.halt.forEach((fn,Ni)=>{j(fn,(.045+.035*k)*it,u,U*7.6,.1),Ni===2&&j(fn+12,(.03+.03*k)*it,u,U*7.6,.1)}):Ms(ti.episch[m],u,(.05+.05*k)*it,0,Ae||k>.5?.55:0,Ae||k>.66?.5:0))}Et++}function Y1(u,g,m){let b=U*2,S=ti.klang,T=Fi(zt[0]);u==="ring"?(qn(m),vn(m),Et=0,Wt=0,rn=m+.03,Qe(0,m),ti.tasten&&S.slice(0,6).forEach((R,B)=>ms(R,.034,m+.03+B*.09,3)),S.slice(0,6).forEach((R,B)=>j(R,(.06-.004*B)*(ti.tasten?.6:1),m+.02+B*.06,b*4.5,.35,3.8)),ne(T,.28,m+.02)):u==="muendung"?(Ge=Math.max(Ge,Math.min(8,g+1)),kd(m)):u==="zuenden2"?(kt=1,qn(m),vn(m),Ge=0,Me=3,Et=0,Wt=0,rn=m+.03,Qe(0,m),ne(T,.24,m+.02),j(S[0],.042,m+.02,b*4,.12,4),j(S[1],.03,m+.02,b*4,.12,4)):u==="bruch"?(qn(m),vn(m),kt=ti.hub,Me=5,Ln=0,Et=0,Wt=0,mt=!0,rn=m+.02,Ut=Math.max(Ut,.8),Le=m+8*b,Te=-1,In=0,he||I.gain.setTargetAtTime(Ui(),m,.015),Qe(0,m),[[S[0],.034,5.5],[S[1],.024,5],[S[2],.032,5],[S[3],.026,4.5],[S[4],.024,4]].forEach(R=>j(R[0],R[1],m+.015,b*3.2,.045,R[2])),T-12>=28&&ne(T-12,.2,m+.015),ys(m,.04)):u==="werk"&&(qn(m),vn(m),Ln=g+1,Et=0,Wt=0,mt=!1,rn=m+4*b,Le=0,Ie=.42,vs(.45),Qe(0,m),S.forEach((R,B)=>j(R,[.042,.03,.042,.034,.034,.04,.034,.03,.034][B],m+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][B])),ne(T,.46,m+.012),T-12>=28&&ne(T-12,.26,m+.012),ti.glocken.forEach((R,B)=>Ht(Jt(R)/kt,[.09,.075,.065,.05][B],.015,5)),ys(m,.065))}let Xn=!et&&!Rt?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Nr.concat(Do)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},Wd=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],fa=-99;function qd(u,g,m,b,S){let T=Xn.tasten[u],R=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][g],B=m*(g===0?1.25:g===4?1.1:.8);ms(R,B,b,U*2.4),S>0&&ms(R+12,B*S*.7,b,U*2)}function N0(u,g,m,b,S){let T=Wd[g%4][m];if(T<0||!(b>0))return;let R=Xn.tasten[u],B=[R[0]+24,R[1]+24,R[2]+24,R[0]+36,R[1]+36][T];Ht(Jt(B)/kt,b,Math.max(0,S-p.currentTime),2.6,Ye),ms(B-12,b*(m%4===0?.55:.4),S,U*3)}function K1(u,g){let m=Math.max(g,rn);for(;m-U>g+.01;)m-=U;if(m<ze+U*.9&&(m=ze+U),m>g+U*6)return;ze=m;let b=Xn.lsg[Math.max(0,Math.min(7,u))],S=Math.max(0,m-p.currentTime);ms(b,.09,m,1.7),ms(b-12,.04,m,1.5),Ht(Jt(b+12)/kt,.075,S,3.2),Ht(Jt(b+19)/kt,.028,S+U,2.4),u>=7&&Ht(Jt(b+24)/kt,.03,S+2*U,3.2),ne(Fi(zt[fe]||zt[0]),.06,m)}function $1(u){let g=Et%8,m=(Et>>3)%8,b=m%4;g===0&&m===0&&Wt++;let S=Gd(),T=Ut,R=1-.7*jt,B=Me===5?Xn.hub:1;kt!==B&&g===0&&(kt=B,fe=-1);let H=S.m===3&&S.e>.55,X=S.m<2?0:S.halt||H?Xn.dom:Xn.folge[b],J=zt[X],Q=Fi(J);if(g===0&&X!==fe&&Qe(X,u),g===0){let k=S.m<2?.5:S.m===2?.3:S.m===3?.3+.25*S.e:S.m===4?.32+.28*S.e:.1;Math.abs(k-Ie)>.03&&(Ie=k,vs(S.m===5?.5:1.1))}if(S.m===0)g===0&&ne(Q,.04,u);else if(S.m===1)g===0&&(ne(Q,.05+.07*T,u),j(J+12,.018+.012*Bt,u,U*7,.3,3.4)),g%2===0&&Bt>.3&&ms(Xn.tasten[0][(g>>1)%3],.01+.014*Bt,u,U*2.4);else if(S.m===2){let k=Me===3,Ae=k?.82+.04*Ge:.9,it=(.6+.4*T)*Ae;qd(X,g,(.02+.012*T)*Ae,u,0),g===0&&(j(J+12,.02*it,u,U*7.6,.3,3.4),k&&ne(Q,(.05+.06*T)*Ae,u),Ms(Xn.mel[m],u,(.056+.028*T)*Ae,Xn.wie,Xn.wie?k&&Ge>=4?.35:0:k&&Ge>=6?.4:0,Xn.wie||k&&Ge>=3?.4:.22,3.2)),k&&Ge>=2&&dt(J+(g%2?12:0),(.006+.004*Ge+.016*T)*Ae,u),k&&Ge>=5&&g===4&&ne(Q,.045*Ae,u)}else if(S.m===3){let k=S.e,Ae=(.55+.45*T)*(1.15+.75*k)*(Xn.wie?1.35:1);if(g===0||g===4||k>.5&&(g===3||g===6)?ne(Q,((g===0?.12:.07)+.16*k)*Ae,u):k>.72&&ne(Q,(.04+.5*(k-.72))*Ae,u),k>.86&&ne(Q,(.04+.45*(k-.72))*Ae,u+U/2),dt(J+(g%2?12:0),(.03+.06*k)*Ae,u),k>.4&&dt(J+12+[0,7,12,7][g%4],(.012+.035*k)*Ae,u),k>.82&&dt(J+(g%2?0:12),(.02+.03*k)*Ae,u+U/2),k>.3&&(zn((.01+.03*k)*Ae,u),k>.6&&zn((.006+.022*k)*Ae,u+U/2)),qd(X,g,(.022+.014*k)*Ae,u,k>.3?k:0),!H)g===0&&(j(J+12,(.03+.03*k)*Ae,u,U*7.6,.25,3.8),Ms(Xn.mel[m],u,(.06+.04*k)*Ae,Xn.wie,Xn.wie?0:.3+.5*k,.4,3.4),Xn.wie&&k>.15&&Ms(Xn.mel[m],u,(.02+.07*k)*Ae,0,k>.35?.5:0,0,3.4));else{let it=Math.min(3,Math.floor((k-.55)/.45*4));if(it!==Te||g===0&&u-Pe>U*3.5){let Vt=it!==Te,fn=U*(Vt&&g?5:7.5),Ni=Xn.steig[it];Te=it,Pe=u,j(Ni,(.065+.045*k)*Ae,u,fn,.1),j(Ni-12,(.04+.03*k)*Ae,u,fn,.1,4.2),Vt&&Ht(Jt(Ni+12)/kt,.04,Math.max(0,u-p.currentTime),2.4,Ye),it>=2&&j(Xn.halt[0]-12,.04*Ae,u,fn,.12,4),it===3&&Xn.halt.forEach(Mx=>j(Mx,.044*Ae,u,fn,.12))}}}else if(S.m===4){let k=S.e,Ae=Wt===1&&mt,it=(.3+.7*T)*(.75+1.25*k),Vt=[1,0,0,k>.45?.45:0,.6,0,k>.45?.5:0,k>.7?.3:0][g];S.halt?(ne(Q,(g===0?.2:.06+.3*(k-.5))*it,u),k>.93&&ne(Q,(.05+.3*(k-.5))*it,u+U/2)):Vt&&ne(Q,.34*Vt*it,u),g===0&&(Ae||k>.7)&&Q-12>=28&&ne(Q-12,.16*it,u),dt(J+(g%2?12:0),(.03+.05*k)*it,u),k>.55&&dt(J+12+[0,7,12,7][g%4],(.018+.03*k)*it,u),k>.8&&dt(J+(g%2?0:12),(.02+.03*k)*it,u+U/2),k>.6&&(g%2&&zn((.01+.03*k)*it,u),k>.85&&zn((.008+.02*k)*it,u+U/2)),S.halt||qd(X,g,.026*it,u,.7),g===0&&(j(J+12,(.02+.014*k)*it,u,U*7.6,.2,3.6),S.halt?Xn.halt.forEach((fn,Ni)=>{j(fn,(.045+.035*k)*it,u,U*7.6,.1),Ni===2&&j(fn+12,(.03+.03*k)*it,u,U*7.6,.1)}):Ms(Xn.mel[m],u,(.052+.05*k)*it,0,Ae||k>.5?.55:.25,Ae||k>.66?.5:.28))}else{let k=f(0,8*U,u-fa),Ae=(.62+.38*T)*R*(.4+.6*k);N0(X,m,g,.085*Ae,u),g===0&&(j(J+12,.019*Ae,u,U*7.6,.4,3.2),ms(Xn.tasten[X][0],.032*Ae,u,U*6),ms(Xn.tasten[X][2],.022*Ae,u,U*6))}H||(Te=-1),Et++}function J1(u,g,m){let b=U*2,S=Xn.klang,T=Fi(zt[0]);u==="ring"?(qn(m),vn(m),Et=0,Wt=0,rn=m+2*b,Qe(0,m),S.slice(1,8).forEach((R,B)=>ms(R,(Xn.wie?.05:.04)+.003*B,m+.03+B*.085,3.2)),Ht(Jt(S[8])/kt,.055,.03+7*.085,3.4),S.slice(0,5).forEach((R,B)=>j(R,.034-.003*B,m+.02+B*.06,b*4,.35,3.6)),ne(T,.26,m+.02)):u==="muendung"?(Ge=Math.max(Ge,Math.min(8,g+1)),K1(g,m)):u==="zuenden2"?(kt=1,qn(m),vn(m),Ge=0,Me=3,Et=0,Wt=0,rn=m+.03,Qe(0,m),ne(T,.22,m+.02),j(S[0],.036,m+.02,b*4,.12,3.8),j(S[1],.026,m+.02,b*4,.12,3.8)):u==="bruch"?(qn(m),vn(m),kt=Xn.hub,Me=5,Ln=0,Et=0,Wt=0,mt=!0,rn=m+.02,Ut=Math.max(Ut,.8),Le=m+8*b,Te=-1,In=0,he||I.gain.setTargetAtTime(Ui(),m,.015),Qe(0,m),[[S[0],.034,5],[S[1],.024,4.6],[S[2],.032,4.6],[S[3],.026,4.2],[S[4],.024,4]].forEach(R=>j(R[0],R[1],m+.015,b*3.2,.045,R[2])),T-12>=28&&ne(T-12,.2,m+.015),ys(m,.04)):u==="werk"&&(qn(m),vn(m),Ln=g+1,Et=0,Wt=0,mt=!1,rn=m+2*b,Le=0,fa=m,Ie=.1,vs(.45),Qe(0,m),S.forEach((R,B)=>j(R,[.04,.028,.04,.034,.034,.04,.034,.03,.034][B],m+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][B])),ne(T,.46,m+.012),T-12>=28&&ne(T-12,.26,m+.012),Xn.glocken.forEach((R,B)=>Ht(Jt(R)/kt,[.09,.075,.065,.05][B],.015,5)),ys(m,.065))}let B0=Math.pow(2,2/12);function Q1(u,g){let m=Math.max(g,rn);for(;m-U>g+.01;)m-=U;if(m<ze+U*.9&&(m=ze+U),m>g+U*6)return;ze=m;let b=Xn.lsg[Math.max(0,Math.min(7,u))],S=Math.max(0,m-p.currentTime);j(b,.062,m,.9,.025,5),j(b-12,.03,m,.8,.03,4.4),Ht(Jt(b+12)/kt,.07,S,2.8),u>=7&&Ht(Jt(b+19)/kt,.03,S+U,2.6),ne(Fi(zt[fe]||zt[0]),.09,m)}function j1(u){let g=Et%8,m=(Et>>3)%8,b=m%4;g===0&&m===0&&Wt++;let S=Gd(),T=Ut,R=1-.7*jt,B=Me===5&&Ln>=2?B0:1;kt!==B&&g===0&&(kt=B,fe=-1);let H=Me===4&&Tn>.55,X=Me===5&&S.m===4&&S.halt,J=Me===0||Me===2?0:H||X?1:b,Q=zt[J];if(g===0&&J!==fe&&Qe(J,u),g===0){let k=Me<4?.45:Me===4?.4+.22*Tn:S.m===4?.34+(ht?.32:.22)*S.e:.12;Math.abs(k-Ie)>.03&&(Ie=k,vs(S.m===5?.5:1.1))}if(Me===0)g===0&&ne(41,.04,u);else if(Me===1)g===0&&(ne(Q,.07+.1*T,u),j(Q+12,.023+.016*Bt,u,U*7,.3),j(Q+19,.011+.01*Bt,u,U*7,.4)),T>.12&&dt(Q+(g%2?12:0),.02+.035*T,u);else if(Me===2){let k=f(Z.ring[0],Z.zuend,si);g%2===0&&ne(g%4?36:41,.06+.2*k,u),dt(41+(g%2?12:0),.03+.05*k,u),g===0&&j(60,.04+.03*k,u,U*7,.2)}else if(Me===3){let k=.86+.035*Ge;g===0?ne(Q,(.14+.1*T)*k,u):g===4&&ne(Q,(.06+.06*T)*k,u),dt(Q+[0,12,7,12][g%4],(.028+.04*T)*k,u),g===0&&(j(Q+12,.02*k,u,U*7.5,.25,3.6),as(b,u,U*2,(.056+.03*T)*k,m===0||Ge>=3,ht&&Ge>=6,Nr))}else if(Me===4){let k=Tn,Ae=ht?1.08+.32*k:1;g===0||g===4||k>.5&&(g===3||g===6)?ne(Q,((g===0?.2:.12)+.14*k)*Ae,u):k>.72&&ne(36,(.05+.5*(k-.72))*Ae,u),k>.84&&ne(36,(.04+.45*(k-.72))*Ae,u+U/2),dt(Q+(g%2?12:0),(.045+.05*k)*Ae,u),k>.3&&(zn(.012+.035*k,u),zn(.008+.025*k,u+U/2)),ht&&k>.4&&dt(Q+12+[0,7,12,7][g%4],(.018+.04*k)*Ae,u+U/2);let it=Math.min(3,Math.floor(k*4));if(it!==Te||g===0&&u-Pe>U*3.5){let Vt=it!==Te,fn=U*(Vt&&g?5:7.5),Ni=[67,72,74,76][it];Te=it,Pe=u,j(Ni,(.06+.04*k)*Ae,u,fn,.1),ht&&(j(Ni-12,(.04+.03*k)*Ae,u,fn,.1,4.4),it>=1&&j(48,.04*Ae,u,fn,.12,4.6),Vt&&ne(36,.3*Ae,u)),it===3&&(j(72,.042*Ae,u,fn,.12),j(67,.042*Ae,u,fn,.12),j(60,.036*Ae,u,fn,.12),ht&&j(79,.03*Ae,u,fn,.12))}}else if(S.m===4){let k=S.e,Ae=Wt===1&&mt&&m<4,it=m<4,Vt=(.3+.7*T)*R*(ht?.82+.78*k:.72+.62*k),fn=[.42,0,0,k>.5?.22:.14,.28,0,.2,k>.7?.24:.1][g];X?(ne(36,(g===0?.22:.06+.34*(k-.5))*Vt,u),(k>.93||ht)&&ne(36,(.04+.3*(k-.5))*Vt,u+U/2)):fn&&ne(Q,fn*1.1*Vt,u),g===0&&!X&&(Ae||k>.7||ht)&&ne(Q-12,.17*Vt,u),dt(Q+[0,12,7,12][g%4],(.03+.05*k)*Vt,u),k>(ht?.5:.62)&&dt(Q+12+[0,7,12,7][g%4],(.016+.03*k)*Vt,u+U/2),k>.6&&(g%2&&zn((.01+.03*k)*Vt,u),k>.85&&zn((.008+.02*k)*Vt,u+U/2)),g===0&&(j(Q+12,(.026+.02*k)*Vt,u,U*7.5,.2,4.5),ht&&j(Q+19,(.014+.014*k)*Vt,u,U*7.5,.25,4.2),X?([60,64,67].forEach(Ni=>j(Ni,(.045+.035*k)*Vt,u,U*7.5,.1)),j(76,(.03+.03*k)*Vt,u,U*7.5,.1),ht&&j(79,(.024+.02*k)*Vt,u,U*7.5,.1)):as(b,u,U*2,(.05+.042*k)*Vt,it||Ae,!it||Ae||ht&&k>.5,it?Nr:Do))}else{let k=f(0,8*U,u-fa),Ae=(.62+.38*T)*R*(.4+.6*k);N0(J,m,g,(ht?.078:.068)*Ae,u),g===0&&(j(Q+12,.021*Ae,u,U*7.6,.4,3.2),j(Q+24,.011*Ae,u,U*7.6,.5,3.2))}Me!==4&&(Te=-1),Et++}function ex(u,g,m){let b=U*2;if(u==="ring")Xn.klang.slice(0,6).forEach((S,T)=>ms(S,.034,m+.03+T*.09,3)),Xn.klang.slice(0,6).forEach((S,T)=>j(S,(.05-.004*T)*.7,m+.02+T*.06,b*4,.35,3.8)),ne(41,.26,m+.02);else if(u==="muendung")Ge=Math.max(Ge,Math.min(8,g+1)),Q1(g,m);else if(u==="zuenden2")kt=1,qn(m),vn(m),Ge=0,Me=3,Et=0,Wt=0,rn=m+.03,Ut=Math.max(Ut,.7),Le=m+4*b,ne(29,.28,m+.02);else if(u==="bruch"){let S=m+(ht?4:2)*b;if(kt=1,qn(m),vn(m),Me=5,Ln=0,Et=0,Wt=0,mt=!0,rn=S,Ut=Math.max(Ut,ht?.85:.8),Le=S+8*b,Te=-1,In=0,he||I.gain.setTargetAtTime(Ui(),m,.015),Qe(0,m),!ht)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>j(T[0],T[1],m+.015,b*2.3,.045,T[2])),ne(41,.3,m+.015),ne(41,.15,m+b),dt(41,.07,m+b),ne(48,.2,m+1.5*b),dt(48,.08,m+1.5*b),ne(48,.25,m+1.75*b),dt(53,.09,m+1.75*b),Ls(.035,m+.9*b,1.05*b);else{Ie=.66,vs(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(R=>j(R[0],R[1],m+.015,b*1.8,.045,R[2])),ne(41,.34,m+.015),ne(29,.22,m+.015),ys(m,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(R){let B=m+R[1]*b;j(R[0],R[3],B,R[2]*b*.95,.04,4.6),j(R[0]-12,R[3]*.6,B,R[2]*b*.95,.05,4.6),ne(R[0]===60?36:41,.2+.06*R[1],B),dt(R[0]-24,.07,B)}),j(53,.04,m+2*b,b*.95,.05,5),j(41,.04,m+2*b,b*.95,.05,5.5);let T=m+3*b;Qe(1,T),j(72,.09,T,b*.98,.04,4.4),j(60,.05,T,b*.98,.05,4.6),[36,48,55,64].forEach(R=>j(R,.04,T,b*.98,.05,5));for(let R=0;R<4;R++)ne(36,.14+.07*R,T+R*U/2),dt(36+(R%2?12:0),.06+.012*R,T+R*U/2);Ls(.04,T+.05,b*.9)}}else u==="werk"&&(qn(m),vn(m),Ln=g+1,kt=g?B0:1,Et=0,Wt=0,mt=!1,rn=m+2*b,Le=0,fa=m,Ie=.12,vs(.45),Qe(0,m),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(S=>j(S[0],S[1]*(ht?1.12:1),m+.012,b*2.6,.04,S[2])),ne(41,.42,m+.012),ne(29,.22,m+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(S=>Ht(Jt(S[0])/kt,S[1],.015,4.5)),ys(m,.06))}let Xi=ge?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:Nr.concat(Do)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][Xt-1]:null;function os(u,g,m){let b=Xi.pc[u],S=[];for(let T=g;T<=m;T++)b.indexOf((T%12+12)%12)>=0&&S.push(T);return S}function O0(u,g,m,b){let S=Xi.pc[u];return os(u,g,m).filter(T=>T>=50||(T%12+12)%12===S[0]||(T%12+12)%12===S[2]).slice(0,b)}function bs(u,g,m,b,S){if(Ye.length>80){let Vt=p?p.currentTime:0;Ye=Ye.filter(fn=>fn.bis>Vt)}if(!Ne||de||!(g>0))return;g*=1.5;let T=_n(m),R=Jt(u),B=S||.25,H=Math.max(.4,b||2),X=p.createGain();X.gain.setValueAtTime(1e-4,T),X.gain.linearRampToValueAtTime(g,T+B),X.gain.setTargetAtTime(1e-4,T+H,.4);let J=p.createBiquadFilter();J.type="lowpass",J.frequency.value=Math.min(2800,R*5),J.Q.value=.3;let Q=p.createBiquadFilter();Q.type="peaking",Q.frequency.value=780,Q.Q.value=1.4,Q.gain.value=7;let k=p.createBiquadFilter();k.type="peaking",k.frequency.value=1180,k.Q.value=1.8,k.gain.value=5,J.connect(Q),Q.connect(k),k.connect(X),(h?[-7,7]:[-10,0,10]).forEach(function(Vt){let fn=p.createOscillator(),Ni=p.createGain();fn.type="sawtooth",fn.frequency.value=R,fn.detune.value=Vt,Ni.gain.value=h?.5:.36,fn.connect(Ni),Ni.connect(J),fn.start(T),fn.stop(T+H+1.8)});let Ae=p.createGain();X.connect(Ae),Ye.push({g:Ae,von:T,bis:T+H+1.8});let it=p.createGain();it.gain.value=.45,Ae.connect(it),it.connect(I),Ae.connect(q)}function Zi(u,g){if(!Ne||de||!(u>0))return;u*=1.5;let m=_n(g),b=p.createOscillator(),S=p.createGain();b.type="sine",b.frequency.value=Jt(Xi?Xi.tr:29),S.gain.setValueAtTime(1e-4,m),S.gain.exponentialRampToValueAtTime(u,m+.006),S.gain.exponentialRampToValueAtTime(1e-4,m+.95);let T=p.createGain();T.gain.value=.3,b.connect(S),S.connect(I),S.connect(T),T.connect(q),b.start(m),b.stop(m+1);let R=p.createBufferSource(),B=p.createBiquadFilter(),H=p.createGain();R.buffer=_i,B.type="lowpass",B.frequency.value=520,B.Q.value=.6,H.gain.setValueAtTime(u*.9,m),H.gain.exponentialRampToValueAtTime(1e-4,m+.28),R.connect(B),B.connect(H),H.connect(I),H.connect(T),R.start(m),qi(S,m,m+1),qi(H,m,m+.3)}function gs(u,g,m,b){if(!Ne||de||!(u>0))return;let S=_n(g),T=m||2.6,R=p.createBufferSource(),B=p.createBiquadFilter(),H=p.createBiquadFilter(),X=p.createGain();R.buffer=Kn,R.loop=!0,B.type="highpass",B.frequency.value=3e3,H.type="lowpass",H.frequency.value=8e3,X.gain.setValueAtTime(1e-4,S),b?(X.gain.exponentialRampToValueAtTime(u,S+b),X.gain.exponentialRampToValueAtTime(1e-4,S+b+.08)):(X.gain.exponentialRampToValueAtTime(u,S+.012),X.gain.exponentialRampToValueAtTime(1e-4,S+T)),R.connect(B),B.connect(H),H.connect(X),X.connect(I),X.connect(q),R.start(S),R.stop(S+(b?b+.2:T+.1)),qi(X,S,S+(b||T))}function Br(u,g,m,b){if(!Ne||de||!(g>0))return;g*=2;let S=_n(m),T=Jt(u),R=p.createGain(),B=p.createBiquadFilter();R.gain.setValueAtTime(1e-4,S),R.gain.exponentialRampToValueAtTime(g,S+.006),R.gain.exponentialRampToValueAtTime(g*.25,S+.11),R.gain.exponentialRampToValueAtTime(1e-4,S+U*.9),B.type="lowpass",B.Q.value=2,B.frequency.value=Math.min(3e3,500+2400*(b||.3)),B.connect(R),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(J){let Q=p.createOscillator(),k=p.createGain();Q.type=J[0],Q.frequency.value=T,Q.detune.value=J[1],k.gain.value=J[2],Q.connect(k),k.connect(B),Q.start(S),Q.stop(S+U+.1)});let H=p.createGain();H.gain.value=.5,R.connect(H),H.connect(I);let X=p.createGain();X.gain.value=.5,R.connect(X),X.connect(q),qi(R,S,S+U)}function z0(u,g,m){let b=p.createBufferSource(),S=p.createBiquadFilter(),T=p.createGain();b.buffer=Kn,b.loop=!0,S.type="bandpass",S.frequency.value=1500,S.Q.value=.5,T.gain.setValueAtTime(1e-4,u),T.gain.exponentialRampToValueAtTime(m,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.06),b.connect(S),S.connect(T),T.connect(I),T.connect(q),b.start(u),b.stop(g+.15)}function tx(u,g){let m=rn;for(;m-U>g+.14;)m-=U;for(;m<g+.14;)m+=U;if(m<ze+2*U&&(m=ze+2*U),m>g+6*U)return;ze=m;let b=Math.max(0,Et+Math.round((m-rn)/U)),S=Me===3?(b>>3)%4:fe>=0&&fe<4?fe:0,T=os(S,55,86),R=T[Math.min(T.length-1,u)],B=zt[S],H=Xi.stil;z0(g,m,.028+.004*u),ne(Fi(B),.1+.01*u,m),H!=="weite"&&Zi(.08+.012*u,m),bs(R,.05+.004*u,m,U*6,.03),bs(R-12,.024,m,U*6,.05),j(R,.03+.003*u,m,U*3,.05,3),H==="trailer"&&j(Fi(B)+12,.05,m,U*2.5,.03,3.4),H==="puls"&&(Br(R,.05,m,.6),Br(R-12,.035,m+U,.4)),ys(m,.012+.002*u)}function da(u,g,m,b,S,T){let R=Xi.stil;if(R==="trailer")dt(b+12+Su[g],S*zd[g],u),T&&dt(b+12+Su[g],S*.5,u+U/2);else if(R==="puls"){let B=os(m,57,76),H=.25+Math.min(.45,S*8);Br(B[[0,1,2,1,3,2,1,2][g]%B.length],S*(g%4===0?1.25:1),u,H),T&&Br(B[[2,3,1,3,4,3,2,0][g]%B.length],S*.7,u+U/2,H)}else R==="weite"?(dt(b+[12,19,24,19][g%4],S*.9,u),T&&g%2===0&&dt(b+24,S*.4,u+U/2)):(dt(b+[0,12,7,12][g%4],S,u),T&&dt(b+12+[0,7,12,7][g%4],S*.55,u+U/2))}function k0(u,g,m,b,S){let T=U*2;Xi.mel[u%8].forEach(function(R){let B=g+R[1]*T,H=R[2]*T*.95,X=R[0]+Xi.okt;j(X,m,B,H,.06,Xi.hf),b&&j(X-12,m*b,B,H,.06,4.2),S&&j(X+12,m*S,B,H,.08,3),Xi.stil==="puls"&&S&&Br(R[0],m*.5,B,.5)})}function nx(u,g,m,b,S,T){let R=.8+.03*Ge,B=Fi(S);if(g===0?ne(B,(.12+.08*T)*R,u):g===4&&Ge>=2&&ne(B,(.05+.05*T)*R,u),Ge>=4&&g===0&&Zi(.08*R,u),Ge>=6&&g===4&&Zi(.05*R,u),da(u,g,b,S,(.012+.0035*Ge+.014*T)*R,Ge>=5),Ge>=6&&g%2&&zn(.008+.002*Ge,u),g===0){let H=os(b,55,86),X=Math.min(Ge,h?3:6);for(let J=Math.max(0,Ge-X);J<Ge;J++)bs(H[Math.min(H.length-1,J)],.012+.0015*Ge,u,U*7.6,.2);j(S+12,.018*R,u,U*7.5,.25,3.4),k0(m,u,(.042+.022*T)*R,Ge>=7?.4:0,0)}}function ix(u,g,m){let b=Xi.dom,S=zt[b],T=Fi(S),R=1+.7*m,B=Xi.stil;if((g%2===0||m>.35)&&ne(T,((g===0?.16:g%2?.05:.09)+.14*m)*R,u),m>.62&&ne(T,(.03+.3*(m-.62))*R,u+U/2),m>.86&&(ne(T,(.03+.3*(m-.62))*R,u+U/4),ne(T,(.03+.3*(m-.62))*R,u+3*U/4)),(g===0||m>.3&&g===4||m>.7&&g%2===0)&&Zi((.1+.14*m)*R,u),dt(S+(g%2?12:0),(.03+.05*m)*R,u),m>.3&&dt(S+12+[0,7,12,7][g%4],(.014+.035*m)*R,u+U/2),B==="puls"){let X=os(b,57,76);Br(X[g%X.length],(.02+.04*m)*R,u,.3+.6*m),m>.4&&Br(X[(g+2)%X.length],(.015+.03*m)*R,u+U/2,.3+.6*m)}m>.25&&(zn((.008+.03*m)*R,u),m>.55&&zn((.006+.022*m)*R,u+U/2));let H=Math.min(3,Math.floor(m*4));if(H!==Te||g===0&&u-Pe>U*3.5){let X=H!==Te,J=U*(X&&g?5:7.5),Q=Xi.steig[H];Te=H,Pe=u,j(Q,(.055+.04*m)*R,u,J,.08,3.6),j(Q-12,(.035+.03*m)*R,u,J,.08,4),X&&(ne(T,.22*R,u),Zi(.16*R,u))}g===0&&(os(b,55,84).slice(0,h?3:6).forEach((X,J)=>bs(X,(.014+.03*m)*(1-.06*J),u,U*7.8,.15)),j(S,(.03+.03*m)*R,u,U*7.6,.1,4.2),m>.5&&gs(.008+.045*(m-.5),u,0,U*7.9))}function sx(u,g,m,b,S,T){let R=zt[b],B=Fi(R),H=Xi.stil,X=(.6+.4*Ut)*(1.05+.6*S)*(T?1.2:1),J=H==="puls"?[1,0,.75,0,1,0,.75,0]:H==="trailer"?[1,0,0,.6,0,0,.8,0]:H==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];J[g]&&Zi(.16*J[g]*X,u),H==="trailer"&&S>.7&&g===7&&(Zi(.07*X,u),Zi(.1*X,u+U/2));let Q=[.32,0,0,.12,.22,0,.16,.1][g];H==="puls"?g%4===2&&ne(B,.12*X,u):Q&&ne(B,Q*X,u),g===0&&B-12>=28&&ne(B-12,(T?.2:.12)*X,u),da(u,g,b,R,(.03+.03*S)*X,!0),(H==="puls"||S>.6)&&g%2&&zn((.01+.02*S)*X,u),g===0&&(os(b,55,84).slice(0,h?3:6).forEach((k,Ae)=>bs(k,(.018+.022*S)*X*(1-.06*Ae),u,U*7.8,.12)),j(R,(.035+.02*S)*X,u,U*7.6,.1,4.4),j(R+7,(.02+.012*S)*X,u,U*7.6,.12,4),H==="trailer"&&m%2===0&&j(B,.05*X,u,U*3,.03,3.2),k0(m,u,(.055+.035*S)*X,.55,S>.55||T?.3:0),m%4===0&&gs((T&&m===0?.045:.02)*X,u,2.4)),g===6&&m%4===3&&gs(.012+.02*S,u,0,U*1.9)}function rx(u,g,m,b,S){let T=f(0,8*U,u-fa),R=(.62+.38*Ut)*(1-.7*jt)*(.4+.6*T),B=Wd[m%4][g];if(B>=0){let H=os(b,74,92);Ht(Jt(H[B%H.length])/kt,.055*R,Math.max(0,u-p.currentTime),2.6,Ye)}g===0&&(j(S+12,.018*R,u,U*7.6,.4,3.2),os(b,60,72).slice(0,3).forEach(H=>bs(H,.011*R,u,U*7.6,.5))),Xi.stil==="puls"&&g%2===0&&Br(os(b,57,70)[(g>>1)%3],.012*R,u,.2)}function ax(){let u=si;if(u<Z.werk1[0]-.01?Ln=0:u>Z.werk2[1]+.012?Ln=2:u>Z.werk1[1]+.012?Ln=u<Z.werk2[0]-.01?1:Math.max(1,Ln):Ln=Math.min(1,Ln),Me<4)return{m:Me,e:0,bau:-1};if(Me===4)return{m:3,e:Tn,bau:Tn};if(Ln===0){let g=y((u-Ze)/(Hd-Ze),0,1);return{m:4,e:.6+.4*Math.min(1,g/.7),bau:g>.7?(g-.7)/.3:-1}}if(Ln===1&&u>Z.werk1[2]){let g=y((u-Z.werk1[2])/(Vd-Z.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,g/.45),bau:g>.45?(g-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let Xd=-1;function ox(u){let g=ax();Et%8===0&&g.m===6&&Xd===5&&(Et=0,Wt=0,Zi(.2,u),ne(Fi(zt[0]),.2,u),gs(.03,u,2.4)),Xd=g.m;let m=Et%8,b=(Et>>3)%8,S=b%4,T=Ut;m===0&&b===0&&Wt++,kt!==1&&m===0&&(kt=1,fe=-1);let R=Me===0||Me===2?0:g.bau>=0?Xi.dom:S,B=zt[R];if(m===0){let H=Me<3?.4:Me===3?.3:g.m===3?.3+.25*g.e:g.m===4||g.m===6?.3+.2*g.e:.1;Math.abs(H-Ie)>.03&&(Ie=H,vs(g.m===5?.5:1.1))}if(m===0&&R!==fe&&Qe(R,u),Me===0)m===0&&ne(Fi(zt[0]),.04,u);else if(Me===1)m===0&&(ne(Fi(B),.06+.08*T,u),j(B+12,.02+.014*Bt,u,U*7,.3,3.2),bs(B+24,.008+.01*Bt,u,U*7.6,.5)),T>.12&&m%2===0&&dt(B+12,.015+.025*T,u);else if(Me===2){let H=f(Z.ring[0],Z.zuend,si),X=zt[Xi.dom];m%2===0&&ne(Fi(m%4?X:B),.06+.18*H,u),dt(B+(m%2?12:0),.025+.045*H,u),m===0&&(j(B+19,.035+.03*H,u,U*7,.2,3.2),bs(B+24,.012+.015*H,u,U*7.6,.4))}else Me===3?nx(u,m,b,R,B,T):g.bau>=0?ix(u,m,g.bau):g.m===4||g.m===6?sx(u,m,b,R,g.e,Wt===1&&mt&&b<4):rx(u,m,b,R,B);g.bau<0&&(Te=-1),Et++}function lx(u,g,m){let b=U*2,S=Xi.stil,T=zt[0],R=Fi(T),B=R-12>=28?R-12:R;if(u==="ring")os(0,T+12,T+36).slice(0,6).forEach((H,X)=>{j(H,.032-.003*X,m+.02+X*.07,b*3.5,.3,3.4),bs(H+12,.022,m+.05+X*.09,b*3.5,.4)}),ne(R,.24,m+.02),ys(m+.02,.02);else if(u==="muendung")Ge=Math.max(Ge,Math.min(8,g+1)),tx(Math.min(7,g),m);else if(u==="zuenden2")kt=1,qn(m),vn(m),Ge=0,Me=3,Et=0,Wt=0,rn=m+.03,Ut=Math.max(Ut,.7),Le=m+4*b,ne(B,.28,m+.02),Zi(.16,m+.02);else if(u==="bruch"){let H=S==="puls"?1:S==="trailer"?2:4,X=m+H*b,J=m+.015;if(kt=1,qn(m),vn(m),Me=5,Ln=0,Et=0,Wt=0,mt=!0,rn=X,Ut=Math.max(Ut,.85),Le=X+8*b,Te=-1,In=0,he||I.gain.setTargetAtTime(Ui(),m,.015),Qe(0,m),Ie=.6,vs(.25),O0(0,B,T+40,h?7:10).forEach((Q,k)=>j(Q,k<2?.042:.03,J,b*Math.max(1.6,H*.95),.04,Q<50?5:4)),os(0,T+12,T+40).slice(0,h?4:7).forEach(Q=>bs(Q,.03,J,b*Math.max(1.5,H*.95),.04)),Zi(.5,J),ne(R,.36,J),B!==R&&ne(B,.24,J),gs(.07,J,3.4),ys(m,.05),S==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(k){let Ae=m+k[1]*b;j(k[0],k[3],Ae,k[2]*b*.95,.04,4.6),j(k[0]-12,k[3]*.6,Ae,k[2]*b*.95,.05,4.6),ne(k[0]===60?36:41,.2+.06*k[1],Ae),Zi(.12+.04*k[1],Ae)});let Q=m+3*b;Qe(1,Q),j(72,.09,Q,b*.98,.04,4.4),j(60,.05,Q,b*.98,.05,4.6),[36,48,55,64].forEach(k=>j(k,.04,Q,b*.98,.05,5)),os(1,55,79).forEach(k=>bs(k,.022,Q,b*.98,.06));for(let k=0;k<4;k++)ne(36,.14+.07*k,Q+k*U/2),dt(36+(k%2?12:0),.06+.012*k,Q+k*U/2);gs(.05,Q+.02,0,b*.95)}else if(S==="trailer"){[R,R+7,R+12].forEach(Q=>j(Q,.06,J,b*1.9,.05,3));for(let Q=0;Q<4;Q++)Zi(.1+.05*Q,m+b+Q*U/2),ne(R,.1+.05*Q,m+b+Q*U/2);gs(.05,m+b,0,b*.97)}else if(S==="puls")os(0,57,76).slice(0,2).forEach((Q,k)=>Br(Q,.05,m+b/2+k*U/2,.7)),Zi(.14,m+b/2),gs(.035,m+.1,0,b*.85);else{for(let Q=0;Q<18;Q++)ne(R,.05+.016*Q,m+b+Q*U/3);j(T+12,.05,m+b,b*3,.3,4),j(T+19,.04,m+b,b*3,.3,4),gs(.06,m+b,0,b*2.97)}}else if(u==="werk"){qn(m),vn(m),Ln=g+1,kt=1,Et=0,Wt=0,mt=!1,rn=m+2*b,Le=0,fa=m,Ie=.12,vs(.45),Te=-1,Xd=5,Qe(0,m);let H=m+.012;O0(0,T,T+40,h?7:10).forEach(X=>j(X,.03,H,b*2.6,.04,X<50?5:3.8)),os(0,T+12,T+36).slice(0,h?3:5).forEach(X=>bs(X,.022,H,b*2.2,.04)),Zi(.42,H),ne(R,.36,H),B!==R&&ne(B,.2,H),gs(.05,H,3),os(0,76,92).slice(0,4).forEach((X,J)=>Ht(Jt(X)/kt,[.08,.066,.056,.045][J],.015,4.5)),ys(m,.06)}}let Ss=1,Kl=0,nr=null,Zd=0,Eu=null,Tu=null,Yd=0,Kd=0,H0=0,Ds=0,pa=0,Ha=-1,Va=0,cx=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],V0=.585,ux=2,G0=.5,Au=.65;function $d(u,g,m){let b=cx[u],S=[];for(let T=g;T<=m;T++)b.indexOf(T%12)>=0&&S.push(T);return S}function hx(){let u=p.createBufferSource(),g=p.createBiquadFilter(),m=p.createBiquadFilter(),b=p.createGain();nr=p.createGain(),nr.gain.value=0,u.buffer=Kn,u.loop=!0,g.type="lowpass",g.frequency.value=260,g.Q.value=.8,m.type="lowpass",m.frequency.value=420,u.connect(g),g.connect(m),m.connect(nr);let S=p.createBiquadFilter(),T=p.createGain();S.type="bandpass",S.frequency.value=520,S.Q.value=.5,T.gain.value=.22,u.connect(S),S.connect(T),T.connect(nr),b.gain.value=.3,nr.connect(I),nr.connect(b),b.connect(q),u.start();let R=B=>{let H=p.createGain(),X=p.createBiquadFilter(),J=p.createGain();return H.gain.value=0,X.type="lowpass",X.frequency.value=420,X.Q.value=.4,X.connect(H),B.forEach((Q,k)=>(h?[0]:[-6,6]).forEach(Ae=>{let it=p.createOscillator(),Vt=p.createGain();it.type="sawtooth",it.frequency.value=Q,it.detune.value=Ae,Vt.gain.value=[.5,.42,.3][k]*(h?1.6:1),it.connect(Vt),Vt.connect(X),it.start()})),J.gain.value=.5,H.connect(J),J.connect(I),H.connect(q),H.tp=X,H};Eu=R([73.42,110,146.83]),Tu=R([65.41,98,130.81])}function fx(u,g,m){m>.03?Kl=0:Kl+=u;let b=Kl<.7||g<Le?1:0;Ss+=(b-Ss)*(1-Math.exp(-u*(b>Ss?14:2.2))),!b&&Ss<.02&&(Ss=0);let S=si;S<Z.werk1[0]-.01?Ln=0:S>Z.werk2[1]+.012?Ln=2:S>Z.werk1[1]+.012?Ln=S<Z.werk2[0]-.01?1:Math.max(1,Ln):Ln=Math.min(1,Ln);let T=0;if(Ds=0,pa=0,Me===3?T=Ge>=6?.1*(Ge-5):0:Me===4?T=.3+.7*Tn:Me===5&&(Ln===0?(pa=y((S-V0)/(Hd-V0),0,1),pa>0&&(Ds=1)):Ln===1?S<=Z.werk1[2]?Ds=2:(Ds=1,pa=y((S-Z.werk1[2])/(Vd-Z.werk1[2]),0,1)):Ds=2,Ds===1&&(T=.8*pa)),H0=T,!nr&&Kn&&hx(),nr){let B=Math.pow(T,1.4)*Ss;Math.abs(B-Zd)>.006&&(Zd=B,nr.gain.setTargetAtTime(ux*B*(x>=3?.35:1),g,.1));let H=x>=3?0:1,X=Me===4?Math.pow(y((Tn-.15)/.85,0,1),1.2)*Ss*H:0,J=Ds===1?Math.pow(pa,1.3)*Ss*H:0;Math.abs(X-Yd)>.006&&(Yd=X,Eu.gain.setTargetAtTime(G0*X,g,.09),Eu.tp.frequency.setTargetAtTime(420+830*X,g,.09)),Math.abs(J-Kd)>.006&&(Kd=J,Tu.gain.setTargetAtTime(G0*.85*J,g,.09),Tu.tp.frequency.setTargetAtTime(420+700*J,g,.09))}let R=Ds===2?.5:.4+.6*Ss;Math.abs(R-Ie)>.04&&(Ie=R,vs(.8))}function dx(u,g,m){let b=U/2;rn<m-.5&&Fr(m);let S=rn+Math.round((m+g-rn)/b)*b;for(;S<m+.004;)S+=b;S<ze+U&&(S=ze+U),ze=S,Ge=Math.max(Ge,Math.min(8,u+1));let T=Math.max(0,Et+Math.round((S-rn)/U)),R=Me===3?(T>>3)%4:fe>=0&&fe<4?fe:0,B=$d(R,55,86),H=B[Math.min(B.length-1,u)],X=zt[R];return S-m>.07&&z0(m,S,.02+.003*u),ne(Fi(X),.1+.01*u,S),Zi(.08+.012*u,S),bs(H,.05+.004*u,S,U*6,.03),bs(H-12,.024,S,U*6,.05),j(H,.03+.003*u,S,U*3,.05,3),ys(S,.012+.002*u),S-m}function px(u){let g=Et%8,m=(Et>>3)%4;g===0&&m===0&&Wt++;let b=u<Le?1:Ss;if(Me===5&&Ds){mx(u,g,b),Et++;return}Ha=-1,Va=0;let S=Tn,T=Me===0||Me===2||Me===4&&S>.2,R=T?0:m,B=zt[R],H=Ut,X=1-.7*jt;if(b<.03){Me!==4&&(Te=-1),Et++;return}if(g===0&&R!==fe&&Qe(R,u),Me===0)g===0&&ne(38,.04*b,u);else if(Me===1)g===0&&(ne(B,(.07+.1*H)*b,u),j(B+12,(.023+.016*Bt)*b,u,U*7,.3)),H>.12&&dt(B+(g%2?12:0),(.02+.035*H)*b,u);else if(Me===2){let J=f(Z.ring[0],Z.zuend,si);g%2===0&&ne(g%4?45:38,(.06+.2*J)*b,u),dt(38+(g%2?12:0),(.03+.05*J)*b,u),g===0&&j(57,(.04+.03*J)*b,u,U*7,.2)}else if(Me===3)g===0?ne(B,(.16+.1*H)*b,u):g===4?ne(B,(.07+.06*H)*b,u):(Ge>=6&&g===6||Ge>=7&&g===3||Ge>=8&&(g===2||g===7))&&ne(B,(.045+.012*(Ge-5)+.04*H)*b,u),dt(B+(g%2?12:0),(.03+.04*H)*b,u),g===0&&Ge>=3&&j(B+12,(.01+.002*Ge)*b,u,U*7.5,.3),g===0&&Ge>=[1,3,5,7][m]&&as(m,u,U*2,(.05+.03*H+.004*Ge)*b,Ge>=7);else if(Me===4){let J=(.9+.7*S)*b;g===0||g===4||S>.15&&(g===3||g===6)?ne(B,((g===0?.2:.12)+.14*S)*J,u):S>.3&&ne(38,Au*(.05+.3*(S-.3))*J,u),S>.55&&ne(38,Au*(.04+.4*(S-.55))*J,u+U/2),dt(B+(g%2?12:0),(.045+.05*S)*J,u),S>.45&&dt(B+12+(g%2?0:7),(.012+.03*S)*J,u+U/2),x>=3&&(q0(S>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(S,1.2))*b,u),x===5&&S>.45&&Or(50,(.03+.3*(S-.45))*b,u+U/2)),S>.3&&(zn((.008+.02*S)*b,u),zn((.005+.015*S)*b,u+U/2));let Q=Math.min(3,Math.floor(S*4));if(Q!==Te||g===0&&u-Pe>U*3.5){let k=Q!==Te;Te=Q,Pe=u,j([69,72,74,76][Q],(.06+.04*S)*J,u,U*(k&&g?5:7.5),.1),j([57,60,62,64][Q],(.03+.025*S)*J,u,U*(k&&g?5:7.5),.1,4),Q===3&&(j(64,.05*J,u,U*7.5,.12),j(57,.05*J,u,U*7.5,.12))}}else if(x>=3)_x(u,g,m,b);else{let J=(.25+.75*H)*X*b,Q=[.4,0,0,.16,.28,0,.2,0][g],k=Wt===1&&mt;Q&&(jt<.6||g===0)&&ne(B,Q*J,u),k&&g===0&&ne(B-12,.19*J,u),jt<.6&&dt(B+(g%2?12:0),(.03+.05*H)*X*b,u),g===0&&(Wt%2===1&&jt<.5?as(m,u,U*2,(.05+.05*H)*X*b,!0,k):j(B+24,(.035+.02*H)*X*b,u,U*7.5,.25)),Wt%2===0&&(g===2||g===5)&&jt<.6&&Ht(En[4+Et*3%6],.03*J,Math.max(0,u-p.currentTime),2)}Me!==4&&(Te=-1),Et++}function mx(u,g,m){let b=Et>>3,S=Ut;if(Ds===1){if(Va=0,m<.03)return;let Q=pa;m*=.85+.75*Q,Ha<0&&(vn(u),Qe(3,u)),g%4===0?ne(36,((g===0?.15:.09)+.13*Q)*m,u):(g%2===0?Q>.15:Q>.4)&&ne(36,Au*(.035+.15*Q)*m,u),Q>.55&&ne(36,Au*(.035+.4*(Q-.55))*m,u+U/2),dt(36+(g%2?12:0),(.035+.05*Q)*m,u),Q>.35&&dt(48+(g%2?0:7),(.012+.03*Q)*m,u+U/2),x>=3&&(q0(Q>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(Q,1.2))*m,u),x===5&&Q>.45&&Or(50,(.03+.25*(Q-.45))*m,u+U/2));let k=Ln?[67,69,70,72]:[62,64,65,67],Ae=Math.min(3,Math.floor(Q*4));if(Ae!==Ha||g===0&&u-Pe>U*3.5){let it=Ae!==Ha,Vt=U*(it&&g?5:7.5);Ha=Ae,Pe=u,j(k[Ae],(.05+.035*Q)*m,u,Vt,.1),j(k[Ae]-12,(.03+.02*Q)*m,u,Vt,.1,4),j(48,(.03+.02*Q)*m,u,Vt,.15,4)}return}Ha=-1,g===0&&(Ss<.5&&u>=Le?Va++:Va=0);let T=Math.max(m,1-f(8,16,Va)),R=f(0,8*U,u-fa),B=1.35*(.7+.3*S)*(1-.6*jt)*(.45+.55*R)*T;if(B<.02)return;let H=[2,3,0,1][b%4],X=zt[H],J=(b>>2)%4;if(g===0&&(H!==fe&&Qe(H,u),j(X+12,.02*B,u,U*7.6,.4,3.2),j(X+19,.011*B,u,U*7.6,.5,3),b%2===0&&ne(Fi(X),.045*B,u)),J%2===0){let Q=Wd[(b+J)%4][g];if(Q>=0){let k=$d(H,74,92);Ht(Jt(k[Q%k.length])/kt,.05*B,Math.max(0,u-p.currentTime),2.6,Ye)}}else g===0&&(J===1?Nr:Do)[b%4].forEach(Q=>Ht(Jt(Q[0]+12)/kt,.055*B,Math.max(0,u+Q[1]*U*2-p.currentTime),3,Ye))}function gx(u,g,m){if((u==="bruch"||u==="werk")&&(nr&&([nr,Eu,Tu].forEach(R=>{R.gain.cancelScheduledValues(m),R.gain.setTargetAtTime(0,m,.025)}),Zd=Yd=Kd=0),Ha=-1,Kl=0),u==="muendung")return Ge=Math.max(Ge,Math.min(8,g+1)),!0;if(u==="bruch"&&x>=3){let R=U*2,B=m+2*R,H=m+.015,X=x===4;if(qn(m),vn(m),Me=5,Et=0,Wt=0,mt=!0,rn=B,Ut=Math.max(Ut,.8),Le=B+8*R,Te=-1,In=0,he||I.gain.setTargetAtTime(Ui(),m,.015),Qe(X?2:0,m),(X?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((J,Q)=>j(J,.052-.003*Q,H,R*1.3,.03,3.6)),ne(X?41:38,.34,H),Zi(.4,H),gs(.05,H,3),x===3)[62,64,65,67,69,70,72,74].forEach((J,Q)=>dt(J,.045+.006*Q,m+R+Q*U/4)),ne(45,.2,m+1.5*R),ne(45,.25,m+1.75*R);else if(x===4)[[60,1],[62,1.5],[64,1.75]].forEach(J=>{j(J[0],.06,m+J[1]*R,U*.9,.03,3.4),Or(48,.12+.05*J[1],m+J[1]*R)});else for(let J=0;J<8;J++)Or(J<4?43:50,.07+.025*J,m+R+J*U/4);return Ls(.03,m+.9*R,1.05*R),!0}if(u!=="werk")return!1;let b=U*2,S=m+.012,T=g?.95:.87;return qn(m),vn(m),Ln=g+1,Ds=2,Et=0,Wt=0,mt=!1,rn=m+2*b,Ut=Math.max(Ut,.6),Le=m+6*b,fa=m,Va=0,Qe(2,m),Ie=.5,vs(.5),(x>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(g?[[77,.04,3]]:[]).forEach(R=>j(R[0],R[1]*T,S,b*(x>=3?1.5:2.6),.04,R[2])),ne(41,.4*T,S),x<3&&ne(29,.22*T,S),Zi(.4*T,S),x>=3&&gs(.04*T,S,2.6),[77,81,84,89].forEach((R,B)=>Ht(Jt(R)/kt,[.085,.07,.06,.045][B]*T,.015,4.5)),ys(m,.055),!0}function Or(u,g,m){if(!Ne||de||!(g>0))return;g*=1.4;let b=_n(m),S=Jt(u),T=p.createOscillator(),R=p.createGain();T.type="sine",T.frequency.value=S,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(g,b+.004),R.gain.exponentialRampToValueAtTime(1e-4,b+.42);let B=p.createGain();B.gain.value=.35,T.connect(R),R.connect(I),R.connect(B),B.connect(q),T.start(b),T.stop(b+.45);let H=p.createBufferSource(),X=p.createBiquadFilter(),J=p.createGain();H.buffer=_i,X.type="bandpass",X.frequency.value=Math.min(1400,S*4),X.Q.value=.8,J.gain.setValueAtTime(g*.8,b),J.gain.exponentialRampToValueAtTime(1e-4,b+.12),H.connect(X),X.connect(J),J.connect(I),J.connect(B),H.start(b),qi(R,b,b+.45),qi(J,b,b+.15)}function Uo(u,g,m){if(!Ne||de||!(g>0))return;g*=3;let b=_n(m),S=Jt(u),T=p.createGain(),R=p.createBiquadFilter(),B=p.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(g,b+.006),T.gain.exponentialRampToValueAtTime(1e-4,b+.19),R.type="lowpass",R.frequency.value=Math.min(3e3,S*9),R.Q.value=.7,B.type="highpass",B.frequency.value=140,R.connect(B),B.connect(T),[[S,.55,-4],[S,.4,5],[S*2,.25,0]].forEach(function(J){let Q=p.createOscillator(),k=p.createGain();Q.type="sawtooth",Q.frequency.value=J[0],Q.detune.value=J[2],k.gain.value=J[1],Q.connect(k),k.connect(R),Q.start(b),Q.stop(b+.22)});let H=p.createGain();H.gain.value=.6,T.connect(H),H.connect(I);let X=p.createGain();X.gain.value=.5,T.connect(X),X.connect(q),qi(T,b,b+.22)}function W0(u,g,m){u.forEach((b,S)=>j(b,g*(1-.08*S),m,U*.9,.02,3.4))}function q0(u,g,m){g>.002&&u.forEach(b=>{Uo(b,g,m),Uo(b,g*.85,m+U/2)})}let vx=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],xx={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function _x(u,g,m,b){let S=Ut,T=1.25*(1-.7*jt),R=1.4*(.4+.6*S)*T*b,B=Wt===1&&mt,H=B?1.2:1;if(R<.02)return;let X=x===4?[2,3,0,1][m]:m,J=zt[X],Q=Fi(J),k=$d(X,J+12,J+26);if(g===0&&X!==fe&&Qe(X,u),x===3){let Ae=[J+12,J+12,J+24,J+12,J+19,J+12,J+24,J+19];jt<.7&&(Uo(Ae[2*g%8],(.03+.03*S)*T*b*(g%4===0?1.3:1),u),Uo(Ae[(2*g+1)%8],(.022+.024*S)*T*b,u+U/2)),(g===0||g===3||g===6)&&Or(g===0?Q+7:Q+12,(g===0?.2:.13)*R*H,u),g===0?ne(Q,.28*R*H,u):g===4&&ne(Q,.12*R,u),Wt%2===1&&jt<.5?g===0&&as(m,u,U*2,(.05+.045*S)*T*b*H,!0):((g===0||g===3)&&jt<.6&&W0(k.slice(0,3),(.04+.03*S)*R,u),g===0&&j(J+24,(.03+.02*S)*T*b,u,U*7.5,.25)),m===3&&g===4&&jt<.6&&gs(.012+.02*S,u,0,U*3.9)}else if(x===4){if(jt<.7&&(dt(J+12+(g%2?12:0),(.028+.03*S)*T*b,u),Uo(J+24+(g%2?7:0),(.014+.022*S)*T*b,u+U/2)),g===0?ne(Q,.26*R*H,u):g===4?ne(Q,.14*R,u):(g===2||g===6)&&Or(43,.07*R,u),m%2===1&&g>=6&&jt<.6&&(Or(g===6?43:47,.12*R,u),Or(g===6?45:50,.14*R,u+U/2)),g===0&&m===0&&gs((B?.035:.02)*R,u,2.4),g===0){let Ae=Wt%2?Nr:Do,it=(.05+.04*S)*T*b*H;Ae[m].forEach(Vt=>{let fn=u+Vt[1]*U*2,Ni=Vt[2]*U*2*.95;j(Vt[0],it,fn,Ni,.05,3.4),j(Vt[0]+12,it*.3,fn,Ni,.07,2.6),Wt%2&&Ht(Jt(Vt[0]+12)/kt,it*.4,Math.max(0,fn-p.currentTime),2,Ye)}),j(J+19,(.016+.01*S)*T*b,u,U*7.5,.3,3)}}else{let Ae=vx[m];[Ae[2*g],Ae[2*g+1]].forEach((it,Vt)=>{let fn=xx[it];fn&&(jt<.6||it==="X")&&Or(fn[0],fn[1]*R*H,u+Vt*U/2)}),g===0&&ne(Q,.2*R*H,u),jt<.7&&(dt(J+12+(g%2?7:0),(.03+.03*S)*T*b,u),Uo(J+24,(.014+.02*S)*T*b,u+U/2)),Wt%2===1&&jt<.5?g===0&&as(m,u,U*2,(.05+.04*S)*T*b*H,!0):jt<.6&&m%2===0&&g<2&&W0([J+(g?31:24),J+(g?24:19)],(.05+.03*S)*R,u),g===0&&m===0&&Wt%2===1&&gs(.025*R,u,2.4)}}function yx(u,g,m){if(ge){lx(u,g,m);return}if(Rt){ex(u,g,m);return}if(et){J1(u,g,m);return}if(lt){Y1(u,g,m);return}if(l==="t"){G1(u,g,m);return}if(l==="u"){q1(u,g,m);return}if(!(w&&gx(u,g,m))){if(u==="ring"?(j(45,.05,0,3.2,.3),j(52,.04,0,3.2,.3),ne(45,.22)):u==="muendung"&&(Ge=Math.max(Ge,Math.min(8,g+1))),u==="werk"&&l==="r"&&(ne(38,.45),ne(26,.25),g===0?(Qe(3),[48,55,64].forEach(b=>j(b,.06,0,3,.1))):(Qe(0),[50,57,62].forEach(b=>j(b,.06,0,3,.1))),Qt=fe,ei=1,Wi=m),l==="r"){if(u==="zuenden2")Ge=0,Qe(0),ne(38,.45),ne(26,.28),as(0,m+.06,.3,.085,!0),Wi=m;else if(u==="muendung"){let b=g%4;Qe(b),ne(zt[b],g>=4?.3:.16),as(b,m+.03,.27,g>=4?.08:.06,g>=4),Wi=m,ei=0}else if(u==="bruch"){Me=5,ei=0,Qt=0,Sn=0;let b=.7,S=4*b,T=m+.3;Vn=T+4*S+2.5;for(let B=0;B<4;B++){let H=T+B*S;Qe(B,H),as(B,H,b,.1,!0),ne(zt[B],.42,H),ne(zt[B],.2,H+2*b),ne(zt[B],.14,H+3.5*b);for(let X=0;X<8;X++)dt(zt[B]+(X%2?12:0),.05,H+X*b/2)}let R=T+4*S;Qe(0,R),j(74,.11,R,3.2),j(62,.08,R,3.2),ne(38,.5,R),ne(26,.3,R),Ht(Jt(86),.06,R-p.currentTime,4)}}else if(u==="zuenden2")qn(m),Ge=0,Me=3,Et=0,rn=m+.03,ne(26,.28),as(0,m+.04,U*2,.08,!0);else if(u==="muendung"){let b=Math.max(m,rn);for(;b-U>m+.01;)b-=U;b-ze>U*.9&&(ze=b,ne(zt[fe],.14,b),dt(zt[fe]+12,.07,b))}else if(u==="bruch"){let b=U*2,S=m+2*b;qn(m),Me=5,Et=0,Wt=0,mt=!0,rn=S,Ut=Math.max(Ut,.8),Le=S+8*b,Te=-1,vn(m),In=0,he||I.gain.setTargetAtTime(Ui(),m,.015),Qe(0,m),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>j(T[0],T[1],m+.015,b*2.3,.045,T[2])),ne(38,.3,m+.015),ne(38,.15,m+b),dt(38,.07,m+b),ne(45,.2,m+1.5*b),dt(45,.08,m+1.5*b),ne(45,.25,m+1.75*b),dt(50,.09,m+1.75*b),Ls(.035,m+.9*b,1.05*b)}else if(u==="werk"){let b=U*2,S=zt[fe]||38,T=0;for(let R=rn-U;R>m+.012;R-=U)T++;qn(m),vn(m);for(let R=1;R<=T;R++)(Et-R)%32===0&&Wt--;Et=Math.max(0,Et-T),rn=m+.012,di=rn,mt=!1,Ut=Math.max(Ut,.6),Le=m+4*b,[[S,.05,5.5],[S+12,.06,5],[S+19,.05,5],[S+24,.06,4],[S+31,.045,3.4],[S+36,.05,3.2]].forEach(R=>j(R[0],R[1],m+.012,b*2.1,.04,R[2])),ne(S,.4,m+.012),ne(S-12,.2,m+.012),[[S+36,.085],[S+43,.07],[S+48,.055]].forEach((R,B)=>Ht(Jt(R[0]),R[1],.015+B*.012,4.2));{let R=p.createBufferSource(),B=p.createBiquadFilter(),H=p.createGain();R.buffer=Ai(1.3,1.8),B.type="highpass",B.frequency.value=2600,B.Q.value=.5,H.gain.setValueAtTime(1e-4,m),H.gain.exponentialRampToValueAtTime(.055,m+.03),H.gain.exponentialRampToValueAtTime(1e-4,m+1.2),R.connect(B),B.connect(H),H.connect(I),H.connect(q),R.start(m)}}}}function vs(u){if(!p)return;let g=p.currentTime,m=x>=3?1-.5*y(nt/.5,0,1):1,b=[.17*m,.13*m,.1*nt,.085*nt,.07*nt];ae.forEach((S,T)=>{S.g.gain.setTargetAtTime(b[T]*Ie,g,u||1.4)}),W.frequency.setTargetAtTime(230+(x>=3?1150:2500)*Math.pow(nt,1.4),g,1)}function X0(){if(de||!p&&!vr())return!1;if(p.state==="suspended"&&p.resume(),!Ne){Ne=!0,I.gain.setTargetAtTime(Ui(),p.currentTime,.9),vs();try{sessionStorage.setItem("lw-ton","an")}catch{}}return yi&&!ns&&(ns=setInterval(function(){Ne&&!de&&!he&&!document.hidden&&p.state==="running"&&Ri>=0&&Fr(p.currentTime)},90)),!0}return{start:X0,laeuft:()=>Ne&&!de,aus:()=>de,voraus:()=>p&&yi?+(rn-p.currentTime).toFixed(3):null,schalte(){de=!de;try{sessionStorage.setItem("lw-ton",de?"aus":"an")}catch{}return de?(p&&I.gain.setTargetAtTime(0,p.currentTime,.15),Ne=!1):X0(),!de},takt(u,g,m,b,S){if(!Ne||de)return;let T=p.currentTime;Math.abs((S||0)-ke)>.02&&(ke=S||0,he||I.gain.setTargetAtTime(Ui(),T,2.2));let R=(et?.55:Rt||ge?.62:1)*(b?(.35+.65*f(Ze+.005,.62,g))*(1-.72*f(.84,.97,g))*((lt||Rt||ge)&&Ln?.5:1):lt&&g>=Z.ring[0]?.2+.12*f(Z.linie,Ze,g):0);Math.abs(R-nt)>.02&&(nt=R,vs());let B=Math.min(1,Math.abs(m)*9);re.gain.setTargetAtTime(B*.16,T,.12),ue.frequency.setTargetAtTime(350+B*1500,T,.2),fi&&B1(u,g,m,b,T,B);{let H=g>=Z.eng[0]&&g<Z.zuend?Math.floor((g-Z.eng[0])/(Z.zuend-Z.eng[0])*6):-1;H>Yn&&H>=0&&m>0&&(Ht(ui[H],.03+.006*H,0,1.3),fi&&ne(H%2?jn+7:jn,.1+.035*H)),Yn=H}if(pt+=u,!fi&&pt>13&&(pt=0,fe=(fe+1)%xn.length,ae.forEach((H,X)=>H.os.forEach(J=>J.frequency.setTargetAtTime(xn[fe][X],T,1.3)))),Yt-=u*(1+B*2)*(w?.35+.65*Ss:1),Yt<=0){Yt=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*ke);let H=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((lt||Rt||ge)&&g>=Z.ring[0])&&!(w&&Ds===2)&&Ht(En[H]*(fe===1&&!fi?.943874:1),(b?.05:.035)*(1-.5*ke)*(w?.6+.4*Ss:1),0,3)}},ereignis(u,g){if(!Ne||de)return;let m=p.currentTime;if(fi&&yx(u,g,m),u==="bruch"){let b=p.createOscillator(),S=p.createGain();b.type="sine",b.frequency.setValueAtTime(96,m),b.frequency.exponentialRampToValueAtTime(30,m+1.5);let T=lt||ge?.36:yi?x>=3?.42:.6:1;S.gain.setValueAtTime(.9*T,m),S.gain.exponentialRampToValueAtTime(1e-4,m+2),b.connect(S),S.connect(I),b.start(m),b.stop(m+2.1);let R=p.createBufferSource(),B=p.createBiquadFilter(),H=p.createGain();R.buffer=Ai(1.6,1.5),B.type="lowpass",B.frequency.setValueAtTime(8e3,m),B.frequency.exponentialRampToValueAtTime(160,m+1.4),H.gain.value=.4*T,R.connect(B),B.connect(H),H.connect(I),H.connect(q),R.start(m),(ft==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:ft==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((X,J)=>Ht(X,(lt?.07:.11)*(T<1?.7:1),.03+J*.07,4.5)),nt=.5,vs()}else if(u==="werk"&&!yi){let b=p.createOscillator(),S=p.createGain();b.type="sine",b.frequency.setValueAtTime(110,m),b.frequency.exponentialRampToValueAtTime(41,m+1.2),S.gain.setValueAtTime(.55,m),S.gain.exponentialRampToValueAtTime(1e-4,m+1.6),b.connect(S),S.connect(I),b.start(m),b.stop(m+1.7);let T=p.createBufferSource(),R=p.createBiquadFilter(),B=p.createGain();T.buffer=Ai(1.3,1.8),R.type="lowpass",R.frequency.setValueAtTime(400,m),R.frequency.exponentialRampToValueAtTime(5200,m+.5),B.gain.value=.16,T.connect(R),R.connect(B),B.connect(I),B.connect(q),T.start(m),(l==="s"?g?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:g?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((H,X)=>Ht(H,.1-X*.012,.04+X*.09,4.2))}else if(u==="ring"){ft==="w"?(Ht(1318.51,.075,0,3.6),Ht(2637.02,.03,.02,3),Ht(1760,.035,.09,3.2)):(Ht(1174.66,.075,0,3.6),Ht(2349.32,.04,.02,3),Ht(1760,.035,.09,3.2));let b=p.createBufferSource(),S=p.createBiquadFilter(),T=p.createGain();b.buffer=Ai(1.1,1.6),S.type="bandpass",S.Q.value=1.1,S.frequency.value=1500,T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.04,m+.12),T.gain.exponentialRampToValueAtTime(1e-4,m+1),b.connect(S),S.connect(T),T.connect(I),T.connect(q),b.start(m)}else if(u==="enger")Ht(ft==="w"?659.25:587.33,.03,.1,2);else if(u==="zuenden2"){let b=p.createOscillator(),S=p.createOscillator(),T=p.createGain();b.type="sine",S.type="sine",b.frequency.value=ft==="v"?98:ft==="w"?110:l==="z2"?73.42:65.41,S.frequency.value=b.frequency.value*2;let R=p.createGain();R.gain.value=.3,S.connect(R),R.connect(T),T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.4,m+.02),T.gain.exponentialRampToValueAtTime(1e-4,m+1.4),b.connect(T),T.connect(I),T.connect(q),b.start(m),S.start(m),b.stop(m+1.5),S.stop(m+1.5);let B=p.createBufferSource(),H=p.createBiquadFilter(),X=p.createGain();B.buffer=Ai(.7,3),H.type="lowpass",H.frequency.value=1500,H.Q.value=.5,X.gain.value=.13,B.connect(H),H.connect(X),X.connect(I),X.connect(q),B.start(m),(ft==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((J,Q)=>Ht(J[0],J[1],.02+Q*.045,4.2))}else if(u==="muendung"&&!et&&!Rt&&!ge&&!w){let b=En[2+g%8];Ht(b,.05,0,3.4),Ht(b*1.5,.018,.06,2.6);let S=p.createOscillator(),T=p.createGain();S.type="sine",S.frequency.value=b/4,T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.07,m+.12),T.gain.exponentialRampToValueAtTime(1e-4,m+1.6),S.connect(T),T.connect(I),S.start(m),S.stop(m+1.7)}else if(u==="zuenden")Ht(1174.66,.11,0,3.6),Ht(2349.32,.035,.015,2.2),Ht(1760,.045,.11,3.2);else if(u==="welle")Ht(En[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(u==="tipp")Ht(En[4+g%9],.016,0,.8);else if(u==="funke")Ht(1174.66,.09,0,3),Ht(1760,.06,.12,3.4);else if(u==="feld")Ht(1174.66,.045,0,2.6),Ht(1760,.03,.12,2.8);else if(u==="bahn")Ht(En[2+g%7],.04,0,2.2);else if(u==="idee")Bt=y(g,0,1);else if(u==="wunsch"){let b=Mi[Math.min(Mi.length-1,Math.floor(Bt*Mi.length))];$t(b,.13),Ht(b*1.5,.04,.07,2.2)}},ducke(u){he=u,p&&Ne&&I.gain.setTargetAtTime(Ui(),p.currentTime,u?yi?.7:.25:.8)},pegel(){if(!G)return 0;let u=new Float32Array(G.fftSize);G.getFloatTimeDomainData(u);let g=0;for(let m=0;m<u.length;m++)g+=u[m]*u[m];return Math.sqrt(g/u.length)},muendung(u,g){return w&&Ne&&!de&&p?dx(u,g,p.currentTime):null},s2(){return w?{wach:+Ss.toFixed(2),mod:Ds,bau:+pa.toFixed(2),spann:+H0.toFixed(2),zu:Ge,teil:Me,nachWerk:Ln,steh:+Kl.toFixed(1),ruhTakte:Va}:null},zustand(){return p?p.state:"keiner"},rate(){return p?Math.round(p.sampleRate/1e3)+" kHz":"aus"},messer(){return G},leiser(){return ke},stille(u){Math.abs(u-Is)<.01||(Is=u,p&&Ne&&!he&&I.gain.setTargetAtTime(Ui(),p.currentTime,.6))},stilleWert(){return Is}}})(r);function Cr(l){let x=l.length,w=[];for(let p=0;p<x;p++){let I=l[Math.max(0,p-1)],W=l[Math.min(x-1,p+1)],q=(W[1]-I[1])/(W[0]-I[0]);if(p>0&&p<x-1){let G=(l[p][1]-I[1])/(l[p][0]-I[0]),ae=(W[1]-l[p][1])/(W[0]-l[p][0]);q=G*ae<=0?0:Math.sign(G)*Math.min(Math.abs(q),3*Math.abs(G),3*Math.abs(ae))}w.push(q)}return function(p){let I=0;for(;I<x-2&&p>l[I+1][0];)I++;let W=l[I],q=l[I+1],G=q[0]-W[0],ae=y((p-W[0])/G,0,1),re=ae*ae,ue=re*ae;return(2*ue-3*re+1)*W[1]+(ue-2*re+ae)*G*w[I]+(-2*ue+3*re)*q[1]+(ue-re)*G*w[I+1]}}let Jv=1.35,Pm=.25,$f=[5,5],Jf=null,Pl=null,Im=null,Lm=null,Dm=null,Um=null,Fm=null,Nm=null,Bm=null,So=45,Qv=112;function jv(){let l=Oe.aspect,x=Math.tan(So*Math.PI/360),w=l<.8;$f=Pt.map(fe=>Math.max(fe.b/((w?.94:.7)*2*x*l),fe.h/(.62*2*x)));let[p,I,W]=Pt,q=$f,G=Zt,ae=De,re=Z,ue=w?1.25:1;Pl=Cr([[0,Ot],[re.auftakt,Ot+.1],[re.ideen[0],A],[.106,A+(le-A)*.205],[.13,A+(le-A)*.494],[.152,A+(le-A)*.759],[re.ideen[1],le],[re.zuend,ye],[re.schuss,ye+We],[re.loesungen,ye+We+.55],[re.linie,Ke(be-1)+.35],[.32,-2.3],[.347,-1.15],[re.eintritt,Jn-.05],[re.bruch,0],[.378,3.4],[.392,5.2],[re.faecher,7.6],[re.lenken[0],cn],[re.lenken[1],Rn],[re.bahnen,Rn+2.2],[.62,p.oben_s-2.8],[re.werk1[0],p.oben_s],[re.werk1[1],p.unten_s+.4],[re.werk1[2],p.unten_s+1.3],[re.andere,p.unten_s+4.8],[.762,I.oben_s-3.85],[re.werk2[0],I.oben_s],[re.werk2[1],I.unten_s+.4],[re.werk2[2],I.unten_s+1.3],[qe,I.unten_s+5],[.915,ae-2.5],[re.schluss,ae],[.945,ae+1.5],[1,ae+3]]);let de=w?.74:1,Ne=[[0,.05,4.4],[re.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[re.ideen[1],.03,6.4],[.1815,-.02,5.95],[re.zuend,-.06,5],[re.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(fe=>[fe[0],Pl(fe[0])-fe[1]*2*fe[2]*de*x,fe[2]*de]),he=fe=>[fe,Pl(fe)-Jv];Jf=Cr(Ne.map(fe=>[fe[0],fe[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],he(.408),he(re.faecher),he(re.lenken[0]),he(re.lenken[1]),he(re.bahnen),he(.62),[.638,p.s-2.9],[re.werk1[1],p.s-.12],[re.werk1[2],p.s+.45],he(re.andere),he(.762),[.779,I.s-3],[re.werk2[1],I.s-.12],[re.werk2[2],I.s+.45],he(qe),[.915,ae-3.2],[.935,ae-.1],[1,ae]]));let ke=w?(6*nn+1.6)/(2*x*l):Math.max(y(innerHeight/(224*x)*.93,6.4,9.2),4.9/(x*l)),nt=6.2;Qv=w?0:112,Im=Cr(Ne.map(fe=>[fe[1],fe[2]]).concat([[-3.3,6.3*de],[-1.6,(w?5.3:6)*ue],[-.4,(w?5.35:5.45)*ue],[1.5,5.6*ue],[4.2,ke*.94],[6.5,ke],[p.s-6.2,ke],[p.s-1.6,q[0]],[p.s+.8,q[0]],[p.s+5.5,ke],[I.s-6.5,ke],[I.s-1.6,q[1]],[I.s+.8,q[1]],[I.s+5.5,ke],[W.s-6.5,ke],[W.s-1.6,q[2]],[W.s+.8,q[2]],[G-2,nt],[G,nt]])),Lm=Cr([[Ot-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[G,0]]),Dm=Cr([[Ot-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[p.s-5.5,.5],[p.s-1.2,0],[p.s+.8,0],[p.s+4.5,.5],[I.s-5.5,.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,.5],[W.s-5.5,.5],[W.s-1.2,0],[W.s+.8,0],[W.s+4.5,.5],[G-6,.5],[G-1,0],[G,0]]),Um=Cr([[Ot-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[p.s-5.5,1.5],[p.s-1.2,0],[p.s+.8,0],[p.s+4.5,1.5],[I.s-5.5,1.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,1.5],[W.s-5.5,1.5],[W.s-1.2,0],[W.s+.8,0],[W.s+4.5,1.5],[G-6,1.5],[G-1,0],[G,0]]),vu=D0(),Fm=Cr([[Ot-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,gt],[G,gt]]),Nm=Cr([[Ot-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,gt],[G,gt]]),Bm=Cr([[Ot-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[p.s-4,.42],[p.s-1.2,.24],[p.s+.8,.24],[p.s+5,.42],[I.s-4,.42],[I.s-1.2,.24],[I.s+.8,.24],[I.s+5,.42],[W.s-4,.42],[W.s-1.2,.24],[W.s+.8,.24],[W.s+5,.42],[G-3,.4],[G-.5,.17],[G,.17]]),Pm=.04*2*4.5*de*x*l,Fe.uRadK.value=w?.85:1,Er(w),p1()}let ji=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(l=>{let x=l.hasAttribute("data-lw-st3"),w=l.getAttribute(x?"data-lw-st3":"data-lw-st").split(",");return{el:l,k3:x,von:+w[0],bis:+w[1],vonP:+w[0],bisP:+w[1],ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(p=>({el:p,ab:+p.getAttribute("data-lw-ab"),abP:+p.getAttribute("data-lw-ab")})),bleibt:l.querySelector(".lw-bleibt")}}),Om=ji.find(l=>l.ort==="anfrage"),$c=Om?Om.vonP:.935;function zm(l){let x=ji.length?ji[0].ort:"";return ji.forEach(w=>{w.ort&&l>=w.von-.004&&(x=w.ort)}),x}h&&ji.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let km=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Jc=e.querySelector(".lw-weg"),wo=0;function Hm(){return wo||(wo=Math.max(1,(Jc?Jc.offsetHeight:i.scrollHeight)-innerHeight)),wo}window.addEventListener("resize",function(){wo=0}),window.addEventListener("load",function(){wo=0});let Il=1,e1=0;function t1(){if(Il>ji.length||e1++%3)return;let l=Il>1?ji[Il-1]:null,x=ji[Il]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",h&&(l.el.style.visibility="hidden")),x&&!(x.sicht>0)&&(x.el.style.visibility="visible",x.el.style.opacity=".012"),Il++}let Vm=-9,Gm=-9,Wm=0;function n1(l,x){let w=innerHeight;Math.abs(l-Vm)<1e-6&&Math.abs(x-Gm)<.004&&w===Wm||(Vm=l,Gm=x,Wm=w,ji.forEach((p,I)=>{let W=p.dv||(p.dv=1/Ul(p.von)),q=p.db||(p.db=1/Ul(p.bis)),G=p.von<=0?1:f(p.von-.004*W,p.von+.012*W,l),ae=p.bis>=bn-1e-6?1:1-f(p.bis-.012*q,p.bis+.004*q,l),re=Math.min(G,ae);if(re<=0&&p.sicht===0&&!(p.bleibt&&l>p.bis&&l<p.bis+.06))return;let ue=re;if(p.bleibt){let Ne=1-f(p.bis+.03*q,p.bis+.044*q,l),he=Math.min(G,Ne);ue=Math.max(re,he);let ke=ue>.001?re/ue:0;p.el.style.setProperty("--lw-rest",ke.toFixed(3)),p.el.style.setProperty("--lw-glanz",y((he-re)*1.4,0,1).toFixed(3))}if(p.sicht=ue,p.el.style.opacity=ue.toFixed(3),h){let Ne=ue>.001;Ne!==p.daV&&(p.daV=Ne,p.el.style.visibility=Ne?"":"hidden")}let de=I===0?-f(0,Z.auftakt*1.12,l)*.12*w:(ae-G)*.07*w+((p.von+p.bis)/2-l)*60;p.el.style.transform="translate3d("+(p.ort==="anfrage"?0:-x*9).toFixed(1)+"px,"+de.toFixed(1)+"px,0)",p.el.classList.toggle("lw-da",re>.6),p.spaet.forEach(Ne=>{Ne.el.style.opacity=(f(Ne.ab,Ne.ab+.014/(p.k3?1:Ul(Ne.abP)),l)*(p.bleibt&&ue>.001?re/ue:1)).toFixed(3)})}),km.forEach(p=>{let I=+p.getAttribute("data-lw-sprung");p.setAttribute("aria-current",Math.abs(l-I)<.06?"true":"false")}))}function Qc(l,x){window.scrollTo({top:od(l)*Hm(),behavior:x?"auto":"smooth"})}ji.forEach((l,x)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||Qc(x===0?0:(l.von+l.bis)/2,!0)})}),km.forEach(l=>{l.addEventListener("click",function(){Qc(+l.getAttribute("data-lw-sprung"))})});let qm=document.querySelector("#menue [data-kontakt]");qm&&qm.addEventListener("click",function(l){l.preventDefault(),Qc(bn)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let x=zm(Math.max(0,Cn));x==="loesungen"&&!/\/lichtwerk\/([o-z]{1,2}\d?\/)?$/.test(l.getAttribute("href").split("#")[0])&&(x="linie"),l.href=l.getAttribute("href").split("#")[0]+(x&&x!=="anfang"?"#zu="+x:"")})});let Ll=e.querySelector(".lw-weiter"),Qf=Ll?Ll.querySelector("span"):null,Xm=performance.now(),jf=!1,ed=0,tS=e.querySelector(".lw-start"),dr=null;function Pr(){let l=tn.laeuft();i.classList.toggle("lw-ton-an",l),dr&&(dr.setAttribute("aria-pressed",l?"true":"false"),dr.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),dr.title=l?"Musik aus":"Musik an")}function jc(){i.classList.add("lw-gewaehlt"),ed=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(dr=document.createElement("button"),dr.type="button",dr.className="rund lw-ton",dr.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(dr,l.firstChild),dr.addEventListener("click",function(){tn.laeuft()||tn.aus()?tn.schalte():tn.start(),Pr(),jc()}));let x=e.querySelector("[data-lw-los]"),w=e.querySelector("[data-lw-leise]");x&&x.addEventListener("click",function(){tn.aus()?tn.schalte():tn.start(),Pr(),jc(),tn.ereignis("funke"),Fe.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),w&&w.addEventListener("click",function(){tn.aus()||tn.schalte(),Pr(),jc()});let p="";try{p=sessionStorage.getItem("lw-ton")||""}catch{}if(p&&i.classList.add("lw-gewaehlt"),p==="an"){tn.start();let q=function(){tn.start(),Pr(),window.removeEventListener("pointerdown",q,!0),window.removeEventListener("keydown",q,!0)};window.addEventListener("pointerdown",q,!0),window.addEventListener("keydown",q,!0)}let I=["pointerdown","pointerup","touchend","keydown","click"],W=function(){if(tn.aus())return;let q=tn.laeuft();tn.start(),Pr(),!q&&tn.laeuft()&&jc(),tn.zustand()==="running"&&I.forEach(G=>window.removeEventListener(G,W,!0))};I.forEach(q=>window.addEventListener(q,W,!0)),Pr()})();let td=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Li=e.querySelector(".lw-live"),nd=Li?Li.querySelector("iframe"):null,i1=Li?Li.querySelector("[data-lw-live-name]"):null,s1=Li?Li.querySelector("[data-lw-live-neu]"):null,Cs=!1;function Zm(l){let x=Pt[l],w=td[l];if(!Li||Cs)return;let p=w.getBoundingClientRect();Li.style.setProperty("--x",p.left+"px"),Li.style.setProperty("--y",p.top+"px"),Li.style.setProperty("--w",p.width+"px"),Li.style.setProperty("--h",p.height+"px"),i1.textContent=x.name,s1.href=x.url.split("?")[0],nd.title="Website "+x.name,nd.src=x.url,Li.hidden=!1,Li.offsetWidth,Li.classList.add("lw-auf"),i.classList.add("lw-fest"),Cs=!0,tn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+x.name);let I=Li.querySelector("[data-lw-live-zu]");I&&I.focus()}function eu(l){if(Cs){if(Cs=!1,Li.classList.remove("lw-auf"),i.classList.remove("lw-fest"),tn.ducke(!1),setTimeout(function(){Cs||(Li.hidden=!0,nd.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}Cd.getDelta(),ed=performance.now()+7e3}}if(td.forEach((l,x)=>{l.addEventListener("click",function(){tn.start(),Pr(),Zm(x)})}),Li){let l=Li.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){eu(!1)})}window.addEventListener("popstate",function(){eu(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&Cs&&eu(!1)});let na=e.querySelector("form"),Eo=0,r1=0;function a1(){if(!na)return;let l=w=>{let p=na.querySelector('[name="'+w+'"]');return p&&p.value.trim()?1:0},x=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");x>Eo&&tn.ereignis("feld"),Eo=x,na.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}na&&(na.addEventListener("input",function(){Fe.uPuls.value=Math.min(1,Fe.uPuls.value+.5),tn.ereignis("tipp",r1++),a1()}),na.addEventListener("focusin",function(){Fe.uPuls.value=Math.max(Fe.uPuls.value,.6),tn.start(),Pr()}));let id=!1,ia=0,Vs=0,tu=0,sd=0,nu=0,Cn=-1,Ym=0,Ti=0,sa=0,ra=0,Ir=0,aa=0,oa=!1,Js=null,Km=0,Na=0,la=0,Dl=0;window.addEventListener("wheel",function(l){!Cs&&l.deltaX&&(la=y(la+l.deltaX*.0018,-1,1)),!Cs&&Cn>.985&&l.deltaY&&(pr=y(pr+l.deltaY*.0011,0,1))},{passive:!0});let pr=0,iu=null;window.addEventListener("touchstart",function(l){iu=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(iu===null||!l.touches[0]||Cn<.985)return;let x=l.touches[0].clientY;pr=y(pr+(iu-x)*.0025,0,1),iu=x},{passive:!0}),document.addEventListener("keydown",function(l){Cn<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?pr=y(pr+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(pr=y(pr-.15,0,1)))}),document.addEventListener("keydown",function(l){Cs||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?la=y(la-.55,-1,1):l.key==="ArrowRight"&&(la=y(la+.55,-1,1)))});let $m=1960,Jm=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],o1=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Qm=l=>x=>{let w=0;for(;w<l.length-2&&x>l[w+1][0];)w++;let p=l[w],I=l[w+1];return p[1]+(I[1]-p[1])*f(p[0],I[0],x)},jm=[[.546,0],[.556,.75],[.616,.75],[.626,0]],rd=Qm((l=>{let x=l.findIndex(w=>w[0]>=jm[0][0]);return l.slice(0,x).concat(jm,l.slice(x)).map(w=>a&&(w[0]===.736||w[0]===.766)?[w[0],.9]:w)})(h?o1:Jm)),Gs={r:$m/1400},Qs=4e3,Ws=new Float64Array(Qs+1);{let l=1/Qs,x=I=>{let W=0,q=I(0);for(let G=1;G<=Qs;G++){let ae=I(G*l);W+=(q+ae)*l/2,q=ae}return W};Gs.f=1+(Gs.r-1)/x(Qm(Jm));let w=0,p=rd(0);for(let I=1;I<=Qs;I++){let W=rd(I*l);w+=(p+W)*l/2,p=W,Ws[I]=w}Ft=qe-Dt+(Gs.f-1)*(Ws[Math.round(qe*Qs)]-Ws[Math.round(Dt*Qs)]),bn=1+Ft;{Gs.r=1+(Gs.f-1)*w;let I=(Gs.r+Ft)*1400-$m;if(Jc&&I>.5){let W=document.createElement("div");W.style.height=I.toFixed(1)+"vh",Jc.appendChild(W),wo=0}}for(let I=0;I<=Qs;I++)Ws[I]=I*l+(Gs.f-1)*Ws[I]}function Ul(l){return 1+(Gs.f-1)*rd(l)}function su(l){let x=y(l,0,1)*Qs,w=Math.min(Qs-1,Math.floor(x));return Ws[w]+(Ws[w+1]-Ws[w])*(x-w)}function ad(l){l=y(l,0,Gs.r);let x=0,w=Qs;for(;w-x>1;){let p=x+w>>1;Ws[p]<=l?x=p:w=p}return y((x+(l-Ws[x])/Math.max(1e-12,Ws[w]-Ws[x]))/Qs,0,1)}Ve=su(Dt);function od(l){return l=y(l,0,bn),y((su(z(l))+(l>qe?Math.min(l-qe,Ft):0))/(Gs.r+Ft),0,1)}function l1(l){let x=y(l,0,1)*(Gs.r+Ft),w=su(qe);return x<=w?ad(x):x<=w+Ft?qe+(x-w):ad(x-Ft)+Ft}function e0(l){return od(tt(l))}let c1=l=>ad(Ve+y(l,0,1)*Ft);ji.forEach(l=>{let x=l.k3?(w=>qe+su(w)-Ve):tt;l.von=x(l.vonP),l.bis=x(l.bisP),l.dv=l.k3?1:1/Ul(l.vonP),l.db=l.k3?1:1/Ul(l.bisP),l.spaet.forEach(w=>{w.ab=x(w.abP)})});function ru(){ia=Js!==null?Js:l1(y((window.scrollY||i.scrollTop)/Hm(),0,1)),nu=z(ia)}window.addEventListener("scroll",function(){ru(),Xm=performance.now(),(window.scrollY||0)>30&&(jf=!0,nu>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Lr=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let x=l.clientX/innerWidth*2-1,w=l.clientY/innerHeight*2-1;if(Km+=Math.hypot(x-sa,w-ra),sa=x,ra=w,oa=!0,id=l.pointerType==="mouse",Lr&&l.pointerType==="mouse"){Lr.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",Lr.classList.add("lw-an");let p=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Lr.classList.toggle("lw-tauchen",!!(p&&p.hasAttribute("data-lw-tauch"))),Lr.classList.toggle("lw-klick",!!(p&&!p.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){oa=!1,Lr&&Lr.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(oa=!1)});let au=new Rc,iS=E(),js=E(),t0=new Xs,To=E();function u1(l,x,w){return au.setFromCamera({x:l,y:-x},Oe),Oe.getWorldDirection(js),t0.setFromNormalAndCoplanarPoint(js,To),au.ray.intersectPlane(t0,w)}window.addEventListener("pointerdown",function(l){if(Cs)return;let x=l.target;if(x&&x.closest&&x.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let w=u1(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,E());w&&(Fe.uWelle1.value.set(w.x,w.y,w.z,Fe.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!tn.aus()&&(tn.start(),Pr()),tn.ereignis("welle"))});let n0=e.querySelector(".lw-buehne"),xs={w:0,h:0,pr:0,sch:0};function ld(){let l=n0.clientWidth||innerWidth,x=n0.clientHeight||innerHeight,w=l/x,p=Y.getPixelRatio(),I=x;h&&xs.w===l&&xs.pr===p&&xs.sch===ut&&Math.abs(x-xs.h)<xs.h*.22&&(I=xs.h),(xs.w!==l||xs.h!==I||xs.pr!==p||xs.sch!==ut)&&(xs.w=l,xs.h=I,xs.pr=p,xs.sch=ut,Y.setSize(l,I,!1),Rr.setPixelRatio(p),Rr.setSize(l,I),Wf.setSize(Math.max(2,Math.round(l*p*(h?.5:.75))),Math.max(2,Math.round(I*p*(h?.5:.75))))),Fa.uniforms.uAufl.value.set(l*p,I*p),Oe.aspect=w,So=w>=1.25?45:y(2*Math.atan(Math.tan(27*Math.PI/180)/w)*180/Math.PI,45,92),Oe.fov=So,Oe.updateProjectionMatrix();let W=I*p;Fe.uSeit.value=w,Fe.uTanH.value=Math.tan(So*Math.PI/360),Fe.uBildPx.value=W,Fe.leereGroesse.value=W*.012,Fe.staubGroesse.value=W*.014,Fe.ideenGroesse.value=W*.028,Fe.flussGroesse.value=W*.01,jv(),Cn=-1,Ao.forEach(q=>{q.breit=0})}let i0=e.querySelector(".lw-schilder"),Ao=[],Fl=E();function ou(l,x){let w=document.createElement("span");w.className="lw-schild"+(x?" "+x:""),w.innerHTML=l,i0&&i0.appendChild(w);let p={el:w,ort:E(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(I,W,q){let G=y(I||0,0,1),ae=1;if(p.k=1,G>.004){Fl.copy(p.ort).applyMatrix4(Oe.matrixWorldInverse);let re=-Fl.z;if(re<.3)G=0;else{G*=f(p.nah*.5,p.nah,re)*(1-f(p.fern*.7,p.fern,re)),ae=p.fest?1:y(5.5/re,p.kMin||.55,p.kMax||1.3),p.zug&&(ae*=1-.3*p.zug),p.k=ae,Fl.applyMatrix4(Oe.projectionMatrix),p.breit||(p.breit=Math.max(w.offsetWidth,p.platz?p.platz.offsetWidth:0)||1);let ue=p.breit*ae/2;p.x=p.randX?p.randX>0?innerWidth-16-ue:16+ue:y((Fl.x*.5+.5)*innerWidth+(W||0)+p.seite*(ue+p.luft),ue+10,innerWidth-ue-10),p.y=(-Fl.y*.5+.5)*innerHeight+(q||0)+p.hoch,G*=f(h?112:64,h?150:104,p.y)}}if(G<=.004){p.da&&(p.da=!1,w.style.opacity="0",w.style.visibility="hidden");return}p.da||(p.da=!0,w.style.visibility="visible"),w.style.opacity=G.toFixed(3),w.style.transform="translate3d("+p.x.toFixed(1)+"px,"+p.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+ae.toFixed(3)+")"}};return Ao.push(p),p}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Ao.forEach(l=>{l.breit=0})});let lu=e.querySelector(".lw-satzpunkt"),Ro=ji.length?ji[0].el:null,vi=E(),Nl=E(),sS=E(),Vi=E(),Ba=0,rS=0,aS=0,oS=0,h1=-1,Oa=0,lS=0,s0=0,r0=0,a0=0,ca=E(),o0=E(),cS=E(),_s=E(),l0=E(),Co=new Ii,c0=new Ii;function uS(l,x){if(Ba<.3)return-1;let w=-1,p=h?38:26;for(let I=0;I<Hi;I++){let W=yt[I];if(W.sx<-900)continue;let q=Math.hypot(W.sx-l,W.sy-x);q<p&&(p=q,w=I)}return w}let f1=null,hS=6,cu=-9,cd=.5,ud=2.2,uu=-1,u0=0,hd=!1,h0=0,f0=0,fS=null,Po=-9,fd=-99,dd=0,d0=.8,d1=.02,p0=.095,Gi=0,er=0,za=0,hu=Ei,ka=null,mr=-99,pd=-99,ua=null,md=0,m0=new Ii,g0=new Ii,gd=E(),v0=new Ii,Bl=0,Io=0,vd=-9,x0=!1,Ol=E(0,-ye,0),zl=0,kl=0;function _0(l,x){let w=f(Ot+.05,Ot+.7,l)*(1-f(A+.9,le-.45,l));return x.set(Math.sin((l-Ot)*1.9)*Pm*w,-l,0)}function dS(l,x,w){au.setFromCamera({x:l/innerWidth*2-1,y:-(x/innerHeight*2-1)},Oe);let p=au.ray;return Math.abs(p.direction.z)<1e-5?null:w.copy(p.direction).multiplyScalar(-p.origin.z/p.direction.z).add(p.origin)}function p1(){yt.forEach(function(l){_0(A+(le-A)*l.g,l.heim).add(l.ab)})}let Hl=ou(st.funke,h?"lw-marke lw-mittig":"lw-marke");h?Hl.hoch=30:(Hl.seite=1,Hl.luft=20),Hl.wo=function(){return Hl.ort.copy(vi),f(Z.funke[0]+.001,Z.funke[0]+.012,Cn)*(1-f(Z.funke[1]-.01,Z.funke[1]+.001,Cn))};function fu(l,x){let w=ou(l,"lw-wunsch");return w.kMin=.98,h?(w.seite=x?1:-1,w.luft=-22,w.hoch=-19,w.kMax=1):(w.seite=x?1:-1,w.luft=13,w.el.classList.add(x?"lw-nach-rechts":"lw-nach-links")),w}let y0=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',m1=st.fest.slice(),du=[];function g1(){let l=m1.shift();if(!l){let x=st.versteckt.filter(w=>du.indexOf(w)<0);l=x[Math.floor(Math.random()*x.length)]||st.versteckt[0]}return du.push(l),du.length>10&&du.shift(),l}let v1=[];for(let l=0;l<6;l++){let x=fu("",!0);x.el.classList.add("lw-versteckt"),x.pt=-1,x.a=0,x.ziel=0,x.rechts=null,x.wo=function(){if(x.pt<0||x.a<.004)return 0;let w=yt[x.pt];x.ort.copy(w.ort);let p=w.sx>=innerWidth/2;return p!==x.rechts&&(x.rechts=p,x.seite=p?1:-1,x.breit=0,h||(x.el.classList.toggle("lw-nach-rechts",p),x.el.classList.toggle("lw-nach-links",!p))),x.a},v1.push(x)}let Di=yt.map((l,x)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,x)),xd=(function(){let l=st.versteckt.slice();for(let x=l.length-1;x>0;x--){let w=Math.floor(V()*(x+1)),p=l[x];l[x]=l[w],l[w]=p}return st.fest.concat(l).map(function(x){let w=fu(y0(x),!0);w.el.classList.add("lw-versteckt"),w.text=x,w.id=null,w.hoch0=w.hoch;let p=null;return w.wo=function(){let I=w.id;return!I||I.lbl<.004?(p=null,w.zug=0,0):(w.ort.copy(I.ort),p===null&&(p=I.sx>=ds||I.sx<-900,w.seite=h?0:p?1:-1,w.breit=0,h||(w.el.classList.toggle("lw-nach-rechts",p),w.el.classList.toggle("lw-nach-links",!p)),w.el.classList.remove("lw-plopp"),w.el.offsetWidth,w.el.classList.add("lw-plopp")),w.hoch=w.hoch0+(I.schieb||0),w.zug=I.zug||0,I.lbl*(I.dimm===void 0?1:I.dimm)*f(Ps-8,Ps-34,I.sy+w.hoch+12))},w})})(),pu=()=>xd.find(l=>!l.id)||xd.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||xd.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,x)=>(l.id.seit||0)-(x.id.seit||0))[0];function x1(l){if(l.schild)return!0;let x=pu();return x?(x.id&&(x.id.schild=null,x.id.spruch=null),x.id=l,l.schild=x,l.spruch=x.text,!0):!1}yt.forEach(function(l){if(!l.text)return;let x=fu(l.text,l.ab.x>0);if(!l.versteckt){x.wo=function(){return x.ort.copy(l.ort),l.sicht};return}x.el.classList.add("lw-versteckt");let w=null,p=!1;x.wo=function(){if(l.sicht<.004)return p=!1,0;p||(p=!0,x.el.innerHTML=y0(g1()),x.breit=0),x.ort.copy(l.ort);let I=l.sx>=innerWidth/2;return I!==w&&(w=I,x.seite=I?1:-1,x.breit=0,h||(x.el.classList.toggle("lw-nach-rechts",I),x.el.classList.toggle("lw-nach-links",!I))),l.sicht}});let ds=0,Dr=0,_d=ji.find(l=>l.ort==="ideen")||null,M0=_d?_d.el.querySelector("h2"):null,Ps=600,_1=["funke","linie","loesungen"].map(l=>ji.find(x=>x.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function y1(){let l=M0?M0.getBoundingClientRect().top-(_d.sicht<.5?innerHeight*.075:0):innerHeight*.74;_1.forEach(x=>{x.s.sicht>.03&&(l=Math.min(l,x.h2.getBoundingClientRect().top))}),Ps=l}function yd(l,x){let w=innerWidth,p=innerHeight;if(l.sx<-900)return!1;let I=l.schild||pu(),W=(I&&(I.breit||I.el.offsetWidth)||230)*y(5.5/Math.max(.5,Fe.uFokus.value-l.nah),.98,1.3);if(h)return(x?l.vz<.3||l.nah<.35||l.sy<172||l.sy>Ps-60:l.vz<.1||l.sy<120||l.sy>Ps-26)?!1:!(Math.abs(l.sy-19-Dr)<32&&Math.abs(y(l.sx,W/2+10,w-W/2-10)-ds)<W/2+22);if(x){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(p*.69,Ps-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>Ps-30||l.sx<8||l.sx>w-8)return!1;let q=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=ds;if((q?w-l.sx:l.sx)<13+W+(x?18:0))return!1;let G=q?l.sx:l.sx-13-W,ae=q?l.sx+13+W:l.sx;return!(Math.abs(l.sy-Dr)<34&&ds>G-26&&ds<ae+26)}function M1(l){let x=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(h)return l.sy>=110&&l.sy<=Ps-26&&l.sx>20&&l.sx<x-20;if(l.sy<80||l.sy>Ps-30||l.sx<8||l.sx>x-8)return!1;let w=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?x-l.sx:l.sx)>=13+w*.9}let b0=new Ii,Md=E(),S0=E(),Vl=E();function b1(l){let x=Oa;if(x<.05)return 1.5;S0.set(_s.x/x,_s.y/x,0),Md.copy(l.weit).applyQuaternion(Co);let w=innerHeight/(2*Math.tan(Oe.fov*Math.PI/360)),p=Fe.uFokus.value,I=Math.max(.01,Md.length()),W=0;for(let q=1;q<=6;q++){let G=q*.25;b0.setFromAxisAngle(S0,x*G),Vl.copy(Md).applyQuaternion(b0);let ae=w/Math.max(1,p-Vl.z),re=ds+Vl.x*ae,ue=Dr-Vl.y*ae;if(Vl.z/I<.06||ue<96||ue>Ps-36||re<40||re>innerWidth-40)break;W=G}return W}function S1(l){let x=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>Ps-56)return!1;if(h)return!0;let w=l.schild||pu(),p=(w&&(w.breit||w.el.offsetWidth)||230)*1.06,I=l.sx>=ds;if((I?x-l.sx:l.sx)<13+p+10)return!1;let W=I?l.sx:l.sx-13-p,q=I?l.sx+13+p:l.sx;return!(Math.abs(l.sy-Dr)<34&&ds>W-26&&ds<q+26)}function w1(l){let x=l.schild||pu(),w=(x&&x.breit||230)*1.1,p=l.sx>=ds,I=h?y(l.sx,w/2+10,innerWidth-w/2-10)-w/2:p?l.sx:l.sx-15-w,W=I+w+(h?0:15),q=l.sy+(h?-19:0);for(let G=0;G<Di.length;G++){let ae=yt[Di[G]];if(ae===l||!(ae.zeigen&&ae.t===0||ae.lbl>.02)||ae.sx<-900)continue;if(Math.abs(ae.sy-l.sy)<26&&Math.abs(ae.sx-l.sx)<70)return!1;let re=ae.schild;if(!re)continue;let ue=(re.breit||230)*(re.k||1)/2,de=re.da?re.x:ae.sx+(re.seite||0)*(ue+13),Ne=re.da?re.y:ae.sy;if(Math.abs(Ne-q)<42&&I<de+ue+16&&W>de-ue-16)return!1}return!0}function w0(l){let x=l.schild;if(!x||l.sx<-900)return 0;let w=(x.breit||230)*(x.k||1)/2,p=(x.seite||0)*(w+(x.luft||13));for(let I=0;I<Di.length;I++){let W=yt[Di[I]];if(W===l||!(W.lbl>.03)||!W.schild||!W.schild.da)continue;let q=W.schild,G=q.breit*(q.k||1)/2;for(let ae=1;ae<=5;ae++){let re=ae/6,ue=l.sx+(ds-l.sx)*re+p,de=l.sy+(Dr-l.sy)*re+(x.hoch||0);if(Math.abs(ue-q.x)<w+G+10&&Math.abs(de-q.y)<30)return 0}}return 1}ci.forEach(function(l,x){let w=fu(l.text,l.seite>0),p=Ke(x),I=x===0,W=x===be-1;w.el.classList.add("lw-antwort","lw-zufluss"),l.schild=w,h?(w.randX=l.seite,w.hoch=-34,w.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(w.luft=6,w.hoch=2),w.wo=function(){let q=Fe.uFront.value,G=q-p;return!(Cn>Z.zuend)||G<-at-Nt||G>1.6?0:(w.ort.copy(l.p[0]),h?(I?f(-at+.05,-at+.3,G):f(-Nt-.02,-Nt+.08,G))*(1-(W?f(.25,.5,G):f(-.08,.02,G))):f(-at,-at+.28,G)*(1-f(.9,1.3,G)))}});let E1=1.9,E0=.14,T1=.96,A1=2.2,T0=.995,bd=l=>T0-p0-l*d1,A0=-9,R0=0;function R1(l,x,w){let p=Math.tan(Oe.fov*Math.PI/360),I=y(w,Ot,Jn);_0(I,Nl),Oe.getWorldDirection(js);let W=2*Math.max(.5,Vi.copy(Nl).sub(Oe.position).dot(js))*p/innerHeight,q=1-f(A+.9,le-.45,I);Nl.x+=Ir*20*W*q*Na,Nl.y-=aa*12*W*q*Na,vi.copy(Nl),xi.copy(vi).project(Oe),ds=(xi.x*.5+.5)*innerWidth,Dr=(-xi.y*.5+.5)*innerHeight;let G=xo.material.uniforms,ae=1,re=0,ue=2.4,de=x*.045/Z.auftakt,Ne=Math.exp(-Math.pow((de-.036)/.0055,2));f0<.034&&de>=.034&&de<.05&&Ti>0&&(tn.ereignis("zuenden"),cu=It,cd=It*7.31%1),f0=de,de<.05?(ae=f(.031,.037,de),re=0,ue=2.4,lu&&(lu.style.opacity=(1-f(.016,.025,de)).toFixed(3)),Ro&&(Ro.style.setProperty("--lw-weg",f(.004,.026,de).toFixed(3)),Ro.style.setProperty("--lw-fort",f(.002,.012,de).toFixed(3))),hd=!1):hd||(hd=!0,lu&&(lu.style.opacity="0"),Ro&&(Ro.style.setProperty("--lw-weg","1"),Ro.style.setProperty("--lw-fort","1")));let he=(w-A)/(le-A),ke=we(x),nt=ke>0&&x<_e;dd=he;let fe=!nt&&x>=_e?Hi:0,pt=0,Yt=0,vt=0,et=!1;{let $t=y((x-Z.ring[0])/(Z.ring[1]-Z.ring[0]),0,1);za=1-(1-$t)*(1-$t)*(1-$t)}{let $t=y((x-Z.eng[0])/(Z.zuend-Z.eng[0]),0,1);Gi=$t*$t*(.55+.45*$t)}if(er=f(Z.zuend-.003,Z.zuend+.0015,x),hu=(Qr+(Ei-Qr)*Math.pow(1-Gi,1.25))*(.1+.9*za),nt){let $t=Fe.uZug.value*.18/(le-A),Jt=f(.03,.4,Math.abs(Fe.uZug.value)),_n=f(.3,1,ke)*(1-f(_e-.0035,_e-4e-4,x));Ba=f(Vc[0],Vc[1],he)*(1-f(Vc[2],Vc[3],he));{let Pn=oa?sa-s0:0,Ce=oa?ra-r0:0;s0=sa,r0=ra;let U=Math.abs(Pn)<.4&&Math.abs(Ce)<.4?1:0,Me=1-Math.exp(-l*5),Ge=Math.max(l,.008),Tn=1-Math.exp(-l*9);zl+=(sa-zl)*Tn,kl+=(ra-kl)*Tn;let jt=Math.max(Math.abs(zl),Math.abs(kl)),Hn=Math.hypot(zl,kl)||1,Ut=E1*Math.pow(y((jt-E0)/(T1-E0),0,1),A1)*Na*(id?1:0),si=(-(Pn/Ge)*1.35*U-zl/Hn*Ut-Dl*1+(h?.3:.03))*_n,Ri=(-(Ce/Ge)*1.35*U-kl/Hn*Ut-y(Ti*22,-.5,.5)*_n*(1-f(.45,.62,he)))*_n;_s.x+=(Ri-_s.x)*Me,_s.y+=(si-_s.y)*Me;{let Sn=Math.hypot(_s.x,_s.y);Sn>3.4&&_s.multiplyScalar(3.4/Sn)}let bi=Math.hypot(_s.x,_s.y);bi>1e-5&&(l0.set(_s.x/bi,_s.y/bi,0),c0.setFromAxisAngle(l0,bi*l),Co.premultiply(c0).normalize(),a0+=bi*l),Oa=bi}Oe.getWorldDirection(js),o0.copy(Oe.position).sub(vi).normalize(),gd.set(0,-w,0),m0.copy(v0).invert().premultiply(ha),v0.copy(ha);let zt=Ua;for(let Pn=0;Pn<Hi;Pn++){let Ce=yt[Pn],U=y((he-(Ce.g-Ce.reise))/Ce.reise,0,1);U>0&&!Ce.los&&(Ce.flugMit=!!(Ce.zeigen&&Ce.schild));let Me=U>0&&Ce.flugMit,Ge=Me?U*(.55+.45*U):U*U*(.3+.7*U);if(Ce.eFlug=Ge,U>0&&U<1){(Ce.eAlt===null||Ce.eAlt===void 0)&&(Ce.eAlt=Ge,Ce.ev=0,Ce.bew=0);let Sn=(Ge-Ce.eAlt)/Math.max(l,.001),ei=Math.sign(Ce.ev)*f(.05,.25,Math.abs(Ce.ev));Ce.eAlt=Ge,Ce.ev+=(Sn-Ce.ev)*(1-Math.exp(-l*6)),Ce.bew+=(ei-Ce.bew)*(1-Math.exp(-l*(ei*Ce.bew>=0&&Math.abs(ei)>Math.abs(Ce.bew)?7:4.5)))}else Ce.eAlt=null,Ce.ev=0,Ce.bew=0;let Tn=f(Ce.geb,Ce.geb+.26,ke);Ce.eb=Tn;let jt=.8+.2*Math.sin(It*(.45+Ce.k%.9)+Ce.k)+.55*Math.pow(Math.max(0,Math.sin(It*(.11+Ce.k*7.7%.09)+Ce.k*3.1)),60),Hn=Tn*(1-f(.88,1,U)),Ut=.024*(1-Ge);if(ca.copy(Ce.heim),!Ce.text||Ce.versteckt){xi.copy(vi).addScaledVector(Ce.weit,1+.6*(1-Tn)*(1-Tn)),ca.lerp(xi,Ba);let Sn=Ce.weit.dot(o0),ei=Sn/Math.max(.01,Ce.weit.length());Ce.dvz=(Ce.dvz||0)+((ei-(Ce.vz||0))/Math.max(l,.001)-(Ce.dvz||0))*(1-Math.exp(-l*4)),Ce.vz=ei,Ce.nah=Sn}if(U>0){if(Ce.los||(Ce.los=E().copy(ca),Ce.tVor=U,Ce.tBew=It,U<.7&&(Ce.flugMit||Ce.hell>1.2)&&(Ce.schweif=Vv())),U>Ce.tVor+1e-6&&(Ce.tBew=It),Me){let Sn=f(0,.4,U)*y((U-Ce.tVor)/Math.max(l,.001)/.25,0,1);Sn>.001&&(g0.identity().slerp(m0,Sn),Ce.los.sub(gd).applyQuaternion(g0).add(gd))}Ce.tVor=U,ca.copy(Ce.los)}else Ce.los=null,Ce.flugMit=!1;if((U<=0||U>=1)&&Ce.schweif>=0){let Sn=Ce.schweif*(zs+1)*2;for(let ei=0;ei<(zs+1)*2;ei++)zt.aa[Sn+ei]=0;Mm(Ce)}Ce.t=U;let si=Math.exp(-Math.max(0,It-Ce.klick)*1.6),Ri=y(U-$t/Ce.reise,0,1);Ce.ort.set(ca.x+Math.sin(It*.33+Ce.k)*Ut,ca.y+Math.sin(It*.29+Ce.k*1.7)*Ut,ca.z).lerp(vi,Ge);{let Sn=Me?Ri*(.55+.45*Ri):Ri*Ri*(.3+.7*Ri);Vi.copy(ca).lerp(vi,Sn)}if(Ce.schweif>=0&&Ce.los){let Sn=Math.abs(Ce.bew||0),ei=(Ce.bew||0)<0,Qt=(Me?.24:.17)*f(0,.7,Sn),me=Hn*f(0,.09,U)*(1-f(.8,.97,U))*(Me?.62:.2*Math.min(1.5,Ce.hell))*f(0,.45,Sn),Se=(Me?7.5:4.2)*(h?.8:1);Ur.copy(vi).sub(Ce.los).normalize();for(let Te=0;Te<=zs;Te++){let hn=(Ce.schweif*(zs+1)+Te)*2,Vn=Te*Qt/zs,Wi=ei?Math.min(1,Ge+Vn):Math.max(0,Ge-Vn);xi.copy(Ce.los).lerp(vi,Wi),zt.pos.set([xi.x,xi.y,xi.z,xi.x,xi.y,xi.z],hn*3),zt.tan.set([Ur.x,Ur.y,Ur.z,Ur.x,Ur.y,Ur.z],hn*3),zt.aa[hn]=zt.aa[hn+1]=(ei?Ge+Vn<1:Ge>Vn)?me:0,zt.bb[hn]=zt.bb[hn+1]=Se*(1-.82*Te/zs)}et=!0}Hn>.05?(xi.copy(Ce.ort).project(Oe),Ce.sx=(xi.x*.5+.5)*innerWidth,Ce.sy=(-xi.y*.5+.5)*innerHeight):Ce.sx=-999,Ce.hov=Ce.lbl,bm.set([Ce.ort.x,Ce.ort.y,Ce.ort.z,Vi.x,Vi.y,Vi.z],Pn*6);let bi=Ce.schweif>=0&&U>0?f(0,.12,U)*f(0,.5,Math.abs(Ce.bew||0)):0;zf[Pn*2]=Hn*Ce.hell*(jt+1.3*Ge)*(1+1.4*Ce.hov+2.2*si+(Me?.9:.5)*bi),zf[Pn*2+1]=Hn*Ce.hell*(U>0&&U<1?1:0)*Jt*(Ce.schweif>=0?.35:1),Gc[Pn*2]=Ce.gr*(1+.6*Ce.hov+.9*si+(Me?.35:.15)*bi),kf[Pn*2]=kf[Pn*2+1]=Math.min(1,Ce.hov*1.6+(Me?1:0)),Ce.sicht=Ce.versteckt?Ce.hov*Hn:f(Ce.auf,Ce.auf+.07,he)*(1-f(.55,.92,U)),fe+=f(0,.028,he-Ce.g);{let Sn=(he-Ce.g)/.06;Sn>0&&Sn<1&&(pt+=Math.sin(Sn*Math.PI)*(1-Sn))}he>=Ce.g&&Yt++,U>=.94&&vt++}pt=Math.min(pt,1.1),Io+=(pt-Io)*(1-Math.exp(-l*5)),pt=Io;{let Pn=h?2:6,Ce=1-Math.exp(-l*7),U=he>d0,Me=innerWidth,Ge=Oa<.5,Tn=Ge?1.5:.7;y1(),he<d0-.02&&yt.forEach(Qt=>{Qt.fin=!1}),Di.forEach(Qt=>{let me=yt[Qt];me.t>=.985?me.zeigen&&(me.zeigen=!1,me.sperre=It+2):me.t>0&&me.t<.9&&Ti<0&&me.flugMit&&!me.zeigen&&me.schild&&me.schild.id===me?(me.zeigen=!0,me.seit=It,me.dimm=1):me.zeigen&&me.t===0&&!(U&&me.fin?me.sx>0&&me.sx<Me&&me.sy>60&&me.sy<Ps-24&&me.vz>-.3:It-me.seit<Tn?M1(me):yd(me,!1))&&(me.zeigen=!1,me.fin=!1,me.sperre=It+1.2)}),he<Po-.02&&(Po=-9);let jt=-1,Hn=9;for(let Qt=0;Qt<Hi;Qt++){let me=yt[Qt],Se=me.g-me.reise;me.t===0&&Se>he&&Se<Hn&&(Hn=Se,jt=Qt)}let Ut=(Qt,me)=>w0(yt[me])-w0(yt[Qt])||yt[Qt].seit-yt[me].seit,si=Qt=>!Di.some(me=>yt[me].fin&&yt[me].finPlatz===Qt&&(yt[me].zeigen||yt[me].t>0&&yt[me].t<1));if(U){let Qt=Di.filter(me=>{let Se=yt[me];return Se.zeigen&&Se.t===0&&!Se.fin}).sort(Ut);for(let me=Qt.length-1;me>=0;me--){let Se=yt[Qt[me]],Te=0;for(;Te<Pn&&!(si(Te)&&bd(Te)>=he+.003);)Te++;let hn=Te<Pn?bd(Te):he+.003,Vn=Math.min(p0,T0-hn);if(Vn<.03){Se.zeigen=!1;continue}Se.g=hn+Vn,Se.reise=Vn,Se.fin=!0,Se.finPlatz=Te<Pn?Te:-1}}else if(jt>=0&&!yt[jt].zeigen&&Hn-he<.03&&Ti>0&&Hn-Po>.055){let Qt=Di.filter(Se=>yt[Se].t>0&&yt[Se].t<.985&&yt[Se].flugMit&&yt[Se].schild).map(Se=>yt[Se].schild.seite),me=Di.filter(Se=>{let Te=yt[Se];return Te.zeigen&&Te.t===0&&Te.lbl>.5&&It-Te.seit>.9&&(h?!Qt.length:Qt.indexOf(Te.schild.seite)<0)}).sort(Ut)[0];if(me!==void 0){let Se=yt[jt],Te=yt[me];[Se.g,Te.g]=[Te.g,Se.g],[Se.reise,Te.reise]=[Te.reise,Se.reise],Te.reise=.17,Te.g=Hn+.17,Po=Hn}}let Ri=Di.filter(Qt=>{let me=yt[Qt];return me.zeigen&&me.t===0||me.lbl>.02&&(!h||me.t===0)}).length,bi=Ge?ke<.95?.4:.22:.14,Sn=!U;if(U)for(let Qt=0;Qt<Pn;Qt++)si(Qt)&&bd(Qt)>=he+.03&&(Sn=!0);let ei=U&&!Sn&&Ri<2;if(ei&&(Sn=!0),Ri<Pn&&Sn&&ke>.2&&It-vd>bi){let Qt=Di.filter(me=>{let Se=yt[me];return!Se.zeigen&&Se.t===0&&Se.eb>.55&&!(Se.sperre>It)&&(U&&!ei||Se.g-Se.reise-he>(ei?.015:.035))&&(Ge?yd(Se,!0):S1(Se)&&(Se.dauer=b1(Se))>=(Ri<2?.5:.75))}).sort((me,Se)=>Ge?yt[Se].nah-yt[me].nah:yt[Se].dauer-yt[me].dauer||yt[Se].nah-yt[me].nah);for(let me=0;me<Qt.length&&Ri<Pn&&It-vd>bi;me++){let Se=yt[Qt[me]];if(w1(Se)&&x1(Se)&&(Se.zeigen=!0,Se.seit=It,Se.schieb=0,Se.dimm=1,Se.fin=ei,Se.finPlatz=-1,Se.vzMin=Ge?.1:-.02,Ri++,vd=It,Oa>.2&&It-A0>.28&&(A0=It,tn.ereignis("tipp",Qt[me])),!U)){let Te=null;for(let hn=0;hn<Hi;hn++){let Vn=yt[hn];!Vn.zeigen&&Vn.t===0&&(!Te||Vn.g-Vn.reise>Te.g-Te.reise)&&(Te=Vn)}Te&&Te.g-Te.reise>Se.g-Se.reise&&([Se.g,Te.g]=[Te.g,Se.g],[Se.reise,Te.reise]=[Te.reise,Se.reise])}}}yt.forEach(Qt=>{Qt.vorn=0}),Di.forEach(Qt=>{let me=yt[Qt];me.dimmZ=1,me.schiebZ=0});{let Qt=Di.filter(me=>yt[me].lbl>.03&&yt[me].schild&&yt[me].schild.da);Qt.forEach(me=>{let Se=yt[me],Te=Se.schild,hn=Te.breit*(Te.k||1)/2+14,Vn=11*(Te.k||1)+14;Math.abs(ds-Te.x)<hn&&Math.abs(Dr-Te.y)<Vn&&(Se.dimmZ=0,Se.t>0&&(Se.wegF=!0))});for(let me=0;me<Qt.length;me++)for(let Se=me+1;Se<Qt.length;Se++){let Te=yt[Qt[me]],hn=yt[Qt[Se]],Vn=Te.schild,Wi=hn.schild,rn=Vn.y-(Te.schieb||0),Et=Wi.y-(hn.schieb||0),Wt=Te.t>0&&It-(Te.tBew||-9)<.4,Le=hn.t>0&&It-(hn.tBew||-9)<.4,ze=Wt||Le;if(Math.abs(Vn.x-Wi.x)>(Vn.breit*(Vn.k||1)+Wi.breit*(Wi.k||1))/2+(ze?34:12)||Math.abs(rn-Et)>=(ze?62:44))continue;if(ze){(Wt&&Le?Te.t>hn.t?Te:hn:Wt?hn:Te).dimmZ=0;continue}let Pe=(44-Math.abs(rn-Et))/2,Ye=rn<=Et?Te:hn,mt=Ye===Te?hn:Te;if(Ye.schiebZ-=Pe,mt.schiebZ+=Pe,Math.abs(Vn.y-Wi.y)<(Ge?21:34)&&Math.abs(Vn.x-Wi.x)<(Vn.breit*(Vn.k||1)+Wi.breit*(Wi.k||1))/2+(Ge?-4:10)){let Qe=Te.seit>hn.seit?Te:hn;Qe.dimmZ=0,Ge||(Qe.dimm=Math.min(Qe.dimm===void 0?1:Qe.dimm,.5))}}Di.forEach(me=>{let Se=yt[me];Se.t>0&&Se.wegF?Se.dimmZ=0:Se.t===0&&(Se.wegF=!1)})}Bl=0,Di.forEach(Qt=>{let me=yt[Qt];me.dimm=(me.dimm===void 0?1:me.dimm)+(me.dimmZ-(me.dimm===void 0?1:me.dimm))*(1-Math.exp(-l*(me.dimmZ<me.dimm?15:9))),me.schieb=(me.schieb||0)+(me.schiebZ-(me.schieb||0))*(1-Math.exp(-l*5));let Se=me.zeigen?(me.t>0?1:me.fin?f(-.35,-.05,me.vz):f(me.vzMin===void 0?.1:me.vzMin,(me.vzMin===void 0?.1:me.vzMin)+.2,me.vz))*f(.3,.7,Ba):0;if(me.lbl+=(Se-me.lbl)*Ce,me.t>0){let Te=me.sx>-900?Math.hypot(me.sx-ds,me.sy-Dr):0;(me.d0===null||me.d0===void 0)&&(me.d0=Math.max(Te,40));let hn=Math.min(f(.08,.26,Te/me.d0),f(22,58,Te))*(1-f(.9,.975,me.t));hn*=1-f(.15,.5,Vi.copy(me.ort).distanceTo(Oe.position)-vi.distanceTo(Oe.position)),me.lbl=Math.min(me.lbl,hn),me.zug=1-hn}else me.d0=null,me.zug=0;me.vorn=me.lbl,me.zeigen&&me.t>0&&(me.mit=!0),me.mit&&me.t<.985&&(Bl=Math.max(Bl,f(.8,.985,me.t))),me.mit&&me.t>=.95?(me.mit=!1,Ti>0&&!me.wTon&&(me.wTon=!0,fd=It,tn.ereignis("wunsch",Qt))):me.t===0&&(me.mit=!1,me.wTon=!1)})}ks.attributes.position.needsUpdate=!0,ks.attributes.aA.needsUpdate=!0,ks.attributes.aG.needsUpdate=!0,ks.attributes.aS.needsUpdate=!0,Hf.striche.material.uniforms.uStrich.value=Jt,(et||zt.m.visible)&&["position","aTan","aA","aB"].forEach(Pn=>{zt.g.attributes[Pn].needsUpdate=!0}),zt.m.visible=et,vt>uu&&uu>=0&&Ti>0&&It-u0>.075&&(u0=It,tn.ereignis("idee",vt/Hi)),uu=vt}else uu=he<=-.02?0:Hi,Ba=0,h1=-1,Po=-9,Bl=0,Oa=0,_s.set(0,0,0),Io*=Math.exp(-l*1.6),x<_e&&(Io=0),pt=Io,Ua.m.visible&&(Ua.m.visible=!1,Ua.aa.fill(0),yt.forEach(Mm)),Di.forEach($t=>{let Jt=yt[$t];Jt.zeigen=!1,Jt.lbl=0,Jt.mit=!1,Jt.zug=0});Hf.punkte.visible=Hf.striche.visible=nt;{let $t=nt&&Ba>.5&&!h;$t!==x0&&(x0=$t,i.classList.toggle("lw-o-wolke",$t))}ka!==null&&ka<Z.ring[0]&&x>=Z.ring[0]&&x<Z.eng[0]&&Ti>0&&(pd=It,tn.ereignis("ring")),ka!==null&&ka<Z.eng[0]+.003&&x>=Z.eng[0]+.003&&Ti>0&&tn.ereignis("enger"),ka!==null&&ka<Z.zuend&&x>=Z.zuend&&Ti>0&&(mr=It,Fe.uWelle0.value.set(Ol.x,Ol.y,Ol.z,It),tn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),ka=x;let lt=It-mr,Rt=mr>0&&lt>=0&&lt<4,ht=Rt?(1-Math.exp(-lt*30))*Math.exp(-lt*3):0,ge=It-pd,Xt=pd>0&&ge>=0&&ge<3&&x<Z.zuend?(1-Math.exp(-ge*20))*Math.exp(-ge*2.4):0,ft=Fn.material.uniforms;Fn.visible=za>.002&&er<1&&x<Z.zuend+.004,Fn.visible&&(Fn.position.copy(vi),ft.uR.value=hu,ft.uB.value=(h?.019:.0165)*(1-.4*Gi)+.005,ft.uA.value=f(0,.22,za)*(.8+2*Gi*Gi+.55*Xt)*(1-er),ft.uEng.value=Gi,ft.uInnen.value=.1*za+1.25*Math.pow(Gi,1.5));let xn=mi.material.uniforms;if(mi.visible=Rt||Gi>.02&&er<1,mi.visible){let $t=Rt?Ol:vi,Jt=2*Math.max(.5,Vi.copy($t).sub(Oe.position).dot(js))*p/innerHeight;mi.position.copy($t),xn.uPx.value=h?620:900,mi.scale.setScalar(xn.uPx.value*Jt),xn.uA.value=Rt?lt:-1,xn.uEng.value=Gi*Gi*(1-er)}if(gi.visible=Rt&&lt<1,gi.visible){let $t=gi.material.uniforms;gi.position.copy(Ol),$t.uR.value=.1+(h?2.4:3.2)*(1-Math.exp(-lt*4.5)),$t.uB.value=.012+.03*lt,$t.uA.value=Math.exp(-lt*5.5)*.55*(1-Math.exp(-lt*40))}let En=qt.material.uniforms,ui=x>Z.zuend,jn=0,Mi=-1,Ie=0,Bt=0;if(a&&(md+=((ua===null?0:(w-ua)/Math.max(l,.004))-md)*(1-Math.exp(-l*9))),ci.forEach(function($t,Jt){let _n=Ke(Jt),zt=ui?y((w-(_n-at))/at,0,1):0;$t.z.set(zt*zt*(3-2*zt)*.55+zt*.45,f(_n+.05,_n+1.05,w),f(_n-at+.3,_n-.2,w)*(1-f(_n+.9,_n+2.7,w)),ui?f(_n-at,_n-at+.32,w):0);let Pn=a?_n-($t.vor||0):_n,Ce=ui?f(Pn,Pn+.32,w):0;if(jn+=Ce,a){if(w<Pn-.3||!ui)$t.tonDa=!1,$t.blitzZeit=-99,$t.tAn=-99;else if(!$t.tonDa)if(ua!==null&&ua<Pn&&Ti>0){let Hn=Math.min(md,(w-ua)/Math.max(l,.004)*1.5),Ut=w>=Pn?0:Hn>1e-4?(Pn-w)/Hn:9;if(Ut<.11){let si=tn.muendung?tn.muendung(Jt,Ut):null;(si!==null||Ut===0)&&($t.tonDa=!0,$t.blitzZeit=It+(si||0),$t.tAn=-99)}}else w>=Pn&&($t.tonDa=!0)}else ua!==null&&ua<_n&&w>=_n&&Ti>0&&ui?($t.blitzZeit=It,$t.tAn=-99,tn.ereignis("muendung",Jt)):w<_n-.05&&($t.blitzZeit=-99,$t.tAn=-99);let U=It-$t.blitzZeit,Me=$t.blitzZeit>0&&U>=0&&U<4,Ge=Me?Math.exp(-U*2.1)*(1-Math.exp(-U*16)):0,Tn=a&&$t.pT?-$t.pT.y:_n-wt,jt=Me?Tn+U*2.6:99;if($t.blitz=ui?.45*Math.exp(-Math.pow((w-Pn)/.38,2))+.9*Ge:0,Me&&jt>=w-.05&&$t.tAn<0&&($t.tAn=It),En.uKom.value[Jt].set(Tn,Ce,jt,Me?Math.exp(-U*.9)*(1-Math.exp(-U*25))*(1-f(w-.1,w+.3,jt))*1.1:0),$t.tAn>0){let Hn=It-$t.tAn;Hn<2.5&&(Bt=Math.max(Bt,(1-Math.exp(-Hn*14))*Math.exp(-Hn*2.4)))}$t.blitz>Ie&&(Ie=$t.blitz,Mi=Jt)}),ua=w,ss.visible=ui&&w>Ke(0)-at-.05&&w<Ke(be-1)+2.8,Sl.visible=Ie>.01,Sl.visible){let $t=ci[Mi],Jt=a&&$t.pT?$t.pT:$t.p[3],_n=Sl.material.uniforms,zt=2*Math.max(.5,Vi.copy(Jt).sub(Oe.position).dot(js))*p/innerHeight;_n.uStark.value=Math.min(.9,.75*Ie),_n.uUnruhe.value=.15,_n.uGlimm.value=0,_n.uSplit.value.set(9,0),_n.uBunt.value=0,_n.uWeich.value=1,Gf(Sl,Jt,1.4+1.4*Ie,(15+26*Ie)*(h?.7:1),zt)}let pn=2*Math.max(.5,Math.hypot(Oe.position.x,Oe.position.z))*p/innerHeight;qt.visible=x>=Z.zuend-.001&&w>ye+.005&&w<30,qt.visible&&(En.uKern.value=(h?1.3:1.55)*pn,En.uEnde.value=w,En.uAn.value=1,En.uZuend.value=Rt?Math.exp(-lt*5)*.6:0,En.uBreit.value=Math.min(1.8,((En.uKern.value*(1+be*En.uSchritt.value)*2.7+2*pn)*2+4*pn)*2.8*3.4));let Yn=fe/Hi,_i=f(ye,At,w),Kn=1-f(.5,.9,Yn),In=Math.abs(Ti);ud-=l,(ud<=0||In>.02&&h0<=.02&&It-cu>.7)&&Kn>0&&ae>.9&&(cu=It,cd=It*7.31%1,ud=3+It*3.7%1*1.4),h0=In;let yi=It-cu;G.uSplit.value.set(Kn>0?yi:9,cd);let fi=It-fd,kt=Math.max(Bl,fi>=0&&fi<3.5?Math.exp(-fi*2.3):0)*1.45;G.uGlimm.value=(Math.exp(-yi*5)*.55+Math.min(.6,In*7))*(.35+.65*Kn)+pt*.7+Fe.uPuls.value*.5+Ne*1.4+kt*1.05+Xt*.9+Gi*Gi*(1-er)*.8+ht*1.2+Bt*.9,G.uGlimm.value+=.7*f(.92,1,Yn)*(1-er),G.uUnruhe.value=(1-.62*Yn)*(1-.5*_i)+Gi*(1-er)*.5,G.uFlach.value=re,G.uStark.value=ae*(1-f(-.2,4,w)*.85);let ts=f(Z.zuend-.0015,Z.zuend+.0025,x),Is=1-.5*Math.pow(Gi,1.4),Ui=f(.92,1,Yn)*(1-ts),tr=(de<.05?ue:2.4+4.6*Yn+.6*_i+pt*.9)*(1+.9*Ne+.36*kt+.3*Xt+.25*Bt),Ai=(13+37*Yn+14*_i)*(1+pt*.12+1.5*Ne+.42*kt+.3*Xt+.18*Bt)*(h?.65:1)*Is*(1+.3*Ui),vr=(2.2+.22*jn)*(1+.35*Bt)*(h?.85:1),Ht=(13+1.6*jn)*(1+.45*Bt+.35*ht)*(h?.75:1);Gf(xo,vi,tr+(vr-tr)*ts,Ai+(Ht-Ai)*ts,W),xo.visible=G.uStark.value>.002,G.uWarm.value=f(0,.3,Yn)*(1-ts)*(1-.6*Gi),Fe.uFunkeL.value.set(vi.x,vi.y,vi.z,G.uStark.value*(.6+.9*Yn+.5*Xt+.5*Gi*(1-er)+1.6*ht+.6*Bt)),Fe.uRingL.value.set(vi.x,vi.y,vi.z,hu),Fe.uRingHell.value=Fn.visible?f(0,.5,za)*(.35+2*Gi)*(1-er):0,Fe.uStrahlL.value.set(ye,w,qt.visible?(.42+.085*jn)*(1+1.5*ht):0,En.uKern.value*(1+En.uSchritt.value*jn)*2.7+2*pn),R0=jn}Pt.forEach(function(l){let x=l.b/2+.04,w=l.h/2+.04,p=[],I=[];[[0,w,x,w,0,.25],[x,w,x,-w,.25,.7],[x,-w,0,-w,.7,1]].forEach(G=>{[1,-1].forEach(ae=>{p.push(G[0]*ae,G[1],0,G[2]*ae,G[3],0),I.push(G[4],G[5])})});let W=new ni;W.setAttribute("position",new li(p,3)),W.setAttribute("aL",new li(I,1));let q=new Zr(W,Tl.material.clone());q.renderOrder=16,q.frustumCulled=!1,l.gruppe.add(q),l.rahmen=q.material.uniforms});let C0=st.farben.map(function(l,x){let w=ou("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");w.fest=!0,w.platz=w.el.querySelector("i"),w.platzA=-1,w.sicht=0;let p={};return se(dn(x)).getRGB(p,Pi),w.el.style.setProperty("--lw-f","rgb("+[p.r,p.g,p.b].map(I=>Math.round((I*.42+.58)*255)).join(",")+")"),w.wo=function(){return w.sicht},w}),Lo=[],Sd=[],P0=new Float32Array(Be),wd=new Float32Array(Be),Ed=E(),mu=E(),xi=E(),Ur=E();for(let l=0;l<Be;l++)Lo.push(E()),Sd.push({x:0,y:0,w:0});let Gl=new ni,I0=new Float32Array(Be*6),Td=new Float32Array(Be*2);Gl.setAttribute("position",new sn(I0,3).setUsage($s)),Gl.setAttribute("aA",new sn(Td,1).setUsage($s));let gu=new Zr(Gl,new gn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},bt)));gu.frustumCulled=!1,gu.renderOrder=5,$e.add(gu);let Ad=-1,L0=0,vu=1.4,xu=null;function D0(){let l=Math.tan(So*Math.PI/360),x=Oe.aspect<.8;!xu&&na&&(xu=na.closest(".lw-text"));let w=xu?xu.offsetTop:0;return(w>20?1-2*Math.max(x?120:96,w-(x?26:58))/innerHeight:x?.7:.53)*6.2*l}function C1(l,x){let w=Math.tan(Oe.fov*Math.PI/360),[p,I,W]=Pt;if(x>4.7&&x<I.oben_s-3||x>I.unten_s+4.6&&x<W.oben_s-2.4){Oe.getWorldDirection(js),Ed.setFromMatrixColumn(Oe.matrixWorld,0),mu.setFromMatrixColumn(Oe.matrixWorld,1);let ue=0;for(let he=0;he<Be;he++){let ke=Sd[he];mo(he,x,La,Lo[he],Ur),ke.w=2*Math.max(.5,Vi.copy(Lo[he]).sub(Oe.position).dot(js))*w/innerHeight,Vi.copy(Lo[he]).project(Oe),ke.x=(Vi.x*.5+.5)*innerWidth,ke.y=(-Vi.y*.5+.5)*innerHeight,ue=Math.max(ue,ke.y),mo(he,x+.85,La,xi,Ur),xi.project(Oe),P0[he]=(xi.x*.5+.5)*innerWidth}let de=ue+(h?46:70);for(let he=0;he<Be;he++)wd[he]=y(P0[he],70,innerWidth-70);let Ne=1-f(Rn+2.6,Rn+4.2,x);for(let he=0;he<Be;he++){let ke=C0[he],nt=Sd[he],fe=He(he),pt=h?4.9+.5*he:5+.29*he,Yt,vt;if(h)Yt=f(fe-.83,fe-.63,x)*(he<Be-1?1-f(fe-.05,fe+.13,x):1-f(fe+.35,fe+.7,x)),vt=f(fe-.83,fe-.63,x);else{Yt=f(fe-.95,fe-.45,x)*Ne,vt=f(fe-.4,fe-.15,x)*(he<Be-1?1-f(fe+un-.65,fe+un-.42,x):1)*(1-f(Rn+1.6,Rn+2.6,x));let Rt=y(Math.round((x-cn)/un),0,Be-1),ht=f(cn-1.2,cn-.7,x)*(1-f(Rn+.4,Rn+1.2,x));he!==Rt&&(Yt*=1-.55*ht)}let et=he===p.leit?f(is+.05,is+1.05,x)*(1-f(p.oben_s-3.9,p.oben_s-2.7,x)):he===I.leit?f(p.unten_s+5.2,p.unten_s+6.2,x)*(1-f(I.oben_s-3.9,I.oben_s-2.7,x)):he===W.leit?f(I.unten_s+5.2,I.unten_s+6.2,x)*(1-f(W.oben_s-3.9,W.oben_s-2.7,x)):0;Yt=Math.max(Yt,et),vt=Math.max(vt,f(.5,1,et));{let Rt=et>.02?he===p.leit?p.leitText:he===I.leit?I.leitText:W.leitText:st.farben[he][1];ke.platz.textContent!==Rt&&(ke.el.classList.toggle("lw-leit",et>.02),ke.platz.textContent=Rt,ke.breit=Math.max(ke.el.offsetWidth,ke.platz.offsetWidth)+8||0)}ke.sicht=Yt,ke.ort.copy(Lo[he]).addScaledVector(Ed,(wd[he]-nt.x)*nt.w).addScaledVector(mu,(nt.y-de)*nt.w),Math.abs(vt-ke.platzA)>.004&&(ke.platzA=vt,ke.platz.style.opacity=vt.toFixed(3));let lt=(de-15-nt.y-10)/Math.max(1,de-nt.y);Vi.copy(Lo[he]).addScaledVector(mu,-10*nt.w),xi.copy(Vi).addScaledVector(Ed,(wd[he]-nt.x)*nt.w*lt).addScaledVector(mu,-(de-15-nt.y-10)*nt.w),I0.set([Vi.x,Vi.y,Vi.z,xi.x,xi.y,xi.z],he*6),Td[he*2]=Yt*.22,Td[he*2+1]=Yt*.8}Gl.attributes.position.needsUpdate=!0,Gl.attributes.aA.needsUpdate=!0}else for(let ue=0;ue<Be;ue++)C0[ue].sicht=0;gu.visible=!1;let G=y(Math.floor((x-cn)/un)+1,0,Be);G>Ad&&Ad>=0&&Ti>0&&It-L0>.09&&(L0=It,tn.ereignis("bahn",G-1)),Ad=G;let ae=f(Zt-1.5,Zt+1.2,x),re=Wc.material.uniforms;if(Wc.visible=ae>.001,Wc.visible){Oe.getWorldDirection(js);let ue=2*Math.max(.5,Vi.copy(wm).sub(Oe.position).dot(js))*w/innerHeight;vu+=(D0()-vu)*(1-Math.exp(-l*5)),re.uStark.value=ae,re.uGlimm.value=Fe.uPuls.value*.7,re.uUnruhe.value=.8-.1*Eo,re.uBunt.value=.6+.1*Eo,Gf(Wc,wm,3.2+Eo*1.5+Fe.uPuls.value*1.2,(24+Eo*13)*(h?.7:1),ue)}}window.addEventListener("resize",ld),ld(),ru();let Wl=r==="z"||r==="z1"||r==="z3"?1:r==="zz"||r==="z2"||r==="z4"||a?2:0,ql=null,_u=-1,Rd=Wl?(function(){let l=document.createElement("canvas"),x=l.getContext("2d");if(!x)return null;let w=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(w==="auto"?"":"z-index:"+w),t.insertAdjacentElement("afterend",l);let p=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],I=p.map(function(et){let lt=document.createElement("canvas"),Rt=96,ht=Rt/2,ge=lt.getContext("2d");lt.width=lt.height=Rt;let Xt=function(ft,xn,En,ui,jn){let Mi=ge.createRadialGradient(0,0,0,0,0,En);Mi.addColorStop(0,ui),Mi.addColorStop(.3,jn),Mi.addColorStop(1,"rgba(0,0,0,0)"),ge.save(),ge.translate(ht,ht),ge.scale(ft,xn),ge.fillStyle=Mi,ge.beginPath(),ge.arc(0,0,En,0,6.2832),ge.fill(),ge.restore()};return ge.globalCompositeOperation="lighter",Xt(1,1,ht*.5,"#ffffff",et),Xt(1,.085,ht,"#ffffff",et),Xt(.085,1,ht,"#ffffff",et),lt}),W=[],q=1,G=0,ae=0,re=!0,ue=0,de=Math.random(),Ne=0,he=0,ke=0,nt=function(){q=Math.min(h?1.25:1.5,window.devicePixelRatio||1),G=innerWidth,ae=innerHeight,l.width=Math.round(G*q),l.height=Math.round(ae*q),re=!0};nt(),window.addEventListener("resize",nt);let fe=(et,lt)=>et+(lt-et)*Math.random(),pt=(Wl===2?120:64)*(h?.6:1),Yt=Wl===2?1.3:1;function vt(et,lt){let Rt=et[2]-et[0],ht=et[3]-et[1],ge=lt%1*2*(Rt+ht);return ge<Rt?[ge-Rt/2,-ht/2]:ge<Rt+ht?[Rt/2,ge-Rt-ht/2]:ge<2*Rt+ht?[Rt/2-(ge-Rt-ht),ht/2]:[-Rt/2,ht/2-(ge-2*Rt-ht)]}return{stoss(et){let lt=et[2]-et[0],Rt=et[3]-et[1],ht=Math.hypot(lt,Rt)/2;he=(et[0]+et[2])/2,ke=(et[1]+et[3])/2;for(let ge=0;ge<pt;ge++){let Xt=Math.random()*6.2832,ft=fe(.42,1.12)*ht*(Math.random()<.2?1.2:1),xn=fe(1.7,2.6);W.push({x:Math.cos(Xt)*lt*.04,y:Math.sin(Xt)*Rt*.04,vx:Math.cos(Xt)*ft*xn,vy:Math.sin(Xt)*ft*xn*.8-fe(0,30),zug:xn,fall:fe(18,46)*Yt,r:fe(8,17)*(Math.random()<.14?1.6:1)*Yt*(h?.8:1),alt:-fe(0,.12),leben:fe(1.3,2.5),f:ge%p.length,ph:Math.random()*6.28,fl:fe(7,15),a:fe(.65,1)})}},bild(et,lt,Rt){if(lt&&(he=(lt[0]+lt[2])/2,ke=(lt[1]+lt[3])/2),lt&&Rt){if(ue-=et,ue<=0){ue=(Wl===2?.1:.2)*fe(.5,1.5);let ht;if(Math.random()<.45){let ge=Math.random()*6.2832,Xt=h?12.5:14.4,ft=Math.min(lt[2]-lt[0],Xt*22)/2+fe(6,22),xn=Xt*1.25+fe(6,16);ht=[Math.cos(ge)*ft,(lt[3]-lt[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-Xt*1.25+Math.sin(ge)*xn]}else ht=vt(lt,Math.random());W.push({x:ht[0],y:ht[1],vx:ht[0]*.012,vy:ht[1]*.012-4,zug:1,fall:0,r:fe(8,15)*Yt*(h?.8:1),alt:0,leben:fe(1,1.7),f:Math.floor(Math.random()*p.length),ph:Math.random()*6.28,fl:fe(5,9),a:fe(.6,.95)})}if(Wl===2&&(de=(de+et/4.4)%1,Ne-=et,Ne<=0)){Ne=.014;let ht=vt(lt,de);W.push({x:ht[0],y:ht[1],vx:0,vy:0,zug:1,fall:0,r:fe(9,15),alt:0,leben:fe(.4,.7),f:Math.random()<.5?7:Math.floor(de*7),ph:0,fl:0,a:.85})}}if(!W.length){re||(x.setTransform(1,0,0,1,0,0),x.clearRect(0,0,l.width,l.height),re=!0);return}re=!1,x.setTransform(q,0,0,q,0,0),x.clearRect(0,0,G,ae),x.globalCompositeOperation="lighter",W.length>320&&W.splice(0,W.length-320);for(let ht=W.length-1;ht>=0;ht--){let ge=W[ht];if(ge.alt+=et,ge.alt>=ge.leben){W.splice(ht,1);continue}if(ge.alt<0)continue;let Xt=Math.exp(-et*ge.zug);ge.vx*=Xt,ge.vy=ge.vy*Xt+ge.fall*et,ge.x+=ge.vx*et,ge.y+=ge.vy*et;let ft=ge.alt/ge.leben,xn=ge.a*Math.min(1,ge.alt*14)*(ft>.55?1-(ft-.55)/.45:1)*(ge.fl?.62+.38*Math.sin(ge.ph+ge.alt*ge.fl):1),En=ge.r*(1-.35*ft);xn<=.01||(x.globalAlpha=xn,x.drawImage(I[ge.f],he+ge.x-En,ke+ge.y-En,En*2,En*2))}x.globalAlpha=1}}})():null,Cd=new so,Xl=ve,Pd=!0,Id=!document.hidden,It=0,Zl=null,yu=-99,Ld=null,Mu=0,U0=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){Id=!document.hidden,Id&&(Cd.getDelta(),bu(1500),Lt.letzt=0,requestAnimationFrame(Nd))}),window.addEventListener("resize",function(){bu(1500)});let Dd=E(),gr=E(),Yl=E(),Ud=E(),ha=new Ii,P1=new Ii,I1=new Ii,L1=new Zs,Fd=E(),D1=new Ii;function U1(l,x){let w=1-f(-1.5,1.5,l),p=x&&Cn<Z.zuend?1-f(_e+.0015,Z.zuend-.005,Cn):0,I=x?1-p:1;vo.a.material.uniforms.uDa.value=I,vo.b.visible=p>.002,vo.b.material.uniforms.uDa.value=p,wl.a.visible=w*I>.001,wl.a.material.uniforms.uHell.value=w*I,wl.b.visible=w*p>.002,wl.b.material.uniforms.uHell.value=w*p,p>.002&&(Fd.set(0,-l,0),[vo.b,wl.b].forEach(function(W){W.quaternion.copy(Co),W.position.copy(Fd).applyQuaternion(Co).negate().add(Fd)})),Hs.quaternion.copy(x?Co:D1)}function Nd(){if(!Id)return;requestAnimationFrame(Nd);let l=Math.min(Cd.getDelta(),.05);if(Cs)return;It+=l;let x=Cn<0;x?Vs=ia:Vs+=(ia-Vs)*(1-Math.exp(-l*6.5)),Math.abs(ia-Vs)<2e-5&&(Vs=ia),Cn=z(Vs),tu=Gt(Vs);let w=Vs>qe,p=w&&tu<1?c1(tu):Cn,I=w?Kt:0,W=w?p+(qe-Dt):Cn;x&&(sd=W),Ti+=((W-sd)/Math.max(l,.001)-Ti)*(1-Math.exp(-l*8)),sd=W,Ym=Cn;let q=Jf(p)+I,G=Pl(p)+I;P(G,Pd?9:l),Mu+=((G-(Ld===null?G:Ld))/Math.max(l,.001)-Mu)*(1-Math.exp(-l*10)),Ld=G,Fe.uZug.value=y(Mu*.11,-1.3,1.3),Fe.uFront.value=G,Fe.uZeit.value=It,bo.uniforms.uZeit.value=It%10,Fe.uPuls.value*=Math.exp(-l*2.2),Fe.uFluss.value+=l*(.85+1.25*Math.max(0,Mu)),Fe.uNebel.value=1-f(-3,2,G),Hs.visible=Fe.uNebel.value>.001&&_.indexOf("nebel")<0,Ir+=(sa-Ir)*(1-Math.exp(-l*3.5)),aa+=(ra-aa)*(1-Math.exp(-l*3.5)),Na+=((oa?1:0)-Na)*(1-Math.exp(-l*5)),Fe.uMausAn.value=Na,oa&&Fe.uMaus.value.set(sa,-ra),la*=Math.exp(-l*1.4),Dl+=(la-Dl)*(1-Math.exp(-l*5));let ae=y(Ir+Dl,-1.4,1.4);n1(Vs,ae),t1(),Zl===null?G>=0&&i.classList.add("lw-gebrochen"):Zl<0&&G>=0?(yu=It,i.classList.add("lw-gebrochen"),Fe.uWelle0.value.set(ea.x,ea.y,ea.z,It),tn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):G<-.3&&Zl>=-.3&&i.classList.remove("lw-gebrochen"),Zl=G,U0!==null&&(yu=It-U0,Fe.uWelle0.value.set(ea.x,ea.y,ea.z,yu));let re=It-yu,ue=re<6?Math.exp(-re*1.7):0,de=re<2?Math.exp(-re*11):0,Ne=re<3?Math.exp(-re*2.4)*(1-Math.exp(-re*22)):0,he=f(-2,-1.3,G),ke=f(-1.5,-1,G)*(1-f(14,22,G)),nt=.44*(1-f(-1.6,-.9,G)),fe=Math.exp(-Math.pow((G+.86)/.1,2));Tl.material.uniforms.uZeichne.value=he,Tl.material.uniforms.uAn.value=1-f(12,20,G)*.9+fe*1.5,Tl.visible=he>0&&G<24,Fa.uniforms.uLicht.value=ke,Am.uniforms.uLicht.value=ke,Fa.uniforms.uBruch.value=ue,Fa.uniforms.uGlut.value=f(Jn-2.5,Jn+.1,G)*(1-f(10,20,G)*.7)+ue*1.2,Fa.uniforms.uFarbig.value=f(-.1,.3,G),El.visible=qf.visible=ke>.002,Al.material.uniforms.uInnen.value=y((G-Jn)/-Jn,0,1)*1.15,Al.visible=G>Jn&&G<26;let pt=f(-2,-1.3,G)*(1-f(.6,3.5,G)),Yt=ve+(Math.sin(It*.5)*.012+Ir*.13)*pt;Math.abs(Yt-Xl)>1e-5&&(Xl+=(Yt-Xl)*(1-Math.exp(-l*7)),Gv(Xl)),_o.rotation.z=Xl-ve+nt,_o.rotation.x=aa*.1*pt,_o.rotation.y=Math.sin(It*.3)*.03+Ir*.06*pt,Tr.material.uniforms.uBruch.value=ue,Tr.material.uniforms.uGrell.value=de,Tr.material.uniforms.uRest.value=f(-.05,.4,G)*(1-f(3,7,G)),Tr.visible=G>-.1&&G<8,hr.material.uniforms.uR.value=re*.16,hr.material.uniforms.uA.value=re<5?Math.exp(-re*1.1)*1.4:0,hr.visible=re<5,Fe.bandHell.value=1+ue*.9;let vt=-1,et=-1,lt=0,Rt=0;if(Pt.forEach((Ie,Bt)=>{let pn=y((G-Ie.oben_s)/(Ie.unten_s+.4-Ie.oben_s),0,1),Yn=f(Ie.s+1,Ie.s+2.6,q),_i=f(Ie.oben_s-2.2,Ie.oben_s-.3,G);Ie.auf=pn,Ie.fern=Yn,Ie.flaeche.uAuf.value=pn,Ie.schein.uAn.value=f(.1,1,pn),Ie.rahmen.uZeichne.value=_i,Ie.rahmen.uAn.value=1-.8*f(.05,.9,pn),Ie.gruppe.visible=_i>0&&q<Ie.s+9,pn>.985&&Yn<.03&&(vt=Bt),pn>.3&&Yn<.6&&(et=Bt),pn>.805&&!Ie.fertig?(Ie.fertig=!0,Zl!==null&&Ti>1e-5&&(Ie.moment=It,Fe.uWelle0.value.set(gt,-Ie.s,0,It),Fe.uWelle1.value.set(gt,-Ie.s,0,It),tn.ereignis("werk",Bt),_u=Bt)):pn<.5&&(Ie.fertig=!1);let Kn=It-Ie.moment,In=Kn<3?Math.exp(-Kn*3.2)*(1-Math.exp(-Kn*30)):0;Ie.flaeche.uBlitz.value=In,Ie.schein.uAn.value*=1+2.6*In,Ie.ring.visible=Kn<4.5,Ie.ring.visible&&(Ie.ring.material.uniforms.uR.value=Kn*.2+.12,Ie.ring.material.uniforms.uA.value=Math.exp(-Kn*1.2)*1.1),lt=Math.max(lt,In),Rt=Math.max(Rt,Kn<3?Math.exp(-Kn*2.6)*(1-Math.exp(-Kn*22)):0);let yi=vt===Bt?1:0;Ie.gruppe.rotation.y+=(Ir*.09*yi-Ie.gruppe.rotation.y)*(1-Math.exp(-l*4)),Ie.gruppe.rotation.x+=(aa*.06*yi-Ie.gruppe.rotation.x)*(1-Math.exp(-l*4))}),G>Mn[0]-9&&!ta.length&&(ta=Kf.map(Ie=>Rl(Ie,0))),vt===0&&ta.length){Kc+=l;let Ie=Pt[0].flaeche;Kc>4.2?(Ie.uBild.value=ta[Yc],Yc=(Yc+1)%ta.length,Ie.uBild2.value=ta[Yc],Ie.uMisch.value=0,Kc=0):Ie.uBild2.value!==Zc&&(Ie.uMisch.value=f(3,4.2,Kc))}if(G>Mn[1]-12&&Yv(),kn){let Ie=Pt[1].auf>.5&&Pt[1].fern<.6,Bt=Ar<0||Pt[1].fertig;if(Ie&&Bt&&kn.paused){Ar>=0&&kn.currentTime<Ar-.3&&(kn.currentTime=Ar);let Yn=kn.play();Yn&&Yn.catch&&Yn.catch(function(){})}else(!Ie||!Bt)&&!kn.paused&&kn.pause();Ar>=0&&!Pt[1].fertig&&kn.paused&&kn.readyState>=1&&!kn.seeking&&Math.abs(kn.currentTime-Ar)>.05&&(kn.currentTime=Ar);let pn=Pt[1].flaeche;pn.uMisch.value+=((fr&&Ie?1:0)-pn.uMisch.value)*(1-Math.exp(-l*3))}if(G>Mn[2]-12&&Kv(),rs){let Ie=Pt[2],Bt=Ie.fertig&&Ie.fern<.6;if(Bt&&rs.paused){let pn=rs.play();pn&&pn.catch&&pn.catch(function(){})}else!Bt&&!rs.paused&&(rs.pause(),Ie.fertig||(rs.currentTime=0));Ie.flaeche.uMisch.value+=((Cl&&Bt?1:0)-Ie.flaeche.uMisch.value)*(1-Math.exp(-l*3))}let ht=mr>0&&It-mr>=0&&It-mr<2?Math.exp(-(It-mr)*9)*.6:0;Qi.strength=.5+.22*f(.3,1,Cn)+de*.9+ue*.2+lt*.45+ht*.5,bo.uniforms.uSaum.value=7e-4*f(-.5,.5,G)+ue*.012+Math.min(.004,Math.abs(Ti)*.02)*f(-.6,.4,G);let ge=Bm(q),Xt=It-mr,ft=mr>0&&Xt>=0&&Xt<3?Math.exp(-Xt*2.6)*(1-Math.exp(-Xt*22)):0,xn=Im(q)+Ne*1.3+Rt*.55+ft*.45,En=Lm(q)+ae*.3*ge+Math.sin(It*.17)*.015*ge,ui=Dm(q)-aa*.5*ge+Math.sin(It*.23)*.03*ge;if(gr.set(Nm(q)+Math.sin(En)*xn,-q+ui,Math.cos(En)*xn),To.set(Fm(q)+ae*.42*ge,-q-Um(q)-f(Zt-6,Zt-1,q)*vu-aa*.2*ge,0),Ne>.001&&(gr.x+=Math.sin(re*41)*.05*Ne,gr.y+=Math.cos(re*53)*.05*Ne),ft>.001&&(gr.x+=Math.sin(Xt*37)*.025*ft,gr.y+=Math.cos(Xt*47)*.03*ft),h){let Ie=Pt[0],Bt=f(is-.2,is+1.3,G)*(1-f(Ie.oben_s-7,Ie.oben_s-3.2,G))*1.05;gr.x-=Bt,To.x-=Bt}{let Ie=f(.15,.85,we(Cn)),Bt=Cn>=_e,pn=Ie*Na*(1-f(Z.eng[0],Z.zuend-.002,Cn));ha.identity(),Ud.set(0,1,0),Ie>.001&&Cn<Z.zuend&&(Yl.set(0,-G,0),Bt||ha.slerp(P1.copy(Co).invert(),Ie),ha.multiply(I1.setFromEuler(L1.set(aa*.05*pn,Ir*.07*pn,0))),gr.sub(Yl).applyQuaternion(ha).add(Yl),To.sub(Yl).applyQuaternion(ha).add(Yl),Ud.applyQuaternion(ha)),U1(G,Bt)}Oe.position.copy(gr),Oe.up.copy(Ud),Oe.lookAt(To),Hs.position.copy(gr),Fe.uFokus.value=gr.distanceTo(To);let jn=f(Z.zuend-.004,Z.zuend+.004,Cn)*(1-f(Ze-.01,Ze+.02,Cn));Oe.rotateZ(y(Ti*1.4,-.07,.07)*(1-.7*f(1,6,q))*(1-jn)-ae*.055*ge*(1-.6*jn));let Mi=So+y(Math.abs(Ti)*70,0,7)+Ne*6+Rt*3.5+ft*2.5;Math.abs(Oe.fov-Mi)>.01&&(Oe.fov+=(Mi-Oe.fov)*(1-Math.exp(-l*6)),Oe.updateProjectionMatrix()),Oe.updateMatrixWorld(),R1(l,Cn,G),C1(l,G);for(let Ie=0;Ie<Ao.length;Ie++){let Bt=Ao[Ie];Bt.wo&&Bt.zeige(Bt.wo())}if(ql=null,td.forEach((Ie,Bt)=>{let pn=Pt[Bt],Yn=et===Bt;if(Yn){pn.gruppe.updateMatrixWorld();let _i=1e9,Kn=1e9,In=-1e9,yi=-1e9;for(let fi=0;fi<4;fi++){Dd.set((fi%2?.5:-.5)*pn.b,(fi<2?.5:-.5)*pn.h,0).applyMatrix4(pn.gruppe.matrixWorld).project(Oe);let kt=(Dd.x*.5+.5)*innerWidth,ts=(-Dd.y*.5+.5)*innerHeight;_i=Math.min(_i,kt),Kn=Math.min(Kn,ts),In=Math.max(In,kt),yi=Math.max(yi,ts)}Ie.style.left=_i+"px",Ie.style.top=Kn+"px",Ie.style.width=In-_i+"px",Ie.style.height=yi-Kn+"px",ql=[_i,Kn,In,yi]}Ie.hidden===Yn&&(Ie.hidden=!Yn,!Yn&&Lr&&Lr.classList.remove("lw-tauchen"))}),Rd&&(_u>=0&&(ql&&et===_u&&Rd.stoss(ql),_u=-1),Rd.bild(l,ql,et>=0&&Pt[et].fertig&&!Cs)),Ll){let Ie=performance.now(),Bt=Ie-Xm,pn=!jf&&Cn<.02,Yn=Ie<ed&&Bt>250,_i=Ba>.5&&Cn<_e,Kn=(pn||Yn||Bt>(_i?900:1800)&&Cn<$c-.04)&&!Cs&&Cn<$c-.005;if(Ll.classList.toggle("lw-an",Kn),Ll.classList.toggle("lw-gross",pn||Yn||_i&&Bt>2600),Qf){let In=pn?"Nach unten scrollen":et>=0?h?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Qf.textContent!==In&&(Qf.textContent=In)}}Cn<$c-.01&&(pr*=Math.exp(-l*.8)),tn.stille(pr),tn.takt(l,p,Ti,G>=0,f(.86,$c+.02,Cn)),El.visible&&(Cm.forEach(Ie=>{Ie.userData.s=Ie.visible,Ie.visible=!1}),Y.setRenderTarget(Wf),Y.clear(),Y.render($e,Oe),Y.setRenderTarget(null),Cm.forEach(Ie=>{Ie.visible=Ie.userData.s})),_.indexOf("komp")>=0&&!v?Y.render($e,Oe):Rr.render(l),Pd&&(Pd=!1,i.classList.add("lw-bereit"),v?(Lt.ruhBis=performance.now()+900,Lt.einmessBis=performance.now()+13e3,Lt.t=0,Lt.n=0):bu(h?5e3:3500),setTimeout(function(){ta.length||(ta=Kf.map((Bt,pn)=>Rl(Bt,pn*450)))},3200)),F1()}let Lt={einmessBis:0,stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function bu(l){Lt.ruhBis=Math.max(Lt.ruhBis,performance.now()+l),Lt.t=0,Lt.n=0}function Bd(l){let x=Lt.stufe,w=Xe[x],p=Xe[l],I=performance.now();if(l>x&&I-Lt.hochZeit<2e4&&(Lt.gesperrt[x]=!0),l<x&&(Lt.hochZeit=I),Lt.stufe=l,Lt.gut=0,Lt.schlecht=0,Lt.wechsel++,i.setAttribute("data-lw-stufe",l),Fe.uMenge.value=p.menge,p.pr!==w.pr||p.schein!==w.schein){ut=p.schein,Y.setPixelRatio(p.pr);let W=Cn;ld(),Cn=W,Ym=W}v&&I<Lt.einmessBis?(Lt.ruhBis=I+450,Lt.t=0,Lt.n=0):bu(1500)}let F0=n.has("mess")?(function(){let l=document.createElement("div");return l.style.cssText="position:fixed;left:6px;bottom:6px;z-index:2147483647;font:600 11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#b6ffb0;background:rgba(0,0,0,.66);padding:4px 7px;border-radius:5px;pointer-events:none;white-space:pre",document.body.appendChild(l),l})():null,es={t:0,n:0,mx:0,tief:999,hg:0};function F1(){let l=performance.now(),x=Lt.letzt?(l-Lt.letzt)/1e3:0;if(Lt.letzt=l,F0&&x&&(es.t+=x,es.n++,x>es.mx&&(es.mx=x),x>.1&&es.hg++,es.t>=.5)){let I=es.n/es.t,W=Xe[Lt.stufe];l>Lt.ruhBis+2e3&&I<es.tief&&(es.tief=I),F0.textContent=Math.round(I)+" Bilder/s \xB7 l\xE4ngstes "+Math.round(es.mx*1e3)+` ms
Stufe `+(Lt.stufe+1)+"/"+Xe.length+" \xB7 Dichte "+W.pr+" von "+Math.round(pe*100)/100+(v?" \xB7 schlank":" \xB7 alt")+`
tiefster Wert `+(es.tief<999?Math.round(es.tief):"\u2013")+" \xB7 H\xE4nger "+es.hg+" \xB7 Ton "+(tn.rate?tn.rate():"\u2013")+`
`+d.replace(/^ANGLE \(|\)$/g,"").slice(0,44),es.t=0,es.n=0,es.mx=0}if(!x||l<Lt.ruhBis){Lt.t=0,Lt.n=0;return}if(x>.2){Lt.t=0,Lt.n=0;return}Lt.t+=x,Lt.n++;let w=v&&l<Lt.einmessBis;if(Lt.t<(v?w?.6:1:2))return;let p=Lt.n/Lt.t;Lt.bps=p,Lt.t=0,Lt.n=0,Lt.pruef&&(p<Lt.pruef*1.1&&!(w&&p<26)&&(Lt.fest=!0),Lt.pruef=0),p<(w?48:h?42:30)?(Lt.gut=0,++Lt.schlecht>=(w?1:h?2:3)&&Lt.stufe<Xe.length-1&&!Lt.fest&&(Bd(Lt.stufe+1),Lt.pruef=p)):p>50?(Lt.schlecht=0,++Lt.gut>=(h?8:5)&&Lt.stufe>0&&!Lt.gesperrt[Lt.stufe-1]&&(Lt.fest=!1,Bd(Lt.stufe-1))):(Lt.schlecht=0,Lt.gut=0)}n.has("p")&&(Js=y(parseFloat(n.get("p"))||0,0,bn),ia=Js,nu=z(Js));let Od=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),N1={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Od&&Js===null){let l=ji.find(x=>x.ort===Od[1])||ji.find(x=>x.ort===N1[Od[1]]);l&&l.von>0&&(Qc((l.von+l.bis)/2,!0),ru(),jf=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Cn,pp:Vs,t3:tu,ppMax:bn,pS:qe,w3:Ft,ort:zm(Math.max(0,Vs)),tau:Jf(Math.max(0,Cn)),front:Fe.uFront.value,leicht:h,abstand:$f,ton:tn.zustand(),pegel:tn.pegel(),voraus:tn.voraus?tn.voraus():null,tonAn:tn.laeuft(),leiser:tn.leiser(),neigung:Ir+Dl,sEin:Jn,funke:[vi.x,vi.y,vi.z],punktOk:f1,film:kn?+kn.currentTime.toFixed(2):null,filmLaeuft:kn?!kn.paused:null,s2:tn.s2?tn.s2():null,zuTon:ci.map(l=>[+(l.vor||0).toFixed(3),l.tonDa?1:0,+l.blitzZeit.toFixed(2)]),zeit:+It.toFixed(3)}},wolke:function(){return yt.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Di.map(l=>[+yt[l].vz.toFixed(2),+(yt[l].g-yt[l].reise).toFixed(3),+yt[l].t.toFixed(2),Math.round(yt[l].sx),Math.round(yt[l].sy),yt[l].zeigen?1:0,+yt[l].lbl.toFixed(2),+(yt[l].nah||0).toFixed(2),(yt[l].spruch||"").replace(/<[^>]+>/g,""),+(yt[l].bew||0).toFixed(2),yt[l].schweif])},wolkeStand:function(){return{g:(Pl(Math.max(0,Cn))-A)/(le-A),geburt:we(Math.max(0,Cn)),wunschLetzt:Po,wunschAb:fd,zeit:It,roh:e0(Math.max(0,Cn)),dehnF:Gs.f}},roh:function(l){return e0(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Oa.toFixed(2)};return Di.forEach(x=>{let w=yt[x];if(w.zeigen){l.zeigen++;return}if(w.t>0){l.fliegt++;return}if(w.sperre>It){l.sperre++;return}if(!(w.g-w.reise-dd>.035)){l.baldLos++;return}if(!yd(w,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return Di.forEach(x=>{let w=yt[x],p=w.schild;if(!p||!p.da)return;let I=+p.el.style.opacity;if(!(I>.05))return;let W=p.el.getBoundingClientRect();l.push({text:(w.spruch||"").replace(/<[^>]+>/g,""),a:+I.toFixed(2),x0:Math.round(W.left),y0:Math.round(W.top),x1:Math.round(W.right),y1:Math.round(W.bottom),t:+w.t.toFixed(2),vz:+w.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(Ps),funke:[Math.round(ds),Math.round(Dr)],tempo:+Oa.toFixed(3),g:+dd.toFixed(3),winkel:+a0.toFixed(3),punkte:yt.filter(x=>x.sx>-900).length}},zuendung:function(){return{ringDa:+za.toFixed(3),kEng:+Gi.toFixed(3),koll:+er.toFixed(3),rRing:+hu.toFixed(3),ring:Fn.visible,front:+Fe.uFront.value.toFixed(3),sZuend:ye,zuendZeit:mr,strahl:qt.visible,eingemuendet:+R0.toFixed(2),funke:[xo.visible,+xo.material.uniforms.uStark.value.toFixed(3),+xo.scale.x.toFixed(4)],zufluesse:ci.map(l=>[+Ke(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:qt.material.uniforms.uKom.value.map(l=>l.toArray().map(x=>+x.toFixed(2))),hand:Cn>=_e,umweltGedreht:vo.b.visible?+vo.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=Xe[Lt.stufe];return{stufe:Lt.stufe,von:Xe.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(Lt.bps),wechsel:Lt.wechsel,gesperrt:Object.keys(Lt.gesperrt).join(",")}},stufe:function(l){return Bd(y(l|0,0,Xe.length-1)),Xe[Lt.stufe]},szene:$e,oeffne:Zm,zu:eu,klang:tn,schild:ou,schilder:Ao,kamera:Oe,zeiger:function(l,x){sa=l,ra=x,oa=!0,id=!0,Km+=.05},setze:function(l,x){if(l===null){Js=null,ru();return}Js=y(+l||0,0,bn),ia=Js,nu=z(Js),x&&(Vs=Js,Cn=-1)},ppVon:tt,roh:function(l){return od(l)}},(function(){let x=[],w=[],p=null;try{$e.traverse(function(I){I.visible||(x.push(I),I.visible=!0),I.frustumCulled&&(w.push(I),I.frustumCulled=!1)}),p=new Si(32,32,{type:Ji}),Y.setRenderTarget(p),Y.render($e,Oe)}catch(I){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",I)}finally{try{Y.setRenderTarget(null),p&&p.dispose()}catch{}x.forEach(function(I){I.visible=!1}),w.forEach(function(I){I.frustumCulled=!0})}})(),requestAnimationFrame(Nd)})();
