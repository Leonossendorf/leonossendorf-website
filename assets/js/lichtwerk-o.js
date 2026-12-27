/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var wg=0,Fp=1,Eg=2;var Np=1,Tg=2,br=3,lr=0,Bi=1,Oi=2,cr=0,Ka=1,Kr=2,Bp=3,Op=4,Ih=5,Sa=100,Ag=101,Rg=102,Cg=103,Pg=104,Ig=200,Lh=201,Lg=202,Dg=203,eh=204,$o=205,Ug=206,Fg=207,Ng=208,Bg=209,Og=210,zg=211,kg=212,Hg=213,Vg=214,Dh=0,Uh=1,Fh=2,$a=3,Nh=4,Bh=5,Oh=6,zh=7,zp=0,Gg=1,Wg=2,ur=0,kh=1,Hh=2,Vh=3,Gh=4,qg=5,Wh=6,ll=7;var kp=300,ro=301,ao=302,qh=303,Xh=304,Cc=306,th=1e3,ba=1001,nh=1002,us=1003,Xg=1004;var Pc=1005;var Ki=1006,Zh=1007;var Ca=1008;var Sr=1009,Hp=1010,Vp=1011,cl=1012,Yh=1013,Pa=1014,Js=1015,Ji=1016,Kh=1017,$h=1018,oo=1020,Gp=35902,Wp=1021,qp=1022,Cs=1023,Xp=1024,Zp=1025,Ya=1026,Ja=1027,Yp=1028,Jh=1029,Kp=1030,Qh=1031;var jh=1033,Ic=33776,Lc=33777,Dc=33778,Uc=33779,ef=35840,tf=35841,nf=35842,sf=35843,rf=36196,af=37492,of=37496,lf=37808,cf=37809,uf=37810,hf=37811,ff=37812,df=37813,pf=37814,mf=37815,gf=37816,vf=37817,xf=37818,_f=37819,yf=37820,Mf=37821,Fc=36492,bf=36494,Sf=36495,$p=36283,wf=36284,Ef=36285,Tf=36286;var sc=2300,ih=2301,ju=2302,Sp=2400,wp=2401,Ep=2402;var Zg=3200,Yg=3201;var Kg=0,$g=1,$r="",Pi="srgb",Qa="srgb-linear",rc="linear",Yn="srgb";var Za=7680;var Tp=519,Jg=512,Qg=513,jg=514,Jp=515,ev=516,tv=517,nv=518,iv=519,Ap=35044,Qs=35048;var Qp="300 es",yr=2e3,ac=2001,Xr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},os=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jd=Math.PI/180,sh=180/Math.PI;function ul(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(os[i&255]+os[i>>8&255]+os[i>>16&255]+os[i>>24&255]+"-"+os[e&255]+os[e>>8&255]+"-"+os[e>>16&15|64]+os[e>>24&255]+"-"+os[t&63|128]+os[t>>8&255]+"-"+os[t>>16&255]+os[t>>24&255]+os[n&255]+os[n>>8&255]+os[n>>16&255]+os[n>>24&255]).toLowerCase()}function Nn(i,e,t){return Math.max(e,Math.min(t,i))}function wx(i,e){return(i%e+e)%e}function Qd(i,e,t){return(1-t)*i+t*e}function $l(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ts(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Nn(this.x,e.x,t.x),this.y=Nn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Nn(this.x,e,t),this.y=Nn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class i{constructor(e,t,n,s,r,a,o,c,d){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,d)}set(e,t,n,s,r,a,o,c,d){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],d=n[1],u=n[4],v=n[7],_=n[2],M=n[5],E=n[8],P=s[0],y=s[3],f=s[6],V=s[1],O=s[4],D=s[7],oe=s[2],$=s[5],ee=s[8];return r[0]=a*P+o*V+c*oe,r[3]=a*y+o*O+c*$,r[6]=a*f+o*D+c*ee,r[1]=d*P+u*V+v*oe,r[4]=d*y+u*O+v*$,r[7]=d*f+u*D+v*ee,r[2]=_*P+M*V+E*oe,r[5]=_*y+M*O+E*$,r[8]=_*f+M*D+E*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8];return t*a*u-t*o*d-n*r*u+n*o*c+s*r*d-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8],v=u*a-o*d,_=o*c-u*r,M=d*r-a*c,E=t*v+n*_+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/E;return e[0]=v*P,e[1]=(s*d-u*n)*P,e[2]=(o*n-s*a)*P,e[3]=_*P,e[4]=(u*t-s*c)*P,e[5]=(s*r-o*t)*P,e[6]=M*P,e[7]=(n*c-d*t)*P,e[8]=(a*t-n*r)*P,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),d=Math.sin(r);return this.set(n*c,n*d,-n*(c*a+d*o)+a+e,-s*d,s*c,-s*(-d*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(jd.makeScale(e,t)),this}rotate(e){return this.premultiply(jd.makeRotation(-e)),this}translate(e,t){return this.premultiply(jd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jd=new Mn;function jp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sv(){let i=Jo("canvas");return i.style.display="block",i}var Y0={};function lo(i){i in Y0||(Y0[i]=!0,console.warn(i))}function rv(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function av(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ov(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var K0=new Mn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$0=new Mn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ex(){let i={enabled:!0,workingColorSpace:Qa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yn&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yn&&(s.r=Yo(s.r),s.g=Yo(s.g),s.b=Yo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$r?rc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qa]:{primaries:e,whitePoint:n,transfer:rc,toXYZ:K0,fromXYZ:$0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pi},outputColorSpaceConfig:{drawingBufferColorSpace:Pi}},[Pi]:{primaries:e,whitePoint:n,transfer:Yn,toXYZ:K0,fromXYZ:$0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pi}}}),i}var zn=Ex();function qr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fo,rh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fo===void 0&&(Fo=Jo("canvas")),Fo.width=e.width,Fo.height=e.height;let n=Fo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qr(t[n]/255)*255):t[n]=qr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tx=0,oc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=ul(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ep(s[a].image)):r.push(ep(s[a]))}else r=ep(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ep(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ax=0,$i=class i extends Xr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ba,s=ba,r=Ki,a=Ca,o=Cs,c=Sr,d=i.DEFAULT_ANISOTROPY,u=$r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=ul(),this.name="",this.source=new oc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case th:e.x=e.x-Math.floor(e.x);break;case ba:e.x=e.x<0?0:1;break;case nh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case th:e.y=e.y-Math.floor(e.y);break;case ba:e.y=e.y<0?0:1;break;case nh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$i.DEFAULT_IMAGE=null;$i.DEFAULT_MAPPING=kp;$i.DEFAULT_ANISOTROPY=1;var Jn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,d=c[0],u=c[4],v=c[8],_=c[1],M=c[5],E=c[9],P=c[2],y=c[6],f=c[10];if(Math.abs(u-_)<.01&&Math.abs(v-P)<.01&&Math.abs(E-y)<.01){if(Math.abs(u+_)<.1&&Math.abs(v+P)<.1&&Math.abs(E+y)<.1&&Math.abs(d+M+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let O=(d+1)/2,D=(M+1)/2,oe=(f+1)/2,$=(u+_)/4,ee=(v+P)/4,he=(E+y)/4;return O>D&&O>oe?O<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(O),s=$/n,r=ee/n):D>oe?D<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(D),n=$/s,r=he/s):oe<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(oe),n=ee/r,s=he/r),this.set(n,s,r,t),this}let V=Math.sqrt((y-E)*(y-E)+(v-P)*(v-P)+(_-u)*(_-u));return Math.abs(V)<.001&&(V=1),this.x=(y-E)/V,this.y=(v-P)/V,this.z=(_-u)/V,this.w=Math.acos((d+M+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Nn(this.x,e.x,t.x),this.y=Nn(this.y,e.y,t.y),this.z=Nn(this.z,e.z,t.z),this.w=Nn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Nn(this.x,e,t),this.y=Nn(this.y,e,t),this.z=Nn(this.z,e,t),this.w=Nn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ah=class extends Xr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Jn(0,0,e,t),this.scissorTest=!1,this.viewport=new Jn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $i(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new oc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends ah{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lc=class extends $i{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=us,this.minFilter=us,this.wrapR=ba,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oh=class extends $i{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=us,this.minFilter=us,this.wrapR=ba,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],d=n[s+1],u=n[s+2],v=n[s+3],_=r[a+0],M=r[a+1],E=r[a+2],P=r[a+3];if(o===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=v;return}if(o===1){e[t+0]=_,e[t+1]=M,e[t+2]=E,e[t+3]=P;return}if(v!==P||c!==_||d!==M||u!==E){let y=1-o,f=c*_+d*M+u*E+v*P,V=f>=0?1:-1,O=1-f*f;if(O>Number.EPSILON){let oe=Math.sqrt(O),$=Math.atan2(oe,f*V);y=Math.sin(y*$)/oe,o=Math.sin(o*$)/oe}let D=o*V;if(c=c*y+_*D,d=d*y+M*D,u=u*y+E*D,v=v*y+P*D,y===1-o){let oe=1/Math.sqrt(c*c+d*d+u*u+v*v);c*=oe,d*=oe,u*=oe,v*=oe}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],d=n[s+2],u=n[s+3],v=r[a],_=r[a+1],M=r[a+2],E=r[a+3];return e[t]=o*E+u*v+c*M-d*_,e[t+1]=c*E+u*_+d*v-o*M,e[t+2]=d*E+u*M+o*_-c*v,e[t+3]=u*E-o*v-c*_-d*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,d=o(n/2),u=o(s/2),v=o(r/2),_=c(n/2),M=c(s/2),E=c(r/2);switch(a){case"XYZ":this._x=_*u*v+d*M*E,this._y=d*M*v-_*u*E,this._z=d*u*E+_*M*v,this._w=d*u*v-_*M*E;break;case"YXZ":this._x=_*u*v+d*M*E,this._y=d*M*v-_*u*E,this._z=d*u*E-_*M*v,this._w=d*u*v+_*M*E;break;case"ZXY":this._x=_*u*v-d*M*E,this._y=d*M*v+_*u*E,this._z=d*u*E+_*M*v,this._w=d*u*v-_*M*E;break;case"ZYX":this._x=_*u*v-d*M*E,this._y=d*M*v+_*u*E,this._z=d*u*E-_*M*v,this._w=d*u*v+_*M*E;break;case"YZX":this._x=_*u*v+d*M*E,this._y=d*M*v+_*u*E,this._z=d*u*E-_*M*v,this._w=d*u*v-_*M*E;break;case"XZY":this._x=_*u*v-d*M*E,this._y=d*M*v-_*u*E,this._z=d*u*E+_*M*v,this._w=d*u*v+_*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],d=t[2],u=t[6],v=t[10],_=n+o+v;if(_>0){let M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(u-c)*M,this._y=(r-d)*M,this._z=(a-s)*M}else if(n>o&&n>v){let M=2*Math.sqrt(1+n-o-v);this._w=(u-c)/M,this._x=.25*M,this._y=(s+a)/M,this._z=(r+d)/M}else if(o>v){let M=2*Math.sqrt(1+o-n-v);this._w=(r-d)/M,this._x=(s+a)/M,this._y=.25*M,this._z=(c+u)/M}else{let M=2*Math.sqrt(1+v-n-o);this._w=(a-s)/M,this._x=(r+d)/M,this._y=(c+u)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,d=t._z,u=t._w;return this._x=n*u+a*o+s*d-r*c,this._y=s*u+a*c+r*o-n*d,this._z=r*u+a*d+n*c-s*o,this._w=a*u-n*o-s*c-r*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let M=1-t;return this._w=M*a+t*this._w,this._x=M*n+t*this._x,this._y=M*s+t*this._y,this._z=M*r+t*this._z,this.normalize(),this}let d=Math.sqrt(c),u=Math.atan2(d,o),v=Math.sin((1-t)*u)/d,_=Math.sin(t*u)/d;return this._w=a*v+this._w*_,this._x=n*v+this._x*_,this._y=s*v+this._y*_,this._z=r*v+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},se=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(J0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(J0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,d=2*(a*s-o*n),u=2*(o*t-r*s),v=2*(r*n-a*t);return this.x=t+c*d+a*v-o*u,this.y=n+c*u+o*d-r*v,this.z=s+c*v+r*u-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Nn(this.x,e.x,t.x),this.y=Nn(this.y,e.y,t.y),this.z=Nn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Nn(this.x,e,t),this.y=Nn(this.y,e,t),this.z=Nn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tp.copy(this).projectOnVector(e),this.sub(tp)}reflect(e){return this.sub(tp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tp=new se,J0=new Ii,wa=class{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rr):rr.fromBufferAttribute(r,a),rr.applyMatrix4(e.matrixWorld),this.expandByPoint(rr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ru.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ru.copy(n.boundingBox)),Ru.applyMatrix4(e.matrixWorld),this.union(Ru)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rr),rr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jl),Cu.subVectors(this.max,Jl),No.subVectors(e.a,Jl),Bo.subVectors(e.b,Jl),Oo.subVectors(e.c,Jl),ma.subVectors(Bo,No),ga.subVectors(Oo,Bo),Ga.subVectors(No,Oo);let t=[0,-ma.z,ma.y,0,-ga.z,ga.y,0,-Ga.z,Ga.y,ma.z,0,-ma.x,ga.z,0,-ga.x,Ga.z,0,-Ga.x,-ma.y,ma.x,0,-ga.y,ga.x,0,-Ga.y,Ga.x,0];return!np(t,No,Bo,Oo,Cu)||(t=[1,0,0,0,1,0,0,0,1],!np(t,No,Bo,Oo,Cu))?!1:(Pu.crossVectors(ma,ga),t=[Pu.x,Pu.y,Pu.z],np(t,No,Bo,Oo,Cu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kr=[new se,new se,new se,new se,new se,new se,new se,new se],rr=new se,Ru=new wa,No=new se,Bo=new se,Oo=new se,ma=new se,ga=new se,Ga=new se,Jl=new se,Cu=new se,Pu=new se,Wa=new se;function np(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wa.fromArray(i,r);let o=s.x*Math.abs(Wa.x)+s.y*Math.abs(Wa.y)+s.z*Math.abs(Wa.z),c=e.dot(Wa),d=t.dot(Wa),u=n.dot(Wa);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>o)return!1}return!0}var Rx=new wa,Ql=new se,ip=new se,Ea=class{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ql.subVectors(e,this.center);let t=Ql.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ql,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ip.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ql.copy(e.center).add(ip)),this.expandByPoint(Ql.copy(e.center).sub(ip))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hr=new se,sp=new se,Iu=new se,va=new se,rp=new se,Lu=new se,ap=new se,ja=class{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,t),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sp.copy(e).add(t).multiplyScalar(.5),Iu.copy(t).sub(e).normalize(),va.copy(this.origin).sub(sp);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Iu),o=va.dot(this.direction),c=-va.dot(Iu),d=va.lengthSq(),u=Math.abs(1-a*a),v,_,M,E;if(u>0)if(v=a*c-o,_=a*o-c,E=r*u,v>=0)if(_>=-E)if(_<=E){let P=1/u;v*=P,_*=P,M=v*(v+a*_+2*o)+_*(a*v+_+2*c)+d}else _=r,v=Math.max(0,-(a*_+o)),M=-v*v+_*(_+2*c)+d;else _=-r,v=Math.max(0,-(a*_+o)),M=-v*v+_*(_+2*c)+d;else _<=-E?(v=Math.max(0,-(-a*r+o)),_=v>0?-r:Math.min(Math.max(-r,-c),r),M=-v*v+_*(_+2*c)+d):_<=E?(v=0,_=Math.min(Math.max(-r,-c),r),M=_*(_+2*c)+d):(v=Math.max(0,-(a*r+o)),_=v>0?r:Math.min(Math.max(-r,-c),r),M=-v*v+_*(_+2*c)+d);else _=a>0?-r:r,v=Math.max(0,-(a*_+o)),M=-v*v+_*(_+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(sp).addScaledVector(Iu,_),M}intersectSphere(e,t){Hr.subVectors(e.center,this.origin);let n=Hr.dot(this.direction),s=Hr.dot(Hr)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,d=1/this.direction.x,u=1/this.direction.y,v=1/this.direction.z,_=this.origin;return d>=0?(n=(e.min.x-_.x)*d,s=(e.max.x-_.x)*d):(n=(e.max.x-_.x)*d,s=(e.min.x-_.x)*d),u>=0?(r=(e.min.y-_.y)*u,a=(e.max.y-_.y)*u):(r=(e.max.y-_.y)*u,a=(e.min.y-_.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),v>=0?(o=(e.min.z-_.z)*v,c=(e.max.z-_.z)*v):(o=(e.max.z-_.z)*v,c=(e.min.z-_.z)*v),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,n,s,r){rp.subVectors(t,e),Lu.subVectors(n,e),ap.crossVectors(rp,Lu);let a=this.direction.dot(ap),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;va.subVectors(this.origin,e);let c=o*this.direction.dot(Lu.crossVectors(va,Lu));if(c<0)return null;let d=o*this.direction.dot(rp.cross(va));if(d<0||c+d>a)return null;let u=-o*va.dot(ap);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fi=class i{constructor(e,t,n,s,r,a,o,c,d,u,v,_,M,E,P,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,d,u,v,_,M,E,P,y)}set(e,t,n,s,r,a,o,c,d,u,v,_,M,E,P,y){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=d,f[6]=u,f[10]=v,f[14]=_,f[3]=M,f[7]=E,f[11]=P,f[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/zo.setFromMatrixColumn(e,0).length(),r=1/zo.setFromMatrixColumn(e,1).length(),a=1/zo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),d=Math.sin(s),u=Math.cos(r),v=Math.sin(r);if(e.order==="XYZ"){let _=a*u,M=a*v,E=o*u,P=o*v;t[0]=c*u,t[4]=-c*v,t[8]=d,t[1]=M+E*d,t[5]=_-P*d,t[9]=-o*c,t[2]=P-_*d,t[6]=E+M*d,t[10]=a*c}else if(e.order==="YXZ"){let _=c*u,M=c*v,E=d*u,P=d*v;t[0]=_+P*o,t[4]=E*o-M,t[8]=a*d,t[1]=a*v,t[5]=a*u,t[9]=-o,t[2]=M*o-E,t[6]=P+_*o,t[10]=a*c}else if(e.order==="ZXY"){let _=c*u,M=c*v,E=d*u,P=d*v;t[0]=_-P*o,t[4]=-a*v,t[8]=E+M*o,t[1]=M+E*o,t[5]=a*u,t[9]=P-_*o,t[2]=-a*d,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let _=a*u,M=a*v,E=o*u,P=o*v;t[0]=c*u,t[4]=E*d-M,t[8]=_*d+P,t[1]=c*v,t[5]=P*d+_,t[9]=M*d-E,t[2]=-d,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let _=a*c,M=a*d,E=o*c,P=o*d;t[0]=c*u,t[4]=P-_*v,t[8]=E*v+M,t[1]=v,t[5]=a*u,t[9]=-o*u,t[2]=-d*u,t[6]=M*v+E,t[10]=_-P*v}else if(e.order==="XZY"){let _=a*c,M=a*d,E=o*c,P=o*d;t[0]=c*u,t[4]=-v,t[8]=d*u,t[1]=_*v+P,t[5]=a*u,t[9]=M*v-E,t[2]=E*v-M,t[6]=o*u,t[10]=P*v+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cx,e,Px)}lookAt(e,t,n){let s=this.elements;return Ns.subVectors(e,t),Ns.lengthSq()===0&&(Ns.z=1),Ns.normalize(),xa.crossVectors(n,Ns),xa.lengthSq()===0&&(Math.abs(n.z)===1?Ns.x+=1e-4:Ns.z+=1e-4,Ns.normalize(),xa.crossVectors(n,Ns)),xa.normalize(),Du.crossVectors(Ns,xa),s[0]=xa.x,s[4]=Du.x,s[8]=Ns.x,s[1]=xa.y,s[5]=Du.y,s[9]=Ns.y,s[2]=xa.z,s[6]=Du.z,s[10]=Ns.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],d=n[12],u=n[1],v=n[5],_=n[9],M=n[13],E=n[2],P=n[6],y=n[10],f=n[14],V=n[3],O=n[7],D=n[11],oe=n[15],$=s[0],ee=s[4],he=s[8],N=s[12],L=s[1],K=s[5],Fe=s[9],ve=s[13],Re=s[2],Z=s[6],we=s[10],qe=s[14],_e=s[3],nt=s[7],Ne=s[11],Rt=s[15];return r[0]=a*$+o*L+c*Re+d*_e,r[4]=a*ee+o*K+c*Z+d*nt,r[8]=a*he+o*Fe+c*we+d*Ne,r[12]=a*N+o*ve+c*qe+d*Rt,r[1]=u*$+v*L+_*Re+M*_e,r[5]=u*ee+v*K+_*Z+M*nt,r[9]=u*he+v*Fe+_*we+M*Ne,r[13]=u*N+v*ve+_*qe+M*Rt,r[2]=E*$+P*L+y*Re+f*_e,r[6]=E*ee+P*K+y*Z+f*nt,r[10]=E*he+P*Fe+y*we+f*Ne,r[14]=E*N+P*ve+y*qe+f*Rt,r[3]=V*$+O*L+D*Re+oe*_e,r[7]=V*ee+O*K+D*Z+oe*nt,r[11]=V*he+O*Fe+D*we+oe*Ne,r[15]=V*N+O*ve+D*qe+oe*Rt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],d=e[13],u=e[2],v=e[6],_=e[10],M=e[14],E=e[3],P=e[7],y=e[11],f=e[15];return E*(+r*c*v-s*d*v-r*o*_+n*d*_+s*o*M-n*c*M)+P*(+t*c*M-t*d*_+r*a*_-s*a*M+s*d*u-r*c*u)+y*(+t*d*v-t*o*M-r*a*v+n*a*M+r*o*u-n*d*u)+f*(-s*o*u-t*c*v+t*o*_+s*a*v-n*a*_+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8],v=e[9],_=e[10],M=e[11],E=e[12],P=e[13],y=e[14],f=e[15],V=v*y*d-P*_*d+P*c*M-o*y*M-v*c*f+o*_*f,O=E*_*d-u*y*d-E*c*M+a*y*M+u*c*f-a*_*f,D=u*P*d-E*v*d+E*o*M-a*P*M-u*o*f+a*v*f,oe=E*v*c-u*P*c-E*o*_+a*P*_+u*o*y-a*v*y,$=t*V+n*O+s*D+r*oe;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ee=1/$;return e[0]=V*ee,e[1]=(P*_*r-v*y*r-P*s*M+n*y*M+v*s*f-n*_*f)*ee,e[2]=(o*y*r-P*c*r+P*s*d-n*y*d-o*s*f+n*c*f)*ee,e[3]=(v*c*r-o*_*r-v*s*d+n*_*d+o*s*M-n*c*M)*ee,e[4]=O*ee,e[5]=(u*y*r-E*_*r+E*s*M-t*y*M-u*s*f+t*_*f)*ee,e[6]=(E*c*r-a*y*r-E*s*d+t*y*d+a*s*f-t*c*f)*ee,e[7]=(a*_*r-u*c*r+u*s*d-t*_*d-a*s*M+t*c*M)*ee,e[8]=D*ee,e[9]=(E*v*r-u*P*r-E*n*M+t*P*M+u*n*f-t*v*f)*ee,e[10]=(a*P*r-E*o*r+E*n*d-t*P*d-a*n*f+t*o*f)*ee,e[11]=(u*o*r-a*v*r-u*n*d+t*v*d+a*n*M-t*o*M)*ee,e[12]=oe*ee,e[13]=(u*P*s-E*v*s+E*n*_-t*P*_-u*n*y+t*v*y)*ee,e[14]=(E*o*s-a*P*s-E*n*c+t*P*c+a*n*y-t*o*y)*ee,e[15]=(a*v*s-u*o*s+u*n*c-t*v*c-a*n*_+t*o*_)*ee,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,d=r*a,u=r*o;return this.set(d*a+n,d*o-s*c,d*c+s*o,0,d*o+s*c,u*o+n,u*c-s*a,0,d*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,d=r+r,u=a+a,v=o+o,_=r*d,M=r*u,E=r*v,P=a*u,y=a*v,f=o*v,V=c*d,O=c*u,D=c*v,oe=n.x,$=n.y,ee=n.z;return s[0]=(1-(P+f))*oe,s[1]=(M+D)*oe,s[2]=(E-O)*oe,s[3]=0,s[4]=(M-D)*$,s[5]=(1-(_+f))*$,s[6]=(y+V)*$,s[7]=0,s[8]=(E+O)*ee,s[9]=(y-V)*ee,s[10]=(1-(_+P))*ee,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=zo.set(s[0],s[1],s[2]).length(),a=zo.set(s[4],s[5],s[6]).length(),o=zo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ar.copy(this);let d=1/r,u=1/a,v=1/o;return ar.elements[0]*=d,ar.elements[1]*=d,ar.elements[2]*=d,ar.elements[4]*=u,ar.elements[5]*=u,ar.elements[6]*=u,ar.elements[8]*=v,ar.elements[9]*=v,ar.elements[10]*=v,t.setFromRotationMatrix(ar),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=yr){let c=this.elements,d=2*r/(t-e),u=2*r/(n-s),v=(t+e)/(t-e),_=(n+s)/(n-s),M,E;if(o===yr)M=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(o===ac)M=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=v,c[12]=0,c[1]=0,c[5]=u,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=M,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=yr){let c=this.elements,d=1/(t-e),u=1/(n-s),v=1/(a-r),_=(t+e)*d,M=(n+s)*u,E,P;if(o===yr)E=(a+r)*v,P=-2*v;else if(o===ac)E=r*v,P=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-_,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-M,c[2]=0,c[6]=0,c[10]=P,c[14]=-E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zo=new se,ar=new fi,Cx=new se(0,0,0),Px=new se(1,1,1),xa=new se,Du=new se,Ns=new se,Q0=new fi,j0=new Ii,Ks=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],d=s[5],u=s[9],v=s[2],_=s[6],M=s[10];switch(t){case"XYZ":this._y=Math.asin(Nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,M),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,M),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Nn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(o,M));break;case"XZY":this._z=Math.asin(-Nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Q0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Q0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return j0.setFromEuler(this),this.setFromQuaternion(j0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ks.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ix=0,eg=new se,ko=new Ii,Vr=new fi,Uu=new se,jl=new se,Lx=new se,Dx=new Ii,tg=new se(1,0,0),ng=new se(0,1,0),ig=new se(0,0,1),sg={type:"added"},Ux={type:"removed"},Ho={type:"childadded",child:null},op={type:"childremoved",child:null},As=class i extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=ul(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new se,t=new Ks,n=new Ii,s=new se(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fi},normalMatrix:{value:new Mn}}),this.matrix=new fi,this.matrixWorld=new fi,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ko.setFromAxisAngle(e,t),this.quaternion.multiply(ko),this}rotateOnWorldAxis(e,t){return ko.setFromAxisAngle(e,t),this.quaternion.premultiply(ko),this}rotateX(e){return this.rotateOnAxis(tg,e)}rotateY(e){return this.rotateOnAxis(ng,e)}rotateZ(e){return this.rotateOnAxis(ig,e)}translateOnAxis(e,t){return eg.copy(e).applyQuaternion(this.quaternion),this.position.add(eg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tg,e)}translateY(e){return this.translateOnAxis(ng,e)}translateZ(e){return this.translateOnAxis(ig,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uu.copy(e):Uu.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vr.lookAt(jl,Uu,this.up):Vr.lookAt(Uu,jl,this.up),this.quaternion.setFromRotationMatrix(Vr),s&&(Vr.extractRotation(s.matrixWorld),ko.setFromRotationMatrix(Vr),this.quaternion.premultiply(ko.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sg),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ux),op.child=e,this.dispatchEvent(op),op.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sg),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,e,Lx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,Dx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){let v=c[d];r(e.shapes,v)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,d=this.material.length;c<d;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),d=a(e.textures),u=a(e.images),v=a(e.shapes),_=a(e.skeletons),M=a(e.animations),E=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),u.length>0&&(n.images=u),v.length>0&&(n.shapes=v),_.length>0&&(n.skeletons=_),M.length>0&&(n.animations=M),E.length>0&&(n.nodes=E)}return n.object=s,n;function a(o){let c=[];for(let d in o){let u=o[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};As.DEFAULT_UP=new se(0,1,0);As.DEFAULT_MATRIX_AUTO_UPDATE=!0;As.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var or=new se,Gr=new se,lp=new se,Wr=new se,Vo=new se,Go=new se,rg=new se,cp=new se,up=new se,hp=new se,fp=new Jn,dp=new Jn,pp=new Jn,Ma=class i{constructor(e=new se,t=new se,n=new se){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),or.subVectors(e,t),s.cross(or);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){or.subVectors(s,t),Gr.subVectors(n,t),lp.subVectors(e,t);let a=or.dot(or),o=or.dot(Gr),c=or.dot(lp),d=Gr.dot(Gr),u=Gr.dot(lp),v=a*d-o*o;if(v===0)return r.set(0,0,0),null;let _=1/v,M=(d*c-o*u)*_,E=(a*u-o*c)*_;return r.set(1-M-E,E,M)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wr)===null?!1:Wr.x>=0&&Wr.y>=0&&Wr.x+Wr.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Wr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wr.x),c.addScaledVector(a,Wr.y),c.addScaledVector(o,Wr.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return fp.setScalar(0),dp.setScalar(0),pp.setScalar(0),fp.fromBufferAttribute(e,t),dp.fromBufferAttribute(e,n),pp.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fp,r.x),a.addScaledVector(dp,r.y),a.addScaledVector(pp,r.z),a}static isFrontFacing(e,t,n,s){return or.subVectors(n,t),Gr.subVectors(e,t),or.cross(Gr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return or.subVectors(this.c,this.b),Gr.subVectors(this.a,this.b),or.cross(Gr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Vo.subVectors(s,n),Go.subVectors(r,n),cp.subVectors(e,n);let c=Vo.dot(cp),d=Go.dot(cp);if(c<=0&&d<=0)return t.copy(n);up.subVectors(e,s);let u=Vo.dot(up),v=Go.dot(up);if(u>=0&&v<=u)return t.copy(s);let _=c*v-u*d;if(_<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Vo,a);hp.subVectors(e,r);let M=Vo.dot(hp),E=Go.dot(hp);if(E>=0&&M<=E)return t.copy(r);let P=M*d-c*E;if(P<=0&&d>=0&&E<=0)return o=d/(d-E),t.copy(n).addScaledVector(Go,o);let y=u*E-M*v;if(y<=0&&v-u>=0&&M-E>=0)return rg.subVectors(r,s),o=(v-u)/(v-u+(M-E)),t.copy(s).addScaledVector(rg,o);let f=1/(y+P+_);return a=P*f,o=_*f,t.copy(n).addScaledVector(Vo,a).addScaledVector(Go,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_a={h:0,s:0,l:0},Fu={h:0,s:0,l:0};function mp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=zn.workingColorSpace){return this.r=e,this.g=t,this.b=n,zn.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=zn.workingColorSpace){if(e=wx(e,1),t=Nn(t,0,1),n=Nn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=mp(a,r,e+1/3),this.g=mp(a,r,e),this.b=mp(a,r,e-1/3)}return zn.toWorkingColorSpace(this,s),this}setStyle(e,t=Pi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pi){let n=lv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}copyLinearToSRGB(e){return this.r=Yo(e.r),this.g=Yo(e.g),this.b=Yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pi){return zn.fromWorkingColorSpace(ls.copy(this),e),Math.round(Nn(ls.r*255,0,255))*65536+Math.round(Nn(ls.g*255,0,255))*256+Math.round(Nn(ls.b*255,0,255))}getHexString(e=Pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zn.workingColorSpace){zn.fromWorkingColorSpace(ls.copy(this),t);let n=ls.r,s=ls.g,r=ls.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,d,u=(o+a)/2;if(o===a)c=0,d=0;else{let v=a-o;switch(d=u<=.5?v/(a+o):v/(2-a-o),a){case n:c=(s-r)/v+(s<r?6:0);break;case s:c=(r-n)/v+2;break;case r:c=(n-s)/v+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=zn.workingColorSpace){return zn.fromWorkingColorSpace(ls.copy(this),t),e.r=ls.r,e.g=ls.g,e.b=ls.b,e}getStyle(e=Pi){zn.fromWorkingColorSpace(ls.copy(this),e);let t=ls.r,n=ls.g,s=ls.b;return e!==Pi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_a),this.setHSL(_a.h+e,_a.s+t,_a.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_a),e.getHSL(Fu);let n=Qd(_a.h,Fu.h,t),s=Qd(_a.s,Fu.s,t),r=Qd(_a.l,Fu.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ls=new mn;mn.NAMES=lv;var Fx=0,Zr=class extends Xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=ul(),this.name="",this.type="Material",this.blending=Ka,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=$o,this.blendEquation=Sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mn(0,0,0),this.blendAlpha=0,this.depthFunc=$a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ka&&(n.blending=this.blending),this.side!==lr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==eh&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==Sa&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$a&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Za&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Za&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Za&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},eo=class extends Zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ks,this.combine=zp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ci=new se,Nu=new Qe,sn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ap,this.updateRanges=[],this.gpuType=Js,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nu.fromBufferAttribute(this,t),Nu.applyMatrix3(e),this.setXY(t,Nu.x,Nu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.applyMatrix3(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.applyMatrix4(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.applyNormalMatrix(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.transformDirection(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$l(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ts(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$l(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ts(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$l(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ts(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$l(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ts(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$l(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ts(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ts(t,this.array),n=Ts(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ts(t,this.array),n=Ts(n,this.array),s=Ts(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ts(t,this.array),n=Ts(n,this.array),s=Ts(s,this.array),r=Ts(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ap&&(e.usage=this.usage),e}};var cc=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var uc=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var li=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nx=0,Zs=new fi,gp=new As,Wo=new se,Bs=new wa,ec=new wa,Yi=new se,ii=class i extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=ul(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jp(e)?uc:cc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zs.makeRotationFromQuaternion(e),this.applyMatrix4(Zs),this}rotateX(e){return Zs.makeRotationX(e),this.applyMatrix4(Zs),this}rotateY(e){return Zs.makeRotationY(e),this.applyMatrix4(Zs),this}rotateZ(e){return Zs.makeRotationZ(e),this.applyMatrix4(Zs),this}translate(e,t,n){return Zs.makeTranslation(e,t,n),this.applyMatrix4(Zs),this}scale(e,t,n){return Zs.makeScale(e,t,n),this.applyMatrix4(Zs),this}lookAt(e){return gp.lookAt(e),gp.updateMatrix(),this.applyMatrix4(gp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wo).negate(),this.translate(Wo.x,Wo.y,Wo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new li(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bs.setFromBufferAttribute(r),this.morphTargetsRelative?(Yi.addVectors(this.boundingBox.min,Bs.min),this.boundingBox.expandByPoint(Yi),Yi.addVectors(this.boundingBox.max,Bs.max),this.boundingBox.expandByPoint(Yi)):(this.boundingBox.expandByPoint(Bs.min),this.boundingBox.expandByPoint(Bs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){let n=this.boundingSphere.center;if(Bs.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ec.setFromBufferAttribute(o),this.morphTargetsRelative?(Yi.addVectors(Bs.min,ec.min),Bs.expandByPoint(Yi),Yi.addVectors(Bs.max,ec.max),Bs.expandByPoint(Yi)):(Bs.expandByPoint(ec.min),Bs.expandByPoint(ec.max))}Bs.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let d=0,u=o.count;d<u;d++)Yi.fromBufferAttribute(o,d),c&&(Wo.fromBufferAttribute(e,d),Yi.add(Wo)),s=Math.max(s,n.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let he=0;he<n.count;he++)o[he]=new se,c[he]=new se;let d=new se,u=new se,v=new se,_=new Qe,M=new Qe,E=new Qe,P=new se,y=new se;function f(he,N,L){d.fromBufferAttribute(n,he),u.fromBufferAttribute(n,N),v.fromBufferAttribute(n,L),_.fromBufferAttribute(r,he),M.fromBufferAttribute(r,N),E.fromBufferAttribute(r,L),u.sub(d),v.sub(d),M.sub(_),E.sub(_);let K=1/(M.x*E.y-E.x*M.y);isFinite(K)&&(P.copy(u).multiplyScalar(E.y).addScaledVector(v,-M.y).multiplyScalar(K),y.copy(v).multiplyScalar(M.x).addScaledVector(u,-E.x).multiplyScalar(K),o[he].add(P),o[N].add(P),o[L].add(P),c[he].add(y),c[N].add(y),c[L].add(y))}let V=this.groups;V.length===0&&(V=[{start:0,count:e.count}]);for(let he=0,N=V.length;he<N;++he){let L=V[he],K=L.start,Fe=L.count;for(let ve=K,Re=K+Fe;ve<Re;ve+=3)f(e.getX(ve+0),e.getX(ve+1),e.getX(ve+2))}let O=new se,D=new se,oe=new se,$=new se;function ee(he){oe.fromBufferAttribute(s,he),$.copy(oe);let N=o[he];O.copy(N),O.sub(oe.multiplyScalar(oe.dot(N))).normalize(),D.crossVectors($,N);let K=D.dot(c[he])<0?-1:1;a.setXYZW(he,O.x,O.y,O.z,K)}for(let he=0,N=V.length;he<N;++he){let L=V[he],K=L.start,Fe=L.count;for(let ve=K,Re=K+Fe;ve<Re;ve+=3)ee(e.getX(ve+0)),ee(e.getX(ve+1)),ee(e.getX(ve+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,M=n.count;_<M;_++)n.setXYZ(_,0,0,0);let s=new se,r=new se,a=new se,o=new se,c=new se,d=new se,u=new se,v=new se;if(e)for(let _=0,M=e.count;_<M;_+=3){let E=e.getX(_+0),P=e.getX(_+1),y=e.getX(_+2);s.fromBufferAttribute(t,E),r.fromBufferAttribute(t,P),a.fromBufferAttribute(t,y),u.subVectors(a,r),v.subVectors(s,r),u.cross(v),o.fromBufferAttribute(n,E),c.fromBufferAttribute(n,P),d.fromBufferAttribute(n,y),o.add(u),c.add(u),d.add(u),n.setXYZ(E,o.x,o.y,o.z),n.setXYZ(P,c.x,c.y,c.z),n.setXYZ(y,d.x,d.y,d.z)}else for(let _=0,M=t.count;_<M;_+=3)s.fromBufferAttribute(t,_+0),r.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),u.subVectors(a,r),v.subVectors(s,r),u.cross(v),n.setXYZ(_+0,u.x,u.y,u.z),n.setXYZ(_+1,u.x,u.y,u.z),n.setXYZ(_+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yi.fromBufferAttribute(e,t),Yi.normalize(),e.setXYZ(t,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function e(o,c){let d=o.array,u=o.itemSize,v=o.normalized,_=new d.constructor(c.length*u),M=0,E=0;for(let P=0,y=c.length;P<y;P++){o.isInterleavedBufferAttribute?M=c[P]*o.data.stride+o.offset:M=c[P]*u;for(let f=0;f<u;f++)_[E++]=d[M++]}return new sn(_,u,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],d=e(c,n);t.setAttribute(o,d)}let r=this.morphAttributes;for(let o in r){let c=[],d=r[o];for(let u=0,v=d.length;u<v;u++){let _=d[u],M=e(_,n);c.push(M)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let d=a[o];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let d=n[c];e.data.attributes[c]=d.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],u=[];for(let v=0,_=d.length;v<_;v++){let M=d[v];u.push(M.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let d in s){let u=s[d];this.setAttribute(d,u.clone(t))}let r=e.morphAttributes;for(let d in r){let u=[],v=r[d];for(let _=0,M=v.length;_<M;_++)u.push(v[_].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let d=0,u=a.length;d<u;d++){let v=a[d];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ag=new fi,qa=new ja,Bu=new Ea,og=new se,Ou=new se,zu=new se,ku=new se,vp=new se,Hu=new se,lg=new se,Vu=new se,Wn=class extends As{constructor(e=new ii,t=new eo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Hu.set(0,0,0);for(let c=0,d=r.length;c<d;c++){let u=o[c],v=r[c];u!==0&&(vp.fromBufferAttribute(v,e),a?Hu.addScaledVector(vp,u):Hu.addScaledVector(vp.sub(t),u))}t.add(Hu)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bu.copy(n.boundingSphere),Bu.applyMatrix4(r),qa.copy(e.ray).recast(e.near),!(Bu.containsPoint(qa.origin)===!1&&(qa.intersectSphere(Bu,og)===null||qa.origin.distanceToSquared(og)>(e.far-e.near)**2))&&(ag.copy(r).invert(),qa.copy(e.ray).applyMatrix4(ag),!(n.boundingBox!==null&&qa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qa)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,d=r.attributes.uv,u=r.attributes.uv1,v=r.attributes.normal,_=r.groups,M=r.drawRange;if(o!==null)if(Array.isArray(a))for(let E=0,P=_.length;E<P;E++){let y=_[E],f=a[y.materialIndex],V=Math.max(y.start,M.start),O=Math.min(o.count,Math.min(y.start+y.count,M.start+M.count));for(let D=V,oe=O;D<oe;D+=3){let $=o.getX(D),ee=o.getX(D+1),he=o.getX(D+2);s=Gu(this,f,e,n,d,u,v,$,ee,he),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let E=Math.max(0,M.start),P=Math.min(o.count,M.start+M.count);for(let y=E,f=P;y<f;y+=3){let V=o.getX(y),O=o.getX(y+1),D=o.getX(y+2);s=Gu(this,a,e,n,d,u,v,V,O,D),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let E=0,P=_.length;E<P;E++){let y=_[E],f=a[y.materialIndex],V=Math.max(y.start,M.start),O=Math.min(c.count,Math.min(y.start+y.count,M.start+M.count));for(let D=V,oe=O;D<oe;D+=3){let $=D,ee=D+1,he=D+2;s=Gu(this,f,e,n,d,u,v,$,ee,he),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let E=Math.max(0,M.start),P=Math.min(c.count,M.start+M.count);for(let y=E,f=P;y<f;y+=3){let V=y,O=y+1,D=y+2;s=Gu(this,a,e,n,d,u,v,V,O,D),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Bx(i,e,t,n,s,r,a,o){let c;if(e.side===Bi?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===lr,o),c===null)return null;Vu.copy(o),Vu.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(Vu);return d<t.near||d>t.far?null:{distance:d,point:Vu.clone(),object:i}}function Gu(i,e,t,n,s,r,a,o,c,d){i.getVertexPosition(o,Ou),i.getVertexPosition(c,zu),i.getVertexPosition(d,ku);let u=Bx(i,e,t,n,Ou,zu,ku,lg);if(u){let v=new se;Ma.getBarycoord(lg,Ou,zu,ku,v),s&&(u.uv=Ma.getInterpolatedAttribute(s,o,c,d,v,new Qe)),r&&(u.uv1=Ma.getInterpolatedAttribute(r,o,c,d,v,new Qe)),a&&(u.normal=Ma.getInterpolatedAttribute(a,o,c,d,v,new se),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let _={a:o,b:c,c:d,normal:new se,materialIndex:0};Ma.getNormal(Ou,zu,ku,_.normal),u.face=_,u.barycoord=v}return u}var jo=class i extends ii{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],d=[],u=[],v=[],_=0,M=0;E("z","y","x",-1,-1,n,t,e,a,r,0),E("z","y","x",1,-1,n,t,-e,a,r,1),E("x","z","y",1,1,e,n,t,s,a,2),E("x","z","y",1,-1,e,n,-t,s,a,3),E("x","y","z",1,-1,e,t,n,s,r,4),E("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new li(d,3)),this.setAttribute("normal",new li(u,3)),this.setAttribute("uv",new li(v,2));function E(P,y,f,V,O,D,oe,$,ee,he,N){let L=D/ee,K=oe/he,Fe=D/2,ve=oe/2,Re=$/2,Z=ee+1,we=he+1,qe=0,_e=0,nt=new se;for(let Ne=0;Ne<we;Ne++){let Rt=Ne*K-ve;for(let zt=0;zt<Z;zt++){let bn=zt*L-Fe;nt[P]=bn*V,nt[y]=Rt*O,nt[f]=Re,d.push(nt.x,nt.y,nt.z),nt[P]=0,nt[y]=0,nt[f]=$>0?1:-1,u.push(nt.x,nt.y,nt.z),v.push(zt/ee),v.push(1-Ne/he),qe+=1}}for(let Ne=0;Ne<he;Ne++)for(let Rt=0;Rt<ee;Rt++){let zt=_+Rt+Z*Ne,bn=_+Rt+Z*(Ne+1),Ue=_+(Rt+1)+Z*(Ne+1),We=_+(Rt+1)+Z*Ne;c.push(zt,bn,We),c.push(bn,Ue,We),_e+=6}o.addGroup(M,_e,N),M+=_e,_+=qe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function co(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function hs(i){let e={};for(let t=0;t<i.length;t++){let n=co(i[t]);for(let s in n)e[s]=n[s]}return e}function Ox(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function em(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zn.workingColorSpace}var Jr={clone:co,merge:hs},zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Zr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zx,this.fragmentShader=kx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=Ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},hc=class extends As{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fi,this.projectionMatrix=new fi,this.projectionMatrixInverse=new fi,this.coordinateSystem=yr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ya=new se,cg=new Qe,ug=new Qe,cs=class extends hc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sh*2*Math.atan(Math.tan(Jd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ya.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ya.x,ya.y).multiplyScalar(-e/ya.z),ya.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ya.x,ya.y).multiplyScalar(-e/ya.z)}getViewSize(e,t){return this.getViewBounds(e,cg,ug),t.subVectors(ug,cg)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,d=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/d,s*=a.width/c,n*=a.height/d}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qo=-90,Xo=1,el=class extends As{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cs(qo,Xo,e,t);s.layers=this.layers,this.add(s);let r=new cs(qo,Xo,e,t);r.layers=this.layers,this.add(r);let a=new cs(qo,Xo,e,t);a.layers=this.layers,this.add(a);let o=new cs(qo,Xo,e,t);o.layers=this.layers,this.add(o);let c=new cs(qo,Xo,e,t);c.layers=this.layers,this.add(c);let d=new cs(qo,Xo,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let d of t)this.remove(d);if(e===yr)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ac)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,d,u]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;let P=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,d),n.texture.generateMipmaps=P,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(v,_,M),e.xr.enabled=E,n.texture.needsPMREMUpdate=!0}},fc=class extends $i{constructor(e,t,n,s,r,a,o,c,d,u){e=e!==void 0?e:[],t=t!==void 0?t:ro,super(e,t,n,s,r,a,o,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ki}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jo(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:co(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bi,blending:cr});r.uniforms.tEquirect.value=t;let a=new Wn(s,r),o=t.minFilter;return t.minFilter===Ca&&(t.minFilter=Ki),new el(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var nl=class extends As{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ks,this.environmentIntensity=1,this.environmentRotation=new Ks,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var il=class extends $i{constructor(e=null,t=1,n=1,s,r,a,o,c,d=us,u=us,v,_){super(null,a,o,c,d,u,s,r,v,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xp=new se,Hx=new se,Vx=new Mn,Ys=class{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xp.subVectors(n,t).cross(Hx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xp),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vx.getNormalMatrix(e),s=this.coplanarPoint(xp).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xa=new Ea,Wu=new se,dc=class{constructor(e=new Ys,t=new Ys,n=new Ys,s=new Ys,r=new Ys,a=new Ys){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yr){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],d=s[4],u=s[5],v=s[6],_=s[7],M=s[8],E=s[9],P=s[10],y=s[11],f=s[12],V=s[13],O=s[14],D=s[15];if(n[0].setComponents(c-r,_-d,y-M,D-f).normalize(),n[1].setComponents(c+r,_+d,y+M,D+f).normalize(),n[2].setComponents(c+a,_+u,y+E,D+V).normalize(),n[3].setComponents(c-a,_-u,y-E,D-V).normalize(),n[4].setComponents(c-o,_-v,y-P,D-O).normalize(),t===yr)n[5].setComponents(c+o,_+v,y+P,D+O).normalize();else if(t===ac)n[5].setComponents(o,v,P,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xa)}intersectsSprite(e){return Xa.center.set(0,0,0),Xa.radius=.7071067811865476,Xa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xa)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wu.x=s.normal.x>0?e.max.x:e.min.x,Wu.y=s.normal.y>0?e.max.y:e.min.y,Wu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lh=class extends Zr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ch=new se,uh=new se,hg=new fi,tc=new ja,qu=new Ea,_p=new se,fg=new se,hh=class extends As{constructor(e=new ii,t=new lh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ch.fromBufferAttribute(t,s-1),uh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ch.distanceTo(uh);e.setAttribute("lineDistance",new li(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qu.copy(n.boundingSphere),qu.applyMatrix4(s),qu.radius+=r,e.ray.intersectsSphere(qu)===!1)return;hg.copy(s).invert(),tc.copy(e.ray).applyMatrix4(hg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=this.isLineSegments?2:1,u=n.index,_=n.attributes.position;if(u!==null){let M=Math.max(0,a.start),E=Math.min(u.count,a.start+a.count);for(let P=M,y=E-1;P<y;P+=d){let f=u.getX(P),V=u.getX(P+1),O=Xu(this,e,tc,c,f,V);O&&t.push(O)}if(this.isLineLoop){let P=u.getX(E-1),y=u.getX(M),f=Xu(this,e,tc,c,P,y);f&&t.push(f)}}else{let M=Math.max(0,a.start),E=Math.min(_.count,a.start+a.count);for(let P=M,y=E-1;P<y;P+=d){let f=Xu(this,e,tc,c,P,P+1);f&&t.push(f)}if(this.isLineLoop){let P=Xu(this,e,tc,c,E-1,M);P&&t.push(P)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xu(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ch.fromBufferAttribute(a,s),uh.fromBufferAttribute(a,r),t.distanceSqToSegment(ch,uh,_p,fg)>n)return;_p.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_p);if(!(c<e.near||c>e.far))return{distance:c,point:fg.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var dg=new se,pg=new se,Yr=class extends hh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)dg.fromBufferAttribute(t,s),pg.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dg.distanceTo(pg);e.setAttribute("lineDistance",new li(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fh=class extends Zr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mg=new fi,Rp=new ja,Zu=new Ea,Yu=new se,Ta=class extends As{constructor(e=new ii,t=new fh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zu.copy(n.boundingSphere),Zu.applyMatrix4(s),Zu.radius+=r,e.ray.intersectsSphere(Zu)===!1)return;mg.copy(s).invert(),Rp.copy(e.ray).applyMatrix4(mg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=n.index,v=n.attributes.position;if(d!==null){let _=Math.max(0,a.start),M=Math.min(d.count,a.start+a.count);for(let E=_,P=M;E<P;E++){let y=d.getX(E);Yu.fromBufferAttribute(v,y),gg(Yu,y,c,s,e,t,this)}}else{let _=Math.max(0,a.start),M=Math.min(v.count,a.start+a.count);for(let E=_,P=M;E<P;E++)Yu.fromBufferAttribute(v,E),gg(Yu,E,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gg(i,e,t,n,s,r,a){let o=Rp.distanceSqToPoint(i);if(o<t){let c=new se;Rp.closestPointToPoint(i,c),c.applyMatrix4(n);let d=s.ray.origin.distanceTo(c);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Mr=class extends As{constructor(){super(),this.isGroup=!0,this.type="Group"}},to=class extends $i{constructor(e,t,n,s,r,a,o,c,d){super(e,t,n,s,r,a,o,c,d),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Ki,this.magFilter=r!==void 0?r:Ki,this.generateMipmaps=!1;let u=this;function v(){u.needsUpdate=!0,e.requestVideoFrameCallback(v)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(v)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var pc=class extends $i{constructor(e,t,n,s,r,a,o,c,d,u=Ya){if(u!==Ya&&u!==Ja)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ya&&(n=Pa),n===void 0&&u===Ja&&(n=oo),super(null,s,r,a,o,c,u,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:us,this.minFilter=c!==void 0?c:us,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Os=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,d;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),d=n[s]-a,d<0)o=s+1;else if(d>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],_=n[s+1]-u,M=(a-u)/_;return(s+M)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Qe:new se);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new se,s=[],r=[],a=[],o=new se,c=new fi;for(let M=0;M<=e;M++){let E=M/e;s[M]=this.getTangentAt(E,new se)}r[0]=new se,a[0]=new se;let d=Number.MAX_VALUE,u=Math.abs(s[0].x),v=Math.abs(s[0].y),_=Math.abs(s[0].z);u<=d&&(d=u,n.set(1,0,0)),v<=d&&(d=v,n.set(0,1,0)),_<=d&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let M=1;M<=e;M++){if(r[M]=r[M-1].clone(),a[M]=a[M-1].clone(),o.crossVectors(s[M-1],s[M]),o.length()>Number.EPSILON){o.normalize();let E=Math.acos(Nn(s[M-1].dot(s[M]),-1,1));r[M].applyMatrix4(c.makeRotationAxis(o,E))}a[M].crossVectors(s[M],r[M])}if(t===!0){let M=Math.acos(Nn(r[0].dot(r[e]),-1,1));M/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(M=-M);for(let E=1;E<=e;E++)r[E].applyMatrix4(c.makeRotationAxis(s[E],M*E)),a[E].crossVectors(s[E],r[E])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sl=class extends Os{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Qe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),d=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),v=Math.sin(this.aRotation),_=c-this.aX,M=d-this.aY;c=_*u-M*v+this.aX,d=_*v+M*u+this.aY}return n.set(c,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dh=class extends sl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tm(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,d){s(a,o,d*(o-r),d*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,d,u,v){let _=(a-r)/d-(o-r)/(d+u)+(o-a)/u,M=(o-a)/u-(c-a)/(u+v)+(c-o)/v;_*=u,M*=u,s(a,o,_,M)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ku=new se,yp=new tm,Mp=new tm,bp=new tm,ph=class extends Os{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new se){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let d,u;this.closed||o>0?d=s[(o-1)%r]:(Ku.subVectors(s[0],s[1]).add(s[0]),d=Ku);let v=s[o%r],_=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ku.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ku),this.curveType==="centripetal"||this.curveType==="chordal"){let M=this.curveType==="chordal"?.5:.25,E=Math.pow(d.distanceToSquared(v),M),P=Math.pow(v.distanceToSquared(_),M),y=Math.pow(_.distanceToSquared(u),M);P<1e-4&&(P=1),E<1e-4&&(E=P),y<1e-4&&(y=P),yp.initNonuniformCatmullRom(d.x,v.x,_.x,u.x,E,P,y),Mp.initNonuniformCatmullRom(d.y,v.y,_.y,u.y,E,P,y),bp.initNonuniformCatmullRom(d.z,v.z,_.z,u.z,E,P,y)}else this.curveType==="catmullrom"&&(yp.initCatmullRom(d.x,v.x,_.x,u.x,this.tension),Mp.initCatmullRom(d.y,v.y,_.y,u.y,this.tension),bp.initCatmullRom(d.z,v.z,_.z,u.z,this.tension));return n.set(yp.calc(c),Mp.calc(c),bp.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vg(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Gx(i,e){let t=1-i;return t*t*e}function Wx(i,e){return 2*(1-i)*i*e}function qx(i,e){return i*i*e}function nc(i,e,t,n){return Gx(i,e)+Wx(i,t)+qx(i,n)}function Xx(i,e){let t=1-i;return t*t*t*e}function Zx(i,e){let t=1-i;return 3*t*t*i*e}function Yx(i,e){return 3*(1-i)*i*i*e}function Kx(i,e){return i*i*i*e}function ic(i,e,t,n,s){return Xx(i,e)+Zx(i,t)+Yx(i,n)+Kx(i,s)}var mc=class extends Os{constructor(e=new Qe,t=new Qe,n=new Qe,s=new Qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Qe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ic(e,s.x,r.x,a.x,o.x),ic(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mh=class extends Os{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ic(e,s.x,r.x,a.x,o.x),ic(e,s.y,r.y,a.y,o.y),ic(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gc=class extends Os{constructor(e=new Qe,t=new Qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Qe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gh=class extends Os{constructor(e=new se,t=new se){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends Os{constructor(e=new Qe,t=new Qe,n=new Qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Qe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(nc(e,s.x,r.x,a.x),nc(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vh=class extends Os{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(nc(e,s.x,r.x,a.x),nc(e,s.y,r.y,a.y),nc(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xc=class extends Os{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Qe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],d=s[a],u=s[a>s.length-2?s.length-1:a+1],v=s[a>s.length-3?s.length-1:a+2];return n.set(vg(o,c.x,d.x,u.x,v.x),vg(o,c.y,d.y,u.y,v.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Qe().fromArray(s))}return this}},Cp=Object.freeze({__proto__:null,ArcCurve:dh,CatmullRomCurve3:ph,CubicBezierCurve:mc,CubicBezierCurve3:mh,EllipseCurve:sl,LineCurve:gc,LineCurve3:gh,QuadraticBezierCurve:vc,QuadraticBezierCurve3:vh,SplineCurve:xc}),xh=class extends Os{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),d=c===0?0:1-a/c;return o.getPointAt(d,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let d=0;d<c.length;d++){let u=c[d];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Cp[s.type]().fromJSON(s))}return this}},_c=class extends xh{constructor(e){super(),this.type="Path",this.currentPoint=new Qe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gc(this.currentPoint.clone(),new Qe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new vc(this.currentPoint.clone(),new Qe(e,t),new Qe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new mc(this.currentPoint.clone(),new Qe(e,t),new Qe(n,s),new Qe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let d=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+d,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let d=new sl(e,t,n,s,r,a,o,c);if(this.curves.length>0){let v=d.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(d);let u=d.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var rl=class extends _c{constructor(e){super(e),this.uuid=ul(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _c().fromJSON(s))}return this}},$x={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=cv(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,d,u,v,_,M;if(n&&(r=t_(i,e,r,t)),i.length>80*t){o=d=i[0],c=u=i[1];for(let E=t;E<s;E+=t)v=i[E],_=i[E+1],v<o&&(o=v),_<c&&(c=_),v>d&&(d=v),_>u&&(u=_);M=Math.max(d-o,u-c),M=M!==0?32767/M:0}return yc(r,a,t,o,c,M,0),a}};function cv(i,e,t,n,s){let r,a;if(s===f_(i,e,t,n)>0)for(r=e;r<t;r+=n)a=xg(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=xg(r,i[r],i[r+1],a);return a&&Af(a,a.next)&&(bc(a),a=a.next),a}function no(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Af(t,t.next)||mi(t.prev,t,t.next)===0)){if(bc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yc(i,e,t,n,s,r,a){if(!i)return;!a&&r&&a_(i,n,s,r);let o=i,c,d;for(;i.prev!==i.next;){if(c=i.prev,d=i.next,r?Qx(i,n,s,r):Jx(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(d.i/t|0),bc(i),i=d.next,o=d.next;continue}if(i=d,i===o){a?a===1?(i=jx(no(i),e,t),yc(i,e,t,n,s,r,2)):a===2&&e_(i,e,t,n,s,r):yc(no(i),e,t,n,s,r,1);break}}}function Jx(i){let e=i.prev,t=i,n=i.next;if(mi(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,d=n.y,u=s<r?s<a?s:a:r<a?r:a,v=o<c?o<d?o:d:c<d?c:d,_=s>r?s>a?s:a:r>a?r:a,M=o>c?o>d?o:d:c>d?c:d,E=n.next;for(;E!==e;){if(E.x>=u&&E.x<=_&&E.y>=v&&E.y<=M&&Zo(s,o,r,c,a,d,E.x,E.y)&&mi(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function Qx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(mi(s,r,a)>=0)return!1;let o=s.x,c=r.x,d=a.x,u=s.y,v=r.y,_=a.y,M=o<c?o<d?o:d:c<d?c:d,E=u<v?u<_?u:_:v<_?v:_,P=o>c?o>d?o:d:c>d?c:d,y=u>v?u>_?u:_:v>_?v:_,f=Pp(M,E,e,t,n),V=Pp(P,y,e,t,n),O=i.prevZ,D=i.nextZ;for(;O&&O.z>=f&&D&&D.z<=V;){if(O.x>=M&&O.x<=P&&O.y>=E&&O.y<=y&&O!==s&&O!==a&&Zo(o,u,c,v,d,_,O.x,O.y)&&mi(O.prev,O,O.next)>=0||(O=O.prevZ,D.x>=M&&D.x<=P&&D.y>=E&&D.y<=y&&D!==s&&D!==a&&Zo(o,u,c,v,d,_,D.x,D.y)&&mi(D.prev,D,D.next)>=0))return!1;D=D.nextZ}for(;O&&O.z>=f;){if(O.x>=M&&O.x<=P&&O.y>=E&&O.y<=y&&O!==s&&O!==a&&Zo(o,u,c,v,d,_,O.x,O.y)&&mi(O.prev,O,O.next)>=0)return!1;O=O.prevZ}for(;D&&D.z<=V;){if(D.x>=M&&D.x<=P&&D.y>=E&&D.y<=y&&D!==s&&D!==a&&Zo(o,u,c,v,d,_,D.x,D.y)&&mi(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function jx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Af(s,r)&&uv(s,n,n.next,r)&&Mc(s,r)&&Mc(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),bc(n),bc(n.next),n=i=r),n=n.next}while(n!==i);return no(n)}function e_(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&c_(a,o)){let c=hv(a,o);a=no(a,a.next),c=no(c,c.next),yc(a,e,t,n,s,r,0),yc(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function t_(i,e,t,n){let s=[],r,a,o,c,d;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,d=cv(i,o,c,n,!1),d===d.next&&(d.steiner=!0),s.push(l_(d));for(s.sort(n_),r=0;r<s.length;r++)t=i_(s[r],t);return t}function n_(i,e){return i.x-e.x}function i_(i,e){let t=s_(i,e);if(!t)return e;let n=hv(t,i);return no(n,n.next),no(t,t.next)}function s_(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=r&&_>n&&(n=_,s=t.x<t.next.x?t:t.next,_===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,d=s.y,u=1/0,v;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Zo(a<d?r:n,a,c,d,a<d?n:r,a,t.x,t.y)&&(v=Math.abs(a-t.y)/(r-t.x),Mc(t,i)&&(v<u||v===u&&(t.x>s.x||t.x===s.x&&r_(s,t)))&&(s=t,u=v)),t=t.next;while(t!==o);return s}function r_(i,e){return mi(i.prev,i,e.prev)<0&&mi(e.next,i,i.next)<0}function a_(i,e,t,n){let s=i;do s.z===0&&(s.z=Pp(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,o_(s)}function o_(i){let e,t,n,s,r,a,o,c,d=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<d&&(o++,n=n.nextZ,!!n);e++);for(c=d;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,d*=2}while(a>1);return i}function Pp(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function l_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zo(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function c_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!u_(i,e)&&(Mc(i,e)&&Mc(e,i)&&h_(i,e)&&(mi(i.prev,i,e.prev)||mi(i,e.prev,e))||Af(i,e)&&mi(i.prev,i,i.next)>0&&mi(e.prev,e,e.next)>0)}function mi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Af(i,e){return i.x===e.x&&i.y===e.y}function uv(i,e,t,n){let s=Ju(mi(i,e,t)),r=Ju(mi(i,e,n)),a=Ju(mi(t,n,i)),o=Ju(mi(t,n,e));return!!(s!==r&&a!==o||s===0&&$u(i,t,e)||r===0&&$u(i,n,e)||a===0&&$u(t,i,n)||o===0&&$u(t,e,n))}function $u(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ju(i){return i>0?1:i<0?-1:0}function u_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&uv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Mc(i,e){return mi(i.prev,i,i.next)<0?mi(i,e,i.next)>=0&&mi(i,i.prev,e)>=0:mi(i,e,i.prev)<0||mi(i,i.next,e)<0}function h_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hv(i,e){let t=new Ip(i.i,i.x,i.y),n=new Ip(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xg(i,e,t,n){let s=new Ip(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function bc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ip(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function f_(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ko=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_g(e),yg(n,e);let a=e.length;t.forEach(_g);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,yg(n,t[c]);let o=$x.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function _g(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Sc=class i extends ii{constructor(e=new rl([new Qe(.5,.5),new Qe(-.5,.5),new Qe(-.5,-.5),new Qe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let d=e[o];a(d)}this.setAttribute("position",new li(s,3)),this.setAttribute("uv",new li(r,2)),this.computeVertexNormals();function a(o){let c=[],d=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1,_=t.bevelEnabled!==void 0?t.bevelEnabled:!0,M=t.bevelThickness!==void 0?t.bevelThickness:.2,E=t.bevelSize!==void 0?t.bevelSize:M-.1,P=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,V=t.UVGenerator!==void 0?t.UVGenerator:d_,O,D=!1,oe,$,ee,he;f&&(O=f.getSpacedPoints(u),D=!0,_=!1,oe=f.computeFrenetFrames(u,!1),$=new se,ee=new se,he=new se),_||(y=0,M=0,E=0,P=0);let N=o.extractPoints(d),L=N.shape,K=N.holes;if(!Ko.isClockWise(L)){L=L.reverse();for(let He=0,je=K.length;He<je;He++){let z=K[He];Ko.isClockWise(z)&&(K[He]=z.reverse())}}let ve=Ko.triangulateShape(L,K),Re=L;for(let He=0,je=K.length;He<je;He++){let z=K[He];L=L.concat(z)}function Z(He,je,z){return je||console.error("THREE.ExtrudeGeometry: vec does not exist"),He.clone().addScaledVector(je,z)}let we=L.length,qe=ve.length;function _e(He,je,z){let qt,Ke,Ct,at=He.x-je.x,an=He.y-je.y,wt=z.x-He.x,F=z.y-He.y,A=at*at+an*an,ue=at*F-an*wt;if(Math.abs(ue)>Number.EPSILON){let ye=Math.sqrt(A),Ge=Math.sqrt(wt*wt+F*F),be=je.x-an/ye,Bt=je.y+at/ye,st=z.x-F/Ge,Tt=z.y+wt/Ge,Rn=((st-be)*F-(Tt-Bt)*wt)/(at*F-an*wt);qt=be+at*Rn-He.x,Ke=Bt+an*Rn-He.y;let Ze=qt*qt+Ke*Ke;if(Ze<=2)return new Qe(qt,Ke);Ct=Math.sqrt(Ze/2)}else{let ye=!1;at>Number.EPSILON?wt>Number.EPSILON&&(ye=!0):at<-Number.EPSILON?wt<-Number.EPSILON&&(ye=!0):Math.sign(an)===Math.sign(F)&&(ye=!0),ye?(qt=-an,Ke=at,Ct=Math.sqrt(A)):(qt=at,Ke=an,Ct=Math.sqrt(A/2))}return new Qe(qt/Ct,Ke/Ct)}let nt=[];for(let He=0,je=Re.length,z=je-1,qt=He+1;He<je;He++,z++,qt++)z===je&&(z=0),qt===je&&(qt=0),nt[He]=_e(Re[He],Re[z],Re[qt]);let Ne=[],Rt,zt=nt.concat();for(let He=0,je=K.length;He<je;He++){let z=K[He];Rt=[];for(let qt=0,Ke=z.length,Ct=Ke-1,at=qt+1;qt<Ke;qt++,Ct++,at++)Ct===Ke&&(Ct=0),at===Ke&&(at=0),Rt[qt]=_e(z[qt],z[Ct],z[at]);Ne.push(Rt),zt=zt.concat(Rt)}for(let He=0;He<y;He++){let je=He/y,z=M*Math.cos(je*Math.PI/2),qt=E*Math.sin(je*Math.PI/2)+P;for(let Ke=0,Ct=Re.length;Ke<Ct;Ke++){let at=Z(Re[Ke],nt[Ke],qt);it(at.x,at.y,-z)}for(let Ke=0,Ct=K.length;Ke<Ct;Ke++){let at=K[Ke];Rt=Ne[Ke];for(let an=0,wt=at.length;an<wt;an++){let F=Z(at[an],Rt[an],qt);it(F.x,F.y,-z)}}}let bn=E+P;for(let He=0;He<we;He++){let je=_?Z(L[He],zt[He],bn):L[He];D?(ee.copy(oe.normals[0]).multiplyScalar(je.x),$.copy(oe.binormals[0]).multiplyScalar(je.y),he.copy(O[0]).add(ee).add($),it(he.x,he.y,he.z)):it(je.x,je.y,0)}for(let He=1;He<=u;He++)for(let je=0;je<we;je++){let z=_?Z(L[je],zt[je],bn):L[je];D?(ee.copy(oe.normals[He]).multiplyScalar(z.x),$.copy(oe.binormals[He]).multiplyScalar(z.y),he.copy(O[He]).add(ee).add($),it(he.x,he.y,he.z)):it(z.x,z.y,v/u*He)}for(let He=y-1;He>=0;He--){let je=He/y,z=M*Math.cos(je*Math.PI/2),qt=E*Math.sin(je*Math.PI/2)+P;for(let Ke=0,Ct=Re.length;Ke<Ct;Ke++){let at=Z(Re[Ke],nt[Ke],qt);it(at.x,at.y,v+z)}for(let Ke=0,Ct=K.length;Ke<Ct;Ke++){let at=K[Ke];Rt=Ne[Ke];for(let an=0,wt=at.length;an<wt;an++){let F=Z(at[an],Rt[an],qt);D?it(F.x,F.y+O[u-1].y,O[u-1].x+z):it(F.x,F.y,v+z)}}}Ue(),We();function Ue(){let He=s.length/3;if(_){let je=0,z=we*je;for(let qt=0;qt<qe;qt++){let Ke=ve[qt];Kt(Ke[2]+z,Ke[1]+z,Ke[0]+z)}je=u+y*2,z=we*je;for(let qt=0;qt<qe;qt++){let Ke=ve[qt];Kt(Ke[0]+z,Ke[1]+z,Ke[2]+z)}}else{for(let je=0;je<qe;je++){let z=ve[je];Kt(z[2],z[1],z[0])}for(let je=0;je<qe;je++){let z=ve[je];Kt(z[0]+we*u,z[1]+we*u,z[2]+we*u)}}n.addGroup(He,s.length/3-He,0)}function We(){let He=s.length/3,je=0;Dt(Re,je),je+=Re.length;for(let z=0,qt=K.length;z<qt;z++){let Ke=K[z];Dt(Ke,je),je+=Ke.length}n.addGroup(He,s.length/3-He,1)}function Dt(He,je){let z=He.length;for(;--z>=0;){let qt=z,Ke=z-1;Ke<0&&(Ke=He.length-1);for(let Ct=0,at=u+y*2;Ct<at;Ct++){let an=we*Ct,wt=we*(Ct+1),F=je+qt+an,A=je+Ke+an,ue=je+Ke+wt,ye=je+qt+wt;Yt(F,A,ue,ye)}}}function it(He,je,z){c.push(He),c.push(je),c.push(z)}function Kt(He,je,z){Nt(He),Nt(je),Nt(z);let qt=s.length/3,Ke=V.generateTopUV(n,s,qt-3,qt-2,qt-1);Sn(Ke[0]),Sn(Ke[1]),Sn(Ke[2])}function Yt(He,je,z,qt){Nt(He),Nt(je),Nt(qt),Nt(je),Nt(z),Nt(qt);let Ke=s.length/3,Ct=V.generateSideWallUV(n,s,Ke-6,Ke-3,Ke-2,Ke-1);Sn(Ct[0]),Sn(Ct[1]),Sn(Ct[3]),Sn(Ct[1]),Sn(Ct[2]),Sn(Ct[3])}function Nt(He){s.push(c[He*3+0]),s.push(c[He*3+1]),s.push(c[He*3+2])}function Sn(He){r.push(He.x),r.push(He.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return p_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cp[s.type]().fromJSON(s)),new i(n,e.options)}},d_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],d=e[s*3],u=e[s*3+1];return[new Qe(r,a),new Qe(o,c),new Qe(d,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],d=e[n*3],u=e[n*3+1],v=e[n*3+2],_=e[s*3],M=e[s*3+1],E=e[s*3+2],P=e[r*3],y=e[r*3+1],f=e[r*3+2];return Math.abs(o-u)<Math.abs(a-d)?[new Qe(a,1-c),new Qe(d,1-v),new Qe(_,1-E),new Qe(P,1-f)]:[new Qe(o,1-c),new Qe(u,1-v),new Qe(M,1-E),new Qe(y,1-f)]}};function p_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Rs=class i extends ii{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),d=o+1,u=c+1,v=e/o,_=t/c,M=[],E=[],P=[],y=[];for(let f=0;f<u;f++){let V=f*_-a;for(let O=0;O<d;O++){let D=O*v-r;E.push(D,-V,0),P.push(0,0,1),y.push(O/o),y.push(1-f/c)}}for(let f=0;f<c;f++)for(let V=0;V<o;V++){let O=V+d*f,D=V+d*(f+1),oe=V+1+d*(f+1),$=V+1+d*f;M.push(O,D,$),M.push(D,oe,$)}this.setIndex(M),this.setAttribute("position",new li(E,3)),this.setAttribute("normal",new li(P,3)),this.setAttribute("uv",new li(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var wc=class i extends ii{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),d=0,u=[],v=new se,_=new se,M=[],E=[],P=[],y=[];for(let f=0;f<=n;f++){let V=[],O=f/n,D=0;f===0&&a===0?D=.5/t:f===n&&c===Math.PI&&(D=-.5/t);for(let oe=0;oe<=t;oe++){let $=oe/t;v.x=-e*Math.cos(s+$*r)*Math.sin(a+O*o),v.y=e*Math.cos(a+O*o),v.z=e*Math.sin(s+$*r)*Math.sin(a+O*o),E.push(v.x,v.y,v.z),_.copy(v).normalize(),P.push(_.x,_.y,_.z),y.push($+D,1-O),V.push(d++)}u.push(V)}for(let f=0;f<n;f++)for(let V=0;V<t;V++){let O=u[f][V+1],D=u[f][V],oe=u[f+1][V],$=u[f+1][V+1];(f!==0||a>0)&&M.push(O,D,$),(f!==n-1||c<Math.PI)&&M.push(D,oe,$)}this.setIndex(M),this.setAttribute("position",new li(E,3)),this.setAttribute("normal",new li(P,3)),this.setAttribute("uv",new li(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ec=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var _h=class extends Zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yh=class extends Zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qu(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function m_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var io=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mh=class extends io{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sp,endingEnd:Sp}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wp:r=e,o=2*t-n;break;case Ep:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wp:a=e,c=2*n-t;break;case Ep:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let d=(n-t)*.5,u=this.valueSize;this._weightPrev=d/(t-o),this._weightNext=d/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,u=this._offsetPrev,v=this._offsetNext,_=this._weightPrev,M=this._weightNext,E=(n-t)/(s-t),P=E*E,y=P*E,f=-_*y+2*_*P-_*E,V=(1+_)*y+(-1.5-2*_)*P+(-.5+_)*E+1,O=(-1-M)*y+(1.5+M)*P+.5*E,D=M*y-M*P;for(let oe=0;oe!==o;++oe)r[oe]=f*a[u+oe]+V*a[d+oe]+O*a[c+oe]+D*a[v+oe];return r}},bh=class extends io{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,u=(n-t)/(s-t),v=1-u;for(let _=0;_!==o;++_)r[_]=a[d+_]*v+a[c+_]*u;return r}},Sh=class extends io{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$s=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qu(t,this.TimeBufferType),this.values=Qu(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qu(e.times,Array),values:Qu(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sc:t=this.InterpolantFactoryMethodDiscrete;break;case ih:t=this.InterpolantFactoryMethodLinear;break;case ju:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sc;case this.InterpolantFactoryMethodLinear:return ih;case this.InterpolantFactoryMethodSmooth:return ju}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&m_(s))for(let o=0,c=s.length;o!==c;++o){let d=s[o];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ju,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,d=e[o],u=e[o+1];if(d!==u&&(o!==1||d!==e[0]))if(s)c=!0;else{let v=o*n,_=v-n,M=v+n;for(let E=0;E!==n;++E){let P=t[v+E];if(P!==t[_+E]||P!==t[M+E]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let v=o*n,_=a*n;for(let M=0;M!==n;++M)t[_+M]=t[v+M]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,d=0;d!==n;++d)t[c+d]=t[o+d];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};$s.prototype.TimeBufferType=Float32Array;$s.prototype.ValueBufferType=Float32Array;$s.prototype.DefaultInterpolation=ih;var Aa=class extends $s{constructor(e,t,n){super(e,t,n)}};Aa.prototype.ValueTypeName="bool";Aa.prototype.ValueBufferType=Array;Aa.prototype.DefaultInterpolation=sc;Aa.prototype.InterpolantFactoryMethodLinear=void 0;Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends $s{};wh.prototype.ValueTypeName="color";var Eh=class extends $s{};Eh.prototype.ValueTypeName="number";var Th=class extends io{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),d=e*o;for(let u=d+o;d!==u;d+=4)Ii.slerpFlat(r,0,a,d-o,a,d,c);return r}},Tc=class extends $s{InterpolantFactoryMethodLinear(e){return new Th(this.times,this.values,this.getValueSize(),e)}};Tc.prototype.ValueTypeName="quaternion";Tc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends $s{constructor(e,t,n){super(e,t,n)}};Ra.prototype.ValueTypeName="string";Ra.prototype.ValueBufferType=Array;Ra.prototype.DefaultInterpolation=sc;Ra.prototype.InterpolantFactoryMethodLinear=void 0;Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends $s{};Ah.prototype.ValueTypeName="vector";var Lp={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Rh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,v){return d.push(u,v),this},this.removeHandler=function(u){let v=d.indexOf(u);return v!==-1&&d.splice(v,2),this},this.getHandler=function(u){for(let v=0,_=d.length;v<_;v+=2){let M=d[v],E=d[v+1];if(M.global&&(M.lastIndex=0),M.test(u))return E}return null}}},fv=new Rh,al=class{constructor(e){this.manager=e!==void 0?e:fv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ch=class extends al{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Lp.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Jo("img");function c(){u(),Lp.add(e,this),t&&t(this),r.manager.itemEnd(e)}function d(v){u(),s&&s(v),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",d,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Ac=class extends al{constructor(e){super(e)}load(e,t,n,s){let r=new $i,a=new Ch(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ol=class extends hc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,a=r+d*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ph=class extends cs{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},so=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Mg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Mg(){return performance.now()}var nm="\\[\\]\\.:\\/",g_=new RegExp("["+nm+"]","g"),im="[^"+nm+"]",v_="[^"+nm.replace("\\.","")+"]",x_=/((?:WC+[\/:])*)/.source.replace("WC",im),__=/(WCOD+)?/.source.replace("WCOD",v_),y_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",im),M_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",im),b_=new RegExp("^"+x_+__+y_+M_+"$"),S_=["material","materials","bones","map"],Dp=class{constructor(e,t,n){let s=n||oi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},oi=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g_,"")}static parseTrackName(e){let t=b_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);S_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===d){d=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let a=e[s];if(a===void 0){let d=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oi.Composite=Dp;oi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oi.prototype.GetterByBindingType=[oi.prototype._getValue_direct,oi.prototype._getValue_array,oi.prototype._getValue_arrayElement,oi.prototype._getValue_toArray];oi.prototype.SetterByBindingTypeAndVersioning=[[oi.prototype._setValue_direct,oi.prototype._setValue_direct_setNeedsUpdate,oi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_array,oi.prototype._setValue_array_setNeedsUpdate,oi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_arrayElement,oi.prototype._setValue_arrayElement_setNeedsUpdate,oi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_fromArray,oi.prototype._setValue_fromArray_setNeedsUpdate,oi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gS=new Float32Array(1);var bg=new fi,Rc=class{constructor(e,t,n=0,s=1/0){this.ray=new ja(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Qo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bg),this}intersectObject(e,t=!0,n=[]){return Up(e,this,n,t),n.sort(Sg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Up(e[s],this,n,t);return n.sort(Sg),n}};function Sg(i,e){return i.distance-e.distance}function Up(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Up(r[a],e,t,!0)}}function sm(i,e,t,n){let s=w_(n);switch(t){case Wp:return i*e;case Xp:return i*e;case Zp:return i*e*2;case Yp:return i*e/s.components*s.byteLength;case Jh:return i*e/s.components*s.byteLength;case Kp:return i*e*2/s.components*s.byteLength;case Qh:return i*e*2/s.components*s.byteLength;case qp:return i*e*3/s.components*s.byteLength;case Cs:return i*e*4/s.components*s.byteLength;case jh:return i*e*4/s.components*s.byteLength;case Ic:case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dc:case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tf:case sf:return Math.max(i,16)*Math.max(e,8)/4;case ef:case nf:return Math.max(i,8)*Math.max(e,8)/2;case rf:case af:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case of:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ff:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case df:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _f:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fc:case bf:case Sf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $p:case wf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ef:case Tf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w_(i){switch(i){case Sr:case Hp:return{byteLength:1,components:1};case cl:case Vp:case Ji:return{byteLength:2,components:1};case Kh:case $h:return{byteLength:2,components:4};case Pa:case Yh:case Js:return{byteLength:4,components:1};case Gp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Nv(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function T_(i){let e=new WeakMap;function t(o,c){let d=o.array,u=o.usage,v=d.byteLength,_=i.createBuffer();i.bindBuffer(c,_),i.bufferData(c,d,u),o.onUploadCallback();let M;if(d instanceof Float32Array)M=i.FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?M=i.HALF_FLOAT:M=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)M=i.SHORT;else if(d instanceof Uint32Array)M=i.UNSIGNED_INT;else if(d instanceof Int32Array)M=i.INT;else if(d instanceof Int8Array)M=i.BYTE;else if(d instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:M,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:v}}function n(o,c,d){let u=c.array,v=c.updateRanges;if(i.bindBuffer(d,o),v.length===0)i.bufferSubData(d,0,u);else{v.sort((M,E)=>M.start-E.start);let _=0;for(let M=1;M<v.length;M++){let E=v[_],P=v[M];P.start<=E.start+E.count+1?E.count=Math.max(E.count,P.start+P.count-E.start):(++_,v[_]=P)}v.length=_+1;for(let M=0,E=v.length;M<E;M++){let P=v[M];i.bufferSubData(d,P.start*u.BYTES_PER_ELEMENT,u,P.start,P.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let d=e.get(o);if(d===void 0)e.set(o,t(o,c));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,c),d.version=o.version}}return{get:s,remove:r,update:a}}var A_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R_=`#ifdef USE_ALPHAHASH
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
#endif`,C_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D_=`#ifdef USE_AOMAP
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
#endif`,U_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F_=`#ifdef USE_BATCHING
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
#endif`,N_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k_=`#ifdef USE_IRIDESCENCE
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
#endif`,H_=`#ifdef USE_BUMPMAP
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
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$_=`#define PI 3.141592653589793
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
} // validated`,J_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Q_=`vec3 transformedNormal = objectNormal;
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
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iy="gl_FragColor = linearToOutputTexel( gl_FragColor );",sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ry=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,py=`#ifdef USE_GRADIENTMAP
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
}`,my=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xy=`uniform bool receiveShadow;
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
#endif`,_y=`#ifdef USE_ENVMAP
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
#endif`,yy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,by=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wy=`PhysicalMaterial material;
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
#endif`,Ey=`struct PhysicalMaterial {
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
}`,Ty=`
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
#endif`,Ay=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Py=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ly=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ny=`#if defined( USE_POINTS_UV )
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
#endif`,By=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Oy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ky=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vy=`#ifdef USE_MORPHTARGETS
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
#endif`,Gy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ky=`#ifdef USE_NORMALMAP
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
#endif`,$y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h2=`float getShadowMask() {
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
}`,f2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d2=`#ifdef USE_SKINNING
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
#endif`,p2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m2=`#ifdef USE_SKINNING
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
#endif`,g2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y2=`#ifdef USE_TRANSMISSION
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
#endif`,M2=`#ifdef USE_TRANSMISSION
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A2=`uniform sampler2D t2D;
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
}`,R2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L2=`#include <common>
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
}`,D2=`#if DEPTH_PACKING == 3200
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
}`,U2=`#define DISTANCE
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
}`,F2=`#define DISTANCE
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
}`,N2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O2=`uniform float scale;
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
}`,z2=`uniform vec3 diffuse;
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
}`,k2=`#include <common>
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
}`,H2=`uniform vec3 diffuse;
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
}`,V2=`#define LAMBERT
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
}`,G2=`#define LAMBERT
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
}`,W2=`#define MATCAP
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
}`,q2=`#define MATCAP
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
}`,X2=`#define NORMAL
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
}`,Z2=`#define NORMAL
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
}`,Y2=`#define PHONG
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
}`,K2=`#define PHONG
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
}`,$2=`#define STANDARD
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
}`,J2=`#define STANDARD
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
}`,Q2=`#define TOON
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
}`,j2=`#define TOON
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
}`,eM=`uniform float size;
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
}`,tM=`uniform vec3 diffuse;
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
}`,nM=`#include <common>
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
}`,iM=`uniform vec3 color;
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
}`,sM=`uniform float rotation;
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
}`,rM=`uniform vec3 diffuse;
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
}`,En={alphahash_fragment:A_,alphahash_pars_fragment:R_,alphamap_fragment:C_,alphamap_pars_fragment:P_,alphatest_fragment:I_,alphatest_pars_fragment:L_,aomap_fragment:D_,aomap_pars_fragment:U_,batching_pars_vertex:F_,batching_vertex:N_,begin_vertex:B_,beginnormal_vertex:O_,bsdfs:z_,iridescence_fragment:k_,bumpmap_pars_fragment:H_,clipping_planes_fragment:V_,clipping_planes_pars_fragment:G_,clipping_planes_pars_vertex:W_,clipping_planes_vertex:q_,color_fragment:X_,color_pars_fragment:Z_,color_pars_vertex:Y_,color_vertex:K_,common:$_,cube_uv_reflection_fragment:J_,defaultnormal_vertex:Q_,displacementmap_pars_vertex:j_,displacementmap_vertex:ey,emissivemap_fragment:ty,emissivemap_pars_fragment:ny,colorspace_fragment:iy,colorspace_pars_fragment:sy,envmap_fragment:ry,envmap_common_pars_fragment:ay,envmap_pars_fragment:oy,envmap_pars_vertex:ly,envmap_physical_pars_fragment:_y,envmap_vertex:cy,fog_vertex:uy,fog_pars_vertex:hy,fog_fragment:fy,fog_pars_fragment:dy,gradientmap_pars_fragment:py,lightmap_pars_fragment:my,lights_lambert_fragment:gy,lights_lambert_pars_fragment:vy,lights_pars_begin:xy,lights_toon_fragment:yy,lights_toon_pars_fragment:My,lights_phong_fragment:by,lights_phong_pars_fragment:Sy,lights_physical_fragment:wy,lights_physical_pars_fragment:Ey,lights_fragment_begin:Ty,lights_fragment_maps:Ay,lights_fragment_end:Ry,logdepthbuf_fragment:Cy,logdepthbuf_pars_fragment:Py,logdepthbuf_pars_vertex:Iy,logdepthbuf_vertex:Ly,map_fragment:Dy,map_pars_fragment:Uy,map_particle_fragment:Fy,map_particle_pars_fragment:Ny,metalnessmap_fragment:By,metalnessmap_pars_fragment:Oy,morphinstance_vertex:zy,morphcolor_vertex:ky,morphnormal_vertex:Hy,morphtarget_pars_vertex:Vy,morphtarget_vertex:Gy,normal_fragment_begin:Wy,normal_fragment_maps:qy,normal_pars_fragment:Xy,normal_pars_vertex:Zy,normal_vertex:Yy,normalmap_pars_fragment:Ky,clearcoat_normal_fragment_begin:$y,clearcoat_normal_fragment_maps:Jy,clearcoat_pars_fragment:Qy,iridescence_pars_fragment:jy,opaque_fragment:e2,packing:t2,premultiplied_alpha_fragment:n2,project_vertex:i2,dithering_fragment:s2,dithering_pars_fragment:r2,roughnessmap_fragment:a2,roughnessmap_pars_fragment:o2,shadowmap_pars_fragment:l2,shadowmap_pars_vertex:c2,shadowmap_vertex:u2,shadowmask_pars_fragment:h2,skinbase_vertex:f2,skinning_pars_vertex:d2,skinning_vertex:p2,skinnormal_vertex:m2,specularmap_fragment:g2,specularmap_pars_fragment:v2,tonemapping_fragment:x2,tonemapping_pars_fragment:_2,transmission_fragment:y2,transmission_pars_fragment:M2,uv_pars_fragment:b2,uv_pars_vertex:S2,uv_vertex:w2,worldpos_vertex:E2,background_vert:T2,background_frag:A2,backgroundCube_vert:R2,backgroundCube_frag:C2,cube_vert:P2,cube_frag:I2,depth_vert:L2,depth_frag:D2,distanceRGBA_vert:U2,distanceRGBA_frag:F2,equirect_vert:N2,equirect_frag:B2,linedashed_vert:O2,linedashed_frag:z2,meshbasic_vert:k2,meshbasic_frag:H2,meshlambert_vert:V2,meshlambert_frag:G2,meshmatcap_vert:W2,meshmatcap_frag:q2,meshnormal_vert:X2,meshnormal_frag:Z2,meshphong_vert:Y2,meshphong_frag:K2,meshphysical_vert:$2,meshphysical_frag:J2,meshtoon_vert:Q2,meshtoon_frag:j2,points_vert:eM,points_frag:tM,shadow_vert:nM,shadow_frag:iM,sprite_vert:sM,sprite_frag:rM},_t={common:{diffuse:{value:new mn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mn},alphaMap:{value:null},alphaMapTransform:{value:new Mn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mn}},envmap:{envMap:{value:null},envMapRotation:{value:new Mn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mn},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mn},alphaTest:{value:0},uvTransform:{value:new Mn}},sprite:{diffuse:{value:new mn(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mn},alphaMap:{value:null},alphaMapTransform:{value:new Mn},alphaTest:{value:0}}},wr={basic:{uniforms:hs([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:En.meshbasic_vert,fragmentShader:En.meshbasic_frag},lambert:{uniforms:hs([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new mn(0)}}]),vertexShader:En.meshlambert_vert,fragmentShader:En.meshlambert_frag},phong:{uniforms:hs([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new mn(0)},specular:{value:new mn(1118481)},shininess:{value:30}}]),vertexShader:En.meshphong_vert,fragmentShader:En.meshphong_frag},standard:{uniforms:hs([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new mn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:En.meshphysical_vert,fragmentShader:En.meshphysical_frag},toon:{uniforms:hs([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new mn(0)}}]),vertexShader:En.meshtoon_vert,fragmentShader:En.meshtoon_frag},matcap:{uniforms:hs([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:En.meshmatcap_vert,fragmentShader:En.meshmatcap_frag},points:{uniforms:hs([_t.points,_t.fog]),vertexShader:En.points_vert,fragmentShader:En.points_frag},dashed:{uniforms:hs([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:En.linedashed_vert,fragmentShader:En.linedashed_frag},depth:{uniforms:hs([_t.common,_t.displacementmap]),vertexShader:En.depth_vert,fragmentShader:En.depth_frag},normal:{uniforms:hs([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:En.meshnormal_vert,fragmentShader:En.meshnormal_frag},sprite:{uniforms:hs([_t.sprite,_t.fog]),vertexShader:En.sprite_vert,fragmentShader:En.sprite_frag},background:{uniforms:{uvTransform:{value:new Mn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:En.background_vert,fragmentShader:En.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mn}},vertexShader:En.backgroundCube_vert,fragmentShader:En.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:En.cube_vert,fragmentShader:En.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:En.equirect_vert,fragmentShader:En.equirect_frag},distanceRGBA:{uniforms:hs([_t.common,_t.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:En.distanceRGBA_vert,fragmentShader:En.distanceRGBA_frag},shadow:{uniforms:hs([_t.lights,_t.fog,{color:{value:new mn(0)},opacity:{value:1}}]),vertexShader:En.shadow_vert,fragmentShader:En.shadow_frag}};wr.physical={uniforms:hs([wr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mn},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mn},sheen:{value:0},sheenColor:{value:new mn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mn},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mn},attenuationDistance:{value:0},attenuationColor:{value:new mn(0)},specularColor:{value:new mn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mn},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mn}}]),vertexShader:En.meshphysical_vert,fragmentShader:En.meshphysical_frag};var Rf={r:0,b:0,g:0},uo=new Ks,aM=new fi;function oM(i,e,t,n,s,r,a){let o=new mn(0),c=r===!0?0:1,d,u,v=null,_=0,M=null;function E(O){let D=O.isScene===!0?O.background:null;return D&&D.isTexture&&(D=(O.backgroundBlurriness>0?t:e).get(D)),D}function P(O){let D=!1,oe=E(O);oe===null?f(o,c):oe&&oe.isColor&&(f(oe,1),D=!0);let $=i.xr.getEnvironmentBlendMode();$==="additive"?n.buffers.color.setClear(0,0,0,1,a):$==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||D)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(O,D){let oe=E(D);oe&&(oe.isCubeTexture||oe.mapping===Cc)?(u===void 0&&(u=new Wn(new jo(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:co(wr.backgroundCube.uniforms),vertexShader:wr.backgroundCube.vertexShader,fragmentShader:wr.backgroundCube.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function($,ee,he){this.matrixWorld.copyPosition(he.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),uo.copy(D.backgroundRotation),uo.x*=-1,uo.y*=-1,uo.z*=-1,oe.isCubeTexture&&oe.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),u.material.uniforms.envMap.value=oe,u.material.uniforms.flipEnvMap.value=oe.isCubeTexture&&oe.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(aM.makeRotationFromEuler(uo)),u.material.toneMapped=zn.getTransfer(oe.colorSpace)!==Yn,(v!==oe||_!==oe.version||M!==i.toneMapping)&&(u.material.needsUpdate=!0,v=oe,_=oe.version,M=i.toneMapping),u.layers.enableAll(),O.unshift(u,u.geometry,u.material,0,0,null)):oe&&oe.isTexture&&(d===void 0&&(d=new Wn(new Rs(2,2),new gn({name:"BackgroundMaterial",uniforms:co(wr.background.uniforms),vertexShader:wr.background.vertexShader,fragmentShader:wr.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=oe,d.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,d.material.toneMapped=zn.getTransfer(oe.colorSpace)!==Yn,oe.matrixAutoUpdate===!0&&oe.updateMatrix(),d.material.uniforms.uvTransform.value.copy(oe.matrix),(v!==oe||_!==oe.version||M!==i.toneMapping)&&(d.material.needsUpdate=!0,v=oe,_=oe.version,M=i.toneMapping),d.layers.enableAll(),O.unshift(d,d.geometry,d.material,0,0,null))}function f(O,D){O.getRGB(Rf,em(i)),n.buffers.color.setClear(Rf.r,Rf.g,Rf.b,D,a)}function V(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),d!==void 0&&(d.geometry.dispose(),d.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(O,D=1){o.set(O),c=D,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(O){c=O,f(o,c)},render:P,addToRenderList:y,dispose:V}}function lM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=_(null),r=s,a=!1;function o(L,K,Fe,ve,Re){let Z=!1,we=v(ve,Fe,K);r!==we&&(r=we,d(r.object)),Z=M(L,ve,Fe,Re),Z&&E(L,ve,Fe,Re),Re!==null&&e.update(Re,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,D(L,K,Fe,ve),Re!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Re).buffer))}function c(){return i.createVertexArray()}function d(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function v(L,K,Fe){let ve=Fe.wireframe===!0,Re=n[L.id];Re===void 0&&(Re={},n[L.id]=Re);let Z=Re[K.id];Z===void 0&&(Z={},Re[K.id]=Z);let we=Z[ve];return we===void 0&&(we=_(c()),Z[ve]=we),we}function _(L){let K=[],Fe=[],ve=[];for(let Re=0;Re<t;Re++)K[Re]=0,Fe[Re]=0,ve[Re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:Fe,attributeDivisors:ve,object:L,attributes:{},index:null}}function M(L,K,Fe,ve){let Re=r.attributes,Z=K.attributes,we=0,qe=Fe.getAttributes();for(let _e in qe)if(qe[_e].location>=0){let Ne=Re[_e],Rt=Z[_e];if(Rt===void 0&&(_e==="instanceMatrix"&&L.instanceMatrix&&(Rt=L.instanceMatrix),_e==="instanceColor"&&L.instanceColor&&(Rt=L.instanceColor)),Ne===void 0||Ne.attribute!==Rt||Rt&&Ne.data!==Rt.data)return!0;we++}return r.attributesNum!==we||r.index!==ve}function E(L,K,Fe,ve){let Re={},Z=K.attributes,we=0,qe=Fe.getAttributes();for(let _e in qe)if(qe[_e].location>=0){let Ne=Z[_e];Ne===void 0&&(_e==="instanceMatrix"&&L.instanceMatrix&&(Ne=L.instanceMatrix),_e==="instanceColor"&&L.instanceColor&&(Ne=L.instanceColor));let Rt={};Rt.attribute=Ne,Ne&&Ne.data&&(Rt.data=Ne.data),Re[_e]=Rt,we++}r.attributes=Re,r.attributesNum=we,r.index=ve}function P(){let L=r.newAttributes;for(let K=0,Fe=L.length;K<Fe;K++)L[K]=0}function y(L){f(L,0)}function f(L,K){let Fe=r.newAttributes,ve=r.enabledAttributes,Re=r.attributeDivisors;Fe[L]=1,ve[L]===0&&(i.enableVertexAttribArray(L),ve[L]=1),Re[L]!==K&&(i.vertexAttribDivisor(L,K),Re[L]=K)}function V(){let L=r.newAttributes,K=r.enabledAttributes;for(let Fe=0,ve=K.length;Fe<ve;Fe++)K[Fe]!==L[Fe]&&(i.disableVertexAttribArray(Fe),K[Fe]=0)}function O(L,K,Fe,ve,Re,Z,we){we===!0?i.vertexAttribIPointer(L,K,Fe,Re,Z):i.vertexAttribPointer(L,K,Fe,ve,Re,Z)}function D(L,K,Fe,ve){P();let Re=ve.attributes,Z=Fe.getAttributes(),we=K.defaultAttributeValues;for(let qe in Z){let _e=Z[qe];if(_e.location>=0){let nt=Re[qe];if(nt===void 0&&(qe==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),qe==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor)),nt!==void 0){let Ne=nt.normalized,Rt=nt.itemSize,zt=e.get(nt);if(zt===void 0)continue;let bn=zt.buffer,Ue=zt.type,We=zt.bytesPerElement,Dt=Ue===i.INT||Ue===i.UNSIGNED_INT||nt.gpuType===Yh;if(nt.isInterleavedBufferAttribute){let it=nt.data,Kt=it.stride,Yt=nt.offset;if(it.isInstancedInterleavedBuffer){for(let Nt=0;Nt<_e.locationSize;Nt++)f(_e.location+Nt,it.meshPerAttribute);L.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Nt=0;Nt<_e.locationSize;Nt++)y(_e.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,bn);for(let Nt=0;Nt<_e.locationSize;Nt++)O(_e.location+Nt,Rt/_e.locationSize,Ue,Ne,Kt*We,(Yt+Rt/_e.locationSize*Nt)*We,Dt)}else{if(nt.isInstancedBufferAttribute){for(let it=0;it<_e.locationSize;it++)f(_e.location+it,nt.meshPerAttribute);L.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let it=0;it<_e.locationSize;it++)y(_e.location+it);i.bindBuffer(i.ARRAY_BUFFER,bn);for(let it=0;it<_e.locationSize;it++)O(_e.location+it,Rt/_e.locationSize,Ue,Ne,Rt*We,Rt/_e.locationSize*it*We,Dt)}}else if(we!==void 0){let Ne=we[qe];if(Ne!==void 0)switch(Ne.length){case 2:i.vertexAttrib2fv(_e.location,Ne);break;case 3:i.vertexAttrib3fv(_e.location,Ne);break;case 4:i.vertexAttrib4fv(_e.location,Ne);break;default:i.vertexAttrib1fv(_e.location,Ne)}}}}V()}function oe(){he();for(let L in n){let K=n[L];for(let Fe in K){let ve=K[Fe];for(let Re in ve)u(ve[Re].object),delete ve[Re];delete K[Fe]}delete n[L]}}function $(L){if(n[L.id]===void 0)return;let K=n[L.id];for(let Fe in K){let ve=K[Fe];for(let Re in ve)u(ve[Re].object),delete ve[Re];delete K[Fe]}delete n[L.id]}function ee(L){for(let K in n){let Fe=n[K];if(Fe[L.id]===void 0)continue;let ve=Fe[L.id];for(let Re in ve)u(ve[Re].object),delete ve[Re];delete Fe[L.id]}}function he(){N(),a=!0,r!==s&&(r=s,d(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:he,resetDefaultState:N,dispose:oe,releaseStatesOfGeometry:$,releaseStatesOfProgram:ee,initAttributes:P,enableAttribute:y,disableUnusedAttributes:V}}function cM(i,e,t){let n;function s(d){n=d}function r(d,u){i.drawArrays(n,d,u),t.update(u,n,1)}function a(d,u,v){v!==0&&(i.drawArraysInstanced(n,d,u,v),t.update(u,n,v))}function o(d,u,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,u,0,v);let M=0;for(let E=0;E<v;E++)M+=u[E];t.update(M,n,1)}function c(d,u,v,_){if(v===0)return;let M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<d.length;E++)a(d[E],u[E],_[E]);else{M.multiDrawArraysInstancedWEBGL(n,d,0,u,0,_,0,v);let E=0;for(let P=0;P<v;P++)E+=u[P]*_[P];t.update(E,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function uM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let ee=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(ee.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(ee){return!(ee!==Cs&&n.convert(ee)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(ee){let he=ee===Ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(ee!==Sr&&n.convert(ee)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&ee!==Js&&!he)}function c(ee){if(ee==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";ee="mediump"}return ee==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);let v=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),V=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),O=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),oe=E>0,$=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:v,reverseDepthBuffer:_,maxTextures:M,maxVertexTextures:E,maxTextureSize:P,maxCubemapSize:y,maxAttributes:f,maxVertexUniforms:V,maxVaryings:O,maxFragmentUniforms:D,vertexTextures:oe,maxSamples:$}}function hM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ys,o=new Mn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){let M=v.length!==0||_||n!==0||s;return s=_,n=v.length,M},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,_){t=u(v,_,0)},this.setState=function(v,_,M){let E=v.clippingPlanes,P=v.clipIntersection,y=v.clipShadows,f=i.get(v);if(!s||E===null||E.length===0||r&&!y)r?u(null):d();else{let V=r?0:n,O=V*4,D=f.clippingState||null;c.value=D,D=u(E,_,O,M);for(let oe=0;oe!==O;++oe)D[oe]=t[oe];f.clippingState=D,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=V}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(v,_,M,E){let P=v!==null?v.length:0,y=null;if(P!==0){if(y=c.value,E!==!0||y===null){let f=M+P*4,V=_.matrixWorldInverse;o.getNormalMatrix(V),(y===null||y.length<f)&&(y=new Float32Array(f));for(let O=0,D=M;O!==P;++O,D+=4)a.copy(v[O]).applyMatrix4(V,o),a.normal.toArray(y,D),y[D+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=P,e.numIntersection=0,y}}function fM(i){let e=new WeakMap;function t(a,o){return o===qh?a.mapping=ro:o===Xh&&(a.mapping=ao),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===qh||o===Xh)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let d=new tl(c.height);return d.fromEquirectangularTexture(i,a),e.set(a,d),a.addEventListener("dispose",s),t(d.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var fl=4,dv=[.125,.215,.35,.446,.526,.582],po=20,rm=new ol,pv=new mn,am=null,om=0,lm=0,cm=!1,fo=(1+Math.sqrt(5))/2,hl=1/fo,mv=[new se(-fo,hl,0),new se(fo,hl,0),new se(-hl,0,fo),new se(hl,0,fo),new se(0,fo,-hl),new se(0,fo,hl),new se(-1,1,-1),new se(1,1,-1),new se(-1,1,1),new se(1,1,1)],If=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){am=this._renderer.getRenderTarget(),om=this._renderer.getActiveCubeFace(),lm=this._renderer.getActiveMipmapLevel(),cm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(am,om,lm),this._renderer.xr.enabled=cm,e.scissorTest=!1,Cf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ro||e.mapping===ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),am=this._renderer.getRenderTarget(),om=this._renderer.getActiveCubeFace(),lm=this._renderer.getActiveMipmapLevel(),cm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:Ji,format:Cs,colorSpace:Qa,depthBuffer:!1},s=gv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gv(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dM(r)),this._blurMaterial=pM(r,e,t)}return s}_compileMaterial(e){let t=new Wn(this._lodPlanes[0],e);this._renderer.compile(t,rm)}_sceneToCubeUV(e,t,n,s){let o=new cs(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,v=u.autoClear,_=u.toneMapping;u.getClearColor(pv),u.toneMapping=ur,u.autoClear=!1;let M=new eo({name:"PMREM.Background",side:Bi,depthWrite:!1,depthTest:!1}),E=new Wn(new jo,M),P=!1,y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,P=!0):(M.color.copy(pv),P=!0);for(let f=0;f<6;f++){let V=f%3;V===0?(o.up.set(0,c[f],0),o.lookAt(d[f],0,0)):V===1?(o.up.set(0,0,c[f]),o.lookAt(0,d[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,d[f]));let O=this._cubeSize;Cf(s,V*O,f>2?O:0,O,O),u.setRenderTarget(s),P&&u.render(E,o),u.render(e,o)}E.geometry.dispose(),E.material.dispose(),u.toneMapping=_,u.autoClear=v,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ro||e.mapping===ao;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vv());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Wn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Cf(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,rm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=mv[(s-r-1)%mv.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,v=new Wn(this._lodPlanes[s],d),_=d.uniforms,M=this._sizeLods[n]-1,E=isFinite(r)?Math.PI/(2*M):2*Math.PI/(2*po-1),P=r/E,y=isFinite(r)?1+Math.floor(u*P):po;y>po&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${po}`);let f=[],V=0;for(let ee=0;ee<po;++ee){let he=ee/P,N=Math.exp(-he*he/2);f.push(N),ee===0?V+=N:ee<y&&(V+=2*N)}for(let ee=0;ee<f.length;ee++)f[ee]=f[ee]/V;_.envMap.value=e.texture,_.samples.value=y,_.weights.value=f,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:O}=this;_.dTheta.value=E,_.mipInt.value=O-n;let D=this._sizeLods[s],oe=3*D*(s>O-fl?s-O+fl:0),$=4*(this._cubeSize-D);Cf(t,oe,$,3*D,2*D),c.setRenderTarget(t),c.render(v,rm)}};function dM(i){let e=[],t=[],n=[],s=i,r=i-fl+1+dv.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-fl?c=dv[a-i+fl-1]:a===0&&(c=0),n.push(c);let d=1/(o-2),u=-d,v=1+d,_=[u,u,v,u,v,v,u,u,v,v,u,v],M=6,E=6,P=3,y=2,f=1,V=new Float32Array(P*E*M),O=new Float32Array(y*E*M),D=new Float32Array(f*E*M);for(let $=0;$<M;$++){let ee=$%3*2/3-1,he=$>2?0:-1,N=[ee,he,0,ee+2/3,he,0,ee+2/3,he+1,0,ee,he,0,ee+2/3,he+1,0,ee,he+1,0];V.set(N,P*E*$),O.set(_,y*E*$);let L=[$,$,$,$,$,$];D.set(L,f*E*$)}let oe=new ii;oe.setAttribute("position",new sn(V,P)),oe.setAttribute("uv",new sn(O,y)),oe.setAttribute("faceIndex",new sn(D,f)),e.push(oe),s>fl&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gv(i,e,t){let n=new bi(i,e,t);return n.texture.mapping=Cc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cf(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function pM(i,e,t){let n=new Float32Array(po),s=new se(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:po,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_m(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function vv(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_m(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function xv(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_m(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function _m(){return`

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
	`}function mM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,d=c===qh||c===Xh,u=c===ro||c===ao;if(d||u){let v=e.get(o),_=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return t===null&&(t=new If(i)),v=d?t.fromEquirectangular(o,v):t.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),v.texture;if(v!==void 0)return v.texture;{let M=o.image;return d&&M&&M.height>0||u&&M&&s(M)?(t===null&&(t=new If(i)),v=d?t.fromEquirectangular(o):t.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),o.addEventListener("dispose",r),v.texture):null}}}return o}function s(o){let c=0,d=6;for(let u=0;u<d;u++)o[u]!==void 0&&c++;return c===d}function r(o){let c=o.target;c.removeEventListener("dispose",r);let d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function gM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&lo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vM(i,e,t,n){let s={},r=new WeakMap;function a(v){let _=v.target;_.index!==null&&e.remove(_.index);for(let E in _.attributes)e.remove(_.attributes[E]);_.removeEventListener("dispose",a),delete s[_.id];let M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(v,_){return s[_.id]===!0||(_.addEventListener("dispose",a),s[_.id]=!0,t.memory.geometries++),_}function c(v){let _=v.attributes;for(let M in _)e.update(_[M],i.ARRAY_BUFFER)}function d(v){let _=[],M=v.index,E=v.attributes.position,P=0;if(M!==null){let V=M.array;P=M.version;for(let O=0,D=V.length;O<D;O+=3){let oe=V[O+0],$=V[O+1],ee=V[O+2];_.push(oe,$,$,ee,ee,oe)}}else if(E!==void 0){let V=E.array;P=E.version;for(let O=0,D=V.length/3-1;O<D;O+=3){let oe=O+0,$=O+1,ee=O+2;_.push(oe,$,$,ee,ee,oe)}}else return;let y=new(jp(_)?uc:cc)(_,1);y.version=P;let f=r.get(v);f&&e.remove(f),r.set(v,y)}function u(v){let _=r.get(v);if(_){let M=v.index;M!==null&&_.version<M.version&&d(v)}else d(v);return r.get(v)}return{get:o,update:c,getWireframeAttribute:u}}function xM(i,e,t){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function c(_,M){i.drawElements(n,M,r,_*a),t.update(M,n,1)}function d(_,M,E){E!==0&&(i.drawElementsInstanced(n,M,r,_*a,E),t.update(M,n,E))}function u(_,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,M,0,r,_,0,E);let y=0;for(let f=0;f<E;f++)y+=M[f];t.update(y,n,1)}function v(_,M,E,P){if(E===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let f=0;f<_.length;f++)d(_[f]/a,M[f],P[f]);else{y.multiDrawElementsInstancedWEBGL(n,M,0,r,_,0,P,0,E);let f=0;for(let V=0;V<E;V++)f+=M[V]*P[V];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=v}function _M(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yM(i,e,t){let n=new WeakMap,s=new Jn;function r(a,o,c){let d=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=u!==void 0?u.length:0,_=n.get(o);if(_===void 0||_.count!==v){let N=function(){ee.dispose(),n.delete(o),o.removeEventListener("dispose",N)};_!==void 0&&_.texture.dispose();let M=o.morphAttributes.position!==void 0,E=o.morphAttributes.normal!==void 0,P=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],V=o.morphAttributes.color||[],O=0;M===!0&&(O=1),E===!0&&(O=2),P===!0&&(O=3);let D=o.attributes.position.count*O,oe=1;D>e.maxTextureSize&&(oe=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let $=new Float32Array(D*oe*4*v),ee=new lc($,D,oe,v);ee.type=Js,ee.needsUpdate=!0;let he=O*4;for(let L=0;L<v;L++){let K=y[L],Fe=f[L],ve=V[L],Re=D*oe*4*L;for(let Z=0;Z<K.count;Z++){let we=Z*he;M===!0&&(s.fromBufferAttribute(K,Z),$[Re+we+0]=s.x,$[Re+we+1]=s.y,$[Re+we+2]=s.z,$[Re+we+3]=0),E===!0&&(s.fromBufferAttribute(Fe,Z),$[Re+we+4]=s.x,$[Re+we+5]=s.y,$[Re+we+6]=s.z,$[Re+we+7]=0),P===!0&&(s.fromBufferAttribute(ve,Z),$[Re+we+8]=s.x,$[Re+we+9]=s.y,$[Re+we+10]=s.z,$[Re+we+11]=ve.itemSize===4?s.w:1)}}_={count:v,texture:ee,size:new Qe(D,oe)},n.set(o,_),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let M=0;for(let P=0;P<d.length;P++)M+=d[P];let E=o.morphTargetsRelative?1:1-M;c.getUniforms().setValue(i,"morphTargetBaseInfluence",E),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:r}}function MM(i,e,t,n){let s=new WeakMap;function r(c){let d=n.render.frame,u=c.geometry,v=e.get(c,u);if(s.get(v)!==d&&(e.update(v),s.set(v,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){let _=c.skeleton;s.get(_)!==d&&(_.update(),s.set(_,d))}return v}function a(){s=new WeakMap}function o(c){let d=c.target;d.removeEventListener("dispose",o),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:a}}var Bv=new $i,_v=new pc(1,1),Ov=new lc,zv=new oh,kv=new fc,yv=[],Mv=[],bv=new Float32Array(16),Sv=new Float32Array(9),wv=new Float32Array(4);function pl(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yv[s];if(r===void 0&&(r=new Float32Array(s),yv[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function zi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ki(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Df(i,e){let t=Mv[e];t===void 0&&(t=new Int32Array(e),Mv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zi(t,e))return;i.uniform2fv(this.addr,e),ki(t,e)}}function wM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zi(t,e))return;i.uniform3fv(this.addr,e),ki(t,e)}}function EM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zi(t,e))return;i.uniform4fv(this.addr,e),ki(t,e)}}function TM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ki(t,e)}else{if(zi(t,n))return;wv.set(n),i.uniformMatrix2fv(this.addr,!1,wv),ki(t,n)}}function AM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ki(t,e)}else{if(zi(t,n))return;Sv.set(n),i.uniformMatrix3fv(this.addr,!1,Sv),ki(t,n)}}function RM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ki(t,e)}else{if(zi(t,n))return;bv.set(n),i.uniformMatrix4fv(this.addr,!1,bv),ki(t,n)}}function CM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zi(t,e))return;i.uniform2iv(this.addr,e),ki(t,e)}}function IM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zi(t,e))return;i.uniform3iv(this.addr,e),ki(t,e)}}function LM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zi(t,e))return;i.uniform4iv(this.addr,e),ki(t,e)}}function DM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zi(t,e))return;i.uniform2uiv(this.addr,e),ki(t,e)}}function FM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zi(t,e))return;i.uniform3uiv(this.addr,e),ki(t,e)}}function NM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zi(t,e))return;i.uniform4uiv(this.addr,e),ki(t,e)}}function BM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_v.compareFunction=Jp,r=_v):r=Bv,t.setTexture2D(e||r,s)}function OM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zv,s)}function zM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||kv,s)}function kM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ov,s)}function HM(i){switch(i){case 5126:return bM;case 35664:return SM;case 35665:return wM;case 35666:return EM;case 35674:return TM;case 35675:return AM;case 35676:return RM;case 5124:case 35670:return CM;case 35667:case 35671:return PM;case 35668:case 35672:return IM;case 35669:case 35673:return LM;case 5125:return DM;case 36294:return UM;case 36295:return FM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return kM}}function VM(i,e){i.uniform1fv(this.addr,e)}function GM(i,e){let t=pl(e,this.size,2);i.uniform2fv(this.addr,t)}function WM(i,e){let t=pl(e,this.size,3);i.uniform3fv(this.addr,t)}function qM(i,e){let t=pl(e,this.size,4);i.uniform4fv(this.addr,t)}function XM(i,e){let t=pl(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ZM(i,e){let t=pl(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function YM(i,e){let t=pl(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function KM(i,e){i.uniform1iv(this.addr,e)}function $M(i,e){i.uniform2iv(this.addr,e)}function JM(i,e){i.uniform3iv(this.addr,e)}function QM(i,e){i.uniform4iv(this.addr,e)}function jM(i,e){i.uniform1uiv(this.addr,e)}function eb(i,e){i.uniform2uiv(this.addr,e)}function tb(i,e){i.uniform3uiv(this.addr,e)}function nb(i,e){i.uniform4uiv(this.addr,e)}function ib(i,e,t){let n=this.cache,s=e.length,r=Df(t,s);zi(n,r)||(i.uniform1iv(this.addr,r),ki(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Bv,r[a])}function sb(i,e,t){let n=this.cache,s=e.length,r=Df(t,s);zi(n,r)||(i.uniform1iv(this.addr,r),ki(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zv,r[a])}function rb(i,e,t){let n=this.cache,s=e.length,r=Df(t,s);zi(n,r)||(i.uniform1iv(this.addr,r),ki(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||kv,r[a])}function ab(i,e,t){let n=this.cache,s=e.length,r=Df(t,s);zi(n,r)||(i.uniform1iv(this.addr,r),ki(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ov,r[a])}function ob(i){switch(i){case 5126:return VM;case 35664:return GM;case 35665:return WM;case 35666:return qM;case 35674:return XM;case 35675:return ZM;case 35676:return YM;case 5124:case 35670:return KM;case 35667:case 35671:return $M;case 35668:case 35672:return JM;case 35669:case 35673:return QM;case 5125:return jM;case 36294:return eb;case 36295:return tb;case 36296:return nb;case 35678:case 36198:case 36298:case 36306:case 35682:return ib;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return rb;case 36289:case 36303:case 36311:case 36292:return ab}}var hm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=HM(t.type)}},fm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ob(t.type)}},dm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},um=/(\w+)(\])?(\[|\.)?/g;function Ev(i,e){i.seq.push(e),i.map[e.id]=e}function lb(i,e,t){let n=i.name,s=n.length;for(um.lastIndex=0;;){let r=um.exec(n),a=um.lastIndex,o=r[1],c=r[2]==="]",d=r[3];if(c&&(o=o|0),d===void 0||d==="["&&a+2===s){Ev(t,d===void 0?new hm(o,i,e):new fm(o,i,e));break}else{let v=t.map[o];v===void 0&&(v=new dm(o),Ev(t,v)),t=v}}}var dl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);lb(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Tv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cb=37297,ub=0;function hb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Av=new Mn;function fb(i){zn._getMatrix(Av,zn.workingColorSpace,i);let e=`mat3( ${Av.elements.map(t=>t.toFixed(4))} )`;switch(zn.getTransfer(i)){case rc:return[e,"LinearTransferOETF"];case Yn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+hb(i.getShaderSource(e),a)}else return s}function db(i,e){let t=fb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function pb(i,e){let t;switch(e){case kh:t="Linear";break;case Hh:t="Reinhard";break;case Vh:t="Cineon";break;case Gh:t="ACESFilmic";break;case Wh:t="AgX";break;case ll:t="Neutral";break;case qg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pf=new se;function mb(){zn.getLuminanceCoefficients(Pf);let i=Pf.x.toFixed(4),e=Pf.y.toFixed(4),t=Pf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nc).join(`
`)}function vb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Nc(i){return i!==""}function Cv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _b=/^[ \t]*#include +<([\w\d./]+)>/gm;function pm(i){return i.replace(_b,Mb)}var yb=new Map;function Mb(i,e){let t=En[e];if(t===void 0){let n=yb.get(e);if(n!==void 0)t=En[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pm(t)}var bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iv(i){return i.replace(bb,Sb)}function Sb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function wb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Np?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tg?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===br&&(e="SHADOWMAP_TYPE_VSM"),e}function Eb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ro:case ao:e="ENVMAP_TYPE_CUBE";break;case Cc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tb(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ao&&(e="ENVMAP_MODE_REFRACTION"),e}function Ab(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zp:e="ENVMAP_BLENDING_MULTIPLY";break;case Gg:e="ENVMAP_BLENDING_MIX";break;case Wg:e="ENVMAP_BLENDING_ADD";break}return e}function Rb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Cb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=wb(t),d=Eb(t),u=Tb(t),v=Ab(t),_=Rb(t),M=gb(t),E=vb(r),P=s.createProgram(),y,f,V=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Nc).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Nc).join(`
`),f.length>0&&(f+=`
`)):(y=[Lv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nc).join(`
`),f=[Lv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ur?"#define TONE_MAPPING":"",t.toneMapping!==ur?En.tonemapping_pars_fragment:"",t.toneMapping!==ur?pb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",En.colorspace_pars_fragment,db("linearToOutputTexel",t.outputColorSpace),mb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nc).join(`
`)),a=pm(a),a=Cv(a,t),a=Pv(a,t),o=pm(o),o=Cv(o,t),o=Pv(o,t),a=Iv(a),o=Iv(o),t.isRawShaderMaterial!==!0&&(V=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===Qp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let O=V+y+a,D=V+f+o,oe=Tv(s,s.VERTEX_SHADER,O),$=Tv(s,s.FRAGMENT_SHADER,D);s.attachShader(P,oe),s.attachShader(P,$),t.index0AttributeName!==void 0?s.bindAttribLocation(P,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(P,0,"position"),s.linkProgram(P);function ee(K){if(i.debug.checkShaderErrors){let Fe=s.getProgramInfoLog(P).trim(),ve=s.getShaderInfoLog(oe).trim(),Re=s.getShaderInfoLog($).trim(),Z=!0,we=!0;if(s.getProgramParameter(P,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,P,oe,$);else{let qe=Rv(s,oe,"vertex"),_e=Rv(s,$,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(P,s.VALIDATE_STATUS)+`

Material Name: `+K.name+`
Material Type: `+K.type+`

Program Info Log: `+Fe+`
`+qe+`
`+_e)}else Fe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Fe):(ve===""||Re==="")&&(we=!1);we&&(K.diagnostics={runnable:Z,programLog:Fe,vertexShader:{log:ve,prefix:y},fragmentShader:{log:Re,prefix:f}})}s.deleteShader(oe),s.deleteShader($),he=new dl(s,P),N=xb(s,P)}let he;this.getUniforms=function(){return he===void 0&&ee(this),he};let N;this.getAttributes=function(){return N===void 0&&ee(this),N};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(P,cb)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(P),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ub++,this.cacheKey=e,this.usedTimes=1,this.program=P,this.vertexShader=oe,this.fragmentShader=$,this}var Pb=0,mm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gm(e),t.set(e,n)),n}},gm=class{constructor(e){this.id=Pb++,this.code=e,this.usedTimes=0}};function Ib(i,e,t,n,s,r,a){let o=new Qo,c=new mm,d=new Set,u=[],v=s.logarithmicDepthBuffer,_=s.vertexTextures,M=s.precision,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function P(N){return d.add(N),N===0?"uv":`uv${N}`}function y(N,L,K,Fe,ve){let Re=Fe.fog,Z=ve.geometry,we=N.isMeshStandardMaterial?Fe.environment:null,qe=(N.isMeshStandardMaterial?t:e).get(N.envMap||we),_e=qe&&qe.mapping===Cc?qe.image.height:null,nt=E[N.type];N.precision!==null&&(M=s.getMaxPrecision(N.precision),M!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",M,"instead."));let Ne=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Rt=Ne!==void 0?Ne.length:0,zt=0;Z.morphAttributes.position!==void 0&&(zt=1),Z.morphAttributes.normal!==void 0&&(zt=2),Z.morphAttributes.color!==void 0&&(zt=3);let bn,Ue,We,Dt;if(nt){let It=wr[nt];bn=It.vertexShader,Ue=It.fragmentShader}else bn=N.vertexShader,Ue=N.fragmentShader,c.update(N),We=c.getVertexShaderID(N),Dt=c.getFragmentShaderID(N);let it=i.getRenderTarget(),Kt=i.state.buffers.depth.getReversed(),Yt=ve.isInstancedMesh===!0,Nt=ve.isBatchedMesh===!0,Sn=!!N.map,He=!!N.matcap,je=!!qe,z=!!N.aoMap,qt=!!N.lightMap,Ke=!!N.bumpMap,Ct=!!N.normalMap,at=!!N.displacementMap,an=!!N.emissiveMap,wt=!!N.metalnessMap,F=!!N.roughnessMap,A=N.anisotropy>0,ue=N.clearcoat>0,ye=N.dispersion>0,Ge=N.iridescence>0,be=N.sheen>0,Bt=N.transmission>0,st=A&&!!N.anisotropyMap,Tt=ue&&!!N.clearcoatMap,Rn=ue&&!!N.clearcoatNormalMap,Ze=ue&&!!N.clearcoatRoughnessMap,gt=Ge&&!!N.iridescenceMap,nn=Ge&&!!N.iridescenceThicknessMap,ln=be&&!!N.sheenColorMap,Pt=be&&!!N.sheenRoughnessMap,cn=!!N.specularMap,un=!!N.specularColorMap,Cn=!!N.specularIntensityMap,ne=Bt&&!!N.transmissionMap,vt=Bt&&!!N.thicknessMap,Ee=!!N.gradientMap,ke=!!N.alphaMap,ct=N.alphaTest>0,bt=!!N.alphaHash,dn=!!N.extensions,On=ur;N.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(On=i.toneMapping);let Qn={shaderID:nt,shaderType:N.type,shaderName:N.name,vertexShader:bn,fragmentShader:Ue,defines:N.defines,customVertexShaderID:We,customFragmentShaderID:Dt,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:M,batching:Nt,batchingColor:Nt&&ve._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&ve.instanceColor!==null,instancingMorph:Yt&&ve.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Qa,alphaToCoverage:!!N.alphaToCoverage,map:Sn,matcap:He,envMap:je,envMapMode:je&&qe.mapping,envMapCubeUVHeight:_e,aoMap:z,lightMap:qt,bumpMap:Ke,normalMap:Ct,displacementMap:_&&at,emissiveMap:an,normalMapObjectSpace:Ct&&N.normalMapType===$g,normalMapTangentSpace:Ct&&N.normalMapType===Kg,metalnessMap:wt,roughnessMap:F,anisotropy:A,anisotropyMap:st,clearcoat:ue,clearcoatMap:Tt,clearcoatNormalMap:Rn,clearcoatRoughnessMap:Ze,dispersion:ye,iridescence:Ge,iridescenceMap:gt,iridescenceThicknessMap:nn,sheen:be,sheenColorMap:ln,sheenRoughnessMap:Pt,specularMap:cn,specularColorMap:un,specularIntensityMap:Cn,transmission:Bt,transmissionMap:ne,thicknessMap:vt,gradientMap:Ee,opaque:N.transparent===!1&&N.blending===Ka&&N.alphaToCoverage===!1,alphaMap:ke,alphaTest:ct,alphaHash:bt,combine:N.combine,mapUv:Sn&&P(N.map.channel),aoMapUv:z&&P(N.aoMap.channel),lightMapUv:qt&&P(N.lightMap.channel),bumpMapUv:Ke&&P(N.bumpMap.channel),normalMapUv:Ct&&P(N.normalMap.channel),displacementMapUv:at&&P(N.displacementMap.channel),emissiveMapUv:an&&P(N.emissiveMap.channel),metalnessMapUv:wt&&P(N.metalnessMap.channel),roughnessMapUv:F&&P(N.roughnessMap.channel),anisotropyMapUv:st&&P(N.anisotropyMap.channel),clearcoatMapUv:Tt&&P(N.clearcoatMap.channel),clearcoatNormalMapUv:Rn&&P(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ze&&P(N.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&P(N.iridescenceMap.channel),iridescenceThicknessMapUv:nn&&P(N.iridescenceThicknessMap.channel),sheenColorMapUv:ln&&P(N.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&P(N.sheenRoughnessMap.channel),specularMapUv:cn&&P(N.specularMap.channel),specularColorMapUv:un&&P(N.specularColorMap.channel),specularIntensityMapUv:Cn&&P(N.specularIntensityMap.channel),transmissionMapUv:ne&&P(N.transmissionMap.channel),thicknessMapUv:vt&&P(N.thicknessMap.channel),alphaMapUv:ke&&P(N.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ct||A),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:ve.isPoints===!0&&!!Z.attributes.uv&&(Sn||ke),fog:!!Re,useFog:N.fog===!0,fogExp2:!!Re&&Re.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Kt,skinning:ve.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:zt,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:N.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:On,decodeVideoTexture:Sn&&N.map.isVideoTexture===!0&&zn.getTransfer(N.map.colorSpace)===Yn,decodeVideoTextureEmissive:an&&N.emissiveMap.isVideoTexture===!0&&zn.getTransfer(N.emissiveMap.colorSpace)===Yn,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Oi,flipSided:N.side===Bi,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:dn&&N.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dn&&N.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return Qn.vertexUv1s=d.has(1),Qn.vertexUv2s=d.has(2),Qn.vertexUv3s=d.has(3),d.clear(),Qn}function f(N){let L=[];if(N.shaderID?L.push(N.shaderID):(L.push(N.customVertexShaderID),L.push(N.customFragmentShaderID)),N.defines!==void 0)for(let K in N.defines)L.push(K),L.push(N.defines[K]);return N.isRawShaderMaterial===!1&&(V(L,N),O(L,N),L.push(i.outputColorSpace)),L.push(N.customProgramCacheKey),L.join()}function V(N,L){N.push(L.precision),N.push(L.outputColorSpace),N.push(L.envMapMode),N.push(L.envMapCubeUVHeight),N.push(L.mapUv),N.push(L.alphaMapUv),N.push(L.lightMapUv),N.push(L.aoMapUv),N.push(L.bumpMapUv),N.push(L.normalMapUv),N.push(L.displacementMapUv),N.push(L.emissiveMapUv),N.push(L.metalnessMapUv),N.push(L.roughnessMapUv),N.push(L.anisotropyMapUv),N.push(L.clearcoatMapUv),N.push(L.clearcoatNormalMapUv),N.push(L.clearcoatRoughnessMapUv),N.push(L.iridescenceMapUv),N.push(L.iridescenceThicknessMapUv),N.push(L.sheenColorMapUv),N.push(L.sheenRoughnessMapUv),N.push(L.specularMapUv),N.push(L.specularColorMapUv),N.push(L.specularIntensityMapUv),N.push(L.transmissionMapUv),N.push(L.thicknessMapUv),N.push(L.combine),N.push(L.fogExp2),N.push(L.sizeAttenuation),N.push(L.morphTargetsCount),N.push(L.morphAttributeCount),N.push(L.numDirLights),N.push(L.numPointLights),N.push(L.numSpotLights),N.push(L.numSpotLightMaps),N.push(L.numHemiLights),N.push(L.numRectAreaLights),N.push(L.numDirLightShadows),N.push(L.numPointLightShadows),N.push(L.numSpotLightShadows),N.push(L.numSpotLightShadowsWithMaps),N.push(L.numLightProbes),N.push(L.shadowMapType),N.push(L.toneMapping),N.push(L.numClippingPlanes),N.push(L.numClipIntersection),N.push(L.depthPacking)}function O(N,L){o.disableAll(),L.supportsVertexTextures&&o.enable(0),L.instancing&&o.enable(1),L.instancingColor&&o.enable(2),L.instancingMorph&&o.enable(3),L.matcap&&o.enable(4),L.envMap&&o.enable(5),L.normalMapObjectSpace&&o.enable(6),L.normalMapTangentSpace&&o.enable(7),L.clearcoat&&o.enable(8),L.iridescence&&o.enable(9),L.alphaTest&&o.enable(10),L.vertexColors&&o.enable(11),L.vertexAlphas&&o.enable(12),L.vertexUv1s&&o.enable(13),L.vertexUv2s&&o.enable(14),L.vertexUv3s&&o.enable(15),L.vertexTangents&&o.enable(16),L.anisotropy&&o.enable(17),L.alphaHash&&o.enable(18),L.batching&&o.enable(19),L.dispersion&&o.enable(20),L.batchingColor&&o.enable(21),N.push(o.mask),o.disableAll(),L.fog&&o.enable(0),L.useFog&&o.enable(1),L.flatShading&&o.enable(2),L.logarithmicDepthBuffer&&o.enable(3),L.reverseDepthBuffer&&o.enable(4),L.skinning&&o.enable(5),L.morphTargets&&o.enable(6),L.morphNormals&&o.enable(7),L.morphColors&&o.enable(8),L.premultipliedAlpha&&o.enable(9),L.shadowMapEnabled&&o.enable(10),L.doubleSided&&o.enable(11),L.flipSided&&o.enable(12),L.useDepthPacking&&o.enable(13),L.dithering&&o.enable(14),L.transmission&&o.enable(15),L.sheen&&o.enable(16),L.opaque&&o.enable(17),L.pointsUvs&&o.enable(18),L.decodeVideoTexture&&o.enable(19),L.decodeVideoTextureEmissive&&o.enable(20),L.alphaToCoverage&&o.enable(21),N.push(o.mask)}function D(N){let L=E[N.type],K;if(L){let Fe=wr[L];K=Jr.clone(Fe.uniforms)}else K=N.uniforms;return K}function oe(N,L){let K;for(let Fe=0,ve=u.length;Fe<ve;Fe++){let Re=u[Fe];if(Re.cacheKey===L){K=Re,++K.usedTimes;break}}return K===void 0&&(K=new Cb(i,L,N,r),u.push(K)),K}function $(N){if(--N.usedTimes===0){let L=u.indexOf(N);u[L]=u[u.length-1],u.pop(),N.destroy()}}function ee(N){c.remove(N)}function he(){c.dispose()}return{getParameters:y,getProgramCacheKey:f,getUniforms:D,acquireProgram:oe,releaseProgram:$,releaseShaderCache:ee,programs:u,dispose:he}}function Lb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Db(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Dv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uv(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(v,_,M,E,P,y){let f=i[e];return f===void 0?(f={id:v.id,object:v,geometry:_,material:M,groupOrder:E,renderOrder:v.renderOrder,z:P,group:y},i[e]=f):(f.id=v.id,f.object=v,f.geometry=_,f.material=M,f.groupOrder=E,f.renderOrder=v.renderOrder,f.z=P,f.group=y),e++,f}function o(v,_,M,E,P,y){let f=a(v,_,M,E,P,y);M.transmission>0?n.push(f):M.transparent===!0?s.push(f):t.push(f)}function c(v,_,M,E,P,y){let f=a(v,_,M,E,P,y);M.transmission>0?n.unshift(f):M.transparent===!0?s.unshift(f):t.unshift(f)}function d(v,_){t.length>1&&t.sort(v||Db),n.length>1&&n.sort(_||Dv),s.length>1&&s.sort(_||Dv)}function u(){for(let v=e,_=i.length;v<_;v++){let M=i[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:d}}function Ub(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Uv,i.set(n,[a])):s>=r.length?(a=new Uv,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Fb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new se,color:new mn};break;case"SpotLight":t={position:new se,direction:new se,color:new mn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new mn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new mn,groundColor:new mn};break;case"RectAreaLight":t={color:new mn,position:new se,halfWidth:new se,halfHeight:new se};break}return i[e.id]=t,t}}}function Nb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bb=0;function Ob(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zb(i){let e=new Fb,t=Nb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new se);let s=new se,r=new fi,a=new fi;function o(d){let u=0,v=0,_=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let M=0,E=0,P=0,y=0,f=0,V=0,O=0,D=0,oe=0,$=0,ee=0;d.sort(Ob);for(let N=0,L=d.length;N<L;N++){let K=d[N],Fe=K.color,ve=K.intensity,Re=K.distance,Z=K.shadow&&K.shadow.map?K.shadow.map.texture:null;if(K.isAmbientLight)u+=Fe.r*ve,v+=Fe.g*ve,_+=Fe.b*ve;else if(K.isLightProbe){for(let we=0;we<9;we++)n.probe[we].addScaledVector(K.sh.coefficients[we],ve);ee++}else if(K.isDirectionalLight){let we=e.get(K);if(we.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let qe=K.shadow,_e=t.get(K);_e.shadowIntensity=qe.intensity,_e.shadowBias=qe.bias,_e.shadowNormalBias=qe.normalBias,_e.shadowRadius=qe.radius,_e.shadowMapSize=qe.mapSize,n.directionalShadow[M]=_e,n.directionalShadowMap[M]=Z,n.directionalShadowMatrix[M]=K.shadow.matrix,V++}n.directional[M]=we,M++}else if(K.isSpotLight){let we=e.get(K);we.position.setFromMatrixPosition(K.matrixWorld),we.color.copy(Fe).multiplyScalar(ve),we.distance=Re,we.coneCos=Math.cos(K.angle),we.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),we.decay=K.decay,n.spot[P]=we;let qe=K.shadow;if(K.map&&(n.spotLightMap[oe]=K.map,oe++,qe.updateMatrices(K),K.castShadow&&$++),n.spotLightMatrix[P]=qe.matrix,K.castShadow){let _e=t.get(K);_e.shadowIntensity=qe.intensity,_e.shadowBias=qe.bias,_e.shadowNormalBias=qe.normalBias,_e.shadowRadius=qe.radius,_e.shadowMapSize=qe.mapSize,n.spotShadow[P]=_e,n.spotShadowMap[P]=Z,D++}P++}else if(K.isRectAreaLight){let we=e.get(K);we.color.copy(Fe).multiplyScalar(ve),we.halfWidth.set(K.width*.5,0,0),we.halfHeight.set(0,K.height*.5,0),n.rectArea[y]=we,y++}else if(K.isPointLight){let we=e.get(K);if(we.color.copy(K.color).multiplyScalar(K.intensity),we.distance=K.distance,we.decay=K.decay,K.castShadow){let qe=K.shadow,_e=t.get(K);_e.shadowIntensity=qe.intensity,_e.shadowBias=qe.bias,_e.shadowNormalBias=qe.normalBias,_e.shadowRadius=qe.radius,_e.shadowMapSize=qe.mapSize,_e.shadowCameraNear=qe.camera.near,_e.shadowCameraFar=qe.camera.far,n.pointShadow[E]=_e,n.pointShadowMap[E]=Z,n.pointShadowMatrix[E]=K.shadow.matrix,O++}n.point[E]=we,E++}else if(K.isHemisphereLight){let we=e.get(K);we.skyColor.copy(K.color).multiplyScalar(ve),we.groundColor.copy(K.groundColor).multiplyScalar(ve),n.hemi[f]=we,f++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=v,n.ambient[2]=_;let he=n.hash;(he.directionalLength!==M||he.pointLength!==E||he.spotLength!==P||he.rectAreaLength!==y||he.hemiLength!==f||he.numDirectionalShadows!==V||he.numPointShadows!==O||he.numSpotShadows!==D||he.numSpotMaps!==oe||he.numLightProbes!==ee)&&(n.directional.length=M,n.spot.length=P,n.rectArea.length=y,n.point.length=E,n.hemi.length=f,n.directionalShadow.length=V,n.directionalShadowMap.length=V,n.pointShadow.length=O,n.pointShadowMap.length=O,n.spotShadow.length=D,n.spotShadowMap.length=D,n.directionalShadowMatrix.length=V,n.pointShadowMatrix.length=O,n.spotLightMatrix.length=D+oe-$,n.spotLightMap.length=oe,n.numSpotLightShadowsWithMaps=$,n.numLightProbes=ee,he.directionalLength=M,he.pointLength=E,he.spotLength=P,he.rectAreaLength=y,he.hemiLength=f,he.numDirectionalShadows=V,he.numPointShadows=O,he.numSpotShadows=D,he.numSpotMaps=oe,he.numLightProbes=ee,n.version=Bb++)}function c(d,u){let v=0,_=0,M=0,E=0,P=0,y=u.matrixWorldInverse;for(let f=0,V=d.length;f<V;f++){let O=d[f];if(O.isDirectionalLight){let D=n.directional[v];D.direction.setFromMatrixPosition(O.matrixWorld),s.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(y),v++}else if(O.isSpotLight){let D=n.spot[M];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(O.matrixWorld),s.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(y),M++}else if(O.isRectAreaLight){let D=n.rectArea[E];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(y),a.identity(),r.copy(O.matrixWorld),r.premultiply(y),a.extractRotation(r),D.halfWidth.set(O.width*.5,0,0),D.halfHeight.set(0,O.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),E++}else if(O.isPointLight){let D=n.point[_];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(y),_++}else if(O.isHemisphereLight){let D=n.hemi[P];D.direction.setFromMatrixPosition(O.matrixWorld),D.direction.transformDirection(y),P++}}}return{setup:o,setupView:c,state:n}}function Fv(i){let e=new zb(i),t=[],n=[];function s(u){d.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function kb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Fv(i),e.set(s,[o])):r>=a.length?(o=new Fv(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vb=`uniform sampler2D shadow_pass;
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
}`;function Gb(i,e,t){let n=new dc,s=new Qe,r=new Qe,a=new Jn,o=new _h({depthPacking:Yg}),c=new yh,d={},u=t.maxTextureSize,v={[lr]:Bi,[Bi]:lr,[Oi]:Oi},_=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:Hb,fragmentShader:Vb}),M=_.clone();M.defines.HORIZONTAL_PASS=1;let E=new ii;E.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new Wn(E,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Np;let f=this.type;this.render=function($,ee,he){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||$.length===0)return;let N=i.getRenderTarget(),L=i.getActiveCubeFace(),K=i.getActiveMipmapLevel(),Fe=i.state;Fe.setBlending(cr),Fe.buffers.color.setClear(1,1,1,1),Fe.buffers.depth.setTest(!0),Fe.setScissorTest(!1);let ve=f!==br&&this.type===br,Re=f===br&&this.type!==br;for(let Z=0,we=$.length;Z<we;Z++){let qe=$[Z],_e=qe.shadow;if(_e===void 0){console.warn("THREE.WebGLShadowMap:",qe,"has no shadow.");continue}if(_e.autoUpdate===!1&&_e.needsUpdate===!1)continue;s.copy(_e.mapSize);let nt=_e.getFrameExtents();if(s.multiply(nt),r.copy(_e.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,_e.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,_e.mapSize.y=r.y)),_e.map===null||ve===!0||Re===!0){let Rt=this.type!==br?{minFilter:us,magFilter:us}:{};_e.map!==null&&_e.map.dispose(),_e.map=new bi(s.x,s.y,Rt),_e.map.texture.name=qe.name+".shadowMap",_e.camera.updateProjectionMatrix()}i.setRenderTarget(_e.map),i.clear();let Ne=_e.getViewportCount();for(let Rt=0;Rt<Ne;Rt++){let zt=_e.getViewport(Rt);a.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),Fe.viewport(a),_e.updateMatrices(qe,Rt),n=_e.getFrustum(),D(ee,he,_e.camera,qe,this.type)}_e.isPointLightShadow!==!0&&this.type===br&&V(_e,he),_e.needsUpdate=!1}f=this.type,y.needsUpdate=!1,i.setRenderTarget(N,L,K)};function V($,ee){let he=e.update(P);_.defines.VSM_SAMPLES!==$.blurSamples&&(_.defines.VSM_SAMPLES=$.blurSamples,M.defines.VSM_SAMPLES=$.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),$.mapPass===null&&($.mapPass=new bi(s.x,s.y)),_.uniforms.shadow_pass.value=$.map.texture,_.uniforms.resolution.value=$.mapSize,_.uniforms.radius.value=$.radius,i.setRenderTarget($.mapPass),i.clear(),i.renderBufferDirect(ee,null,he,_,P,null),M.uniforms.shadow_pass.value=$.mapPass.texture,M.uniforms.resolution.value=$.mapSize,M.uniforms.radius.value=$.radius,i.setRenderTarget($.map),i.clear(),i.renderBufferDirect(ee,null,he,M,P,null)}function O($,ee,he,N){let L=null,K=he.isPointLight===!0?$.customDistanceMaterial:$.customDepthMaterial;if(K!==void 0)L=K;else if(L=he.isPointLight===!0?c:o,i.localClippingEnabled&&ee.clipShadows===!0&&Array.isArray(ee.clippingPlanes)&&ee.clippingPlanes.length!==0||ee.displacementMap&&ee.displacementScale!==0||ee.alphaMap&&ee.alphaTest>0||ee.map&&ee.alphaTest>0){let Fe=L.uuid,ve=ee.uuid,Re=d[Fe];Re===void 0&&(Re={},d[Fe]=Re);let Z=Re[ve];Z===void 0&&(Z=L.clone(),Re[ve]=Z,ee.addEventListener("dispose",oe)),L=Z}if(L.visible=ee.visible,L.wireframe=ee.wireframe,N===br?L.side=ee.shadowSide!==null?ee.shadowSide:ee.side:L.side=ee.shadowSide!==null?ee.shadowSide:v[ee.side],L.alphaMap=ee.alphaMap,L.alphaTest=ee.alphaTest,L.map=ee.map,L.clipShadows=ee.clipShadows,L.clippingPlanes=ee.clippingPlanes,L.clipIntersection=ee.clipIntersection,L.displacementMap=ee.displacementMap,L.displacementScale=ee.displacementScale,L.displacementBias=ee.displacementBias,L.wireframeLinewidth=ee.wireframeLinewidth,L.linewidth=ee.linewidth,he.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let Fe=i.properties.get(L);Fe.light=he}return L}function D($,ee,he,N,L){if($.visible===!1)return;if($.layers.test(ee.layers)&&($.isMesh||$.isLine||$.isPoints)&&($.castShadow||$.receiveShadow&&L===br)&&(!$.frustumCulled||n.intersectsObject($))){$.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,$.matrixWorld);let ve=e.update($),Re=$.material;if(Array.isArray(Re)){let Z=ve.groups;for(let we=0,qe=Z.length;we<qe;we++){let _e=Z[we],nt=Re[_e.materialIndex];if(nt&&nt.visible){let Ne=O($,nt,N,L);$.onBeforeShadow(i,$,ee,he,ve,Ne,_e),i.renderBufferDirect(he,null,ve,Ne,$,_e),$.onAfterShadow(i,$,ee,he,ve,Ne,_e)}}}else if(Re.visible){let Z=O($,Re,N,L);$.onBeforeShadow(i,$,ee,he,ve,Z,null),i.renderBufferDirect(he,null,ve,Z,$,null),$.onAfterShadow(i,$,ee,he,ve,Z,null)}}let Fe=$.children;for(let ve=0,Re=Fe.length;ve<Re;ve++)D(Fe[ve],ee,he,N,L)}function oe($){$.target.removeEventListener("dispose",oe);for(let he in d){let N=d[he],L=$.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}var Wb={[Dh]:Uh,[Fh]:Oh,[Nh]:zh,[$a]:Bh,[Uh]:Dh,[Oh]:Fh,[zh]:Nh,[Bh]:$a};function qb(i,e){function t(){let ne=!1,vt=new Jn,Ee=null,ke=new Jn(0,0,0,0);return{setMask:function(ct){Ee!==ct&&!ne&&(i.colorMask(ct,ct,ct,ct),Ee=ct)},setLocked:function(ct){ne=ct},setClear:function(ct,bt,dn,On,Qn){Qn===!0&&(ct*=On,bt*=On,dn*=On),vt.set(ct,bt,dn,On),ke.equals(vt)===!1&&(i.clearColor(ct,bt,dn,On),ke.copy(vt))},reset:function(){ne=!1,Ee=null,ke.set(-1,0,0,0)}}}function n(){let ne=!1,vt=!1,Ee=null,ke=null,ct=null;return{setReversed:function(bt){if(vt!==bt){let dn=e.get("EXT_clip_control");vt?dn.clipControlEXT(dn.LOWER_LEFT_EXT,dn.ZERO_TO_ONE_EXT):dn.clipControlEXT(dn.LOWER_LEFT_EXT,dn.NEGATIVE_ONE_TO_ONE_EXT);let On=ct;ct=null,this.setClear(On)}vt=bt},getReversed:function(){return vt},setTest:function(bt){bt?it(i.DEPTH_TEST):Kt(i.DEPTH_TEST)},setMask:function(bt){Ee!==bt&&!ne&&(i.depthMask(bt),Ee=bt)},setFunc:function(bt){if(vt&&(bt=Wb[bt]),ke!==bt){switch(bt){case Dh:i.depthFunc(i.NEVER);break;case Uh:i.depthFunc(i.ALWAYS);break;case Fh:i.depthFunc(i.LESS);break;case $a:i.depthFunc(i.LEQUAL);break;case Nh:i.depthFunc(i.EQUAL);break;case Bh:i.depthFunc(i.GEQUAL);break;case Oh:i.depthFunc(i.GREATER);break;case zh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=bt}},setLocked:function(bt){ne=bt},setClear:function(bt){ct!==bt&&(vt&&(bt=1-bt),i.clearDepth(bt),ct=bt)},reset:function(){ne=!1,Ee=null,ke=null,ct=null,vt=!1}}}function s(){let ne=!1,vt=null,Ee=null,ke=null,ct=null,bt=null,dn=null,On=null,Qn=null;return{setTest:function(It){ne||(It?it(i.STENCIL_TEST):Kt(i.STENCIL_TEST))},setMask:function(It){vt!==It&&!ne&&(i.stencilMask(It),vt=It)},setFunc:function(It,Si,is){(Ee!==It||ke!==Si||ct!==is)&&(i.stencilFunc(It,Si,is),Ee=It,ke=Si,ct=is)},setOp:function(It,Si,is){(bt!==It||dn!==Si||On!==is)&&(i.stencilOp(It,Si,is),bt=It,dn=Si,On=is)},setLocked:function(It){ne=It},setClear:function(It){Qn!==It&&(i.clearStencil(It),Qn=It)},reset:function(){ne=!1,vt=null,Ee=null,ke=null,ct=null,bt=null,dn=null,On=null,Qn=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,d=new WeakMap,u={},v={},_=new WeakMap,M=[],E=null,P=!1,y=null,f=null,V=null,O=null,D=null,oe=null,$=null,ee=new mn(0,0,0),he=0,N=!1,L=null,K=null,Fe=null,ve=null,Re=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),we=!1,qe=0,_e=i.getParameter(i.VERSION);_e.indexOf("WebGL")!==-1?(qe=parseFloat(/^WebGL (\d)/.exec(_e)[1]),we=qe>=1):_e.indexOf("OpenGL ES")!==-1&&(qe=parseFloat(/^OpenGL ES (\d)/.exec(_e)[1]),we=qe>=2);let nt=null,Ne={},Rt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),bn=new Jn().fromArray(Rt),Ue=new Jn().fromArray(zt);function We(ne,vt,Ee,ke){let ct=new Uint8Array(4),bt=i.createTexture();i.bindTexture(ne,bt),i.texParameteri(ne,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ne,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dn=0;dn<Ee;dn++)ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(vt+dn,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return bt}let Dt={};Dt[i.TEXTURE_2D]=We(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=We(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=We(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=We(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc($a),Ke(!1),Ct(Fp),it(i.CULL_FACE),z(cr);function it(ne){u[ne]!==!0&&(i.enable(ne),u[ne]=!0)}function Kt(ne){u[ne]!==!1&&(i.disable(ne),u[ne]=!1)}function Yt(ne,vt){return v[ne]!==vt?(i.bindFramebuffer(ne,vt),v[ne]=vt,ne===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=vt),ne===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Nt(ne,vt){let Ee=M,ke=!1;if(ne){Ee=_.get(vt),Ee===void 0&&(Ee=[],_.set(vt,Ee));let ct=ne.textures;if(Ee.length!==ct.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,dn=ct.length;bt<dn;bt++)Ee[bt]=i.COLOR_ATTACHMENT0+bt;Ee.length=ct.length,ke=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,ke=!0);ke&&i.drawBuffers(Ee)}function Sn(ne){return E!==ne?(i.useProgram(ne),E=ne,!0):!1}let He={[Sa]:i.FUNC_ADD,[Ag]:i.FUNC_SUBTRACT,[Rg]:i.FUNC_REVERSE_SUBTRACT};He[Cg]=i.MIN,He[Pg]=i.MAX;let je={[Ig]:i.ZERO,[Lh]:i.ONE,[Lg]:i.SRC_COLOR,[eh]:i.SRC_ALPHA,[Og]:i.SRC_ALPHA_SATURATE,[Ng]:i.DST_COLOR,[Ug]:i.DST_ALPHA,[Dg]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[Bg]:i.ONE_MINUS_DST_COLOR,[Fg]:i.ONE_MINUS_DST_ALPHA,[zg]:i.CONSTANT_COLOR,[kg]:i.ONE_MINUS_CONSTANT_COLOR,[Hg]:i.CONSTANT_ALPHA,[Vg]:i.ONE_MINUS_CONSTANT_ALPHA};function z(ne,vt,Ee,ke,ct,bt,dn,On,Qn,It){if(ne===cr){P===!0&&(Kt(i.BLEND),P=!1);return}if(P===!1&&(it(i.BLEND),P=!0),ne!==Ih){if(ne!==y||It!==N){if((f!==Sa||D!==Sa)&&(i.blendEquation(i.FUNC_ADD),f=Sa,D=Sa),It)switch(ne){case Ka:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFunc(i.ONE,i.ONE);break;case Bp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Op:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}else switch(ne){case Ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Op:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}V=null,O=null,oe=null,$=null,ee.set(0,0,0),he=0,y=ne,N=It}return}ct=ct||vt,bt=bt||Ee,dn=dn||ke,(vt!==f||ct!==D)&&(i.blendEquationSeparate(He[vt],He[ct]),f=vt,D=ct),(Ee!==V||ke!==O||bt!==oe||dn!==$)&&(i.blendFuncSeparate(je[Ee],je[ke],je[bt],je[dn]),V=Ee,O=ke,oe=bt,$=dn),(On.equals(ee)===!1||Qn!==he)&&(i.blendColor(On.r,On.g,On.b,Qn),ee.copy(On),he=Qn),y=ne,N=!1}function qt(ne,vt){ne.side===Oi?Kt(i.CULL_FACE):it(i.CULL_FACE);let Ee=ne.side===Bi;vt&&(Ee=!Ee),Ke(Ee),ne.blending===Ka&&ne.transparent===!1?z(cr):z(ne.blending,ne.blendEquation,ne.blendSrc,ne.blendDst,ne.blendEquationAlpha,ne.blendSrcAlpha,ne.blendDstAlpha,ne.blendColor,ne.blendAlpha,ne.premultipliedAlpha),a.setFunc(ne.depthFunc),a.setTest(ne.depthTest),a.setMask(ne.depthWrite),r.setMask(ne.colorWrite);let ke=ne.stencilWrite;o.setTest(ke),ke&&(o.setMask(ne.stencilWriteMask),o.setFunc(ne.stencilFunc,ne.stencilRef,ne.stencilFuncMask),o.setOp(ne.stencilFail,ne.stencilZFail,ne.stencilZPass)),an(ne.polygonOffset,ne.polygonOffsetFactor,ne.polygonOffsetUnits),ne.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(ne){L!==ne&&(ne?i.frontFace(i.CW):i.frontFace(i.CCW),L=ne)}function Ct(ne){ne!==wg?(it(i.CULL_FACE),ne!==K&&(ne===Fp?i.cullFace(i.BACK):ne===Eg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Kt(i.CULL_FACE),K=ne}function at(ne){ne!==Fe&&(we&&i.lineWidth(ne),Fe=ne)}function an(ne,vt,Ee){ne?(it(i.POLYGON_OFFSET_FILL),(ve!==vt||Re!==Ee)&&(i.polygonOffset(vt,Ee),ve=vt,Re=Ee)):Kt(i.POLYGON_OFFSET_FILL)}function wt(ne){ne?it(i.SCISSOR_TEST):Kt(i.SCISSOR_TEST)}function F(ne){ne===void 0&&(ne=i.TEXTURE0+Z-1),nt!==ne&&(i.activeTexture(ne),nt=ne)}function A(ne,vt,Ee){Ee===void 0&&(nt===null?Ee=i.TEXTURE0+Z-1:Ee=nt);let ke=Ne[Ee];ke===void 0&&(ke={type:void 0,texture:void 0},Ne[Ee]=ke),(ke.type!==ne||ke.texture!==vt)&&(nt!==Ee&&(i.activeTexture(Ee),nt=Ee),i.bindTexture(ne,vt||Dt[ne]),ke.type=ne,ke.texture=vt)}function ue(){let ne=Ne[nt];ne!==void 0&&ne.type!==void 0&&(i.bindTexture(ne.type,null),ne.type=void 0,ne.texture=void 0)}function ye(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function be(){try{i.texSubImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Rn(){try{i.texStorage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ze(){try{i.texStorage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function nn(){try{i.texImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function ln(ne){bn.equals(ne)===!1&&(i.scissor(ne.x,ne.y,ne.z,ne.w),bn.copy(ne))}function Pt(ne){Ue.equals(ne)===!1&&(i.viewport(ne.x,ne.y,ne.z,ne.w),Ue.copy(ne))}function cn(ne,vt){let Ee=d.get(vt);Ee===void 0&&(Ee=new WeakMap,d.set(vt,Ee));let ke=Ee.get(ne);ke===void 0&&(ke=i.getUniformBlockIndex(vt,ne.name),Ee.set(ne,ke))}function un(ne,vt){let ke=d.get(vt).get(ne);c.get(vt)!==ke&&(i.uniformBlockBinding(vt,ke,ne.__bindingPointIndex),c.set(vt,ke))}function Cn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},nt=null,Ne={},v={},_=new WeakMap,M=[],E=null,P=!1,y=null,f=null,V=null,O=null,D=null,oe=null,$=null,ee=new mn(0,0,0),he=0,N=!1,L=null,K=null,Fe=null,ve=null,Re=null,bn.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:Kt,bindFramebuffer:Yt,drawBuffers:Nt,useProgram:Sn,setBlending:z,setMaterial:qt,setFlipSided:Ke,setCullFace:Ct,setLineWidth:at,setPolygonOffset:an,setScissorTest:wt,activeTexture:F,bindTexture:A,unbindTexture:ue,compressedTexImage2D:ye,compressedTexImage3D:Ge,texImage2D:gt,texImage3D:nn,updateUBOMapping:cn,uniformBlockBinding:un,texStorage2D:Rn,texStorage3D:Ze,texSubImage2D:be,texSubImage3D:Bt,compressedTexSubImage2D:st,compressedTexSubImage3D:Tt,scissor:ln,viewport:Pt,reset:Cn}}function Xb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Qe,u=new WeakMap,v,_=new WeakMap,M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(F,A){return M?new OffscreenCanvas(F,A):Jo("canvas")}function P(F,A,ue){let ye=1,Ge=wt(F);if((Ge.width>ue||Ge.height>ue)&&(ye=ue/Math.max(Ge.width,Ge.height)),ye<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let be=Math.floor(ye*Ge.width),Bt=Math.floor(ye*Ge.height);v===void 0&&(v=E(be,Bt));let st=A?E(be,Bt):v;return st.width=be,st.height=Bt,st.getContext("2d").drawImage(F,0,0,be,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ge.width+"x"+Ge.height+") to ("+be+"x"+Bt+")."),st}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ge.width+"x"+Ge.height+")."),F;return F}function y(F){return F.generateMipmaps}function f(F){i.generateMipmap(F)}function V(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function O(F,A,ue,ye,Ge=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let be=A;if(A===i.RED&&(ue===i.FLOAT&&(be=i.R32F),ue===i.HALF_FLOAT&&(be=i.R16F),ue===i.UNSIGNED_BYTE&&(be=i.R8)),A===i.RED_INTEGER&&(ue===i.UNSIGNED_BYTE&&(be=i.R8UI),ue===i.UNSIGNED_SHORT&&(be=i.R16UI),ue===i.UNSIGNED_INT&&(be=i.R32UI),ue===i.BYTE&&(be=i.R8I),ue===i.SHORT&&(be=i.R16I),ue===i.INT&&(be=i.R32I)),A===i.RG&&(ue===i.FLOAT&&(be=i.RG32F),ue===i.HALF_FLOAT&&(be=i.RG16F),ue===i.UNSIGNED_BYTE&&(be=i.RG8)),A===i.RG_INTEGER&&(ue===i.UNSIGNED_BYTE&&(be=i.RG8UI),ue===i.UNSIGNED_SHORT&&(be=i.RG16UI),ue===i.UNSIGNED_INT&&(be=i.RG32UI),ue===i.BYTE&&(be=i.RG8I),ue===i.SHORT&&(be=i.RG16I),ue===i.INT&&(be=i.RG32I)),A===i.RGB_INTEGER&&(ue===i.UNSIGNED_BYTE&&(be=i.RGB8UI),ue===i.UNSIGNED_SHORT&&(be=i.RGB16UI),ue===i.UNSIGNED_INT&&(be=i.RGB32UI),ue===i.BYTE&&(be=i.RGB8I),ue===i.SHORT&&(be=i.RGB16I),ue===i.INT&&(be=i.RGB32I)),A===i.RGBA_INTEGER&&(ue===i.UNSIGNED_BYTE&&(be=i.RGBA8UI),ue===i.UNSIGNED_SHORT&&(be=i.RGBA16UI),ue===i.UNSIGNED_INT&&(be=i.RGBA32UI),ue===i.BYTE&&(be=i.RGBA8I),ue===i.SHORT&&(be=i.RGBA16I),ue===i.INT&&(be=i.RGBA32I)),A===i.RGB&&ue===i.UNSIGNED_INT_5_9_9_9_REV&&(be=i.RGB9_E5),A===i.RGBA){let Bt=Ge?rc:zn.getTransfer(ye);ue===i.FLOAT&&(be=i.RGBA32F),ue===i.HALF_FLOAT&&(be=i.RGBA16F),ue===i.UNSIGNED_BYTE&&(be=Bt===Yn?i.SRGB8_ALPHA8:i.RGBA8),ue===i.UNSIGNED_SHORT_4_4_4_4&&(be=i.RGBA4),ue===i.UNSIGNED_SHORT_5_5_5_1&&(be=i.RGB5_A1)}return(be===i.R16F||be===i.R32F||be===i.RG16F||be===i.RG32F||be===i.RGBA16F||be===i.RGBA32F)&&e.get("EXT_color_buffer_float"),be}function D(F,A){let ue;return F?A===null||A===Pa||A===oo?ue=i.DEPTH24_STENCIL8:A===Js?ue=i.DEPTH32F_STENCIL8:A===cl&&(ue=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Pa||A===oo?ue=i.DEPTH_COMPONENT24:A===Js?ue=i.DEPTH_COMPONENT32F:A===cl&&(ue=i.DEPTH_COMPONENT16),ue}function oe(F,A){return y(F)===!0||F.isFramebufferTexture&&F.minFilter!==us&&F.minFilter!==Ki?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function $(F){let A=F.target;A.removeEventListener("dispose",$),he(A),A.isVideoTexture&&u.delete(A)}function ee(F){let A=F.target;A.removeEventListener("dispose",ee),L(A)}function he(F){let A=n.get(F);if(A.__webglInit===void 0)return;let ue=F.source,ye=_.get(ue);if(ye){let Ge=ye[A.__cacheKey];Ge.usedTimes--,Ge.usedTimes===0&&N(F),Object.keys(ye).length===0&&_.delete(ue)}n.remove(F)}function N(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let ue=F.source,ye=_.get(ue);delete ye[A.__cacheKey],a.memory.textures--}function L(F){let A=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(A.__webglFramebuffer[ye]))for(let Ge=0;Ge<A.__webglFramebuffer[ye].length;Ge++)i.deleteFramebuffer(A.__webglFramebuffer[ye][Ge]);else i.deleteFramebuffer(A.__webglFramebuffer[ye]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ye])}else{if(Array.isArray(A.__webglFramebuffer))for(let ye=0;ye<A.__webglFramebuffer.length;ye++)i.deleteFramebuffer(A.__webglFramebuffer[ye]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ye=0;ye<A.__webglColorRenderbuffer.length;ye++)A.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ye]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ue=F.textures;for(let ye=0,Ge=ue.length;ye<Ge;ye++){let be=n.get(ue[ye]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(ue[ye])}n.remove(F)}let K=0;function Fe(){K=0}function ve(){let F=K;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),K+=1,F}function Re(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function Z(F,A){let ue=n.get(F);if(F.isVideoTexture&&at(F),F.isRenderTargetTexture===!1&&F.version>0&&ue.__version!==F.version){let ye=F.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(ue,F,A);return}}t.bindTexture(i.TEXTURE_2D,ue.__webglTexture,i.TEXTURE0+A)}function we(F,A){let ue=n.get(F);if(F.version>0&&ue.__version!==F.version){Ue(ue,F,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ue.__webglTexture,i.TEXTURE0+A)}function qe(F,A){let ue=n.get(F);if(F.version>0&&ue.__version!==F.version){Ue(ue,F,A);return}t.bindTexture(i.TEXTURE_3D,ue.__webglTexture,i.TEXTURE0+A)}function _e(F,A){let ue=n.get(F);if(F.version>0&&ue.__version!==F.version){We(ue,F,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture,i.TEXTURE0+A)}let nt={[th]:i.REPEAT,[ba]:i.CLAMP_TO_EDGE,[nh]:i.MIRRORED_REPEAT},Ne={[us]:i.NEAREST,[Xg]:i.NEAREST_MIPMAP_NEAREST,[Pc]:i.NEAREST_MIPMAP_LINEAR,[Ki]:i.LINEAR,[Zh]:i.LINEAR_MIPMAP_NEAREST,[Ca]:i.LINEAR_MIPMAP_LINEAR},Rt={[Jg]:i.NEVER,[iv]:i.ALWAYS,[Qg]:i.LESS,[Jp]:i.LEQUAL,[jg]:i.EQUAL,[nv]:i.GEQUAL,[ev]:i.GREATER,[tv]:i.NOTEQUAL};function zt(F,A){if(A.type===Js&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ki||A.magFilter===Zh||A.magFilter===Pc||A.magFilter===Ca||A.minFilter===Ki||A.minFilter===Zh||A.minFilter===Pc||A.minFilter===Ca)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,nt[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,nt[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,nt[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Ne[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Ne[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Rt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===us||A.minFilter!==Pc&&A.minFilter!==Ca||A.type===Js&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function bn(F,A){let ue=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",$));let ye=A.source,Ge=_.get(ye);Ge===void 0&&(Ge={},_.set(ye,Ge));let be=Re(A);if(be!==F.__cacheKey){Ge[be]===void 0&&(Ge[be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ue=!0),Ge[be].usedTimes++;let Bt=Ge[F.__cacheKey];Bt!==void 0&&(Ge[F.__cacheKey].usedTimes--,Bt.usedTimes===0&&N(A)),F.__cacheKey=be,F.__webglTexture=Ge[be].texture}return ue}function Ue(F,A,ue){let ye=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ye=i.TEXTURE_3D);let Ge=bn(F,A),be=A.source;t.bindTexture(ye,F.__webglTexture,i.TEXTURE0+ue);let Bt=n.get(be);if(be.version!==Bt.__version||Ge===!0){t.activeTexture(i.TEXTURE0+ue);let st=zn.getPrimaries(zn.workingColorSpace),Tt=A.colorSpace===$r?null:zn.getPrimaries(A.colorSpace),Rn=A.colorSpace===$r||st===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rn);let Ze=P(A.image,!1,s.maxTextureSize);Ze=an(A,Ze);let gt=r.convert(A.format,A.colorSpace),nn=r.convert(A.type),ln=O(A.internalFormat,gt,nn,A.colorSpace,A.isVideoTexture);zt(ye,A);let Pt,cn=A.mipmaps,un=A.isVideoTexture!==!0,Cn=Bt.__version===void 0||Ge===!0,ne=be.dataReady,vt=oe(A,Ze);if(A.isDepthTexture)ln=D(A.format===Ja,A.type),Cn&&(un?t.texStorage2D(i.TEXTURE_2D,1,ln,Ze.width,Ze.height):t.texImage2D(i.TEXTURE_2D,0,ln,Ze.width,Ze.height,0,gt,nn,null));else if(A.isDataTexture)if(cn.length>0){un&&Cn&&t.texStorage2D(i.TEXTURE_2D,vt,ln,cn[0].width,cn[0].height);for(let Ee=0,ke=cn.length;Ee<ke;Ee++)Pt=cn[Ee],un?ne&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Pt.width,Pt.height,gt,nn,Pt.data):t.texImage2D(i.TEXTURE_2D,Ee,ln,Pt.width,Pt.height,0,gt,nn,Pt.data);A.generateMipmaps=!1}else un?(Cn&&t.texStorage2D(i.TEXTURE_2D,vt,ln,Ze.width,Ze.height),ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ze.width,Ze.height,gt,nn,Ze.data)):t.texImage2D(i.TEXTURE_2D,0,ln,Ze.width,Ze.height,0,gt,nn,Ze.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){un&&Cn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,vt,ln,cn[0].width,cn[0].height,Ze.depth);for(let Ee=0,ke=cn.length;Ee<ke;Ee++)if(Pt=cn[Ee],A.format!==Cs)if(gt!==null)if(un){if(ne)if(A.layerUpdates.size>0){let ct=sm(Pt.width,Pt.height,A.format,A.type);for(let bt of A.layerUpdates){let dn=Pt.data.subarray(bt*ct/Pt.data.BYTES_PER_ELEMENT,(bt+1)*ct/Pt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,bt,Pt.width,Pt.height,1,gt,dn)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,Pt.width,Pt.height,Ze.depth,gt,Pt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,ln,Pt.width,Pt.height,Ze.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else un?ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,Pt.width,Pt.height,Ze.depth,gt,nn,Pt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,ln,Pt.width,Pt.height,Ze.depth,0,gt,nn,Pt.data)}else{un&&Cn&&t.texStorage2D(i.TEXTURE_2D,vt,ln,cn[0].width,cn[0].height);for(let Ee=0,ke=cn.length;Ee<ke;Ee++)Pt=cn[Ee],A.format!==Cs?gt!==null?un?ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,Pt.width,Pt.height,gt,Pt.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,ln,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):un?ne&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Pt.width,Pt.height,gt,nn,Pt.data):t.texImage2D(i.TEXTURE_2D,Ee,ln,Pt.width,Pt.height,0,gt,nn,Pt.data)}else if(A.isDataArrayTexture)if(un){if(Cn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,vt,ln,Ze.width,Ze.height,Ze.depth),ne)if(A.layerUpdates.size>0){let Ee=sm(Ze.width,Ze.height,A.format,A.type);for(let ke of A.layerUpdates){let ct=Ze.data.subarray(ke*Ee/Ze.data.BYTES_PER_ELEMENT,(ke+1)*Ee/Ze.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,Ze.width,Ze.height,1,gt,nn,ct)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ze.width,Ze.height,Ze.depth,gt,nn,Ze.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ln,Ze.width,Ze.height,Ze.depth,0,gt,nn,Ze.data);else if(A.isData3DTexture)un?(Cn&&t.texStorage3D(i.TEXTURE_3D,vt,ln,Ze.width,Ze.height,Ze.depth),ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ze.width,Ze.height,Ze.depth,gt,nn,Ze.data)):t.texImage3D(i.TEXTURE_3D,0,ln,Ze.width,Ze.height,Ze.depth,0,gt,nn,Ze.data);else if(A.isFramebufferTexture){if(Cn)if(un)t.texStorage2D(i.TEXTURE_2D,vt,ln,Ze.width,Ze.height);else{let Ee=Ze.width,ke=Ze.height;for(let ct=0;ct<vt;ct++)t.texImage2D(i.TEXTURE_2D,ct,ln,Ee,ke,0,gt,nn,null),Ee>>=1,ke>>=1}}else if(cn.length>0){if(un&&Cn){let Ee=wt(cn[0]);t.texStorage2D(i.TEXTURE_2D,vt,ln,Ee.width,Ee.height)}for(let Ee=0,ke=cn.length;Ee<ke;Ee++)Pt=cn[Ee],un?ne&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,gt,nn,Pt):t.texImage2D(i.TEXTURE_2D,Ee,ln,gt,nn,Pt);A.generateMipmaps=!1}else if(un){if(Cn){let Ee=wt(Ze);t.texStorage2D(i.TEXTURE_2D,vt,ln,Ee.width,Ee.height)}ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,nn,Ze)}else t.texImage2D(i.TEXTURE_2D,0,ln,gt,nn,Ze);y(A)&&f(ye),Bt.__version=be.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function We(F,A,ue){if(A.image.length!==6)return;let ye=bn(F,A),Ge=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ue);let be=n.get(Ge);if(Ge.version!==be.__version||ye===!0){t.activeTexture(i.TEXTURE0+ue);let Bt=zn.getPrimaries(zn.workingColorSpace),st=A.colorSpace===$r?null:zn.getPrimaries(A.colorSpace),Tt=A.colorSpace===$r||Bt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Rn=A.isCompressedTexture||A.image[0].isCompressedTexture,Ze=A.image[0]&&A.image[0].isDataTexture,gt=[];for(let ke=0;ke<6;ke++)!Rn&&!Ze?gt[ke]=P(A.image[ke],!0,s.maxCubemapSize):gt[ke]=Ze?A.image[ke].image:A.image[ke],gt[ke]=an(A,gt[ke]);let nn=gt[0],ln=r.convert(A.format,A.colorSpace),Pt=r.convert(A.type),cn=O(A.internalFormat,ln,Pt,A.colorSpace),un=A.isVideoTexture!==!0,Cn=be.__version===void 0||ye===!0,ne=Ge.dataReady,vt=oe(A,nn);zt(i.TEXTURE_CUBE_MAP,A);let Ee;if(Rn){un&&Cn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,cn,nn.width,nn.height);for(let ke=0;ke<6;ke++){Ee=gt[ke].mipmaps;for(let ct=0;ct<Ee.length;ct++){let bt=Ee[ct];A.format!==Cs?ln!==null?un?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ct,0,0,bt.width,bt.height,ln,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ct,cn,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):un?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ct,0,0,bt.width,bt.height,ln,Pt,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ct,cn,bt.width,bt.height,0,ln,Pt,bt.data)}}}else{if(Ee=A.mipmaps,un&&Cn){Ee.length>0&&vt++;let ke=wt(gt[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,cn,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Ze){un?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,gt[ke].width,gt[ke].height,ln,Pt,gt[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,cn,gt[ke].width,gt[ke].height,0,ln,Pt,gt[ke].data);for(let ct=0;ct<Ee.length;ct++){let dn=Ee[ct].image[ke].image;un?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ct+1,0,0,dn.width,dn.height,ln,Pt,dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ct+1,cn,dn.width,dn.height,0,ln,Pt,dn.data)}}else{un?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ln,Pt,gt[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,cn,ln,Pt,gt[ke]);for(let ct=0;ct<Ee.length;ct++){let bt=Ee[ct];un?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ct+1,0,0,ln,Pt,bt.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ct+1,cn,ln,Pt,bt.image[ke])}}}y(A)&&f(i.TEXTURE_CUBE_MAP),be.__version=Ge.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Dt(F,A,ue,ye,Ge,be){let Bt=r.convert(ue.format,ue.colorSpace),st=r.convert(ue.type),Tt=O(ue.internalFormat,Bt,st,ue.colorSpace),Rn=n.get(A),Ze=n.get(ue);if(Ze.__renderTarget=A,!Rn.__hasExternalTextures){let gt=Math.max(1,A.width>>be),nn=Math.max(1,A.height>>be);Ge===i.TEXTURE_3D||Ge===i.TEXTURE_2D_ARRAY?t.texImage3D(Ge,be,Tt,gt,nn,A.depth,0,Bt,st,null):t.texImage2D(Ge,be,Tt,gt,nn,0,Bt,st,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ct(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,Ge,Ze.__webglTexture,0,Ke(A)):(Ge===i.TEXTURE_2D||Ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,Ge,Ze.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(F,A,ue){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let ye=A.depthTexture,Ge=ye&&ye.isDepthTexture?ye.type:null,be=D(A.stencilBuffer,Ge),Bt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=Ke(A);Ct(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,be,A.width,A.height):ue?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,be,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,be,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,F)}else{let ye=A.textures;for(let Ge=0;Ge<ye.length;Ge++){let be=ye[Ge],Bt=r.convert(be.format,be.colorSpace),st=r.convert(be.type),Tt=O(be.internalFormat,Bt,st,be.colorSpace),Rn=Ke(A);ue&&Ct(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rn,Tt,A.width,A.height):Ct(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rn,Tt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ye=n.get(A.depthTexture);ye.__renderTarget=A,(!ye.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Z(A.depthTexture,0);let Ge=ye.__webglTexture,be=Ke(A);if(A.depthTexture.format===Ya)Ct(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ge,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ge,0);else if(A.depthTexture.format===Ja)Ct(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ge,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ge,0);else throw new Error("Unknown depthTexture format")}function Yt(F){let A=n.get(F),ue=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let ye=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ye){let Ge=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ye.removeEventListener("dispose",Ge)};ye.addEventListener("dispose",Ge),A.__depthDisposeCallback=Ge}A.__boundDepthTexture=ye}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(ue)throw new Error("target.depthTexture not supported in Cube render targets");Kt(A.__webglFramebuffer,F)}else if(ue){A.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ye]),A.__webglDepthbuffer[ye]===void 0)A.__webglDepthbuffer[ye]=i.createRenderbuffer(),it(A.__webglDepthbuffer[ye],F,!1);else{let Ge=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,be)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),it(A.__webglDepthbuffer,F,!1);else{let ye=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(F,A,ue){let ye=n.get(F);A!==void 0&&Dt(ye.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ue!==void 0&&Yt(F)}function Sn(F){let A=F.texture,ue=n.get(F),ye=n.get(A);F.addEventListener("dispose",ee);let Ge=F.textures,be=F.isWebGLCubeRenderTarget===!0,Bt=Ge.length>1;if(Bt||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=A.version,a.memory.textures++),be){ue.__webglFramebuffer=[];for(let st=0;st<6;st++)if(A.mipmaps&&A.mipmaps.length>0){ue.__webglFramebuffer[st]=[];for(let Tt=0;Tt<A.mipmaps.length;Tt++)ue.__webglFramebuffer[st][Tt]=i.createFramebuffer()}else ue.__webglFramebuffer[st]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ue.__webglFramebuffer=[];for(let st=0;st<A.mipmaps.length;st++)ue.__webglFramebuffer[st]=i.createFramebuffer()}else ue.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let st=0,Tt=Ge.length;st<Tt;st++){let Rn=n.get(Ge[st]);Rn.__webglTexture===void 0&&(Rn.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Ct(F)===!1){ue.__webglMultisampledFramebuffer=i.createFramebuffer(),ue.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer);for(let st=0;st<Ge.length;st++){let Tt=Ge[st];ue.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ue.__webglColorRenderbuffer[st]);let Rn=r.convert(Tt.format,Tt.colorSpace),Ze=r.convert(Tt.type),gt=O(Tt.internalFormat,Rn,Ze,Tt.colorSpace,F.isXRRenderTarget===!0),nn=Ke(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,nn,gt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,ue.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ue.__webglDepthRenderbuffer=i.createRenderbuffer(),it(ue.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),zt(i.TEXTURE_CUBE_MAP,A);for(let st=0;st<6;st++)if(A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)Dt(ue.__webglFramebuffer[st][Tt],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt);else Dt(ue.__webglFramebuffer[st],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);y(A)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Bt){for(let st=0,Tt=Ge.length;st<Tt;st++){let Rn=Ge[st],Ze=n.get(Rn);t.bindTexture(i.TEXTURE_2D,Ze.__webglTexture),zt(i.TEXTURE_2D,Rn),Dt(ue.__webglFramebuffer,F,Rn,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,0),y(Rn)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let st=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(st=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(st,ye.__webglTexture),zt(st,A),A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)Dt(ue.__webglFramebuffer[Tt],F,A,i.COLOR_ATTACHMENT0,st,Tt);else Dt(ue.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,st,0);y(A)&&f(st),t.unbindTexture()}F.depthBuffer&&Yt(F)}function He(F){let A=F.textures;for(let ue=0,ye=A.length;ue<ye;ue++){let Ge=A[ue];if(y(Ge)){let be=V(F),Bt=n.get(Ge).__webglTexture;t.bindTexture(be,Bt),f(be),t.unbindTexture()}}}let je=[],z=[];function qt(F){if(F.samples>0){if(Ct(F)===!1){let A=F.textures,ue=F.width,ye=F.height,Ge=i.COLOR_BUFFER_BIT,be=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(F),st=A.length>1;if(st)for(let Tt=0;Tt<A.length;Tt++)t.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Tt=0;Tt<A.length;Tt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Ge|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Ge|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Tt]);let Rn=n.get(A[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rn,0)}i.blitFramebuffer(0,0,ue,ye,0,0,ue,ye,Ge,i.NEAREST),c===!0&&(je.length=0,z.length=0,je.push(i.COLOR_ATTACHMENT0+Tt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(je.push(be),z.push(be),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let Tt=0;Tt<A.length;Tt++){t.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Tt]);let Rn=n.get(A[Tt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Rn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ke(F){return Math.min(s.maxSamples,F.samples)}function Ct(F){let A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function at(F){let A=a.render.frame;u.get(F)!==A&&(u.set(F,A),F.update())}function an(F,A){let ue=F.colorSpace,ye=F.format,Ge=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ue!==Qa&&ue!==$r&&(zn.getTransfer(ue)===Yn?(ye!==Cs||Ge!==Sr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ue)),A}function wt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(d.width=F.naturalWidth||F.width,d.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(d.width=F.displayWidth,d.height=F.displayHeight):(d.width=F.width,d.height=F.height),d}this.allocateTextureUnit=ve,this.resetTextureUnits=Fe,this.setTexture2D=Z,this.setTexture2DArray=we,this.setTexture3D=qe,this.setTextureCube=_e,this.rebindTextures=Nt,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Ct}function Zb(i,e){function t(n,s=$r){let r,a=zn.getTransfer(s);if(n===Sr)return i.UNSIGNED_BYTE;if(n===Kh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$h)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hp)return i.BYTE;if(n===Vp)return i.SHORT;if(n===cl)return i.UNSIGNED_SHORT;if(n===Yh)return i.INT;if(n===Pa)return i.UNSIGNED_INT;if(n===Js)return i.FLOAT;if(n===Ji)return i.HALF_FLOAT;if(n===Wp)return i.ALPHA;if(n===qp)return i.RGB;if(n===Cs)return i.RGBA;if(n===Xp)return i.LUMINANCE;if(n===Zp)return i.LUMINANCE_ALPHA;if(n===Ya)return i.DEPTH_COMPONENT;if(n===Ja)return i.DEPTH_STENCIL;if(n===Yp)return i.RED;if(n===Jh)return i.RED_INTEGER;if(n===Kp)return i.RG;if(n===Qh)return i.RG_INTEGER;if(n===jh)return i.RGBA_INTEGER;if(n===Ic||n===Lc||n===Dc||n===Uc)if(a===Yn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ic)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ic)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ef||n===tf||n===nf||n===sf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ef)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rf||n===af||n===of)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rf||n===af)return a===Yn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===of)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lf||n===cf||n===uf||n===hf||n===ff||n===df||n===pf||n===mf||n===gf||n===vf||n===xf||n===_f||n===yf||n===Mf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lf)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cf)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uf)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hf)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ff)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===df)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pf)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mf)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gf)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vf)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xf)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_f)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yf)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mf)return a===Yn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===bf||n===Sf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return a===Yn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$p||n===wf||n===Ef||n===Tf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ef)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Yb={type:"move"},Bc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(let P of e.hand.values()){let y=t.getJointPose(P,n),f=this._getHandJoint(d,P);y!==null&&(f.matrix.fromArray(y.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=y.radius),f.visible=y!==null}let u=d.joints["index-finger-tip"],v=d.joints["thumb-tip"],_=u.position.distanceTo(v.position),M=.02,E=.005;d.inputState.pinching&&_>M+E?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&_<=M-E&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$b=`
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

}`,vm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new $i,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:Kb,fragmentShader:$b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wn(new Rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xm=class extends Xr{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,d=null,u=null,v=null,_=null,M=null,E=null,P=new vm,y=t.getContextAttributes(),f=null,V=null,O=[],D=[],oe=new Qe,$=null,ee=new cs;ee.viewport=new Jn;let he=new cs;he.viewport=new Jn;let N=[ee,he],L=new Ph,K=null,Fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ue){let We=O[Ue];return We===void 0&&(We=new Bc,O[Ue]=We),We.getTargetRaySpace()},this.getControllerGrip=function(Ue){let We=O[Ue];return We===void 0&&(We=new Bc,O[Ue]=We),We.getGripSpace()},this.getHand=function(Ue){let We=O[Ue];return We===void 0&&(We=new Bc,O[Ue]=We),We.getHandSpace()};function ve(Ue){let We=D.indexOf(Ue.inputSource);if(We===-1)return;let Dt=O[We];Dt!==void 0&&(Dt.update(Ue.inputSource,Ue.frame,d||a),Dt.dispatchEvent({type:Ue.type,data:Ue.inputSource}))}function Re(){s.removeEventListener("select",ve),s.removeEventListener("selectstart",ve),s.removeEventListener("selectend",ve),s.removeEventListener("squeeze",ve),s.removeEventListener("squeezestart",ve),s.removeEventListener("squeezeend",ve),s.removeEventListener("end",Re),s.removeEventListener("inputsourceschange",Z);for(let Ue=0;Ue<O.length;Ue++){let We=D[Ue];We!==null&&(D[Ue]=null,O[Ue].disconnect(We))}K=null,Fe=null,P.reset(),e.setRenderTarget(f),M=null,_=null,v=null,s=null,V=null,bn.stop(),n.isPresenting=!1,e.setPixelRatio($),e.setSize(oe.width,oe.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ue){r=Ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ue){o=Ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(Ue){d=Ue},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return s},this.setSession=async function(Ue){if(s=Ue,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",ve),s.addEventListener("selectstart",ve),s.addEventListener("selectend",ve),s.addEventListener("squeeze",ve),s.addEventListener("squeezestart",ve),s.addEventListener("squeezeend",ve),s.addEventListener("end",Re),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),$=e.getPixelRatio(),e.getSize(oe),s.renderState.layers===void 0){let We={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};M=new XRWebGLLayer(s,t,We),s.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),V=new bi(M.framebufferWidth,M.framebufferHeight,{format:Cs,type:Sr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let We=null,Dt=null,it=null;y.depth&&(it=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,We=y.stencil?Ja:Ya,Dt=y.stencil?oo:Pa);let Kt={colorFormat:t.RGBA8,depthFormat:it,scaleFactor:r};v=new XRWebGLBinding(s,t),_=v.createProjectionLayer(Kt),s.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),V=new bi(_.textureWidth,_.textureHeight,{format:Cs,type:Sr,depthTexture:new pc(_.textureWidth,_.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,We),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}V.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await s.requestReferenceSpace(o),bn.setContext(s),bn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return P.getDepthTexture()};function Z(Ue){for(let We=0;We<Ue.removed.length;We++){let Dt=Ue.removed[We],it=D.indexOf(Dt);it>=0&&(D[it]=null,O[it].disconnect(Dt))}for(let We=0;We<Ue.added.length;We++){let Dt=Ue.added[We],it=D.indexOf(Dt);if(it===-1){for(let Yt=0;Yt<O.length;Yt++)if(Yt>=D.length){D.push(Dt),it=Yt;break}else if(D[Yt]===null){D[Yt]=Dt,it=Yt;break}if(it===-1)break}let Kt=O[it];Kt&&Kt.connect(Dt)}}let we=new se,qe=new se;function _e(Ue,We,Dt){we.setFromMatrixPosition(We.matrixWorld),qe.setFromMatrixPosition(Dt.matrixWorld);let it=we.distanceTo(qe),Kt=We.projectionMatrix.elements,Yt=Dt.projectionMatrix.elements,Nt=Kt[14]/(Kt[10]-1),Sn=Kt[14]/(Kt[10]+1),He=(Kt[9]+1)/Kt[5],je=(Kt[9]-1)/Kt[5],z=(Kt[8]-1)/Kt[0],qt=(Yt[8]+1)/Yt[0],Ke=Nt*z,Ct=Nt*qt,at=it/(-z+qt),an=at*-z;if(We.matrixWorld.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.translateX(an),Ue.translateZ(at),Ue.matrixWorld.compose(Ue.position,Ue.quaternion,Ue.scale),Ue.matrixWorldInverse.copy(Ue.matrixWorld).invert(),Kt[10]===-1)Ue.projectionMatrix.copy(We.projectionMatrix),Ue.projectionMatrixInverse.copy(We.projectionMatrixInverse);else{let wt=Nt+at,F=Sn+at,A=Ke-an,ue=Ct+(it-an),ye=He*Sn/F*wt,Ge=je*Sn/F*wt;Ue.projectionMatrix.makePerspective(A,ue,ye,Ge,wt,F),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert()}}function nt(Ue,We){We===null?Ue.matrixWorld.copy(Ue.matrix):Ue.matrixWorld.multiplyMatrices(We.matrixWorld,Ue.matrix),Ue.matrixWorldInverse.copy(Ue.matrixWorld).invert()}this.updateCamera=function(Ue){if(s===null)return;let We=Ue.near,Dt=Ue.far;P.texture!==null&&(P.depthNear>0&&(We=P.depthNear),P.depthFar>0&&(Dt=P.depthFar)),L.near=he.near=ee.near=We,L.far=he.far=ee.far=Dt,(K!==L.near||Fe!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),K=L.near,Fe=L.far),ee.layers.mask=Ue.layers.mask|2,he.layers.mask=Ue.layers.mask|4,L.layers.mask=ee.layers.mask|he.layers.mask;let it=Ue.parent,Kt=L.cameras;nt(L,it);for(let Yt=0;Yt<Kt.length;Yt++)nt(Kt[Yt],it);Kt.length===2?_e(L,ee,he):L.projectionMatrix.copy(ee.projectionMatrix),Ne(Ue,L,it)};function Ne(Ue,We,Dt){Dt===null?Ue.matrix.copy(We.matrixWorld):(Ue.matrix.copy(Dt.matrixWorld),Ue.matrix.invert(),Ue.matrix.multiply(We.matrixWorld)),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.updateMatrixWorld(!0),Ue.projectionMatrix.copy(We.projectionMatrix),Ue.projectionMatrixInverse.copy(We.projectionMatrixInverse),Ue.isPerspectiveCamera&&(Ue.fov=sh*2*Math.atan(1/Ue.projectionMatrix.elements[5]),Ue.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(_===null&&M===null))return c},this.setFoveation=function(Ue){c=Ue,_!==null&&(_.fixedFoveation=Ue),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Ue)},this.hasDepthSensing=function(){return P.texture!==null},this.getDepthSensingMesh=function(){return P.getMesh(L)};let Rt=null;function zt(Ue,We){if(u=We.getViewerPose(d||a),E=We,u!==null){let Dt=u.views;M!==null&&(e.setRenderTargetFramebuffer(V,M.framebuffer),e.setRenderTarget(V));let it=!1;Dt.length!==L.cameras.length&&(L.cameras.length=0,it=!0);for(let Yt=0;Yt<Dt.length;Yt++){let Nt=Dt[Yt],Sn=null;if(M!==null)Sn=M.getViewport(Nt);else{let je=v.getViewSubImage(_,Nt);Sn=je.viewport,Yt===0&&(e.setRenderTargetTextures(V,je.colorTexture,_.ignoreDepthValues?void 0:je.depthStencilTexture),e.setRenderTarget(V))}let He=N[Yt];He===void 0&&(He=new cs,He.layers.enable(Yt),He.viewport=new Jn,N[Yt]=He),He.matrix.fromArray(Nt.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Nt.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Sn.x,Sn.y,Sn.width,Sn.height),Yt===0&&(L.matrix.copy(He.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),it===!0&&L.cameras.push(He)}let Kt=s.enabledFeatures;if(Kt&&Kt.includes("depth-sensing")){let Yt=v.getDepthInformation(Dt[0]);Yt&&Yt.isValid&&Yt.texture&&P.init(e,Yt,s.renderState)}}for(let Dt=0;Dt<O.length;Dt++){let it=D[Dt],Kt=O[Dt];it!==null&&Kt!==void 0&&Kt.update(it,We,d||a)}Rt&&Rt(Ue,We),We.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:We}),E=null}let bn=new Nv;bn.setAnimationLoop(zt),this.setAnimationLoop=function(Ue){Rt=Ue},this.dispose=function(){}}},ho=new Ks,Jb=new fi;function Qb(i,e){function t(y,f){y.matrixAutoUpdate===!0&&y.updateMatrix(),f.value.copy(y.matrix)}function n(y,f){f.color.getRGB(y.fogColor.value,em(i)),f.isFog?(y.fogNear.value=f.near,y.fogFar.value=f.far):f.isFogExp2&&(y.fogDensity.value=f.density)}function s(y,f,V,O,D){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(y,f):f.isMeshToonMaterial?(r(y,f),v(y,f)):f.isMeshPhongMaterial?(r(y,f),u(y,f)):f.isMeshStandardMaterial?(r(y,f),_(y,f),f.isMeshPhysicalMaterial&&M(y,f,D)):f.isMeshMatcapMaterial?(r(y,f),E(y,f)):f.isMeshDepthMaterial?r(y,f):f.isMeshDistanceMaterial?(r(y,f),P(y,f)):f.isMeshNormalMaterial?r(y,f):f.isLineBasicMaterial?(a(y,f),f.isLineDashedMaterial&&o(y,f)):f.isPointsMaterial?c(y,f,V,O):f.isSpriteMaterial?d(y,f):f.isShadowMaterial?(y.color.value.copy(f.color),y.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(y,f){y.opacity.value=f.opacity,f.color&&y.diffuse.value.copy(f.color),f.emissive&&y.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(y.map.value=f.map,t(f.map,y.mapTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.bumpMap&&(y.bumpMap.value=f.bumpMap,t(f.bumpMap,y.bumpMapTransform),y.bumpScale.value=f.bumpScale,f.side===Bi&&(y.bumpScale.value*=-1)),f.normalMap&&(y.normalMap.value=f.normalMap,t(f.normalMap,y.normalMapTransform),y.normalScale.value.copy(f.normalScale),f.side===Bi&&y.normalScale.value.negate()),f.displacementMap&&(y.displacementMap.value=f.displacementMap,t(f.displacementMap,y.displacementMapTransform),y.displacementScale.value=f.displacementScale,y.displacementBias.value=f.displacementBias),f.emissiveMap&&(y.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,y.emissiveMapTransform)),f.specularMap&&(y.specularMap.value=f.specularMap,t(f.specularMap,y.specularMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest);let V=e.get(f),O=V.envMap,D=V.envMapRotation;O&&(y.envMap.value=O,ho.copy(D),ho.x*=-1,ho.y*=-1,ho.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(ho.y*=-1,ho.z*=-1),y.envMapRotation.value.setFromMatrix4(Jb.makeRotationFromEuler(ho)),y.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=f.reflectivity,y.ior.value=f.ior,y.refractionRatio.value=f.refractionRatio),f.lightMap&&(y.lightMap.value=f.lightMap,y.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,y.lightMapTransform)),f.aoMap&&(y.aoMap.value=f.aoMap,y.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,y.aoMapTransform))}function a(y,f){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,f.map&&(y.map.value=f.map,t(f.map,y.mapTransform))}function o(y,f){y.dashSize.value=f.dashSize,y.totalSize.value=f.dashSize+f.gapSize,y.scale.value=f.scale}function c(y,f,V,O){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,y.size.value=f.size*V,y.scale.value=O*.5,f.map&&(y.map.value=f.map,t(f.map,y.uvTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest)}function d(y,f){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,y.rotation.value=f.rotation,f.map&&(y.map.value=f.map,t(f.map,y.mapTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest)}function u(y,f){y.specular.value.copy(f.specular),y.shininess.value=Math.max(f.shininess,1e-4)}function v(y,f){f.gradientMap&&(y.gradientMap.value=f.gradientMap)}function _(y,f){y.metalness.value=f.metalness,f.metalnessMap&&(y.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,y.metalnessMapTransform)),y.roughness.value=f.roughness,f.roughnessMap&&(y.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,y.roughnessMapTransform)),f.envMap&&(y.envMapIntensity.value=f.envMapIntensity)}function M(y,f,V){y.ior.value=f.ior,f.sheen>0&&(y.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),y.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(y.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,y.sheenColorMapTransform)),f.sheenRoughnessMap&&(y.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,y.sheenRoughnessMapTransform))),f.clearcoat>0&&(y.clearcoat.value=f.clearcoat,y.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(y.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,y.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(y.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Bi&&y.clearcoatNormalScale.value.negate())),f.dispersion>0&&(y.dispersion.value=f.dispersion),f.iridescence>0&&(y.iridescence.value=f.iridescence,y.iridescenceIOR.value=f.iridescenceIOR,y.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(y.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,y.iridescenceMapTransform)),f.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),f.transmission>0&&(y.transmission.value=f.transmission,y.transmissionSamplerMap.value=V.texture,y.transmissionSamplerSize.value.set(V.width,V.height),f.transmissionMap&&(y.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,y.transmissionMapTransform)),y.thickness.value=f.thickness,f.thicknessMap&&(y.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=f.attenuationDistance,y.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(y.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(y.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=f.specularIntensity,y.specularColor.value.copy(f.specularColor),f.specularColorMap&&(y.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,y.specularColorMapTransform)),f.specularIntensityMap&&(y.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,f){f.matcap&&(y.matcap.value=f.matcap)}function P(y,f){let V=e.get(f).light;y.referencePosition.value.setFromMatrixPosition(V.matrixWorld),y.nearDistance.value=V.shadow.camera.near,y.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(V,O){let D=O.program;n.uniformBlockBinding(V,D)}function d(V,O){let D=s[V.id];D===void 0&&(E(V),D=u(V),s[V.id]=D,V.addEventListener("dispose",y));let oe=O.program;n.updateUBOMapping(V,oe);let $=e.render.frame;r[V.id]!==$&&(_(V),r[V.id]=$)}function u(V){let O=v();V.__bindingPointIndex=O;let D=i.createBuffer(),oe=V.__size,$=V.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,oe,$),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,O,D),D}function v(){for(let V=0;V<o;V++)if(a.indexOf(V)===-1)return a.push(V),V;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(V){let O=s[V.id],D=V.uniforms,oe=V.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let $=0,ee=D.length;$<ee;$++){let he=Array.isArray(D[$])?D[$]:[D[$]];for(let N=0,L=he.length;N<L;N++){let K=he[N];if(M(K,$,N,oe)===!0){let Fe=K.__offset,ve=Array.isArray(K.value)?K.value:[K.value],Re=0;for(let Z=0;Z<ve.length;Z++){let we=ve[Z],qe=P(we);typeof we=="number"||typeof we=="boolean"?(K.__data[0]=we,i.bufferSubData(i.UNIFORM_BUFFER,Fe+Re,K.__data)):we.isMatrix3?(K.__data[0]=we.elements[0],K.__data[1]=we.elements[1],K.__data[2]=we.elements[2],K.__data[3]=0,K.__data[4]=we.elements[3],K.__data[5]=we.elements[4],K.__data[6]=we.elements[5],K.__data[7]=0,K.__data[8]=we.elements[6],K.__data[9]=we.elements[7],K.__data[10]=we.elements[8],K.__data[11]=0):(we.toArray(K.__data,Re),Re+=qe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Fe,K.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function M(V,O,D,oe){let $=V.value,ee=O+"_"+D;if(oe[ee]===void 0)return typeof $=="number"||typeof $=="boolean"?oe[ee]=$:oe[ee]=$.clone(),!0;{let he=oe[ee];if(typeof $=="number"||typeof $=="boolean"){if(he!==$)return oe[ee]=$,!0}else if(he.equals($)===!1)return he.copy($),!0}return!1}function E(V){let O=V.uniforms,D=0,oe=16;for(let ee=0,he=O.length;ee<he;ee++){let N=Array.isArray(O[ee])?O[ee]:[O[ee]];for(let L=0,K=N.length;L<K;L++){let Fe=N[L],ve=Array.isArray(Fe.value)?Fe.value:[Fe.value];for(let Re=0,Z=ve.length;Re<Z;Re++){let we=ve[Re],qe=P(we),_e=D%oe,nt=_e%qe.boundary,Ne=_e+nt;D+=nt,Ne!==0&&oe-Ne<qe.storage&&(D+=oe-Ne),Fe.__data=new Float32Array(qe.storage/Float32Array.BYTES_PER_ELEMENT),Fe.__offset=D,D+=qe.storage}}}let $=D%oe;return $>0&&(D+=oe-$),V.__size=D,V.__cache={},this}function P(V){let O={boundary:0,storage:0};return typeof V=="number"||typeof V=="boolean"?(O.boundary=4,O.storage=4):V.isVector2?(O.boundary=8,O.storage=8):V.isVector3||V.isColor?(O.boundary=16,O.storage=12):V.isVector4?(O.boundary=16,O.storage=16):V.isMatrix3?(O.boundary=48,O.storage=48):V.isMatrix4?(O.boundary=64,O.storage=64):V.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",V),O}function y(V){let O=V.target;O.removeEventListener("dispose",y);let D=a.indexOf(O.__bindingPointIndex);a.splice(D,1),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function f(){for(let V in s)i.deleteBuffer(s[V]);a=[],s={},r={}}return{bind:c,update:d,dispose:f}}var Lf=class{constructor(e={}){let{canvas:t=sv(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=a;let E=new Uint32Array(4),P=new Int32Array(4),y=null,f=null,V=[],O=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pi,this.toneMapping=ur,this.toneMappingExposure=1;let D=this,oe=!1,$=0,ee=0,he=null,N=-1,L=null,K=new Jn,Fe=new Jn,ve=null,Re=new mn(0),Z=0,we=t.width,qe=t.height,_e=1,nt=null,Ne=null,Rt=new Jn(0,0,we,qe),zt=new Jn(0,0,we,qe),bn=!1,Ue=new dc,We=!1,Dt=!1,it=new fi,Kt=new fi,Yt=new se,Nt=new Jn,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function je(){return he===null?_e:1}let z=n;function qt(I,Y){return t.getContext(I,Y)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",bt,!1),z===null){let Y="webgl2";if(z=qt(Y,I),z===null)throw qt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Ke,Ct,at,an,wt,F,A,ue,ye,Ge,be,Bt,st,Tt,Rn,Ze,gt,nn,ln,Pt,cn,un,Cn,ne;function vt(){Ke=new gM(z),Ke.init(),un=new Zb(z,Ke),Ct=new uM(z,Ke,e,un),at=new qb(z,Ke),Ct.reverseDepthBuffer&&_&&at.buffers.depth.setReversed(!0),an=new _M(z),wt=new Lb,F=new Xb(z,Ke,at,wt,Ct,un,an),A=new fM(D),ue=new mM(D),ye=new T_(z),Cn=new lM(z,ye),Ge=new vM(z,ye,an,Cn),be=new MM(z,Ge,ye,an),ln=new yM(z,Ct,F),Ze=new hM(wt),Bt=new Ib(D,A,ue,Ke,Ct,Cn,Ze),st=new Qb(D,wt),Tt=new Ub,Rn=new kb(Ke),nn=new oM(D,A,ue,at,be,M,c),gt=new Gb(D,be,Ct),ne=new jb(z,an,Ct,at),Pt=new cM(z,Ke,an),cn=new xM(z,Ke,an),an.programs=Bt.programs,D.capabilities=Ct,D.extensions=Ke,D.properties=wt,D.renderLists=Tt,D.shadowMap=gt,D.state=at,D.info=an}vt();let Ee=new xm(D,z);this.xr=Ee,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let I=Ke.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ke.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(I){I!==void 0&&(_e=I,this.setSize(we,qe,!1))},this.getSize=function(I){return I.set(we,qe)},this.setSize=function(I,Y,pe=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}we=I,qe=Y,t.width=Math.floor(I*_e),t.height=Math.floor(Y*_e),pe===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(we*_e,qe*_e).floor()},this.setDrawingBufferSize=function(I,Y,pe){we=I,qe=Y,_e=pe,t.width=Math.floor(I*pe),t.height=Math.floor(Y*pe),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(K)},this.getViewport=function(I){return I.copy(Rt)},this.setViewport=function(I,Y,pe,xe){I.isVector4?Rt.set(I.x,I.y,I.z,I.w):Rt.set(I,Y,pe,xe),at.viewport(K.copy(Rt).multiplyScalar(_e).round())},this.getScissor=function(I){return I.copy(zt)},this.setScissor=function(I,Y,pe,xe){I.isVector4?zt.set(I.x,I.y,I.z,I.w):zt.set(I,Y,pe,xe),at.scissor(Fe.copy(zt).multiplyScalar(_e).round())},this.getScissorTest=function(){return bn},this.setScissorTest=function(I){at.setScissorTest(bn=I)},this.setOpaqueSort=function(I){nt=I},this.setTransparentSort=function(I){Ne=I},this.getClearColor=function(I){return I.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor.apply(nn,arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha.apply(nn,arguments)},this.clear=function(I=!0,Y=!0,pe=!0){let xe=0;if(I){let le=!1;if(he!==null){let ze=he.texture.format;le=ze===jh||ze===Qh||ze===Jh}if(le){let ze=he.texture.type,ut=ze===Sr||ze===Pa||ze===cl||ze===oo||ze===Kh||ze===$h,St=nn.getClearColor(),Ut=nn.getClearAlpha(),xt=St.r,$e=St.g,Pe=St.b;ut?(E[0]=xt,E[1]=$e,E[2]=Pe,E[3]=Ut,z.clearBufferuiv(z.COLOR,0,E)):(P[0]=xt,P[1]=$e,P[2]=Pe,P[3]=Ut,z.clearBufferiv(z.COLOR,0,P))}else xe|=z.COLOR_BUFFER_BIT}Y&&(xe|=z.DEPTH_BUFFER_BIT),pe&&(xe|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",bt,!1),nn.dispose(),Tt.dispose(),Rn.dispose(),wt.dispose(),A.dispose(),ue.dispose(),be.dispose(),Cn.dispose(),ne.dispose(),Bt.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",vl),Ee.removeEventListener("sessionend",xl),hr.stop()};function ke(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),oe=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),oe=!1;let I=an.autoReset,Y=gt.enabled,pe=gt.autoUpdate,xe=gt.needsUpdate,le=gt.type;vt(),an.autoReset=I,gt.enabled=Y,gt.autoUpdate=pe,gt.needsUpdate=xe,gt.type=le}function bt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function dn(I){let Y=I.target;Y.removeEventListener("dispose",dn),On(Y)}function On(I){Qn(I),wt.remove(I)}function Qn(I){let Y=wt.get(I).programs;Y!==void 0&&(Y.forEach(function(pe){Bt.releaseProgram(pe)}),I.isShaderMaterial&&Bt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,pe,xe,le,ze){Y===null&&(Y=Sn);let ut=le.isMesh&&le.matrixWorld.determinant()<0,St=yl(I,Y,pe,xe,le);at.setMaterial(xe,ut);let Ut=pe.index,xt=1;if(xe.wireframe===!0){if(Ut=Ge.getWireframeAttribute(pe),Ut===void 0)return;xt=2}let $e=pe.drawRange,Pe=pe.attributes.position,xn=$e.start*xt,on=($e.start+$e.count)*xt;ze!==null&&(xn=Math.max(xn,ze.start*xt),on=Math.min(on,(ze.start+ze.count)*xt)),Ut!==null?(xn=Math.max(xn,0),on=Math.min(on,Ut.count)):Pe!=null&&(xn=Math.max(xn,0),on=Math.min(on,Pe.count));let Bn=on-xn;if(Bn<0||Bn===1/0)return;Cn.setup(le,xe,St,pe,Ut);let jn,Ln=Pt;if(Ut!==null&&(jn=ye.get(Ut),Ln=cn,Ln.setIndex(jn)),le.isMesh)xe.wireframe===!0?(at.setLineWidth(xe.wireframeLinewidth*je()),Ln.setMode(z.LINES)):Ln.setMode(z.TRIANGLES);else if(le.isLine){let $t=xe.linewidth;$t===void 0&&($t=1),at.setLineWidth($t*je()),le.isLineSegments?Ln.setMode(z.LINES):le.isLineLoop?Ln.setMode(z.LINE_LOOP):Ln.setMode(z.LINE_STRIP)}else le.isPoints?Ln.setMode(z.POINTS):le.isSprite&&Ln.setMode(z.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)Ln.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))Ln.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let $t=le._multiDrawStarts,wi=le._multiDrawCounts,Dn=le._multiDrawCount,Ei=Ut?ye.get(Ut).bytesPerElement:1,Da=wt.get(xe).currentProgram.getUniforms();for(let _s=0;_s<Dn;_s++)Da.setValue(z,"_gl_DrawID",_s),Ln.render($t[_s]/Ei,wi[_s])}else if(le.isInstancedMesh)Ln.renderInstances(xn,Bn,le.count);else if(pe.isInstancedBufferGeometry){let $t=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,wi=Math.min(pe.instanceCount,$t);Ln.renderInstances(xn,Bn,wi)}else Ln.render(xn,Bn)};function It(I,Y,pe){I.transparent===!0&&I.side===Oi&&I.forceSinglePass===!1?(I.side=Bi,I.needsUpdate=!0,Tr(I,Y,pe),I.side=lr,I.needsUpdate=!0,Tr(I,Y,pe),I.side=Oi):Tr(I,Y,pe)}this.compile=function(I,Y,pe=null){pe===null&&(pe=I),f=Rn.get(pe),f.init(Y),O.push(f),pe.traverseVisible(function(le){le.isLight&&le.layers.test(Y.layers)&&(f.pushLight(le),le.castShadow&&f.pushShadow(le))}),I!==pe&&I.traverseVisible(function(le){le.isLight&&le.layers.test(Y.layers)&&(f.pushLight(le),le.castShadow&&f.pushShadow(le))}),f.setupLights();let xe=new Set;return I.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let ze=le.material;if(ze)if(Array.isArray(ze))for(let ut=0;ut<ze.length;ut++){let St=ze[ut];It(St,pe,le),xe.add(St)}else It(ze,pe,le),xe.add(ze)}),O.pop(),f=null,xe},this.compileAsync=function(I,Y,pe=null){let xe=this.compile(I,Y,pe);return new Promise(le=>{function ze(){if(xe.forEach(function(ut){wt.get(ut).currentProgram.isReady()&&xe.delete(ut)}),xe.size===0){le(I);return}setTimeout(ze,10)}Ke.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Si=null;function is(I){Si&&Si(I)}function vl(){hr.stop()}function xl(){hr.start()}let hr=new Nv;hr.setAnimationLoop(is),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(I){Si=I,Ee.setAnimationLoop(I),I===null?hr.stop():hr.start()},Ee.addEventListener("sessionstart",vl),Ee.addEventListener("sessionend",xl),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(oe===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(Y),Y=Ee.getCamera()),I.isScene===!0&&I.onBeforeRender(D,I,Y,he),f=Rn.get(I,O.length),f.init(Y),O.push(f),Kt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Ue.setFromProjectionMatrix(Kt),Dt=this.localClippingEnabled,We=Ze.init(this.clippingPlanes,Dt),y=Tt.get(I,V.length),y.init(),V.push(y),Ee.enabled===!0&&Ee.isPresenting===!0){let ze=D.xr.getDepthSensingMesh();ze!==null&&Ps(ze,Y,-1/0,D.sortObjects)}Ps(I,Y,0,D.sortObjects),y.finish(),D.sortObjects===!0&&y.sort(nt,Ne),He=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,He&&nn.addToRenderList(y,I),this.info.render.frame++,We===!0&&Ze.beginShadows();let pe=f.state.shadowsArray;gt.render(pe,I,Y),We===!0&&Ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let xe=y.opaque,le=y.transmissive;if(f.setupLights(),Y.isArrayCamera){let ze=Y.cameras;if(le.length>0)for(let ut=0,St=ze.length;ut<St;ut++){let Ut=ze[ut];mo(xe,le,I,Ut)}He&&nn.render(I);for(let ut=0,St=ze.length;ut<St;ut++){let Ut=ze[ut];_l(y,I,Ut,Ut.viewport)}}else le.length>0&&mo(xe,le,I,Y),He&&nn.render(I),_l(y,I,Y);he!==null&&(F.updateMultisampleRenderTarget(he),F.updateRenderTargetMipmap(he)),I.isScene===!0&&I.onAfterRender(D,I,Y),Cn.resetDefaultState(),N=-1,L=null,O.pop(),O.length>0?(f=O[O.length-1],We===!0&&Ze.setGlobalState(D.clippingPlanes,f.state.camera)):f=null,V.pop(),V.length>0?y=V[V.length-1]:y=null};function Ps(I,Y,pe,xe){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)pe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Ue.intersectsSprite(I)){xe&&Nt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Kt);let ut=be.update(I),St=I.material;St.visible&&y.push(I,ut,St,pe,Nt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Ue.intersectsObject(I))){let ut=be.update(I),St=I.material;if(xe&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Nt.copy(I.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Nt.copy(ut.boundingSphere.center)),Nt.applyMatrix4(I.matrixWorld).applyMatrix4(Kt)),Array.isArray(St)){let Ut=ut.groups;for(let xt=0,$e=Ut.length;xt<$e;xt++){let Pe=Ut[xt],xn=St[Pe.materialIndex];xn&&xn.visible&&y.push(I,ut,xn,pe,Nt.z,Pe)}}else St.visible&&y.push(I,ut,St,pe,Nt.z,null)}}let ze=I.children;for(let ut=0,St=ze.length;ut<St;ut++)Ps(ze[ut],Y,pe,xe)}function _l(I,Y,pe,xe){let le=I.opaque,ze=I.transmissive,ut=I.transparent;f.setupLightsView(pe),We===!0&&Ze.setGlobalState(D.clippingPlanes,pe),xe&&at.viewport(K.copy(xe)),le.length>0&&fr(le,Y,pe),ze.length>0&&fr(ze,Y,pe),ut.length>0&&fr(ut,Y,pe),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function mo(I,Y,pe,xe){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[xe.id]===void 0&&(f.state.transmissionRenderTarget[xe.id]=new bi(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?Ji:Sr,minFilter:Ca,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zn.workingColorSpace}));let ze=f.state.transmissionRenderTarget[xe.id],ut=xe.viewport||K;ze.setSize(ut.z,ut.w);let St=D.getRenderTarget();D.setRenderTarget(ze),D.getClearColor(Re),Z=D.getClearAlpha(),Z<1&&D.setClearColor(16777215,.5),D.clear(),He&&nn.render(pe);let Ut=D.toneMapping;D.toneMapping=ur;let xt=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),f.setupLightsView(xe),We===!0&&Ze.setGlobalState(D.clippingPlanes,xe),fr(I,pe,xe),F.updateMultisampleRenderTarget(ze),F.updateRenderTargetMipmap(ze),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Pe=0,xn=Y.length;Pe<xn;Pe++){let on=Y[Pe],Bn=on.object,jn=on.geometry,Ln=on.material,$t=on.group;if(Ln.side===Oi&&Bn.layers.test(xe.layers)){let wi=Ln.side;Ln.side=Bi,Ln.needsUpdate=!0,Qr(Bn,pe,xe,jn,Ln,$t),Ln.side=wi,Ln.needsUpdate=!0,$e=!0}}$e===!0&&(F.updateMultisampleRenderTarget(ze),F.updateRenderTargetMipmap(ze))}D.setRenderTarget(St),D.setClearColor(Re,Z),xt!==void 0&&(xe.viewport=xt),D.toneMapping=Ut}function fr(I,Y,pe){let xe=Y.isScene===!0?Y.overrideMaterial:null;for(let le=0,ze=I.length;le<ze;le++){let ut=I[le],St=ut.object,Ut=ut.geometry,xt=xe===null?ut.material:xe,$e=ut.group;St.layers.test(pe.layers)&&Qr(St,Y,pe,Ut,xt,$e)}}function Qr(I,Y,pe,xe,le,ze){I.onBeforeRender(D,Y,pe,xe,le,ze),I.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),le.onBeforeRender(D,Y,pe,xe,I,ze),le.transparent===!0&&le.side===Oi&&le.forceSinglePass===!1?(le.side=Bi,le.needsUpdate=!0,D.renderBufferDirect(pe,Y,xe,le,I,ze),le.side=lr,le.needsUpdate=!0,D.renderBufferDirect(pe,Y,xe,le,I,ze),le.side=Oi):D.renderBufferDirect(pe,Y,xe,le,I,ze),I.onAfterRender(D,Y,pe,xe,le,ze)}function Tr(I,Y,pe){Y.isScene!==!0&&(Y=Sn);let xe=wt.get(I),le=f.state.lights,ze=f.state.shadowsArray,ut=le.state.version,St=Bt.getParameters(I,le.state,ze,Y,pe),Ut=Bt.getProgramCacheKey(St),xt=xe.programs;xe.environment=I.isMeshStandardMaterial?Y.environment:null,xe.fog=Y.fog,xe.envMap=(I.isMeshStandardMaterial?ue:A).get(I.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,xt===void 0&&(I.addEventListener("dispose",dn),xt=new Map,xe.programs=xt);let $e=xt.get(Ut);if($e!==void 0){if(xe.currentProgram===$e&&xe.lightsStateVersion===ut)return La(I,St),$e}else St.uniforms=Bt.getUniforms(I),I.onBeforeCompile(St,D),$e=Bt.acquireProgram(St,Ut),xt.set(Ut,$e),xe.uniforms=St.uniforms;let Pe=xe.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Pe.clippingPlanes=Ze.uniform),La(I,St),xe.needsLights=Ml(I),xe.lightsStateVersion=ut,xe.needsLights&&(Pe.ambientLightColor.value=le.state.ambient,Pe.lightProbe.value=le.state.probe,Pe.directionalLights.value=le.state.directional,Pe.directionalLightShadows.value=le.state.directionalShadow,Pe.spotLights.value=le.state.spot,Pe.spotLightShadows.value=le.state.spotShadow,Pe.rectAreaLights.value=le.state.rectArea,Pe.ltc_1.value=le.state.rectAreaLTC1,Pe.ltc_2.value=le.state.rectAreaLTC2,Pe.pointLights.value=le.state.point,Pe.pointLightShadows.value=le.state.pointShadow,Pe.hemisphereLights.value=le.state.hemi,Pe.directionalShadowMap.value=le.state.directionalShadowMap,Pe.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Pe.spotShadowMap.value=le.state.spotShadowMap,Pe.spotLightMatrix.value=le.state.spotLightMatrix,Pe.spotLightMap.value=le.state.spotLightMap,Pe.pointShadowMap.value=le.state.pointShadowMap,Pe.pointShadowMatrix.value=le.state.pointShadowMatrix),xe.currentProgram=$e,xe.uniformsList=null,$e}function Ia(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=dl.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function La(I,Y){let pe=wt.get(I);pe.outputColorSpace=Y.outputColorSpace,pe.batching=Y.batching,pe.batchingColor=Y.batchingColor,pe.instancing=Y.instancing,pe.instancingColor=Y.instancingColor,pe.instancingMorph=Y.instancingMorph,pe.skinning=Y.skinning,pe.morphTargets=Y.morphTargets,pe.morphNormals=Y.morphNormals,pe.morphColors=Y.morphColors,pe.morphTargetsCount=Y.morphTargetsCount,pe.numClippingPlanes=Y.numClippingPlanes,pe.numIntersection=Y.numClipIntersection,pe.vertexAlphas=Y.vertexAlphas,pe.vertexTangents=Y.vertexTangents,pe.toneMapping=Y.toneMapping}function yl(I,Y,pe,xe,le){Y.isScene!==!0&&(Y=Sn),F.resetTextureUnits();let ze=Y.fog,ut=xe.isMeshStandardMaterial?Y.environment:null,St=he===null?D.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Qa,Ut=(xe.isMeshStandardMaterial?ue:A).get(xe.envMap||ut),xt=xe.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,$e=!!pe.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),Pe=!!pe.morphAttributes.position,xn=!!pe.morphAttributes.normal,on=!!pe.morphAttributes.color,Bn=ur;xe.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Bn=D.toneMapping);let jn=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Ln=jn!==void 0?jn.length:0,$t=wt.get(xe),wi=f.state.lights;if(We===!0&&(Dt===!0||I!==L)){let ri=I===L&&xe.id===N;Ze.setState(xe,I,ri)}let Dn=!1;xe.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==wi.state.version||$t.outputColorSpace!==St||le.isBatchedMesh&&$t.batching===!1||!le.isBatchedMesh&&$t.batching===!0||le.isBatchedMesh&&$t.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&$t.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&$t.instancing===!1||!le.isInstancedMesh&&$t.instancing===!0||le.isSkinnedMesh&&$t.skinning===!1||!le.isSkinnedMesh&&$t.skinning===!0||le.isInstancedMesh&&$t.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&$t.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&$t.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&$t.instancingMorph===!1&&le.morphTexture!==null||$t.envMap!==Ut||xe.fog===!0&&$t.fog!==ze||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Ze.numPlanes||$t.numIntersection!==Ze.numIntersection)||$t.vertexAlphas!==xt||$t.vertexTangents!==$e||$t.morphTargets!==Pe||$t.morphNormals!==xn||$t.morphColors!==on||$t.toneMapping!==Bn||$t.morphTargetsCount!==Ln)&&(Dn=!0):(Dn=!0,$t.__version=xe.version);let Ei=$t.currentProgram;Dn===!0&&(Ei=Tr(xe,Y,le));let Da=!1,_s=!1,go=!1,qn=Ei.getUniforms(),fs=$t.uniforms;if(at.useProgram(Ei.program)&&(Da=!0,_s=!0,go=!0),xe.id!==N&&(N=xe.id,_s=!0),Da||L!==I){at.buffers.depth.getReversed()?(it.copy(I.projectionMatrix),av(it),ov(it),qn.setValue(z,"projectionMatrix",it)):qn.setValue(z,"projectionMatrix",I.projectionMatrix),qn.setValue(z,"viewMatrix",I.matrixWorldInverse);let ui=qn.map.cameraPosition;ui!==void 0&&ui.setValue(z,Yt.setFromMatrixPosition(I.matrixWorld)),Ct.logarithmicDepthBuffer&&qn.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&qn.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),L!==I&&(L=I,_s=!0,go=!0)}if(le.isSkinnedMesh){qn.setOptional(z,le,"bindMatrix"),qn.setOptional(z,le,"bindMatrixInverse");let ri=le.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),qn.setValue(z,"boneTexture",ri.boneTexture,F))}le.isBatchedMesh&&(qn.setOptional(z,le,"batchingTexture"),qn.setValue(z,"batchingTexture",le._matricesTexture,F),qn.setOptional(z,le,"batchingIdTexture"),qn.setValue(z,"batchingIdTexture",le._indirectTexture,F),qn.setOptional(z,le,"batchingColorTexture"),le._colorsTexture!==null&&qn.setValue(z,"batchingColorTexture",le._colorsTexture,F));let ci=pe.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&ln.update(le,pe,Ei),(_s||$t.receiveShadow!==le.receiveShadow)&&($t.receiveShadow=le.receiveShadow,qn.setValue(z,"receiveShadow",le.receiveShadow)),xe.isMeshGouraudMaterial&&xe.envMap!==null&&(fs.envMap.value=Ut,fs.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),xe.isMeshStandardMaterial&&xe.envMap===null&&Y.environment!==null&&(fs.envMapIntensity.value=Y.environmentIntensity),_s&&(qn.setValue(z,"toneMappingExposure",D.toneMappingExposure),$t.needsLights&&zc(fs,go),ze&&xe.fog===!0&&st.refreshFogUniforms(fs,ze),st.refreshMaterialUniforms(fs,xe,_e,qe,f.state.transmissionRenderTarget[I.id]),dl.upload(z,Ia($t),fs,F)),xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(dl.upload(z,Ia($t),fs,F),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&qn.setValue(z,"center",le.center),qn.setValue(z,"modelViewMatrix",le.modelViewMatrix),qn.setValue(z,"normalMatrix",le.normalMatrix),qn.setValue(z,"modelMatrix",le.matrixWorld),xe.isShaderMaterial||xe.isRawShaderMaterial){let ri=xe.uniformsGroups;for(let ui=0,ks=ri.length;ui<ks;ui++){let Ar=ri[ui];ne.update(Ar,Ei),ne.bind(Ar,Ei)}}return Ei}function zc(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function Ml(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(I,Y,pe){wt.get(I.texture).__webglTexture=Y,wt.get(I.depthTexture).__webglTexture=pe;let xe=wt.get(I);xe.__hasExternalTextures=!0,xe.__autoAllocateDepthBuffer=pe===void 0,xe.__autoAllocateDepthBuffer||Ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),xe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Y){let pe=wt.get(I);pe.__webglFramebuffer=Y,pe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,pe=0){he=I,$=Y,ee=pe;let xe=!0,le=null,ze=!1,ut=!1;if(I){let Ut=wt.get(I);if(Ut.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(z.FRAMEBUFFER,null),xe=!1;else if(Ut.__webglFramebuffer===void 0)F.setupRenderTarget(I);else if(Ut.__hasExternalTextures)F.rebindTextures(I,wt.get(I.texture).__webglTexture,wt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Pe=I.depthTexture;if(Ut.__boundDepthTexture!==Pe){if(Pe!==null&&wt.has(Pe)&&(I.width!==Pe.image.width||I.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(I)}}let xt=I.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ut=!0);let $e=wt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray($e[Y])?le=$e[Y][pe]:le=$e[Y],ze=!0):I.samples>0&&F.useMultisampledRTT(I)===!1?le=wt.get(I).__webglMultisampledFramebuffer:Array.isArray($e)?le=$e[pe]:le=$e,K.copy(I.viewport),Fe.copy(I.scissor),ve=I.scissorTest}else K.copy(Rt).multiplyScalar(_e).floor(),Fe.copy(zt).multiplyScalar(_e).floor(),ve=bn;if(at.bindFramebuffer(z.FRAMEBUFFER,le)&&xe&&at.drawBuffers(I,le),at.viewport(K),at.scissor(Fe),at.setScissorTest(ve),ze){let Ut=wt.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ut.__webglTexture,pe)}else if(ut){let Ut=wt.get(I.texture),xt=Y||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ut.__webglTexture,pe||0,xt)}N=-1},this.readRenderTargetPixels=function(I,Y,pe,xe,le,ze,ut){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=wt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ut!==void 0&&(St=St[ut]),St){at.bindFramebuffer(z.FRAMEBUFFER,St);try{let Ut=I.texture,xt=Ut.format,$e=Ut.type;if(!Ct.textureFormatReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-xe&&pe>=0&&pe<=I.height-le&&z.readPixels(Y,pe,xe,le,un.convert(xt),un.convert($e),ze)}finally{let Ut=he!==null?wt.get(he).__webglFramebuffer:null;at.bindFramebuffer(z.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(I,Y,pe,xe,le,ze,ut){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=wt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ut!==void 0&&(St=St[ut]),St){let Ut=I.texture,xt=Ut.format,$e=Ut.type;if(!Ct.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=I.width-xe&&pe>=0&&pe<=I.height-le){at.bindFramebuffer(z.FRAMEBUFFER,St);let Pe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Pe),z.bufferData(z.PIXEL_PACK_BUFFER,ze.byteLength,z.STREAM_READ),z.readPixels(Y,pe,xe,le,un.convert(xt),un.convert($e),0);let xn=he!==null?wt.get(he).__webglFramebuffer:null;at.bindFramebuffer(z.FRAMEBUFFER,xn);let on=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await rv(z,on,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Pe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ze),z.deleteBuffer(Pe),z.deleteSync(on),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Y=null,pe=0){I.isTexture!==!0&&(lo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1]);let xe=Math.pow(2,-pe),le=Math.floor(I.image.width*xe),ze=Math.floor(I.image.height*xe),ut=Y!==null?Y.x:0,St=Y!==null?Y.y:0;F.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,pe,0,0,ut,St,le,ze),at.unbindTexture()};let bl=z.createFramebuffer(),kc=z.createFramebuffer();this.copyTextureToTexture=function(I,Y,pe=null,xe=null,le=0,ze=null){I.isTexture!==!0&&(lo("WebGLRenderer: copyTextureToTexture function signature has changed."),xe=arguments[0]||null,I=arguments[1],Y=arguments[2],ze=arguments[3]||0,pe=null),ze===null&&(le!==0?(lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ze=le,le=0):ze=0);let ut,St,Ut,xt,$e,Pe,xn,on,Bn,jn=I.isCompressedTexture?I.mipmaps[ze]:I.image;if(pe!==null)ut=pe.max.x-pe.min.x,St=pe.max.y-pe.min.y,Ut=pe.isBox3?pe.max.z-pe.min.z:1,xt=pe.min.x,$e=pe.min.y,Pe=pe.isBox3?pe.min.z:0;else{let ci=Math.pow(2,-le);ut=Math.floor(jn.width*ci),St=Math.floor(jn.height*ci),I.isDataArrayTexture?Ut=jn.depth:I.isData3DTexture?Ut=Math.floor(jn.depth*ci):Ut=1,xt=0,$e=0,Pe=0}xe!==null?(xn=xe.x,on=xe.y,Bn=xe.z):(xn=0,on=0,Bn=0);let Ln=un.convert(Y.format),$t=un.convert(Y.type),wi;Y.isData3DTexture?(F.setTexture3D(Y,0),wi=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(F.setTexture2DArray(Y,0),wi=z.TEXTURE_2D_ARRAY):(F.setTexture2D(Y,0),wi=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let Dn=z.getParameter(z.UNPACK_ROW_LENGTH),Ei=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Da=z.getParameter(z.UNPACK_SKIP_PIXELS),_s=z.getParameter(z.UNPACK_SKIP_ROWS),go=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,jn.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,jn.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,xt),z.pixelStorei(z.UNPACK_SKIP_ROWS,$e),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Pe);let qn=I.isDataArrayTexture||I.isData3DTexture,fs=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let ci=wt.get(I),ri=wt.get(Y),ui=wt.get(ci.__renderTarget),ks=wt.get(ri.__renderTarget);at.bindFramebuffer(z.READ_FRAMEBUFFER,ui.__webglFramebuffer),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,ks.__webglFramebuffer);for(let Ar=0;Ar<Ut;Ar++)qn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,wt.get(I).__webglTexture,le,Pe+Ar),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,wt.get(Y).__webglTexture,ze,Bn+Ar)),z.blitFramebuffer(xt,$e,ut,St,xn,on,ut,St,z.DEPTH_BUFFER_BIT,z.NEAREST);at.bindFramebuffer(z.READ_FRAMEBUFFER,null),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(le!==0||I.isRenderTargetTexture||wt.has(I)){let ci=wt.get(I),ri=wt.get(Y);at.bindFramebuffer(z.READ_FRAMEBUFFER,bl),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,kc);for(let ui=0;ui<Ut;ui++)qn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ci.__webglTexture,le,Pe+ui):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ci.__webglTexture,le),fs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ri.__webglTexture,ze,Bn+ui):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ri.__webglTexture,ze),le!==0?z.blitFramebuffer(xt,$e,ut,St,xn,on,ut,St,z.COLOR_BUFFER_BIT,z.NEAREST):fs?z.copyTexSubImage3D(wi,ze,xn,on,Bn+ui,xt,$e,ut,St):z.copyTexSubImage2D(wi,ze,xn,on,xt,$e,ut,St);at.bindFramebuffer(z.READ_FRAMEBUFFER,null),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else fs?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(wi,ze,xn,on,Bn,ut,St,Ut,Ln,$t,jn.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(wi,ze,xn,on,Bn,ut,St,Ut,Ln,jn.data):z.texSubImage3D(wi,ze,xn,on,Bn,ut,St,Ut,Ln,$t,jn):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ze,xn,on,ut,St,Ln,$t,jn.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ze,xn,on,jn.width,jn.height,Ln,jn.data):z.texSubImage2D(z.TEXTURE_2D,ze,xn,on,ut,St,Ln,$t,jn);z.pixelStorei(z.UNPACK_ROW_LENGTH,Dn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ei),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Da),z.pixelStorei(z.UNPACK_SKIP_ROWS,_s),z.pixelStorei(z.UNPACK_SKIP_IMAGES,go),ze===0&&Y.generateMipmaps&&z.generateMipmap(wi),at.unbindTexture()},this.copyTextureToTexture3D=function(I,Y,pe=null,xe=null,le=0){return I.isTexture!==!0&&(lo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),pe=arguments[0]||null,xe=arguments[1]||null,I=arguments[2],Y=arguments[3],le=arguments[4]||0),lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Y,pe,xe,le)},this.initRenderTarget=function(I){wt.get(I).__webglFramebuffer===void 0&&F.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?F.setTextureCube(I,0):I.isData3DTexture?F.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?F.setTexture2DArray(I,0):F.setTexture2D(I,0),at.unbindTexture()},this.resetState=function(){$=0,ee=0,he=null,at.reset(),Cn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=zn._getDrawingBufferColorSpace(e),t.unpackColorSpace=zn._getUnpackColorSpace()}};var Uf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var zs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},tS=new ol(-1,1,1,-1,0,1),ym=class extends ii{constructor(){super(),this.setAttribute("position",new li([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new li([0,2,0,0,2,0],2))}},nS=new ym,Er=class{constructor(e){this._mesh=new Wn(nS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ml=class extends zs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof gn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Jr.clone(e.uniforms),this.material=new gn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Er(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Oc=class extends zs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ff=class extends zs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Nf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Qe);this._width=n.width,this._height=n.height,t=new bi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ji}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ml(Uf),this.copyPass.material.blending=cr,this.clock=new so}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Oc!==void 0&&(a instanceof Oc?n=!0:a instanceof Ff&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Qe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Bf=class extends zs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new mn}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Hv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new mn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gl=class i extends zs{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Qe(e.x,e.y):new Qe(256,256),this.clearColor=new mn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new bi(r,a,{type:Ji}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){let _=new bi(r,a,{type:Ji});_.texture.name="UnrealBloomPass.h"+v,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);let M=new bi(r,a,{type:Ji});M.texture.name="UnrealBloomPass.v"+v,M.texture.generateMipmaps=!1,this.renderTargetsVertical.push(M),r=Math.round(r/2),a=Math.round(a/2)}let o=Hv;this.highPassUniforms=Jr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new Qe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new se(1,1,1),new se(1,1,1),new se(1,1,1),new se(1,1,1),new se(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Uf;this.copyUniforms=Jr.clone(u.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Kr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new mn,this.oldClearAlpha=1,this.basic=new eo,this.fsQuad=new Er(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Qe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Qe(.5,.5)},direction:{value:new Qe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};gl.BlurDirectionX=new Qe(1,0);gl.BlurDirectionY=new Qe(0,1);var Vv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Of=class extends zs{constructor(){super();let e=Vv;this.uniforms=Jr.clone(e.uniforms),this.material=new Ec({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Er(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},zn.getTransfer(this._outputColorSpace)===Yn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ll&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(r);function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let c=null;try{c=document.createElement("canvas").getContext("webgl2")}catch{}if(!c){o("kein-webgl2");return}i.classList.add("lw-3d");let d="";try{let l=c.getExtension("WEBGL_debug_renderer_info");l&&(d=String(c.getParameter(l.UNMASKED_RENDERER_WEBGL)||""));let x=c.getExtension("WEBGL_lose_context");x&&x.loseContext()}catch{}c=null,n.has("grafik")&&(d=n.get("grafik"));let u=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),v=!n.has("alt"),_=(n.get("aus")||"").split(","),M=se,E=(l,x,w)=>new M(l,x,w),P=Math.PI*2,y=(l,x,w)=>Math.min(w,Math.max(x,l)),f=(l,x,w)=>{let p=y((w-l)/(x-l),0,1);return p*p*(3-2*p)},V=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),O=()=>{let l=0;for(let x=0;x<4;x++)l+=V();return(l-2)*.87},D=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new mn().setRGB(l[0],l[1],l[2],Pi));function oe(l,x){l=y(l,0,1)*6;let w=Math.min(5,Math.floor(l));return(x||new mn).copy(D[w]).lerp(D[w+1],l-w)}let $=new mn(1,.97,.92),ee=l=>1.47+.15*l,he=1.05,N={x:0,z:.34};function L(l){let x=[];for(let w=0;w<3;w++){let p=l+w*P/3;x.push([N.x+he*Math.cos(p),N.z+he*Math.sin(p)])}return x}function K(l,x,w,p,C,G){let q=-(l*w+x*p),W=C/G,re=1-W*W*(1-q*q);if(re<0)return null;let te=W*q-Math.sqrt(re);return[W*l+te*w,W*x+te*p]}function Fe(l,x){let w=L(l),p=-50,C=0,G=1,q=0,W=!1,re=[];for(let te=0;te<6;te++){let ce=null;for(let de=0;de<3;de++){let Be=w[de],fe=w[(de+1)%3],et=fe[0]-Be[0],ot=fe[1]-Be[1],ae=G*ot-q*et;if(Math.abs(ae)<1e-9)continue;let lt=((Be[0]-p)*ot-(Be[1]-C)*et)/ae,Vt=((Be[0]-p)*q-(Be[1]-C)*G)/ae;if(lt>1e-6&&Vt>=0&&Vt<=1&&(!ce||lt<ce.t)){let pt=ot,Ye=-et,rt=Math.hypot(pt,Ye);pt/=rt,Ye/=rt;let Et=(Be[0]+fe[0])/2-N.x,ht=(Be[1]+fe[1])/2-N.z;pt*Et+Ye*ht<0&&(pt=-pt,Ye=-Ye),ce={t:lt,nx:pt,nz:Ye,s:Vt,k:de}}}if(!ce)return null;if(p+=G*ce.t,C+=q*ce.t,re.push([p,C,ce.s,ce.k]),W){let de=K(G,q,-ce.nx,-ce.nz,x,1);if(de)return{ein:re[0],aus:[p,C],d:de};let Be=G*ce.nx+q*ce.nz;G-=2*Be*ce.nx,q-=2*Be*ce.nz}else{let de=K(G,q,ce.nx,ce.nz,1,x);if(!de)return null;G=de[0],q=de[1],W=!0}}return null}let ve=0,Re=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let x=Fe(l,ee(.5));if(!x)continue;let w=Math.atan2(x.d[1],x.d[0]);w>.2&&w<Re&&x.ein[2]>.3&&x.ein[2]<.7&&(Re=w,ve=l)}let Z={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},we=l=>y((l-Z.geburt[0])/(Z.geburt[1]-Z.geburt[0]),0,1),qe=Z.bruch,_e=Z.ideen[1]+8e-4,nt={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},Ne=7,Rt=u?.4:.25,zt=-22,bn=[28,45],Ue=60,We=.875,Dt=.74,it=[3.25,5.4*9/16,3.25],Kt=bn[1]+it[1]/2+5-(bn[0]+it[0]/2+4.8),Yt=Ue+Kt;bn.push(bn[1]+Kt);let Nt=0,Sn=1,He=0,je=l=>l>We?l+Nt:l,z=l=>l<=We?l:l<=We+Nt?We:l-Nt,qt=l=>Nt?y((l-We)/Nt,0,1):0,Ke=-18.5,Ct=-4.6,at=-8.6,an=3.6,wt=1.1,F=l=>an*(1-.93*f(at,Ct,l)),A=zt+.8,ue=Ke-.75,ye=ue+.3,Ge=2.6,be=8,Bt=1.26,st=u?1.4:1.9,Tt=.55,Rn=ye+Ge+2.45,Ze=l=>Rn+l*Bt,gt=8.6,nn=1,ln=.35,Pt=1.5,cn=9.4,un=1,Cn=cn+(Ne-1)*un,ne=l=>gt+(l-3)*nn,vt=l=>Pt*(l-3)*(l-3)/9,Ee=l=>2*Pt*(l-3)/(9*nn),ke=l=>cn+l*un,ct=Math.ceil(Yt/Rt)+1,bt=Math.ceil((Cn+2)/Rt)+1,dn=l=>l/(Ne-1),On=[];for(let l=0;l<Ne;l++)On.push(Fe(ve,ee(dn(l))));let Qn=On[0].ein[0],It=[{s:bn[0],b:5.2,h:it[0],u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:bn[1],b:5.4,h:it[1],u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"},{s:bn[2],b:5.2,h:it[2],u:.42,leit:3,leitText:"den eigenen Carport selbst planen, in 3D",name:"Zimmerei Schophuis",url:"https://schophuis.leonossendorf.de/bausatz/",hell:.64,gamma:1.3}];It.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=oe(l.u)});let Si=new Float32Array(Ne),is=u?Cn+1.05:Cn+.15;function vl(l,x,w){let p=It[l];return x!==p.leit?0:l===It.length-1?1-f(p.unten_s+.6,p.unten_s+3,w):1}let xl=E(),hr=E(),Ps=[0,0,0,0];function _l(l,x,w){let p=x.d[1]/x.d[0],C=x.aus[1],G=x.aus[0],q=ne(l),W=ke(l),re=2*(G+(q-C)/p)-W,te=Math.max(W-re,.5),ce=y((w-re)/te,0,1);return w<=re?(Ps[0]=C+p*(w-G),Ps[1]=p):w>=W?(Ps[0]=q,Ps[1]=0):(Ps[0]=C+p*(re-G)+p*(w-re-te*ce*ce*ce*(1-.5*ce)),Ps[1]=p*(1-ce*ce*(3-2*ce))),Ps[2]=ce,Ps[3]=vt(l)*f(re,W+1.5,w),Ps}function mo(l,x,w,p,C){let G=w[l],q=f(1.5,6,x),W=(G.aus[0]+G.d[0]*x)*(1-q)+x*q,re=_l(l,G,W),te=re[0],ce=re[1],de=re[2],Be=re[3],fe=l===3?0:Be/vt(l);p.set(te,-W,Be),C.set(1,ce,Ee(l)*fe+.42*Math.sin(Math.PI*de)).normalize();let et=l<Ne-1?l+1:l-1;re=_l(et,w[et],W);let ot=Math.max(.012,Math.hypot(re[0]-te,re[3]-Be)/Math.sqrt(1+ce*ce)*.52),ae=Math.min(ot,ln)*(1+(l===It[0].leit?.78:.55)*Si[l]*f(cn-1.2,cn-.2,x)),lt=1-f(.8,1.15,ot/ln);for(let Ye=0;Ye<It.length;Ye++){let rt=It[Ye],Et=Ye===It.length-1;if(x<rt.oben_s-7||!Et&&x>rt.unten_s+6.4)continue;let ht=f(rt.oben_s-7,rt.oben_s-.8,x)*(Et?1:1-f(rt.unten_s+.8,rt.unten_s+6.4,x)),ge=0,Zt=0;for(let _n=0;_n<Ne;_n++){let Tn=1+1.4*vl(Ye,_n,x);ge+=Tn,_n<l&&(Zt+=Tn)}let ft=1+1.4*vl(Ye,l,x);xl.set(gt+((Zt+ft/2)/ge-.5)*rt.b,-x,-.06),p.lerp(xl,ht),hr.set(1,0,0),C.lerp(hr,ht).normalize(),ae+=(ft/ge*rt.b/2*1.02-ae)*ht,lt=Math.max(lt,ht)}let Vt=It[It.length-1].unten_s+.8,pt=y((x-Vt)/(Yt-.15-Vt),0,1);return pt>0&&(p.x+=(gt-p.x)*pt,p.z*=1-pt,ae=Math.max(.012,ae*(1-pt)*(1+1.8*pt))),[ae,lt]}let fr=new Float32Array(ct*Ne*4),Qr=new Float32Array(ct*Ne*4),Tr=E(),Ia=E(),La=On;function yl(l,x){La=l;for(let w=0;w<Ne;w++)for(let p=0;p<x;p++){let C=mo(w,p*Rt,l,Tr,Ia),G=(w*ct+p)*4;fr[G]=Tr.x,fr[G+1]=Tr.y,fr[G+2]=Tr.z,fr[G+3]=C[0],Qr[G]=Ia.x,Qr[G+1]=Ia.y,Qr[G+2]=Ia.z,Qr[G+3]=C[1]}}yl(On,ct);function zc(l){let x=new il(l,ct,Ne,Cs,Js);return x.minFilter=x.magFilter=us,x.needsUpdate=!0,x}let Ml=zc(fr),bl=zc(Qr),kc=!1;function I(l,x){let[w,p,C]=It,G=1-Math.exp(-x*7),q=[f(is,is+.6,l)*(1-f(w.unten_s+2,w.unten_s+4,l)),f(w.unten_s+5.15,w.unten_s+5.75,l)*(1-f(p.unten_s+2,p.unten_s+4,l)),f(p.unten_s+5.15,p.unten_s+5.75,l)*(1-f(C.unten_s+2,C.unten_s+4,l))],W=!1;[w.leit,p.leit,C.leit].forEach((re,te)=>{let ce=Si[re]+(q[te]-Si[re])*G;Math.abs(q[te]-ce)<.002&&(ce=q[te]),ce!==Si[re]&&(Si[re]=ce,W=!0)}),Pe.uLeitA.value=Si[w.leit],Pe.uLeitB.value=Si[p.leit],Pe.uLeitC.value=Si[C.leit],(W||!kc)&&(kc=!0,yl(La,ct),Ml.needsUpdate=!0,bl.needsUpdate=!0)}let Y=new Lf({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),pe=window.devicePixelRatio||1,xe=Math.min(pe,u?1.5:2),le=Math.min(pe,u?1:1.25),ze=v?(function(){let l=(p,C,G)=>({pr:Math.min(pe,p),schein:1,menge:C,ms:G});if(u){let p=[1.5,1.25,1].filter(C=>C<=pe+.01);return p.length||p.push(pe),p.map(C=>l(C,1,0)).concat([l(.85,.55,0),l(.7,.4,0)])}let x=Math.min(pe,2),w=[x];return[1.5,1.25,1].forEach(p=>{p<w[w.length-1]-.01&&w.push(p)}),w.map(p=>l(p,1,4)).concat([l(1,1,0),l(.8,.8,0),l(.65,.55,0),l(.5,.4,0)])})():(function(){let l=[xe];[1.5,1.25,1].forEach(p=>{p<l[l.length-1]-.01&&p>=le-.01&&l.push(p)});let x=l.map(p=>({pr:p,schein:1,menge:1})),w=l[l.length-1];return x.push({pr:w,schein:.62,menge:1},{pr:w,schein:.62,menge:.55}),x})(),ut=1,St=!v||u?0:/swiftshader|basic render|llvmpipe|softpipe/i.test(d)?ze.length-1:/intel(?!.*arc)|radeon(\(tm\)|™)? (vega \d+ )?graphics|mali|adreno|videocore/i.test(d)?ze.findIndex(l=>!l.ms):0,Ut=u||v&&!ze[St].ms?.5:.75;v&&!u&&i.toggleAttribute("data-lw-spar",!ze[St].ms),Y.setPixelRatio(ze[St].pr),Y.setClearColor(0,1);let xt=new nl,$e=new cs(45,1,.05,300),Pe={uFront:{value:zt},uZeit:{value:0},uMaus:{value:new Qe(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:D},tC:{value:Ml},tB:{value:bl},uWelle0:{value:new Jn(0,0,0,-99)},uWelle1:{value:new Jn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new Jn(0,22,0,0)},uStrahlL:{value:new Jn(0,0,0,0)},uRingL:{value:new Jn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},xn=(l,x)=>{let w={};return l.forEach(p=>{w[p]=Pe[p]}),Object.assign(w,x||{})},on={blending:Kr,depthWrite:!1,depthTest:!1,transparent:!0},Bn=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,jn=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Ln=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,$t=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,wi=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${ct}.0; const float NB = ${Ne}.0; const float DS = ${Rt.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${It[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${It[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${It[2].leit}.0))) * uLeitC) * smoothstep(${(cn-1.2).toFixed(2)}, ${(cn-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(cn-1.2).toFixed(2)}, ${(cn-.2).toFixed(2)}, s); }`;(function(){let l=Ne*ct*2,x=new Float32Array(l),w=new Float32Array(l),p=new Float32Array(l),C=[];for(let pt=0,Ye=0;pt<Ne;pt++)for(let rt=0;rt<ct;rt++)for(let Et=0;Et<2;Et++,Ye++)x[Ye]=rt*Rt,w[Ye]=Et?1:-1,p[Ye]=pt;for(let pt=0;pt<Ne;pt++)for(let Ye=0;Ye<ct-1;Ye++){let rt=(pt*ct+Ye)*2;C.push(rt,rt+1,rt+2,rt+1,rt+3,rt+2)}let G=new ii;G.setAttribute("position",new sn(new Float32Array(l*3),3)),G.setAttribute("aS",new sn(x,1)),G.setAttribute("aU",new sn(w,1)),G.setAttribute("aI",new sn(p,1)),G.setIndex(C);let q=new Wn(G,new gn(Object.assign({side:Oi,uniforms:xn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:Bn+jn+wi+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Bn+`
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
          gl_FragColor = vec4(c, 1.0); }`},on)));q.frustumCulled=!1,q.renderOrder=3,xt.add(q),Pe.bandHell=q.material.uniforms.uHell;let W=u?900:2600,re=W*2,te=new Float32Array(re),ce=new Float32Array(re),de=new Float32Array(re),Be=new Float32Array(re),fe=new Float32Array(re),et=new Float32Array(re);for(let pt=0;pt<W;pt++){let Ye=Math.floor(V()*Ne),rt=V()*Yt,Et=(V()*2-1)*.95,ht=1.6+V()*3.4,ge=V()*100;for(let Zt=0;Zt<2;Zt++){let ft=pt*2+Zt;te[ft]=Ye,ce[ft]=rt,de[ft]=Et,Be[ft]=ht,fe[ft]=ge,et[ft]=Zt}}let ot=new ii;ot.setAttribute("position",new sn(new Float32Array(re*3),3)),[["aI",te],["aS0",ce],["aU",de],["aV",Be],["aK",fe],["aEnde",et]].forEach(pt=>ot.setAttribute(pt[0],new sn(pt[1],1)));let ae=pt=>new gn(Object.assign({uniforms:xn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Bn+jn+wi+Ln+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Yt.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${pt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:pt?$t+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},on)),lt=new Yr(ot,ae(!1)),Vt=new Ta(ot,ae(!0));lt.frustumCulled=Vt.frustumCulled=!1,lt.renderOrder=Vt.renderOrder=4,xt.add(lt,Vt),Pe.flussGroesse=Vt.material.uniforms.uGroesse})();let Dn=(function(){let l=u?240:420,x=l*2,w=new Float32Array(x),p=new Float32Array(x),C=[],G=ye-.3,q=Qn+.02;for(let ce=0;ce<l;ce++)for(let de=0;de<2;de++)w[ce*2+de]=G+(q-G)*ce/(l-1),p[ce*2+de]=de?1:-1;for(let ce=0;ce<l-1;ce++){let de=ce*2;C.push(de,de+1,de+2,de+1,de+3,de+2)}let W=new ii;W.setAttribute("position",new sn(new Float32Array(x*3),3)),W.setAttribute("aS",new sn(w,1)),W.setAttribute("aSeite",new sn(p,1)),W.setIndex(C);let re=[];for(let ce=0;ce<be;ce++)re.push(new Jn(99,0,99,0));let te=new Wn(W,new gn(Object.assign({side:Oi,uniforms:xn(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:re}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Bn+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${be}];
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
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},on)));return te.frustumCulled=!1,te.renderOrder=6,te.visible=!1,xt.add(te),te})(),Ei=.46,Da=E(1,0,0),_s=E(0,Math.sin(Ei),-Math.cos(Ei)),go=E(0,Math.cos(Ei),Math.sin(Ei)),qn=u?.7:1.02,fs=.085,ci=new Wn(new Rs(2*qn+1.8,2*qn+1.8),new gn(Object.assign({side:Oi,uniforms:{uZeit:Pe.uZeit,uR:{value:qn},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:qn+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Bn+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},on)));ci.rotation.x=-Math.PI/2+Ei,ci.renderOrder=5,ci.frustumCulled=!1,ci.visible=!1,xt.add(ci);let ri=new Wn(new Rs(1,1),new gn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},on)));ri.renderOrder=11,ri.frustumCulled=!1,ri.visible=!1,xt.add(ri);let ui=new Wn(new Rs(16,16),new gn(Object.assign({side:Oi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},on)));ui.rotation.x=-Math.PI/2+Ei,ui.renderOrder=8,ui.frustumCulled=!1,ui.visible=!1,xt.add(ui);let ks=nt.linie.map((l,x)=>({text:l,j:x,seite:x%2?-1:1,p:[E(),E(),E(),E()],z:new Jn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Ar=(function(){let l=u?56:90,x=be*l*2,w=new Float32Array(x),p=new Float32Array(x),C=new Float32Array(x),G=[];for(let te=0,ce=0;te<be;te++)for(let de=0;de<l;de++)for(let Be=0;Be<2;Be++,ce++)w[ce]=te,p[ce]=de/(l-1),C[ce]=Be?1:-1;for(let te=0;te<be;te++)for(let ce=0;ce<l-1;ce++){let de=(te*l+ce)*2;G.push(de,de+1,de+2,de+1,de+3,de+2)}let q=new ii;q.setAttribute("position",new sn(new Float32Array(x*3),3)),q.setAttribute("aJ",new sn(w,1)),q.setAttribute("aT",new sn(p,1)),q.setAttribute("aSeite",new sn(C,1)),q.setIndex(G);let W=te=>ks.map(ce=>ce.p[te]),re=new Wn(q,new gn(Object.assign({side:Oi,uniforms:xn(["uFront","uZeit"],{uP0:{value:W(0)},uP1:{value:W(1)},uP2:{value:W(2)},uP3:{value:W(3)},uZ:{value:ks.map(te=>te.z)},uBreite:{value:u?.034:.03}}),vertexShader:`uniform vec3 uP0[${be}]; uniform vec3 uP1[${be}]; uniform vec3 uP2[${be}]; uniform vec3 uP3[${be}]; uniform vec4 uZ[${be}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Bn+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},on)));return re.frustumCulled=!1,re.renderOrder=6,re.visible=!1,xt.add(re),re})();function Mm(l,x,w){let p=1-x,[C,G,q,W]=l.p;return w.set(p*p*p*C.x+3*p*p*x*G.x+3*p*x*x*q.x+x*x*x*W.x,p*p*p*C.y+3*p*p*x*G.y+3*p*x*x*q.y+x*x*x*W.y,p*p*p*C.z+3*p*p*x*G.z+3*p*x*x*q.z+x*x*x*W.z)}function Gv(l){ks.forEach(function(x,w){let p=Ze(w),C=(l?.98:1.5)+(l?.1:.2)*(w*7%3)/2,G=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][w]*(l?.45:1),q=(l?1.75:2.05)+.14*(w*5%3),[W,re,te,ce]=x.p;if(ce.set(0,-(p-Tt),0),W.set(x.seite*C,ce.y+q,G),re.set(W.x*.42,W.y-.22,W.z*.42),te.copy(ce),te.y+=.95,a){let de=new se,Be=0,fe=1;for(let ae=0;ae<22;ae++){let lt=(Be+fe)/2;Mm(x,lt,de),Math.hypot(de.x,de.z)>.09?Be=lt:fe=lt}Mm(x,fe,de),x.pT=(x.pT||new se).copy(de);let et=0,ot=1;for(let ae=0;ae<22;ae++){let lt=(et+ot)/2;lt*lt*(3-2*lt)*.55+lt*.45<fe?et=lt:ot=lt}x.vor=(1-ot)*st}})}let Sl=Vf();Sl.visible=!1;let Hc=u?8:16,Hs=14,Ua=(function(){let l=Hc*(Hs+1)*2,x=new Float32Array(l*3),w=new Float32Array(l*3),p=new Float32Array(l),C=new Float32Array(l),G=new Float32Array(l),q=new Float32Array(l),W=[];for(let de=0;de<Hc;de++)for(let Be=0;Be<=Hs;Be++)for(let fe=0;fe<2;fe++){let et=(de*(Hs+1)+Be)*2+fe;p[et]=fe?1:-1,C[et]=Be/Hs}for(let de=0;de<Hc;de++)for(let Be=0;Be<Hs;Be++){let fe=(de*(Hs+1)+Be)*2;W.push(fe,fe+1,fe+2,fe+1,fe+3,fe+2)}let re=new ii;re.setAttribute("position",new sn(x,3).setUsage(Qs)),re.setAttribute("aTan",new sn(w,3).setUsage(Qs)),re.setAttribute("aSeite",new sn(p,1)),re.setAttribute("aK",new sn(C,1)),re.setAttribute("aA",new sn(G,1).setUsage(Qs)),re.setAttribute("aB",new sn(q,1).setUsage(Qs)),re.setIndex(W);let te=new Wn(re,new gn(Object.assign({side:Oi,uniforms:xn(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},on)));te.frustumCulled=!1,te.renderOrder=7,te.visible=!1,xt.add(te);let ce=[];for(let de=Hc-1;de>=0;de--)ce.push(de);return{m:te,g:re,pos:x,tan:w,aa:G,bb:q,frei:ce}})();function Wv(){return Ua.frei.length?Ua.frei.pop():-1}function bm(l){l.schweif>=0&&(Ua.frei.push(l.schweif),l.schweif=-1)}let Vc=[-1,-.9,1.5,1.6],Hi=u?88:156,yt=[],Vs=new ii,Sm=new Float32Array(Hi*6),zf=new Float32Array(Hi*2),Gc=new Float32Array(Hi*2),wm=new Float32Array(Hi*2),kf=new Float32Array(Hi*2);(function(){let l=nt.ideen,x=u?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],w=[.24,.36,.48,.9],p=0,C=0;for(let q=0;q<Hi;q++){let W=(q+V()*.8)/Hi,re=!1,te=W<.55?.26+.58*W/.55:.84+.145*(W-.55)/.45,ce,de,Be;if(re)ce=x[q][0],de=x[q][1],Be=x[q][2];else{let Zt=V()*P,ft=(.55+.45*V())*(.85+.75*te);ce=Math.cos(Zt)*ft*(u?1:1.3),de=Math.sin(Zt)*ft*(u?1.5:1),de<.12&&(de=.12+(.12-de)*.7),Be=O()*1}let fe=te-.25*V()*V(),et=V()*P,ot=Math.acos(V()*2-1),ae=(u?1.3:1.75)+Math.pow(V(),.8)*(u?1.25:2.15),lt=E(Math.sin(ot)*Math.cos(et)*ae*(u?.85:1.25),Math.cos(ot)*ae,Math.sin(ot)*Math.sin(et)*ae);lt.y<0?lt.y*=.4:u&&(lt.y*=1.4);let Vt="",pt=te>.84?.1+.04*V():.14+.04*V(),Ye=V()*100,rt=V(),Et=Math.pow(V(),2.6),ht=.62+.45*rt+1*Et,ge=.42+1.9*Et;yt.push({g:te,auf:Math.max(0,te-fe),reise:pt,ab:E(ce,de,Be),heim:E(),weit:lt,k:Ye,gr:ht,hell:ge,text:Vt,versteckt:!re,sicht:0,ort:E(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),wm[q*2+1]=1}yt.forEach(function(q){let W=q.k*.6180339%1;q.geb=y(Math.min(.74*W,.06+1.5*(q.g-q.reise)-.1),0,.74)}),Vs.setAttribute("position",new sn(Sm,3).setUsage(Qs)),Vs.setAttribute("aA",new sn(zf,1).setUsage(Qs)),Vs.setAttribute("aG",new sn(Gc,1)),Vs.setAttribute("aEnde",new sn(wm,1)),Vs.setAttribute("aS",new sn(kf,1).setUsage(Qs));for(let q=0;q<Hi;q++)Gc[q*2]=Gc[q*2+1]=yt[q].gr;let G=new Float32Array(Hi*2);for(let q=0;q<Hi;q++)G[q*2]=G[q*2+1]=yt[q].k;Vs.setAttribute("aK",new sn(G,1))})();let Hf=(function(){let l=p=>new gn(Object.assign({uniforms:xn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Bn+jn+Ln+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${p?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${p?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:p?$t+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},on)),x=new Ta(Vs,l(!0)),w=new Yr(Vs,l(!1));return x.frustumCulled=w.frustumCulled=!1,x.renderOrder=w.renderOrder=7,xt.add(x,w),Pe.ideenGroesse=x.material.uniforms.uGroesse,{punkte:x,striche:w}})(),vo=(function(){let l=u?3200:8200,x=new Float32Array(l*3),w=new Float32Array(l),p=new Float32Array(l),C=new Float32Array(l);for(let ce=0;ce<l;ce++){let de=zt-12+V()*(Yt-zt+26),Be=de<3,fe=(Be?5.2:5)+Math.pow(V(),.65)*17,et=V()*P;Be&&Math.sin(et)*fe>1.2&&(et=-et),x.set([Math.cos(et)*fe+gt*f(1,9,de),-de,Math.sin(et)*fe],ce*3),w[ce]=V()*100,p[ce]=(.2+V()*.42)*(1+1.6*f(0,Yt,de)),C[ce]=de<0?0:f(0,20,de)*(V()<.55?1:0)}let G=new ii;G.setAttribute("position",new sn(x,3)),G.setAttribute("aK",new sn(w,1)),G.setAttribute("aH",new sn(p,1)),G.setAttribute("aF",new sn(C,1));let q={value:1},W=()=>{let ce=new Ta(G,new gn(Object.assign({uniforms:xn(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:q,uDa:{value:1}}),vertexShader:Bn+jn+Ln+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:$t+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},on)));return ce.frustumCulled=!1,ce.renderOrder=1,xt.add(ce),ce},re=W(),te=W();return te.visible=!1,Pe.leereGroesse=q,{a:re,b:te}})(),wl=(function(){let l=u?1300:3400,x=u?8:20,w=u?260:620,p=l+x+w,C=new Float32Array(p*3),G=new Float32Array(p),q=new Float32Array(p),W=new Float32Array(p);for(let fe=0;fe<l;fe++){let et=V()<.2,ot=et?zt-5+V()*(ye+5-zt+5):zt-3+V()*(Qn+.5-zt+3),ae=et?3.8+V()*5.4:.3+3.3*V(),lt=V()*P,Vt=Math.cos(lt)*ae,pt=Math.sin(lt)*ae;pt>.8&&Math.abs(Vt)<2.4&&(pt=-pt),C.set([Vt,-ot,pt],fe*3),G[fe]=V()*100,q[fe]=.35+.9*Math.pow(V(),2.2)}{let fe=(ot,ae)=>{let lt=Math.sin(ot*12.9898+ae*78.233)*43758.5453;return lt-Math.floor(lt)},et=(A+ue)/2;for(let ot=0;ot<x;ot++){let ae=l+ot,lt=fe(ot,1)*2-1,Vt=fe(ot,2)*P,pt=Math.sqrt(1-lt*lt),Ye=4.3+1.2*fe(ot,3),rt=pt*Math.cos(Vt),Et=pt*Math.sin(Vt)*.8,ht=lt;ht>.55&&(ht=-ht),C.set([rt*Ye,-et+Et*Ye,ht*Ye],ae*3),G[ae]=fe(ot,4)*100,q[ae]=4+3*fe(ot,5)}for(let ot=0;ot<w;ot++){let ae=l+x+ot,lt=fe(ot,6)*P,Vt=(fe(ot,7)<.7?.17:.5)*Math.sqrt(fe(ot,8)),pt=ye+.2+fe(ot,9)*(Qn+.1-ye-.2);C.set([Math.cos(lt)*Vt,-pt,Math.sin(lt)*Vt],ae*3),G[ae]=fe(ot,10)*100,q[ae]=1,W[ae]=1}}let re=new ii;re.setAttribute("position",new sn(C,3)),re.setAttribute("aK",new sn(G,1)),re.setAttribute("aH",new sn(q,1)),re.setAttribute("aT",new sn(W,1));let te={value:1},ce=()=>{let fe=new Ta(re,new gn(Object.assign({uniforms:xn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:te,uHell:{value:1}}),vertexShader:Bn+jn+Ln+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(Ei).toFixed(4)}, ${Math.sin(Ei).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:$t+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},on)));return fe.frustumCulled=!1,fe.renderOrder=2,xt.add(fe),fe},de=ce(),Be=ce();return Be.visible=!1,Pe.staubGroesse=te,{a:de,b:Be}})(),Gs=new Wn(new wc(150,40,20),new gn({side:Bi,depthWrite:!1,depthTest:!1,blending:Kr,transparent:!0,uniforms:xn(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Bn+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));if(Gs.renderOrder=0,Gs.frustumCulled=!1,xt.add(Gs),v&&_.indexOf("nebelbild")<0)try{let l=new tl(u?256:512,{type:Ji,generateMipmaps:!1,minFilter:Ki,magFilter:Ki}),x=new nl,w=Gs.material;x.add(Gs),new el(1,400,l).update(Y,x),xt.add(Gs),Gs.material=new gn({side:Bi,depthWrite:!1,depthTest:!1,blending:Kr,transparent:!0,uniforms:{tN:{value:l.texture},uNebel:Pe.uNebel},vertexShader:w.vertexShader,fragmentShader:"uniform samplerCube tN; uniform float uNebel; varying vec3 vR; void main() { gl_FragColor = vec4(textureCube(tN, vR).rgb * uNebel, 1.0); }"}),w.dispose()}catch{Gs.parent!==xt&&xt.add(Gs)}function Vf(){let l=new Wn(new Rs(1,1),new gn(Object.assign({uniforms:{uZeit:Pe.uZeit,uSp:Pe.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Qe(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Bn+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},on)));return l.frustumCulled=!1,l.renderOrder=9,xt.add(l),l}function Gf(l,x,w,p,C){let G=l.material.uniforms,q=2*(p*3.2+36);G.uKern.value=w,G.uHof.value=p,G.uPx.value=q,l.position.copy(x),l.scale.setScalar(q*C)}let xo=Vf(),Wc=Vf(),Em=E(gt,-Yt,0),jr=1,_o=new Mr;_o.position.set(N.z,-N.x,0);let yo=L(ve).map(l=>new Qe(l[1]-N.z,-(l[0]-N.x))),Tm=(function(){let l=new rl(yo),x=new Sc(l,{depth:2*jr-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return x.translate(0,0,-jr+.07),x.computeVertexNormals(),x})(),Am=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Wf=new bi(4,4,{type:Ji,depthBuffer:!1}),Fa=new gn({transparent:!0,depthWrite:!1,depthTest:!1,side:lr,uniforms:{tHinter:{value:Wf.texture},uAufl:{value:new Qe(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new se},uZeit:Pe.uZeit,uSp:Pe.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Bn+Am+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Rm=new gn(Object.assign({side:Bi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Am+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},on)),El=new Wn(Tm,Fa),qf=new Wn(Tm,Rm);El.renderOrder=12,qf.renderOrder=8;let Tl=(function(){let l=[],x=[],w=[];for(let W=0;W<3;W++){let re=yo[W],te=yo[(W+1)%3];w.push([re.x,re.y,jr,te.x,te.y,jr])}for(let W=0;W<3;W++){let re=yo[W];w.push([re.x,re.y,jr,re.x,re.y,-jr])}for(let W=0;W<3;W++){let re=yo[W],te=yo[(W+1)%3];w.push([re.x,re.y,-jr,te.x,te.y,-jr])}let p=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],C=[.18,.36,.54,.7,.7,.7,.82,.91,1];w.forEach((W,re)=>{let te=re<3?p[re]:re<6?.54:[.7,.8,.9][re-6],ce=re<3?C[re]:re<6?.7:[.8,.9,1][re-6];l.push(...W),x.push(te,ce)});let G=new ii;G.setAttribute("position",new li(l,3)),G.setAttribute("aL",new li(x,1));let q=new Yr(G,new gn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},on)));return q.renderOrder=13,q})();_o.add(qf,El,Tl),xt.add(_o);let Mo=new ii,Xf=new Float32Array((Ne+1)*2*3),Zf=new Float32Array((Ne+1)*2*3),Yf=new Float32Array((Ne+1)*2),qc=new mn;{let l=[];for(let x=0;x<Ne;x++){let w=x*2;l.push(w,w+1,w+2,w+1,w+3,w+2)}Mo.setIndex(l);for(let x=0;x<=Ne;x++)oe((x-.5)/(Ne-1),qc).lerp($,.35),Zf.set([1,.97,.92],x*6),Zf.set([qc.r,qc.g,qc.b],x*6+3),Yf[x*2]=0,Yf[x*2+1]=1}Mo.setAttribute("position",new sn(Xf,3).setUsage(Qs)),Mo.setAttribute("color",new sn(Zf,3)),Mo.setAttribute("aD",new sn(Yf,1));let Al=new Wn(Mo,new gn(Object.assign({side:Oi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:Pe.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},on)));Al.frustumCulled=!1,Al.renderOrder=10,xt.add(Al);function Cm(l){for(let w=0;w<=Ne;w++){let p=l[Math.min(w,Ne-1)],C=l[Math.max(w-1,0)],G=(w/Ne-.5)*2*.07;Xf.set([p.ein[1]+G,-p.ein[0],0],w*6);let q=(p.aus[1]+C.aus[1])/2,W=-(p.aus[0]+C.aus[0])/2,re=w===0?p.aus[1]-(l[1].aus[1]-p.aus[1])*.5:w===Ne?C.aus[1]+(C.aus[1]-l[Ne-2].aus[1])*.5:q,te=w===0?-p.aus[0]+(l[1].aus[0]-p.aus[0])*.5:w===Ne?-C.aus[0]-(C.aus[0]-l[Ne-2].aus[0])*.5:W;Xf.set([re,te,0],w*6+3)}Mo.attributes.position.needsUpdate=!0}Cm(On),Fa.uniforms.uEin.value.set(On[0].ein[1],-On[0].ein[0],0);let ea=E((On[0].aus[1]+On[Ne-1].aus[1])/2,-(On[0].aus[0]+On[Ne-1].aus[0])/2,0),Rr=new Wn(new Rs(15,15),new gn(Object.assign({uniforms:{uZeit:Pe.uZeit,uSp:Pe.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Bn+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},on)));Rr.position.copy(ea),Rr.frustumCulled=!1,Rr.renderOrder=14,xt.add(Rr);let dr=new Wn(new Rs(56,56),new gn(Object.assign({side:Oi,uniforms:{uSp:Pe.uSp,uZeit:Pe.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Bn+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},on)));dr.position.copy(ea),dr.frustumCulled=!1,dr.renderOrder=14,xt.add(dr);let Pm=[El,Rr,dr];function qv(l){let x=[];for(let w=0;w<Ne;w++)x.push(Fe(l,ee(dn(w)))||On[w]);yl(x,bt),Ml.needsUpdate=!0,bl.needsUpdate=!0,Cm(x)}let Xv=new Ac,Xc=null;function Zv(){return Xc||(Xc=new Promise(function(l){try{let x=navigator.userAgent,w=/^((?!chrome|android).)*safari/i.test(x),p=w?+(x.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||w&&p<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(C){let G=document.createElement("canvas");G.width=1,G.height=2;let q=G.getContext("2d");q.drawImage(C,0,0);let W=q.getImageData(0,0,1,1).data;l(W[2]>200&&W[0]<50)},function(){l(!1)})}catch{l(!1)}}),Xc)}function Rl(l,x){let w=new $i;w.colorSpace=Pi,w.anisotropy=4;let p=function(){let q=function(){try{Y.initTexture(w)}catch{}};window.requestIdleCallback?requestIdleCallback(q,{timeout:1500}):setTimeout(q,60)},C=function(){Xv.load(l,function(q){w.image=q.image,w.flipY=!0,w.needsUpdate=!0,p()})},G=function(){Zv().then(function(q){if(!q){C();return}fetch(l).then(function(W){if(!W.ok)throw new Error(W.status);return W.blob()}).then(function(W){return createImageBitmap(W,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(W){w.image=W,w.flipY=!1,w.needsUpdate=!0,p()}).catch(C)})};return x>0?setTimeout(G,x):G(),w}let Zc=new il(new Uint8Array([6,7,10,255]),1,1);Zc.needsUpdate=!0,It.forEach(function(l){let x=new Mr;x.position.set(gt,-l.s,0),xt.add(x);let w=new Wn(new Rs(l.b,l.h),new gn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ih,blendSrc:Lh,blendDst:$o,uniforms:{uBild:{value:Zc},uBild2:{value:Zc},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:Pe.uZeit,uSp:Pe.uSp,uHell:{value:l.hell||.8},uGamma:{value:l.gamma||1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Bn+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; uniform float uHell; uniform float uGamma; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));w.renderOrder=15,w.frustumCulled=!1;let p=new Wn(new Rs(l.b+5,l.h+5),new gn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new Qe(l.b/(l.b+5),l.h/(l.h+5))},uZeit:Pe.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},on)));p.position.z=-.08,p.renderOrder=2,p.frustumCulled=!1,x.add(p,w);let C=new Wn(dr.geometry,dr.material.clone());C.position.z=-.12,C.renderOrder=14,C.frustumCulled=!1,C.visible=!1,x.add(C),l.ring=C,l.moment=-99,l.gruppe=x,l.flaeche=w.material.uniforms,l.schein=p.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let Kf=["hero",1,2,4,5].map(l=>"/assets/img/ref-eh-"+l+".webp"),ta=[],Yc=0,Kc=0,Yv=Rl(Kf[0]);It[0].flaeche.uBild.value=Yv;let Kv=Rl("/assets/img/ref-golf-film.webp");It[1].flaeche.uBild.value=Kv,It[2].flaeche.uBild.value=Rl("/assets/img/ref-schophuis-planer.webp",1500);let Hn=null,pr=null,Cr=r==="z2"?17.72:-1;function $v(){Hn||(Hn=document.createElement("video"),Hn.muted=!0,Hn.loop=!0,Hn.playsInline=!0,Hn.setAttribute("playsinline",""),Hn.preload="auto",Hn.src="/assets/img/ref-golf-film.mp4",Hn.addEventListener("playing",function(){pr||(pr=new to(Hn),pr.colorSpace=Pi,It[1].flaeche.uBild2.value=pr)}),Cr>=0&&(Hn.addEventListener("loadeddata",function(){Hn.paused&&(Hn.currentTime=Cr)},{once:!0}),Hn.load(),Hn.addEventListener("seeked",function(){pr||(pr=new to(Hn),pr.colorSpace=Pi,It[1].flaeche.uBild2.value=pr),pr.needsUpdate=!0})))}let ss=null,Cl=null;function Jv(){ss||(ss=document.createElement("video"),ss.muted=!0,ss.loop=!0,ss.playsInline=!0,ss.setAttribute("playsinline",""),ss.preload="auto",ss.src="/assets/img/ref-schophuis-film.mp4",ss.addEventListener("playing",function(){Cl||(Cl=new to(ss),Cl.colorSpace=Pi,It[2].flaeche.uBild2.value=Cl)}))}let ds,Qi,bo;if(v){Y.toneMapping=ur;let l=new Er,x="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",w=(ae,lt)=>new gn({uniforms:ae,vertexShader:x,fragmentShader:lt,depthTest:!1,depthWrite:!1,toneMapped:!1}),p=ae=>new bi(4,4,{type:Ji,depthBuffer:ae,minFilter:Ki,magFilter:Ki,generateMipmaps:!1}),C=p(!0);C.samples=ze[St].ms||0;let G=7,q=[.33,.8,.56,.32,.35,.11,.21],W=1.04,re=[],te=[],ce=ze[St].ms?0:1;for(let ae=0;ae<G;ae++)re.push(p(!1)),ae<G-1&&te.push(p(!1));let de=w({tBild:{value:C.texture},uSchwelle:{value:.6},uWeich:{value:.38},uT:{value:new Qe}},`uniform sampler2D tBild; uniform float uSchwelle; uniform float uWeich; uniform vec2 uT; varying vec2 vUv;
      vec3 hell(vec2 o) { vec3 c = texture2D(tBild, vUv + o).rgb; return c * smoothstep(uSchwelle, uSchwelle + uWeich, dot(c, vec3(.2126729, .7151522, .072175))); }
      void main() { gl_FragColor = vec4((hell(-uT) + hell(uT) + hell(vec2(uT.x, -uT.y)) + hell(vec2(-uT.x, uT.y))) * .25, 1.0); }`),Be=w({tBild:{value:null},uT:{value:new Qe}},`uniform sampler2D tBild; uniform vec2 uT; varying vec2 vUv;
      void main() { vec3 s = texture2D(tBild, vUv).rgb * 4.0 + texture2D(tBild, vUv - uT).rgb + texture2D(tBild, vUv + uT).rgb
        + texture2D(tBild, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tBild, vUv + vec2(-uT.x, uT.y)).rgb; gl_FragColor = vec4(s * .125, 1.0); }`),fe=w({tKlein:{value:null},tEbene:{value:null},uT:{value:new Qe},uGew:{value:1},uGewKlein:{value:1}},`uniform sampler2D tKlein; uniform sampler2D tEbene; uniform vec2 uT; uniform float uGew; uniform float uGewKlein; varying vec2 vUv;
      void main() { vec3 s = texture2D(tKlein, vUv + vec2(uT.x * 2.0, 0.0)).rgb + texture2D(tKlein, vUv - vec2(uT.x * 2.0, 0.0)).rgb
        + texture2D(tKlein, vUv + vec2(0.0, uT.y * 2.0)).rgb + texture2D(tKlein, vUv - vec2(0.0, uT.y * 2.0)).rgb
        + 2.0 * (texture2D(tKlein, vUv + uT).rgb + texture2D(tKlein, vUv - uT).rgb + texture2D(tKlein, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tKlein, vUv + vec2(-uT.x, uT.y)).rgb);
        gl_FragColor = vec4(s * (uGewKlein / 12.0) + uGew * texture2D(tEbene, vUv).rgb, 1.0); }`),et=w({tBild:{value:C.texture},tSchein:{value:te[ce].texture},uTS:{value:new Qe(1,1)},uStaerke:{value:.5},uZeit:{value:0},uSaum:{value:7e-4}},`uniform sampler2D tBild; uniform sampler2D tSchein; uniform vec2 uTS; uniform float uStaerke; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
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
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`);Qi={strength:.5},bo={uniforms:et.uniforms};let ot=1;ds={setPixelRatio(ae){ot=ae},glaettung(ae){C.samples!==ae&&(C.samples=ae,C.dispose()),ce=ae?0:1},setSize(ae,lt){let Vt=Math.max(2,Math.round(ae*ot)),pt=Math.max(2,Math.round(lt*ot));C.setSize(Vt,pt),de.uniforms.uT.value.set(1/Vt,1/pt),ds.w=Vt,ds.h=pt;for(let Ye=0;Ye<G;Ye++){let rt=Math.max(2,Math.round(Vt*ut/(2<<Ye))),Et=Math.max(2,Math.round(pt*ut/(2<<Ye)));re[Ye].setSize(rt,Et),te[Ye]&&te[Ye].setSize(rt,Et)}},render(){if(Y.setRenderTarget(C),Y.render(xt,$e),_.indexOf("schein")<0){l.material=de,de.uniforms.uT.value.set(ce/ds.w,ce/ds.h),Y.setRenderTarget(re[ce]),l.render(Y),l.material=Be;for(let ae=ce+1;ae<G;ae++)Be.uniforms.tBild.value=re[ae-1].texture,Be.uniforms.uT.value.set(1/re[ae-1].width,1/re[ae-1].height),Y.setRenderTarget(re[ae]),l.render(Y);l.material=fe;for(let ae=G-2;ae>=ce;ae--){let lt=ae===G-2?re[G-1]:te[ae+1],Vt=fe.uniforms;Vt.tKlein.value=lt.texture,Vt.tEbene.value=re[ae].texture,Vt.uT.value.set(.5/lt.width,.5/lt.height),Vt.uGew.value=ce&&ae===1?W:q[ae],Vt.uGewKlein.value=ae===G-2?q[G-1]:1,Y.setRenderTarget(te[ae]),l.render(Y)}et.uniforms.uStaerke.value=Qi.strength,et.uniforms.tSchein.value=te[ce].texture,et.uniforms.uTS.value.set(1/te[ce].width,1/te[ce].height)}else et.uniforms.uStaerke.value=0;l.material=et,Y.setRenderTarget(null),l.render(Y)}}}else{let l=new bi(4,4,{type:Ji,samples:u?0:4});ds=new Nf(Y,l),ds.addPass(new Bf(xt,$e)),Qi=new gl(new Qe(256,256),.5,.6,.78),ds.addPass(Qi),(function(){let x=[1.36,2.45,3.53,4.6,5.7];Qi.separableBlurMaterials.forEach(w=>w.dispose()),Qi.separableBlurMaterials=x.map(function(w){let p=Math.ceil(w*3)+1,C=Qi.getSeperableBlurMaterial(p),G=[];for(let q=0;q<p;q++)G.push(Math.exp(-.5*q*q/(w*w)));return C.uniforms.gaussianCoefficients.value=G,C}),Qi.threshold=.6,Qi.highPassUniforms.smoothWidth.value=.38})(),(function(){let x=Qi.compositeMaterial;Qi.radius=0,x.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],x.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Qe(1,1))};let w=(G,q)=>`bik(blurTexture${G}, vUv, uTexel[${q}])`,p=G=>`texture2D(blurTexture${G}, vUv)`;x.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${p(1)} + bloomFactors[1] * ${u?p(2):w(2,1)} + bloomFactors[2] * ${w(3,2)}
        + bloomFactors[3] * ${w(4,3)} + bloomFactors[4] * ${w(5,4)}); }`,x.needsUpdate=!0;let C=Qi.setSize.bind(Qi);Qi.setSize=function(G,q){C(Math.max(8,Math.round(G*ut)),Math.max(8,Math.round(q*ut))),Qi.renderTargetsVertical.forEach((W,re)=>{x.uniforms.uTexel.value[re].set(1/W.width,1/W.height)})}})(),Y.toneMapping=ll,Y.toneMappingExposure=1,ds.addPass(new Of),bo=new ml({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`}),ds.addPass(bo),_.indexOf("schein")>=0&&(Qi.enabled=!1),_.indexOf("korn")>=0&&(bo.enabled=!1)}function Qv(l){let x=l==="p",w=x?4:8,p=null,C,G,q,W,re,te,ce,de,Be,fe,et,ot=[],ae=!1,lt=!1,Vt=!1,pt=0,Ye=0;try{ae=sessionStorage.getItem("lw-ton")==="aus"}catch{}let rt=x?.8:.5,Et=()=>ae||Vt?0:rt*(1-.8*pt)*(1-.85*Ye),ht=De=>440*Math.pow(2,(De-69)/12),ge=0,Zt=0,ft=0,_n=0,Tn=0,hi=0,ei=0,yi=0,Le=0;function Ot(De,Oe){let Ie=Math.floor(p.sampleRate*De),Xe=p.createBuffer(2,Ie,p.sampleRate);for(let mt=0;mt<2;mt++){let Je=Xe.getChannelData(mt);for(let j=0;j<Ie;j++)Je[j]=(Math.random()*2-1)*(Oe?Math.pow(1-j/Ie,Oe):1)}return Xe}let pn={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Kn=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],xi=["F","C","Dm","Bb"],$n={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Un=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],_i=60/76/4,di=0,Ht=0,ts="Dm",Ds=!0,Ui=0,ir=0,Ai=0,_r=[],Gt=[38,45,50,52,57,62,64,69],Jt=[38,45,50,54,57,62,64,69],Qt=[38,45,50,54,57,62,66,69],yn=[33,45,52,57,61,64,69,73],kt=[Qt,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],yn],In=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Ce=0,U=0,Me=0,Ve=2.5,An=-1,en=0,Vn=0,Ft=0,si=0,Ri=0,Mi=0,wn=x?pn.Dm.pad:Gt;function ti(){let De=window.AudioContext||window.webkitAudioContext;if(!De)return!1;p=(function(){try{return new De(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new De}})(),C=p.createGain(),C.gain.value=0;let Oe=p.createDynamicsCompressor();Oe.threshold.value=-16,Oe.ratio.value=4,Oe.attack.value=.01,Oe.release.value=.3,q=p.createAnalyser(),q.fftSize=1024,C.connect(Oe),Oe.connect(q),q.connect(p.destination),G=p.createConvolver(),G.buffer=Ot(4.2,2.4);let Ie=p.createGain();Ie.gain.value=.55,G.connect(Ie),Ie.connect(C),re=p.createBiquadFilter(),re.type="lowpass",re.frequency.value=220,re.Q.value=.4,re.connect(C),re.connect(G),W=p.createGain(),W.gain.value=1,W.connect(re),te=p.createOscillator(),te.frequency.value=5,ce=p.createGain(),ce.gain.value=0,te.connect(ce),ce.connect(W.gain),te.start();for(let Je=0;Je<w;Je++){let j=p.createGain();j.gain.value=0,j.connect(W);let vn=[-6,7].map(function(ns){let pi=p.createOscillator();return pi.type="sawtooth",pi.frequency.value=ht(wn[Je]),pi.detune.value=ns+(Je-w/2)*1.3,pi.connect(j),pi.start(),pi}),ms=p.createOscillator(),ai=p.createGain();ms.frequency.value=.05+Je*.021,ai.gain.value=.008,ms.connect(ai),ai.connect(j.gain),ms.start(),ot.push({g:j,os:vn})}et=Ot(2,0);let Xe=p.createBufferSource();Xe.buffer=et,Xe.loop=!0,Be=p.createBiquadFilter(),Be.type="bandpass",Be.frequency.value=500,Be.Q.value=.7,de=p.createGain(),de.gain.value=0,Xe.connect(Be),Be.connect(de),de.connect(C),de.connect(G);let mt=p.createBiquadFilter();return mt.type="highpass",mt.frequency.value=4200,fe=p.createGain(),fe.gain.value=0,Xe.connect(mt),mt.connect(fe),fe.connect(C),fe.connect(G),Xe.start(),!0}function jt(De,Oe,Ie){wn=De,ot.forEach((Xe,mt)=>Xe.os.forEach(Je=>Je.frequency.setTargetAtTime(ht(De[mt]),Ie,Oe)))}function me(De,Oe,Ie){ot.forEach((Xe,mt)=>Xe.g.gain.setTargetAtTime(De[mt]||0,Ie,Oe))}function Se(De,Oe,Ie,Xe,mt,Je,j){if(!lt||ae||!(Oe>0))return;let vn=Math.max(p.currentTime,Ie||0),ms=ht(De),ai=Xe||1.6,ns=mt||.006,pi=p.createGain();pi.gain.setValueAtTime(1e-4,vn),pi.gain.exponentialRampToValueAtTime(Oe,vn+ns),pi.gain.exponentialRampToValueAtTime(1e-4,vn+ns+ai);let qi=p.createBiquadFilter();qi.type="lowpass",qi.frequency.value=Math.min(9e3,ms*(Je||4)),qi.Q.value=.3,qi.connect(pi);let Xn=p.createOscillator();Xn.type=j||"triangle",Xn.frequency.value=ms,Xn.connect(qi);let Nr=p.createOscillator(),ie=p.createGain();Nr.type="sine",Nr.frequency.value=ms*2,ie.gain.value=.16,Nr.connect(ie),ie.connect(qi);let dt=pi;if(p.createStereoPanner){let Us=p.createStereoPanner();Us.pan.value=Math.random()-.5,pi.connect(Us),dt=Us}let kn=p.createGain();kn.gain.value=.55,dt.connect(kn),kn.connect(C),dt.connect(G),Xn.start(vn),Nr.start(vn),Xn.stop(vn+ns+ai+.1),Nr.stop(vn+ns+ai+.1)}function Te(De,Oe,Ie,Xe){if(!lt||ae||!(Oe>0))return;let mt=Math.max(p.currentTime,Ie||0),Je=p.createOscillator(),j=p.createGain();Je.type="sine",Je.frequency.value=ht(De),j.gain.setValueAtTime(1e-4,mt),j.gain.exponentialRampToValueAtTime(Oe,mt+.012),j.gain.exponentialRampToValueAtTime(1e-4,mt+Xe),Je.connect(j),j.connect(C),Je.start(mt),Je.stop(mt+Xe+.1)}function hn(De,Oe,Ie,Xe,mt,Je,j){if(!lt||ae||!(De>0))return;let vn=Math.max(p.currentTime,Oe||0),ms=j||.01,ai=p.createBufferSource(),ns=p.createBiquadFilter(),pi=p.createGain();ai.buffer=et,ai.loop=!0,ns.type=Xe,ns.frequency.value=mt,ns.Q.value=Je||.7,pi.gain.setValueAtTime(1e-4,vn),pi.gain.exponentialRampToValueAtTime(De,vn+ms),pi.gain.exponentialRampToValueAtTime(1e-4,vn+ms+Ie),ai.connect(ns),ns.connect(pi),pi.connect(C),pi.connect(G),ai.start(vn),ai.stop(vn+ms+Ie+.1)}function Gn(){if(ae||!p&&!ti())return!1;if(p.state==="suspended"&&p.resume(),!lt){lt=!0,C.gain.setTargetAtTime(Et(),p.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Wi(){return ge<=1?"Dm":ge===2?"As":ge===3?Kn[ft]:ge===4?"Cs":xi[Math.floor(Math.max(0,Ai-1)/2)%4]}function rn(De){let Oe=Ht%16;Oe===0&&ge===5&&Ai++;let Ie=Wi();(Ie!==ts||Ds)&&(ts=Ie,Ds=!1,jt(pn[ts].pad,.012,De));let Xe=pn[ts],mt=1-hi;if(_r.length){let Je=_r.shift();Se(Je[0],Je[1],De,Je[2]),Je[3]&&Se(Je[3],Je[1]*.5,De+_i,Je[2])}else if(Ui>0&&ge<=2){Ui--;let Je=y(Math.floor(Zt*Un.length)+[0,1,0,2][ir++%4]-1,0,Un.length-1);Se(Un[Je],.05+.04*Zt,De,1.1)}if(ge===0)Oe%8===0&&Math.random()<.5&&Se(Xe.toene[Math.floor(Math.random()*4)],.04,De,2.6);else if(ge===1)Oe%8===0&&!Ui&&Math.random()<.5&&Se(Xe.toene[Math.floor(Math.random()*3)]-12,.04,De,2.4);else if(ge===2)Oe%4===0&&Se(Oe%8?69:57,.03+.05*Tn,De,.9),Oe%8===0&&Te(33,.08+.1*Tn,De,.8);else if(ge===3||ge===4){(Oe===0||Oe===8)&&Te(Xe.pad[0]<34?Xe.pad[0]+12:Xe.pad[0],.12+.012*ft,De,1.4);let Je=ge===4&&_n>.5&&ei>.2;if(ei>.06?Je||Oe%2===0:Oe%4===0&&Math.random()<.6){let j=ir++;Se(Xe.toene[[0,1,2,3,2,1][j%6]]+(ge===4&&j%12>5?12:0),(.028+.03*ei)*(1+.5*_n),De,1)}ge===4&&Oe%4===0&&Te(36,.05+.12*_n,De,.5)}else{(Oe===0||Oe===8||Oe===14)&&Te(Xe.pad[0]+12,(Oe===14?.1:.16)*(.4+.6*mt),De,1.3),(Oe===0||Oe===8)&&ei>.05&&Te(31,.16*Math.min(1,ei*2)*mt,De,.22);let Je=ir++;if((ei>.06?Oe%2===0:Oe%4===0)&&Se(Xe.toene[[0,2,1,3,2,1,3,2][Je%8]]+(Je%16>7?12:0),(.022+.03*ei)*(.3+.7*mt),De,1.1),Oe===0||Oe===8){let j=$n[ts];j&&Se(j[Math.max(0,Ai-1)%2*2+(Oe?1:0)],.05*(.5+.5*mt),De,2.6,.03,3)}}Ht++}function At(De,Oe){if(yi+=De,yi>.15){yi=0;let Ie=ge===0?240:ge===1?240+420*Zt:ge===2?700+500*Tn:ge===3?900+150*ft:ge===4?2100+1500*_n:500+2900*(1-.75*hi),Xe=ge<=1?.6+.3*Zt:ge===2?.95:ge===3?.8+.04*ft:ge===4?1.1+.2*_n:1.15-.45*hi;re.frequency.setTargetAtTime(Ie+2400*Le,Oe,.4),me([.1,.085,.075,.065].map(mt=>mt*Xe),.6,Oe)}for(di<Oe-.5&&(di=Oe+.02);di<Oe+.14;)rn(di),di+=_i}function Xt(De,Oe){let Ie=ge===4?f(.93,1,_n):0;if(Mi-=De,ge===5){if(Ft+=Vn,Ft>1e3&&Mi<=0){Ft=0,Ce=(Ce+1)%kt.length;let mt=1-.7*hi;Te(kt[Ce][0]+12,.12*mt,Oe,1.8),Se(kt[Ce][7]+12,.04*mt,Oe,3,.08,3),Le=Math.max(Le,.25*mt)}}else Ft=0;ge===5||ge===3?(si+=Vn,si>130&&(si=0,Se(wn[2+[0,2,1,3,2,4,3,5][Ri++%8]]+12,(.018+.03*ei)*(1-.6*hi)*(ge===3?.7:1),Oe,1.8,.02,3))):si=0;let Xe=ge<=2?Gt:ge===3?ft>=5?Qt:ft>=2?Jt:Gt:ge===4?yn:kt[Ce];if(Xe!==wn&&jt(Xe,.015,Oe),yi+=De,yi>.12){yi=0;let mt=ge===2||ge===4?1:.72+.6*ei,Je=[.085,.075,.07,.06,.055,.05,.045,.04],j=Je.map(function(ms,ai){let ns=ge===0?ai<2?.5:0:ge===1?ai<2?.5+.3*Zt:y(Zt*7-(ai-2),0,1)*.9:ge===2?1+.15*Tn:ge===3?1+.05*ft:ge===4?(1.25+.35*_n)*(1-.75*Ie):(1.2-.6*hi)*(ai>5?.8:1);return ms*ns*mt});me(j,ge===4?.25:.4,Oe);let vn=ge===0?200:ge===1?200+700*Zt:ge===2?950+400*Tn:ge===3?1100+170*ft:ge===4?(2400+2200*_n)*(1-.6*Ie):600+2200*(1-.7*hi);re.frequency.setTargetAtTime(vn*.6*(.8+.55*ei)+1300*Le,Oe,ge===4?.2:.35),ce.gain.setTargetAtTime(ge===4?.3*_n*(1-Ie):0,Oe,.2),te.frequency.setTargetAtTime(5+5*_n,Oe,.3),fe.gain.setTargetAtTime(ge===4?.02*_n*(1-Ie):ge===5?.005*(1-hi):0,Oe,.3)}ge===4&&(Me-=De,Me<=0&&(Me=.62-.36*_n,Te(33,(.06+.16*_n)*(1-Ie),Oe,.28))),Ve-=De,Ve<=0&&ge!==4&&ge!==2&&(Ve=ge===5?2+Math.random()*3:3.5+Math.random()*4,Se(wn[3+Math.floor(Math.random()*5)]+12,(ge===5?.028:.018)*(1-.5*hi),Oe,3.2,.12,3))}return{start:Gn,laeuft:()=>lt&&!ae,aus:()=>ae,schalte(){ae=!ae;try{sessionStorage.setItem("lw-ton",ae?"aus":"an")}catch{}return ae?(p&&C.gain.setTargetAtTime(0,p.currentTime,.15),lt=!1):Gn(),!ae},takt(De,Oe,Ie,Xe,mt){if(!lt||ae)return;let Je=p.currentTime;Math.abs((mt||0)-pt)>.02&&(pt=mt||0,Vt||C.gain.setTargetAtTime(Et(),Je,2.2)),ge=Xe?5:Oe<Z.ideen[0]?0:Oe<Z.ring[0]?1:Oe<Z.zuend?2:Oe<Z.linie?3:4,Oe<Z.loesungen-.02?ft=0:Oe>=Z.linie&&(ft=8),Oe<Z.ideen[0]?Zt=0:Oe>=Z.ring[0]&&(Zt=1),_n=f(Z.linie,qe,Oe),Tn=f(Z.ring[0],Z.zuend,Oe),hi=f(.84,.97,Oe);let j=Math.min(1,Math.abs(Ie)*9);if(ei+=(j-ei)*(1-Math.exp(-De*4)),Le*=Math.exp(-De*.55),de.gain.setTargetAtTime(j*(x?.06:.1),Je,.12),Be.frequency.setTargetAtTime(350+j*1500,Je,.2),!en){let vn=document.querySelector(".lw-weg");en=Math.max(4e3,(vn?vn.offsetHeight:0)-innerHeight)}Vn=An<0?0:Math.abs(Oe-An)*en,An=Oe,x?At(De,Je):Xt(De,Je)},ereignis(De,Oe){if(!lt||ae)return;let Ie=p.currentTime;if(x)if(De==="idee")Zt=y(Oe,0,1);else if(De==="wunsch"){let Xe=y(Math.floor(Zt*Un.length),0,Un.length-1);hn(.05,Ie,.035,"bandpass",2600,1,.003),Se(Un[Xe],.095,Ie,2.2,.004),Se(Un[Xe]+7,.045,Ie+.09,2.2)}else if(De==="ring")Ds=!0,Se(69,.07,Ie,3,.05),Se(76,.04,Ie+.1,2.8,.05);else if(De==="enger")hn(.035,Ie,1,"bandpass",1400,.8,2.2);else if(De==="zuenden2")ge=3,ft=0,Ht=0,di=Ie+.03,Ds=!0,Te(34,.42,Ie,2.4),Te(46,.2,Ie,2),hn(.1,Ie,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((Xe,mt)=>Se(Xe,.07,Ie+.035*mt,3.4)),Le=.4;else if(De==="muendung"){ft=Math.max(ft,Math.min(8,Oe+1)),Ds=!0;let Xe=pn[Kn[ft]];Se(Xe.toene[3]+12,.055,Ie,2.6,.02),Te(Xe.pad[0]<34?Xe.pad[0]+12:Xe.pad[0],.14,Ie,1.6)}else if(De==="bruch")ge=5,Ai=0,Ht=0,di=Ie+.03,Ds=!0,ir=0,Te(29,.5,Ie,3.2),Te(41,.3,Ie,2.8),hn(.12,Ie,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((Xe,mt)=>Se(Xe,.075,Ie+.03*mt,4.2)),Le=1;else if(De==="bahn")_r.length<4&&_r.push([[65,67,69,72,74,77,81][Oe%7],.06,2.2]);else if(De==="werk"){let Xe=pn[ts];Te(Xe.pad[0]+12,.25,Ie,2.2),hn(.05,Ie,2,"highpass",2500,.5,.25),Xe.toene.concat([Xe.toene[0]+12,Xe.toene[2]+12]).forEach((mt,Je)=>Se(mt+12,.055,Ie+.04*Je,3.6)),Le=.5}else De==="welle"?_r.length<3&&_r.push([pn[ts].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):De==="zuenden"?(Se(74,.09,Ie,2.6),Se(81,.05,Ie+.12,2.4)):De==="funke"?(Se(62,.08,Ie,2.6),Se(69,.06,Ie+.14,2.6),Se(74,.05,Ie+.28,2.8)):De==="feld"?(Se(77,.04,Ie,2.4),Se(81,.03,Ie+.12,2.4)):De==="tipp"&&Se([72,74,77,79,81,84][Oe%6],.018,Ie,.7);else if(De==="idee")Zt=y(Oe,0,1);else if(De==="wunsch"){let Xe=In[y(Math.floor(Zt*In.length),0,In.length-1)];hn(.05,Ie,.035,"bandpass",2600,1,.003),Se(Xe,.09,Ie,2.6,.006,3),Se(Xe+7,.04,Ie+.08,2.4,.01,3),W.gain.setTargetAtTime(1.18,Ie,.03),W.gain.setTargetAtTime(1,Ie+.09,.22)}else De==="ring"?(Se(69,.05,Ie,3.6,.45,2.5),Se(76,.03,Ie+.1,3.4,.5,2.5)):De==="enger"?hn(.05,Ie,1,"bandpass",1400,.8,2.2):De==="zuenden2"?(Te(26,.5,Ie,2.6),Te(38,.3,Ie,2.2),hn(.14,Ie,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((Xe,mt)=>Se(Xe,.05,Ie+.02*mt,4,.15,2.5)),Le=.5):De==="muendung"?(ft=Math.max(ft,Math.min(8,Oe+1)),Se([62,64,66,69,71,74,76,78][Oe%8],.055,Ie,3.2,.18,2.5),Te(38,.1,Ie,1.6)):De==="bruch"?(ge=5,Ce=0,U=0,Te(26,.6,Ie,3.6),Te(38,.35,Ie,3.2),hn(.07,Ie,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Xe,mt)=>Se(Xe,.05,Ie+.015*mt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(Xe=>Se(Xe[0],.075,Ie+Xe[1],Xe[2],.07,3.5)),Le=1):De==="bahn"?(Ce=[0,2,1,3,0,2,3][Oe%7],Mi=2.5,Ft=0,Te(kt[Ce][0]+12,.16,Ie,2),hn(.03,Ie,1.2,"highpass",2200,.5,.15),Se([62,66,69,74,78,81,86][Oe%7],.06,Ie,2.8,.05,3),Se(kt[Ce][5]+12,.035,Ie+.12,2.6,.05,3),Le=Math.max(Le,.4)):De==="werk"?(Ce=0,Mi=4,Ft=0,Te(26,.42,Ie,3),Te(38,.3,Ie,2.6),hn(.05,Ie,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((Xe,mt)=>Se(Xe,.045,Ie+.015*mt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(Xe=>Se(Xe[0],.06,Ie+Xe[1],Xe[2],.07,3.5)),Le=.8):De==="welle"?Se(wn[4+Math.floor(Math.random()*4)]+12,.035,Ie,2.6,.06,2.5):De==="zuenden"?(Se(74,.06,Ie,2.8,.02,3),Se(81,.03,Ie+.1,2.6,.02,3)):De==="funke"?(Se(62,.05,Ie,3,.05,3),Se(69,.04,Ie+.15,3,.05,3),Se(74,.035,Ie+.3,3,.05,3)):De==="feld"?(Se(74,.03,Ie,2.4,.03,3),Se(81,.02,Ie+.12,2.4,.03,3)):De==="tipp"&&Se([74,76,78,81,83,86][Oe%6],.014,Ie,.7,.02,2.5)},ducke(De){Vt=De,p&&lt&&C.gain.setTargetAtTime(Et(),p.currentTime,De?.25:.8)},pegel(){if(!q)return 0;let De=new Float32Array(q.fftSize);q.getFloatTimeDomainData(De);let Oe=0;for(let Ie=0;Ie<De.length;Ie++)Oe+=De[Ie]*De[Ie];return Math.sqrt(Oe/De.length)},zustand(){return p?p.state:"keiner"},leiser(){return pt},stille(De){Math.abs(De-Ye)<.01||(Ye=De,p&&lt&&!Vt&&C.gain.setTargetAtTime(Et(),p.currentTime,.6))},stilleWert(){return Ye}}}let tn=r==="p"||r==="q"?Qv(r):(function(l){let x=/^s[2-5]$/.test(l)?+l[1]:0,w=x>=2;w&&(l="s");let p=null,C,G,q,W,re=[],te,ce,de=!1,Be=!1,fe=!1,et=0,ot=0,ae=0,lt=0,Vt=1.5;try{de=sessionStorage.getItem("lw-ton")==="aus"}catch{}let pt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],Ye=l==="x"||l==="y",rt=l==="v"||l==="w"||Ye,Et=l==="z"||l==="zz",ht=l==="zz",ge=/^z[1-4]$/.test(l),Zt=ge?+l[1]:0,ft=l==="x"||Et?"t":l==="y"?"w":ge?["t","u","w","v"][Zt-1]:l,_n=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:ft==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:ft==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:ft==="t"?[pt[2],pt[3],pt[0],pt[1]]:ft==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:pt,Tn=ft==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:ft==="u"||ft==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],hi=ft==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:ft==="u"||ft==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],ei=ft==="t"?41:ft==="w"?40:38,yi=ft==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:ft==="u"||ft==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Le=1,Ot=0,pn=null,Kn=-1,xi=null,$n=null,Un=0,_i=l==="s"||l==="t"||l==="u"||rt||Et||ge,di=l==="r"||_i,Ht=1,ts=.55,Ds=0,Ui=()=>de||fe?0:ts*(1-.8*et)*(1-.85*Ds)*(1-.75*Un),ir={};function Ai(h,g){let m=h+"/"+(g||0);if(ir[m])return ir[m];let b=Math.floor(p.sampleRate*h),S=ir[m]=p.createBuffer(2,b,p.sampleRate);for(let T=0;T<2;T++){let R=S.getChannelData(T);for(let B=0;B<b;B++)R[B]=(Math.random()*2-1)*(g?Math.pow(1-B/b,g):1)}return S}function _r(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;p=(function(){try{return new h(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new h}})(),C=p.createGain(),C.gain.value=0;let g=p.createDynamicsCompressor();g.threshold.value=-16,g.ratio.value=4,g.attack.value=.01,g.release.value=.3,W=p.createAnalyser(),W.fftSize=1024,C.connect(g),g.connect(W),W.connect(p.destination),q=p.createConvolver(),q.buffer=Ai(u?2.4:3.8,2.6);let m=p.createGain();m.gain.value=.6,q.connect(m),m.connect(C),G=p.createBiquadFilter(),G.type="lowpass",G.frequency.value=230,G.Q.value=.5,G.connect(C),G.connect(q),_n[0].forEach(function(S,T){let R=p.createGain();R.gain.value=0,R.connect(G);let B=[-7,6].map(function(J){let Q=p.createOscillator();return Q.type="sawtooth",Q.frequency.value=S,Q.detune.value=J+(T-2)*1.5,Q.connect(R),Q.start(),Q}),H=p.createOscillator(),X=p.createGain();H.frequency.value=.05+T*.023,X.gain.value=.012,H.connect(X),X.connect(R.gain),H.start(),re.push({g:R,os:B})});let b=p.createBufferSource();return b.buffer=Ai(2,0),b.loop=!0,ce=p.createBiquadFilter(),ce.type="bandpass",ce.frequency.value=500,ce.Q.value=.7,te=p.createGain(),te.gain.value=0,b.connect(ce),ce.connect(te),te.connect(C),te.connect(q),b.start(),pn=Ai(.05,1.5),di&&(xi=Ai(.3,2),$n=Ai(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(S=>Ai(S[0],S[1])),!0}function Gt(h,g,m,b,S){if(!Be||de)return;let T=p.currentTime+(m||0),R=b||2.4;h*=Ht;let B=p.createGain();B.gain.setValueAtTime(0,T),B.gain.linearRampToValueAtTime(g,T+.008),B.gain.exponentialRampToValueAtTime(1e-4,T+R);let H=p.createOscillator();H.type="sine",H.frequency.value=h,H.connect(B);let X=p.createOscillator(),J=p.createGain();X.type="sine",X.frequency.value=h*2.76,J.gain.value=.22,X.connect(J),J.connect(B);let Q=B;S&&(Q=p.createGain(),B.connect(Q),S.push({g:Q,von:T,bis:T+R}));let k=Q;if(p.createStereoPanner){let tt=p.createStereoPanner();tt.pan.value=Math.random()*1.4-.7,Q.connect(tt),k=tt}let Ae=p.createGain();Ae.gain.value=.45,k.connect(Ae),Ae.connect(C),k.connect(q),H.start(T),X.start(T),H.stop(T+R+.1),X.stop(T+R+.1)}function Jt(h,g){if(!Be||de)return;let m=p.currentTime;Gt(h,g,0,1.1),h<900&&Gt(h*2,g*.5,0,.8);let b=p.createBufferSource(),S=p.createBiquadFilter(),T=p.createGain();b.buffer=pn,S.type="bandpass",S.frequency.value=2600,S.Q.value=1,T.gain.setValueAtTime(g*1.1,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.04),b.connect(S),S.connect(T),T.connect(C),b.start(m)}let Qt=h=>440*Math.pow(2,(h-69)/12)*Ht,yn=h=>Math.max(p.currentTime,h||0),kt=ge?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][Zt-1]:ft==="v"?[43,40,36,38]:ft==="w"?[45,49,50,52]:ft==="t"?[41,36,38,34]:ft==="u"?[38,36,43,45]:[38,34,41,36],In=[38,41,43,45],Ce=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],U=60/(ge?[92,100,112,76][Zt-1]:ft==="u"?104:ft==="w"?80:92)/2,Me=0,Ve=0,An=0,en=0,Vn=0,Ft=0,si=0,Ri=-1,Mi=0,wn=0,ti=0,jt=0,me=0,Se=-1,Te=-1,hn=0,Gn=0,Wi=0,rn=0,At=0,Xt=0,De=0,Oe=0,Ie=0,Xe=[],mt=!1;function Je(h,g){ae=h;let m=yn(g);re.forEach((b,S)=>b.os.forEach(function(T){T.frequency.cancelScheduledValues(m),T.frequency.setTargetAtTime(_n[h][S]*Ht,m,.04)}))}function j(h,g,m,b,S,T){if(Xe.length>40){let tt=p?p.currentTime:0;Xe=Xe.filter(Wt=>Wt.bis>tt)}if(!Be||de||!(g>0))return;g*=2.8;let R=yn(m),B=Qt(h),H=S||.07,X=Math.max(.2,b||1.2),J=p.createGain();J.gain.setValueAtTime(1e-4,R),J.gain.linearRampToValueAtTime(g,R+H),J.gain.setTargetAtTime(g*.7,R+H,.35),J.gain.setTargetAtTime(1e-4,R+X,.18);let Q=p.createBiquadFilter();Q.type="lowpass",Q.Q.value=.4,Q.frequency.value=Math.min(T?3200:2400,B*(T||3.2)),Q.connect(J),[[B,"sawtooth",.5],[B,"triangle",.6],[B/2,"triangle",.45]].forEach(function(tt){let Wt=p.createOscillator(),fn=p.createGain();Wt.type=tt[1],Wt.frequency.value=tt[0],fn.gain.value=tt[2],Wt.connect(fn),fn.connect(Q),Wt.start(R),Wt.stop(R+X+1.3)});let k=p.createGain();J.connect(k),Xe.push({g:k,von:R,bis:R+X+1.4});let Ae=p.createGain();Ae.gain.value=.5,k.connect(Ae),Ae.connect(C),k.connect(q)}function vn(h){Xe.forEach(g=>{g.bis>h&&g.g.gain.setTargetAtTime(0,h,.045)}),Xe=[]}let ms=u?.45:.25,ai=[],ns=0,pi=-9;function qi(h,g,m){if(!(g<p.currentTime+.03)&&(ai.push({g:h,von:g,bis:m}),ai.length>120)){let b=p.currentTime;ai=ai.filter(S=>S.von>b)}}function Xn(h){ai.forEach(function(g){g.von>h+.012&&(g.g.gain.cancelScheduledValues(h),g.g.gain.setValueAtTime(0,h))}),ai=[],Xe=Xe.filter(function(g){return g.von>h+.012?(g.g.gain.cancelScheduledValues(h),g.g.gain.setValueAtTime(0,h),!1):!0})}function Nr(h){for(rn<h-.5&&(rn=h+.02);rn<h-.06;)At%8===0&&(At>>3)%4===0&&Xt++,At++,rn+=U;for(;rn<h+ms;)(ge?cx:Et?tx:Ye?Q1:rt?K1:l==="t"?W1:l==="u"?X1:w?gx:H1)(rn),rn+=U}function ie(h,g,m){if(!Be||de||!(g>0))return;g*=1.3;let b=yn(m),S=Qt(h),T=p.createOscillator(),R=p.createOscillator(),B=p.createGain(),H=p.createGain();T.type="sine",T.frequency.value=S,R.type="sine",R.frequency.value=S*2,B.gain.value=.5,R.connect(B),B.connect(H),T.connect(H),H.gain.setValueAtTime(1e-4,b),H.gain.exponentialRampToValueAtTime(g,b+.005),H.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let X=p.createGain();X.gain.value=.4,H.connect(C),H.connect(X),X.connect(q),T.start(b),R.start(b),T.stop(b+1.2),R.stop(b+1.2);let J=p.createBufferSource(),Q=p.createBiquadFilter(),k=p.createGain();J.buffer=xi,Q.type="lowpass",Q.frequency.value=260,Q.Q.value=.7,k.gain.setValueAtTime(g*1.2,b),k.gain.exponentialRampToValueAtTime(1e-4,b+.22),J.connect(Q),Q.connect(k),k.connect(C),J.start(b),qi(H,b,b+1.2),qi(k,b,b+.3)}function dt(h,g,m){if(!Be||de||!(g>0))return;g*=2.6;let b=yn(m),S=Qt(h),T=p.createGain(),R=p.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(g,b+.01),T.gain.exponentialRampToValueAtTime(1e-4,b+.24),R.type="lowpass",R.frequency.value=1e3,R.Q.value=.5,R.connect(T),[[S,.6],[S*2,.3]].forEach(function(H){let X=p.createOscillator(),J=p.createGain();X.type="sawtooth",X.frequency.value=H[0],J.gain.value=H[1],X.connect(J),J.connect(R),X.start(b),X.stop(b+.3)});let B=p.createGain();B.gain.value=.6,T.connect(B),B.connect(C),T.connect(q),qi(T,b,b+.3)}function kn(h,g){if(!Be||de||!(h>0))return;let m=yn(g),b=p.createBufferSource(),S=p.createBiquadFilter(),T=p.createGain();b.buffer=pn,S.type="bandpass",S.frequency.value=1500,S.Q.value=.6,T.gain.setValueAtTime(h,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.045),b.connect(S),S.connect(T),T.connect(C),T.connect(q),b.start(m),qi(T,m,m+.1)}function Us(h,g,m){if(!Be||de)return;let b=yn(g),S=p.createBufferSource(),T=p.createBiquadFilter(),R=p.createGain();S.buffer=$n,S.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(h,b+m),R.gain.exponentialRampToValueAtTime(1e-4,b+m+.08),S.connect(T),T.connect(R),R.connect(C),R.connect(q),S.start(b),S.stop(b+m+.2)}function rs(h,g,m,b,S,T,R){(R||Ce)[h].forEach(function(B){j(B[0],b,g+B[1]*m,B[2]*m*.95),T&&j(B[0]-12,b*.55,g+B[1]*m,B[2]*m*.95,.06,4.2),S&&Gt(Qt(B[0]+12)/Ht,b*.5,Math.max(0,g+B[1]*m-p.currentTime),2.2,Xe)})}function z1(h,g,m,b,S,T){if(!Mi){let Q=document.querySelector(".lw-weg");Mi=Math.max(4e3,(Q?Q.offsetHeight:0)-innerHeight)}let R=Ri<0?0:g-Ri,B=Math.abs(R)*Mi,H=R>0;Ri=g,si=g,Me=b?5:g<Z.ideen[0]?0:g<Z.ring[0]?1:g<Z.zuend?2:g<Z.linie?3:4,g<Z.loesungen-.02?Ve=0:g>=Z.linie&&(Ve=8),g<Z.ideen[0]?Ot=0:g>=Z.ring[0]&&(Ot=1),An=Me===4?y((g-Z.linie)/(qe-Z.linie),0,1):0,en=f(.84,.97,g),Vn+=(T-Vn)*(1-Math.exp(-h*4));let X=Math.min(1,Vn*1.6);Ft+=(X-Ft)*(1-Math.exp(-h*(X>Ft?5:.7))),_i&&S<De&&(Ft=Math.max(Ft,.7));let J=Me===4&&!_i?f(.93,.985,An):0;(Math.abs(J-Un)>.03||J===0!=(Un===0))&&(Un=J,fe||C.gain.setTargetAtTime(Ui(),S,.08)),w&&px(h,S,T),l==="r"?k1(B,H,S):Nr(S)}function k1(h,g,m){if(Me===0||Me===2)ae!==0&&m>Gn&&Je(0),hn=0;else if(Me===1){let S=Math.min(3,Math.floor(Ot*4));S!==hn&&(hn=S,Je(S),g&&(j(kt[S]+12,.05,0,2.8,.25),ie(kt[S],.12)))}let b=-1;if(Me===4&&An<.93&&(b=Math.min(31,Math.floor(An/.93*32))),b!==Se){if(b>=0&&g&&m-me>.05){me=m;let S=b>>3;S!==Te&&(Te=S,Je([0,2,1,0][S]),j([69,72,74,76][S],.06+.012*S,0,2.4,.12),ie(In[S],.22+.06*S)),dt(In[S]+(b%2?12:0),(.05+.05*An)*(b%4===0?1.3:1)),b%4===2&&ie(In[S],.08+.12*An),b===26&&Us(.05,0,1.2)}Se=b}if(Me!==4&&(Te=-1),(Me===3||Me===5)&&m>Gn){wn+=h;let S=Me===3?115:95*(1+1.5*en);if(wn>=S&&(wn=0,m-me>.07)){me=m;let T=ti%16,R=1-.65*en;Me===5&&T===0&&ti>0&&(jt=(jt+1)%4,Je(jt),ie(kt[jt],.2*R),en<.3&&m-Wi>1.7&&(Wi=m,rs(jt,m+.02,.36,.06,!1))),dt(kt[ae]+[0,12,7,12][T%4],Me===3?.03+.03*Vn:(.035+.045*Vn)*R),ti++}}else wn=0}function H1(h){let g=At%8,m=(At>>3)%4;g===0&&m===0&&Xt++;let b=Me===0||Me===2||Me===4&&An>.55,S=b?0:m,T=kt[S],R=Ft,B=1-.7*en;if(g===0&&S!==ae&&Je(S,h),Me===0)g===0&&ie(38,.04,h);else if(Me===1)g===0&&(ie(T,.07+.1*R,h),j(T+12,.023+.016*Ot,h,U*7,.3)),R>.12&&dt(T+(g%2?12:0),.02+.035*R,h);else if(Me===2){let H=f(Z.ring[0],Z.zuend,si);g%2===0&&ie(g%4?45:38,.06+.2*H,h),dt(38+(g%2?12:0),.03+.05*H,h),g===0&&j(57,.04+.03*H,h,U*7,.2)}else if(Me===3)g===0?ie(T,.16+.1*R,h):g===4&&ie(T,.07+.06*R,h),dt(T+(g%2?12:0),.03+.04*R,h),g===0&&Ve>=[1,3,5,7][m]&&rs(m,h,U*2,.05+.03*R+.004*Ve,Ve>=7);else if(Me===4){let H=An;if(Un<.5){g===0||g===4||H>.5&&(g===3||g===6)?ie(T,(g===0?.2:.12)+.14*H,h):H>.72&&ie(38,.05+.5*(H-.72),h),H>.84&&ie(38,.04+.45*(H-.72),h+U/2),dt(T+(g%2?12:0),.045+.05*H,h),H>.3&&(kn(.012+.035*H,h),kn(.008+.025*H,h+U/2));let X=Math.min(3,Math.floor(H*4));if(X!==Te||g===0&&h-Ie>U*3.5){let J=X!==Te;Te=X,Ie=h,j([69,72,74,76][X],.06+.04*H,h,U*(J&&g?5:7.5),.1),X===3&&(j(64,.05,h,U*7.5,.12),j(57,.05,h,U*7.5,.12))}}}else{let H=(.25+.75*R)*B,X=[.4,0,0,.16,.28,0,.2,0][g],J=Xt===1&&mt,Q=Math.abs(h-pi)>.05;X&&Q&&(en<.6||g===0)&&ie(T,X*H,h),J&&g===0&&ie(T-12,.19*H,h),en<.6&&Q&&dt(T+(g%2?12:0),(.03+.05*R)*B,h),g===0&&(Xt%2===1&&en<.5?rs(m,h,U*2,(.05+.05*R)*B,!0,J):j(T+24,(.035+.02*R)*B,h,U*7.5,.25)),Xt%2===0&&(g===2||g===5)&&en<.6&&Gt(Tn[4+At*3%6],.03*H,Math.max(0,h-p.currentTime),2)}Me!==4&&(Te=-1),At++}let Br=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Do=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],V1=[69,67,74,76],G1=[[66,67,71,74],[69,72,74,76]],Su=[0,7,12,0,7,12,0,7],zd=[1.4,.8,.85,1.25,.8,.85,1.25,.8],wu=0;function kd(h){let g=Math.max(h,rn);for(;g-U>h+.01;)g-=U;if(g-Oe>U*.9){Oe=g;let m=kt[ae]||kt[0];ie(m>46?m-12:m,.14,g),dt(m+12,.07,g)}}function bs(h,g){let m=p.createBufferSource(),b=p.createBiquadFilter(),S=p.createGain();m.buffer=Ai(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,S.gain.setValueAtTime(1e-4,h),S.gain.exponentialRampToValueAtTime(g,h+.03),S.gain.exponentialRampToValueAtTime(1e-4,h+1.25),m.connect(b),b.connect(S),S.connect(C),S.connect(q),m.start(h)}function W1(h){let g=At%8,m=(At>>3)%4;g===0&&m===0&&Xt++,Ht!==1&&Me!==5&&g===0&&(Ht=1,ae=-1);let b=Me===0||Me===2?0:Me===4&&An>.55?1:m,S=kt[b],T=Ft,R=1-.7*en;if(g===0&&b!==ae&&Je(b,h),Me===0)g===0&&ie(41,.04,h);else if(Me===1)g===0&&(ie(S,.07+.1*T,h),j(S+12,.023+.016*Ot,h,U*7,.3),j(S+19,.011+.01*Ot,h,U*7,.4)),T>.12&&dt(S+(g%2?12:0),.02+.035*T,h);else if(Me===2){let B=f(Z.ring[0],Z.zuend,si);g%2===0&&ie(g%4?36:41,.06+.2*B,h),dt(41+(g%2?12:0),.03+.05*B,h),g===0&&j(60,.04+.03*B,h,U*7,.2)}else if(Me===3)g===0?ie(S,.16+.1*T,h):g===4&&ie(S,.07+.06*T,h),dt(S+[0,12,7,12][g%4],.03+.04*T,h),g===0&&Ve>=[1,3,5,7][m]&&rs(m,h,U*2,.05+.03*T+.004*Ve,Ve>=7,!1,Br);else if(Me===4){let B=An;g===0||g===4||B>.5&&(g===3||g===6)?ie(S,(g===0?.2:.12)+.14*B,h):B>.72&&ie(36,.05+.5*(B-.72),h),B>.84&&ie(36,.04+.45*(B-.72),h+U/2),dt(S+(g%2?12:0),.045+.05*B,h),B>.3&&(kn(.012+.035*B,h),kn(.008+.025*B,h+U/2));let H=Math.min(3,Math.floor(B*4));if(H!==Te||g===0&&h-Ie>U*3.5){let X=H!==Te;Te=H,Ie=h,j([67,72,74,76][H],.06+.04*B,h,U*(X&&g?5:7.5),.1),H===3&&(j(72,.042,h,U*7.5,.12),j(67,.042,h,U*7.5,.12),j(60,.036,h,U*7.5,.12))}}else{let B=(.25+.75*T)*R,H=[.42,0,0,.14,.28,0,.2,.1][g],X=Xt===1&&mt,J=Xt%2===1;H&&(en<.6||g===0)&&ie(S,H*B,h),X&&g===0&&ie(S-12,.19*B,h),en<.6&&dt(S+[0,12,7,12][g%4],(.03+.05*T)*R,h),g===0&&(en<.5?(j(S+12,(.026+.02*T)*R,h,U*7.5,.2,4.5),rs(m,h,U*2,(.05+.05*T)*R,J||X,!J||X,J?Br:Do)):j(S+24,(.035+.02*T)*R,h,U*7.5,.25))}Me!==4&&(Te=-1),At++}function q1(h,g,m){let b=U*2;if(h==="ring")j(48,.05,0,3.2,.3),j(55,.04,0,3.2,.3),ie(48,.22);else if(h==="muendung")Ve=Math.max(Ve,Math.min(8,g+1)),kd(m);else if(h==="zuenden2")Ht=1,Xn(m),Ve=0,Me=3,At=0,rn=m+.03,ie(29,.28),rs(0,m+.04,b,.08,!0,!1,Br);else if(h==="bruch"){let S=m+2*b;Ht=1,Xn(m),vn(m),Me=5,At=0,Xt=0,mt=!0,rn=S,Ft=Math.max(Ft,.8),De=S+8*b,Te=-1,Un=0,fe||C.gain.setTargetAtTime(Ui(),m,.015),Je(0,m),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>j(T[0],T[1],m+.015,b*2.3,.045,T[2])),ie(41,.3,m+.015),ie(41,.15,m+b),dt(41,.07,m+b),ie(48,.2,m+1.5*b),dt(48,.08,m+1.5*b),ie(48,.25,m+1.75*b),dt(53,.09,m+1.75*b),Us(.035,m+.9*b,1.05*b)}else if(h==="werk"){let S=m+2*b;Xn(m),vn(m),Ht=g?Math.pow(2,2/12):1,At=0,Xt=0,mt=!0,rn=S,Ft=Math.max(Ft,.7),De=S+8*b,Je(0,m),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>j(T[0],T[1],m+.012,b*2.2,.04,T[2])),ie(41,.4,m+.012),ie(29,.2,m+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>Gt(Qt(T[0])/Ht,T[1],.015,4.5)),bs(m,.06),ie(36,.14,m+b),ie(36,.19,m+1.5*b),dt(48,.07,m+1.5*b),ie(36,.25,m+1.75*b),dt(48,.09,m+1.75*b),Us(.03,m+.9*b,1.05*b)}}function X1(h){let g=At%8,m=(At>>3)%4;g===0&&m===0&&Xt++;let b=Me===0||Me===2||Me===4&&An>.55,S=b?0:m,T=kt[S],R=Ft,B=1-.7*en,H=g===0||g===3||g===6;if(g===0&&S!==ae&&Je(S,h),Me===0)g===0&&ie(38,.04,h);else if(Me===1)g===0&&(ie(T,.07+.1*R,h),j(T+12,.022+.015*Ot,h,U*7,.3),j(T+19,.013+.012*Ot,h,U*7,.4)),R>.12&&da(T,.018+.03*R,h,g);else if(Me===2){let X=f(Z.ring[0],Z.zuend,si);H&&ie(38,.06+.2*X,h),da(38,.03+.045*X,h,g),g===0&&(j(57,.04+.03*X,h,U*7,.2),j(50,.03+.02*X,h,U*7,.2))}else if(Me===3){if(g===0?ie(T,.16+.1*R,h):H&&ie(T,.06+.06*R,h),da(T,.028+.038*R,h,g,Ve>=5),g===0&&Ve>=[1,3,5,7][m]){let X=V1[m];j(X,.045+.03*R+.004*Ve,h,U*7.5,.2,4),j(X-12,.03+.015*R,h,U*7.5,.25,4),Ve>=7&&Gt(Qt(X+12)/Ht,.03,Math.max(0,h-p.currentTime),2.6,Xe)}}else if(Me===4){let X=An;H?ie(T,(g===0?.2:.11)+.14*X,h):X>.72&&ie(38,.05+.5*(X-.72),h),X>.84&&ie(38,.04+.45*(X-.72),h+U/2),da(T,.04+.045*X,h,g,X>.4),X>.3&&(kn(.012+.035*X,h),kn(.008+.025*X,h+U/2));let J=Math.min(3,Math.floor(X*4));if(J!==Te||g===0&&h-Ie>U*3.5){let Q=J!==Te;Te=J,Ie=h,j([69,71,74,76][J],.06+.04*X,h,U*(Q&&g?5:7.5),.1),J===3&&(j(69,.05,h,U*7.5,.12),j(62,.05,h,U*7.5,.12))}}else{let X=(.25+.75*R)*B,J=[.44,0,0,.24,0,0,.3,0][g],Q=Xt===1&&mt,k=Q||wu>0;if(J&&(en<.6||g===0)&&ie(T,J*X,h),g===0&&(Q||R>.5)&&ie(T-12,.17*X,h),en<.6&&(da(T,(.03+.045*R)*B,h,g,k||R>.35),R>.3&&g%2&&kn(.008+.02*R,h)),g===0){let Ae=G1[(Xt+1)%2][m],tt=(.05+.045*R)*B;en<.5?(j(Ae,tt,h,U*7.6,.16,4),j(Ae-12,tt*.6,h,U*7.6,.2,4.2),j(T+12,tt*.5,h,U*7.6,.25,4.5),(k||Xt%2===0)&&Gt(Qt(Ae+12)/Ht,tt*.5,Math.max(0,h-p.currentTime),3,Xe)):j(T+24,(.035+.02*R)*B,h,U*7.5,.25)}}Me!==4&&(Te=-1),At++}function Z1(h,g,m){let b=U*2;if(h==="ring")j(45,.05,0,3.2,.3),j(52,.04,0,3.2,.3),ie(45,.22);else if(h==="muendung")Ve=Math.max(Ve,Math.min(8,g+1)),kd(m);else if(h==="zuenden2")Xn(m),Ve=0,Me=3,At=0,rn=m+.03,wu=0,ie(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(S=>j(S[0],S[1],m+.04,b*3.4,.08,4));else if(h==="bruch"){let S=m+2*b;Xn(m),vn(m),Me=5,At=0,Xt=0,mt=!0,wu=0,rn=S,Ft=Math.max(Ft,.8),De=S+8*b,Te=-1,Un=0,fe||C.gain.setTargetAtTime(Ui(),m,.015),Je(0,m),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>j(T[0],T[1],m+.015,b*2.3,.045,T[2])),ie(38,.3,m+.015),dt(50,.06,m+b),dt(57,.075,m+1.5*b),dt(62,.09,m+1.75*b),kn(.03,m+1.5*b),kn(.04,m+1.75*b),Us(.035,m+.9*b,1.05*b)}else if(h==="werk"){let S=m+2*b;Xn(m),vn(m),At=0,Xt=0,mt=!0,wu=g?1:0,rn=S,Ft=Math.max(Ft,.7),De=S+8*b,Je(0,m),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>j(T[0],T[1],m+.012,b*2.6,.03,T[2])),ie(38,.42,m+.012),ie(26,.24,m+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>Gt(Qt(T[0])/Ht,T[1],.015,5)),bs(m,.055),kn(.025,m+1.5*b),kn(.035,m+1.75*b),Us(.03,m+.8*b,1.15*b)}}let ni=rt?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;ni&&!ni.episch&&(ni.episch=ni.sanft);let Hd=Z.werk1[0]+.68*(Z.werk1[1]-Z.werk1[0]),Vd=Z.werk2[0]+.68*(Z.werk2[1]-Z.werk2[0]),Fn=0,Fi=h=>h>46?h-12:h,Y1=h=>h.map(g=>[g[0]-12,g[1],g[2]]);function Gd(){let h=si;if(h<Z.werk1[0]-.01?Fn=0:h>Z.werk2[1]+.012?Fn=2:h>Z.werk1[1]+.012?Fn=h<Z.werk2[0]-.01?1:Math.max(1,Fn):Fn=Math.min(1,Fn),Me<2)return{m:Me,e:0};if(Me<4)return{m:2,e:0};if(Me===4)return{m:3,e:An,halt:An>.86};if(Fn===0){let g=y((h-qe)/(Hd-qe),0,1);return{m:4,e:.4+.6*g,halt:g>.9}}if(Fn===1){let g=y((h-Z.werk1[2])/(Vd-Z.werk1[2]),0,1);return g>.08?{m:4,e:.4+.56*g,halt:g>.82}:{m:5,e:0}}return{m:5,e:0}}function gs(h,g,m,b){if(Xe.length>60){let Q=p?p.currentTime:0;Xe=Xe.filter(k=>k.bis>Q)}if(!Be||de||!(g>0))return;g*=2.2;let S=yn(m),T=Qt(h),R=Math.max(.3,b||1.2),B=p.createGain(),H=p.createBiquadFilter();B.gain.setValueAtTime(1e-4,S),B.gain.linearRampToValueAtTime(g,S+.014),B.gain.setTargetAtTime(g*.28,S+.014,.32),B.gain.setTargetAtTime(1e-4,S+R,.22),H.type="lowpass",H.Q.value=.3,H.frequency.value=Math.min(1900,T*3.6),H.connect(B),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(Q){let k=p.createOscillator(),Ae=p.createGain();k.type=Q[1],k.frequency.value=Q[0],Ae.gain.value=Q[2],k.connect(Ae),Ae.connect(H),k.start(S),k.stop(S+R+1.4)});let X=p.createGain();B.connect(X),Xe.push({g:X,von:S,bis:S+R+1.4});let J=p.createGain();J.gain.value=.55,X.connect(J),J.connect(C),X.connect(q)}function Ss(h,g,m,b,S,T,R){let B=U*2;h.forEach(function(H){let X=g+H[1]*B,J=H[2]*B*.95;b===1?gs(H[0],m,X,J+.4):j(H[0],m,X,J,.07,R),S&&j(H[0]-12,m*S,X,J,.06,4.2),T&&Gt(Qt(H[0]+12)/Ht,m*T,Math.max(0,X-p.currentTime),2.2,Xe)})}function K1(h){let g=At%8,m=(At>>3)%8,b=m%4;g===0&&m===0&&Xt++;let S=Gd(),T=Ft,R=1-.7*en,B=l==="v",H=Me===5?ni.hub:1;Ht!==H&&g===0&&(Ht=H,ae=-1);let X=S.m<2?0:S.halt?ni.dom:(S.m===4||S.m===3&&S.e>.6?ni.epischF:ni.sanftF)[b],J=kt[X],Q=Fi(J);if(g===0&&X!==ae&&Je(X,h),g===0){let k=S.m<2?1:S.m===2?.85:S.m===3?.9+.25*S.e:S.m===4?.6+.55*S.e:.42;Math.abs(k-Le)>.04&&(Le=k,xs(S.m===5?.5:1.1))}if(S.m===0)g===0&&ie(Q,.04,h);else if(S.m===1)g===0&&(ie(Q,.06+.08*T,h),j(J+12,.02+.014*Ot,h,U*7,.3),j(J+19,.01+.01*Ot,h,U*7,.4));else if(S.m===2||S.m===5){let k=S.m===2&&Me===3,Ae=S.m===5?.5*R:Me===2?1.1:.74+.035*Ve,tt=(.5+.5*T)*Ae;g===0&&(j(J+12,.022*tt,h,U*7.6,.3,3.6),k&&ie(Q,(.05+.07*T)*Ae,h),B?Ss(ni.sanft[m],h,(.044+.03*T)*Ae,0,0,k&&Ve>=4?.4:0,3.2):Ss(ni.sanft[m],h,(.052+.03*T)*Ae,1,0,0)),B?(T>.1||k)&&dt(J+[0,7,12,7,12,7,12,7][g],(.012+.028*T)*Ae,h):(g%2===0&&ni.tasten[X].forEach(Wt=>gs(Wt,(.014+.012*T)*Ae*(g===0?1.2:.85),h,U*1.8)),k&&Ve>=4&&T>.1&&dt(J+(g%2?12:0),(.008+.02*T)*Ae,h))}else if(S.m===3){let k=S.e,Ae=(.5+.5*T)*(1.15+.5*k),tt=1-f(.15,.55,k);g===0||g===4||k>.6&&(g===3||g===6)?ie(Q,((g===0?.1:.06)+.16*k)*Ae,h):S.halt&&ie(Q,(.05+.5*(k-.72))*Ae,h),k>.93&&ie(Q,(.04+.45*(k-.72))*Ae,h+U/2),dt(J+(g%2?12:0),(.028+.06*k)*Ae,h),k>.5&&(kn((.008+.03*k)*Ae,h),k>.8&&kn((.006+.02*k)*Ae,h+U/2)),!B&&g%2===0&&!S.halt&&ni.tasten[X].forEach(Wt=>gs(Wt,.02*Ae*(g===0?1.2:.85),h,U*1.8)),g===0&&(j(J+12,(.03+.03*k)*Ae,h,U*7.6,.25,4),S.halt?ni.halt.forEach((Wt,fn)=>j(Wt,(.045+.04*k)*Ae*(fn===2?1:.8),h,U*7.6,.1)):B?(tt>.05&&Ss(ni.sanft[m],h,(.04+.025*T)*tt,0,0,0,3.2),k>.6?Ss(ni.episch[b],h,(.03+.05*k)*Ae,0,.5,0):k>.3?Ss(Y1(ni.episch[b%2]),h,(.036+.04*k)*Ae,0,0,0,4):b%2===0&&Ss([[50,0,1],[55,1,3]],h,(.034+.03*k)*Ae,0,0,0,4)):(Ss(ni.sanft[m],h,.056*Ae,1,0,0),k>.45?Ss(ni.sanft[m],h,(.02+.05*k)*Ae,0,k>.7?.5:0,0):k>.12&&Ss([[ni.sanft[m][0][0]-12,0,2]],h,(.03+.03*k)*Ae,0,0,0,4)))}else{let k=S.e,Ae=Xt===1&&mt,tt=(.3+.7*T)*(.6+k),Wt=[1,0,0,k>.45?.45:0,.6,0,k>.45?.5:0,k>.7?.3:0][g];S.halt?(ie(Q,(g===0?.2:.06+.3*(k-.5))*tt,h),k>.93&&ie(Q,(.05+.3*(k-.5))*tt,h+U/2)):Wt&&ie(Q,.34*Wt*tt,h),g===0&&(Ae||k>.7)&&Q-12>=28&&ie(Q-12,.16*tt,h),dt(J+(g%2?12:0),(.03+.05*k)*tt,h),k>.55&&dt(J+12+[0,7,12,7][g%4],(.018+.03*k)*tt,h),k>.8&&dt(J+(g%2?0:12),(.02+.03*k)*tt,h+U/2),k>.6&&(g%2&&kn((.01+.03*k)*tt,h),k>.85&&kn((.008+.02*k)*tt,h+U/2)),!B&&g%2===0&&ni.tasten[X].forEach(fn=>gs(fn,.02*tt,h,U*1.8)),g===0&&(j(J+12,(.026+.02*k)*tt,h,U*7.6,.2,4.5),S.halt?ni.halt.forEach((fn,Ni)=>{j(fn,(.045+.035*k)*tt,h,U*7.6,.1),Ni===2&&j(fn+12,(.03+.03*k)*tt,h,U*7.6,.1)}):Ss(ni.episch[m],h,(.05+.05*k)*tt,0,Ae||k>.5?.55:0,Ae||k>.66?.5:0))}At++}function $1(h,g,m){let b=U*2,S=ni.klang,T=Fi(kt[0]);h==="ring"?(Xn(m),vn(m),At=0,Xt=0,rn=m+.03,Je(0,m),ni.tasten&&S.slice(0,6).forEach((R,B)=>gs(R,.034,m+.03+B*.09,3)),S.slice(0,6).forEach((R,B)=>j(R,(.06-.004*B)*(ni.tasten?.6:1),m+.02+B*.06,b*4.5,.35,3.8)),ie(T,.28,m+.02)):h==="muendung"?(Ve=Math.max(Ve,Math.min(8,g+1)),kd(m)):h==="zuenden2"?(Ht=1,Xn(m),vn(m),Ve=0,Me=3,At=0,Xt=0,rn=m+.03,Je(0,m),ie(T,.24,m+.02),j(S[0],.042,m+.02,b*4,.12,4),j(S[1],.03,m+.02,b*4,.12,4)):h==="bruch"?(Xn(m),vn(m),Ht=ni.hub,Me=5,Fn=0,At=0,Xt=0,mt=!0,rn=m+.02,Ft=Math.max(Ft,.8),De=m+8*b,Te=-1,Un=0,fe||C.gain.setTargetAtTime(Ui(),m,.015),Je(0,m),[[S[0],.034,5.5],[S[1],.024,5],[S[2],.032,5],[S[3],.026,4.5],[S[4],.024,4]].forEach(R=>j(R[0],R[1],m+.015,b*3.2,.045,R[2])),T-12>=28&&ie(T-12,.2,m+.015),bs(m,.04)):h==="werk"&&(Xn(m),vn(m),Fn=g+1,At=0,Xt=0,mt=!1,rn=m+4*b,De=0,Le=.42,xs(.45),Je(0,m),S.forEach((R,B)=>j(R,[.042,.03,.042,.034,.034,.04,.034,.03,.034][B],m+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][B])),ie(T,.46,m+.012),T-12>=28&&ie(T-12,.26,m+.012),ni.glocken.forEach((R,B)=>Gt(Qt(R)/Ht,[.09,.075,.065,.05][B],.015,5)),bs(m,.065))}let Zn=!Ye&&!Et?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Br.concat(Do)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},Wd=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],fa=-99;function qd(h,g,m,b,S){let T=Zn.tasten[h],R=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][g],B=m*(g===0?1.25:g===4?1.1:.8);gs(R,B,b,U*2.4),S>0&&gs(R+12,B*S*.7,b,U*2)}function B0(h,g,m,b,S){let T=Wd[g%4][m];if(T<0||!(b>0))return;let R=Zn.tasten[h],B=[R[0]+24,R[1]+24,R[2]+24,R[0]+36,R[1]+36][T];Gt(Qt(B)/Ht,b,Math.max(0,S-p.currentTime),2.6,Xe),gs(B-12,b*(m%4===0?.55:.4),S,U*3)}function J1(h,g){let m=Math.max(g,rn);for(;m-U>g+.01;)m-=U;if(m<Oe+U*.9&&(m=Oe+U),m>g+U*6)return;Oe=m;let b=Zn.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,m-p.currentTime);gs(b,.09,m,1.7),gs(b-12,.04,m,1.5),Gt(Qt(b+12)/Ht,.075,S,3.2),Gt(Qt(b+19)/Ht,.028,S+U,2.4),h>=7&&Gt(Qt(b+24)/Ht,.03,S+2*U,3.2),ie(Fi(kt[ae]||kt[0]),.06,m)}function Q1(h){let g=At%8,m=(At>>3)%8,b=m%4;g===0&&m===0&&Xt++;let S=Gd(),T=Ft,R=1-.7*en,B=Me===5?Zn.hub:1;Ht!==B&&g===0&&(Ht=B,ae=-1);let H=S.m===3&&S.e>.55,X=S.m<2?0:S.halt||H?Zn.dom:Zn.folge[b],J=kt[X],Q=Fi(J);if(g===0&&X!==ae&&Je(X,h),g===0){let k=S.m<2?.5:S.m===2?.3:S.m===3?.3+.25*S.e:S.m===4?.32+.28*S.e:.1;Math.abs(k-Le)>.03&&(Le=k,xs(S.m===5?.5:1.1))}if(S.m===0)g===0&&ie(Q,.04,h);else if(S.m===1)g===0&&(ie(Q,.05+.07*T,h),j(J+12,.018+.012*Ot,h,U*7,.3,3.4)),g%2===0&&Ot>.3&&gs(Zn.tasten[0][(g>>1)%3],.01+.014*Ot,h,U*2.4);else if(S.m===2){let k=Me===3,Ae=k?.82+.04*Ve:.9,tt=(.6+.4*T)*Ae;qd(X,g,(.02+.012*T)*Ae,h,0),g===0&&(j(J+12,.02*tt,h,U*7.6,.3,3.4),k&&ie(Q,(.05+.06*T)*Ae,h),Ss(Zn.mel[m],h,(.056+.028*T)*Ae,Zn.wie,Zn.wie?k&&Ve>=4?.35:0:k&&Ve>=6?.4:0,Zn.wie||k&&Ve>=3?.4:.22,3.2)),k&&Ve>=2&&dt(J+(g%2?12:0),(.006+.004*Ve+.016*T)*Ae,h),k&&Ve>=5&&g===4&&ie(Q,.045*Ae,h)}else if(S.m===3){let k=S.e,Ae=(.55+.45*T)*(1.15+.75*k)*(Zn.wie?1.35:1);if(g===0||g===4||k>.5&&(g===3||g===6)?ie(Q,((g===0?.12:.07)+.16*k)*Ae,h):k>.72&&ie(Q,(.04+.5*(k-.72))*Ae,h),k>.86&&ie(Q,(.04+.45*(k-.72))*Ae,h+U/2),dt(J+(g%2?12:0),(.03+.06*k)*Ae,h),k>.4&&dt(J+12+[0,7,12,7][g%4],(.012+.035*k)*Ae,h),k>.82&&dt(J+(g%2?0:12),(.02+.03*k)*Ae,h+U/2),k>.3&&(kn((.01+.03*k)*Ae,h),k>.6&&kn((.006+.022*k)*Ae,h+U/2)),qd(X,g,(.022+.014*k)*Ae,h,k>.3?k:0),!H)g===0&&(j(J+12,(.03+.03*k)*Ae,h,U*7.6,.25,3.8),Ss(Zn.mel[m],h,(.06+.04*k)*Ae,Zn.wie,Zn.wie?0:.3+.5*k,.4,3.4),Zn.wie&&k>.15&&Ss(Zn.mel[m],h,(.02+.07*k)*Ae,0,k>.35?.5:0,0,3.4));else{let tt=Math.min(3,Math.floor((k-.55)/.45*4));if(tt!==Te||g===0&&h-Ie>U*3.5){let Wt=tt!==Te,fn=U*(Wt&&g?5:7.5),Ni=Zn.steig[tt];Te=tt,Ie=h,j(Ni,(.065+.045*k)*Ae,h,fn,.1),j(Ni-12,(.04+.03*k)*Ae,h,fn,.1,4.2),Wt&&Gt(Qt(Ni+12)/Ht,.04,Math.max(0,h-p.currentTime),2.4,Xe),tt>=2&&j(Zn.halt[0]-12,.04*Ae,h,fn,.12,4),tt===3&&Zn.halt.forEach(Sx=>j(Sx,.044*Ae,h,fn,.12))}}}else if(S.m===4){let k=S.e,Ae=Xt===1&&mt,tt=(.3+.7*T)*(.75+1.25*k),Wt=[1,0,0,k>.45?.45:0,.6,0,k>.45?.5:0,k>.7?.3:0][g];S.halt?(ie(Q,(g===0?.2:.06+.3*(k-.5))*tt,h),k>.93&&ie(Q,(.05+.3*(k-.5))*tt,h+U/2)):Wt&&ie(Q,.34*Wt*tt,h),g===0&&(Ae||k>.7)&&Q-12>=28&&ie(Q-12,.16*tt,h),dt(J+(g%2?12:0),(.03+.05*k)*tt,h),k>.55&&dt(J+12+[0,7,12,7][g%4],(.018+.03*k)*tt,h),k>.8&&dt(J+(g%2?0:12),(.02+.03*k)*tt,h+U/2),k>.6&&(g%2&&kn((.01+.03*k)*tt,h),k>.85&&kn((.008+.02*k)*tt,h+U/2)),S.halt||qd(X,g,.026*tt,h,.7),g===0&&(j(J+12,(.02+.014*k)*tt,h,U*7.6,.2,3.6),S.halt?Zn.halt.forEach((fn,Ni)=>{j(fn,(.045+.035*k)*tt,h,U*7.6,.1),Ni===2&&j(fn+12,(.03+.03*k)*tt,h,U*7.6,.1)}):Ss(Zn.mel[m],h,(.052+.05*k)*tt,0,Ae||k>.5?.55:.25,Ae||k>.66?.5:.28))}else{let k=f(0,8*U,h-fa),Ae=(.62+.38*T)*R*(.4+.6*k);B0(X,m,g,.085*Ae,h),g===0&&(j(J+12,.019*Ae,h,U*7.6,.4,3.2),gs(Zn.tasten[X][0],.032*Ae,h,U*6),gs(Zn.tasten[X][2],.022*Ae,h,U*6))}H||(Te=-1),At++}function j1(h,g,m){let b=U*2,S=Zn.klang,T=Fi(kt[0]);h==="ring"?(Xn(m),vn(m),At=0,Xt=0,rn=m+2*b,Je(0,m),S.slice(1,8).forEach((R,B)=>gs(R,(Zn.wie?.05:.04)+.003*B,m+.03+B*.085,3.2)),Gt(Qt(S[8])/Ht,.055,.03+7*.085,3.4),S.slice(0,5).forEach((R,B)=>j(R,.034-.003*B,m+.02+B*.06,b*4,.35,3.6)),ie(T,.26,m+.02)):h==="muendung"?(Ve=Math.max(Ve,Math.min(8,g+1)),J1(g,m)):h==="zuenden2"?(Ht=1,Xn(m),vn(m),Ve=0,Me=3,At=0,Xt=0,rn=m+.03,Je(0,m),ie(T,.22,m+.02),j(S[0],.036,m+.02,b*4,.12,3.8),j(S[1],.026,m+.02,b*4,.12,3.8)):h==="bruch"?(Xn(m),vn(m),Ht=Zn.hub,Me=5,Fn=0,At=0,Xt=0,mt=!0,rn=m+.02,Ft=Math.max(Ft,.8),De=m+8*b,Te=-1,Un=0,fe||C.gain.setTargetAtTime(Ui(),m,.015),Je(0,m),[[S[0],.034,5],[S[1],.024,4.6],[S[2],.032,4.6],[S[3],.026,4.2],[S[4],.024,4]].forEach(R=>j(R[0],R[1],m+.015,b*3.2,.045,R[2])),T-12>=28&&ie(T-12,.2,m+.015),bs(m,.04)):h==="werk"&&(Xn(m),vn(m),Fn=g+1,At=0,Xt=0,mt=!1,rn=m+2*b,De=0,fa=m,Le=.1,xs(.45),Je(0,m),S.forEach((R,B)=>j(R,[.04,.028,.04,.034,.034,.04,.034,.03,.034][B],m+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][B])),ie(T,.46,m+.012),T-12>=28&&ie(T-12,.26,m+.012),Zn.glocken.forEach((R,B)=>Gt(Qt(R)/Ht,[.09,.075,.065,.05][B],.015,5)),bs(m,.065))}let O0=Math.pow(2,2/12);function ex(h,g){let m=Math.max(g,rn);for(;m-U>g+.01;)m-=U;if(m<Oe+U*.9&&(m=Oe+U),m>g+U*6)return;Oe=m;let b=Zn.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,m-p.currentTime);j(b,.062,m,.9,.025,5),j(b-12,.03,m,.8,.03,4.4),Gt(Qt(b+12)/Ht,.07,S,2.8),h>=7&&Gt(Qt(b+19)/Ht,.03,S+U,2.6),ie(Fi(kt[ae]||kt[0]),.09,m)}function tx(h){let g=At%8,m=(At>>3)%8,b=m%4;g===0&&m===0&&Xt++;let S=Gd(),T=Ft,R=1-.7*en,B=Me===5&&Fn>=2?O0:1;Ht!==B&&g===0&&(Ht=B,ae=-1);let H=Me===4&&An>.55,X=Me===5&&S.m===4&&S.halt,J=Me===0||Me===2?0:H||X?1:b,Q=kt[J];if(g===0&&J!==ae&&Je(J,h),g===0){let k=Me<4?.45:Me===4?.4+.22*An:S.m===4?.34+(ht?.32:.22)*S.e:.12;Math.abs(k-Le)>.03&&(Le=k,xs(S.m===5?.5:1.1))}if(Me===0)g===0&&ie(41,.04,h);else if(Me===1)g===0&&(ie(Q,.07+.1*T,h),j(Q+12,.023+.016*Ot,h,U*7,.3),j(Q+19,.011+.01*Ot,h,U*7,.4)),T>.12&&dt(Q+(g%2?12:0),.02+.035*T,h);else if(Me===2){let k=f(Z.ring[0],Z.zuend,si);g%2===0&&ie(g%4?36:41,.06+.2*k,h),dt(41+(g%2?12:0),.03+.05*k,h),g===0&&j(60,.04+.03*k,h,U*7,.2)}else if(Me===3){let k=.86+.035*Ve;g===0?ie(Q,(.14+.1*T)*k,h):g===4&&ie(Q,(.06+.06*T)*k,h),dt(Q+[0,12,7,12][g%4],(.028+.04*T)*k,h),g===0&&(j(Q+12,.02*k,h,U*7.5,.25,3.6),rs(b,h,U*2,(.056+.03*T)*k,m===0||Ve>=3,ht&&Ve>=6,Br))}else if(Me===4){let k=An,Ae=ht?1.08+.32*k:1;g===0||g===4||k>.5&&(g===3||g===6)?ie(Q,((g===0?.2:.12)+.14*k)*Ae,h):k>.72&&ie(36,(.05+.5*(k-.72))*Ae,h),k>.84&&ie(36,(.04+.45*(k-.72))*Ae,h+U/2),dt(Q+(g%2?12:0),(.045+.05*k)*Ae,h),k>.3&&(kn(.012+.035*k,h),kn(.008+.025*k,h+U/2)),ht&&k>.4&&dt(Q+12+[0,7,12,7][g%4],(.018+.04*k)*Ae,h+U/2);let tt=Math.min(3,Math.floor(k*4));if(tt!==Te||g===0&&h-Ie>U*3.5){let Wt=tt!==Te,fn=U*(Wt&&g?5:7.5),Ni=[67,72,74,76][tt];Te=tt,Ie=h,j(Ni,(.06+.04*k)*Ae,h,fn,.1),ht&&(j(Ni-12,(.04+.03*k)*Ae,h,fn,.1,4.4),tt>=1&&j(48,.04*Ae,h,fn,.12,4.6),Wt&&ie(36,.3*Ae,h)),tt===3&&(j(72,.042*Ae,h,fn,.12),j(67,.042*Ae,h,fn,.12),j(60,.036*Ae,h,fn,.12),ht&&j(79,.03*Ae,h,fn,.12))}}else if(S.m===4){let k=S.e,Ae=Xt===1&&mt&&m<4,tt=m<4,Wt=(.3+.7*T)*R*(ht?.82+.78*k:.72+.62*k),fn=[.42,0,0,k>.5?.22:.14,.28,0,.2,k>.7?.24:.1][g];X?(ie(36,(g===0?.22:.06+.34*(k-.5))*Wt,h),(k>.93||ht)&&ie(36,(.04+.3*(k-.5))*Wt,h+U/2)):fn&&ie(Q,fn*1.1*Wt,h),g===0&&!X&&(Ae||k>.7||ht)&&ie(Q-12,.17*Wt,h),dt(Q+[0,12,7,12][g%4],(.03+.05*k)*Wt,h),k>(ht?.5:.62)&&dt(Q+12+[0,7,12,7][g%4],(.016+.03*k)*Wt,h+U/2),k>.6&&(g%2&&kn((.01+.03*k)*Wt,h),k>.85&&kn((.008+.02*k)*Wt,h+U/2)),g===0&&(j(Q+12,(.026+.02*k)*Wt,h,U*7.5,.2,4.5),ht&&j(Q+19,(.014+.014*k)*Wt,h,U*7.5,.25,4.2),X?([60,64,67].forEach(Ni=>j(Ni,(.045+.035*k)*Wt,h,U*7.5,.1)),j(76,(.03+.03*k)*Wt,h,U*7.5,.1),ht&&j(79,(.024+.02*k)*Wt,h,U*7.5,.1)):rs(b,h,U*2,(.05+.042*k)*Wt,tt||Ae,!tt||Ae||ht&&k>.5,tt?Br:Do))}else{let k=f(0,8*U,h-fa),Ae=(.62+.38*T)*R*(.4+.6*k);B0(J,m,g,(ht?.078:.068)*Ae,h),g===0&&(j(Q+12,.021*Ae,h,U*7.6,.4,3.2),j(Q+24,.011*Ae,h,U*7.6,.5,3.2))}Me!==4&&(Te=-1),At++}function nx(h,g,m){let b=U*2;if(h==="ring")Zn.klang.slice(0,6).forEach((S,T)=>gs(S,.034,m+.03+T*.09,3)),Zn.klang.slice(0,6).forEach((S,T)=>j(S,(.05-.004*T)*.7,m+.02+T*.06,b*4,.35,3.8)),ie(41,.26,m+.02);else if(h==="muendung")Ve=Math.max(Ve,Math.min(8,g+1)),ex(g,m);else if(h==="zuenden2")Ht=1,Xn(m),vn(m),Ve=0,Me=3,At=0,Xt=0,rn=m+.03,Ft=Math.max(Ft,.7),De=m+4*b,ie(29,.28,m+.02);else if(h==="bruch"){let S=m+(ht?4:2)*b;if(Ht=1,Xn(m),vn(m),Me=5,Fn=0,At=0,Xt=0,mt=!0,rn=S,Ft=Math.max(Ft,ht?.85:.8),De=S+8*b,Te=-1,Un=0,fe||C.gain.setTargetAtTime(Ui(),m,.015),Je(0,m),!ht)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>j(T[0],T[1],m+.015,b*2.3,.045,T[2])),ie(41,.3,m+.015),ie(41,.15,m+b),dt(41,.07,m+b),ie(48,.2,m+1.5*b),dt(48,.08,m+1.5*b),ie(48,.25,m+1.75*b),dt(53,.09,m+1.75*b),Us(.035,m+.9*b,1.05*b);else{Le=.66,xs(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(R=>j(R[0],R[1],m+.015,b*1.8,.045,R[2])),ie(41,.34,m+.015),ie(29,.22,m+.015),bs(m,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(R){let B=m+R[1]*b;j(R[0],R[3],B,R[2]*b*.95,.04,4.6),j(R[0]-12,R[3]*.6,B,R[2]*b*.95,.05,4.6),ie(R[0]===60?36:41,.2+.06*R[1],B),dt(R[0]-24,.07,B)}),j(53,.04,m+2*b,b*.95,.05,5),j(41,.04,m+2*b,b*.95,.05,5.5);let T=m+3*b;Je(1,T),j(72,.09,T,b*.98,.04,4.4),j(60,.05,T,b*.98,.05,4.6),[36,48,55,64].forEach(R=>j(R,.04,T,b*.98,.05,5));for(let R=0;R<4;R++)ie(36,.14+.07*R,T+R*U/2),dt(36+(R%2?12:0),.06+.012*R,T+R*U/2);Us(.04,T+.05,b*.9)}}else h==="werk"&&(Xn(m),vn(m),Fn=g+1,Ht=g?O0:1,At=0,Xt=0,mt=!1,rn=m+2*b,De=0,fa=m,Le=.12,xs(.45),Je(0,m),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(S=>j(S[0],S[1]*(ht?1.12:1),m+.012,b*2.6,.04,S[2])),ie(41,.42,m+.012),ie(29,.22,m+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(S=>Gt(Qt(S[0])/Ht,S[1],.015,4.5)),bs(m,.06))}let Xi=ge?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:Br.concat(Do)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][Zt-1]:null;function as(h,g,m){let b=Xi.pc[h],S=[];for(let T=g;T<=m;T++)b.indexOf((T%12+12)%12)>=0&&S.push(T);return S}function z0(h,g,m,b){let S=Xi.pc[h];return as(h,g,m).filter(T=>T>=50||(T%12+12)%12===S[0]||(T%12+12)%12===S[2]).slice(0,b)}function ws(h,g,m,b,S){if(Xe.length>80){let Wt=p?p.currentTime:0;Xe=Xe.filter(fn=>fn.bis>Wt)}if(!Be||de||!(g>0))return;g*=1.5;let T=yn(m),R=Qt(h),B=S||.25,H=Math.max(.4,b||2),X=p.createGain();X.gain.setValueAtTime(1e-4,T),X.gain.linearRampToValueAtTime(g,T+B),X.gain.setTargetAtTime(1e-4,T+H,.4);let J=p.createBiquadFilter();J.type="lowpass",J.frequency.value=Math.min(2800,R*5),J.Q.value=.3;let Q=p.createBiquadFilter();Q.type="peaking",Q.frequency.value=780,Q.Q.value=1.4,Q.gain.value=7;let k=p.createBiquadFilter();k.type="peaking",k.frequency.value=1180,k.Q.value=1.8,k.gain.value=5,J.connect(Q),Q.connect(k),k.connect(X),(u?[-7,7]:[-10,0,10]).forEach(function(Wt){let fn=p.createOscillator(),Ni=p.createGain();fn.type="sawtooth",fn.frequency.value=R,fn.detune.value=Wt,Ni.gain.value=u?.5:.36,fn.connect(Ni),Ni.connect(J),fn.start(T),fn.stop(T+H+1.8)});let Ae=p.createGain();X.connect(Ae),Xe.push({g:Ae,von:T,bis:T+H+1.8});let tt=p.createGain();tt.gain.value=.45,Ae.connect(tt),tt.connect(C),Ae.connect(q)}function Zi(h,g){if(!Be||de||!(h>0))return;h*=1.5;let m=yn(g),b=p.createOscillator(),S=p.createGain();b.type="sine",b.frequency.value=Qt(Xi?Xi.tr:29),S.gain.setValueAtTime(1e-4,m),S.gain.exponentialRampToValueAtTime(h,m+.006),S.gain.exponentialRampToValueAtTime(1e-4,m+.95);let T=p.createGain();T.gain.value=.3,b.connect(S),S.connect(C),S.connect(T),T.connect(q),b.start(m),b.stop(m+1);let R=p.createBufferSource(),B=p.createBiquadFilter(),H=p.createGain();R.buffer=xi,B.type="lowpass",B.frequency.value=520,B.Q.value=.6,H.gain.setValueAtTime(h*.9,m),H.gain.exponentialRampToValueAtTime(1e-4,m+.28),R.connect(B),B.connect(H),H.connect(C),H.connect(T),R.start(m),qi(S,m,m+1),qi(H,m,m+.3)}function vs(h,g,m,b){if(!Be||de||!(h>0))return;let S=yn(g),T=m||2.6,R=p.createBufferSource(),B=p.createBiquadFilter(),H=p.createBiquadFilter(),X=p.createGain();R.buffer=$n,R.loop=!0,B.type="highpass",B.frequency.value=3e3,H.type="lowpass",H.frequency.value=8e3,X.gain.setValueAtTime(1e-4,S),b?(X.gain.exponentialRampToValueAtTime(h,S+b),X.gain.exponentialRampToValueAtTime(1e-4,S+b+.08)):(X.gain.exponentialRampToValueAtTime(h,S+.012),X.gain.exponentialRampToValueAtTime(1e-4,S+T)),R.connect(B),B.connect(H),H.connect(X),X.connect(C),X.connect(q),R.start(S),R.stop(S+(b?b+.2:T+.1)),qi(X,S,S+(b||T))}function Or(h,g,m,b){if(!Be||de||!(g>0))return;g*=2;let S=yn(m),T=Qt(h),R=p.createGain(),B=p.createBiquadFilter();R.gain.setValueAtTime(1e-4,S),R.gain.exponentialRampToValueAtTime(g,S+.006),R.gain.exponentialRampToValueAtTime(g*.25,S+.11),R.gain.exponentialRampToValueAtTime(1e-4,S+U*.9),B.type="lowpass",B.Q.value=2,B.frequency.value=Math.min(3e3,500+2400*(b||.3)),B.connect(R),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(J){let Q=p.createOscillator(),k=p.createGain();Q.type=J[0],Q.frequency.value=T,Q.detune.value=J[1],k.gain.value=J[2],Q.connect(k),k.connect(B),Q.start(S),Q.stop(S+U+.1)});let H=p.createGain();H.gain.value=.5,R.connect(H),H.connect(C);let X=p.createGain();X.gain.value=.5,R.connect(X),X.connect(q),qi(R,S,S+U)}function k0(h,g,m){let b=p.createBufferSource(),S=p.createBiquadFilter(),T=p.createGain();b.buffer=$n,b.loop=!0,S.type="bandpass",S.frequency.value=1500,S.Q.value=.5,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(m,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.06),b.connect(S),S.connect(T),T.connect(C),T.connect(q),b.start(h),b.stop(g+.15)}function ix(h,g){let m=rn;for(;m-U>g+.14;)m-=U;for(;m<g+.14;)m+=U;if(m<Oe+2*U&&(m=Oe+2*U),m>g+6*U)return;Oe=m;let b=Math.max(0,At+Math.round((m-rn)/U)),S=Me===3?(b>>3)%4:ae>=0&&ae<4?ae:0,T=as(S,55,86),R=T[Math.min(T.length-1,h)],B=kt[S],H=Xi.stil;k0(g,m,.028+.004*h),ie(Fi(B),.1+.01*h,m),H!=="weite"&&Zi(.08+.012*h,m),ws(R,.05+.004*h,m,U*6,.03),ws(R-12,.024,m,U*6,.05),j(R,.03+.003*h,m,U*3,.05,3),H==="trailer"&&j(Fi(B)+12,.05,m,U*2.5,.03,3.4),H==="puls"&&(Or(R,.05,m,.6),Or(R-12,.035,m+U,.4)),bs(m,.012+.002*h)}function da(h,g,m,b,S,T){let R=Xi.stil;if(R==="trailer")dt(b+12+Su[g],S*zd[g],h),T&&dt(b+12+Su[g],S*.5,h+U/2);else if(R==="puls"){let B=as(m,57,76),H=.25+Math.min(.45,S*8);Or(B[[0,1,2,1,3,2,1,2][g]%B.length],S*(g%4===0?1.25:1),h,H),T&&Or(B[[2,3,1,3,4,3,2,0][g]%B.length],S*.7,h+U/2,H)}else R==="weite"?(dt(b+[12,19,24,19][g%4],S*.9,h),T&&g%2===0&&dt(b+24,S*.4,h+U/2)):(dt(b+[0,12,7,12][g%4],S,h),T&&dt(b+12+[0,7,12,7][g%4],S*.55,h+U/2))}function H0(h,g,m,b,S){let T=U*2;Xi.mel[h%8].forEach(function(R){let B=g+R[1]*T,H=R[2]*T*.95,X=R[0]+Xi.okt;j(X,m,B,H,.06,Xi.hf),b&&j(X-12,m*b,B,H,.06,4.2),S&&j(X+12,m*S,B,H,.08,3),Xi.stil==="puls"&&S&&Or(R[0],m*.5,B,.5)})}function sx(h,g,m,b,S,T){let R=.8+.03*Ve,B=Fi(S);if(g===0?ie(B,(.12+.08*T)*R,h):g===4&&Ve>=2&&ie(B,(.05+.05*T)*R,h),Ve>=4&&g===0&&Zi(.08*R,h),Ve>=6&&g===4&&Zi(.05*R,h),da(h,g,b,S,(.012+.0035*Ve+.014*T)*R,Ve>=5),Ve>=6&&g%2&&kn(.008+.002*Ve,h),g===0){let H=as(b,55,86),X=Math.min(Ve,u?3:6);for(let J=Math.max(0,Ve-X);J<Ve;J++)ws(H[Math.min(H.length-1,J)],.012+.0015*Ve,h,U*7.6,.2);j(S+12,.018*R,h,U*7.5,.25,3.4),H0(m,h,(.042+.022*T)*R,Ve>=7?.4:0,0)}}function rx(h,g,m){let b=Xi.dom,S=kt[b],T=Fi(S),R=1+.7*m,B=Xi.stil;if((g%2===0||m>.35)&&ie(T,((g===0?.16:g%2?.05:.09)+.14*m)*R,h),m>.62&&ie(T,(.03+.3*(m-.62))*R,h+U/2),m>.86&&(ie(T,(.03+.3*(m-.62))*R,h+U/4),ie(T,(.03+.3*(m-.62))*R,h+3*U/4)),(g===0||m>.3&&g===4||m>.7&&g%2===0)&&Zi((.1+.14*m)*R,h),dt(S+(g%2?12:0),(.03+.05*m)*R,h),m>.3&&dt(S+12+[0,7,12,7][g%4],(.014+.035*m)*R,h+U/2),B==="puls"){let X=as(b,57,76);Or(X[g%X.length],(.02+.04*m)*R,h,.3+.6*m),m>.4&&Or(X[(g+2)%X.length],(.015+.03*m)*R,h+U/2,.3+.6*m)}m>.25&&(kn((.008+.03*m)*R,h),m>.55&&kn((.006+.022*m)*R,h+U/2));let H=Math.min(3,Math.floor(m*4));if(H!==Te||g===0&&h-Ie>U*3.5){let X=H!==Te,J=U*(X&&g?5:7.5),Q=Xi.steig[H];Te=H,Ie=h,j(Q,(.055+.04*m)*R,h,J,.08,3.6),j(Q-12,(.035+.03*m)*R,h,J,.08,4),X&&(ie(T,.22*R,h),Zi(.16*R,h))}g===0&&(as(b,55,84).slice(0,u?3:6).forEach((X,J)=>ws(X,(.014+.03*m)*(1-.06*J),h,U*7.8,.15)),j(S,(.03+.03*m)*R,h,U*7.6,.1,4.2),m>.5&&vs(.008+.045*(m-.5),h,0,U*7.9))}function ax(h,g,m,b,S,T){let R=kt[b],B=Fi(R),H=Xi.stil,X=(.6+.4*Ft)*(1.05+.6*S)*(T?1.2:1),J=H==="puls"?[1,0,.75,0,1,0,.75,0]:H==="trailer"?[1,0,0,.6,0,0,.8,0]:H==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];J[g]&&Zi(.16*J[g]*X,h),H==="trailer"&&S>.7&&g===7&&(Zi(.07*X,h),Zi(.1*X,h+U/2));let Q=[.32,0,0,.12,.22,0,.16,.1][g];H==="puls"?g%4===2&&ie(B,.12*X,h):Q&&ie(B,Q*X,h),g===0&&B-12>=28&&ie(B-12,(T?.2:.12)*X,h),da(h,g,b,R,(.03+.03*S)*X,!0),(H==="puls"||S>.6)&&g%2&&kn((.01+.02*S)*X,h),g===0&&(as(b,55,84).slice(0,u?3:6).forEach((k,Ae)=>ws(k,(.018+.022*S)*X*(1-.06*Ae),h,U*7.8,.12)),j(R,(.035+.02*S)*X,h,U*7.6,.1,4.4),j(R+7,(.02+.012*S)*X,h,U*7.6,.12,4),H==="trailer"&&m%2===0&&j(B,.05*X,h,U*3,.03,3.2),H0(m,h,(.055+.035*S)*X,.55,S>.55||T?.3:0),m%4===0&&vs((T&&m===0?.045:.02)*X,h,2.4)),g===6&&m%4===3&&vs(.012+.02*S,h,0,U*1.9)}function ox(h,g,m,b,S){let T=f(0,8*U,h-fa),R=(.62+.38*Ft)*(1-.7*en)*(.4+.6*T),B=Wd[m%4][g];if(B>=0){let H=as(b,74,92);Gt(Qt(H[B%H.length])/Ht,.055*R,Math.max(0,h-p.currentTime),2.6,Xe)}g===0&&(j(S+12,.018*R,h,U*7.6,.4,3.2),as(b,60,72).slice(0,3).forEach(H=>ws(H,.011*R,h,U*7.6,.5))),Xi.stil==="puls"&&g%2===0&&Or(as(b,57,70)[(g>>1)%3],.012*R,h,.2)}function lx(){let h=si;if(h<Z.werk1[0]-.01?Fn=0:h>Z.werk2[1]+.012?Fn=2:h>Z.werk1[1]+.012?Fn=h<Z.werk2[0]-.01?1:Math.max(1,Fn):Fn=Math.min(1,Fn),Me<4)return{m:Me,e:0,bau:-1};if(Me===4)return{m:3,e:An,bau:An};if(Fn===0){let g=y((h-qe)/(Hd-qe),0,1);return{m:4,e:.6+.4*Math.min(1,g/.7),bau:g>.7?(g-.7)/.3:-1}}if(Fn===1&&h>Z.werk1[2]){let g=y((h-Z.werk1[2])/(Vd-Z.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,g/.45),bau:g>.45?(g-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let Xd=-1;function cx(h){let g=lx();At%8===0&&g.m===6&&Xd===5&&(At=0,Xt=0,Zi(.2,h),ie(Fi(kt[0]),.2,h),vs(.03,h,2.4)),Xd=g.m;let m=At%8,b=(At>>3)%8,S=b%4,T=Ft;m===0&&b===0&&Xt++,Ht!==1&&m===0&&(Ht=1,ae=-1);let R=Me===0||Me===2?0:g.bau>=0?Xi.dom:S,B=kt[R];if(m===0){let H=Me<3?.4:Me===3?.3:g.m===3?.3+.25*g.e:g.m===4||g.m===6?.3+.2*g.e:.1;Math.abs(H-Le)>.03&&(Le=H,xs(g.m===5?.5:1.1))}if(m===0&&R!==ae&&Je(R,h),Me===0)m===0&&ie(Fi(kt[0]),.04,h);else if(Me===1)m===0&&(ie(Fi(B),.06+.08*T,h),j(B+12,.02+.014*Ot,h,U*7,.3,3.2),ws(B+24,.008+.01*Ot,h,U*7.6,.5)),T>.12&&m%2===0&&dt(B+12,.015+.025*T,h);else if(Me===2){let H=f(Z.ring[0],Z.zuend,si),X=kt[Xi.dom];m%2===0&&ie(Fi(m%4?X:B),.06+.18*H,h),dt(B+(m%2?12:0),.025+.045*H,h),m===0&&(j(B+19,.035+.03*H,h,U*7,.2,3.2),ws(B+24,.012+.015*H,h,U*7.6,.4))}else Me===3?sx(h,m,b,R,B,T):g.bau>=0?rx(h,m,g.bau):g.m===4||g.m===6?ax(h,m,b,R,g.e,Xt===1&&mt&&b<4):ox(h,m,b,R,B);g.bau<0&&(Te=-1),At++}function ux(h,g,m){let b=U*2,S=Xi.stil,T=kt[0],R=Fi(T),B=R-12>=28?R-12:R;if(h==="ring")as(0,T+12,T+36).slice(0,6).forEach((H,X)=>{j(H,.032-.003*X,m+.02+X*.07,b*3.5,.3,3.4),ws(H+12,.022,m+.05+X*.09,b*3.5,.4)}),ie(R,.24,m+.02),bs(m+.02,.02);else if(h==="muendung")Ve=Math.max(Ve,Math.min(8,g+1)),ix(Math.min(7,g),m);else if(h==="zuenden2")Ht=1,Xn(m),vn(m),Ve=0,Me=3,At=0,Xt=0,rn=m+.03,Ft=Math.max(Ft,.7),De=m+4*b,ie(B,.28,m+.02),Zi(.16,m+.02);else if(h==="bruch"){let H=S==="puls"?1:S==="trailer"?2:4,X=m+H*b,J=m+.015;if(Ht=1,Xn(m),vn(m),Me=5,Fn=0,At=0,Xt=0,mt=!0,rn=X,Ft=Math.max(Ft,.85),De=X+8*b,Te=-1,Un=0,fe||C.gain.setTargetAtTime(Ui(),m,.015),Je(0,m),Le=.6,xs(.25),z0(0,B,T+40,u?7:10).forEach((Q,k)=>j(Q,k<2?.042:.03,J,b*Math.max(1.6,H*.95),.04,Q<50?5:4)),as(0,T+12,T+40).slice(0,u?4:7).forEach(Q=>ws(Q,.03,J,b*Math.max(1.5,H*.95),.04)),Zi(.5,J),ie(R,.36,J),B!==R&&ie(B,.24,J),vs(.07,J,3.4),bs(m,.05),S==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(k){let Ae=m+k[1]*b;j(k[0],k[3],Ae,k[2]*b*.95,.04,4.6),j(k[0]-12,k[3]*.6,Ae,k[2]*b*.95,.05,4.6),ie(k[0]===60?36:41,.2+.06*k[1],Ae),Zi(.12+.04*k[1],Ae)});let Q=m+3*b;Je(1,Q),j(72,.09,Q,b*.98,.04,4.4),j(60,.05,Q,b*.98,.05,4.6),[36,48,55,64].forEach(k=>j(k,.04,Q,b*.98,.05,5)),as(1,55,79).forEach(k=>ws(k,.022,Q,b*.98,.06));for(let k=0;k<4;k++)ie(36,.14+.07*k,Q+k*U/2),dt(36+(k%2?12:0),.06+.012*k,Q+k*U/2);vs(.05,Q+.02,0,b*.95)}else if(S==="trailer"){[R,R+7,R+12].forEach(Q=>j(Q,.06,J,b*1.9,.05,3));for(let Q=0;Q<4;Q++)Zi(.1+.05*Q,m+b+Q*U/2),ie(R,.1+.05*Q,m+b+Q*U/2);vs(.05,m+b,0,b*.97)}else if(S==="puls")as(0,57,76).slice(0,2).forEach((Q,k)=>Or(Q,.05,m+b/2+k*U/2,.7)),Zi(.14,m+b/2),vs(.035,m+.1,0,b*.85);else{for(let Q=0;Q<18;Q++)ie(R,.05+.016*Q,m+b+Q*U/3);j(T+12,.05,m+b,b*3,.3,4),j(T+19,.04,m+b,b*3,.3,4),vs(.06,m+b,0,b*2.97)}}else if(h==="werk"){Xn(m),vn(m),Fn=g+1,Ht=1,At=0,Xt=0,mt=!1,rn=m+2*b,De=0,fa=m,Le=.12,xs(.45),Te=-1,Xd=5,Je(0,m);let H=m+.012;z0(0,T,T+40,u?7:10).forEach(X=>j(X,.03,H,b*2.6,.04,X<50?5:3.8)),as(0,T+12,T+36).slice(0,u?3:5).forEach(X=>ws(X,.022,H,b*2.2,.04)),Zi(.42,H),ie(R,.36,H),B!==R&&ie(B,.2,H),vs(.05,H,3),as(0,76,92).slice(0,4).forEach((X,J)=>Gt(Qt(X)/Ht,[.08,.066,.056,.045][J],.015,4.5)),bs(m,.06)}}let Es=1,Kl=0,sr=null,Zd=0,Eu=null,Tu=null,Yd=0,Kd=0,V0=0,Fs=0,pa=0,Ha=-1,Va=0,hx=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],G0=.585,fx=2,W0=.5,Au=.65;function $d(h,g,m){let b=hx[h],S=[];for(let T=g;T<=m;T++)b.indexOf(T%12)>=0&&S.push(T);return S}function dx(){let h=p.createBufferSource(),g=p.createBiquadFilter(),m=p.createBiquadFilter(),b=p.createGain();sr=p.createGain(),sr.gain.value=0,h.buffer=$n,h.loop=!0,g.type="lowpass",g.frequency.value=260,g.Q.value=.8,m.type="lowpass",m.frequency.value=420,h.connect(g),g.connect(m),m.connect(sr);let S=p.createBiquadFilter(),T=p.createGain();S.type="bandpass",S.frequency.value=520,S.Q.value=.5,T.gain.value=.22,h.connect(S),S.connect(T),T.connect(sr),b.gain.value=.3,sr.connect(C),sr.connect(b),b.connect(q),h.start();let R=B=>{let H=p.createGain(),X=p.createBiquadFilter(),J=p.createGain();return H.gain.value=0,X.type="lowpass",X.frequency.value=420,X.Q.value=.4,X.connect(H),B.forEach((Q,k)=>(u?[0]:[-6,6]).forEach(Ae=>{let tt=p.createOscillator(),Wt=p.createGain();tt.type="sawtooth",tt.frequency.value=Q,tt.detune.value=Ae,Wt.gain.value=[.5,.42,.3][k]*(u?1.6:1),tt.connect(Wt),Wt.connect(X),tt.start()})),J.gain.value=.5,H.connect(J),J.connect(C),H.connect(q),H.tp=X,H};Eu=R([73.42,110,146.83]),Tu=R([65.41,98,130.81])}function px(h,g,m){m>.03?Kl=0:Kl+=h;let b=Kl<.7||g<De?1:0;Es+=(b-Es)*(1-Math.exp(-h*(b>Es?14:2.2))),!b&&Es<.02&&(Es=0);let S=si;S<Z.werk1[0]-.01?Fn=0:S>Z.werk2[1]+.012?Fn=2:S>Z.werk1[1]+.012?Fn=S<Z.werk2[0]-.01?1:Math.max(1,Fn):Fn=Math.min(1,Fn);let T=0;if(Fs=0,pa=0,Me===3?T=Ve>=6?.1*(Ve-5):0:Me===4?T=.3+.7*An:Me===5&&(Fn===0?(pa=y((S-G0)/(Hd-G0),0,1),pa>0&&(Fs=1)):Fn===1?S<=Z.werk1[2]?Fs=2:(Fs=1,pa=y((S-Z.werk1[2])/(Vd-Z.werk1[2]),0,1)):Fs=2,Fs===1&&(T=.8*pa)),V0=T,!sr&&$n&&dx(),sr){let B=Math.pow(T,1.4)*Es;Math.abs(B-Zd)>.006&&(Zd=B,sr.gain.setTargetAtTime(fx*B*(x>=3?.35:1),g,.1));let H=x>=3?0:1,X=Me===4?Math.pow(y((An-.15)/.85,0,1),1.2)*Es*H:0,J=Fs===1?Math.pow(pa,1.3)*Es*H:0;Math.abs(X-Yd)>.006&&(Yd=X,Eu.gain.setTargetAtTime(W0*X,g,.09),Eu.tp.frequency.setTargetAtTime(420+830*X,g,.09)),Math.abs(J-Kd)>.006&&(Kd=J,Tu.gain.setTargetAtTime(W0*.85*J,g,.09),Tu.tp.frequency.setTargetAtTime(420+700*J,g,.09))}let R=Fs===2?.5:.4+.6*Es;Math.abs(R-Le)>.04&&(Le=R,xs(.8))}function mx(h,g,m){let b=U/2;rn<m-.5&&Nr(m);let S=rn+Math.round((m+g-rn)/b)*b;for(;S<m+.004;)S+=b;S<Oe+U&&(S=Oe+U),Oe=S,Ve=Math.max(Ve,Math.min(8,h+1));let T=Math.max(0,At+Math.round((S-rn)/U)),R=Me===3?(T>>3)%4:ae>=0&&ae<4?ae:0,B=$d(R,55,86),H=B[Math.min(B.length-1,h)],X=kt[R];return S-m>.07&&k0(m,S,.02+.003*h),ie(Fi(X),.1+.01*h,S),Zi(.08+.012*h,S),ws(H,.05+.004*h,S,U*6,.03),ws(H-12,.024,S,U*6,.05),j(H,.03+.003*h,S,U*3,.05,3),bs(S,.012+.002*h),S-m}function gx(h){let g=At%8,m=(At>>3)%4;g===0&&m===0&&Xt++;let b=h<De?1:Es;if(Me===5&&Fs){vx(h,g,b),At++;return}Ha=-1,Va=0;let S=An,T=Me===0||Me===2||Me===4&&S>.2,R=T?0:m,B=kt[R],H=Ft,X=1-.7*en;if(b<.03){Me!==4&&(Te=-1),At++;return}if(g===0&&R!==ae&&Je(R,h),Me===0)g===0&&ie(38,.04*b,h);else if(Me===1)g===0&&(ie(B,(.07+.1*H)*b,h),j(B+12,(.023+.016*Ot)*b,h,U*7,.3)),H>.12&&dt(B+(g%2?12:0),(.02+.035*H)*b,h);else if(Me===2){let J=f(Z.ring[0],Z.zuend,si);g%2===0&&ie(g%4?45:38,(.06+.2*J)*b,h),dt(38+(g%2?12:0),(.03+.05*J)*b,h),g===0&&j(57,(.04+.03*J)*b,h,U*7,.2)}else if(Me===3)g===0?ie(B,(.16+.1*H)*b,h):g===4?ie(B,(.07+.06*H)*b,h):(Ve>=6&&g===6||Ve>=7&&g===3||Ve>=8&&(g===2||g===7))&&ie(B,(.045+.012*(Ve-5)+.04*H)*b,h),dt(B+(g%2?12:0),(.03+.04*H)*b,h),g===0&&Ve>=3&&j(B+12,(.01+.002*Ve)*b,h,U*7.5,.3),g===0&&Ve>=[1,3,5,7][m]&&rs(m,h,U*2,(.05+.03*H+.004*Ve)*b,Ve>=7);else if(Me===4){let J=(.9+.7*S)*b;g===0||g===4||S>.15&&(g===3||g===6)?ie(B,((g===0?.2:.12)+.14*S)*J,h):S>.3&&ie(38,Au*(.05+.3*(S-.3))*J,h),S>.55&&ie(38,Au*(.04+.4*(S-.55))*J,h+U/2),dt(B+(g%2?12:0),(.045+.05*S)*J,h),S>.45&&dt(B+12+(g%2?0:7),(.012+.03*S)*J,h+U/2),x>=3&&(X0(S>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(S,1.2))*b,h),x===5&&S>.45&&zr(50,(.03+.3*(S-.45))*b,h+U/2)),S>.3&&(kn((.008+.02*S)*b,h),kn((.005+.015*S)*b,h+U/2));let Q=Math.min(3,Math.floor(S*4));if(Q!==Te||g===0&&h-Ie>U*3.5){let k=Q!==Te;Te=Q,Ie=h,j([69,72,74,76][Q],(.06+.04*S)*J,h,U*(k&&g?5:7.5),.1),j([57,60,62,64][Q],(.03+.025*S)*J,h,U*(k&&g?5:7.5),.1,4),Q===3&&(j(64,.05*J,h,U*7.5,.12),j(57,.05*J,h,U*7.5,.12))}}else if(x>=3)Mx(h,g,m,b);else{let J=(.25+.75*H)*X*b,Q=[.4,0,0,.16,.28,0,.2,0][g],k=Xt===1&&mt;Q&&(en<.6||g===0)&&ie(B,Q*J,h),k&&g===0&&ie(B-12,.19*J,h),en<.6&&dt(B+(g%2?12:0),(.03+.05*H)*X*b,h),g===0&&(Xt%2===1&&en<.5?rs(m,h,U*2,(.05+.05*H)*X*b,!0,k):j(B+24,(.035+.02*H)*X*b,h,U*7.5,.25)),Xt%2===0&&(g===2||g===5)&&en<.6&&Gt(Tn[4+At*3%6],.03*J,Math.max(0,h-p.currentTime),2)}Me!==4&&(Te=-1),At++}function vx(h,g,m){let b=At>>3,S=Ft;if(Fs===1){if(Va=0,m<.03)return;let Q=pa;m*=.85+.75*Q,Ha<0&&(vn(h),Je(3,h)),g%4===0?ie(36,((g===0?.15:.09)+.13*Q)*m,h):(g%2===0?Q>.15:Q>.4)&&ie(36,Au*(.035+.15*Q)*m,h),Q>.55&&ie(36,Au*(.035+.4*(Q-.55))*m,h+U/2),dt(36+(g%2?12:0),(.035+.05*Q)*m,h),Q>.35&&dt(48+(g%2?0:7),(.012+.03*Q)*m,h+U/2),x>=3&&(X0(Q>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(Q,1.2))*m,h),x===5&&Q>.45&&zr(50,(.03+.25*(Q-.45))*m,h+U/2));let k=Fn?[67,69,70,72]:[62,64,65,67],Ae=Math.min(3,Math.floor(Q*4));if(Ae!==Ha||g===0&&h-Ie>U*3.5){let tt=Ae!==Ha,Wt=U*(tt&&g?5:7.5);Ha=Ae,Ie=h,j(k[Ae],(.05+.035*Q)*m,h,Wt,.1),j(k[Ae]-12,(.03+.02*Q)*m,h,Wt,.1,4),j(48,(.03+.02*Q)*m,h,Wt,.15,4)}return}Ha=-1,g===0&&(Es<.5&&h>=De?Va++:Va=0);let T=Math.max(m,1-f(8,16,Va)),R=f(0,8*U,h-fa),B=1.35*(.7+.3*S)*(1-.6*en)*(.45+.55*R)*T;if(B<.02)return;let H=[2,3,0,1][b%4],X=kt[H],J=(b>>2)%4;if(g===0&&(H!==ae&&Je(H,h),j(X+12,.02*B,h,U*7.6,.4,3.2),j(X+19,.011*B,h,U*7.6,.5,3),b%2===0&&ie(Fi(X),.045*B,h)),J%2===0){let Q=Wd[(b+J)%4][g];if(Q>=0){let k=$d(H,74,92);Gt(Qt(k[Q%k.length])/Ht,.05*B,Math.max(0,h-p.currentTime),2.6,Xe)}}else g===0&&(J===1?Br:Do)[b%4].forEach(Q=>Gt(Qt(Q[0]+12)/Ht,.055*B,Math.max(0,h+Q[1]*U*2-p.currentTime),3,Xe))}function xx(h,g,m){if((h==="bruch"||h==="werk")&&(sr&&([sr,Eu,Tu].forEach(R=>{R.gain.cancelScheduledValues(m),R.gain.setTargetAtTime(0,m,.025)}),Zd=Yd=Kd=0),Ha=-1,Kl=0),h==="muendung")return Ve=Math.max(Ve,Math.min(8,g+1)),!0;if(h==="bruch"&&x>=3){let R=U*2,B=m+2*R,H=m+.015,X=x===4;if(Xn(m),vn(m),Me=5,At=0,Xt=0,mt=!0,rn=B,Ft=Math.max(Ft,.8),De=B+8*R,Te=-1,Un=0,fe||C.gain.setTargetAtTime(Ui(),m,.015),Je(X?2:0,m),(X?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((J,Q)=>j(J,.052-.003*Q,H,R*1.3,.03,3.6)),ie(X?41:38,.34,H),Zi(.4,H),vs(.05,H,3),x===3)[62,64,65,67,69,70,72,74].forEach((J,Q)=>dt(J,.045+.006*Q,m+R+Q*U/4)),ie(45,.2,m+1.5*R),ie(45,.25,m+1.75*R);else if(x===4)[[60,1],[62,1.5],[64,1.75]].forEach(J=>{j(J[0],.06,m+J[1]*R,U*.9,.03,3.4),zr(48,.12+.05*J[1],m+J[1]*R)});else for(let J=0;J<8;J++)zr(J<4?43:50,.07+.025*J,m+R+J*U/4);return Us(.03,m+.9*R,1.05*R),!0}if(h!=="werk")return!1;let b=U*2,S=m+.012,T=g?.95:.87;return Xn(m),vn(m),Fn=g+1,Fs=2,At=0,Xt=0,mt=!1,rn=m+2*b,Ft=Math.max(Ft,.6),De=m+6*b,fa=m,Va=0,Je(2,m),Le=.5,xs(.5),(x>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(g?[[77,.04,3]]:[]).forEach(R=>j(R[0],R[1]*T,S,b*(x>=3?1.5:2.6),.04,R[2])),ie(41,.4*T,S),x<3&&ie(29,.22*T,S),Zi(.4*T,S),x>=3&&vs(.04*T,S,2.6),[77,81,84,89].forEach((R,B)=>Gt(Qt(R)/Ht,[.085,.07,.06,.045][B]*T,.015,4.5)),bs(m,.055),!0}function zr(h,g,m){if(!Be||de||!(g>0))return;g*=1.4;let b=yn(m),S=Qt(h),T=p.createOscillator(),R=p.createGain();T.type="sine",T.frequency.value=S,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(g,b+.004),R.gain.exponentialRampToValueAtTime(1e-4,b+.42);let B=p.createGain();B.gain.value=.35,T.connect(R),R.connect(C),R.connect(B),B.connect(q),T.start(b),T.stop(b+.45);let H=p.createBufferSource(),X=p.createBiquadFilter(),J=p.createGain();H.buffer=xi,X.type="bandpass",X.frequency.value=Math.min(1400,S*4),X.Q.value=.8,J.gain.setValueAtTime(g*.8,b),J.gain.exponentialRampToValueAtTime(1e-4,b+.12),H.connect(X),X.connect(J),J.connect(C),J.connect(B),H.start(b),qi(R,b,b+.45),qi(J,b,b+.15)}function Uo(h,g,m){if(!Be||de||!(g>0))return;g*=3;let b=yn(m),S=Qt(h),T=p.createGain(),R=p.createBiquadFilter(),B=p.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(g,b+.006),T.gain.exponentialRampToValueAtTime(1e-4,b+.19),R.type="lowpass",R.frequency.value=Math.min(3e3,S*9),R.Q.value=.7,B.type="highpass",B.frequency.value=140,R.connect(B),B.connect(T),[[S,.55,-4],[S,.4,5],[S*2,.25,0]].forEach(function(J){let Q=p.createOscillator(),k=p.createGain();Q.type="sawtooth",Q.frequency.value=J[0],Q.detune.value=J[2],k.gain.value=J[1],Q.connect(k),k.connect(R),Q.start(b),Q.stop(b+.22)});let H=p.createGain();H.gain.value=.6,T.connect(H),H.connect(C);let X=p.createGain();X.gain.value=.5,T.connect(X),X.connect(q),qi(T,b,b+.22)}function q0(h,g,m){h.forEach((b,S)=>j(b,g*(1-.08*S),m,U*.9,.02,3.4))}function X0(h,g,m){g>.002&&h.forEach(b=>{Uo(b,g,m),Uo(b,g*.85,m+U/2)})}let _x=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],yx={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function Mx(h,g,m,b){let S=Ft,T=1.25*(1-.7*en),R=1.4*(.4+.6*S)*T*b,B=Xt===1&&mt,H=B?1.2:1;if(R<.02)return;let X=x===4?[2,3,0,1][m]:m,J=kt[X],Q=Fi(J),k=$d(X,J+12,J+26);if(g===0&&X!==ae&&Je(X,h),x===3){let Ae=[J+12,J+12,J+24,J+12,J+19,J+12,J+24,J+19];en<.7&&(Uo(Ae[2*g%8],(.03+.03*S)*T*b*(g%4===0?1.3:1),h),Uo(Ae[(2*g+1)%8],(.022+.024*S)*T*b,h+U/2)),(g===0||g===3||g===6)&&zr(g===0?Q+7:Q+12,(g===0?.2:.13)*R*H,h),g===0?ie(Q,.28*R*H,h):g===4&&ie(Q,.12*R,h),Xt%2===1&&en<.5?g===0&&rs(m,h,U*2,(.05+.045*S)*T*b*H,!0):((g===0||g===3)&&en<.6&&q0(k.slice(0,3),(.04+.03*S)*R,h),g===0&&j(J+24,(.03+.02*S)*T*b,h,U*7.5,.25)),m===3&&g===4&&en<.6&&vs(.012+.02*S,h,0,U*3.9)}else if(x===4){if(en<.7&&(dt(J+12+(g%2?12:0),(.028+.03*S)*T*b,h),Uo(J+24+(g%2?7:0),(.014+.022*S)*T*b,h+U/2)),g===0?ie(Q,.26*R*H,h):g===4?ie(Q,.14*R,h):(g===2||g===6)&&zr(43,.07*R,h),m%2===1&&g>=6&&en<.6&&(zr(g===6?43:47,.12*R,h),zr(g===6?45:50,.14*R,h+U/2)),g===0&&m===0&&vs((B?.035:.02)*R,h,2.4),g===0){let Ae=Xt%2?Br:Do,tt=(.05+.04*S)*T*b*H;Ae[m].forEach(Wt=>{let fn=h+Wt[1]*U*2,Ni=Wt[2]*U*2*.95;j(Wt[0],tt,fn,Ni,.05,3.4),j(Wt[0]+12,tt*.3,fn,Ni,.07,2.6),Xt%2&&Gt(Qt(Wt[0]+12)/Ht,tt*.4,Math.max(0,fn-p.currentTime),2,Xe)}),j(J+19,(.016+.01*S)*T*b,h,U*7.5,.3,3)}}else{let Ae=_x[m];[Ae[2*g],Ae[2*g+1]].forEach((tt,Wt)=>{let fn=yx[tt];fn&&(en<.6||tt==="X")&&zr(fn[0],fn[1]*R*H,h+Wt*U/2)}),g===0&&ie(Q,.2*R*H,h),en<.7&&(dt(J+12+(g%2?7:0),(.03+.03*S)*T*b,h),Uo(J+24,(.014+.02*S)*T*b,h+U/2)),Xt%2===1&&en<.5?g===0&&rs(m,h,U*2,(.05+.04*S)*T*b*H,!0):en<.6&&m%2===0&&g<2&&q0([J+(g?31:24),J+(g?24:19)],(.05+.03*S)*R,h),g===0&&m===0&&Xt%2===1&&vs(.025*R,h,2.4)}}function bx(h,g,m){if(ge){ux(h,g,m);return}if(Et){nx(h,g,m);return}if(Ye){j1(h,g,m);return}if(rt){$1(h,g,m);return}if(l==="t"){q1(h,g,m);return}if(l==="u"){Z1(h,g,m);return}if(!(w&&xx(h,g,m))){if(h==="ring"?(j(45,.05,0,3.2,.3),j(52,.04,0,3.2,.3),ie(45,.22)):h==="muendung"&&(Ve=Math.max(Ve,Math.min(8,g+1))),h==="werk"&&l==="r"&&(ie(38,.45),ie(26,.25),g===0?(Je(3),[48,55,64].forEach(b=>j(b,.06,0,3,.1))):(Je(0),[50,57,62].forEach(b=>j(b,.06,0,3,.1))),jt=ae,ti=1,Wi=m),l==="r"){if(h==="zuenden2")Ve=0,Je(0),ie(38,.45),ie(26,.28),rs(0,m+.06,.3,.085,!0),Wi=m;else if(h==="muendung"){let b=g%4;Je(b),ie(kt[b],g>=4?.3:.16),rs(b,m+.03,.27,g>=4?.08:.06,g>=4),Wi=m,ti=0}else if(h==="bruch"){Me=5,ti=0,jt=0,wn=0;let b=.7,S=4*b,T=m+.3;Gn=T+4*S+2.5;for(let B=0;B<4;B++){let H=T+B*S;Je(B,H),rs(B,H,b,.1,!0),ie(kt[B],.42,H),ie(kt[B],.2,H+2*b),ie(kt[B],.14,H+3.5*b);for(let X=0;X<8;X++)dt(kt[B]+(X%2?12:0),.05,H+X*b/2)}let R=T+4*S;Je(0,R),j(74,.11,R,3.2),j(62,.08,R,3.2),ie(38,.5,R),ie(26,.3,R),Gt(Qt(86),.06,R-p.currentTime,4)}}else if(h==="zuenden2")Xn(m),Ve=0,Me=3,At=0,rn=m+.03,ie(26,.28),rs(0,m+.04,U*2,.08,!0);else if(h==="muendung"){let b=Math.max(m,rn);for(;b-U>m+.01;)b-=U;b-Oe>U*.9&&(Oe=b,ie(kt[ae],.14,b),dt(kt[ae]+12,.07,b))}else if(h==="bruch"){let b=U*2,S=m+2*b;Xn(m),Me=5,At=0,Xt=0,mt=!0,rn=S,Ft=Math.max(Ft,.8),De=S+8*b,Te=-1,vn(m),Un=0,fe||C.gain.setTargetAtTime(Ui(),m,.015),Je(0,m),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>j(T[0],T[1],m+.015,b*2.3,.045,T[2])),ie(38,.3,m+.015),ie(38,.15,m+b),dt(38,.07,m+b),ie(45,.2,m+1.5*b),dt(45,.08,m+1.5*b),ie(45,.25,m+1.75*b),dt(50,.09,m+1.75*b),Us(.035,m+.9*b,1.05*b)}else if(h==="werk"){let b=U*2,S=kt[ae]||38,T=0;for(let R=rn-U;R>m+.012;R-=U)T++;Xn(m),vn(m);for(let R=1;R<=T;R++)(At-R)%32===0&&Xt--;At=Math.max(0,At-T),rn=m+.012,pi=rn,mt=!1,Ft=Math.max(Ft,.6),De=m+4*b,[[S,.05,5.5],[S+12,.06,5],[S+19,.05,5],[S+24,.06,4],[S+31,.045,3.4],[S+36,.05,3.2]].forEach(R=>j(R[0],R[1],m+.012,b*2.1,.04,R[2])),ie(S,.4,m+.012),ie(S-12,.2,m+.012),[[S+36,.085],[S+43,.07],[S+48,.055]].forEach((R,B)=>Gt(Qt(R[0]),R[1],.015+B*.012,4.2));{let R=p.createBufferSource(),B=p.createBiquadFilter(),H=p.createGain();R.buffer=Ai(1.3,1.8),B.type="highpass",B.frequency.value=2600,B.Q.value=.5,H.gain.setValueAtTime(1e-4,m),H.gain.exponentialRampToValueAtTime(.055,m+.03),H.gain.exponentialRampToValueAtTime(1e-4,m+1.2),R.connect(B),B.connect(H),H.connect(C),H.connect(q),R.start(m)}}}}function xs(h){if(!p)return;let g=p.currentTime,m=x>=3?1-.5*y(ot/.5,0,1):1,b=[.17*m,.13*m,.1*ot,.085*ot,.07*ot];re.forEach((S,T)=>{S.g.gain.setTargetAtTime(b[T]*Le,g,h||1.4)}),G.frequency.setTargetAtTime(230+(x>=3?1150:2500)*Math.pow(ot,1.4),g,1)}function Z0(){if(de||!p&&!_r())return!1;if(p.state==="suspended"&&p.resume(),!Be){Be=!0,C.gain.setTargetAtTime(Ui(),p.currentTime,.9),xs();try{sessionStorage.setItem("lw-ton","an")}catch{}}return _i&&!ns&&(ns=setInterval(function(){Be&&!de&&!fe&&!document.hidden&&p.state==="running"&&Ri>=0&&Nr(p.currentTime)},90)),!0}return{start:Z0,laeuft:()=>Be&&!de,aus:()=>de,voraus:()=>p&&_i?+(rn-p.currentTime).toFixed(3):null,schalte(){de=!de;try{sessionStorage.setItem("lw-ton",de?"aus":"an")}catch{}return de?(p&&C.gain.setTargetAtTime(0,p.currentTime,.15),Be=!1):Z0(),!de},takt(h,g,m,b,S){if(!Be||de)return;let T=p.currentTime;Math.abs((S||0)-et)>.02&&(et=S||0,fe||C.gain.setTargetAtTime(Ui(),T,2.2));let R=(Ye?.55:Et||ge?.62:1)*(b?(.35+.65*f(qe+.005,.62,g))*(1-.72*f(.84,.97,g))*((rt||Et||ge)&&Fn?.5:1):rt&&g>=Z.ring[0]?.2+.12*f(Z.linie,qe,g):0);Math.abs(R-ot)>.02&&(ot=R,xs());let B=Math.min(1,Math.abs(m)*9);te.gain.setTargetAtTime(B*.16,T,.12),ce.frequency.setTargetAtTime(350+B*1500,T,.2),di&&z1(h,g,m,b,T,B);{let H=g>=Z.eng[0]&&g<Z.zuend?Math.floor((g-Z.eng[0])/(Z.zuend-Z.eng[0])*6):-1;H>Kn&&H>=0&&m>0&&(Gt(hi[H],.03+.006*H,0,1.3),di&&ie(H%2?ei+7:ei,.1+.035*H)),Kn=H}if(lt+=h,!di&&lt>13&&(lt=0,ae=(ae+1)%_n.length,re.forEach((H,X)=>H.os.forEach(J=>J.frequency.setTargetAtTime(_n[ae][X],T,1.3)))),Vt-=h*(1+B*2)*(w?.35+.65*Es:1),Vt<=0){Vt=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*et);let H=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((rt||Et||ge)&&g>=Z.ring[0])&&!(w&&Fs===2)&&Gt(Tn[H]*(ae===1&&!di?.943874:1),(b?.05:.035)*(1-.5*et)*(w?.6+.4*Es:1),0,3)}},ereignis(h,g){if(!Be||de)return;let m=p.currentTime;if(di&&bx(h,g,m),h==="bruch"){let b=p.createOscillator(),S=p.createGain();b.type="sine",b.frequency.setValueAtTime(96,m),b.frequency.exponentialRampToValueAtTime(30,m+1.5);let T=rt||ge?.36:_i?x>=3?.42:.6:1;S.gain.setValueAtTime(.9*T,m),S.gain.exponentialRampToValueAtTime(1e-4,m+2),b.connect(S),S.connect(C),b.start(m),b.stop(m+2.1);let R=p.createBufferSource(),B=p.createBiquadFilter(),H=p.createGain();R.buffer=Ai(1.6,1.5),B.type="lowpass",B.frequency.setValueAtTime(8e3,m),B.frequency.exponentialRampToValueAtTime(160,m+1.4),H.gain.value=.4*T,R.connect(B),B.connect(H),H.connect(C),H.connect(q),R.start(m),(ft==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:ft==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((X,J)=>Gt(X,(rt?.07:.11)*(T<1?.7:1),.03+J*.07,4.5)),ot=.5,xs()}else if(h==="werk"&&!_i){let b=p.createOscillator(),S=p.createGain();b.type="sine",b.frequency.setValueAtTime(110,m),b.frequency.exponentialRampToValueAtTime(41,m+1.2),S.gain.setValueAtTime(.55,m),S.gain.exponentialRampToValueAtTime(1e-4,m+1.6),b.connect(S),S.connect(C),b.start(m),b.stop(m+1.7);let T=p.createBufferSource(),R=p.createBiquadFilter(),B=p.createGain();T.buffer=Ai(1.3,1.8),R.type="lowpass",R.frequency.setValueAtTime(400,m),R.frequency.exponentialRampToValueAtTime(5200,m+.5),B.gain.value=.16,T.connect(R),R.connect(B),B.connect(C),B.connect(q),T.start(m),(l==="s"?g?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:g?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((H,X)=>Gt(H,.1-X*.012,.04+X*.09,4.2))}else if(h==="ring"){ft==="w"?(Gt(1318.51,.075,0,3.6),Gt(2637.02,.03,.02,3),Gt(1760,.035,.09,3.2)):(Gt(1174.66,.075,0,3.6),Gt(2349.32,.04,.02,3),Gt(1760,.035,.09,3.2));let b=p.createBufferSource(),S=p.createBiquadFilter(),T=p.createGain();b.buffer=Ai(1.1,1.6),S.type="bandpass",S.Q.value=1.1,S.frequency.value=1500,T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.04,m+.12),T.gain.exponentialRampToValueAtTime(1e-4,m+1),b.connect(S),S.connect(T),T.connect(C),T.connect(q),b.start(m)}else if(h==="enger")Gt(ft==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let b=p.createOscillator(),S=p.createOscillator(),T=p.createGain();b.type="sine",S.type="sine",b.frequency.value=ft==="v"?98:ft==="w"?110:l==="z2"?73.42:65.41,S.frequency.value=b.frequency.value*2;let R=p.createGain();R.gain.value=.3,S.connect(R),R.connect(T),T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.4,m+.02),T.gain.exponentialRampToValueAtTime(1e-4,m+1.4),b.connect(T),T.connect(C),T.connect(q),b.start(m),S.start(m),b.stop(m+1.5),S.stop(m+1.5);let B=p.createBufferSource(),H=p.createBiquadFilter(),X=p.createGain();B.buffer=Ai(.7,3),H.type="lowpass",H.frequency.value=1500,H.Q.value=.5,X.gain.value=.13,B.connect(H),H.connect(X),X.connect(C),X.connect(q),B.start(m),(ft==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((J,Q)=>Gt(J[0],J[1],.02+Q*.045,4.2))}else if(h==="muendung"&&!Ye&&!Et&&!ge&&!w){let b=Tn[2+g%8];Gt(b,.05,0,3.4),Gt(b*1.5,.018,.06,2.6);let S=p.createOscillator(),T=p.createGain();S.type="sine",S.frequency.value=b/4,T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.07,m+.12),T.gain.exponentialRampToValueAtTime(1e-4,m+1.6),S.connect(T),T.connect(C),S.start(m),S.stop(m+1.7)}else if(h==="zuenden")Gt(1174.66,.11,0,3.6),Gt(2349.32,.035,.015,2.2),Gt(1760,.045,.11,3.2);else if(h==="welle")Gt(Tn[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")Gt(Tn[4+g%9],.016,0,.8);else if(h==="funke")Gt(1174.66,.09,0,3),Gt(1760,.06,.12,3.4);else if(h==="feld")Gt(1174.66,.045,0,2.6),Gt(1760,.03,.12,2.8);else if(h==="bahn")Gt(Tn[2+g%7],.04,0,2.2);else if(h==="idee")Ot=y(g,0,1);else if(h==="wunsch"){let b=yi[Math.min(yi.length-1,Math.floor(Ot*yi.length))];Jt(b,.13),Gt(b*1.5,.04,.07,2.2)}},ducke(h){fe=h,p&&Be&&C.gain.setTargetAtTime(Ui(),p.currentTime,h?_i?.7:.25:.8)},pegel(){if(!W)return 0;let h=new Float32Array(W.fftSize);W.getFloatTimeDomainData(h);let g=0;for(let m=0;m<h.length;m++)g+=h[m]*h[m];return Math.sqrt(g/h.length)},muendung(h,g){return w&&Be&&!de&&p?mx(h,g,p.currentTime):null},s2(){return w?{wach:+Es.toFixed(2),mod:Fs,bau:+pa.toFixed(2),spann:+V0.toFixed(2),zu:Ve,teil:Me,nachWerk:Fn,steh:+Kl.toFixed(1),ruhTakte:Va}:null},zustand(){return p?p.state:"keiner"},rate(){return p?Math.round(p.sampleRate/1e3)+" kHz":"aus"},messer(){return W},leiser(){return et},stille(h){Math.abs(h-Ds)<.01||(Ds=h,p&&Be&&!fe&&C.gain.setTargetAtTime(Ui(),p.currentTime,.6))},stilleWert(){return Ds}}})(r);function Pr(l){let x=l.length,w=[];for(let p=0;p<x;p++){let C=l[Math.max(0,p-1)],G=l[Math.min(x-1,p+1)],q=(G[1]-C[1])/(G[0]-C[0]);if(p>0&&p<x-1){let W=(l[p][1]-C[1])/(l[p][0]-C[0]),re=(G[1]-l[p][1])/(G[0]-l[p][0]);q=W*re<=0?0:Math.sign(W)*Math.min(Math.abs(q),3*Math.abs(W),3*Math.abs(re))}w.push(q)}return function(p){let C=0;for(;C<x-2&&p>l[C+1][0];)C++;let G=l[C],q=l[C+1],W=q[0]-G[0],re=y((p-G[0])/W,0,1),te=re*re,ce=te*re;return(2*ce-3*te+1)*G[1]+(ce-2*te+re)*W*w[C]+(-2*ce+3*te)*q[1]+(ce-te)*W*w[C+1]}}let jv=1.35,Im=.25,$f=[5,5],Jf=null,Pl=null,Lm=null,Dm=null,Um=null,Fm=null,Nm=null,Bm=null,Om=null,So=45,e1=112;function t1(){let l=$e.aspect,x=Math.tan(So*Math.PI/360),w=l<.8;$f=It.map(ae=>Math.max(ae.b/((w?.94:.7)*2*x*l),ae.h/(.62*2*x)));let[p,C,G]=It,q=$f,W=Yt,re=Ue,te=Z,ce=w?1.25:1;Pl=Pr([[0,zt],[te.auftakt,zt+.1],[te.ideen[0],A],[.106,A+(ue-A)*.205],[.13,A+(ue-A)*.494],[.152,A+(ue-A)*.759],[te.ideen[1],ue],[te.zuend,ye],[te.schuss,ye+Ge],[te.loesungen,ye+Ge+.55],[te.linie,Ze(be-1)+.35],[.32,-2.3],[.347,-1.15],[te.eintritt,Qn-.05],[te.bruch,0],[.378,3.4],[.392,5.2],[te.faecher,7.6],[te.lenken[0],cn],[te.lenken[1],Cn],[te.bahnen,Cn+2.2],[.62,p.oben_s-2.8],[te.werk1[0],p.oben_s],[te.werk1[1],p.unten_s+.4],[te.werk1[2],p.unten_s+1.3],[te.andere,p.unten_s+4.8],[.762,C.oben_s-3.85],[te.werk2[0],C.oben_s],[te.werk2[1],C.unten_s+.4],[te.werk2[2],C.unten_s+1.3],[We,C.unten_s+5],[.915,re-2.5],[te.schluss,re],[.945,re+1.5],[1,re+3]]);let de=w?.74:1,Be=[[0,.05,4.4],[te.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[te.ideen[1],.03,6.4],[.1815,-.02,5.95],[te.zuend,-.06,5],[te.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(ae=>[ae[0],Pl(ae[0])-ae[1]*2*ae[2]*de*x,ae[2]*de]),fe=ae=>[ae,Pl(ae)-jv];Jf=Pr(Be.map(ae=>[ae[0],ae[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],fe(.408),fe(te.faecher),fe(te.lenken[0]),fe(te.lenken[1]),fe(te.bahnen),fe(.62),[.638,p.s-2.9],[te.werk1[1],p.s-.12],[te.werk1[2],p.s+.45],fe(te.andere),fe(.762),[.779,C.s-3],[te.werk2[1],C.s-.12],[te.werk2[2],C.s+.45],fe(We),[.915,re-3.2],[.935,re-.1],[1,re]]));let et=w?(6*nn+1.6)/(2*x*l):Math.max(y(innerHeight/(224*x)*.93,6.4,9.2),4.9/(x*l)),ot=6.2;e1=w?0:112,Lm=Pr(Be.map(ae=>[ae[1],ae[2]]).concat([[-3.3,6.3*de],[-1.6,(w?5.3:6)*ce],[-.4,(w?5.35:5.45)*ce],[1.5,5.6*ce],[4.2,et*.94],[6.5,et],[p.s-6.2,et],[p.s-1.6,q[0]],[p.s+.8,q[0]],[p.s+5.5,et],[C.s-6.5,et],[C.s-1.6,q[1]],[C.s+.8,q[1]],[C.s+5.5,et],[G.s-6.5,et],[G.s-1.6,q[2]],[G.s+.8,q[2]],[W-2,ot],[W,ot]])),Dm=Pr([[zt-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[W,0]]),Um=Pr([[zt-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[p.s-5.5,.5],[p.s-1.2,0],[p.s+.8,0],[p.s+4.5,.5],[C.s-5.5,.5],[C.s-1.2,0],[C.s+.8,0],[C.s+4.5,.5],[G.s-5.5,.5],[G.s-1.2,0],[G.s+.8,0],[G.s+4.5,.5],[W-6,.5],[W-1,0],[W,0]]),Fm=Pr([[zt-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[p.s-5.5,1.5],[p.s-1.2,0],[p.s+.8,0],[p.s+4.5,1.5],[C.s-5.5,1.5],[C.s-1.2,0],[C.s+.8,0],[C.s+4.5,1.5],[G.s-5.5,1.5],[G.s-1.2,0],[G.s+.8,0],[G.s+4.5,1.5],[W-6,1.5],[W-1,0],[W,0]]),vu=U0(),Nm=Pr([[zt-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,gt],[W,gt]]),Bm=Pr([[zt-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,gt],[W,gt]]),Om=Pr([[zt-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[p.s-4,.42],[p.s-1.2,.24],[p.s+.8,.24],[p.s+5,.42],[C.s-4,.42],[C.s-1.2,.24],[C.s+.8,.24],[C.s+5,.42],[G.s-4,.42],[G.s-1.2,.24],[G.s+.8,.24],[G.s+5,.42],[W-3,.4],[W-.5,.17],[W,.17]]),Im=.04*2*4.5*de*x*l,Pe.uRadK.value=w?.85:1,Gv(w),g1()}let ji=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(l=>{let x=l.hasAttribute("data-lw-st3"),w=l.getAttribute(x?"data-lw-st3":"data-lw-st").split(",");return{el:l,k3:x,von:+w[0],bis:+w[1],vonP:+w[0],bisP:+w[1],ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(p=>({el:p,ab:+p.getAttribute("data-lw-ab"),abP:+p.getAttribute("data-lw-ab")})),bleibt:l.querySelector(".lw-bleibt")}}),zm=ji.find(l=>l.ort==="anfrage"),$c=zm?zm.vonP:.935;function km(l){let x=ji.length?ji[0].ort:"";return ji.forEach(w=>{w.ort&&l>=w.von-.004&&(x=w.ort)}),x}u&&ji.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let Hm=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Jc=e.querySelector(".lw-weg"),wo=0;function Vm(){return wo||(wo=Math.max(1,(Jc?Jc.offsetHeight:i.scrollHeight)-innerHeight)),wo}window.addEventListener("resize",function(){wo=0}),window.addEventListener("load",function(){wo=0});let Il=1,n1=0;function i1(){if(Il>ji.length||n1++%3)return;let l=Il>1?ji[Il-1]:null,x=ji[Il]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",u&&(l.el.style.visibility="hidden")),x&&!(x.sicht>0)&&(x.el.style.visibility="visible",x.el.style.opacity=".012"),Il++}let Gm=-9,Wm=-9,qm=0;function s1(l,x){let w=innerHeight;Math.abs(l-Gm)<1e-6&&Math.abs(x-Wm)<.004&&w===qm||(Gm=l,Wm=x,qm=w,ji.forEach((p,C)=>{let G=p.dv||(p.dv=1/Ul(p.von)),q=p.db||(p.db=1/Ul(p.bis)),W=p.von<=0?1:f(p.von-.004*G,p.von+.012*G,l),re=p.bis>=Sn-1e-6?1:1-f(p.bis-.012*q,p.bis+.004*q,l),te=Math.min(W,re);if(te<=0&&p.sicht===0&&!(p.bleibt&&l>p.bis&&l<p.bis+.06))return;let ce=te;if(p.bleibt){let Be=1-f(p.bis+.03*q,p.bis+.044*q,l),fe=Math.min(W,Be);ce=Math.max(te,fe);let et=ce>.001?te/ce:0;p.el.style.setProperty("--lw-rest",et.toFixed(3)),p.el.style.setProperty("--lw-glanz",y((fe-te)*1.4,0,1).toFixed(3))}if(p.sicht=ce,p.el.style.opacity=ce.toFixed(3),u){let Be=ce>.001;Be!==p.daV&&(p.daV=Be,p.el.style.visibility=Be?"":"hidden")}let de=C===0?-f(0,Z.auftakt*1.12,l)*.12*w:(re-W)*.07*w+((p.von+p.bis)/2-l)*60;p.el.style.transform="translate3d("+(p.ort==="anfrage"?0:-x*9).toFixed(1)+"px,"+de.toFixed(1)+"px,0)",p.el.classList.toggle("lw-da",te>.6),p.spaet.forEach(Be=>{Be.el.style.opacity=(f(Be.ab,Be.ab+.014/(p.k3?1:Ul(Be.abP)),l)*(p.bleibt&&ce>.001?te/ce:1)).toFixed(3)})}),Hm.forEach(p=>{let C=+p.getAttribute("data-lw-sprung");p.setAttribute("aria-current",Math.abs(l-C)<.06?"true":"false")}))}function Qc(l,x){window.scrollTo({top:od(l)*Vm(),behavior:x?"auto":"smooth"})}ji.forEach((l,x)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||Qc(x===0?0:(l.von+l.bis)/2,!0)})}),Hm.forEach(l=>{l.addEventListener("click",function(){Qc(+l.getAttribute("data-lw-sprung"))})});let Xm=document.querySelector("#menue [data-kontakt]");Xm&&Xm.addEventListener("click",function(l){l.preventDefault(),Qc(Sn)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let x=km(Math.max(0,Pn));x==="loesungen"&&!/\/lichtwerk\/([o-z]{1,2}\d?\/)?$/.test(l.getAttribute("href").split("#")[0])&&(x="linie"),l.href=l.getAttribute("href").split("#")[0]+(x&&x!=="anfang"?"#zu="+x:"")})});let Ll=e.querySelector(".lw-weiter"),Qf=Ll?Ll.querySelector("span"):null,Zm=performance.now(),jf=!1,ed=0,iS=e.querySelector(".lw-start"),mr=null;function Ir(){let l=tn.laeuft();i.classList.toggle("lw-ton-an",l),mr&&(mr.setAttribute("aria-pressed",l?"true":"false"),mr.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),mr.title=l?"Musik aus":"Musik an")}function jc(){i.classList.add("lw-gewaehlt"),ed=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(mr=document.createElement("button"),mr.type="button",mr.className="rund lw-ton",mr.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(mr,l.firstChild),mr.addEventListener("click",function(){tn.laeuft()||tn.aus()?tn.schalte():tn.start(),Ir(),jc()}));let x=e.querySelector("[data-lw-los]"),w=e.querySelector("[data-lw-leise]");x&&x.addEventListener("click",function(){tn.aus()?tn.schalte():tn.start(),Ir(),jc(),tn.ereignis("funke"),Pe.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),w&&w.addEventListener("click",function(){tn.aus()||tn.schalte(),Ir(),jc()});let p="";try{p=sessionStorage.getItem("lw-ton")||""}catch{}if(p&&i.classList.add("lw-gewaehlt"),p==="an"){tn.start();let q=function(){tn.start(),Ir(),window.removeEventListener("pointerdown",q,!0),window.removeEventListener("keydown",q,!0)};window.addEventListener("pointerdown",q,!0),window.addEventListener("keydown",q,!0)}let C=["pointerdown","pointerup","touchend","keydown","click"],G=function(){if(tn.aus())return;let q=tn.laeuft();tn.start(),Ir(),!q&&tn.laeuft()&&jc(),tn.zustand()==="running"&&C.forEach(W=>window.removeEventListener(W,G,!0))};C.forEach(q=>window.addEventListener(q,G,!0)),Ir()})();let td=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Li=e.querySelector(".lw-live"),nd=Li?Li.querySelector("iframe"):null,r1=Li?Li.querySelector("[data-lw-live-name]"):null,a1=Li?Li.querySelector("[data-lw-live-neu]"):null,Is=!1;function Ym(l){let x=It[l],w=td[l];if(!Li||Is)return;let p=w.getBoundingClientRect();Li.style.setProperty("--x",p.left+"px"),Li.style.setProperty("--y",p.top+"px"),Li.style.setProperty("--w",p.width+"px"),Li.style.setProperty("--h",p.height+"px"),r1.textContent=x.name,a1.href=x.url.split("?")[0],nd.title="Website "+x.name,nd.src=x.url,Li.hidden=!1,Li.offsetWidth,Li.classList.add("lw-auf"),i.classList.add("lw-fest"),Is=!0,tn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+x.name);let C=Li.querySelector("[data-lw-live-zu]");C&&C.focus()}function eu(l){if(Is){if(Is=!1,Li.classList.remove("lw-auf"),i.classList.remove("lw-fest"),tn.ducke(!1),setTimeout(function(){Is||(Li.hidden=!0,nd.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}Cd.getDelta(),ed=performance.now()+7e3}}if(td.forEach((l,x)=>{l.addEventListener("click",function(){tn.start(),Ir(),Ym(x)})}),Li){let l=Li.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){eu(!1)})}window.addEventListener("popstate",function(){eu(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&Is&&eu(!1)});let na=e.querySelector("form"),Eo=0,o1=0;function l1(){if(!na)return;let l=w=>{let p=na.querySelector('[name="'+w+'"]');return p&&p.value.trim()?1:0},x=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");x>Eo&&tn.ereignis("feld"),Eo=x,na.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}na&&(na.addEventListener("input",function(){Pe.uPuls.value=Math.min(1,Pe.uPuls.value+.5),tn.ereignis("tipp",o1++),l1()}),na.addEventListener("focusin",function(){Pe.uPuls.value=Math.max(Pe.uPuls.value,.6),tn.start(),Ir()}));let id=!1,ia=0,Ws=0,tu=0,sd=0,nu=0,Pn=-1,Km=0,Ti=0,sa=0,ra=0,Lr=0,aa=0,oa=!1,js=null,$m=0,Na=0,la=0,Dl=0;window.addEventListener("wheel",function(l){!Is&&l.deltaX&&(la=y(la+l.deltaX*.0018,-1,1)),!Is&&Pn>.985&&l.deltaY&&(gr=y(gr+l.deltaY*.0011,0,1))},{passive:!0});let gr=0,iu=null;window.addEventListener("touchstart",function(l){iu=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(iu===null||!l.touches[0]||Pn<.985)return;let x=l.touches[0].clientY;gr=y(gr+(iu-x)*.0025,0,1),iu=x},{passive:!0}),document.addEventListener("keydown",function(l){Pn<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?gr=y(gr+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(gr=y(gr-.15,0,1)))}),document.addEventListener("keydown",function(l){Is||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?la=y(la-.55,-1,1):l.key==="ArrowRight"&&(la=y(la+.55,-1,1)))});let Jm=1960,Qm=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],c1=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],jm=l=>x=>{let w=0;for(;w<l.length-2&&x>l[w+1][0];)w++;let p=l[w],C=l[w+1];return p[1]+(C[1]-p[1])*f(p[0],C[0],x)},e0=[[.546,0],[.556,.75],[.616,.75],[.626,0]],rd=jm((l=>{let x=l.findIndex(w=>w[0]>=e0[0][0]);return l.slice(0,x).concat(e0,l.slice(x)).map(w=>a&&(w[0]===.736||w[0]===.766)?[w[0],.9]:w)})(u?c1:Qm)),qs={r:Jm/1400},er=4e3,Xs=new Float64Array(er+1);{let l=1/er,x=C=>{let G=0,q=C(0);for(let W=1;W<=er;W++){let re=C(W*l);G+=(q+re)*l/2,q=re}return G};qs.f=1+(qs.r-1)/x(jm(Qm));let w=0,p=rd(0);for(let C=1;C<=er;C++){let G=rd(C*l);w+=(p+G)*l/2,p=G,Xs[C]=w}Nt=We-Dt+(qs.f-1)*(Xs[Math.round(We*er)]-Xs[Math.round(Dt*er)]),Sn=1+Nt;{qs.r=1+(qs.f-1)*w;let C=(qs.r+Nt)*1400-Jm;if(Jc&&C>.5){let G=document.createElement("div");G.style.height=C.toFixed(1)+"vh",Jc.appendChild(G),wo=0}}for(let C=0;C<=er;C++)Xs[C]=C*l+(qs.f-1)*Xs[C]}function Ul(l){return 1+(qs.f-1)*rd(l)}function su(l){let x=y(l,0,1)*er,w=Math.min(er-1,Math.floor(x));return Xs[w]+(Xs[w+1]-Xs[w])*(x-w)}function ad(l){l=y(l,0,qs.r);let x=0,w=er;for(;w-x>1;){let p=x+w>>1;Xs[p]<=l?x=p:w=p}return y((x+(l-Xs[x])/Math.max(1e-12,Xs[w]-Xs[x]))/er,0,1)}He=su(Dt);function od(l){return l=y(l,0,Sn),y((su(z(l))+(l>We?Math.min(l-We,Nt):0))/(qs.r+Nt),0,1)}function u1(l){let x=y(l,0,1)*(qs.r+Nt),w=su(We);return x<=w?ad(x):x<=w+Nt?We+(x-w):ad(x-Nt)+Nt}function t0(l){return od(je(l))}let h1=l=>ad(He+y(l,0,1)*Nt);ji.forEach(l=>{let x=l.k3?(w=>We+su(w)-He):je;l.von=x(l.vonP),l.bis=x(l.bisP),l.dv=l.k3?1:1/Ul(l.vonP),l.db=l.k3?1:1/Ul(l.bisP),l.spaet.forEach(w=>{w.ab=x(w.abP)})});function ru(){ia=js!==null?js:u1(y((window.scrollY||i.scrollTop)/Vm(),0,1)),nu=z(ia)}window.addEventListener("scroll",function(){ru(),Zm=performance.now(),(window.scrollY||0)>30&&(jf=!0,nu>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Dr=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let x=l.clientX/innerWidth*2-1,w=l.clientY/innerHeight*2-1;if($m+=Math.hypot(x-sa,w-ra),sa=x,ra=w,oa=!0,id=l.pointerType==="mouse",Dr&&l.pointerType==="mouse"){Dr.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",Dr.classList.add("lw-an");let p=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Dr.classList.toggle("lw-tauchen",!!(p&&p.hasAttribute("data-lw-tauch"))),Dr.classList.toggle("lw-klick",!!(p&&!p.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){oa=!1,Dr&&Dr.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(oa=!1)});let au=new Rc,rS=E(),tr=E(),n0=new Ys,To=E();function f1(l,x,w){return au.setFromCamera({x:l,y:-x},$e),$e.getWorldDirection(tr),n0.setFromNormalAndCoplanarPoint(tr,To),au.ray.intersectPlane(n0,w)}window.addEventListener("pointerdown",function(l){if(Is)return;let x=l.target;if(x&&x.closest&&x.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let w=f1(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,E());w&&(Pe.uWelle1.value.set(w.x,w.y,w.z,Pe.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!tn.aus()&&(tn.start(),Ir()),tn.ereignis("welle"))});let i0=e.querySelector(".lw-buehne"),ys={w:0,h:0,pr:0,sch:0};function ld(){let l=i0.clientWidth||innerWidth,x=i0.clientHeight||innerHeight,w=l/x,p=Y.getPixelRatio(),C=x;u&&ys.w===l&&ys.pr===p&&ys.sch===ut&&Math.abs(x-ys.h)<ys.h*.22&&(C=ys.h),(ys.w!==l||ys.h!==C||ys.pr!==p||ys.sch!==ut)&&(ys.w=l,ys.h=C,ys.pr=p,ys.sch=ut,Y.setSize(l,C,!1),ds.setPixelRatio(p),ds.setSize(l,C),Wf.setSize(Math.max(2,Math.round(l*p*Ut)),Math.max(2,Math.round(C*p*Ut)))),Fa.uniforms.uAufl.value.set(l*p,C*p),$e.aspect=w,So=w>=1.25?45:y(2*Math.atan(Math.tan(27*Math.PI/180)/w)*180/Math.PI,45,92),$e.fov=So,$e.updateProjectionMatrix();let G=C*p;Pe.uSeit.value=w,Pe.uTanH.value=Math.tan(So*Math.PI/360),Pe.uBildPx.value=G,Pe.leereGroesse.value=G*.012,Pe.staubGroesse.value=G*.014,Pe.ideenGroesse.value=G*.028,Pe.flussGroesse.value=G*.01,t1(),Pn=-1,Ao.forEach(q=>{q.breit=0})}let s0=e.querySelector(".lw-schilder"),Ao=[],Fl=E();function ou(l,x){let w=document.createElement("span");w.className="lw-schild"+(x?" "+x:""),w.innerHTML=l,s0&&s0.appendChild(w);let p={el:w,ort:E(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(C,G,q){let W=y(C||0,0,1),re=1;if(p.k=1,W>.004){Fl.copy(p.ort).applyMatrix4($e.matrixWorldInverse);let te=-Fl.z;if(te<.3)W=0;else{W*=f(p.nah*.5,p.nah,te)*(1-f(p.fern*.7,p.fern,te)),re=p.fest?1:y(5.5/te,p.kMin||.55,p.kMax||1.3),p.zug&&(re*=1-.3*p.zug),p.k=re,Fl.applyMatrix4($e.projectionMatrix),p.breit||(p.breit=Math.max(w.offsetWidth,p.platz?p.platz.offsetWidth:0)||1);let ce=p.breit*re/2;p.x=p.randX?p.randX>0?innerWidth-16-ce:16+ce:y((Fl.x*.5+.5)*innerWidth+(G||0)+p.seite*(ce+p.luft),ce+10,innerWidth-ce-10),p.y=(-Fl.y*.5+.5)*innerHeight+(q||0)+p.hoch,W*=f(u?112:64,u?150:104,p.y)}}if(W<=.004){p.da&&(p.da=!1,w.style.opacity="0",w.style.visibility="hidden");return}p.da||(p.da=!0,w.style.visibility="visible"),w.style.opacity=W.toFixed(3),w.style.transform="translate3d("+p.x.toFixed(1)+"px,"+p.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+re.toFixed(3)+")"}};return Ao.push(p),p}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Ao.forEach(l=>{l.breit=0})});let lu=e.querySelector(".lw-satzpunkt"),Ro=ji.length?ji[0].el:null,gi=E(),Nl=E(),aS=E(),Vi=E(),Ba=0,oS=0,lS=0,cS=0,d1=-1,Oa=0,uS=0,r0=0,a0=0,o0=0,ca=E(),l0=E(),hS=E(),Ms=E(),c0=E(),Co=new Ii,u0=new Ii;function fS(l,x){if(Ba<.3)return-1;let w=-1,p=u?38:26;for(let C=0;C<Hi;C++){let G=yt[C];if(G.sx<-900)continue;let q=Math.hypot(G.sx-l,G.sy-x);q<p&&(p=q,w=C)}return w}let p1=null,dS=6,cu=-9,cd=.5,ud=2.2,uu=-1,h0=0,hd=!1,f0=0,d0=0,pS=null,Po=-9,fd=-99,dd=0,p0=.8,m1=.02,m0=.095,Gi=0,nr=0,za=0,hu=qn,ka=null,vr=-99,pd=-99,ua=null,md=0,g0=new Ii,v0=new Ii,gd=E(),x0=new Ii,Bl=0,Io=0,vd=-9,_0=!1,Ol=E(0,-ye,0),zl=0,kl=0;function y0(l,x){let w=f(zt+.05,zt+.7,l)*(1-f(A+.9,ue-.45,l));return x.set(Math.sin((l-zt)*1.9)*Im*w,-l,0)}function mS(l,x,w){au.setFromCamera({x:l/innerWidth*2-1,y:-(x/innerHeight*2-1)},$e);let p=au.ray;return Math.abs(p.direction.z)<1e-5?null:w.copy(p.direction).multiplyScalar(-p.origin.z/p.direction.z).add(p.origin)}function g1(){yt.forEach(function(l){y0(A+(ue-A)*l.g,l.heim).add(l.ab)})}let Hl=ou(nt.funke,u?"lw-marke lw-mittig":"lw-marke");u?Hl.hoch=30:(Hl.seite=1,Hl.luft=20),Hl.wo=function(){return Hl.ort.copy(gi),f(Z.funke[0]+.001,Z.funke[0]+.012,Pn)*(1-f(Z.funke[1]-.01,Z.funke[1]+.001,Pn))};function fu(l,x){let w=ou(l,"lw-wunsch");return w.kMin=.98,u?(w.seite=x?1:-1,w.luft=-22,w.hoch=-19,w.kMax=1):(w.seite=x?1:-1,w.luft=13,w.el.classList.add(x?"lw-nach-rechts":"lw-nach-links")),w}let M0=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',v1=nt.fest.slice(),du=[];function x1(){let l=v1.shift();if(!l){let x=nt.versteckt.filter(w=>du.indexOf(w)<0);l=x[Math.floor(Math.random()*x.length)]||nt.versteckt[0]}return du.push(l),du.length>10&&du.shift(),l}let _1=[];for(let l=0;l<6;l++){let x=fu("",!0);x.el.classList.add("lw-versteckt"),x.pt=-1,x.a=0,x.ziel=0,x.rechts=null,x.wo=function(){if(x.pt<0||x.a<.004)return 0;let w=yt[x.pt];x.ort.copy(w.ort);let p=w.sx>=innerWidth/2;return p!==x.rechts&&(x.rechts=p,x.seite=p?1:-1,x.breit=0,u||(x.el.classList.toggle("lw-nach-rechts",p),x.el.classList.toggle("lw-nach-links",!p))),x.a},_1.push(x)}let Di=yt.map((l,x)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,x)),xd=(function(){let l=nt.versteckt.slice();for(let x=l.length-1;x>0;x--){let w=Math.floor(V()*(x+1)),p=l[x];l[x]=l[w],l[w]=p}return nt.fest.concat(l).map(function(x){let w=fu(M0(x),!0);w.el.classList.add("lw-versteckt"),w.text=x,w.id=null,w.hoch0=w.hoch;let p=null;return w.wo=function(){let C=w.id;return!C||C.lbl<.004?(p=null,w.zug=0,0):(w.ort.copy(C.ort),p===null&&(p=C.sx>=ps||C.sx<-900,w.seite=u?0:p?1:-1,w.breit=0,u||(w.el.classList.toggle("lw-nach-rechts",p),w.el.classList.toggle("lw-nach-links",!p)),w.el.classList.remove("lw-plopp"),w.el.offsetWidth,w.el.classList.add("lw-plopp")),w.hoch=w.hoch0+(C.schieb||0),w.zug=C.zug||0,C.lbl*(C.dimm===void 0?1:C.dimm)*f(Ls-8,Ls-34,C.sy+w.hoch+12))},w})})(),pu=()=>xd.find(l=>!l.id)||xd.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||xd.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,x)=>(l.id.seit||0)-(x.id.seit||0))[0];function y1(l){if(l.schild)return!0;let x=pu();return x?(x.id&&(x.id.schild=null,x.id.spruch=null),x.id=l,l.schild=x,l.spruch=x.text,!0):!1}yt.forEach(function(l){if(!l.text)return;let x=fu(l.text,l.ab.x>0);if(!l.versteckt){x.wo=function(){return x.ort.copy(l.ort),l.sicht};return}x.el.classList.add("lw-versteckt");let w=null,p=!1;x.wo=function(){if(l.sicht<.004)return p=!1,0;p||(p=!0,x.el.innerHTML=M0(x1()),x.breit=0),x.ort.copy(l.ort);let C=l.sx>=innerWidth/2;return C!==w&&(w=C,x.seite=C?1:-1,x.breit=0,u||(x.el.classList.toggle("lw-nach-rechts",C),x.el.classList.toggle("lw-nach-links",!C))),l.sicht}});let ps=0,Ur=0,_d=ji.find(l=>l.ort==="ideen")||null,b0=_d?_d.el.querySelector("h2"):null,Ls=600,M1=["funke","linie","loesungen"].map(l=>ji.find(x=>x.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function b1(){let l=b0?b0.getBoundingClientRect().top-(_d.sicht<.5?innerHeight*.075:0):innerHeight*.74;M1.forEach(x=>{x.s.sicht>.03&&(l=Math.min(l,x.h2.getBoundingClientRect().top))}),Ls=l}function yd(l,x){let w=innerWidth,p=innerHeight;if(l.sx<-900)return!1;let C=l.schild||pu(),G=(C&&(C.breit||C.el.offsetWidth)||230)*y(5.5/Math.max(.5,Pe.uFokus.value-l.nah),.98,1.3);if(u)return(x?l.vz<.3||l.nah<.35||l.sy<172||l.sy>Ls-60:l.vz<.1||l.sy<120||l.sy>Ls-26)?!1:!(Math.abs(l.sy-19-Ur)<32&&Math.abs(y(l.sx,G/2+10,w-G/2-10)-ps)<G/2+22);if(x){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(p*.69,Ls-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>Ls-30||l.sx<8||l.sx>w-8)return!1;let q=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=ps;if((q?w-l.sx:l.sx)<13+G+(x?18:0))return!1;let W=q?l.sx:l.sx-13-G,re=q?l.sx+13+G:l.sx;return!(Math.abs(l.sy-Ur)<34&&ps>W-26&&ps<re+26)}function S1(l){let x=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(u)return l.sy>=110&&l.sy<=Ls-26&&l.sx>20&&l.sx<x-20;if(l.sy<80||l.sy>Ls-30||l.sx<8||l.sx>x-8)return!1;let w=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?x-l.sx:l.sx)>=13+w*.9}let S0=new Ii,Md=E(),w0=E(),Vl=E();function w1(l){let x=Oa;if(x<.05)return 1.5;w0.set(Ms.x/x,Ms.y/x,0),Md.copy(l.weit).applyQuaternion(Co);let w=innerHeight/(2*Math.tan($e.fov*Math.PI/360)),p=Pe.uFokus.value,C=Math.max(.01,Md.length()),G=0;for(let q=1;q<=6;q++){let W=q*.25;S0.setFromAxisAngle(w0,x*W),Vl.copy(Md).applyQuaternion(S0);let re=w/Math.max(1,p-Vl.z),te=ps+Vl.x*re,ce=Ur-Vl.y*re;if(Vl.z/C<.06||ce<96||ce>Ls-36||te<40||te>innerWidth-40)break;G=W}return G}function E1(l){let x=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>Ls-56)return!1;if(u)return!0;let w=l.schild||pu(),p=(w&&(w.breit||w.el.offsetWidth)||230)*1.06,C=l.sx>=ps;if((C?x-l.sx:l.sx)<13+p+10)return!1;let G=C?l.sx:l.sx-13-p,q=C?l.sx+13+p:l.sx;return!(Math.abs(l.sy-Ur)<34&&ps>G-26&&ps<q+26)}function T1(l){let x=l.schild||pu(),w=(x&&x.breit||230)*1.1,p=l.sx>=ps,C=u?y(l.sx,w/2+10,innerWidth-w/2-10)-w/2:p?l.sx:l.sx-15-w,G=C+w+(u?0:15),q=l.sy+(u?-19:0);for(let W=0;W<Di.length;W++){let re=yt[Di[W]];if(re===l||!(re.zeigen&&re.t===0||re.lbl>.02)||re.sx<-900)continue;if(Math.abs(re.sy-l.sy)<26&&Math.abs(re.sx-l.sx)<70)return!1;let te=re.schild;if(!te)continue;let ce=(te.breit||230)*(te.k||1)/2,de=te.da?te.x:re.sx+(te.seite||0)*(ce+13),Be=te.da?te.y:re.sy;if(Math.abs(Be-q)<42&&C<de+ce+16&&G>de-ce-16)return!1}return!0}function E0(l){let x=l.schild;if(!x||l.sx<-900)return 0;let w=(x.breit||230)*(x.k||1)/2,p=(x.seite||0)*(w+(x.luft||13));for(let C=0;C<Di.length;C++){let G=yt[Di[C]];if(G===l||!(G.lbl>.03)||!G.schild||!G.schild.da)continue;let q=G.schild,W=q.breit*(q.k||1)/2;for(let re=1;re<=5;re++){let te=re/6,ce=l.sx+(ps-l.sx)*te+p,de=l.sy+(Ur-l.sy)*te+(x.hoch||0);if(Math.abs(ce-q.x)<w+W+10&&Math.abs(de-q.y)<30)return 0}}return 1}ks.forEach(function(l,x){let w=fu(l.text,l.seite>0),p=Ze(x),C=x===0,G=x===be-1;w.el.classList.add("lw-antwort","lw-zufluss"),l.schild=w,u?(w.randX=l.seite,w.hoch=-34,w.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(w.luft=6,w.hoch=2),w.wo=function(){let q=Pe.uFront.value,W=q-p;return!(Pn>Z.zuend)||W<-st-Bt||W>1.6?0:(w.ort.copy(l.p[0]),u?(C?f(-st+.05,-st+.3,W):f(-Bt-.02,-Bt+.08,W))*(1-(G?f(.25,.5,W):f(-.08,.02,W))):f(-st,-st+.28,W)*(1-f(.9,1.3,W)))}});let A1=1.9,T0=.14,R1=.96,C1=2.2,A0=.995,bd=l=>A0-m0-l*m1,R0=-9,C0=0;function P1(l,x,w){let p=Math.tan($e.fov*Math.PI/360),C=y(w,zt,Qn);y0(C,Nl),$e.getWorldDirection(tr);let G=2*Math.max(.5,Vi.copy(Nl).sub($e.position).dot(tr))*p/innerHeight,q=1-f(A+.9,ue-.45,C);Nl.x+=Lr*20*G*q*Na,Nl.y-=aa*12*G*q*Na,gi.copy(Nl),vi.copy(gi).project($e),ps=(vi.x*.5+.5)*innerWidth,Ur=(-vi.y*.5+.5)*innerHeight;let W=xo.material.uniforms,re=1,te=0,ce=2.4,de=x*.045/Z.auftakt,Be=Math.exp(-Math.pow((de-.036)/.0055,2));d0<.034&&de>=.034&&de<.05&&Ti>0&&(tn.ereignis("zuenden"),cu=Lt,cd=Lt*7.31%1),d0=de,de<.05?(re=f(.031,.037,de),te=0,ce=2.4,lu&&(lu.style.opacity=(1-f(.016,.025,de)).toFixed(3)),Ro&&(Ro.style.setProperty("--lw-weg",f(.004,.026,de).toFixed(3)),Ro.style.setProperty("--lw-fort",f(.002,.012,de).toFixed(3))),hd=!1):hd||(hd=!0,lu&&(lu.style.opacity="0"),Ro&&(Ro.style.setProperty("--lw-weg","1"),Ro.style.setProperty("--lw-fort","1")));let fe=(w-A)/(ue-A),et=we(x),ot=et>0&&x<_e;dd=fe;let ae=!ot&&x>=_e?Hi:0,lt=0,Vt=0,pt=0,Ye=!1;{let Jt=y((x-Z.ring[0])/(Z.ring[1]-Z.ring[0]),0,1);za=1-(1-Jt)*(1-Jt)*(1-Jt)}{let Jt=y((x-Z.eng[0])/(Z.zuend-Z.eng[0]),0,1);Gi=Jt*Jt*(.55+.45*Jt)}if(nr=f(Z.zuend-.003,Z.zuend+.0015,x),hu=(fs+(qn-fs)*Math.pow(1-Gi,1.25))*(.1+.9*za),ot){let Jt=Pe.uZug.value*.18/(ue-A),Qt=f(.03,.4,Math.abs(Pe.uZug.value)),yn=f(.3,1,et)*(1-f(_e-.0035,_e-4e-4,x));Ba=f(Vc[0],Vc[1],fe)*(1-f(Vc[2],Vc[3],fe));{let In=oa?sa-r0:0,Ce=oa?ra-a0:0;r0=sa,a0=ra;let U=Math.abs(In)<.4&&Math.abs(Ce)<.4?1:0,Me=1-Math.exp(-l*5),Ve=Math.max(l,.008),An=1-Math.exp(-l*9);zl+=(sa-zl)*An,kl+=(ra-kl)*An;let en=Math.max(Math.abs(zl),Math.abs(kl)),Vn=Math.hypot(zl,kl)||1,Ft=A1*Math.pow(y((en-T0)/(R1-T0),0,1),C1)*Na*(id?1:0),si=(-(In/Ve)*1.35*U-zl/Vn*Ft-Dl*1+(u?.3:.03))*yn,Ri=(-(Ce/Ve)*1.35*U-kl/Vn*Ft-y(Ti*22,-.5,.5)*yn*(1-f(.45,.62,fe)))*yn;Ms.x+=(Ri-Ms.x)*Me,Ms.y+=(si-Ms.y)*Me;{let wn=Math.hypot(Ms.x,Ms.y);wn>3.4&&Ms.multiplyScalar(3.4/wn)}let Mi=Math.hypot(Ms.x,Ms.y);Mi>1e-5&&(c0.set(Ms.x/Mi,Ms.y/Mi,0),u0.setFromAxisAngle(c0,Mi*l),Co.premultiply(u0).normalize(),o0+=Mi*l),Oa=Mi}$e.getWorldDirection(tr),l0.copy($e.position).sub(gi).normalize(),gd.set(0,-w,0),g0.copy(x0).invert().premultiply(ha),x0.copy(ha);let kt=Ua;for(let In=0;In<Hi;In++){let Ce=yt[In],U=y((fe-(Ce.g-Ce.reise))/Ce.reise,0,1);U>0&&!Ce.los&&(Ce.flugMit=!!(Ce.zeigen&&Ce.schild));let Me=U>0&&Ce.flugMit,Ve=Me?U*(.55+.45*U):U*U*(.3+.7*U);if(Ce.eFlug=Ve,U>0&&U<1){(Ce.eAlt===null||Ce.eAlt===void 0)&&(Ce.eAlt=Ve,Ce.ev=0,Ce.bew=0);let wn=(Ve-Ce.eAlt)/Math.max(l,.001),ti=Math.sign(Ce.ev)*f(.05,.25,Math.abs(Ce.ev));Ce.eAlt=Ve,Ce.ev+=(wn-Ce.ev)*(1-Math.exp(-l*6)),Ce.bew+=(ti-Ce.bew)*(1-Math.exp(-l*(ti*Ce.bew>=0&&Math.abs(ti)>Math.abs(Ce.bew)?7:4.5)))}else Ce.eAlt=null,Ce.ev=0,Ce.bew=0;let An=f(Ce.geb,Ce.geb+.26,et);Ce.eb=An;let en=.8+.2*Math.sin(Lt*(.45+Ce.k%.9)+Ce.k)+.55*Math.pow(Math.max(0,Math.sin(Lt*(.11+Ce.k*7.7%.09)+Ce.k*3.1)),60),Vn=An*(1-f(.88,1,U)),Ft=.024*(1-Ve);if(ca.copy(Ce.heim),!Ce.text||Ce.versteckt){vi.copy(gi).addScaledVector(Ce.weit,1+.6*(1-An)*(1-An)),ca.lerp(vi,Ba);let wn=Ce.weit.dot(l0),ti=wn/Math.max(.01,Ce.weit.length());Ce.dvz=(Ce.dvz||0)+((ti-(Ce.vz||0))/Math.max(l,.001)-(Ce.dvz||0))*(1-Math.exp(-l*4)),Ce.vz=ti,Ce.nah=wn}if(U>0){if(Ce.los||(Ce.los=E().copy(ca),Ce.tVor=U,Ce.tBew=Lt,U<.7&&(Ce.flugMit||Ce.hell>1.2)&&(Ce.schweif=Wv())),U>Ce.tVor+1e-6&&(Ce.tBew=Lt),Me){let wn=f(0,.4,U)*y((U-Ce.tVor)/Math.max(l,.001)/.25,0,1);wn>.001&&(v0.identity().slerp(g0,wn),Ce.los.sub(gd).applyQuaternion(v0).add(gd))}Ce.tVor=U,ca.copy(Ce.los)}else Ce.los=null,Ce.flugMit=!1;if((U<=0||U>=1)&&Ce.schweif>=0){let wn=Ce.schweif*(Hs+1)*2;for(let ti=0;ti<(Hs+1)*2;ti++)kt.aa[wn+ti]=0;bm(Ce)}Ce.t=U;let si=Math.exp(-Math.max(0,Lt-Ce.klick)*1.6),Ri=y(U-Jt/Ce.reise,0,1);Ce.ort.set(ca.x+Math.sin(Lt*.33+Ce.k)*Ft,ca.y+Math.sin(Lt*.29+Ce.k*1.7)*Ft,ca.z).lerp(gi,Ve);{let wn=Me?Ri*(.55+.45*Ri):Ri*Ri*(.3+.7*Ri);Vi.copy(ca).lerp(gi,wn)}if(Ce.schweif>=0&&Ce.los){let wn=Math.abs(Ce.bew||0),ti=(Ce.bew||0)<0,jt=(Me?.24:.17)*f(0,.7,wn),me=Vn*f(0,.09,U)*(1-f(.8,.97,U))*(Me?.62:.2*Math.min(1.5,Ce.hell))*f(0,.45,wn),Se=(Me?7.5:4.2)*(u?.8:1);Fr.copy(gi).sub(Ce.los).normalize();for(let Te=0;Te<=Hs;Te++){let hn=(Ce.schweif*(Hs+1)+Te)*2,Gn=Te*jt/Hs,Wi=ti?Math.min(1,Ve+Gn):Math.max(0,Ve-Gn);vi.copy(Ce.los).lerp(gi,Wi),kt.pos.set([vi.x,vi.y,vi.z,vi.x,vi.y,vi.z],hn*3),kt.tan.set([Fr.x,Fr.y,Fr.z,Fr.x,Fr.y,Fr.z],hn*3),kt.aa[hn]=kt.aa[hn+1]=(ti?Ve+Gn<1:Ve>Gn)?me:0,kt.bb[hn]=kt.bb[hn+1]=Se*(1-.82*Te/Hs)}Ye=!0}Vn>.05?(vi.copy(Ce.ort).project($e),Ce.sx=(vi.x*.5+.5)*innerWidth,Ce.sy=(-vi.y*.5+.5)*innerHeight):Ce.sx=-999,Ce.hov=Ce.lbl,Sm.set([Ce.ort.x,Ce.ort.y,Ce.ort.z,Vi.x,Vi.y,Vi.z],In*6);let Mi=Ce.schweif>=0&&U>0?f(0,.12,U)*f(0,.5,Math.abs(Ce.bew||0)):0;zf[In*2]=Vn*Ce.hell*(en+1.3*Ve)*(1+1.4*Ce.hov+2.2*si+(Me?.9:.5)*Mi),zf[In*2+1]=Vn*Ce.hell*(U>0&&U<1?1:0)*Qt*(Ce.schweif>=0?.35:1),Gc[In*2]=Ce.gr*(1+.6*Ce.hov+.9*si+(Me?.35:.15)*Mi),kf[In*2]=kf[In*2+1]=Math.min(1,Ce.hov*1.6+(Me?1:0)),Ce.sicht=Ce.versteckt?Ce.hov*Vn:f(Ce.auf,Ce.auf+.07,fe)*(1-f(.55,.92,U)),ae+=f(0,.028,fe-Ce.g);{let wn=(fe-Ce.g)/.06;wn>0&&wn<1&&(lt+=Math.sin(wn*Math.PI)*(1-wn))}fe>=Ce.g&&Vt++,U>=.94&&pt++}lt=Math.min(lt,1.1),Io+=(lt-Io)*(1-Math.exp(-l*5)),lt=Io;{let In=u?2:6,Ce=1-Math.exp(-l*7),U=fe>p0,Me=innerWidth,Ve=Oa<.5,An=Ve?1.5:.7;b1(),fe<p0-.02&&yt.forEach(jt=>{jt.fin=!1}),Di.forEach(jt=>{let me=yt[jt];me.t>=.985?me.zeigen&&(me.zeigen=!1,me.sperre=Lt+2):me.t>0&&me.t<.9&&Ti<0&&me.flugMit&&!me.zeigen&&me.schild&&me.schild.id===me?(me.zeigen=!0,me.seit=Lt,me.dimm=1):me.zeigen&&me.t===0&&!(U&&me.fin?me.sx>0&&me.sx<Me&&me.sy>60&&me.sy<Ls-24&&me.vz>-.3:Lt-me.seit<An?S1(me):yd(me,!1))&&(me.zeigen=!1,me.fin=!1,me.sperre=Lt+1.2)}),fe<Po-.02&&(Po=-9);let en=-1,Vn=9;for(let jt=0;jt<Hi;jt++){let me=yt[jt],Se=me.g-me.reise;me.t===0&&Se>fe&&Se<Vn&&(Vn=Se,en=jt)}let Ft=(jt,me)=>E0(yt[me])-E0(yt[jt])||yt[jt].seit-yt[me].seit,si=jt=>!Di.some(me=>yt[me].fin&&yt[me].finPlatz===jt&&(yt[me].zeigen||yt[me].t>0&&yt[me].t<1));if(U){let jt=Di.filter(me=>{let Se=yt[me];return Se.zeigen&&Se.t===0&&!Se.fin}).sort(Ft);for(let me=jt.length-1;me>=0;me--){let Se=yt[jt[me]],Te=0;for(;Te<In&&!(si(Te)&&bd(Te)>=fe+.003);)Te++;let hn=Te<In?bd(Te):fe+.003,Gn=Math.min(m0,A0-hn);if(Gn<.03){Se.zeigen=!1;continue}Se.g=hn+Gn,Se.reise=Gn,Se.fin=!0,Se.finPlatz=Te<In?Te:-1}}else if(en>=0&&!yt[en].zeigen&&Vn-fe<.03&&Ti>0&&Vn-Po>.055){let jt=Di.filter(Se=>yt[Se].t>0&&yt[Se].t<.985&&yt[Se].flugMit&&yt[Se].schild).map(Se=>yt[Se].schild.seite),me=Di.filter(Se=>{let Te=yt[Se];return Te.zeigen&&Te.t===0&&Te.lbl>.5&&Lt-Te.seit>.9&&(u?!jt.length:jt.indexOf(Te.schild.seite)<0)}).sort(Ft)[0];if(me!==void 0){let Se=yt[en],Te=yt[me];[Se.g,Te.g]=[Te.g,Se.g],[Se.reise,Te.reise]=[Te.reise,Se.reise],Te.reise=.17,Te.g=Vn+.17,Po=Vn}}let Ri=Di.filter(jt=>{let me=yt[jt];return me.zeigen&&me.t===0||me.lbl>.02&&(!u||me.t===0)}).length,Mi=Ve?et<.95?.4:.22:.14,wn=!U;if(U)for(let jt=0;jt<In;jt++)si(jt)&&bd(jt)>=fe+.03&&(wn=!0);let ti=U&&!wn&&Ri<2;if(ti&&(wn=!0),Ri<In&&wn&&et>.2&&Lt-vd>Mi){let jt=Di.filter(me=>{let Se=yt[me];return!Se.zeigen&&Se.t===0&&Se.eb>.55&&!(Se.sperre>Lt)&&(U&&!ti||Se.g-Se.reise-fe>(ti?.015:.035))&&(Ve?yd(Se,!0):E1(Se)&&(Se.dauer=w1(Se))>=(Ri<2?.5:.75))}).sort((me,Se)=>Ve?yt[Se].nah-yt[me].nah:yt[Se].dauer-yt[me].dauer||yt[Se].nah-yt[me].nah);for(let me=0;me<jt.length&&Ri<In&&Lt-vd>Mi;me++){let Se=yt[jt[me]];if(T1(Se)&&y1(Se)&&(Se.zeigen=!0,Se.seit=Lt,Se.schieb=0,Se.dimm=1,Se.fin=ti,Se.finPlatz=-1,Se.vzMin=Ve?.1:-.02,Ri++,vd=Lt,Oa>.2&&Lt-R0>.28&&(R0=Lt,tn.ereignis("tipp",jt[me])),!U)){let Te=null;for(let hn=0;hn<Hi;hn++){let Gn=yt[hn];!Gn.zeigen&&Gn.t===0&&(!Te||Gn.g-Gn.reise>Te.g-Te.reise)&&(Te=Gn)}Te&&Te.g-Te.reise>Se.g-Se.reise&&([Se.g,Te.g]=[Te.g,Se.g],[Se.reise,Te.reise]=[Te.reise,Se.reise])}}}yt.forEach(jt=>{jt.vorn=0}),Di.forEach(jt=>{let me=yt[jt];me.dimmZ=1,me.schiebZ=0});{let jt=Di.filter(me=>yt[me].lbl>.03&&yt[me].schild&&yt[me].schild.da);jt.forEach(me=>{let Se=yt[me],Te=Se.schild,hn=Te.breit*(Te.k||1)/2+14,Gn=11*(Te.k||1)+14;Math.abs(ps-Te.x)<hn&&Math.abs(Ur-Te.y)<Gn&&(Se.dimmZ=0,Se.t>0&&(Se.wegF=!0))});for(let me=0;me<jt.length;me++)for(let Se=me+1;Se<jt.length;Se++){let Te=yt[jt[me]],hn=yt[jt[Se]],Gn=Te.schild,Wi=hn.schild,rn=Gn.y-(Te.schieb||0),At=Wi.y-(hn.schieb||0),Xt=Te.t>0&&Lt-(Te.tBew||-9)<.4,De=hn.t>0&&Lt-(hn.tBew||-9)<.4,Oe=Xt||De;if(Math.abs(Gn.x-Wi.x)>(Gn.breit*(Gn.k||1)+Wi.breit*(Wi.k||1))/2+(Oe?34:12)||Math.abs(rn-At)>=(Oe?62:44))continue;if(Oe){(Xt&&De?Te.t>hn.t?Te:hn:Xt?hn:Te).dimmZ=0;continue}let Ie=(44-Math.abs(rn-At))/2,Xe=rn<=At?Te:hn,mt=Xe===Te?hn:Te;if(Xe.schiebZ-=Ie,mt.schiebZ+=Ie,Math.abs(Gn.y-Wi.y)<(Ve?21:34)&&Math.abs(Gn.x-Wi.x)<(Gn.breit*(Gn.k||1)+Wi.breit*(Wi.k||1))/2+(Ve?-4:10)){let Je=Te.seit>hn.seit?Te:hn;Je.dimmZ=0,Ve||(Je.dimm=Math.min(Je.dimm===void 0?1:Je.dimm,.5))}}Di.forEach(me=>{let Se=yt[me];Se.t>0&&Se.wegF?Se.dimmZ=0:Se.t===0&&(Se.wegF=!1)})}Bl=0,Di.forEach(jt=>{let me=yt[jt];me.dimm=(me.dimm===void 0?1:me.dimm)+(me.dimmZ-(me.dimm===void 0?1:me.dimm))*(1-Math.exp(-l*(me.dimmZ<me.dimm?15:9))),me.schieb=(me.schieb||0)+(me.schiebZ-(me.schieb||0))*(1-Math.exp(-l*5));let Se=me.zeigen?(me.t>0?1:me.fin?f(-.35,-.05,me.vz):f(me.vzMin===void 0?.1:me.vzMin,(me.vzMin===void 0?.1:me.vzMin)+.2,me.vz))*f(.3,.7,Ba):0;if(me.lbl+=(Se-me.lbl)*Ce,me.t>0){let Te=me.sx>-900?Math.hypot(me.sx-ps,me.sy-Ur):0;(me.d0===null||me.d0===void 0)&&(me.d0=Math.max(Te,40));let hn=Math.min(f(.08,.26,Te/me.d0),f(22,58,Te))*(1-f(.9,.975,me.t));hn*=1-f(.15,.5,Vi.copy(me.ort).distanceTo($e.position)-gi.distanceTo($e.position)),me.lbl=Math.min(me.lbl,hn),me.zug=1-hn}else me.d0=null,me.zug=0;me.vorn=me.lbl,me.zeigen&&me.t>0&&(me.mit=!0),me.mit&&me.t<.985&&(Bl=Math.max(Bl,f(.8,.985,me.t))),me.mit&&me.t>=.95?(me.mit=!1,Ti>0&&!me.wTon&&(me.wTon=!0,fd=Lt,tn.ereignis("wunsch",jt))):me.t===0&&(me.mit=!1,me.wTon=!1)})}Vs.attributes.position.needsUpdate=!0,Vs.attributes.aA.needsUpdate=!0,Vs.attributes.aG.needsUpdate=!0,Vs.attributes.aS.needsUpdate=!0,Hf.striche.material.uniforms.uStrich.value=Qt,(Ye||kt.m.visible)&&["position","aTan","aA","aB"].forEach(In=>{kt.g.attributes[In].needsUpdate=!0}),kt.m.visible=Ye,pt>uu&&uu>=0&&Ti>0&&Lt-h0>.075&&(h0=Lt,tn.ereignis("idee",pt/Hi)),uu=pt}else uu=fe<=-.02?0:Hi,Ba=0,d1=-1,Po=-9,Bl=0,Oa=0,Ms.set(0,0,0),Io*=Math.exp(-l*1.6),x<_e&&(Io=0),lt=Io,Ua.m.visible&&(Ua.m.visible=!1,Ua.aa.fill(0),yt.forEach(bm)),Di.forEach(Jt=>{let Qt=yt[Jt];Qt.zeigen=!1,Qt.lbl=0,Qt.mit=!1,Qt.zug=0});Hf.punkte.visible=Hf.striche.visible=ot;{let Jt=ot&&Ba>.5&&!u;Jt!==_0&&(_0=Jt,i.classList.toggle("lw-o-wolke",Jt))}ka!==null&&ka<Z.ring[0]&&x>=Z.ring[0]&&x<Z.eng[0]&&Ti>0&&(pd=Lt,tn.ereignis("ring")),ka!==null&&ka<Z.eng[0]+.003&&x>=Z.eng[0]+.003&&Ti>0&&tn.ereignis("enger"),ka!==null&&ka<Z.zuend&&x>=Z.zuend&&Ti>0&&(vr=Lt,Pe.uWelle0.value.set(Ol.x,Ol.y,Ol.z,Lt),tn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),ka=x;let rt=Lt-vr,Et=vr>0&&rt>=0&&rt<4,ht=Et?(1-Math.exp(-rt*30))*Math.exp(-rt*3):0,ge=Lt-pd,Zt=pd>0&&ge>=0&&ge<3&&x<Z.zuend?(1-Math.exp(-ge*20))*Math.exp(-ge*2.4):0,ft=ci.material.uniforms;ci.visible=za>.002&&nr<1&&x<Z.zuend+.004,ci.visible&&(ci.position.copy(gi),ft.uR.value=hu,ft.uB.value=(u?.019:.0165)*(1-.4*Gi)+.005,ft.uA.value=f(0,.22,za)*(.8+2*Gi*Gi+.55*Zt)*(1-nr),ft.uEng.value=Gi,ft.uInnen.value=.1*za+1.25*Math.pow(Gi,1.5));let _n=ri.material.uniforms;if(ri.visible=Et||Gi>.02&&nr<1,ri.visible){let Jt=Et?Ol:gi,Qt=2*Math.max(.5,Vi.copy(Jt).sub($e.position).dot(tr))*p/innerHeight;ri.position.copy(Jt),_n.uPx.value=u?620:900,ri.scale.setScalar(_n.uPx.value*Qt),_n.uA.value=Et?rt:-1,_n.uEng.value=Gi*Gi*(1-nr)}if(ui.visible=Et&&rt<1,ui.visible){let Jt=ui.material.uniforms;ui.position.copy(Ol),Jt.uR.value=.1+(u?2.4:3.2)*(1-Math.exp(-rt*4.5)),Jt.uB.value=.012+.03*rt,Jt.uA.value=Math.exp(-rt*5.5)*.55*(1-Math.exp(-rt*40))}let Tn=Dn.material.uniforms,hi=x>Z.zuend,ei=0,yi=-1,Le=0,Ot=0;if(a&&(md+=((ua===null?0:(w-ua)/Math.max(l,.004))-md)*(1-Math.exp(-l*9))),ks.forEach(function(Jt,Qt){let yn=Ze(Qt),kt=hi?y((w-(yn-st))/st,0,1):0;Jt.z.set(kt*kt*(3-2*kt)*.55+kt*.45,f(yn+.05,yn+1.05,w),f(yn-st+.3,yn-.2,w)*(1-f(yn+.9,yn+2.7,w)),hi?f(yn-st,yn-st+.32,w):0);let In=a?yn-(Jt.vor||0):yn,Ce=hi?f(In,In+.32,w):0;if(ei+=Ce,a){if(w<In-.3||!hi)Jt.tonDa=!1,Jt.blitzZeit=-99,Jt.tAn=-99;else if(!Jt.tonDa)if(ua!==null&&ua<In&&Ti>0){let Vn=Math.min(md,(w-ua)/Math.max(l,.004)*1.5),Ft=w>=In?0:Vn>1e-4?(In-w)/Vn:9;if(Ft<.11){let si=tn.muendung?tn.muendung(Qt,Ft):null;(si!==null||Ft===0)&&(Jt.tonDa=!0,Jt.blitzZeit=Lt+(si||0),Jt.tAn=-99)}}else w>=In&&(Jt.tonDa=!0)}else ua!==null&&ua<yn&&w>=yn&&Ti>0&&hi?(Jt.blitzZeit=Lt,Jt.tAn=-99,tn.ereignis("muendung",Qt)):w<yn-.05&&(Jt.blitzZeit=-99,Jt.tAn=-99);let U=Lt-Jt.blitzZeit,Me=Jt.blitzZeit>0&&U>=0&&U<4,Ve=Me?Math.exp(-U*2.1)*(1-Math.exp(-U*16)):0,An=a&&Jt.pT?-Jt.pT.y:yn-Tt,en=Me?An+U*2.6:99;if(Jt.blitz=hi?.45*Math.exp(-Math.pow((w-In)/.38,2))+.9*Ve:0,Me&&en>=w-.05&&Jt.tAn<0&&(Jt.tAn=Lt),Tn.uKom.value[Qt].set(An,Ce,en,Me?Math.exp(-U*.9)*(1-Math.exp(-U*25))*(1-f(w-.1,w+.3,en))*1.1:0),Jt.tAn>0){let Vn=Lt-Jt.tAn;Vn<2.5&&(Ot=Math.max(Ot,(1-Math.exp(-Vn*14))*Math.exp(-Vn*2.4)))}Jt.blitz>Le&&(Le=Jt.blitz,yi=Qt)}),ua=w,Ar.visible=hi&&w>Ze(0)-st-.05&&w<Ze(be-1)+2.8,Sl.visible=Le>.01,Sl.visible){let Jt=ks[yi],Qt=a&&Jt.pT?Jt.pT:Jt.p[3],yn=Sl.material.uniforms,kt=2*Math.max(.5,Vi.copy(Qt).sub($e.position).dot(tr))*p/innerHeight;yn.uStark.value=Math.min(.9,.75*Le),yn.uUnruhe.value=.15,yn.uGlimm.value=0,yn.uSplit.value.set(9,0),yn.uBunt.value=0,yn.uWeich.value=1,Gf(Sl,Qt,1.4+1.4*Le,(15+26*Le)*(u?.7:1),kt)}let pn=2*Math.max(.5,Math.hypot($e.position.x,$e.position.z))*p/innerHeight;Dn.visible=x>=Z.zuend-.001&&w>ye+.005&&w<30,Dn.visible&&(Tn.uKern.value=(u?1.3:1.55)*pn,Tn.uEnde.value=w,Tn.uAn.value=1,Tn.uZuend.value=Et?Math.exp(-rt*5)*.6:0,Tn.uBreit.value=Math.min(1.8,((Tn.uKern.value*(1+be*Tn.uSchritt.value)*2.7+2*pn)*2+4*pn)*2.8*3.4));let Kn=ae/Hi,xi=f(ye,Ct,w),$n=1-f(.5,.9,Kn),Un=Math.abs(Ti);ud-=l,(ud<=0||Un>.02&&f0<=.02&&Lt-cu>.7)&&$n>0&&re>.9&&(cu=Lt,cd=Lt*7.31%1,ud=3+Lt*3.7%1*1.4),f0=Un;let _i=Lt-cu;W.uSplit.value.set($n>0?_i:9,cd);let di=Lt-fd,Ht=Math.max(Bl,di>=0&&di<3.5?Math.exp(-di*2.3):0)*1.45;W.uGlimm.value=(Math.exp(-_i*5)*.55+Math.min(.6,Un*7))*(.35+.65*$n)+lt*.7+Pe.uPuls.value*.5+Be*1.4+Ht*1.05+Zt*.9+Gi*Gi*(1-nr)*.8+ht*1.2+Ot*.9,W.uGlimm.value+=.7*f(.92,1,Kn)*(1-nr),W.uUnruhe.value=(1-.62*Kn)*(1-.5*xi)+Gi*(1-nr)*.5,W.uFlach.value=te,W.uStark.value=re*(1-f(-.2,4,w)*.85);let ts=f(Z.zuend-.0015,Z.zuend+.0025,x),Ds=1-.5*Math.pow(Gi,1.4),Ui=f(.92,1,Kn)*(1-ts),ir=(de<.05?ce:2.4+4.6*Kn+.6*xi+lt*.9)*(1+.9*Be+.36*Ht+.3*Zt+.25*Ot),Ai=(13+37*Kn+14*xi)*(1+lt*.12+1.5*Be+.42*Ht+.3*Zt+.18*Ot)*(u?.65:1)*Ds*(1+.3*Ui),_r=(2.2+.22*ei)*(1+.35*Ot)*(u?.85:1),Gt=(13+1.6*ei)*(1+.45*Ot+.35*ht)*(u?.75:1);Gf(xo,gi,ir+(_r-ir)*ts,Ai+(Gt-Ai)*ts,G),xo.visible=W.uStark.value>.002,W.uWarm.value=f(0,.3,Kn)*(1-ts)*(1-.6*Gi),Pe.uFunkeL.value.set(gi.x,gi.y,gi.z,W.uStark.value*(.6+.9*Kn+.5*Zt+.5*Gi*(1-nr)+1.6*ht+.6*Ot)),Pe.uRingL.value.set(gi.x,gi.y,gi.z,hu),Pe.uRingHell.value=ci.visible?f(0,.5,za)*(.35+2*Gi)*(1-nr):0,Pe.uStrahlL.value.set(ye,w,Dn.visible?(.42+.085*ei)*(1+1.5*ht):0,Tn.uKern.value*(1+Tn.uSchritt.value*ei)*2.7+2*pn),C0=ei}It.forEach(function(l){let x=l.b/2+.04,w=l.h/2+.04,p=[],C=[];[[0,w,x,w,0,.25],[x,w,x,-w,.25,.7],[x,-w,0,-w,.7,1]].forEach(W=>{[1,-1].forEach(re=>{p.push(W[0]*re,W[1],0,W[2]*re,W[3],0),C.push(W[4],W[5])})});let G=new ii;G.setAttribute("position",new li(p,3)),G.setAttribute("aL",new li(C,1));let q=new Yr(G,Tl.material.clone());q.renderOrder=16,q.frustumCulled=!1,l.gruppe.add(q),l.rahmen=q.material.uniforms});let P0=nt.farben.map(function(l,x){let w=ou("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");w.fest=!0,w.platz=w.el.querySelector("i"),w.platzA=-1,w.sicht=0;let p={};return oe(dn(x)).getRGB(p,Pi),w.el.style.setProperty("--lw-f","rgb("+[p.r,p.g,p.b].map(C=>Math.round((C*.42+.58)*255)).join(",")+")"),w.wo=function(){return w.sicht},w}),Lo=[],Sd=[],I0=new Float32Array(Ne),wd=new Float32Array(Ne),Ed=E(),mu=E(),vi=E(),Fr=E();for(let l=0;l<Ne;l++)Lo.push(E()),Sd.push({x:0,y:0,w:0});let Gl=new ii,L0=new Float32Array(Ne*6),Td=new Float32Array(Ne*2);Gl.setAttribute("position",new sn(L0,3).setUsage(Qs)),Gl.setAttribute("aA",new sn(Td,1).setUsage(Qs));let gu=new Yr(Gl,new gn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},on)));gu.frustumCulled=!1,gu.renderOrder=5,xt.add(gu);let Ad=-1,D0=0,vu=1.4,xu=null;function U0(){let l=Math.tan(So*Math.PI/360),x=$e.aspect<.8;!xu&&na&&(xu=na.closest(".lw-text"));let w=xu?xu.offsetTop:0;return(w>20?1-2*Math.max(x?120:96,w-(x?26:58))/innerHeight:x?.7:.53)*6.2*l}function I1(l,x){let w=Math.tan($e.fov*Math.PI/360),[p,C,G]=It;if(x>4.7&&x<C.oben_s-3||x>C.unten_s+4.6&&x<G.oben_s-2.4){$e.getWorldDirection(tr),Ed.setFromMatrixColumn($e.matrixWorld,0),mu.setFromMatrixColumn($e.matrixWorld,1);let ce=0;for(let fe=0;fe<Ne;fe++){let et=Sd[fe];mo(fe,x,La,Lo[fe],Fr),et.w=2*Math.max(.5,Vi.copy(Lo[fe]).sub($e.position).dot(tr))*w/innerHeight,Vi.copy(Lo[fe]).project($e),et.x=(Vi.x*.5+.5)*innerWidth,et.y=(-Vi.y*.5+.5)*innerHeight,ce=Math.max(ce,et.y),mo(fe,x+.85,La,vi,Fr),vi.project($e),I0[fe]=(vi.x*.5+.5)*innerWidth}let de=ce+(u?46:70);for(let fe=0;fe<Ne;fe++)wd[fe]=y(I0[fe],70,innerWidth-70);let Be=1-f(Cn+2.6,Cn+4.2,x);for(let fe=0;fe<Ne;fe++){let et=P0[fe],ot=Sd[fe],ae=ke(fe),lt=u?4.9+.5*fe:5+.29*fe,Vt,pt;if(u)Vt=f(ae-.83,ae-.63,x)*(fe<Ne-1?1-f(ae-.05,ae+.13,x):1-f(ae+.35,ae+.7,x)),pt=f(ae-.83,ae-.63,x);else{Vt=f(ae-.95,ae-.45,x)*Be,pt=f(ae-.4,ae-.15,x)*(fe<Ne-1?1-f(ae+un-.65,ae+un-.42,x):1)*(1-f(Cn+1.6,Cn+2.6,x));let Et=y(Math.round((x-cn)/un),0,Ne-1),ht=f(cn-1.2,cn-.7,x)*(1-f(Cn+.4,Cn+1.2,x));fe!==Et&&(Vt*=1-.55*ht)}let Ye=fe===p.leit?f(is+.05,is+1.05,x)*(1-f(p.oben_s-3.9,p.oben_s-2.7,x)):fe===C.leit?f(p.unten_s+5.2,p.unten_s+6.2,x)*(1-f(C.oben_s-3.9,C.oben_s-2.7,x)):fe===G.leit?f(C.unten_s+5.2,C.unten_s+6.2,x)*(1-f(G.oben_s-3.9,G.oben_s-2.7,x)):0;Vt=Math.max(Vt,Ye),pt=Math.max(pt,f(.5,1,Ye));{let Et=Ye>.02?fe===p.leit?p.leitText:fe===C.leit?C.leitText:G.leitText:nt.farben[fe][1];et.platz.textContent!==Et&&(et.el.classList.toggle("lw-leit",Ye>.02),et.platz.textContent=Et,et.breit=Math.max(et.el.offsetWidth,et.platz.offsetWidth)+8||0)}et.sicht=Vt,et.ort.copy(Lo[fe]).addScaledVector(Ed,(wd[fe]-ot.x)*ot.w).addScaledVector(mu,(ot.y-de)*ot.w),Math.abs(pt-et.platzA)>.004&&(et.platzA=pt,et.platz.style.opacity=pt.toFixed(3));let rt=(de-15-ot.y-10)/Math.max(1,de-ot.y);Vi.copy(Lo[fe]).addScaledVector(mu,-10*ot.w),vi.copy(Vi).addScaledVector(Ed,(wd[fe]-ot.x)*ot.w*rt).addScaledVector(mu,-(de-15-ot.y-10)*ot.w),L0.set([Vi.x,Vi.y,Vi.z,vi.x,vi.y,vi.z],fe*6),Td[fe*2]=Vt*.22,Td[fe*2+1]=Vt*.8}Gl.attributes.position.needsUpdate=!0,Gl.attributes.aA.needsUpdate=!0}else for(let ce=0;ce<Ne;ce++)P0[ce].sicht=0;gu.visible=!1;let W=y(Math.floor((x-cn)/un)+1,0,Ne);W>Ad&&Ad>=0&&Ti>0&&Lt-D0>.09&&(D0=Lt,tn.ereignis("bahn",W-1)),Ad=W;let re=f(Yt-1.5,Yt+1.2,x),te=Wc.material.uniforms;if(Wc.visible=re>.001,Wc.visible){$e.getWorldDirection(tr);let ce=2*Math.max(.5,Vi.copy(Em).sub($e.position).dot(tr))*w/innerHeight;vu+=(U0()-vu)*(1-Math.exp(-l*5)),te.uStark.value=re,te.uGlimm.value=Pe.uPuls.value*.7,te.uUnruhe.value=.8-.1*Eo,te.uBunt.value=.6+.1*Eo,Gf(Wc,Em,3.2+Eo*1.5+Pe.uPuls.value*1.2,(24+Eo*13)*(u?.7:1),ce)}}window.addEventListener("resize",ld),ld(),ru();let Wl=r==="z"||r==="z1"||r==="z3"?1:r==="zz"||r==="z2"||r==="z4"||a?2:0,ql=null,_u=-1,Rd=Wl?(function(){let l=document.createElement("canvas"),x=l.getContext("2d");if(!x)return null;let w=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(w==="auto"?"":"z-index:"+w),t.insertAdjacentElement("afterend",l);let p=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],C=p.map(function(Ye){let rt=document.createElement("canvas"),Et=96,ht=Et/2,ge=rt.getContext("2d");rt.width=rt.height=Et;let Zt=function(ft,_n,Tn,hi,ei){let yi=ge.createRadialGradient(0,0,0,0,0,Tn);yi.addColorStop(0,hi),yi.addColorStop(.3,ei),yi.addColorStop(1,"rgba(0,0,0,0)"),ge.save(),ge.translate(ht,ht),ge.scale(ft,_n),ge.fillStyle=yi,ge.beginPath(),ge.arc(0,0,Tn,0,6.2832),ge.fill(),ge.restore()};return ge.globalCompositeOperation="lighter",Zt(1,1,ht*.5,"#ffffff",Ye),Zt(1,.085,ht,"#ffffff",Ye),Zt(.085,1,ht,"#ffffff",Ye),rt}),G=[],q=1,W=0,re=0,te=!0,ce=0,de=Math.random(),Be=0,fe=0,et=0,ot=function(){q=Math.min(u?1.25:1.5,window.devicePixelRatio||1),W=innerWidth,re=innerHeight,l.width=Math.round(W*q),l.height=Math.round(re*q),te=!0};ot(),window.addEventListener("resize",ot);let ae=(Ye,rt)=>Ye+(rt-Ye)*Math.random(),lt=(Wl===2?120:64)*(u?.6:1),Vt=Wl===2?1.3:1;function pt(Ye,rt){let Et=Ye[2]-Ye[0],ht=Ye[3]-Ye[1],ge=rt%1*2*(Et+ht);return ge<Et?[ge-Et/2,-ht/2]:ge<Et+ht?[Et/2,ge-Et-ht/2]:ge<2*Et+ht?[Et/2-(ge-Et-ht),ht/2]:[-Et/2,ht/2-(ge-2*Et-ht)]}return{stoss(Ye){let rt=Ye[2]-Ye[0],Et=Ye[3]-Ye[1],ht=Math.hypot(rt,Et)/2;fe=(Ye[0]+Ye[2])/2,et=(Ye[1]+Ye[3])/2;for(let ge=0;ge<lt;ge++){let Zt=Math.random()*6.2832,ft=ae(.42,1.12)*ht*(Math.random()<.2?1.2:1),_n=ae(1.7,2.6);G.push({x:Math.cos(Zt)*rt*.04,y:Math.sin(Zt)*Et*.04,vx:Math.cos(Zt)*ft*_n,vy:Math.sin(Zt)*ft*_n*.8-ae(0,30),zug:_n,fall:ae(18,46)*Vt,r:ae(8,17)*(Math.random()<.14?1.6:1)*Vt*(u?.8:1),alt:-ae(0,.12),leben:ae(1.3,2.5),f:ge%p.length,ph:Math.random()*6.28,fl:ae(7,15),a:ae(.65,1)})}},bild(Ye,rt,Et){if(rt&&(fe=(rt[0]+rt[2])/2,et=(rt[1]+rt[3])/2),rt&&Et){if(ce-=Ye,ce<=0){ce=(Wl===2?.1:.2)*ae(.5,1.5);let ht;if(Math.random()<.45){let ge=Math.random()*6.2832,Zt=u?12.5:14.4,ft=Math.min(rt[2]-rt[0],Zt*22)/2+ae(6,22),_n=Zt*1.25+ae(6,16);ht=[Math.cos(ge)*ft,(rt[3]-rt[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-Zt*1.25+Math.sin(ge)*_n]}else ht=pt(rt,Math.random());G.push({x:ht[0],y:ht[1],vx:ht[0]*.012,vy:ht[1]*.012-4,zug:1,fall:0,r:ae(8,15)*Vt*(u?.8:1),alt:0,leben:ae(1,1.7),f:Math.floor(Math.random()*p.length),ph:Math.random()*6.28,fl:ae(5,9),a:ae(.6,.95)})}if(Wl===2&&(de=(de+Ye/4.4)%1,Be-=Ye,Be<=0)){Be=.014;let ht=pt(rt,de);G.push({x:ht[0],y:ht[1],vx:0,vy:0,zug:1,fall:0,r:ae(9,15),alt:0,leben:ae(.4,.7),f:Math.random()<.5?7:Math.floor(de*7),ph:0,fl:0,a:.85})}}if(!G.length){te||(x.setTransform(1,0,0,1,0,0),x.clearRect(0,0,l.width,l.height),te=!0);return}te=!1,x.setTransform(q,0,0,q,0,0),x.clearRect(0,0,W,re),x.globalCompositeOperation="lighter",G.length>320&&G.splice(0,G.length-320);for(let ht=G.length-1;ht>=0;ht--){let ge=G[ht];if(ge.alt+=Ye,ge.alt>=ge.leben){G.splice(ht,1);continue}if(ge.alt<0)continue;let Zt=Math.exp(-Ye*ge.zug);ge.vx*=Zt,ge.vy=ge.vy*Zt+ge.fall*Ye,ge.x+=ge.vx*Ye,ge.y+=ge.vy*Ye;let ft=ge.alt/ge.leben,_n=ge.a*Math.min(1,ge.alt*14)*(ft>.55?1-(ft-.55)/.45:1)*(ge.fl?.62+.38*Math.sin(ge.ph+ge.alt*ge.fl):1),Tn=ge.r*(1-.35*ft);_n<=.01||(x.globalAlpha=_n,x.drawImage(C[ge.f],fe+ge.x-Tn,et+ge.y-Tn,Tn*2,Tn*2))}x.globalAlpha=1}}})():null,Cd=new so,Xl=ve,Pd=!0,Id=!document.hidden,Lt=0,Zl=null,yu=-99,Ld=null,Mu=0,F0=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){Id=!document.hidden,Id&&(Cd.getDelta(),bu(1500),Mt.letzt=0,requestAnimationFrame(Nd))}),window.addEventListener("resize",function(){bu(1500)});let Dd=E(),xr=E(),Yl=E(),Ud=E(),ha=new Ii,L1=new Ii,D1=new Ii,U1=new Ks,Fd=E(),F1=new Ii;function N1(l,x){let w=1-f(-1.5,1.5,l),p=x&&Pn<Z.zuend?1-f(_e+.0015,Z.zuend-.005,Pn):0,C=x?1-p:1;vo.a.material.uniforms.uDa.value=C,vo.b.visible=p>.002,vo.b.material.uniforms.uDa.value=p,wl.a.visible=w*C>.001,wl.a.material.uniforms.uHell.value=w*C,wl.b.visible=w*p>.002,wl.b.material.uniforms.uHell.value=w*p,p>.002&&(Fd.set(0,-l,0),[vo.b,wl.b].forEach(function(G){G.quaternion.copy(Co),G.position.copy(Fd).applyQuaternion(Co).negate().add(Fd)})),Gs.quaternion.copy(x?Co:F1)}function Nd(){if(!Id)return;requestAnimationFrame(Nd);let l=Math.min(Cd.getDelta(),.05);if(Is)return;Lt+=l;let x=Pn<0;x?Ws=ia:Ws+=(ia-Ws)*(1-Math.exp(-l*6.5)),Math.abs(ia-Ws)<2e-5&&(Ws=ia),Pn=z(Ws),tu=qt(Ws);let w=Ws>We,p=w&&tu<1?h1(tu):Pn,C=w?Kt:0,G=w?p+(We-Dt):Pn;x&&(sd=G),Ti+=((G-sd)/Math.max(l,.001)-Ti)*(1-Math.exp(-l*8)),sd=G,Km=Pn;let q=Jf(p)+C,W=Pl(p)+C;I(W,Pd?9:l),Mu+=((W-(Ld===null?W:Ld))/Math.max(l,.001)-Mu)*(1-Math.exp(-l*10)),Ld=W,Pe.uZug.value=y(Mu*.11,-1.3,1.3),Pe.uFront.value=W,Pe.uZeit.value=Lt,bo.uniforms.uZeit.value=Lt%10,Pe.uPuls.value*=Math.exp(-l*2.2),Pe.uFluss.value+=l*(.85+1.25*Math.max(0,Mu)),Pe.uNebel.value=1-f(-3,2,W),Gs.visible=Pe.uNebel.value>.001&&_.indexOf("nebel")<0,Lr+=(sa-Lr)*(1-Math.exp(-l*3.5)),aa+=(ra-aa)*(1-Math.exp(-l*3.5)),Na+=((oa?1:0)-Na)*(1-Math.exp(-l*5)),Pe.uMausAn.value=Na,oa&&Pe.uMaus.value.set(sa,-ra),la*=Math.exp(-l*1.4),Dl+=(la-Dl)*(1-Math.exp(-l*5));let re=y(Lr+Dl,-1.4,1.4);s1(Ws,re),i1(),Zl===null?W>=0&&i.classList.add("lw-gebrochen"):Zl<0&&W>=0?(yu=Lt,i.classList.add("lw-gebrochen"),Pe.uWelle0.value.set(ea.x,ea.y,ea.z,Lt),tn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):W<-.3&&Zl>=-.3&&i.classList.remove("lw-gebrochen"),Zl=W,F0!==null&&(yu=Lt-F0,Pe.uWelle0.value.set(ea.x,ea.y,ea.z,yu));let te=Lt-yu,ce=te<6?Math.exp(-te*1.7):0,de=te<2?Math.exp(-te*11):0,Be=te<3?Math.exp(-te*2.4)*(1-Math.exp(-te*22)):0,fe=f(-2,-1.3,W),et=f(-1.5,-1,W)*(1-f(14,22,W)),ot=.44*(1-f(-1.6,-.9,W)),ae=Math.exp(-Math.pow((W+.86)/.1,2));Tl.material.uniforms.uZeichne.value=fe,Tl.material.uniforms.uAn.value=1-f(12,20,W)*.9+ae*1.5,Tl.visible=fe>0&&W<24,Fa.uniforms.uLicht.value=et,Rm.uniforms.uLicht.value=et,Fa.uniforms.uBruch.value=ce,Fa.uniforms.uGlut.value=f(Qn-2.5,Qn+.1,W)*(1-f(10,20,W)*.7)+ce*1.2,Fa.uniforms.uFarbig.value=f(-.1,.3,W),El.visible=qf.visible=et>.002,Al.material.uniforms.uInnen.value=y((W-Qn)/-Qn,0,1)*1.15,Al.visible=W>Qn&&W<26;let lt=f(-2,-1.3,W)*(1-f(.6,3.5,W)),Vt=ve+(Math.sin(Lt*.5)*.012+Lr*.13)*lt;Math.abs(Vt-Xl)>1e-5&&(Xl+=(Vt-Xl)*(1-Math.exp(-l*7)),qv(Xl)),_o.rotation.z=Xl-ve+ot,_o.rotation.x=aa*.1*lt,_o.rotation.y=Math.sin(Lt*.3)*.03+Lr*.06*lt,Rr.material.uniforms.uBruch.value=ce,Rr.material.uniforms.uGrell.value=de,Rr.material.uniforms.uRest.value=f(-.05,.4,W)*(1-f(3,7,W)),Rr.visible=W>-.1&&W<8,dr.material.uniforms.uR.value=te*.16,dr.material.uniforms.uA.value=te<5?Math.exp(-te*1.1)*1.4:0,dr.visible=te<5,Pe.bandHell.value=1+ce*.9;let pt=-1,Ye=-1,rt=0,Et=0;if(It.forEach((Le,Ot)=>{let pn=y((W-Le.oben_s)/(Le.unten_s+.4-Le.oben_s),0,1),Kn=f(Le.s+1,Le.s+2.6,q),xi=f(Le.oben_s-2.2,Le.oben_s-.3,W);Le.auf=pn,Le.fern=Kn,Le.flaeche.uAuf.value=pn,Le.schein.uAn.value=f(.1,1,pn),Le.rahmen.uZeichne.value=xi,Le.rahmen.uAn.value=1-.8*f(.05,.9,pn),Le.gruppe.visible=xi>0&&q<Le.s+9,pn>.985&&Kn<.03&&(pt=Ot),pn>.3&&Kn<.6&&(Ye=Ot),pn>.805&&!Le.fertig?(Le.fertig=!0,Zl!==null&&Ti>1e-5&&(Le.moment=Lt,Pe.uWelle0.value.set(gt,-Le.s,0,Lt),Pe.uWelle1.value.set(gt,-Le.s,0,Lt),tn.ereignis("werk",Ot),_u=Ot)):pn<.5&&(Le.fertig=!1);let $n=Lt-Le.moment,Un=$n<3?Math.exp(-$n*3.2)*(1-Math.exp(-$n*30)):0;Le.flaeche.uBlitz.value=Un,Le.schein.uAn.value*=1+2.6*Un,Le.ring.visible=$n<4.5,Le.ring.visible&&(Le.ring.material.uniforms.uR.value=$n*.2+.12,Le.ring.material.uniforms.uA.value=Math.exp(-$n*1.2)*1.1),rt=Math.max(rt,Un),Et=Math.max(Et,$n<3?Math.exp(-$n*2.6)*(1-Math.exp(-$n*22)):0);let _i=pt===Ot?1:0;Le.gruppe.rotation.y+=(Lr*.09*_i-Le.gruppe.rotation.y)*(1-Math.exp(-l*4)),Le.gruppe.rotation.x+=(aa*.06*_i-Le.gruppe.rotation.x)*(1-Math.exp(-l*4))}),W>bn[0]-9&&!ta.length&&(ta=Kf.map(Le=>Rl(Le,0))),pt===0&&ta.length){Kc+=l;let Le=It[0].flaeche;Kc>4.2?(Le.uBild.value=ta[Yc],Yc=(Yc+1)%ta.length,Le.uBild2.value=ta[Yc],Le.uMisch.value=0,Kc=0):Le.uBild2.value!==Zc&&(Le.uMisch.value=f(3,4.2,Kc))}if(W>bn[1]-12&&$v(),Hn){let Le=It[1].auf>.5&&It[1].fern<.6,Ot=Cr<0||It[1].fertig;if(Le&&Ot&&Hn.paused){Cr>=0&&Hn.currentTime<Cr-.3&&(Hn.currentTime=Cr);let Kn=Hn.play();Kn&&Kn.catch&&Kn.catch(function(){})}else(!Le||!Ot)&&!Hn.paused&&Hn.pause();Cr>=0&&!It[1].fertig&&Hn.paused&&Hn.readyState>=1&&!Hn.seeking&&Math.abs(Hn.currentTime-Cr)>.05&&(Hn.currentTime=Cr);let pn=It[1].flaeche;pn.uMisch.value+=((pr&&Le?1:0)-pn.uMisch.value)*(1-Math.exp(-l*3))}if(W>bn[2]-12&&Jv(),ss){let Le=It[2],Ot=Le.fertig&&Le.fern<.6;if(Ot&&ss.paused){let pn=ss.play();pn&&pn.catch&&pn.catch(function(){})}else!Ot&&!ss.paused&&(ss.pause(),Le.fertig||(ss.currentTime=0));Le.flaeche.uMisch.value+=((Cl&&Ot?1:0)-Le.flaeche.uMisch.value)*(1-Math.exp(-l*3))}let ht=vr>0&&Lt-vr>=0&&Lt-vr<2?Math.exp(-(Lt-vr)*9)*.6:0;Qi.strength=.5+.22*f(.3,1,Pn)+de*.9+ce*.2+rt*.45+ht*.5,bo.uniforms.uSaum.value=7e-4*f(-.5,.5,W)+ce*.012+Math.min(.004,Math.abs(Ti)*.02)*f(-.6,.4,W);let ge=Om(q),Zt=Lt-vr,ft=vr>0&&Zt>=0&&Zt<3?Math.exp(-Zt*2.6)*(1-Math.exp(-Zt*22)):0,_n=Lm(q)+Be*1.3+Et*.55+ft*.45,Tn=Dm(q)+re*.3*ge+Math.sin(Lt*.17)*.015*ge,hi=Um(q)-aa*.5*ge+Math.sin(Lt*.23)*.03*ge;if(xr.set(Bm(q)+Math.sin(Tn)*_n,-q+hi,Math.cos(Tn)*_n),To.set(Nm(q)+re*.42*ge,-q-Fm(q)-f(Yt-6,Yt-1,q)*vu-aa*.2*ge,0),Be>.001&&(xr.x+=Math.sin(te*41)*.05*Be,xr.y+=Math.cos(te*53)*.05*Be),ft>.001&&(xr.x+=Math.sin(Zt*37)*.025*ft,xr.y+=Math.cos(Zt*47)*.03*ft),u){let Le=It[0],Ot=f(is-.2,is+1.3,W)*(1-f(Le.oben_s-7,Le.oben_s-3.2,W))*1.05;xr.x-=Ot,To.x-=Ot}{let Le=f(.15,.85,we(Pn)),Ot=Pn>=_e,pn=Le*Na*(1-f(Z.eng[0],Z.zuend-.002,Pn));ha.identity(),Ud.set(0,1,0),Le>.001&&Pn<Z.zuend&&(Yl.set(0,-W,0),Ot||ha.slerp(L1.copy(Co).invert(),Le),ha.multiply(D1.setFromEuler(U1.set(aa*.05*pn,Lr*.07*pn,0))),xr.sub(Yl).applyQuaternion(ha).add(Yl),To.sub(Yl).applyQuaternion(ha).add(Yl),Ud.applyQuaternion(ha)),N1(W,Ot)}$e.position.copy(xr),$e.up.copy(Ud),$e.lookAt(To),Gs.position.copy(xr),Pe.uFokus.value=xr.distanceTo(To);let ei=f(Z.zuend-.004,Z.zuend+.004,Pn)*(1-f(qe-.01,qe+.02,Pn));$e.rotateZ(y(Ti*1.4,-.07,.07)*(1-.7*f(1,6,q))*(1-ei)-re*.055*ge*(1-.6*ei));let yi=So+y(Math.abs(Ti)*70,0,7)+Be*6+Et*3.5+ft*2.5;Math.abs($e.fov-yi)>.01&&($e.fov+=(yi-$e.fov)*(1-Math.exp(-l*6)),$e.updateProjectionMatrix()),$e.updateMatrixWorld(),P1(l,Pn,W),I1(l,W);for(let Le=0;Le<Ao.length;Le++){let Ot=Ao[Le];Ot.wo&&Ot.zeige(Ot.wo())}if(ql=null,td.forEach((Le,Ot)=>{let pn=It[Ot],Kn=Ye===Ot;if(Kn){pn.gruppe.updateMatrixWorld();let xi=1e9,$n=1e9,Un=-1e9,_i=-1e9;for(let di=0;di<4;di++){Dd.set((di%2?.5:-.5)*pn.b,(di<2?.5:-.5)*pn.h,0).applyMatrix4(pn.gruppe.matrixWorld).project($e);let Ht=(Dd.x*.5+.5)*innerWidth,ts=(-Dd.y*.5+.5)*innerHeight;xi=Math.min(xi,Ht),$n=Math.min($n,ts),Un=Math.max(Un,Ht),_i=Math.max(_i,ts)}Le.style.left=xi+"px",Le.style.top=$n+"px",Le.style.width=Un-xi+"px",Le.style.height=_i-$n+"px",ql=[xi,$n,Un,_i]}Le.hidden===Kn&&(Le.hidden=!Kn,!Kn&&Dr&&Dr.classList.remove("lw-tauchen"))}),Rd&&(_u>=0&&(ql&&Ye===_u&&Rd.stoss(ql),_u=-1),Rd.bild(l,ql,Ye>=0&&It[Ye].fertig&&!Is)),Ll){let Le=performance.now(),Ot=Le-Zm,pn=!jf&&Pn<.02,Kn=Le<ed&&Ot>250,xi=Ba>.5&&Pn<_e,$n=(pn||Kn||Ot>(xi?900:1800)&&Pn<$c-.04)&&!Is&&Pn<$c-.005;if(Ll.classList.toggle("lw-an",$n),Ll.classList.toggle("lw-gross",pn||Kn||xi&&Ot>2600),Qf){let Un=pn?"Nach unten scrollen":Ye>=0?u?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Qf.textContent!==Un&&(Qf.textContent=Un)}}Pn<$c-.01&&(gr*=Math.exp(-l*.8)),tn.stille(gr),tn.takt(l,p,Ti,W>=0,f(.86,$c+.02,Pn)),El.visible&&(Pm.forEach(Le=>{Le.userData.s=Le.visible,Le.visible=!1}),Y.setRenderTarget(Wf),Y.clear(),Y.render(xt,$e),Y.setRenderTarget(null),Pm.forEach(Le=>{Le.visible=Le.userData.s})),_.indexOf("komp")>=0&&!v?Y.render(xt,$e):ds.render(l),Pd&&(Pd=!1,i.classList.add("lw-bereit"),v?(Pe.uMenge.value=ze[Mt.stufe].menge,Mt.ruhBis=performance.now()+900,Mt.einmessBis=performance.now()+13e3,Mt.t=0,Mt.n=0):bu(u?5e3:3500),setTimeout(function(){ta.length||(ta=Kf.map((Ot,pn)=>Rl(Ot,pn*450)))},3200)),B1()}let Mt={einmessBis:0,stufe:St,liste:[],gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function bu(l){Mt.ruhBis=Math.max(Mt.ruhBis,performance.now()+l),Mt.t=0,Mt.n=0}function Bd(l){let x=Mt.stufe,w=ze[x],p=ze[l],C=performance.now();if(l>x&&C-Mt.hochZeit<2e4&&(Mt.gesperrt[x]=!0),l<x&&(Mt.hochZeit=C),Mt.stufe=l,Mt.gut=0,Mt.schlecht=0,Mt.wechsel++,i.setAttribute("data-lw-stufe",l),Pe.uMenge.value=p.menge,ds.glaettung&&ds.glaettung(p.ms||0),v&&!u&&(Ut=p.ms?.75:.5,i.toggleAttribute("data-lw-spar",!p.ms)),p.pr!==w.pr||p.schein!==w.schein){ut=p.schein,Y.setPixelRatio(p.pr);let G=Pn;ld(),Pn=G,Km=G}v&&C<Mt.einmessBis?(Mt.ruhBis=C+450,Mt.t=0,Mt.n=0):bu(1500)}let N0=n.has("mess")?(function(){let l=document.createElement("div");return l.style.cssText="position:fixed;left:6px;bottom:6px;z-index:2147483647;font:600 11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#b6ffb0;background:rgba(0,0,0,.66);padding:4px 7px;border-radius:5px;pointer-events:none;white-space:pre",document.body.appendChild(l),l})():null,es={t:0,n:0,mx:0,tief:999,hg:0};function B1(){let l=performance.now(),x=Mt.letzt?(l-Mt.letzt)/1e3:0;if(Mt.letzt=l,N0&&x&&(es.t+=x,es.n++,x>es.mx&&(es.mx=x),x>.1&&es.hg++,es.t>=.5)){let C=es.n/es.t,G=ze[Mt.stufe];l>Mt.ruhBis+2e3&&C<es.tief&&(es.tief=C),N0.textContent=Math.round(C)+" Bilder/s \xB7 l\xE4ngstes "+Math.round(es.mx*1e3)+` ms
Stufe `+(Mt.stufe+1)+"/"+ze.length+" \xB7 Dichte "+G.pr+" von "+Math.round(pe*100)/100+(v?" \xB7 schlank":" \xB7 alt")+`
tiefster Wert `+(es.tief<999?Math.round(es.tief):"\u2013")+" \xB7 H\xE4nger "+es.hg+" \xB7 Ton "+(tn.rate?tn.rate():"\u2013")+`
`+d.replace(/^ANGLE \(|\)$/g,"").slice(0,44),es.t=0,es.n=0,es.mx=0}if(!x||l<Mt.ruhBis){Mt.t=0,Mt.n=0;return}if(v?x>1.5:x>.2){Mt.t=0,Mt.n=0;return}Mt.t+=x,Mt.n||(Mt.liste.length=0),Mt.n++,Mt.liste.push(x);let w=v&&l<Mt.einmessBis;if(Mt.t<(v?w?.6:1:2)||v&&Mt.n<3)return;let p=v?1/Mt.liste.sort((C,G)=>C-G)[Mt.liste.length>>1]:Mt.n/Mt.t;if(Mt.bps=p,Mt.t=0,Mt.n=0,Mt.pruef&&(p<Mt.pruef*1.1&&!(v&&p<26)&&(Mt.fest=!0),Mt.pruef=0),p<(w?48:u||v?42:30)){if(Mt.gut=0,++Mt.schlecht>=(w||v&&p<22?1:u||v?2:3)&&Mt.stufe<ze.length-1&&!Mt.fest){let C=v?p<12?3:p<24?2:1:1;Bd(Math.min(ze.length-1,Mt.stufe+C)),Mt.pruef=p}}else p>50?(Mt.schlecht=0,++Mt.gut>=(u?8:5)&&Mt.stufe>0&&!Mt.gesperrt[Mt.stufe-1]&&(Mt.fest=!1,Bd(Mt.stufe-1))):(Mt.schlecht=0,Mt.gut=0)}n.has("p")&&(js=y(parseFloat(n.get("p"))||0,0,Sn),ia=js,nu=z(js));let Od=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),O1={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Od&&js===null){let l=ji.find(x=>x.ort===Od[1])||ji.find(x=>x.ort===O1[Od[1]]);l&&l.von>0&&(Qc((l.von+l.bis)/2,!0),ru(),jf=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Pn,pp:Ws,t3:tu,ppMax:Sn,pS:We,w3:Nt,ort:km(Math.max(0,Ws)),tau:Jf(Math.max(0,Pn)),front:Pe.uFront.value,leicht:u,abstand:$f,ton:tn.zustand(),pegel:tn.pegel(),voraus:tn.voraus?tn.voraus():null,tonAn:tn.laeuft(),leiser:tn.leiser(),neigung:Lr+Dl,sEin:Qn,funke:[gi.x,gi.y,gi.z],punktOk:p1,film:Hn?+Hn.currentTime.toFixed(2):null,filmLaeuft:Hn?!Hn.paused:null,s2:tn.s2?tn.s2():null,zuTon:ks.map(l=>[+(l.vor||0).toFixed(3),l.tonDa?1:0,+l.blitzZeit.toFixed(2)]),zeit:+Lt.toFixed(3)}},wolke:function(){return yt.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Di.map(l=>[+yt[l].vz.toFixed(2),+(yt[l].g-yt[l].reise).toFixed(3),+yt[l].t.toFixed(2),Math.round(yt[l].sx),Math.round(yt[l].sy),yt[l].zeigen?1:0,+yt[l].lbl.toFixed(2),+(yt[l].nah||0).toFixed(2),(yt[l].spruch||"").replace(/<[^>]+>/g,""),+(yt[l].bew||0).toFixed(2),yt[l].schweif])},wolkeStand:function(){return{g:(Pl(Math.max(0,Pn))-A)/(ue-A),geburt:we(Math.max(0,Pn)),wunschLetzt:Po,wunschAb:fd,zeit:Lt,roh:t0(Math.max(0,Pn)),dehnF:qs.f}},roh:function(l){return t0(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Oa.toFixed(2)};return Di.forEach(x=>{let w=yt[x];if(w.zeigen){l.zeigen++;return}if(w.t>0){l.fliegt++;return}if(w.sperre>Lt){l.sperre++;return}if(!(w.g-w.reise-dd>.035)){l.baldLos++;return}if(!yd(w,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return Di.forEach(x=>{let w=yt[x],p=w.schild;if(!p||!p.da)return;let C=+p.el.style.opacity;if(!(C>.05))return;let G=p.el.getBoundingClientRect();l.push({text:(w.spruch||"").replace(/<[^>]+>/g,""),a:+C.toFixed(2),x0:Math.round(G.left),y0:Math.round(G.top),x1:Math.round(G.right),y1:Math.round(G.bottom),t:+w.t.toFixed(2),vz:+w.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(Ls),funke:[Math.round(ps),Math.round(Ur)],tempo:+Oa.toFixed(3),g:+dd.toFixed(3),winkel:+o0.toFixed(3),punkte:yt.filter(x=>x.sx>-900).length}},zuendung:function(){return{ringDa:+za.toFixed(3),kEng:+Gi.toFixed(3),koll:+nr.toFixed(3),rRing:+hu.toFixed(3),ring:ci.visible,front:+Pe.uFront.value.toFixed(3),sZuend:ye,zuendZeit:vr,strahl:Dn.visible,eingemuendet:+C0.toFixed(2),funke:[xo.visible,+xo.material.uniforms.uStark.value.toFixed(3),+xo.scale.x.toFixed(4)],zufluesse:ks.map(l=>[+Ze(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:Dn.material.uniforms.uKom.value.map(l=>l.toArray().map(x=>+x.toFixed(2))),hand:Pn>=_e,umweltGedreht:vo.b.visible?+vo.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=ze[Mt.stufe];return{stufe:Mt.stufe,von:ze.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(Mt.bps),wechsel:Mt.wechsel,gesperrt:Object.keys(Mt.gesperrt).join(",")}},stufe:function(l){return Bd(y(l|0,0,ze.length-1)),ze[Mt.stufe]},szene:xt,oeffne:Ym,zu:eu,klang:tn,schild:ou,schilder:Ao,kamera:$e,zeiger:function(l,x){sa=l,ra=x,oa=!0,id=!0,$m+=.05},setze:function(l,x){if(l===null){js=null,ru();return}js=y(+l||0,0,Sn),ia=js,nu=z(js),x&&(Ws=js,Pn=-1)},ppVon:je,roh:function(l){return od(l)}},(function(){let x=[],w=[],p=null;try{xt.traverse(function(C){C.visible||(x.push(C),C.visible=!0),C.frustumCulled&&(w.push(C),C.frustumCulled=!1)}),p=new bi(32,32,{type:Ji}),Y.setRenderTarget(p),Y.render(xt,$e)}catch(C){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",C)}finally{try{Y.setRenderTarget(null),p&&p.dispose()}catch{}x.forEach(function(C){C.visible=!1}),w.forEach(function(C){C.frustumCulled=!0})}})(),requestAnimationFrame(Nd)})();
